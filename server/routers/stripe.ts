import { TRPCError } from "@trpc/server";
import Stripe from "stripe";
import { z } from "zod";
import { PRODUCTS } from "../products";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";
import { ENV } from "../_core/env";

const stripe = new Stripe(ENV.stripeSecretKey);

/**
 * Stripe Router
 * Handles payment checkout sessions and order management
 */
export const stripeRouter = router({
  /**
   * Create a checkout session for purchasing the ebook
   * Returns a URL to redirect the user to Stripe Checkout
   */
  createCheckoutSession: protectedProcedure
    .input(
      z.object({
        productKey: z.enum(["EBOOK", "EBOOK_SUBSCRIPTION"]),
        origin: z.string().url(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        const product = PRODUCTS[input.productKey];

        // Create checkout session
        const session = await stripe.checkout.sessions.create({
          payment_method_types: ["card"],
          line_items: [
            {
              price_data: {
                currency: product.currency,
                product_data: {
                  name: product.name,
                  description: product.description,
                },
                unit_amount: product.priceInCents,
                ...(input.productKey === "EBOOK_SUBSCRIPTION" && {
                  recurring: {
                    interval: "month",
                    interval_count: 1,
                  },
                }),
              },
              quantity: 1,
            },
          ],
          mode: input.productKey === "EBOOK_SUBSCRIPTION" ? "subscription" : "payment",
          success_url: `${input.origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${input.origin}/checkout/cancel`,
          customer_email: ctx.user.email || undefined,
          client_reference_id: ctx.user.id.toString(),
          metadata: {
            user_id: ctx.user.id.toString(),
            product_key: input.productKey,
            customer_email: ctx.user.email || "unknown",
            customer_name: ctx.user.name || "Customer",
          },
          allow_promotion_codes: true,
        });

        if (!session.url) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to create checkout session",
          });
        }

        return {
          checkoutUrl: session.url,
          sessionId: session.id,
        };
      } catch (error) {
        console.error("[Stripe] Checkout session creation failed:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to create checkout session",
        });
      }
    }),

  /**
   * Retrieve checkout session details
   * Used to verify successful payment
   */
  getCheckoutSession: publicProcedure
    .input(z.object({ sessionId: z.string() }))
    .query(async ({ input }) => {
      try {
        const session = await stripe.checkout.sessions.retrieve(input.sessionId);

        return {
          id: session.id,
          status: session.payment_status,
          customerId: session.customer,
          customerEmail: session.customer_email,
          amountTotal: session.amount_total,
          currency: session.currency,
          metadata: session.metadata,
        };
      } catch (error) {
        console.error("[Stripe] Failed to retrieve session:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to retrieve checkout session",
        });
      }
    }),

  /**
   * Get user's payment history
   */
  getPaymentHistory: protectedProcedure.query(async ({ ctx }) => {
    try {
      // Retrieve all charges for this user's email
      const charges = await stripe.charges.list({
        limit: 50,
      });

      // Filter charges by metadata or customer email
      const userCharges = charges.data.filter(
        (charge: any) =>
          charge.metadata?.user_id === ctx.user.id.toString() ||
          charge.receipt_email === ctx.user.email
      );

      return userCharges.map((charge) => ({
        id: charge.id,
        amount: charge.amount,
        currency: charge.currency,
        status: charge.status,
        created: new Date(charge.created * 1000),
        description: charge.description,
        receiptUrl: charge.receipt_url,
      }));
    } catch (error) {
      console.error("[Stripe] Failed to retrieve payment history:", error);
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to retrieve payment history",
      });
    }
  }),

  /**
   * Get subscription details for the user
   */
  getSubscription: protectedProcedure.query(async ({ ctx }) => {
    try {
      // List subscriptions for this user
      const subscriptions = await stripe.subscriptions.list({
        limit: 10,
      });

      // Filter subscriptions by metadata
      const userSubscriptions = subscriptions.data.filter(
        (sub: Stripe.Subscription) => sub.metadata?.user_id === ctx.user.id.toString()
      );

      if (userSubscriptions.length === 0) {
        return null;
      }

      const subscription = userSubscriptions[0];

      return {
        id: subscription.id,
        status: subscription.status,
        currentPeriodStart: new Date((subscription as any).current_period_start * 1000),
        currentPeriodEnd: new Date((subscription as any).current_period_end * 1000),
        cancelAtPeriodEnd: subscription.cancel_at_period_end,
        items: subscription.items.data.map((item: Stripe.SubscriptionItem) => ({
          id: item.id,
          priceId: item.price.id,
          productId: item.price.product,
          quantity: item.quantity,
        })),
      };
    } catch (error) {
      console.error("[Stripe] Failed to retrieve subscription:", error);
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to retrieve subscription",
      });
    }
  }),

  /**
   * Cancel user's subscription
   */
  cancelSubscription: protectedProcedure.mutation(async ({ ctx }) => {
    try {
      // Find user's active subscription
      const subscriptions = await stripe.subscriptions.list({
        limit: 10,
      });

      const userSubscription = subscriptions.data.find(
        (sub: Stripe.Subscription) =>
          sub.metadata?.user_id === ctx.user.id.toString() &&
          sub.status === "active"
      );

      if (!userSubscription) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "No active subscription found",
        });
      }

      // Cancel at period end (graceful cancellation)
      const cancelled = await stripe.subscriptions.update(userSubscription.id, {
        cancel_at_period_end: true,
      });

      return {
        id: cancelled.id,
        status: cancelled.status,
        cancelAtPeriodEnd: cancelled.cancel_at_period_end,
        cancelAt: cancelled.cancel_at ? new Date(cancelled.cancel_at * 1000) : null,
      };
    } catch (error) {
      console.error("[Stripe] Failed to cancel subscription:", error);
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to cancel subscription",
      });
    }
  }),
});

export type StripeRouter = typeof stripeRouter;
