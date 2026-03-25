import { Request, Response } from "express";
import Stripe from "stripe";
import { ENV } from "../_core/env";

const stripe = new Stripe(ENV.stripeSecretKey);

/**
 * Stripe Webhook Handler
 * Handles payment events, subscription updates, and customer events
 * 
 * CRITICAL: This endpoint must:
 * 1. Verify the webhook signature
 * 2. Always return 200 OK with valid JSON
 * 3. Process events asynchronously
 * 4. Handle test events (evt_test_*) for verification
 */
export async function handleStripeWebhook(req: Request, res: Response) {
  const signature = req.headers["stripe-signature"] as string;

  if (!signature) {
    console.error("[Webhook] Missing Stripe-Signature header");
    return res.status(400).json({ verified: false, error: "Missing signature" });
  }

  let event: Stripe.Event;

  try {
    // Verify the webhook signature
    event = stripe.webhooks.constructEvent(
      req.body,
      signature,
      ENV.stripeWebhookSecret
    );
  } catch (error) {
    console.error("[Webhook] Signature verification failed:", error);
    return res.status(400).json({ verified: false, error: "Invalid signature" });
  }

  // CRITICAL: Handle test events for webhook verification
  // Test events start with 'evt_test_' and must return 200 with verified: true
  if (event.id.startsWith("evt_test_")) {
    console.log("[Webhook] Test event detected, returning verification response");
    return res.json({
      verified: true,
    });
  }

  // Process the event asynchronously
  processWebhookEvent(event).catch((error) => {
    console.error("[Webhook] Error processing event:", error);
  });

  // Always return 200 OK immediately
  return res.json({
    verified: true,
  });
}

/**
 * Process webhook events asynchronously
 * This function handles the actual business logic
 */
async function processWebhookEvent(event: Stripe.Event) {
  console.log(`[Webhook] Processing event: ${event.type} (${event.id})`);

  try {
    switch (event.type) {
      case "checkout.session.completed":
        await handleCheckoutSessionCompleted(event.data.object as Stripe.Checkout.Session);
        break;

      case "payment_intent.succeeded":
        await handlePaymentIntentSucceeded(event.data.object as Stripe.PaymentIntent);
        break;

      case "payment_intent.payment_failed":
        await handlePaymentIntentFailed(event.data.object as Stripe.PaymentIntent);
        break;

      case "customer.subscription.created":
        await handleSubscriptionCreated(event.data.object as Stripe.Subscription);
        break;

      case "customer.subscription.updated":
        await handleSubscriptionUpdated(event.data.object as Stripe.Subscription);
        break;

      case "customer.subscription.deleted":
        await handleSubscriptionDeleted(event.data.object as Stripe.Subscription);
        break;

      case "invoice.payment_succeeded":
        await handleInvoicePaymentSucceeded(event.data.object as Stripe.Invoice);
        break;

      default:
        console.log(`[Webhook] Unhandled event type: ${event.type}`);
    }
  } catch (error) {
    console.error(`[Webhook] Error handling ${event.type}:`, error);
    throw error;
  }
}

/**
 * Handle checkout.session.completed event
 * Triggered when a customer completes checkout
 */
async function handleCheckoutSessionCompleted(session: Stripe.Checkout.Session) {
  console.log(`[Webhook] Checkout session completed: ${session.id}`);
  console.log(`[Webhook] Customer: ${session.customer_email}`);
  console.log(`[Webhook] Amount: ${session.amount_total}`);
  console.log(`[Webhook] Metadata:`, session.metadata);

  // TODO: Implement fulfillment logic
  // - Send ebook download link via email
  // - Update user's purchase record in database
  // - Grant access to premium content
  // - Send receipt email
}

/**
 * Handle payment_intent.succeeded event
 * Triggered when a payment intent succeeds
 */
async function handlePaymentIntentSucceeded(paymentIntent: Stripe.PaymentIntent) {
  console.log(`[Webhook] Payment intent succeeded: ${paymentIntent.id}`);
  console.log(`[Webhook] Amount: ${paymentIntent.amount}`);
  console.log(`[Webhook] Metadata:`, paymentIntent.metadata);

  // TODO: Implement additional fulfillment if needed
}

/**
 * Handle payment_intent.payment_failed event
 * Triggered when a payment fails
 */
async function handlePaymentIntentFailed(paymentIntent: Stripe.PaymentIntent) {
  console.log(`[Webhook] Payment intent failed: ${paymentIntent.id}`);
  console.log(`[Webhook] Last error:`, paymentIntent.last_payment_error);

  // TODO: Implement failure handling
  // - Notify customer of payment failure
  // - Offer retry options
}

/**
 * Handle customer.subscription.created event
 * Triggered when a subscription is created
 */
async function handleSubscriptionCreated(subscription: Stripe.Subscription) {
  console.log(`[Webhook] Subscription created: ${subscription.id}`);
  console.log(`[Webhook] Customer: ${subscription.customer}`);
  console.log(`[Webhook] Status: ${subscription.status}`);
  console.log(`[Webhook] Metadata:`, subscription.metadata);

  // TODO: Implement subscription activation
  // - Create subscription record in database
  // - Grant access to subscription features
  // - Send welcome email
}

/**
 * Handle customer.subscription.updated event
 * Triggered when a subscription is updated
 */
async function handleSubscriptionUpdated(subscription: Stripe.Subscription) {
  console.log(`[Webhook] Subscription updated: ${subscription.id}`);
  console.log(`[Webhook] Status: ${subscription.status}`);
  console.log(`[Webhook] Cancel at period end: ${subscription.cancel_at_period_end}`);

  // TODO: Implement subscription update handling
  // - Update subscription status in database
  // - Handle plan changes
  // - Handle cancellation scheduling
}

/**
 * Handle customer.subscription.deleted event
 * Triggered when a subscription is deleted/cancelled
 */
async function handleSubscriptionDeleted(subscription: Stripe.Subscription) {
  console.log(`[Webhook] Subscription deleted: ${subscription.id}`);
  console.log(`[Webhook] Ended at: ${subscription.ended_at}`);

  // TODO: Implement subscription cancellation
  // - Remove subscription from database
  // - Revoke access to subscription features
  // - Send cancellation confirmation email
}

/**
 * Handle invoice.payment_succeeded event
 * Triggered when an invoice payment succeeds (for subscriptions)
 */
async function handleInvoicePaymentSucceeded(invoice: Stripe.Invoice) {
  console.log(`[Webhook] Invoice payment succeeded: ${invoice.id}`);
  console.log(`[Webhook] Amount: ${invoice.amount_paid}`);
  console.log(`[Webhook] Subscription: ${(invoice as any).subscription}`);

  // TODO: Implement invoice handling
  // - Log transaction in database
  // - Send invoice email
}
