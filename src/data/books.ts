import book1Cover from "../assets/Book1.jpg";
import book2Cover from "../assets/book2.jpg";

export interface Book {
  /** URL-safe identifier, also used as the detail-modal anchor. */
  slug: string;
  title: string;
  tagline: string;
  /** 1-2 sentence blurb shown on the book card. Placeholder until supplied. */
  shortDescription: string;
  /** Longer description shown in the "Learn More" detail view. Placeholder until supplied. */
  description: string;
  cover: string;
  coverAlt: string;
  amazonUrl: string;
  /** False while a book is not yet live on Amazon under this listing. */
  published: boolean;
}

export const books: Book[] = [
  {
    slug: "yikes",
    title: "Yikes!",
    tagline: "One wrong choice changes everything.",
    // PLACEHOLDER — author to supply a short book blurb.
    shortDescription:
      "Placeholder blurb for Yikes! — replace with a short 1-2 sentence hook for the card.",
    // PLACEHOLDER — author to supply full book description/synopsis.
    description:
      "Placeholder synopsis for Yikes! — replace with the author's official book description.",
    cover: book1Cover,
    coverAlt: "Cover art for Yikes! by John Wuska",
    amazonUrl: "https://www.amazon.com/Yikes-John-Wuska/dp/B0HF1QDLBH/",
    published: true,
  },
  {
    slug: "oops",
    title: "Oops!",
    tagline: "A wild journey of mistakes and redemption.",
    // PLACEHOLDER — author to supply a short book blurb.
    shortDescription:
      "Placeholder blurb for Oops! — replace with a short 1-2 sentence hook for the card.",
    // PLACEHOLDER — author to supply full book description/synopsis.
    description:
      "Placeholder synopsis for Oops! — replace with the author's official book description.",
    cover: book2Cover,
    coverAlt: "Cover art for Oops! by John Wuska",
    // TODO: replace with new edition link once published
    amazonUrl: "https://www.amazon.com/Oops-John-Wuska-ebook/dp/B0CSFCXGTX/",
    published: true,
  },
];
