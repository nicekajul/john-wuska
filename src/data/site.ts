export interface NavItem {
  label: string;
  href: `#${string}`;
}

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Books", href: "#books" },
  { label: "About", href: "#about" },
  { label: "Media", href: "#media" },
  { label: "Contact", href: "#contact" },
];

export type SocialKind = "facebook" | "x" | "instagram" | "goodreads";

export interface SocialLink {
  label: string;
  kind: SocialKind;
  href: string;
}

// PLACEHOLDER — author to confirm real social profile URLs.
export const socialLinks: SocialLink[] = [
  { label: "Facebook", kind: "facebook", href: "https://facebook.com/" },
  { label: "Twitter / X", kind: "x", href: "https://x.com/" },
  { label: "Instagram", kind: "instagram", href: "https://instagram.com/" },
  { label: "Goodreads", kind: "goodreads", href: "https://goodreads.com/" },
];

export const siteConfig = {
  authorName: "John Wuska",
  wordmarkLine1: "JOHN WUSKA,",
  wordmarkLine2: "AUTHOR",
  siteUrl: "https://www.johnwuska.com",
  description:
    "Official website of author John Wuska — discover his books, learn his story, and connect.",
  poweredByName: "Author's Tranquility Press",
};
