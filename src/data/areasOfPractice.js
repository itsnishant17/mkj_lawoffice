import {
  IconScale,
  IconDeed,
  IconRegister,
  IconTransfer,
  IconWill,
  IconBuilding,
  IconLand,
  IconSearch,
  IconShield,
} from "../components/Icons.jsx";

/* Delhi property-law practice areas.
   Card fields: slug, icon, title, tag, desc.
   Page fields: seo {title, description} and page {lead, overview, help,
   steps, documents, faqs} power /areas-of-practice/<slug> with dedicated SEO.

   "property-law" is the pillar/overview page (linked from the index above
   the 8 specific cards); the other 8 are the specific practice clusters. */
export const areasOfPractice = [
  {
    slug: "property-law",
    icon: IconScale,
    title: "Property Law",
    tag: "Overview",
    desc: "A working overview of property law practice in Delhi: documentation, registration, succession, DDA and L&DO matters, verification and disputes, under one chamber.",
    seo: {
      title: "Property Law in Delhi | Documentation, Registration & Succession",
      description:
        "An overview of property law practice in New Delhi: documentation, registration, title, succession, DDA and L&DO matters, verification and disputes, advocate-led throughout.",
    },
    page: {
      lead: "Property law in Delhi sits at the intersection of the Registration Act, the authority that holds your record (DDA, L&DO, MCD), and your family's own history with the property. This page is a map of that terrain.",
      overview: [
        "Most property matters in Delhi fall into a small number of recurring problems: a document needs to be drafted or corrected, a transaction needs to be registered, an owner has died and the record needs to catch up with the family, a DDA or L&DO property needs its own kind of paperwork, a buyer needs to know what they are actually acquiring, or a disagreement between owners needs to be resolved. Each of these is a distinct discipline with its own procedure, its own authority and its own common mistakes.",
        "The chambers of Mukesh Kumar Jha & Advocates, at DDA Vikas Sadan, INA, handle all of them under one roof, with the advocate personally involved from the first reading of the papers to the final entry in the record. The eight pages below cover each area in the depth it deserves; this page is the starting point when you are not yet sure which one applies to you.",
      ],
      help: [
        "Property Documentation — sale, gift, lease, relinquishment and rectification deeds, and powers of attorney",
        "Property Registration — deed registration, stamp duty and the Sub-Registrar process",
        "Property Succession — inheritance, legal heirs, mutation and transfer after a death",
        "Wills & Inheritance — will drafting, registration and estate planning",
        "DDA Property Matters — conveyance, regularization and freehold conversion for DDA properties",
        "L&DO Property Matters — permissions, mutation and freehold conversion for L&DO leasehold properties",
        "Property Verification — title search, legal opinion and certified copies",
        "Property Disputes — partition, possession, ownership and documentation disputes",
      ],
      steps: [
        {
          title: "Tell Us the Facts",
          desc: "Describe the property and what has happened, or what you are trying to do. Most matters become clear once the facts and the authority involved are known.",
        },
        {
          title: "Document Review",
          desc: "We read what you already have, the title papers, allotment letters, prior deeds or family documents, and identify what is missing.",
        },
        {
          title: "The Right Process",
          desc: "Whether the matter needs drafting, registration, an application to an authority, or representation in a dispute, we place it on the correct procedural track.",
        },
        {
          title: "Through to Closure",
          desc: "We carry the matter to its conclusion, a registered deed, a corrected record, an issued certificate, or a resolved dispute, and confirm the outcome with you.",
        },
      ],
      documents: [
        "Existing title deed, allotment letter or lease document",
        "Identity and address proof",
        "Latest property tax or house tax receipt",
        "Death certificate and family details, where inheritance is involved",
        "Any earlier legal opinion, correspondence or court record relevant to the property",
      ],
      faqs: [
        {
          q: "I am not sure which area my property matter falls under. Where do I start?",
          a: "Describe the property and the problem to the advocate directly. Most matters reveal their correct track, documentation, registration, succession or DDA/L&DO, once the facts and the record are examined.",
        },
        {
          q: "Does the advocate handle DDA and L&DO matters personally?",
          a: "Yes. The chambers sit inside DDA Vikas Sadan at INA, and DDA and L&DO matters are handled directly by the advocate rather than passed to intermediaries.",
        },
        {
          q: "Can one matter involve more than one of these areas?",
          a: "Often, yes. A single inheritance, for example, can involve succession, mutation, a relinquishment deed and its registration. We handle the matter as a whole rather than in disconnected pieces.",
        },
      ],
    },
  },

  {
    slug: "property-documentation",
    icon: IconDeed,
    title: "Property Documentation",
    tag: "Deeds, Drafting & GPA",
    desc: "Drafting and vetting of Sale, Gift, Lease and Relinquishment deeds, rectification instruments and Powers of Attorney, prepared to withstand legal scrutiny.",
    seo: {
      title: "Property Documentation in Delhi | Deeds, Drafting & GPA",
      description:
        "Sale, gift, lease and relinquishment deeds, rectification instruments and Powers of Attorney drafted in Delhi. Advocate-drafted property documents that protect your interest.",
    },
    page: {
      lead: "A deed is read most carefully years after it is signed, usually in a dispute. We draft it, and any authority you grant over your property, so it holds.",
      overview: [
        "Every right you have in a property ultimately rests on the words of a document. Ambiguous descriptions, missing covenants and borrowed templates are the raw material of litigation. Careful conveyancing, precise parties, precise property, precise consideration and precise conditions, is the least expensive insurance a property owner can buy.",
        "We draft and vet the full range of property instruments: sale deeds, agreements to sell, gift deeds between family members, lease and rent deeds, relinquishment and release deeds among co-owners, rectification deeds for correcting past errors, family settlements and partition documents. We also draft and vet Powers of Attorney, General and Special, including for NRIs executing documents abroad, where the authority granted must be exact and, in many situations, registered or duly attested before it can be acted upon.",
      ],
      help: [
        "Sale deeds and agreements to sell",
        "Gift deeds, including gifts between close relatives",
        "Lease deeds and registered rent agreements",
        "Relinquishment and release deeds among co-heirs",
        "Rectification deeds correcting errors in registered documents",
        "Family settlement and partition documentation",
        "General and Special Powers of Attorney, including NRI powers executed abroad",
        "Vetting of drafts and powers presented by the other side",
      ],
      steps: [
        {
          title: "Instruction & Title Review",
          desc: "We understand the transaction or the authority to be granted, and read the existing title papers so the new document sits correctly on the chain.",
        },
        {
          title: "Drafting",
          desc: "The instrument is drafted with a precise property description, consideration, covenants and conditions, or the exact scope of authority, suited to your facts.",
        },
        {
          title: "Review With You",
          desc: "The draft is explained clause by clause and revised until it records exactly what the parties, or the grantor, intend.",
        },
        {
          title: "Execution & Registration",
          desc: "Where registration or attestation is required, we handle stamping and the Sub-Registrar or notarial process through to the completed document.",
        },
      ],
      documents: [
        "Existing title deed or allotment papers",
        "Identity and address proof of all parties",
        "Property tax receipt or record entry",
        "Photographs of the parties, and of the grantor and attorney holder for a Power of Attorney",
        "Passport and visa pages for NRI executions",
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
          q: "Is property sale through a Power of Attorney valid?",
          a: "A GPA is an authority, not a transfer. The Supreme Court has held that GPA transactions do not by themselves convey title. Sale requires a registered sale deed, though a GPA may authorise the holder to execute one.",
        },
        {
          q: "Can an error in a registered deed be corrected?",
          a: "Yes, through a registered rectification deed executed by the parties to the original document. Typographical and descriptive errors are commonly corrected this way.",
        },
      ],
    },
  },

  {
    slug: "property-registration",
    icon: IconRegister,
    title: "Property Registration",
    tag: "Sub-Registrar & Stamping",
    desc: "Registration of Sale Deeds and other instruments before the Sub-Registrar, with correct stamp duty and circle-rate valuation computed before execution.",
    seo: {
      title: "Property Registration in Delhi | Stamp Duty & Sale Deed",
      description:
        "Advocate-supervised property registration in Delhi. Stamp duty computation, circle-rate valuation, e-stamping, Sub-Registrar appointments and registered deed collection.",
    },
    page: {
      lead: "Registration is what gives a property document legal life, and stamp duty is where careless transactions become expensive. We get both right, the first time.",
      overview: [
        "Under the Registration Act, a sale deed and most other instruments transferring immovable property must be registered with the jurisdictional Sub-Registrar to be legally effective. An unregistered document generally cannot be used to prove title. Stamp duty, charged on the higher of the transaction value or the circle-rate valuation, must be computed correctly before execution: underpayment invites impounding of the document and penalties, while overpayment is simply money lost.",
        "We handle the entire cycle in Delhi: drafting or vetting the deed, computing stamp duty against the applicable circle rates, arranging e-stamping, booking the Sub-Registrar appointment, and accompanying the parties for execution, biometrics and witnesses until the registered deed is returned. Where the correct duty is genuinely debatable, we seek adjudication from the Collector of Stamps so the document's validity is beyond question.",
      ],
      help: [
        "Sale deed, lease deed, gift deed and relinquishment deed registration",
        "Stamp duty computation against Delhi circle rates",
        "Circle-rate valuation of plots, flats and commercial premises",
        "E-stamping and payment of registration fees",
        "Appointment booking and representation at the Sub-Registrar's office",
        "Adjudication applications before the Collector of Stamps, where the duty is debatable",
        "Replies to deficiency and impounding notices",
        "Collection and safe delivery of the registered deed",
      ],
      steps: [
        {
          title: "Deed & Value Review",
          desc: "The instrument is drafted or vetted, and the circle-rate value of the property is computed against the consideration.",
        },
        {
          title: "Duty & E-Stamping",
          desc: "Stamp duty and registration fee are computed on the higher of consideration or circle-rate value, and the e-stamp certificate is procured.",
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
        "Built-up area, floor and age of construction for flats, for valuation",
        "No-objection or permissions where the property class requires them",
      ],
      faqs: [
        {
          q: "Is registration compulsory for a sale of property?",
          a: "Yes. A sale of immovable property above the nominal value threshold requires a registered sale deed. Without registration the transfer is generally not recognised in law.",
        },
        {
          q: "How is stamp duty calculated in Delhi?",
          a: "On the higher of the actual consideration or the value computed from the notified circle rates for the locality and property category, at the rate applicable to the instrument and transferee. We compute this precisely before execution.",
        },
        {
          q: "Where is a property registered in Delhi?",
          a: "At the office of the Sub-Registrar within whose sub-district the property is situated. We identify the correct registry and book the appointment for you.",
        },
        {
          q: "What happens if a document is under-stamped?",
          a: "An under-stamped document can be impounded when presented, and duty with penalty can be demanded before it is acted upon or admitted in evidence. Correct stamping at the outset avoids all of this.",
        },
      ],
    },
  },

  {
    slug: "property-succession",
    icon: IconTransfer,
    title: "Property Succession",
    tag: "Inheritance & Mutation",
    desc: "Guidance for families after the death of a property owner: legal heirs, succession certificates, mutation and the transfer of the property into the heirs' names.",
    seo: {
      title: "Property Succession in Delhi | Legal Heirs, Mutation & Transfer",
      description:
        "Property succession after death in Delhi: legal heirs, succession and surviving member certificates, mutation with MCD and DDA, and transfer among heirs. Advocate-led.",
    },
    page: {
      lead: "When a property owner dies, the record does not update itself. This is the practice area that carries a family from that moment to a property record that finally matches the facts.",
      overview: [
        "What happens to a property after the owner's death depends on whether there is a Will, the personal law applicable to the deceased, who the surviving legal heirs are, and which authority holds the record, the MCD for house tax, the DDA for an authority flat, or the Sub-Registrar for the registered chain. Different institutions ask for different proof of heirship before they will act: a surviving member certificate from the SDM, a succession certificate from the civil court, or simply the death certificate and heirship affidavits, depending on what is being transferred.",
        "We advise which document your situation actually requires, prepare the application or petition, and carry the matter through to mutation, the updating of ownership in the municipal, DDA or revenue record. Where there are multiple heirs, we also handle the relinquishment, release or family settlement documents that consolidate the property in the name of one or more heirs, and the mutation and registration that follow.",
      ],
      help: [
        "Assessment of legal heirs and the applicable succession law",
        "Surviving member certificates from the jurisdictional SDM",
        "Succession certificate petitions before the civil court",
        "Mutation of property after death, with the MCD, DDA and revenue authorities",
        "Relinquishment, release and family settlement among multiple heirs",
        "Transfer and registration following succession",
        "Release of bank accounts, deposits and securities of the deceased, where connected to the estate",
        "Representation in objections raised by other claimants",
      ],
      steps: [
        {
          title: "Assessment",
          desc: "We map the family tree, the property and other assets involved, and the authority's or institution's requirement, to identify the correct documents.",
        },
        {
          title: "Heirship Documentation",
          desc: "The SDM application or court petition is prepared with the death certificate, relationship proof and supporting affidavits, where a formal certificate is needed.",
        },
        {
          title: "Mutation Application",
          desc: "The mutation application is filed with the MCD, DDA or revenue office, supported by the death certificate, heirship documents and any Will.",
        },
        {
          title: "Consolidation & Transfer",
          desc: "Where heirs wish to consolidate or divide the property, we prepare the relinquishment, release or family settlement deed and complete its registration and mutation.",
        },
      ],
      documents: [
        "Death certificate of the deceased",
        "Will, if one exists",
        "Identity and address proof of the applicant and heirs",
        "Proof of relationship (ration card, Aadhaar, school records, etc.)",
        "Registered deed under which the property was originally acquired",
        "Latest house tax or property tax receipts",
        "Affidavit of the family members and indemnity bond in the prescribed form",
        "No-objection of other heirs where applicable",
      ],
      faqs: [
        {
          q: "Does mutation confer ownership?",
          a: "No. Mutation is a fiscal and administrative record that follows title. Ownership flows from the Will or from intestate succession. Both should be consistent, which is exactly what mutation achieves.",
        },
        {
          q: "What is the difference between a succession certificate and a legal heir certificate?",
          a: "A succession certificate is a court order for collecting the deceased's debts and securities. A legal heir or surviving member certificate is an executive record of the family members, issued in Delhi by the SDM, used for mutation and institutional formalities.",
        },
        {
          q: "Is a succession certificate needed for immovable property?",
          a: "Not strictly. Title in immovable property passes by succession itself. However, authorities usually require heirship documents before mutating records, and courts may be approached where disputes exist.",
        },
        {
          q: "One of several legal heirs wants to give up their share. How is that done?",
          a: "Through a registered relinquishment or release deed in favour of the other heirs, followed by mutation of the property in the names of the remaining heirs.",
        },
        {
          q: "Which office handles mutation in Delhi?",
          a: "For house tax records it is the jurisdictional MCD zone. For DDA properties, the DDA's concerned branch updates its records. We identify and pursue the correct office for your property.",
        },
      ],
    },
  },

  {
    slug: "wills-inheritance",
    icon: IconWill,
    title: "Wills & Inheritance",
    tag: "Estate Planning",
    desc: "Drafting of Wills with legal precision, registration where desired, and counsel on probate and estate planning for property owners in Delhi.",
    seo: {
      title: "Will Drafting & Estate Planning in Delhi | Property Advocate",
      description:
        "Wills drafted with legal precision in Delhi, with optional registration, plus counsel on probate, codicils and estate planning for property owners and their families.",
    },
    page: {
      lead: "A clear will is the kindest document you can leave your family. We draft wills that say precisely what you intend, and advise on what happens after.",
      overview: [
        "A will lets you decide how your property passes, avoids the rigidity of intestate succession and, drafted well, prevents the disputes that unsettle families for years. A valid will must be signed by the testator and attested by two witnesses. Registration is optional but adds a layer of authenticity, and periodic review keeps the will aligned with your assets and wishes as they change.",
        "We draft wills and codicils, advise on registration, and where required, on probate or letters of administration. For an owner planning ahead, this is estate planning in the practical sense: naming the right executor, describing property precisely enough to avoid later argument, and anticipating the questions a family or an authority will eventually ask. For the process after a death, including heirship documents where there is no Will and the transfer of inherited property, see Property Succession.",
      ],
      help: [
        "Drafting of wills and codicils with attestation guidance",
        "Registration of wills with the Sub-Registrar",
        "Probate and letters of administration where required",
        "Advice on intestate succession under the applicable personal law",
        "Guidance on executors, specific bequests and guardianship clauses",
        "Periodic review and updating of an existing will",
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
          title: "Review Over Time",
          desc: "We recommend periodic review as assets, family circumstances or intentions change, and prepare codicils or a fresh will where needed.",
        },
      ],
      documents: [
        "List of properties, accounts and valuables to be covered",
        "Title documents of the immovable properties",
        "Identity proof of the testator and witnesses",
        "Details of intended beneficiaries and executor",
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
          a: "The estate passes by intestate succession under the personal law applicable to the deceased, in defined shares among the heirs. See Property Succession for the mutation and transfer process that follows.",
        },
      ],
    },
  },

  {
    slug: "dda-property-matters",
    icon: IconBuilding,
    title: "DDA Property Matters",
    tag: "DDA Matters",
    desc: "Conveyance deeds, possession formalities, regularization and record corrections for Delhi Development Authority allotments, from chambers inside DDA Vikas Sadan.",
    seo: {
      title: "DDA Property Matters in Delhi | Conveyance & Regularization",
      description:
        "Advocate assistance in DDA matters from chambers at DDA Vikas Sadan, INA: conveyance deeds, possession formalities, name corrections and regularization of allotments.",
    },
    page: {
      lead: "DDA files have their own language and their own rhythm. Chambers inside DDA Vikas Sadan keep us fluent in both.",
      overview: [
        "A large share of Delhi's housing stands on DDA allotments, and almost every stage of its life involves the Authority: demand letters and possession at the start, conveyance or lease documentation, permissions and no-dues along the way, and corrections when names, areas or entries have gone wrong in the record. Many DDA properties are also held on leasehold, which restricts sale, gift and mortgage until converted to freehold.",
        "We assist allottees and purchasers across this range: preparing and pursuing conveyance deed files for flats, responding to demand and deficiency letters, completing possession formalities, restoring and regularising allotments where defaults or procedural lapses intervened, correcting records so the file finally matches the facts, and carrying eligible properties through leasehold-to-freehold conversion. For the conversion process itself, in detail, see our guide on leasehold to freehold conversion in Delhi.",
      ],
      help: [
        "Conveyance deed documentation for DDA flats and societies",
        "Demand letter compliance and dues reconciliation",
        "Possession letters and physical possession formalities",
        "Restoration and regularization of cancelled or lapsed allotments",
        "Name, spelling and record corrections in DDA files",
        "Permissions and no-objection certificates from the Authority",
        "Leasehold-to-freehold conversion for eligible DDA properties",
        "Mutation of DDA property after sale, gift or inheritance",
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
        "Lease deed or hire-purchase documents, where the property is leasehold",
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
        {
          q: "Is leasehold-to-freehold conversion available for DDA flats and plots?",
          a: "Yes, subject to the Authority's current scheme and the payment of conversion charges. See our dedicated guide for the eligibility position and process.",
        },
      ],
    },
  },

  {
    slug: "ldo-property-matters",
    icon: IconLand,
    title: "L&DO Property Matters",
    tag: "L&DO Matters",
    desc: "Transfer permissions, mutation and freehold conversion for properties leased by the Land & Development Office, principally in Central Government colonies.",
    seo: {
      title: "L&DO Property Matters in Delhi | Permissions & Mutation",
      description:
        "Advocate assistance for L&DO leasehold properties in Delhi: transfer permissions, mutation on inheritance, mortgage permission and freehold conversion guidance.",
    },
    page: {
      lead: "L&DO leases carry their own conditions and their own approvals. We read the lease, identify what permission it requires, and take the application through.",
      overview: [
        "The Land and Development Office (L&DO), under the Ministry of Housing and Urban Affairs, holds the reversionary interest in a number of Delhi's older leasehold colonies and properties, distinct from DDA allotments. An L&DO lease typically restricts sale, gift, mortgage and even structural change without the lessor's prior permission, and the lease conditions, and the fees or charges attached to a permission, vary with the property and the scheme in force at the time.",
        "We advise on what a given L&DO lease permits, prepare and file applications for transfer or mortgage permission, handle mutation and substitution of the lessee's name on inheritance or transfer, respond to show-cause or misuse notices, and, where a scheme is open, pursue leasehold-to-freehold conversion. Because L&DO schemes and charges change from time to time, we confirm the current position with the office before advising on cost or eligibility in a specific case.",
      ],
      help: [
        "Review of L&DO lease conditions before a sale, gift or mortgage",
        "Transfer permission applications to the L&DO",
        "Mortgage permission applications",
        "Mutation and substitution of the lessee's name on inheritance or transfer",
        "Replies to show-cause and misuse notices",
        "Leasehold-to-freehold conversion where a scheme is open and the property is eligible",
        "Documentation for sale or gift of L&DO leasehold property",
      ],
      steps: [
        {
          title: "Lease & Title Review",
          desc: "We examine the perpetual lease deed, prior permissions and the chain of documents to establish exactly what the lease requires for your transaction.",
        },
        {
          title: "Application to the L&DO",
          desc: "The transfer, mortgage or conversion application is prepared with the supporting documents and charges the office's current scheme requires.",
        },
        {
          title: "Scrutiny & Compliance",
          desc: "The office scrutinises the application and may raise queries; we respond and clear objections until the file is approved.",
        },
        {
          title: "Execution & Record Update",
          desc: "On approval, the deed is executed and registered, and the L&DO's own record of the lessee is updated to match.",
        },
      ],
      documents: [
        "Perpetual lease deed or original grant from the L&DO",
        "Chain of prior transfer documents, if any",
        "Demand and payment receipts",
        "Death certificate and heirship documents, where inheritance is involved",
        "Identity and address proof of the applicant",
        "Any prior permission or correspondence with the L&DO",
      ],
      faqs: [
        {
          q: "What is the L&DO and which properties does it govern?",
          a: "The Land and Development Office is a Central Government body that leases and administers a number of Delhi's older colonies and properties, separately from the DDA. Its lease conditions and schemes differ from DDA allotments.",
        },
        {
          q: "Do I need the L&DO's permission before selling a leasehold property?",
          a: "In most cases, yes, unless the lease has already been converted to freehold. We read the specific lease deed before advising, since conditions vary.",
        },
        {
          q: "Can an L&DO leasehold property be converted to freehold?",
          a: "Where a conversion scheme is open and the property qualifies, yes. Eligibility and charges depend on the scheme in force at the time; we confirm the current position before advising.",
        },
        {
          q: "What happens to an L&DO lease when the lessee dies?",
          a: "The lease devolves on the legal heirs, but the L&DO's own record should be updated to substitute their names, supported by the death certificate and heirship documents.",
        },
      ],
    },
  },

  {
    slug: "property-verification",
    icon: IconSearch,
    title: "Property Verification",
    tag: "Due Diligence",
    desc: "Title search, a reasoned written legal opinion, and certified copies of registered documents, before you buy, sell or invest in a property.",
    seo: {
      title: "Property Title Verification in Delhi | Search & Legal Opinion",
      description:
        "Advocate-conducted title search, legal opinion and certified copies of registered deeds in Delhi. Verify ownership, encumbrances and the chain of title before you buy.",
    },
    page: {
      lead: "Before money changes hands, the title should be read the way a court would read it. That is what a proper search, opinion, and where needed, certified copies, delivers.",
      overview: [
        "A title search traces the chain of ownership of a property through the records of the Sub-Registrar and the concerned authority, verifying that the seller actually owns what is being sold, that the chain of documents is complete and stamped, and that no mortgage, attachment or lis pendens shadows the property. Where an original deed is lost, damaged or simply unavailable for inspection, a certified copy obtained from the registry serves as strong secondary evidence and is often needed to complete the verification.",
        "Our search covers the registered chain for the customary period, authority records for allotment, conversion and mutation status, and the practical red flags experience teaches one to look for. Where particulars are limited, we trace the document in the registry's indexes and obtain certified copies. You receive a written legal opinion stating what the documents show, what is missing and the precise requisitions to raise before you proceed.",
      ],
      help: [
        "Search of Sub-Registrar records and certified copies of the chain",
        "Verification of allotment, conversion and mutation status with the authority",
        "Scrutiny of the seller's documents and identity of interest",
        "Encumbrance, mortgage and litigation checks",
        "Written legal opinion with requisitions and advice",
        "Certified copies for conversion, mutation and loan files",
        "Lost-document protocol: police report and public notice guidance",
        "Pre-purchase negotiation support based on the findings",
      ],
      steps: [
        {
          title: "Document Collection",
          desc: "We collect the seller's papers, or the available particulars, and identify the property in the registry and authority records.",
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
          q: "My original sale deed is lost. What should I do?",
          a: "Lodge a police report, publish a public notice, and obtain a certified copy from the Sub-Registrar where the deed was registered. Together these substantially restore your ability to deal with the property.",
        },
        {
          q: "What does a legal opinion on title contain?",
          a: "It records the chain of ownership examined, the documents verified, defects or missing links found, encumbrance findings and the advocate's reasoned conclusion on whether and on what conditions to proceed.",
        },
        {
          q: "Can you verify a DDA or L&DO property before purchase?",
          a: "Yes. Along with the registered chain we verify the allotment, conversion to freehold and dues position in the authority's records, which is essential for DDA and L&DO properties.",
        },
      ],
    },
  },

  {
    slug: "property-disputes",
    icon: IconShield,
    title: "Property Disputes",
    tag: "Litigation & Resolution",
    desc: "Representation in partition, possession, ownership and documentation disputes, and family settlements that resolve them without prolonged litigation.",
    seo: {
      title: "Property Dispute Resolution in Delhi | Partition & Possession",
      description:
        "Advocate representation in Delhi property disputes: partition among co-owners, possession and ownership disputes, injunctions, and family settlements as an alternative to litigation.",
    },
    page: {
      lead: "A property dispute is rarely only about the property. We assess the facts plainly, pursue a settlement where one is realistic, and represent you firmly where it is not.",
      overview: [
        "Property disputes in Delhi commonly arise among co-owners who cannot agree on use or sale, among family members after an inheritance, between neighbours or licensees over possession, or from a documentation defect, an unregistered agreement, a disputed Will, a GPA of doubtful validity, that puts ownership itself in question. The available relief depends on the facts: partition where co-owners want their shares divided, a suit for possession or injunction where someone is kept out of, or threatened with dispossession from, property they are entitled to, or a declaratory suit where title itself is disputed.",
        "We assess the documents and the family or transactional history first, since many disputes are resolved faster and at lower cost through a family settlement or negotiated relinquishment than through a full trial. Where litigation is necessary, we prepare and prosecute the suit, partition, possession, injunction or declaration, before the appropriate civil court, and see it through to execution of the decree.",
      ],
      help: [
        "Partition suits and applications among co-owners",
        "Suits for possession and recovery",
        "Injunction proceedings to restrain interference, sale or dispossession",
        "Declaratory suits where title or a document is disputed",
        "Family settlements as an alternative to litigation",
        "Disputes arising from defective, forged or disputed documentation",
        "Representation in objections raised during mutation or registration",
        "Execution of decrees and implementation of settlements",
      ],
      steps: [
        {
          title: "Case Assessment",
          desc: "We examine the title documents, family history and the relief realistically available before recommending a course of action.",
        },
        {
          title: "Pre-Litigation Resolution",
          desc: "Where a settlement is realistic, we pursue negotiation, notice or a family settlement first, since it is usually faster and less costly than a trial.",
        },
        {
          title: "Filing & Prosecution",
          desc: "Where litigation is necessary, the appropriate suit, partition, possession, injunction or declaration, is filed and prosecuted before the civil court.",
        },
        {
          title: "Execution & Closure",
          desc: "On a favourable decree or a concluded settlement, we see the matter through to execution, and to mutation or registration reflecting the outcome.",
        },
      ],
      documents: [
        "Title documents and any earlier partition or settlement deed",
        "Family tree and heirship proof, where the dispute is among family members",
        "Correspondence, notices and any prior legal opinion",
        "Revenue, municipal or DDA/L&DO records for the property",
        "Evidence of possession, such as utility bills and tax receipts",
        "Details of the other parties to the dispute",
      ],
      faqs: [
        {
          q: "What is a partition suit and when is it needed?",
          a: "It is a suit by which a co-owner seeks their defined, separate share in jointly held property, where the co-owners cannot agree on a division by consent. The court determines the shares and, where the property cannot be physically divided, may order its sale with distribution of proceeds.",
        },
        {
          q: "Can a co-owner be restrained from selling jointly-owned property?",
          a: "A co-owner generally has the right to deal with their own undivided share, but an injunction may be available where a sale is being used to defeat another owner's rights or where the dispute concerns the property as a whole. This depends closely on the facts.",
        },
        {
          q: "Is mediation or a family settlement possible instead of litigation?",
          a: "Often, yes, and it is usually the faster and less expensive route. We assess whether the parties and the facts make a negotiated family settlement realistic before recommending litigation.",
        },
        {
          q: "What evidence matters most in a property possession dispute?",
          a: "Title documents, proof of actual possession such as utility bills and tax receipts, and any prior correspondence between the parties. We advise on what to gather once the facts of your matter are known.",
        },
      ],
    },
  },
];

export const getArea = (slug) => areasOfPractice.find((a) => a.slug === slug);
