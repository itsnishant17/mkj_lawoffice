/**
 * Target keyword clusters. Modern Google largely ignores the meta keywords
 * tag, but keeping an explicit, page-scoped map here does three useful things:
 *   1. documents the search intent each page is built to win,
 *   2. keeps titles/descriptions/H1s honest to that intent, and
 *   3. feeds the (still-harmless) keywords meta and internal review.
 *
 * The flagship target is "leasehold to freehold conversion in Delhi" and its
 * variants — owned by the dedicated service page to avoid cannibalising it
 * from the home page.
 */
export const brandKeywords = [
  "Mukesh Kumar Jha & Advocates",
  "property advocate Delhi",
  "property lawyer New Delhi",
  "advocate DDA Vikas Sadan INA",
];

export const homeKeywords = [
  "property advocate in Delhi",
  "property lawyer in New Delhi",
  "leasehold to freehold conversion Delhi",
  "DDA freehold conversion",
  "L&DO freehold conversion advocate",
  "property registration Delhi",
  "property mutation Delhi",
  "conveyancing advocate Delhi",
  "DDA property lawyer",
  "property title verification Delhi",
];

export const servicesKeywords = [
  "property law services Delhi",
  "freehold conversion services Delhi",
  "DDA L&DO conversion Delhi",
  "property registration and mutation Delhi",
  "deed drafting advocate Delhi",
  "GPA SPA drafting Delhi",
  "will drafting Delhi",
  "succession certificate Delhi",
  "stamp duty Delhi property",
  "certified copy of sale deed Delhi",
];

export const serviceKeywords = {
  "leasehold-to-freehold-conversion": [
    "leasehold to freehold conversion in Delhi",
    "DDA freehold conversion",
    "L&DO freehold conversion",
    "freehold conversion charges Delhi",
    "convert leasehold property to freehold Delhi",
    "DDA flat freehold conversion",
    "conveyance deed Delhi",
    "freehold conversion advocate Delhi",
    "Vikas Sadan freehold conversion",
    "leasehold to freehold DDA process",
  ],
  "property-registration": [
    "property registration in Delhi",
    "sale deed registration Delhi",
    "lease deed registration Delhi",
    "sub-registrar Delhi property",
    "property registry advocate Delhi",
    "e-stamping and registration Delhi",
  ],
  "property-mutation": [
    "property mutation in Delhi",
    "MCD mutation Delhi",
    "DDA mutation",
    "mutation after sale or inheritance Delhi",
    "dakhil kharij Delhi",
    "municipal record update property Delhi",
  ],
  "deed-drafting": [
    "sale deed drafting Delhi",
    "gift deed drafting Delhi",
    "lease deed drafting Delhi",
    "relinquishment deed Delhi",
    "conveyancing advocate Delhi",
    "property document drafting Delhi",
  ],
  "power-of-attorney": [
    "power of attorney drafting Delhi",
    "GPA drafting Delhi",
    "SPA drafting Delhi",
    "NRI power of attorney India",
    "power of attorney registration Delhi",
    "property power of attorney advocate",
  ],
  "legal-heir-succession-certificate": [
    "legal heir certificate Delhi",
    "succession certificate Delhi",
    "surviving member certificate SDM Delhi",
    "succession certificate for property Delhi",
    "legal heir certificate advocate Delhi",
    "inheritance documentation Delhi",
  ],
  "will-drafting-inheritance": [
    "will drafting in Delhi",
    "property inheritance advocate Delhi",
    "will registration Delhi",
    "probate advocate Delhi",
    "intestate succession Delhi",
    "estate planning Delhi",
  ],
  "title-search-legal-opinion": [
    "property title search Delhi",
    "legal opinion on property Delhi",
    "title verification before purchase Delhi",
    "property due diligence Delhi",
    "encumbrance check Delhi",
    "DDA property title verification",
  ],
  "stamp-duty-valuation": [
    "stamp duty in Delhi property",
    "circle rate valuation Delhi",
    "stamp duty calculation Delhi",
    "e-stamping Delhi",
    "stamp duty adjudication Delhi",
    "stamp duty advocate Delhi",
  ],
  "certified-copies": [
    "certified copy of sale deed Delhi",
    "lost sale deed Delhi",
    "certified copy from sub-registrar Delhi",
    "duplicate registered deed Delhi",
    "old property records Delhi",
    "registry record search Delhi",
  ],
  "dda-documentation-regularization": [
    "DDA documentation Delhi",
    "DDA conveyance deed",
    "DDA allotment regularization",
    "DDA restoration of allotment",
    "DDA possession letter advocate",
    "DDA record correction Delhi",
  ],
};
