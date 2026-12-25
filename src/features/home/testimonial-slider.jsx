"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function TestimonialSlider({ reviews }) {
  const [index, setIndex] = useState(0);
  const currentIndex = Math.min(index, reviews.length - 1);
  const review = reviews[currentIndex];

  return (
    <Card role="region" aria-roledescription="carousel" aria-label="Patient testimonials" className="h-full">
      <Quote aria-hidden="true" className="mb-4 size-8 text-primary" />
      <figure aria-live="polite" aria-atomic="true">
        <blockquote className="font-heading text-lg wrap-break-word leading-relaxed">{review.quote}</blockquote>
        {review.author && <figcaption className="mt-3 wrap-break-word text-sm font-medium text-muted-foreground">{review.author}</figcaption>}
      </figure>
      {reviews.length > 1 && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">Review {currentIndex + 1} of {reviews.length}</p>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" type="button" aria-label="Previous review" onClick={() => setIndex((currentIndex - 1 + reviews.length) % reviews.length)}>
              <ChevronLeft aria-hidden="true" />
            </Button>
            <Button variant="outline" size="icon" type="button" aria-label="Next review" onClick={() => setIndex((currentIndex + 1) % reviews.length)}>
              <ChevronRight aria-hidden="true" />
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}
