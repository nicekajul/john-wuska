import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import type { Book } from "../data/books";
import { Button } from "./Button";

interface BookModalProps {
  book: Book | null;
  onClose: () => void;
}

export function BookModal({ book, onClose }: BookModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = book ? `book-modal-title-${book.slug}` : undefined;

  useEffect(() => {
    if (!book) return;

    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [book, onClose]);

  return (
    <AnimatePresence>
      {book && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/60 px-4 py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? {} : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-lg rounded-2xl bg-cream p-6 shadow-xl sm:p-8"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full text-navy/70 hover:bg-navy/5 hover:text-navy"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <div className="flex flex-col gap-6 sm:flex-row">
              <img
                src={book.cover}
                alt={book.coverAlt}
                loading="lazy"
                className="mx-auto h-56 w-auto rounded-lg object-cover shadow-md sm:mx-0 sm:h-64"
              />
              <div className="flex flex-col">
                <h3 id={titleId} className="font-sans text-2xl font-semibold text-navy">
                  {book.title}
                </h3>
                <p className="mt-1 text-sm font-medium italic text-navy/70">
                  {book.tagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink">
                  {book.description}
                </p>
                <div className="mt-6">
                  <Button
                    href={book.amazonUrl}
                    target="_blank"
                    rel="noopener"
                    variant="primary"
                  >
                    {book.published ? "Buy Now" : "Pre-order"}
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
