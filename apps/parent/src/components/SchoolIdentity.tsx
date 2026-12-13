import type { School } from '../types/models';

// Words that carry no identity in a school name ("Les Papillons" -> "P").
const MINOR_WORDS = new Set(['de', 'des', 'du', 'la', 'le', 'les', 'et', "l'", "d'"]);

export function schoolInitials(name: string): string {
  const words = name
    .split(/[\s-]+/)
    .filter((w) => w && !MINOR_WORDS.has(w.toLowerCase()));
  const letters = words.map((w) => w[0]!.toUpperCase());
  return (letters[0] ?? '?') + (letters[1] ?? '');
}

interface SchoolIdentityProps {
  school: School;
}

/** The school is the brand parents know: its logo (or initials) and name lead the header. */
export function SchoolIdentity({ school }: SchoolIdentityProps) {
  return (
    <div className="flex min-w-0 items-center gap-2">
      {school.logoUrl ? (
        <img src={school.logoUrl} alt="" className="size-8 shrink-0 rounded-lg object-cover" />
      ) : (
        <span
          aria-hidden="true"
          className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-payskool-navy text-xs font-bold text-white"
        >
          {schoolInitials(school.name)}
        </span>
      )}
      <span className="truncate text-sm font-bold text-payskool-navy">{school.name}</span>
    </div>
  );
}
