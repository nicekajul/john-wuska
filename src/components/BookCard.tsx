import { motion, useReducedMotion } from "framer-motion";
import type { Book } from "../data/books";
import { Button } from "./Button";

interface BookCardProps {
  book: Book;
  onLearnMore: (book: Book) => void;
}

export function BookCard({ book, onLearnMore }: BookCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex gap-7 rounded-xl bg-white/60 p-7 shadow-sm ring-1 ring-navy/5 sm:gap-8 sm:p-8"
    >
      <img
        src={book.cover}
        alt={book.coverAlt}
        loading="lazy"
        width={192}
        height={288}
        className="h-52 w-36 shrink-0 rounded-md object-cover shadow-md sm:h-72 sm:w-48"
      />

      <div className="flex flex-col">
        <h3 className="font-sans text-lg font-semibold tracking-wide text-navy sm:text-xl">
          {book.title.toUpperCase()}
        </h3>
        <p className="mt-1 text-sm font-medium italic text-navy/70">
          {book.tagline}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink/80 sm:text-base">
          {book.shortDescription}
        </p>

        <div className="mt-auto flex flex-wrap gap-3 pt-4">
          <Button
            variant="secondary"
            onClick={() => onLearnMore(book)}
            className="px-5 py-2 text-xs sm:text-sm"
          >
            Learn More
          </Button>
          <Button
            href={book.amazonUrl}
            target="_blank"
            rel="noopener"
            variant="primary"
            className="px-5 py-2 text-xs sm:text-sm"
          >
            Buy Now
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
