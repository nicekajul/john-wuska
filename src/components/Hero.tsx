import { motion, useReducedMotion } from "framer-motion";
import portrait from "../assets/portrait-cutout.png";
import { smoothScrollToHash } from "../lib/smoothScroll";
import { Button } from "./Button";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      aria-label="Welcome"
      className="relative overflow-hidden bg-gradient-to-b from-navy to-navy-dark"
    >
      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 py-10 sm:px-6 md:flex-row md:items-end md:gap-8 md:py-0 lg:px-8">
        <motion.img
          src={portrait}
          alt="Portrait of author John Wuska"
          loading="eager"
          fetchPriority="high"
          initial={shouldReduceMotion ? false : { opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="block h-auto w-full max-w-xs shrink-0 self-center md:w-2/5 md:max-w-none md:self-end"
        />

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          className="w-full py-8 text-center md:w-3/5 md:py-16 md:text-left"
        >
          <h1 className="font-sans text-3xl font-semibold leading-tight text-cream sm:text-4xl lg:text-5xl">
            Welcome to My Official Website
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-cream/85 md:mx-0">
            {/* PLACEHOLDER — author to supply welcome copy. */}
            This is placeholder introduction text. Replace it with a short,
            warm welcome from John introducing himself and his books.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
            <Button
              href="#books"
              variant="primary"
              onClick={(event) => smoothScrollToHash(event, "#books")}
            >
              Explore the Books
            </Button>
            <Button
              href="#about"
              variant="secondary"
              onClick={(event) => smoothScrollToHash(event, "#about")}
            >
              About John
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
