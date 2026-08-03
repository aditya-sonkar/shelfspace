export const BOOK_STATUS = {
  WANT_TO_READ: "want-to-read",
  READING: "reading",
  COMPLETED: "completed",
} as const;

export type BookStatus = (typeof BOOK_STATUS)[keyof typeof BOOK_STATUS];

export const BOOK_STATUS_OPTIONS: { label: string; value: BookStatus }[] = [
  { label: "Want to Read", value: "want-to-read" },
  { label: "Reading", value: "reading" },
  { label: "Completed", value: "completed" },
];

export const BOOK_STATUS_BADGE_VARIANTS: Record<
  BookStatus,
  { label: string; colorClass: string }
> = {
  "want-to-read": {
    label: "Want to Read",
    colorClass:
      "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
  },
  reading: {
    label: "Reading",
    colorClass:
      "bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30",
  },
  completed: {
    label: "Completed",
    colorClass:
      "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  },
};
