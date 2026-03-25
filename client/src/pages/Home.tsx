import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { CheckoutButton } from "@/components/CheckoutButton";
import { Star } from "lucide-react";

/**
 * Design Philosophy: Premium Corporate Authority
 * - Navy (#1a2847) + Gold (#d4a574) color scheme
 * - Playfair Display serif for headlines, Inter for body
 * - Asymmetric layouts with 60/40 text-to-image splits
 * - Vertical gold accent bars, subtle shadows, fade-in animations
 * - Emphasis on trust signals, testimonials, and data-driven credibility
 */

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  const heroImage =
    "https://private-us-east-1.manuscdn.com/sessionFile/4GpaYAhrqmT1VNqhxxRAER/sandbox/n2iCbF5ifoA7Z4YR341ec9-img-1_1774408847000_na1fn_aGVyby1iYW5uZXI.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvNEdwYVlBaHJxbVQxVk5xaHh4UkFFUi9zYW5kYm94L24yaUNiRjVpZm9BN1o0WVIzNDFlYzktaW1nLTFfMTc3NDQwODg0NzAwMF9uYTFmbl9hR1Z5YnkxaVlXNXVaWEkucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=BFG5CzRPy3BkGtKMzKGhBmDDQjqWb4E9jaIaK0f525KgYq26-Bj6cw6nINDrWm3W2pYBG2O6DwsCf2bWZwuVon~xpEP~DWSXp37t9S-FaLtm6dc-p9gp~Ci9P4c3n9qUf0yIFG2YZJTh2vCRiNMuDCZ0SrPoENKiYhFw~K1xF4laXKNxKGIA4IccFBTk5OxGHeYJ94PJo1YoULbg7IO-6E7sKSFOOgmxcWDlln76JqBquQoQpVi~y1euwekCnWiml~abMQOSzIlukTS-2driuibvHcX0JbxbaRGhji-Me2EffqsFmrXS2SeaiN~i-efCd3ig5Gv4CJn-SGsLTJzvIw__";

  const ebookCover =
    "https://private-us-east-1.manuscdn.com/sessionFile/4GpaYAhrqmT1VNqhxxRAER/sandbox/n2iCbF5ifoA7Z4YR341ec9-img-2_1774408840000_na1fn_ZWJvb2stY292ZXI.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvNEdwYVlBaHJxbVQxVk5xaHh4UkFFUi9zYW5kYm94L24yaUNiRjVpZm9BN1o0WVIzNDFlYzktaW1nLTJfMTc3NDQwODg0MDAwMF9uYTFmbl9aV0p2YjJzdFkyOTJaWEkucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=ascj~W0EZNK2GHTNMfuXsK0buyA~oP16IpY0wlgeDiW-a5s5v1ozVoPLmqpr136scddOMcV7tCJCayAKPZPyIvy12XMzvXYtLeLSbpTTdg3hJHcF1HC1EUaame1473natJu9Klfan3XNcsXWmKYkq~-uztY4fSLJi~VuHTVxlX4P5pBHk7768NW~-2sqe~bMyD0HjZ2ILR-nHgisg-AExtG2PqkuEwOhuPgKkyL63x5syTeipY7julltpOG4Yc6xKc9MnZU6AjJEi7oQgmy6y~wHGegBVUK9L21GyB9XYdxFHv9OslhEMSBqd7BlqKHunrSp~EXnBhUaR7eyYRu~NA__";

  const testimonialBg =
    "https://private-us-east-1.manuscdn.com/sessionFile/4GpaYAhrqmT1VNqhxxRAER/sandbox/n2iCbF5ifoA7Z4YR341ec9-img-3_1774408837000_na1fn_dGVzdGltb25pYWwtYmc.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvNEdwYVlBaHJxbVQxVk5xaHh4UkFFUi9zYW5kYm94L24yaUNiRjVpZm9BN1o0WVIzNDFlYzktaW1nLTNfMTc3NDQwODgzNzAwMF9uYTFmbl9kR1Z6ZEdsdGIyNXBZV3d0WW1jLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=llbTK68YQNI4asTrB6LvW3WC8kyZRhlTbVSMglrxNMlaJHN16LIQ8Cu7rbncmP-RM4rhyHjAIz3HUquTlLrSKdX2TwC~HFA~z3vEpm~0FQRGAycPTK7Xf0HOxIfG8iwAtDyRpxxhaxndH6Ged1NVKFyPr32zNjMSsIzCpCnYxism6pqXz3MzaNYlzFvJVgXKanEpKX4HUm51SRlI-6NLy-uMIaE9rTw3rSD~OVImserzAm7TjdUcF1yAum6HeGfcpzP9fjrdTqF-n-wMGxMhXmPBhctPMsSd6-8Ik120N~rMPdYxqpIy9RqKvzmbovOL4liHwzNjTBXfBOxXqHQP3Q__";

  const reviews = [
    {
      id: 1,
      author: "Michael S.",
      title: "Game changer for cold calling",
      content:
        "I was struggling to get past the first 30 seconds on cold calls. The AI negotiation scripts in this ebook completely flipped my conversion rate. I closed two wholesale deals my first week using these frameworks.",
      rating: 5,
      verified: true,
      date: "2 weeks ago",
      initials: "MS",
    },
    {
      id: 2,
      author: "Jessica R.",
      title: "Paid for itself 100x over",
      content:
        "The objection handling section alone is worth thousands. When sellers give me the 'I need to think about it' line, I now know exactly how to pivot using the AI-assisted responses. Highly recommend for any investor.",
      rating: 5,
      verified: true,
      date: "1 month ago",
      initials: "JR",
    },
    {
      id: 3,
      author: "David T.",
      title: "Modernized my whole process",
      content:
        "I've been in real estate for 15 years and was skeptical about 'AI negotiation'. This book broke it down perfectly. It's not about sounding like a robot, it's about using data-driven psychology over the phone.",
      rating: 5,
      verified: true,
      date: "3 weeks ago",
      initials: "DT",
    },
    {
      id: 4,
      author: "Amanda L.",
      title: "Solid scripts and strategy",
      content:
        "Very actionable advice. I implemented the live call frameworks and immediately felt more confident negotiating price drops. Wish there was an audiobook version, but the content is top tier.",
      rating: 4,
      verified: true,
      date: "2 months ago",
      initials: "AL",
    },
  ];

  const features = [
    "🤖 AI Scripts for Live Calls",
    "📞 Objection Handling Frameworks",
    "💼 Deal Closing Strategies",
    "📈 Scaling Your Real Estate Portfolio",
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-border shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#1a2847] to-[#2d3748] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">RE</span>
            </div>
            <span className="font-playfair text-xl font-bold text-[#1a2847]">
              Real Estate AI
            </span>
          </div>
          <nav className="hidden md:flex gap-8">
            <a
              href="#product"
              className="text-foreground hover:text-[#d4a574] transition-colors"
            >
              Product
            </a>
            <a
              href="#reviews"
              className="text-foreground hover:text-[#d4a574] transition-colors"
            >
              Reviews
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${heroImage}')`,
            backgroundAttachment: "fixed",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a2847]/90 to-[#1a2847]/60" />
        </div>

        <div className="relative container mx-auto px-4 py-20 md:py-32 grid md:grid-cols-2 gap-12 items-center">
          <div className="text-white space-y-6 animate-fade-in">
            <div className="inline-block">
              <span className="text-[#d4a574] text-sm font-semibold tracking-widest uppercase">
                Master the Art of Negotiation
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-playfair font-bold leading-tight">
              Real Estate AI Negotiation Over the Phone
            </h1>
            <p className="text-lg text-gray-200 max-w-lg">
              Unlock proven strategies to leverage AI for phone negotiations. Close
              more deals, handle objections effortlessly, and scale your real estate
              business with confidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <CheckoutButton
                productKey="EBOOK"
                className="bg-[#d4a574] hover:bg-[#c49464] text-white font-semibold"
              />
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                Learn More
              </Button>
            </div>
            <div className="pt-4 flex items-center gap-4 text-sm text-gray-300">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-[#d4a574] text-[#d4a574]" />
                <Star className="w-4 h-4 fill-[#d4a574] text-[#d4a574]" />
                <Star className="w-4 h-4 fill-[#d4a574] text-[#d4a574]" />
                <Star className="w-4 h-4 fill-[#d4a574] text-[#d4a574]" />
                <Star className="w-4 h-4 fill-[#d4a574] text-[#d4a574]" />
              </div>
              <span>4.9/5 from 150+ verified buyers</span>
            </div>
          </div>

          <div className="hidden md:block relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-[#d4a574]/20 to-transparent rounded-lg blur-xl" />
            <img
              src={ebookCover}
              alt="Real Estate AI Negotiation Ebook"
              className="relative w-full max-w-sm mx-auto rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Product Section */}
      <section id="product" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl md:text-5xl font-playfair font-bold text-[#1a2847] mb-4">
                  What You'll Learn
                </h2>
                <div className="w-16 h-1 bg-gradient-to-r from-[#d4a574] to-transparent" />
              </div>

              <div className="space-y-4">
                {features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-4 p-4 rounded-lg bg-gradient-to-r from-[#f5f3f0] to-transparent hover:shadow-md transition-shadow"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#d4a574] flex items-center justify-center flex-shrink-0 text-white font-bold">
                      {idx + 1}
                    </div>
                    <span className="text-lg text-[#1a2847] font-medium">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-r from-[#1a2847] to-[#2d3748] text-white p-6 rounded-lg">
                <p className="text-sm font-semibold text-[#d4a574] mb-2">
                  SPECIAL OFFER
                </p>
                <p className="text-3xl font-bold mb-2">$49.99</p>
                <p className="text-gray-300">
                  Limited time offer. Includes lifetime access + future updates.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <img
                src={ebookCover}
                alt="Ebook Cover"
                className="w-full max-w-sm mx-auto rounded-lg shadow-xl"
              />
              <div className="bg-[#f5f3f0] p-6 rounded-lg space-y-4">
                <h3 className="font-playfair text-2xl font-bold text-[#1a2847]">
                  100% Satisfaction Guaranteed
                </h3>
                <ul className="space-y-3 text-[#2d3748]">
                  <li className="flex items-center gap-2">
                    <span className="text-[#d4a574] font-bold">✓</span>
                    <span>30-day money-back guarantee</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#d4a574] font-bold">✓</span>
                    <span>Instant digital download</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#d4a574] font-bold">✓</span>
                    <span>Lifetime access to updates</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#d4a574] font-bold">✓</span>
                    <span>Secure checkout</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 md:py-32 bg-[#f5f3f0]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-[#1a2847] mb-4">
              What Real Estate Pros Are Saying
            </h2>
            <div className="flex items-center justify-center gap-4">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-[#d4a574] text-[#d4a574]"
                  />
                ))}
              </div>
              <span className="text-lg text-[#2d3748] font-semibold">
                4.9/5 based on 150+ reviews
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow border-l-4 border-[#d4a574]"
                style={{
                  backgroundImage: `url('${testimonialBg}')`,
                  backgroundSize: "cover",
                  backgroundBlendMode: "overlay",
                } as React.CSSProperties}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1a2847] to-[#d4a574] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {review.initials}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-[#1a2847]">
                      {review.author}
                    </h4>
                    {review.verified && (
                      <p className="text-xs text-[#d4a574] font-semibold">
                        ✓ Verified Buyer
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex gap-1 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#d4a574] text-[#d4a574]"
                    />
                  ))}
                  {[...Array(5 - review.rating)].map((_, i) => (
                    <Star
                      key={i + review.rating}
                      className="w-4 h-4 text-gray-300"
                    />
                  ))}
                </div>

                <h5 className="font-semibold text-[#1a2847] mb-2">
                  {review.title}
                </h5>
                <p className="text-[#2d3748] text-sm leading-relaxed mb-4 italic">
                  "{review.content}"
                </p>
                <p className="text-xs text-[#999999]">{review.date}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              size="lg"
              variant="outline"
              className="border-[#1a2847] text-[#1a2847] hover:bg-[#1a2847] hover:text-white"
            >
              Read More Reviews
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-[#1a2847] to-[#2d3748] text-white">
        <div className="container mx-auto px-4 text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold">
            Ready to Master AI Negotiation?
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Join 150+ real estate professionals who have already transformed their
            phone negotiation skills and closed more deals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CheckoutButton
              productKey="EBOOK"
              className="bg-[#d4a574] hover:bg-[#c49464] text-white font-semibold"
              children="Get Instant Access Now"
            />
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
            >
              30-Day Money-Back Guarantee
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a2847] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-playfair text-lg font-bold mb-4">
                Real Estate AI
              </h4>
              <p className="text-gray-400 text-sm">
                Master phone negotiation with AI-powered strategies.
              </p>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Product</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-[#d4a574] transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#d4a574] transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#d4a574] transition-colors">
                    Updates
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Company</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-[#d4a574] transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#d4a574] transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#d4a574] transition-colors">
                    Blog
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Legal</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-[#d4a574] transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#d4a574] transition-colors">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#d4a574] transition-colors">
                    Refund Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[#2d3748] pt-8 text-center text-sm text-gray-400">
            <p>
              &copy; 2026 Real Estate AI Negotiation. All rights reserved. | Made
              with precision and expertise.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
