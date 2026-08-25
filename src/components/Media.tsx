import { motion, useReducedMotion } from "framer-motion";

const placeholderSlots = [
  { label: "Interview" },
  { label: "Press Feature" },
  { label: "Video" },
  { label: "Photo" },
];

export function Media() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="media" aria-labelledby="media-heading" className="bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2
          id="media-heading"
          className="text-center font-sans text-2xl font-semibold tracking-[0.15em] text-navy sm:text-3xl"
        >
          MEDIA
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-sm text-ink/70">
          {/* PLACEHOLDER — section content (interviews, press, videos) to be added. */}
          Interviews, press features, and video content will appear here soon.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {placeholderSlots.map((slot, index) => (
            <motion.div
              key={slot.label}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.08 }}
              className="flex aspect-square flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-navy/20 bg-white/50 p-4 text-center"
            >
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="text-navy/40"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <path d="M3 15l4.5-4.5a1.5 1.5 0 0 1 2.12 0L15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="16" cy="9" r="1.5" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <span className="text-xs font-medium uppercase tracking-wide text-navy/50">
                {slot.label}
              </span>
              <span className="text-xs text-navy/40">Coming soon</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
