/* Lightweight line icons used across the site (stroke = currentColor). */

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export const IconConvert = (p) => (
  <svg {...base} {...p}>
    <path d="M4 8h11l-3-3M20 16H9l3 3" />
    <path d="M17 3v4M7 17v4" opacity="0.5" />
  </svg>
);

export const IconRegister = (p) => (
  <svg {...base} {...p}>
    <path d="M8 3h6l4 4v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
    <path d="M14 3v4h4" />
    <path d="M9.5 14.5l1.6 1.6L15 12.5" />
  </svg>
);

export const IconDeed = (p) => (
  <svg {...base} {...p}>
    <path d="M6 3h9l3 3v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
    <path d="M9 9h6M9 12.5h6M9 16h4" />
  </svg>
);

export const IconAttorney = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3l7 3v5c0 4.2-2.9 7.6-7 8.9-4.1-1.3-7-4.7-7-8.9V6l7-3Z" />
    <path d="M12 8v6M9 11h6" />
  </svg>
);

export const IconSearch = (p) => (
  <svg {...base} {...p}>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="M15.5 15.5 20 20" />
    <path d="M8 10.5h5M8 8h3" opacity="0.6" />
  </svg>
);

export const IconStamp = (p) => (
  <svg {...base} {...p}>
    <path d="M9 3h6a2 2 0 0 1 2 2c0 2-1.5 3-1.5 4.5V12H8.5V9.5C8.5 8 7 7 7 5a2 2 0 0 1 2-2Z" />
    <path d="M5 15h14M5 21h14" />
    <path d="M7 15v6M17 15v6" opacity="0.5" />
  </svg>
);

export const IconBuilding = (p) => (
  <svg {...base} {...p}>
    <path d="M4 21V6l7-3v18M11 21h9V10l-9-4" />
    <path d="M15 10v.01M15 13.5v.01M15 17v.01M7.5 8v.01M7.5 11.5v.01M7.5 15v.01" />
  </svg>
);

export const IconWill = (p) => (
  <svg {...base} {...p}>
    <path d="M7 3h7l4 4v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
    <path d="M13 3v4h4" />
    <path d="M9 12.5h5M9 15.5h3" />
    <path d="M11.5 8.5c.9 0 1.6.7 1.6 1.6" opacity="0.6" />
  </svg>
);

export const IconTransfer = (p) => (
  <svg {...base} {...p}>
    <path d="M4 9h12M13 5l4 4-4 4" />
    <path d="M20 15H8M11 19l-4-4 4-4" />
  </svg>
);

export const IconCertificate = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="9" r="5.2" />
    <path d="M9.2 13.2 7.5 21l4.5-2.6 4.5 2.6-1.7-7.8" />
    <path d="M12 6.6v2.4l1.6 1" opacity="0.7" />
  </svg>
);

export const IconCopy = (p) => (
  <svg {...base} {...p}>
    <rect x="8.5" y="8.5" width="11" height="12.5" rx="2" />
    <path d="M5.5 15.5V5.5a2 2 0 0 1 2-2h8" />
  </svg>
);

/* UI / contact icons */
export const IconPhone = (p) => (
  <svg {...base} {...p}>
    <path d="M6.5 3.5 9 4l1 4-2 1.4a12 12 0 0 0 5.6 5.6L15 13l4 1 .5 2.5a2 2 0 0 1-2 2.4A15.5 15.5 0 0 1 4.1 5.5a2 2 0 0 1 2.4-2Z" />
  </svg>
);

export const IconPin = (p) => (
  <svg {...base} {...p}>
    <path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
);

export const IconClock = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 1.8" />
  </svg>
);

export const IconMail = (p) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
    <path d="m4.5 7 7.5 5.5L19.5 7" />
  </svg>
);

export const IconArrow = (p) => (
  <svg {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const IconCheck = (p) => (
  <svg {...base} {...p}>
    <path d="M4.5 12.5 9 17 19.5 6.5" />
  </svg>
);

export const IconScale = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3v18M7 21h10M5 7h14M8 4l-3 9M8 4l3 3M16 4l3 9M16 4l-3 3" />
    <path d="M2 13a3 3 0 0 0 6 0M16 13a3 3 0 0 0 6 0" />
  </svg>
);

export const IconShield = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3l7 3v5c0 4.2-2.9 7.6-7 8.9-4.1-1.3-7-4.7-7-8.9V6l7-3Z" />
    <path d="M9 11.5 11 13.5 15 9.5" />
  </svg>
);

export const IconHandshake = (p) => (
  <svg {...base} {...p}>
    <path d="M3 12l4-4 5 2 5-2 4 4" />
    <path d="M7 8v6a2 2 0 0 0 2 2l3-2 3 2a2 2 0 0 0 2-2V8" />
  </svg>
);

/* Land parcel mark — used for L&DO (Land & Development Office) matters,
   kept visually distinct from the DDA building mark. */
export const IconLand = (p) => (
  <svg {...base} {...p}>
    <path d="M3 20V9l9-6 9 6v11" />
    <path d="M3 20h18M8 20v-7h8v7" opacity="0.6" />
    <path d="M12 3v6" opacity="0.5" />
  </svg>
);
