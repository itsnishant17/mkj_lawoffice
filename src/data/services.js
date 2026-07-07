import {
  IconConvert,
  IconRegister,
  IconTransfer,
  IconDeed,
  IconAttorney,
  IconCertificate,
  IconWill,
  IconSearch,
  IconStamp,
  IconCopy,
  IconBuilding,
} from "../components/Icons.jsx";

/* Property-law practice areas.
   Card fields: slug, icon, title, tag, desc, featured.
   Page fields: seo {title, description} and page {lead, overview, help,
   steps, documents, faqs} power /services/<slug> with dedicated SEO. */
export const services = [
  {
    slug: "leasehold-to-freehold-conversion",
    icon: IconConvert,
    title: "Leasehold to Freehold Conversion",
    tag: "DDA & L&DO",
    desc: "Legal representation for converting leasehold DDA and L&DO properties to freehold, from title verification and conversion charges to the NOC and the conveyance deed that vests freehold ownership in your name.",
    featured: true,
    seo: {
      title: "Leasehold to Freehold Conversion in Delhi | DDA & L&DO",
      description:
        "Advocate-led leasehold to freehold conversion for DDA and L&DO properties in Delhi. Conversion charges, NOC and conveyance deed handled end to end. Chambers at DDA Vikas Sadan, INA.",
    },
    page: {
      lead: "Convert your leasehold plot or flat into absolute freehold ownership, conducted by the advocate from first document to registered conveyance deed.",
      overview: [
        "A leasehold property in Delhi is held under a lease from the allotting authority, most commonly the Delhi Development Authority (DDA) or the Land and Development Office (L&DO). The lease restricts how the property can be sold, gifted or mortgaged, and many transactions require prior permission of the lessor. Conversion to freehold vests absolute ownership in you, removes those restrictions and makes every future transfer simpler and cleaner.",
        "The chambers of Mukesh Kumar Jha & Advocates sit inside the DDA Vikas Sadan premises at INA, the very complex where a large share of conversion work is processed. We examine your papers, compute the conversion charges, prepare and file the application, respond to objections raised during scrutiny, and see the conveyance deed through execution and registration.",
      ],
      help: [
        "Eligibility assessment of DDA and L&DO leasehold plots, flats and shops",
        "Computation of conversion charges and clearance of outstanding dues",
        "Conversion applications founded on registered documents or GPA chains",
        "Replies to deficiency letters and objections during scrutiny",
        "Execution and registration of the Conveyance Deed",
        "Mutation of the freehold property in municipal records after conversion",
      ],
      steps: [
        {
          title: "Document Review & Eligibility",
          desc: "We examine the allotment letter, possession papers, lease deed and any chain of transfer documents to confirm the property qualifies for conversion.",
        },
        {
          title: "Application & Conversion Charges",
          desc: "The prescribed application is prepared and filed with the DDA or L&DO along with computed conversion charges and supporting affidavits and undertakings.",
        },
        {
          title: "Scrutiny & Objections",
          desc: "The authority scrutinises the file and may raise queries or deficiency letters. We draft the replies and appear as needed until the file is cleared.",
        },
        {
          title: "Conveyance Deed & Registration",
          desc: "On approval, the Conveyance Deed is executed and registered before the Sub-Registrar, vesting freehold title in your name, followed by mutation.",
        },
      ],
      documents: [
        "Allotment letter and demand letter",
        "Possession letter or possession slip",
        "Lease deed or hire purchase documents",
        "Chain of transfer documents (sale deed, GPA, agreement to sell, will, if any)",
        "House tax and dues clearance receipts",
        "Identity, address proof and photographs of the owner",
      ],
      faqs: [
        {
          q: "Which authorities in Delhi allow leasehold to freehold conversion?",
          a: "Conversion is granted by the lessor of the land, principally the DDA for its allotted properties and the L&DO for Central Government leased properties. The applicable scheme and charges depend on which authority holds the lease.",
        },
        {
          q: "Can a property held on GPA be converted to freehold?",
          a: "In many cases, yes. Conversion on the strength of a GPA and agreement to sell executed before the cut-off recognised by the authority is possible, subject to the scheme conditions. We assess the chain of documents before advising.",
        },
        {
          q: "What is the advantage of freehold over leasehold?",
          a: "Freehold ownership is absolute. You may sell, gift, mortgage or bequeath the property without the lessor's permission, and buyers and banks strongly prefer freehold title, which typically improves the property's value and marketability.",
        },
      ],
    },
  },
  {
    slug: "property-registration",
    icon: IconRegister,
    title: "Property Registration",
    tag: "Sub-Registrar",
    desc: "Registration of Sale Deeds, Lease Deeds and other instruments before the Sub-Registrar, with complete coordination at the registry.",
    seo: {
      title: "Property Registration in Delhi | Sale & Lease Deed",
      description:
        "Advocate-supervised property registration in Delhi. Deed drafting, e-stamping, Sub-Registrar appointments and registered deed collection handled with care.",
    },
    page: {
      lead: "Registration is what gives a property document legal life. We prepare the deed, pay the correct duty and stand with you before the Sub-Registrar.",
      overview: [
        "Under the Registration Act, a sale deed and most other instruments transferring immovable property must be registered with the jurisdictional Sub-Registrar to be legally effective. An unregistered document generally cannot be used to prove title, which is why registration must be done correctly the first time, with the correct stamp duty, correct parties and a properly drafted instrument.",
        "We handle the entire registration cycle in Delhi: drafting or vetting the deed, computing stamp duty against the applicable circle rates, arranging e-stamping, booking the Sub-Registrar appointment, and accompanying the parties for execution, biometrics and witnesses until the registered deed is returned.",
      ],
      help: [
        "Sale deed, lease deed, gift deed and relinquishment deed registration",
        "Stamp duty computation against Delhi circle rates",
        "E-stamping and payment of registration fees",
        "Appointment booking and representation at the Sub-Registrar's office",
        "Verification of parties, witnesses and identity documents",
        "Collection and safe delivery of the registered deed",
      ],
      steps: [
        {
          title: "Deed Preparation",
          desc: "The instrument is drafted or vetted, with the description of the property, consideration and covenants settled precisely.",
        },
        {
          title: "Duty & E-Stamping",
          desc: "Stamp duty and registration fee are computed on the higher of consideration or circle-rate value, and the e-stamp paper is procured.",
        },
        {
          title: "Appointment & Execution",
          desc: "An appointment is booked at the jurisdictional Sub-Registrar. The parties execute the deed with photographs, biometrics and two witnesses.",
        },
        {
          title: "Registered Deed Delivery",
          desc: "After registration the deed is collected from the registry and handed to you, along with guidance on mutation of the records.",
        },
      ],
      documents: [
        "Draft or previous title deed of the property",
        "Identity and address proof of buyer, seller and witnesses",
        "PAN cards of the parties",
        "Photographs of the parties",
        "Proof of payment of consideration where applicable",
        "No-objection or permissions where the property class requires them",
      ],
      faqs: [
        {
          q: "Is registration compulsory for a sale of property?",
          a: "Yes. A sale of immovable property of value above the nominal threshold requires a registered sale deed. Without registration the transfer is generally not recognised in law.",
        },
        {
          q: "Where is a property registered in Delhi?",
          a: "At the office of the Sub-Registrar within whose sub-district the property is situated. We identify the correct registry and book the appointment for you.",
        },
        {
          q: "How long does registration take?",
          a: "Execution before the Sub-Registrar is typically completed in a single visit once the deed and duty are in order. The registered deed is usually available for collection shortly thereafter.",
        },
      ],
    },
  },
  {
    slug: "property-mutation",
    icon: IconTransfer,
    title: "Mutation of Property",
    tag: "MCD · DDA · Revenue",
    desc: "Updating ownership in municipal and revenue records through mutation with the MCD, DDA and the concerned authorities.",
    seo: {
      title: "Property Mutation in Delhi | MCD & DDA Records",
      description:
        "Mutation of property records in Delhi after sale, gift or inheritance. MCD, DDA and revenue record updates prepared and pursued by an experienced advocate.",
    },
    page: {
      lead: "After every transfer, the record must follow the title. Mutation enters your name in the municipal and authority records that matter.",
      overview: [
        "Mutation is the updating of ownership in the records of the municipal corporation or the allotting authority after a property changes hands by sale, gift, relinquishment or inheritance. While mutation by itself does not create title, it is essential for house tax, utility records and any future dealing with the authority, and its absence is a common source of disputes and delays.",
        "We prepare and file mutation applications with the MCD and DDA, including the supporting documents each authority requires, affidavits, indemnity bonds and death certificates in inheritance cases, and we follow the file through objections until the record stands corrected in your name.",
      ],
      help: [
        "Mutation after registered sale, gift or relinquishment deeds",
        "Mutation on inheritance with or without a will",
        "MCD house tax record updates",
        "DDA records and lessor record corrections",
        "Affidavits, indemnity bonds and no-objection documentation",
        "Replies to objections and hearings before the authority",
      ],
      steps: [
        {
          title: "Record Assessment",
          desc: "We inspect the current record entry, identify the authority concerned and list the documents your case requires.",
        },
        {
          title: "Application & Supporting Papers",
          desc: "The mutation application is prepared with the deed or succession documents, affidavits and indemnities as applicable.",
        },
        {
          title: "Filing & Follow-up",
          desc: "The file is submitted to the MCD, DDA or revenue office and pursued through scrutiny, notices and any objections.",
        },
        {
          title: "Corrected Record",
          desc: "The mutation order or updated record is obtained and verified so future tax and transfer dealings proceed smoothly.",
        },
      ],
      documents: [
        "Registered deed under which the property was acquired",
        "Death certificate and legal heir documents in inheritance cases",
        "Will or succession certificate where applicable",
        "Latest house tax receipts",
        "Identity and address proof of the applicant",
        "Indemnity bond and affidavit in the prescribed form",
      ],
      faqs: [
        {
          q: "Does mutation confer ownership?",
          a: "No. Mutation is a fiscal and administrative record that follows title. Ownership flows from the registered deed or succession. Both should be consistent, which is exactly what mutation achieves.",
        },
        {
          q: "Is mutation needed after inheriting property?",
          a: "Yes. On the death of an owner the record should be brought into the names of the legal heirs, supported by the death certificate and succession documents. It prevents complications when the property is later sold or partitioned.",
        },
        {
          q: "Which office handles mutation in Delhi?",
          a: "For house tax records it is the jurisdictional MCD zone. For DDA properties, the DDA's concerned branch updates its records. We identify and pursue the correct office for your property.",
        },
      ],
    },
  },
  {
    slug: "deed-drafting",
    icon: IconDeed,
    title: "Deed Drafting & Documentation",
    tag: "Conveyancing",
    desc: "Drafting and vetting of Sale, Lease, Gift and Relinquishment deeds and allied documentation, prepared to withstand legal scrutiny.",
    seo: {
      title: "Sale, Gift & Lease Deed Drafting in Delhi | Advocate",
      description:
        "Precise drafting of sale deeds, gift deeds, lease deeds, relinquishment deeds and agreements in Delhi. Advocate-drafted documents that protect your interest.",
    },
    page: {
      lead: "A deed is read most carefully years after it is signed, usually in a dispute. We draft it so it holds.",
      overview: [
        "Every right you have in a property ultimately rests on the words of a document. Ambiguous descriptions, missing covenants and borrowed templates are the raw material of litigation. Careful conveyancing, precise parties, precise property, precise consideration and precise conditions, is the least expensive insurance a property owner can buy.",
        "We draft and vet the full range of property instruments: sale deeds, agreements to sell, gift deeds between family members, lease and rent deeds, relinquishment and release deeds among co-owners, rectification deeds for correcting past errors, and the affidavits and declarations that support them.",
      ],
      help: [
        "Sale deeds and agreements to sell",
        "Gift deeds, including gifts between close relatives",
        "Lease deeds and registered rent agreements",
        "Relinquishment and release deeds among co-heirs",
        "Rectification deeds correcting errors in registered documents",
        "Vetting of drafts received from the other side",
      ],
      steps: [
        {
          title: "Instruction & Title Review",
          desc: "We understand the transaction and read the existing title papers so the new deed sits correctly on the chain.",
        },
        {
          title: "Drafting",
          desc: "The instrument is drafted with a precise property description, consideration, covenants and conditions suited to your facts.",
        },
        {
          title: "Review with You",
          desc: "The draft is explained clause by clause and revised until it records exactly what the parties intend.",
        },
        {
          title: "Execution & Registration",
          desc: "Where registration is required, we handle stamping and the Sub-Registrar process through to the registered deed.",
        },
      ],
      documents: [
        "Existing title deed or allotment papers",
        "Identity and address proof of all parties",
        "Property tax receipt or record entry",
        "Sanctioned plan or possession papers where relevant",
        "Details of consideration and payment mode",
        "Prior agreements or family settlement, if any",
      ],
      faqs: [
        {
          q: "Does a gift deed of property require registration?",
          a: "Yes. A gift of immovable property is valid only if made by a registered gift deed attested by two witnesses. Stamp duty applies, with concessional treatment in certain family situations.",
        },
        {
          q: "What is a relinquishment deed?",
          a: "It is a deed by which one co-owner or co-heir releases their share in a property in favour of another co-owner. It must be registered, and it is frequently used to consolidate inherited property.",
        },
        {
          q: "Can an error in a registered deed be corrected?",
          a: "Yes, through a registered rectification deed executed by the parties to the original document. Typographical and descriptive errors are commonly corrected this way.",
        },
      ],
    },
  },
  {
    slug: "power-of-attorney",
    icon: IconAttorney,
    title: "Power of Attorney (GPA / SPA)",
    tag: "Drafting & Attestation",
    desc: "Drafting and attestation of General and Special Powers of Attorney for property and allied transactions.",
    seo: {
      title: "GPA & SPA Drafting in Delhi | Power of Attorney",
      description:
        "General and Special Power of Attorney drafting, attestation and registration in Delhi, including NRI powers of attorney executed abroad. Advocate guidance throughout.",
    },
    page: {
      lead: "A power of attorney places your authority in another's hands. It should say exactly how far that authority goes, and no further.",
      overview: [
        "A General Power of Attorney (GPA) authorises the holder to act broadly in the grantor's affairs, while a Special Power of Attorney (SPA) confines the authority to a specific act, such as registering one deed or appearing before one authority. For property matters in Delhi, the drafting must be exact and, in many situations, the document must be registered or duly attested to be acted upon.",
        "We draft GPAs and SPAs suited to the transaction, advise on stamping and registration, and assist NRIs whose documents are executed abroad, where attestation before the Indian Embassy or apostille, followed by stamping in India within the prescribed time, is required before the power can be used.",
      ],
      help: [
        "General Powers of Attorney for management of property and affairs",
        "Special Powers of Attorney for registration, conversion and authority work",
        "NRI powers of attorney executed before Indian missions abroad",
        "Advice on stamping, adjudication and registration requirements",
        "Revocation of powers of attorney and public notice",
        "Vetting of powers presented by the other side in a transaction",
      ],
      steps: [
        {
          title: "Scope & Drafting",
          desc: "We define the exact authority to be granted and draft the GPA or SPA so it covers what is needed and nothing more.",
        },
        {
          title: "Execution",
          desc: "The document is executed before the Sub-Registrar or notary, or before the Indian mission when the grantor is abroad.",
        },
        {
          title: "Stamping & Adjudication",
          desc: "Foreign-executed documents are stamped or adjudicated in India within the prescribed period so they are enforceable.",
        },
        {
          title: "Use & Safe Custody",
          desc: "We guide the attorney holder on presenting the power before authorities and maintaining it with the transaction record.",
        },
      ],
      documents: [
        "Identity and address proof of grantor and attorney holder",
        "Photographs of both parties",
        "Property documents to which the power relates",
        "Passport and visa pages for NRI executions",
        "Witness identity documents",
        "Earlier powers of attorney, if any, for consistency or revocation",
      ],
      faqs: [
        {
          q: "Is property sale through GPA valid?",
          a: "A GPA is an authority, not a transfer. The Supreme Court has held that GPA transactions do not convey title. Sale requires a registered sale deed, though a GPA may authorise the holder to execute one.",
        },
        {
          q: "How does an NRI execute a power of attorney?",
          a: "By signing it before the Indian Embassy or Consulate, or before a notary with apostille in convention countries. On arrival in India the document is stamped or adjudicated within the prescribed time, after which it can be acted upon.",
        },
        {
          q: "Can a power of attorney be revoked?",
          a: "Yes, a power is generally revocable by a registered revocation with notice to the attorney and the persons dealing with them, unless it is coupled with interest, where different considerations apply.",
        },
      ],
    },
  },
  {
    slug: "legal-heir-succession-certificate",
    icon: IconCertificate,
    title: "Legal Heir & Succession Certificate",
    tag: "Succession",
    desc: "Assistance in obtaining Legal Heir and Succession Certificates to establish and record rightful inheritance.",
    seo: {
      title: "Legal Heir & Succession Certificate in Delhi",
      description:
        "Advocate assistance for surviving member certificates from the Delhi SDM and succession certificates from court, establishing heirs for property, funds and securities.",
    },
    page: {
      lead: "When a family member passes away, the law asks a simple question: who are the heirs? These certificates are how that answer is proved.",
      overview: [
        "Different situations call for different succession documents. A surviving member certificate, issued by the SDM in Delhi, records the members of the deceased's immediate family and is commonly asked for by authorities and institutions. A succession certificate, granted by the civil court, entitles the holder to collect the debts and securities of the deceased, such as bank deposits and shares. Immovable property passes by inheritance itself, but authorities routinely require these documents before mutation or release of assets.",
        "We advise which document your situation actually requires, prepare the application or petition, appear before the SDM or the court, and carry the matter through publication, objections and evidence until the certificate is issued.",
      ],
      help: [
        "Surviving member certificates from the jurisdictional SDM",
        "Succession certificate petitions before the civil court",
        "Legal heir documentation for mutation of property",
        "Release of bank accounts, deposits and securities of the deceased",
        "Affidavits, indemnities and publication formalities",
        "Representation in objections raised by other claimants",
      ],
      steps: [
        {
          title: "Assessment",
          desc: "We map the family tree, the assets involved and the institution's requirement to identify the correct certificate.",
        },
        {
          title: "Application or Petition",
          desc: "The SDM application or court petition is prepared with death certificate, relationship proof and supporting affidavits.",
        },
        {
          title: "Notice & Verification",
          desc: "The authority verifies the claim, which may include publication and notice to other heirs, and we respond to objections.",
        },
        {
          title: "Certificate & Use",
          desc: "On issuance we assist in using the certificate for mutation, transfer of funds or transmission of securities.",
        },
      ],
      documents: [
        "Death certificate of the deceased",
        "Identity and address proof of the applicant and heirs",
        "Proof of relationship (ration card, Aadhaar, school records, etc.)",
        "Details of the assets, accounts or securities involved",
        "Affidavit of the family members in the prescribed form",
        "No-objection of other heirs where applicable",
      ],
      faqs: [
        {
          q: "What is the difference between a succession certificate and a legal heir certificate?",
          a: "A succession certificate is a court order for collecting the deceased's debts and securities. A legal heir or surviving member certificate is an executive record of the family members, issued in Delhi by the SDM, used for mutation and institutional formalities.",
        },
        {
          q: "Is a succession certificate needed for immovable property?",
          a: "Not strictly. Title in immovable property passes by succession itself. However, authorities usually require heirship documents before mutating records, and courts may be approached where disputes exist.",
        },
        {
          q: "Who can apply for a surviving member certificate in Delhi?",
          a: "Any member of the deceased's immediate family may apply to the SDM of the area of residence, with the death certificate and proof of relationship. We prepare and pursue the application on your behalf.",
        },
      ],
    },
  },
  {
    slug: "will-drafting-inheritance",
    icon: IconWill,
    title: "Will Drafting & Inheritance",
    tag: "Estate Planning",
    desc: "Drafting of Wills and counsel on inheritance, succession and the transfer of property among legal heirs.",
    seo: {
      title: "Will Drafting & Property Inheritance in Delhi",
      description:
        "Wills drafted with legal precision in Delhi, plus counsel on probate, intestate succession and transfer of inherited property among legal heirs.",
    },
    page: {
      lead: "A clear will is the kindest document you can leave your family. We draft wills that say precisely what you intend, and we help heirs give them effect.",
      overview: [
        "A will lets you decide how your property passes, avoids the rigidity of intestate succession and, drafted well, prevents the disputes that unsettle families for years. A valid will must be signed by the testator and attested by two witnesses. Registration is optional but adds a layer of authenticity, and periodic review keeps the will aligned with your assets and wishes.",
        "For heirs, we advise on the steps after a death: proving the will where probate is required, obtaining heirship documents where there is no will, executing relinquishment or partition arrangements among heirs, and completing mutation so the record matches the inheritance.",
      ],
      help: [
        "Drafting of wills and codicils with attestation guidance",
        "Registration of wills with the Sub-Registrar",
        "Probate and letters of administration where required",
        "Intestate succession advice under the applicable personal law",
        "Family settlements and partition among heirs",
        "Transfer and mutation of inherited property",
      ],
      steps: [
        {
          title: "Estate Mapping",
          desc: "We list your assets, family considerations and intentions, including guardianship and specific bequests.",
        },
        {
          title: "Drafting & Attestation",
          desc: "The will is drafted in clear terms and executed before two attesting witnesses in the manner the law requires.",
        },
        {
          title: "Registration (Optional)",
          desc: "If desired, the will is registered with the Sub-Registrar, adding evidentiary weight while remaining revocable.",
        },
        {
          title: "After a Demise",
          desc: "For heirs, we advise on probate or heirship documents, settle shares among heirs and complete mutation of the records.",
        },
      ],
      documents: [
        "List of properties, accounts and valuables to be covered",
        "Title documents of the immovable properties",
        "Identity proof of the testator and witnesses",
        "Details of intended beneficiaries",
        "Earlier wills or codicils, if any",
        "Medical fitness certificate where advisable",
      ],
      faqs: [
        {
          q: "Is registration of a will compulsory?",
          a: "No. An unregistered will is fully valid if properly executed and attested. Registration is optional and can be prudent, since it strengthens the will against allegations of fabrication.",
        },
        {
          q: "When is probate required in Delhi?",
          a: "Probate is mandatory mainly for wills made in, or covering property in, the presidency towns. In Delhi it is often not compulsory, yet institutions sometimes insist on probate or letters of administration. We advise on the specific need in your case.",
        },
        {
          q: "What happens if a person dies without a will?",
          a: "The estate passes by intestate succession under the personal law applicable to the deceased, in defined shares among the heirs. Heirship documents and mutation then record the devolution.",
        },
      ],
    },
  },
  {
    slug: "title-search-legal-opinion",
    icon: IconSearch,
    title: "Title Search & Legal Opinion",
    tag: "Due Diligence",
    desc: "Thorough investigation of property title and a reasoned written legal opinion before you buy, sell or invest.",
    seo: {
      title: "Property Title Search & Legal Opinion in Delhi",
      description:
        "Advocate-conducted title search of Delhi properties with a reasoned written legal opinion. Verify ownership, encumbrances and the chain of title before you buy.",
    },
    page: {
      lead: "Before money changes hands, the title should be read the way a court would read it. That is what a proper search and opinion delivers.",
      overview: [
        "A title search traces the chain of ownership of a property through the records of the Sub-Registrar and the concerned authority, verifying that the seller actually owns what is being sold, that the chain of documents is complete and stamped, and that no mortgage, attachment or lis pendens shadows the property.",
        "Our search covers the registered chain for the customary period, authority records for allotment and conversion status, and the practical red flags experience teaches one to look for. You receive a written legal opinion stating what the documents show, what is missing and the precise requisitions to raise before you proceed.",
      ],
      help: [
        "Search of Sub-Registrar records and certified copies of the chain",
        "Verification of allotment, conversion and mutation status with the authority",
        "Scrutiny of the seller's documents and identity of interest",
        "Encumbrance, mortgage and litigation checks",
        "Written legal opinion with requisitions and advice",
        "Pre-purchase negotiation support based on the findings",
      ],
      steps: [
        {
          title: "Document Collection",
          desc: "We collect the seller's papers and identify the property in the registry and authority records.",
        },
        {
          title: "Record Search",
          desc: "The registered chain is searched and certified copies obtained where originals are unavailable or doubtful.",
        },
        {
          title: "Scrutiny",
          desc: "Each link in the chain is examined for execution, stamping, registration and consistency of names and descriptions.",
        },
        {
          title: "Written Opinion",
          desc: "You receive a reasoned opinion on marketability of the title, defects found and the documents to insist upon.",
        },
      ],
      documents: [
        "Copies of the title documents offered by the seller",
        "Property address and identification details",
        "Latest house tax and utility receipts",
        "Allotment and conversion papers for authority properties",
        "Any earlier legal opinions or search reports",
        "Details of possession and occupancy",
      ],
      faqs: [
        {
          q: "How many years should a title search cover?",
          a: "Practice commonly examines the chain for at least twelve years, and thirty years for greater assurance or where lenders require it. The right period depends on the property's history.",
        },
        {
          q: "What does a legal opinion on title contain?",
          a: "It records the chain of ownership examined, the documents verified, defects or missing links found, encumbrance findings and the advocate's reasoned conclusion on whether and on what conditions to proceed.",
        },
        {
          q: "Can you verify a DDA property before purchase?",
          a: "Yes. Along with the registered chain we verify the allotment, conversion to freehold and dues position in the authority's records, which is essential for DDA flats and plots.",
        },
      ],
    },
  },
  {
    slug: "stamp-duty-valuation",
    icon: IconStamp,
    title: "Stamp Duty & Valuation",
    tag: "Stamping",
    desc: "Guidance on property valuation, correct stamp duty and e-stamping for compliant, hassle-free registration.",
    seo: {
      title: "Stamp Duty & Property Valuation Guidance in Delhi",
      description:
        "Correct stamp duty computation on Delhi property transactions. Circle rate valuation, e-stamping and adjudication guidance from an experienced property advocate.",
    },
    page: {
      lead: "Stamp duty is where careless transactions become expensive. Paying correctly, on the correct value, protects the deed itself.",
      overview: [
        "Stamp duty in Delhi is charged on the higher of the transaction value or the minimum value derived from the notified circle rates, which vary by locality category and property type. Duty rates differ by the class of instrument and, for conveyances, by the gender of the transferee. Underpayment invites impounding of the document and penalties, while overpayment is simply money lost.",
        "We compute the correct duty for your instrument, advise on the circle-rate valuation of the property, arrange e-stamping, and where the correct duty is genuinely debatable, seek adjudication from the Collector of Stamps so the document's validity is beyond question.",
      ],
      help: [
        "Stamp duty computation for sale, gift, lease, GPA and other instruments",
        "Circle rate valuation of plots, flats and commercial premises",
        "E-stamp procurement and registration fee payment",
        "Adjudication applications before the Collector of Stamps",
        "Replies to deficiency and impounding notices",
        "Refund claims for unused or excess stamp papers",
      ],
      steps: [
        {
          title: "Instrument & Value Review",
          desc: "We identify the instrument class and compute the circle-rate value of the property against the consideration.",
        },
        {
          title: "Duty Computation",
          desc: "The applicable duty and registration fee are worked out, with any concessions your facts attract.",
        },
        {
          title: "E-Stamping",
          desc: "The e-stamp certificate is procured for the exact amount and matched to the instrument before execution.",
        },
        {
          title: "Adjudication (Where Needed)",
          desc: "In doubtful cases the instrument is placed before the Collector of Stamps for a binding determination of duty.",
        },
      ],
      documents: [
        "Draft of the instrument to be stamped",
        "Property details with locality and category",
        "Built-up area, floor and age of construction for flats",
        "Consideration and payment details",
        "Earlier stamped documents in the chain, if relevant",
        "Identity documents of the parties",
      ],
      faqs: [
        {
          q: "How is stamp duty calculated in Delhi?",
          a: "On the higher of the actual consideration or the value computed from the notified circle rates for the locality and property category, at the rate applicable to the instrument and transferee. We compute this precisely before execution.",
        },
        {
          q: "What is adjudication of stamp duty?",
          a: "It is a determination by the Collector of Stamps of the duty payable on an instrument. It is prudent where valuation or instrument classification is debatable, and it protects the document from later impounding.",
        },
        {
          q: "What happens if a document is under-stamped?",
          a: "An under-stamped document can be impounded when presented, and duty with penalty can be demanded before it is acted upon or admitted in evidence. Correct stamping at the outset avoids all of this.",
        },
      ],
    },
  },
  {
    slug: "certified-copies",
    icon: IconCopy,
    title: "Certified Copies & Records",
    tag: "Registry Records",
    desc: "Obtaining certified copies of registered deeds and property records from the Sub-Registrar's office.",
    seo: {
      title: "Certified Copy of Registered Deed in Delhi",
      description:
        "Obtain certified copies of sale deeds and registered documents from Delhi Sub-Registrar offices. Advocate-managed searches for lost or old property papers.",
    },
    page: {
      lead: "Lost papers do not mean lost proof. The registry keeps the record, and a certified copy carries evidentiary value.",
      overview: [
        "Every registered document is preserved in the records of the Sub-Registrar. When an original deed is lost, damaged or withheld, a certified copy obtained from the registry serves as strong secondary evidence of the document and is routinely required for conversions, mutations, loans and litigation.",
        "We locate the document in the registry's indexes even from limited particulars, apply for and obtain certified copies, and where a sale deed original is lost, guide the connected steps of police report and public notice that banks and buyers usually expect.",
      ],
      help: [
        "Certified copies of sale deeds, gift deeds, GPAs and wills registered in Delhi",
        "Registry index searches from limited particulars",
        "Certified copies for conversion, mutation and loan files",
        "Lost-document protocol: police report and public notice guidance",
        "Copies of old records for chain-of-title reconstruction",
        "Inspection of registry records where permitted",
      ],
      steps: [
        {
          title: "Particulars & Search",
          desc: "With whatever particulars exist, the document is traced in the registry indexes and its registration details fixed.",
        },
        {
          title: "Application",
          desc: "The certified copy application is filed with the prescribed fee before the concerned Sub-Registrar.",
        },
        {
          title: "Copy & Verification",
          desc: "The certified copy is obtained and checked against the particulars of your matter.",
        },
        {
          title: "Use in Your Matter",
          desc: "We advise on using the copy for the transaction, authority file or court proceeding it was needed for.",
        },
      ],
      documents: [
        "Any available copy or particulars of the document",
        "Names of the parties to the document",
        "Approximate year and area of registration",
        "Property address and description",
        "Identity proof of the applicant",
        "Authority letter where applied through a representative",
      ],
      faqs: [
        {
          q: "My original sale deed is lost. What should I do?",
          a: "Lodge a police report, publish a public notice, and obtain a certified copy from the Sub-Registrar where the deed was registered. Together these substantially restore your ability to deal with the property.",
        },
        {
          q: "Is a certified copy as good as the original?",
          a: "A certified copy is admissible as secondary evidence of the registered document. Institutions may additionally ask for the loss formalities, which we help complete.",
        },
        {
          q: "Can I get a copy of a very old deed?",
          a: "Yes. Registry records go back decades. Locating an old deed needs patient index searching, which is precisely the work we undertake.",
        },
      ],
    },
  },
  {
    slug: "dda-documentation-regularization",
    icon: IconBuilding,
    title: "DDA Documentation & Regularization",
    tag: "DDA Matters",
    desc: "Preparation of DDA property documents and legal assistance in the regularization of allotment and possession.",
    seo: {
      title: "DDA Property Documentation & Regularization, Delhi",
      description:
        "Advocate assistance in DDA matters: conveyance deeds, demand letters, possession formalities, name corrections and regularization of allotments in Delhi.",
    },
    page: {
      lead: "DDA files have their own language and their own rhythm. Chambers inside DDA Vikas Sadan keep us fluent in both.",
      overview: [
        "A large share of Delhi's housing stands on DDA allotments, and almost every stage of its life involves the Authority: demand letters and possession at the start, conveyance or lease documentation, permissions and no-dues along the way, and corrections when names, areas or entries have gone wrong in the record.",
        "We assist allottees and purchasers across this entire range: preparing and pursuing conveyance deed files for flats, responding to demand and deficiency letters, completing possession formalities, restoring and regularising allotments where defaults or procedural lapses intervened, and correcting records so the file finally matches the facts.",
      ],
      help: [
        "Conveyance deed documentation for DDA flats and societies",
        "Demand letter compliance and dues reconciliation",
        "Possession letters and physical possession formalities",
        "Restoration and regularization of cancelled or lapsed allotments",
        "Name, spelling and record corrections in DDA files",
        "Permissions and no-objection certificates from the Authority",
      ],
      steps: [
        {
          title: "File Study",
          desc: "We read the allotment file, letters and receipts to establish exactly where the matter stands with the Authority.",
        },
        {
          title: "Documentation",
          desc: "Applications, affidavits, undertakings and indemnities are prepared in the form the DDA's branch concerned expects.",
        },
        {
          title: "Submission & Follow-up",
          desc: "The file is submitted and pursued through scrutiny, queries and internal movement until orders issue.",
        },
        {
          title: "Closure",
          desc: "Deeds are executed and registered, or the corrected record obtained, and the outcome verified in the Authority's system.",
        },
      ],
      documents: [
        "Allotment letter and demand letters",
        "Payment receipts and challans",
        "Possession slip or letter, if issued",
        "Correspondence with the DDA",
        "Identity and address proof of the allottee",
        "Society share certificate and NOC in society flats",
      ],
      faqs: [
        {
          q: "What is a conveyance deed for a DDA flat?",
          a: "It is the deed by which the DDA formally conveys the flat to the allottee, completing the documentary title. Many older allotments still lack one, and we prepare and pursue the file for its execution.",
        },
        {
          q: "Can a cancelled DDA allotment be restored?",
          a: "In many cases, yes, under the Authority's restoration policies on payment of dues and compliance with conditions. The facts of the cancellation decide the route, which we assess from the file.",
        },
        {
          q: "How are name errors in DDA records corrected?",
          a: "Through a correction application supported by identity documents, affidavits and, where needed, public notice. We prepare the papers in the form the concerned branch requires and follow the file through.",
        },
      ],
    },
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug);
