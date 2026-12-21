export function ArchivalSealSvg({
  className = "h-16 w-16",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <path
          id="archival-seal-circle"
          d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
        />
      </defs>
      <circle
        cx="60"
        cy="60"
        r="56"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle
        cx="60"
        cy="60"
        r="33"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="2 3"
      />
      <text
        fill="currentColor"
        fontSize="8.6"
        fontWeight="600"
        letterSpacing="2.3"
        className="font-mono uppercase"
      >
        <textPath href="#archival-seal-circle" startOffset="2%">
          VERIFIED DOSSIER · DATA &amp; AUTOMATION ·
        </textPath>
      </text>
      <text
        x="60"
        y="56"
        textAnchor="middle"
        fill="currentColor"
        fontSize="13"
        fontWeight="700"
        letterSpacing="1.2"
        className="font-display"
      >
        KMP
      </text>
      <text
        x="60"
        y="71"
        textAnchor="middle"
        fill="currentColor"
        fontSize="9.5"
        fontWeight="600"
        letterSpacing="1.4"
        className="font-mono"
      >
        2026
      </text>
    </svg>
  );
}

export function BinderClipSvg({
  className = "h-11 w-9",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 44 56"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {/* Metallic wire arms */}
      <path
        d="M15 26 C11 16, 13 6, 22 6 C31 6, 33 16, 29 26"
        fill="none"
        stroke="#8C8C8C"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M17 26 C15 17, 16.5 9.5, 22 9.5 C27.5 9.5, 29 17, 27 26"
        fill="none"
        stroke="#D4D4D0"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Black folded steel clamp */}
      <path
        d="M8 25 L36 25 L39 49 C39 51 37.5 52 35.5 52 L8.5 52 C6.5 52 5 51 5 49 Z"
        fill="#111111"
      />
      {/* Top specular highlight lip */}
      <rect x="8" y="25" width="28" height="3.2" rx="1.2" fill="#2E2E2E" />
      <rect x="7" y="45" width="30" height="2" rx="1" fill="#262626" />
      {/* Clamp wire hinges */}
      <circle cx="15" cy="27" r="2.1" fill="#8C8C8C" />
      <circle cx="29" cy="27" r="2.1" fill="#8C8C8C" />
    </svg>
  );
}
