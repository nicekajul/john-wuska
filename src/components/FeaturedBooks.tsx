import { useState } from "react";
import { books, type Book } from "../data/books";
import { BookCard } from "./BookCard";
import { BookModal } from "./BookModal";

export function FeaturedBooks() {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  return (
    <section id="books" aria-labelledby="books-heading" className="bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2
          id="books-heading"
          className="text-center font-sans text-2xl font-semibold tracking-[0.15em] text-navy sm:text-3xl"
        >
          FEATURED BOOKS
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 md:grid-cols-2 md:gap-8">
          {books.map((book) => (
            <BookCard key={book.slug} book={book} onLearnMore={setSelectedBook} />
          ))}
        </div>
      </div>

      <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
    </section>
  );
}
