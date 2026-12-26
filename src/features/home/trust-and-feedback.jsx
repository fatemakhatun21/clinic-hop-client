import { BarChart3, MessageSquareQuote } from "lucide-react";
import { Card } from "@/components/ui/card";
import { TestimonialSlider } from "./testimonial-slider";

import { apiOrigin } from "@/lib/api-origin.mjs";

export async function TrustAndFeedback() {
  const metrics = [];
  let reviews = [];
  try {
    const response = await fetch(apiOrigin + "/api/feedback", { cache: "no-store", signal: AbortSignal.timeout(6000) });
    if (response.ok) {
      const result = await response.json();
      metrics.push({ label: "Completed visits", value: result.completed.toLocaleString("en") },
        { label: "Patient ratings", value: result.ratings.toLocaleString("en") },
        { label: "Rated 4 or 5 out of 5", value: result.satisfaction === null ? "No ratings yet" : result.satisfaction + "%" });
      reviews = result.reviews;
    }
  } catch {
    // Keep the unavailable state distinct from a genuine zero.
  }
  return (
    <section aria-labelledby="trust-title" className="border-y border-border bg-secondary/60">
      <div className="page-container home-band">
        <h2 id="trust-title" className="text-section-title font-semibold">Demo activity &amp; feedback</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-[2fr_3fr]">
          <Card className="h-full min-w-0 border-transparent bg-transparent px-0 sm:px-0 md:pr-4">
            <BarChart3 aria-hidden="true" className="mb-4 size-8 text-primary" />
            <h3 className="font-semibold">Consultation metrics</h3>
            {metrics.length ? (
              <dl className="mt-3 divide-y divide-border">
                {metrics.map(({ label, value }) => (
                  <div key={label} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3">
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="text-xl font-semibold tabular-nums">{value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Demo consultation figures are currently unavailable.</p>
            )}
          </Card>

          {reviews.length ? (
            <TestimonialSlider reviews={reviews} />
          ) : (
            <Card className="h-full">
              <MessageSquareQuote aria-hidden="true" className="mb-4 size-5 text-primary" />
              <h3 className="font-semibold">Patient feedback</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Published patient reviews will appear here when available.</p>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
