import { site } from "@/lib/site";

// Brand icons drawn inline (lucide no longer ships brand logos). 20px, currentColor.
const ICONS: Record<keyof typeof site.social, { label: string; svg: React.ReactNode }> = {
  linkedin: {
    label: "LinkedIn",
    svg: <path fill="currentColor" d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zm1.78 13.02H3.56V9h3.56v11.45z" />,
  },
  instagram: {
    label: "Instagram",
    svg: (
      <g fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" stroke="none" />
      </g>
    ),
  },
  facebook: {
    label: "Facebook",
    svg: <path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" d="M17.5 2.5h-3a5 5 0 0 0-5 5v3h-3v4h3v7h4v-7h3l1-4h-4v-3a1 1 0 0 1 1-1h3z" />,
  },
  x: {
    label: "X",
    svg: <path fill="currentColor" d="M17.75 2.5h3.07l-6.7 7.66 7.88 10.42h-6.17l-4.83-6.32-5.53 6.32H2.39l7.17-8.2L2 2.5h6.33l4.37 5.78 5.05-5.78zm-1.08 16.24h1.7L7.4 4.24H5.58l11.09 14.5z" />,
  },
};

/** Social profile links; only the ones set in lib/site.ts are shown. */
export function SocialIcons() {
  const links = (Object.keys(ICONS) as (keyof typeof ICONS)[]).filter((k) => site.social[k]);
  if (!links.length) return null;
  return (
    <ul className="social">
      {links.map((k) => (
        <li key={k}>
          <a href={site.social[k]!} target="_blank" rel="noopener noreferrer" aria-label={`OakVera on ${ICONS[k].label}`}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>{ICONS[k].svg}</svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
