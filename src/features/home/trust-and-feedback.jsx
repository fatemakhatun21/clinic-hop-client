import { BarChart3, MessageSquareQuote } from "lucide-react";
import { Card } from "@/components/ui/card";
import { TestimonialSlider } from "./testimonial-slider";

export function TrustAndFeedback({ metrics = [], reviews = [] }) {
  return (
    <section aria-labelledby="trust-title" className="border-y border-border bg-secondary/60">
      <div className="page-container home-band">
        <h2 id="trust-title" className="text-section-title font-semibold">Trust metrics &amp; patient feedback</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-[2fr_3fr]">
          <Card className="h-full border-transparent bg-transparent">
            <BarChart3 aria-hidden="true" className="mb-4 size-8 text-primary" />
            <h3 className="font-semibold">Consultation metrics</h3>
            {metrics.length ? (
              <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                {metrics.map(({ label, value }) => (
                  <div key={label}>
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="mt-1 text-2xl font-semibold tabular-nums">{value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Verified consultation figures are currently unavailable.</p>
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
