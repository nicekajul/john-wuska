import type { SocialKind } from "../data/site";

const paths: Record<SocialKind, string> = {
  facebook:
    "M13.5 9H15V6.5h-1.75C11.68 6.5 10.5 7.68 10.5 9.25V11H9v2.5h1.5V19h2.5v-5.5h1.75L15 11h-2V9.5c0-.28.22-.5.5-.5Z",
  x: "M6 6l12 12M18 6L6 18",
  instagram:
    "M8.5 6h7A2.5 2.5 0 0 1 18 8.5v7a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 6 15.5v-7A2.5 2.5 0 0 1 8.5 6Z M12 9.75a2.25 2.25 0 1 1 0 4.5 2.25 2.25 0 0 1 0-4.5Z M15.75 8.25h.01",
  goodreads:
    "M12 6.5A5.5 5.5 0 1 0 17.5 12 5.5 5.5 0 0 0 12 6.5Zm0 8.5a3 3 0 1 1 3-3 3 3 0 0 1-3 3Z M17.5 5v14",
};

interface SocialIconProps {
  kind: SocialKind;
  className?: string;
}

export function SocialIcon({ kind, className = "" }: SocialIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeWidth="1.25" />
      <path
        d={paths[kind]}
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
