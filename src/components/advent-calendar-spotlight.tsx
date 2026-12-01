import { component$ } from "@builder.io/qwik";
import { Button } from "~/components/ui/button";
import { siteConfig } from "~/lib/site";

const flakes = Array.from({ length: 12 }, (_, index) => index);

export const AdventCalendarSpotlight = component$<{ festive?: boolean }>(
  ({ festive = false }) => (
    <section
      aria-labelledby="advent-calendar-title"
      class={`relative overflow-hidden py-16 text-cream-100 md:py-24 ${festive ? "advent-spotlight-festive" : "bg-ink"}`}
    >
      {!festive && (
        <>
          <div
            aria-hidden="true"
            class="absolute -right-28 -top-32 h-80 w-80 rounded-full border border-gold-300/20"
          />
          <div
            aria-hidden="true"
            class="absolute -bottom-36 left-1/3 h-72 w-72 rounded-full bg-gold-400/10 blur-3xl"
          />
        </>
      )}
      <div class="christmas-snow" aria-hidden="true">
        {flakes.map((flake) => (
          <span key={flake} class="christmas-flake" />
        ))}
      </div>
      <div class="container-shell relative z-10">
        <div>
          <p class="eyebrow !text-gold-300">Un dicembre da scoprire</p>
          <h2
            id="advent-calendar-title"
            class="mt-4 max-w-3xl font-display text-4xl leading-tight md:text-6xl"
          >
            Il calendario dell’Avvento Solaria
          </h2>
          <p class="mt-5 max-w-2xl text-lg leading-8 text-cream-200/80">
            Un’esperienza interattiva dedicata all’Avvento. Apri il calendario
            per scoprire la sorpresa che ti aspetta.
          </p>
        </div>
        <div class="mt-8 flex flex-col items-start gap-3">
          <Button
            href={siteConfig.adventCalendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            size="lg"
            class="focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            Apri il calendario <span aria-hidden="true">↗</span>
          </Button>
          <p class="text-sm text-cream-200/70">Si apre in una nuova scheda.</p>
        </div>
      </div>
    </section>
  ),
);
