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
    <Card role="region" aria-roledescription="carousel" aria-label="Patient testimonials" className="flex h-full min-w-0 flex-col">
      <Quote aria-hidden="true" className="mb-4 size-8 text-primary" />
      <figure aria-live="polite" aria-atomic="true" className="flex-1">
        <span className="sr-only">Review {currentIndex + 1} of {reviews.length}. </span>
        <blockquote className="font-heading text-base leading-relaxed wrap-anywhere sm:text-lg">{review.quote}</blockquote>
        <figcaption className="mt-3 text-sm font-medium text-muted-foreground">Completed demo visit · {review.rating}/5</figcaption>
      </figure>
      {reviews.length > 1 && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
          <p className="text-sm text-muted-foreground tabular-nums">Review {currentIndex + 1} of {reviews.length}</p>
          <div className="flex gap-2" role="group" aria-label="Review navigation" onKeyDown={event => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              const direction = event.key === "ArrowLeft" ? -1 : 1;
              setIndex((currentIndex + direction + reviews.length) % reviews.length);
            }
          }}>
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
