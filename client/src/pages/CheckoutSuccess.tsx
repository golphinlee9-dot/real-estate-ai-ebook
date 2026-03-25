import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { CheckCircle, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";

export default function CheckoutSuccess() {
  const [, navigate] = useLocation();
  const [isLoading, setIsLoading] = useState(true);
  const [sessionData, setSessionData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  // Get session_id from URL query params
  const searchParams = new URLSearchParams(window.location.search);
  const sessionId = searchParams.get("session_id");

  const getSessionQuery = trpc.stripe.getCheckoutSession.useQuery(
    { sessionId: sessionId || "" },
    { enabled: !!sessionId }
  );

  useEffect(() => {
    if (!sessionId) {
      setError("No session ID provided");
      setIsLoading(false);
      return;
    }
    if (getSessionQuery.data) {
      setSessionData(getSessionQuery.data);
      setIsLoading(false);
    }
    if (getSessionQuery.error) {
      setError("Failed to retrieve checkout session details");
      setIsLoading(false);
    }
  }, [getSessionQuery.data, getSessionQuery.error, sessionId]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <Loader2 className="h-12 w-12 animate-spin mx-auto text-[#d4a574]" />
          <p className="text-foreground">Verifying your payment...</p>
        </div>
      </div>
    );
  }

  if (error || !sessionData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-6 max-w-md">
          <h1 className="text-3xl font-playfair font-bold text-[#1a2847]">
            Oops!
          </h1>
          <p className="text-foreground">
            {error || "Something went wrong. Please try again."}
          </p>
          <Button onClick={() => navigate("/")} className="bg-[#d4a574]">
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background py-12 px-4">
      <div className="text-center space-y-8 max-w-md">
        <div className="flex justify-center">
          <CheckCircle className="h-16 w-16 text-green-500" />
        </div>

        <div className="space-y-2">
          <h1 className="text-4xl font-playfair font-bold text-[#1a2847]">
            Payment Successful!
          </h1>
          <p className="text-gray-600">
            Thank you for your purchase. Your ebook is ready to download.
          </p>
        </div>

        {sessionData && (
          <div className="bg-[#f5f3f0] p-6 rounded-lg space-y-3 text-left">
            <div>
              <p className="text-sm text-gray-600">Status</p>
              <p className="font-semibold text-[#1a2847] capitalize">
                {sessionData.status}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Amount</p>
              <p className="font-semibold text-[#1a2847]">
                ${(sessionData.amountTotal / 100).toFixed(2)}{" "}
                {sessionData.currency.toUpperCase()}
              </p>
            </div>
            {sessionData.customerEmail && (
              <div>
                <p className="text-sm text-gray-600">Confirmation Email</p>
                <p className="font-semibold text-[#1a2847]">
                  {sessionData.customerEmail}
                </p>
              </div>
            )}
          </div>
        )}

        <div className="space-y-3">
          <p className="text-sm text-gray-600">
            Check your email for download instructions and your receipt.
          </p>
          <Button
            onClick={() => navigate("/")}
            className="w-full bg-[#d4a574] hover:bg-[#c49464]"
            size="lg"
          >
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}
