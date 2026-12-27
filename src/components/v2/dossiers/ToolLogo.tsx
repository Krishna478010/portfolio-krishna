export function ToolLogo({ name }: { name: string }) {
  const key = name.toLowerCase();

  if (key.includes("python")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <path
          fill="#3776AB"
          d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9v2h4.4v.6H6S3 6.2 3 10.7s2.6 4.4 2.6 4.4h1.6v-2.1s-.1-2.6 2.5-2.6h4.4s2.4 0 2.4-2.4V4.4S16.9 2 11.9 2zm-2.4 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"
        />
        <path
          fill="#FFD43B"
          d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9v-2h-4.4v-.6H18s3 .3 3-4.2-2.6-4.4-2.6-4.4h-1.6v2.1s.1 2.6-2.5 2.6H9.9s-2.4 0-2.4 2.4v3.6S7.1 22 12.1 22zm2.4-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"
        />
      </svg>
    );
  }

  if (key.includes("n8n")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <circle cx="5" cy="12" r="2.6" fill="#EA4B71" />
        <circle cx="12" cy="12" r="2.6" fill="#EA4B71" />
        <circle cx="19" cy="7.5" r="2.4" fill="#EA4B71" />
        <circle cx="19" cy="16.5" r="2.4" fill="#EA4B71" />
        <path
          d="M7.6 12h1.8m5.1-.7 2.4-2.4m-2.4 3.8 2.4 2.4"
          stroke="#EA4B71"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key.includes("javascript")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E" />
        <text
          x="12"
          y="17"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="700"
          fill="#111111"
          fontFamily="sans-serif"
        >
          JS
        </text>
      </svg>
    );
  }

  if (key.includes("postgres")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <ellipse cx="12" cy="6.5" rx="7.5" ry="3.2" fill="#336791" />
        <path
          d="M4.5 6.5v10.5c0 1.8 3.4 3.2 7.5 3.2s7.5-1.4 7.5-3.2V6.5"
          fill="none"
          stroke="#336791"
          strokeWidth="2"
        />
        <path
          d="M4.5 11.8c0 1.8 3.4 3.2 7.5 3.2s7.5-1.4 7.5-3.2"
          fill="none"
          stroke="#336791"
          strokeWidth="1.6"
        />
      </svg>
    );
  }

  if (key.includes("sql")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <ellipse cx="12" cy="6" rx="7" ry="2.8" fill="#0284C7" />
        <path
          d="M5 6v11.5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8V6"
          fill="none"
          stroke="#0284C7"
          strokeWidth="1.9"
        />
        <path
          d="M5 11.5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8"
          fill="none"
          stroke="#0284C7"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  if (key.includes("tableau")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <path
          d="M12 3v18M3 12h18"
          stroke="#E97627"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M7 5.5v4M5 7.5h4M17 5.5v4M15 7.5h4M7 14.5v4M5 16.5h4M17 14.5v4M15 16.5h4"
          stroke="#4E79A7"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key.includes("power bi")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <rect x="4" y="13" width="3.8" height="8" rx="1" fill="#E6AD10" />
        <rect x="10.1" y="9" width="3.8" height="12" rx="1" fill="#F2C811" />
        <rect x="16.2" y="4" width="3.8" height="17" rx="1" fill="#D99B00" />
      </svg>
    );
  }

  if (key.includes("looker")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <circle cx="13.5" cy="14" r="5" fill="none" stroke="#4285F4" strokeWidth="2.4" />
        <circle cx="9.5" cy="8" r="2.8" fill="none" stroke="#34A853" strokeWidth="2.2" />
        <circle cx="15.5" cy="6" r="1.7" fill="#FBBC05" />
      </svg>
    );
  }

  if (key.includes("supabase")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <path
          fill="#3ECF8E"
          d="M13.3 21.3c-.6.7-1.8.3-1.8-.6v-7.1h7.2c1.3 0 2 1.5 1.1 2.5l-6.5 5.2z"
        />
        <path
          fill="#24B47E"
          d="M10.7 2.7c.6-.7 1.8-.3 1.8.6v7.1H5.3c-1.3 0-2-1.5-1.1-2.5l6.5-5.2z"
        />
      </svg>
    );
  }

  if (key.includes("django")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="3" fill="#092E20" />
        <text
          x="12"
          y="16.2"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="700"
          fill="#FFFFFF"
          fontFamily="sans-serif"
        >
          dj
        </text>
      </svg>
    );
  }

  if (key.includes("next.js")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#111111" />
        <path
          d="M8.5 16.5V7.8l7.4 9.5M15.5 7.8v5.5"
          stroke="#FFFFFF"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key.includes("react")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="2" fill="#087EA4" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" fill="none" stroke="#087EA4" strokeWidth="1.4" />
        <ellipse
          cx="12"
          cy="12"
          rx="9"
          ry="3.6"
          fill="none"
          stroke="#087EA4"
          strokeWidth="1.4"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9"
          ry="3.6"
          fill="none"
          stroke="#087EA4"
          strokeWidth="1.4"
          transform="rotate(120 12 12)"
        />
      </svg>
    );
  }

  if (key.includes("tailwind")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <path
          fill="#06B6D4"
          d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6zm-5 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C10.6 13.2 9.5 12 7 12z"
        />
      </svg>
    );
  }

  if (key.includes("midtrans")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <rect x="4" y="6" width="3.5" height="12" rx="1.5" fill="#002855" />
        <rect x="10.25" y="4" width="3.5" height="16" rx="1.5" fill="#0077C8" />
        <rect x="16.5" y="6" width="3.5" height="12" rx="1.5" fill="#00A9E0" />
      </svg>
    );
  }

  if (key.includes("git")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <circle cx="7" cy="6" r="2.2" fill="#F05032" />
        <circle cx="7" cy="18" r="2.2" fill="#F05032" />
        <circle cx="17" cy="10" r="2.2" fill="#F05032" />
        <path
          d="M7 8.2v7.6M7 15.8c0-3 10-1.5 10-3.6"
          fill="none"
          stroke="#F05032"
          strokeWidth="1.9"
        />
      </svg>
    );
  }

  if (key.includes("blender")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <circle cx="14" cy="13.5" r="5.5" fill="none" stroke="#EA7600" strokeWidth="2.4" />
        <circle cx="14" cy="13.5" r="2.2" fill="#265787" />
        <path
          d="M4 11h7.5M6.5 7l4.5 3.5M6 16.5l3.5-2"
          stroke="#EA7600"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key.includes("figma")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <path fill="#F24E1E" d="M8 3h4v6H8a3 3 0 0 1 0-6z" />
        <path fill="#FF7262" d="M12 3h4a3 3 0 0 1 0 6h-4V3z" />
        <path fill="#A259FF" d="M8 9h4v6H8a3 3 0 0 1 0-6z" />
        <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
        <path fill="#0ACF83" d="M8 15h4v3a3 3 0 1 1-4-3z" />
      </svg>
    );
  }

  if (key.includes("excel")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <rect width="18" height="18" x="3" y="3" rx="2.5" fill="#1D6F42" />
        <text
          x="12"
          y="16"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="700"
          fill="#FFFFFF"
          fontFamily="sans-serif"
        >
          X
        </text>
      </svg>
    );
  }

  if (key.includes("canva")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="#00C4CC" />
        <text
          x="12"
          y="15.8"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="700"
          fill="#FFFFFF"
          fontFamily="sans-serif"
        >
          C
        </text>
      </svg>
    );
  }

  if (key.includes("illustrator")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="3" fill="#330000" />
        <text
          x="12"
          y="16"
          textAnchor="middle"
          fontSize="10"
          fontWeight="700"
          fill="#FF9A00"
          fontFamily="sans-serif"
        >
          Ai
        </text>
      </svg>
    );
  }

  if (key.includes("photoshop")) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="3" fill="#001E36" />
        <text
          x="12"
          y="16"
          textAnchor="middle"
          fontSize="10"
          fontWeight="700"
          fill="#31A8FF"
          fontFamily="sans-serif"
        >
          Ps
        </text>
      </svg>
    );
  }

  return (
    <span
      className="inline-block h-2 w-2 shrink-0 rounded-full bg-burgundy/75"
      aria-hidden="true"
    />
  );
}
