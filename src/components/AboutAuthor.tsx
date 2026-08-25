import { motion, useReducedMotion } from "framer-motion";
import portrait from "../assets/portrait-cutout.png";

export function AboutAuthor() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-gradient-to-b from-navy to-navy-dark py-16 sm:py-20"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 sm:px-6 md:flex-row-reverse md:gap-14 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full max-w-xs shrink-0 md:w-2/5 md:max-w-none"
        >
          <div className="mx-auto flex aspect-square w-56 items-end justify-center overflow-hidden rounded-full bg-cream/10 ring-4 ring-gold/60 sm:w-72 md:w-full">
            <img
              src={portrait}
              alt="Portrait of author John Wuska"
              loading="lazy"
              className="h-[112%] w-auto max-w-none"
            />
          </div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          className="w-full text-center md:w-3/5 md:text-left"
        >
          <h2
            id="about-heading"
            className="font-sans text-2xl font-semibold tracking-[0.15em] text-cream sm:text-3xl"
          >
            ABOUT THE AUTHOR
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-cream/85">
            {/* PLACEHOLDER — author to supply real biography copy. */}
            <p>
              This is placeholder biography text. Replace it with John's
              story — where he's from, what led him to writing, and what
              readers can expect from his books.
            </p>
            <p>
              A second placeholder paragraph can cover accolades, hobbies, or
              a personal note to readers. Keep it warm and in John's voice.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
