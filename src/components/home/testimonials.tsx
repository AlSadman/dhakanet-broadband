"use client";

import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";

export function Testimonials() {
  return (
    <section className="py-22 bg-gradient-to-b from-surface-blue/40 via-brand-lavender/20 to-white relative overflow-hidden" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Subscriber Stories"
          badgeColor="blue"
          title="What Our Connected Users Say"
          subtitle="Real everyday feedback from subscribers who rely on DhakaNet for home life, gaming, and business."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item, index) => (
            <Reveal key={item.id} delay={0.1 * index} direction="up" className="h-full">
              <div className="p-7 sm:p-8 rounded-3xl bg-white/95 backdrop-blur-md border border-brand-border shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between h-full group hover:-translate-y-1">
                <div>
                  {/* Star Rating & Quote Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <Quote className="w-8 h-8 text-brand-sky/30 group-hover:text-brand-blue/40 transition-colors" />
                  </div>

                  {/* Quote text */}
                  <p className="text-sm sm:text-base text-brand-navy/90 leading-relaxed italic mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                {/* User Info */}
                <div className="pt-4 border-t border-brand-border/70 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-brand-navy">{item.role}</h4>
                    <p className="text-xs text-brand-muted">{item.location}</p>
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-surface-blue text-brand-blue border border-brand-border">
                    {item.packageUsed}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
