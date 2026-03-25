import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface CheckoutButtonProps {
  productKey: "EBOOK" | "EBOOK_SUBSCRIPTION";
  className?: string;
  children?: React.ReactNode;
}

export function CheckoutButton({
  productKey,
  className,
  children = "Get Instant Access",
}: CheckoutButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const createCheckoutMutation = trpc.stripe.createCheckoutSession.useMutation();

  const handleCheckout = async () => {
    try {
      setIsLoading(true);

      // Get the current origin for redirect URLs
      const origin = window.location.origin;

      // Create checkout session
      const { checkoutUrl } = await createCheckoutMutation.mutateAsync({
        productKey,
        origin,
      });

      // Show toast notification
      toast.success("Redirecting to checkout...");

      // Open checkout in a new tab
      window.open(checkoutUrl, "_blank");
    } catch (error) {
      console.error("[Checkout] Error:", error);
      toast.error("Failed to create checkout session. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      onClick={handleCheckout}
      disabled={isLoading}
      className={className}
      size="lg"
    >
      {isLoading ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Processing...
        </>
      ) : (
        children
      )}
    </Button>
  );
}
