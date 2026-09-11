/**
 * Property Guides — long-form, Delhi-specific explainers. Content lands in
 * batches (see the project plan). This batch covers the "property after
 * death" cluster linked from the homepage's Common Property Matters section.
 *
 * Shape per guide:
 * {
 *   slug, title, category, lastReviewed (ISO date),
 *   shortAnswer,        // 1-2 sentence direct answer, shown under the H1
 *   keyTakeaway,        // the single most important point
 *   toc: [{ id, label }],
 *   sections: [{ id, heading, body: [paragraphs] }],
 *   situations: [{ title, body }],       // optional — different fact patterns
 *   commonMistakes: [{ title, body }],   // optional
 *   delhiConsiderations: [paragraphs],   // optional
 *   officialSources: [{ label, url }],
 *   relatedSlugs: [slug, ...],
 *   faqs: [{ q, a }],                    // optional — feeds FAQPage schema
 *   seo: { title, description, keywords: [] },
 * }
 */

const REVIEWED = "2026-09-01";

const officialSourcesCore = [
  { label: "Delhi Development Authority (DDA)", url: "https://dda.gov.in" },
  { label: "Municipal Corporation of Delhi (MCD)", url: "https://www.mcdonline.nic.in" },
  { label: "India Code — Central Acts (Government of India)", url: "https://www.indiacode.nic.in" },
];

export const guides = [
  {
    slug: "property-transfer-after-death-delhi",
    title: "Property Transfer After Death in Delhi",
    category: "Property Succession",
    lastReviewed: REVIEWED,
    shortAnswer:
      "Property does not transfer itself when an owner dies. Someone has to establish the legal heirs, decide whether a Will governs the estate, and then have the property record, MCD, DDA or the Sub-Registrar's chain, actually updated through mutation and, where needed, a registered deed.",
    keyTakeaway:
      "The record never updates on its own. Until mutation is done, the property stays on paper in the deceased's name, whatever the family has already agreed among themselves.",
    toc: [
      { id: "overview", label: "What actually happens on death" },
      { id: "will-or-not", label: "Start here: is there a Will?" },
      { id: "identifying-heirs", label: "Identifying the legal heirs" },
      { id: "mutation", label: "Mutation: updating the record" },
      { id: "consolidating-shares", label: "When heirs want different outcomes" },
    ],
    sections: [
      {
        id: "overview",
        heading: "What actually happens when a property owner dies",
        body: [
          "Immovable property does not pass through probate the way it might in some other legal systems, and it does not sit in limbo either. In Indian law, ownership of a deceased person's property vests in their legal heirs at the moment of death, either according to their Will, or, if there is none, according to the law of intestate succession that applies to them. That vesting happens automatically, as a matter of law.",
          "What does not happen automatically is the paperwork. The Sub-Registrar's records, the MCD's house tax records, or the DDA's allotment file, whichever holds the property, still show the deceased as the owner until someone applies to have that corrected. That correction is called mutation, and it is the practical, everyday meaning of 'transferring' property after a death in Delhi.",
          "Three questions decide the specific path a family needs to follow: is there a Will, who are the legal heirs, and which authority's record needs to be corrected. Getting the answer to each of these right, before filing anything, avoids most of the delay that families experience.",
        ],
      },
      {
        id: "will-or-not",
        heading: "Start here: is there a Will?",
        body: [
          "If the deceased left a valid Will, the property passes to whoever the Will names, subject to that Will being genuine, properly executed and, where required, proved. See Property Owner Died With a Will for what 'properly executed' requires and when probate becomes necessary in Delhi specifically.",
          "If there is no Will, the estate passes by intestate succession, under the personal law applicable to the deceased, most commonly the Hindu Succession Act, 1956 for Hindus, Sikhs, Jains and Buddhists, or the Indian Succession Act, 1925 for others, unless a separate personal law applies. The shares each heir receives are fixed by that law, not by family agreement, though heirs are free to redistribute shares among themselves afterward through a relinquishment or family settlement. See Property Owner Died Without a Will for how shares are actually calculated.",
          "Occasionally a family is not sure whether a Will exists at all, or has a copy of something that may or may not be valid. That uncertainty should be resolved before any mutation application is filed, since filing on the wrong footing, as intestate when a valid Will in fact exists, or vice versa, is one of the more time-consuming mistakes to unwind later.",
        ],
      },
      {
        id: "identifying-heirs",
        heading: "Identifying the legal heirs",
        body: [
          "Before any authority will act, the family typically needs to establish, in writing, who the legal heirs are. In Delhi this is most often done through a surviving member certificate issued by the Sub-Divisional Magistrate (SDM) of the area where the family resides, which lists the immediate family members of the deceased. Where the matter involves collecting the deceased's bank deposits, shares or other securities, rather than immovable property, a succession certificate from the civil court is the relevant document instead, and serves a different legal purpose.",
          "For immovable property specifically, many Delhi authorities accept the SDM's surviving member certificate together with the death certificate and an indemnity bond or affidavit, without requiring a court-issued succession certificate. Practice varies by authority and by the value and nature of the property, which is why it is worth confirming the specific requirement before applying, rather than assuming.",
        ],
      },
      {
        id: "mutation",
        heading: "Mutation: updating the record",
        body: [
          "Mutation is the administrative act of entering the heirs' names in place of the deceased's in the relevant record. For a property under MCD jurisdiction, this means the house tax record. For a DDA property, it means the Authority's own allotment or lessee record. Mutation does not itself create ownership, ownership already vested on death, but it is what allows the heirs to pay property tax in their own names, apply for further permissions, or eventually sell or mortgage the property without the deceased's name creating a mismatch.",
          "The documents typically required are the death certificate, the surviving member or legal heir certificate, the Will if one exists, the existing title deed or allotment letter, an indemnity bond and affidavit in the prescribed form, and identity proof of the applying heirs. See Mutation of Property After Death in Delhi for the step-by-step process and the specific forms each authority asks for.",
        ],
      },
      {
        id: "consolidating-shares",
        heading: "When heirs want a different outcome than equal shares",
        body: [
          "Intestate succession fixes each heir's share by law, but heirs are not required to hold the property jointly forever. It is common, and often sensible, for one or more heirs to relinquish their share in favour of another, particularly where one heir already lives in the property or is best placed to maintain it. This is done through a registered relinquishment deed, covered in Relinquishment Deed Between Legal Heirs After Death, and is followed by mutation reflecting the new, consolidated ownership.",
          "Where heirs cannot agree, the property remains co-owned in the shares fixed by law, and any heir may seek partition. That is a materially different, more adversarial process, and is covered separately under Property Disputes.",
        ],
      },
    ],
    situations: [
      {
        title: "Sole heir, property already effectively run by them",
        body: "Even where only one person will ever inherit, the record still needs correcting. Delay is common precisely because nothing seems urgent, until the heir needs to sell, mortgage, or produce clean papers for some other purpose, at which point the gap has to be closed retroactively, with the same documents that would have been needed at the time of death.",
      },
      {
        title: "Multiple heirs who are in agreement",
        body: "The straightforward case: heirs jointly apply for mutation in their collective names, or first execute a relinquishment or family settlement to consolidate the property in fewer names, then mutate. Agreement in principle does not remove the need for the correct documents; it only removes the need for litigation.",
      },
      {
        title: "One heir lives abroad",
        body: "An NRI heir can participate through a Power of Attorney authorising a family member or the advocate to sign the necessary applications and deeds on their behalf, provided the power is properly executed, and, if signed abroad, attested or apostilled and stamped in India within the prescribed time before use.",
      },
      {
        title: "Original title documents are missing",
        body: "Missing originals do not stop the process, but they add a step: a certified copy of the registered deed is obtained from the Sub-Registrar's office where it was originally registered, which then stands in for the missing original for the mutation application.",
      },
    ],
    commonMistakes: [
      {
        title: "Treating mutation as optional",
        body: "Families sometimes leave the record in the deceased's name for years, on the reasoning that everyone agrees who owns the property. This becomes a genuine problem the moment a sale, mortgage, or further inheritance is attempted, since each of those requires clean, current records.",
      },
      {
        title: "Applying for mutation without settling the Will question first",
        body: "Filing a mutation application on an intestate basis, only to have a Will surface later, or the reverse, causes the file to be reopened and re-examined, losing whatever time had already passed.",
      },
      {
        title: "Assuming one heir can act for all without authority",
        body: "Even a well-meaning heir who has been managing the property cannot sign away, or apply on behalf of, other heirs without either their consent in the document itself or a Power of Attorney from them.",
      },
    ],
    delhiConsiderations: [
      "Delhi's property records are split across several authorities depending on how the property is held: private freehold colonies are recorded with the MCD for house tax and the Sub-Registrar for title; DDA flats and plots additionally sit in the DDA's own allotment records; L&DO leasehold properties sit with the Land & Development Office. A single inherited property can require mutation with more than one authority if it changed hands or was regularised over the years, so it is worth checking all the records that actually reference the property, not just the most obvious one.",
      "The SDM offices that issue surviving member certificates in Delhi are organised by revenue sub-division, based on the family's residence, not the property's location, which surprises some applicants.",
    ],
    officialSources: officialSourcesCore,
    relatedSlugs: [
      "property-owner-died-without-will",
      "property-transfer-after-death-with-will",
      "property-mutation-after-death-delhi",
      "legal-heirs-property-transfer",
      "relinquishment-deed-after-death",
    ],
    seo: {
      title: "Property Transfer After Death in Delhi | Step-by-Step Guide",
      description:
        "How property actually transfers after an owner's death in Delhi: Will or no Will, identifying legal heirs, mutation with MCD/DDA, and consolidating shares among heirs.",
      keywords: [
        "property transfer after death Delhi",
        "property transfer after death of owner",
        "how to transfer property after death Delhi",
      ],
    },
  },

  {
    slug: "property-owner-died-without-will",
    title: "What Happens to Property When the Owner Dies Without a Will?",
    category: "Property Succession",
    lastReviewed: REVIEWED,
    shortAnswer:
      "When a property owner dies without a Will, the property passes by intestate succession to the legal heirs defined by the personal law that applied to the deceased, in fixed shares that the family cannot change unilaterally, though heirs may later redistribute shares by agreement.",
    keyTakeaway:
      "Intestate succession fixes who inherits and in what share. It does not fix who ends up holding what in practice, that is a separate step the family takes afterward, by agreement or by law.",
    toc: [
      { id: "which-law-applies", label: "Which succession law applies" },
      { id: "hindu-succession", label: "Under the Hindu Succession Act" },
      { id: "other-personal-laws", label: "Under other personal laws" },
      { id: "what-heirs-do-next", label: "What heirs actually do next" },
    ],
    sections: [
      {
        id: "which-law-applies",
        heading: "Which succession law applies",
        body: [
          "'Died without a Will' is called dying intestate, and the law that decides who inherits, and in what proportion, depends on the personal law applicable to the deceased at the time of death. For Hindus, Sikhs, Jains and Buddhists, the Hindu Succession Act, 1956 applies. For Muslims, their applicable school of Muslim personal law applies. For Christians and Parsis, and for others not covered by a specific personal law, the Indian Succession Act, 1925 applies. This is a question of the deceased's own religion and personal law, not of where the property is located.",
          "This guide focuses on succession under the Hindu Succession Act, since it is the law most Delhi property matters in this practice involve, with a shorter note on other personal laws below. Where a family is genuinely unsure which law applies, that should be the first question resolved, since it changes both who the heirs are and in what shares.",
        ],
      },
      {
        id: "hindu-succession",
        heading: "Intestate succession under the Hindu Succession Act",
        body: [
          "For a Hindu male dying intestate, the property first devolves on Class I heirs, which includes the mother, widow, sons and daughters (including children of a predeceased son or daughter, per the Act's rules), all taking simultaneously and, broadly, in equal shares, subject to the specific per-stirpes rules for a predeceased child's branch. If there are no Class I heirs, the estate passes to Class II heirs, a more distant list, in the order set out in the Act.",
          "For a Hindu female dying intestate, the Act sets out a different order: generally her own sons and daughters (and predeceased children's children) and husband first, then her husband's heirs, then her mother and father, then her father's heirs, then her mother's heirs, with the source from which she acquired the property affecting the order in a small number of situations, most relevantly property she inherited from her parents.",
          "Since 2005, daughters have the same coparcenary rights in ancestral Hindu Undivided Family property as sons, and are Class I heirs on entirely equal footing with sons in their father's separate property in any event. Families working from an older understanding of Hindu succession, where sons were assumed to inherit more than daughters, are often surprised by this, and it is worth confirming shares against the current law rather than an inherited family assumption.",
        ],
      },
      {
        id: "other-personal-laws",
        heading: "A brief note on other personal laws",
        body: [
          "Succession under Muslim personal law follows fixed Quranic shares for specific relatives (sharers), with the residue going to other relatives (residuaries) in a defined order, and differs materially between Sunni and Shia schools in some respects. Succession under the Indian Succession Act, 1925, which governs Christians, Parsis and others, again sets out its own defined categories of heirs and shares, distinct from both of the above.",
          "These are each substantial bodies of law in their own right. Where the deceased was not Hindu, Sikh, Jain or Buddhist, it is worth having the specific shares confirmed against the applicable law rather than assuming the Hindu Succession Act's rules carry across, since they do not.",
        ],
      },
      {
        id: "what-heirs-do-next",
        heading: "What heirs actually do next",
        body: [
          "Knowing the legal shares is the starting point, not the end. In practice, heirs still need to obtain a surviving member or legal heir certificate reflecting those heirs, apply for mutation of the property in their names in the shares determined by law (or as otherwise agreed), and decide whether to hold the property jointly, divide it, or have some heirs relinquish their shares to others. Each of those next steps is covered in Property Transfer After Death in Delhi and Relinquishment Deed Between Legal Heirs After Death.",
        ],
      },
    ],
    situations: [
      {
        title: "Deceased left a spouse and children only",
        body: "Under the Hindu Succession Act, the widow and each child, including children of any predeceased child by representation, take as Class I heirs, generally in equal shares among the branches, with a predeceased child's own children dividing that branch's share among themselves.",
      },
      {
        title: "Deceased left no spouse or children, only a mother and siblings",
        body: "The mother is a Class I heir and inherits ahead of siblings, who are not Class I heirs. Only if there are no Class I heirs at all do Class II heirs, which includes siblings, come into the picture.",
      },
      {
        title: "Property was inherited by the deceased from her own parents (female intestate)",
        body: "For a Hindu female, property she inherited from her parents reverts, in the absence of her own children, to her father's heirs rather than following the general order applicable to her self-acquired property. This is a frequently overlooked distinction in practice.",
      },
    ],
    commonMistakes: [
      {
        title: "Assuming sons and daughters inherit unequally",
        body: "This is a common but outdated assumption. Under current Hindu succession law, sons and daughters stand on equal footing, both in ancestral coparcenary property since 2005 and in a father's separate property in any event.",
      },
      {
        title: "Applying the wrong personal law by default",
        body: "Assuming the Hindu Succession Act applies without checking the deceased's actual personal law leads to heirship documents being prepared on the wrong basis, which authorities will not accept once the discrepancy is noticed.",
      },
    ],
    delhiConsiderations: [
      "Delhi's SDM offices and the Sub-Registrar's staff who process mutation and registration are generally familiar with Hindu Succession Act shares, since they form the majority of cases, but are less consistently familiar with the specific rules for Muslim or Christian succession. Where the applicable law is not the Hindu Succession Act, it is worth being prepared to explain and document the basis for the claimed shares more fully.",
    ],
    officialSources: [
      { label: "India Code — Hindu Succession Act, 1956", url: "https://www.indiacode.nic.in" },
      { label: "India Code — Indian Succession Act, 1925", url: "https://www.indiacode.nic.in" },
      ...officialSourcesCore.slice(0, 2),
    ],
    relatedSlugs: [
      "property-transfer-after-death-delhi",
      "legal-heirs-property-transfer",
      "property-transfer-multiple-legal-heirs",
      "registered-vs-unregistered-will",
    ],
    seo: {
      title: "Property Owner Died Without a Will — Who Inherits in Delhi?",
      description:
        "What happens to property when the owner dies without a Will: intestate succession shares under the Hindu Succession Act and other personal laws, explained for Delhi property owners.",
      keywords: [
        "property owner died without will",
        "intestate succession India property",
        "who inherits property without a will Delhi",
      ],
    },
  },

  {
    slug: "property-transfer-after-death-with-will",
    title: "Property Transfer After Death When There Is a Will",
    category: "Property Succession",
    lastReviewed: REVIEWED,
    shortAnswer:
      "Where a valid Will exists, property passes to the beneficiaries it names, but the family still needs to establish the Will's validity to the authority concerned, through probate where required or otherwise through the Will itself plus supporting documents, before the record can be mutated in the beneficiaries' names.",
    keyTakeaway:
      "A Will decides who inherits. It does not, by itself, update any record — that still has to be done, and a Will's existence changes the documents needed for mutation, not whether mutation is needed at all.",
    toc: [
      { id: "validity", label: "Is the Will valid?" },
      { id: "probate", label: "When is probate required in Delhi?" },
      { id: "mutation-with-will", label: "Mutation on the strength of a Will" },
      { id: "if-will-is-contested", label: "If the Will is contested" },
    ],
    sections: [
      {
        id: "validity",
        heading: "Is the Will valid?",
        body: [
          "A valid Will under Indian law must be signed (or marked) by the testator, and attested by at least two witnesses who saw the testator sign, or receive an acknowledgment of the signature, and who then signed in the testator's presence. Registration is not required for validity; an unregistered Will, properly signed and attested, is fully enforceable. What matters for a family after a death is not whether the Will was registered, but whether it was properly executed at all, and whether it is the testator's last, unrevoked Will.",
          "Where more than one Will surfaces, or a Will appears to have been altered, or the circumstances of its execution are unclear, that should be resolved, if necessary with the advocate's involvement, before relying on it for mutation or any transaction, since authorities and buyers alike will eventually ask the same questions.",
        ],
      },
      {
        id: "probate",
        heading: "When is probate required in Delhi?",
        body: [
          "Probate is the court's certification that a Will is genuine and was validly executed. Under the Indian Succession Act, probate is compulsory only for Wills made by Christians in certain circumstances and for Wills made within, or covering immovable property within, the erstwhile presidency towns of Calcutta, Madras and Bombay. Delhi is not a presidency town, so probate of a Will made by a Hindu, Sikh, Jain or Buddhist testator in respect of Delhi property is generally not compulsory as a matter of law.",
          "That said, in practice many authorities, banks and buyers in Delhi ask for either probate or letters of administration with the Will annexed before they will act on a Will for a high-value transaction, simply because a probate decree removes later doubt about validity. Whether to obtain probate voluntarily, even where not legally compulsory, is therefore a practical judgment based on the specific institution involved and the value at stake, not a fixed rule.",
        ],
      },
      {
        id: "mutation-with-will",
        heading: "Mutation on the strength of a Will",
        body: [
          "Where probate is not being obtained, mutation typically proceeds on the strength of the Will itself, the death certificate, an affidavit from the beneficiary or executor, and often a no-objection or acknowledgment from the other legal heirs who are not beneficiaries under the Will, since this reassures the authority that the Will is not disputed. Practice on exactly what is asked for varies by authority, which is why confirming the specific requirement before applying saves a repeat visit.",
          "Where the Will names an executor, the executor's role is to see the estate administered and distributed as the Will directs, which in a property context usually means signing the mutation application or, where property is to be sold or transferred onward, executing the relevant deed in that capacity.",
        ],
      },
      {
        id: "if-will-is-contested",
        heading: "If the Will is contested",
        body: [
          "A Will can be challenged by an heir who would otherwise have inherited more under intestate succession, typically on grounds of the testator's mental capacity, undue influence, fraud, or defective execution. A contested Will moves the matter from a straightforward mutation application into contentious proceedings, usually a caveat against probate or a suit for a declaration, which is a different, more involved process covered under Property Disputes.",
        ],
      },
    ],
    situations: [
      {
        title: "Will names one child, excluding others",
        body: "A Will validly excluding other heirs is legally effective, testamentary freedom under Hindu law is broad, but it is also the single most common trigger for a dispute. Where the family anticipates this being contested, that is worth discussing candidly before, not after, mutation is applied for.",
      },
      {
        title: "Will and property records show different names or details",
        body: "Minor discrepancies, a maiden name, a changed address, an old property description, are common and usually resolvable with supporting affidavits and identity documents rather than court intervention, but they do need to be actively addressed, not ignored.",
      },
      {
        title: "Sole beneficiary, no other heirs disputing",
        body: "The simplest case: probate is rarely necessary as a practical matter here, and mutation proceeds on the Will and death certificate directly, though individual authorities may still ask for a no-objection or affidavit as a matter of their own procedure.",
      },
    ],
    commonMistakes: [
      {
        title: "Assuming a Will must be registered to be valid",
        body: "Registration is optional. An unregistered Will that is properly signed and attested is just as valid as a registered one; registration mainly matters as evidence, not as a validity requirement.",
      },
      {
        title: "Assuming probate is always required",
        body: "Outside the presidency towns and certain categories, probate is often not legally compulsory in Delhi, though individual institutions may still ask for it as their own internal policy.",
      },
    ],
    delhiConsiderations: [
      "Because probate is not compulsory for most Delhi property matters, families sometimes discover only late in a transaction, when a bank or buyer's advocate raises the point, that probate would have been useful evidence to have obtained earlier. Where a sale or mortgage is anticipated soon after inheritance, it is worth asking early whether probate is likely to be requested by whoever the family expects to deal with, rather than assuming it will not come up.",
    ],
    officialSources: [
      { label: "India Code — Indian Succession Act, 1925", url: "https://www.indiacode.nic.in" },
      ...officialSourcesCore.slice(0, 2),
    ],
    relatedSlugs: [
      "registered-vs-unregistered-will",
      "property-transfer-after-death-delhi",
      "property-owner-died-without-will",
      "property-mutation-after-death-delhi",
    ],
    seo: {
      title: "Property Transfer After Death With a Will | Probate in Delhi",
      description:
        "How property transfers after death when there is a valid Will: when probate is actually required in Delhi, mutation on the strength of a Will, and what happens if the Will is contested.",
      keywords: [
        "property transfer with will Delhi",
        "probate required Delhi",
        "is probate compulsory in Delhi",
      ],
    },
  },

  {
    slug: "property-mutation-after-death-delhi",
    title: "Mutation of Property After Death in Delhi",
    category: "Property Succession",
    lastReviewed: REVIEWED,
    shortAnswer:
      "Mutation after death is the process of updating the MCD, DDA or other authority record to show the legal heirs as owners in place of the deceased. It is applied for with the death certificate, heirship documents, the Will if any, and the existing title papers, and it follows, rather than replaces, the legal transfer of ownership that already happened on death.",
    keyTakeaway:
      "Mutation is a record correction, not a grant of ownership. Ownership already passed on death; mutation is what makes the paperwork agree with that fact.",
    toc: [
      { id: "what-mutation-is", label: "What mutation is, and isn't" },
      { id: "documents", label: "Documents the application needs" },
      { id: "process", label: "The process, authority by authority" },
      { id: "after-mutation", label: "After mutation is granted" },
    ],
    sections: [
      {
        id: "what-mutation-is",
        heading: "What mutation is, and what it isn't",
        body: [
          "Mutation, sometimes still referred to by the older term dakhil kharij, is the entry of a change of ownership in a property record maintained by a municipal or other authority, principally for the purpose of levying property tax and maintaining an administrative record of who holds the property. It is not a title document and does not, by itself, prove or create ownership. Courts have repeatedly held that mutation entries are fiscal, not proprietary, in character.",
          "For a property to be dealt with smoothly afterward, sold, mortgaged, gifted, or further inherited, the mutation record and the actual title should agree with each other. A mismatch does not defeat the true heirs' ownership, but it does slow down, and can complicate, any future transaction, since the buyer's or lender's advocate will ask why the record has not been corrected.",
        ],
      },
      {
        id: "documents",
        heading: "Documents the mutation application typically needs",
        body: [
          "Across MCD, DDA and most other Delhi authorities, a mutation-after-death application typically requires: the death certificate of the owner, the existing title deed or allotment letter, the Will if one exists (or, if not, the surviving member or legal heir certificate), an indemnity bond and affidavit in the authority's prescribed form, the latest property tax or house tax receipt, and identity and address proof of the applying heirs.",
          "Where more than one heir is entitled and they are consolidating the property in fewer names, a registered relinquishment, release or family settlement deed is also required, and should be executed and registered before, or alongside, the mutation application, not after.",
        ],
      },
      {
        id: "process",
        heading: "The process, authority by authority",
        body: [
          "For MCD-recorded properties, the application is made to the zonal office for the area in which the property is situated, and updates the house tax record. For DDA properties, the application goes to the DDA's own concerned branch, and updates the Authority's lessee or allottee record, which is a separate exercise from, and in addition to, any MCD house tax mutation the same property might also need. For L&DO leasehold properties, a substitution of the lessee's name is the equivalent process, handled by the Land & Development Office directly.",
          "In each case, the authority typically issues a public notice or allows a short objection period before finalising the mutation, to give any other claimant the opportunity to object. Absent an objection, the mutation order issues and the record is updated.",
        ],
      },
      {
        id: "after-mutation",
        heading: "After mutation is granted",
        body: [
          "Once mutation is complete, future property tax demands and any correspondence from the authority should reflect the heirs' names. It is worth independently confirming this on the authority's own record, rather than assuming the update has propagated correctly, since a mutation order and the reflected record are not always updated in the same system at the same time.",
        ],
      },
    ],
    commonMistakes: [
      {
        title: "Confusing mutation with registration",
        body: "The two serve different purposes and are addressed under Mutation vs Registration, which sets out how they interact and why both sometimes apply to the same transaction.",
      },
      {
        title: "Mutating only one authority's record",
        body: "A property that is both an MCD-taxed property and a DDA allotment, or one that changed status over the years, may need mutation with more than one authority. Correcting only the more obvious record leaves a gap in the other.",
      },
      {
        title: "Waiting for a sale to trigger mutation",
        body: "It is possible to apply for mutation at the point of sale rather than at the point of inheritance, but doing so compresses two processes, heirship and sale, into one transaction, which typically takes longer and raises more queries than handling mutation separately, well before any sale is contemplated.",
      },
    ],
    delhiConsiderations: [
      "MCD mutation records in Delhi have moved substantially online in recent years, though the underlying documentation requirements are unchanged. Where an older, pre-digitisation record is involved, a physical file may still need to be traced at the zonal office before an online application can be matched to it.",
    ],
    officialSources: officialSourcesCore,
    relatedSlugs: [
      "mutation-vs-registration",
      "property-transfer-after-death-delhi",
      "dda-property-after-death",
      "legal-heirs-property-transfer",
    ],
    seo: {
      title: "Mutation of Property After Death in Delhi | Process & Documents",
      description:
        "How mutation of property works after a death in Delhi: what documents MCD and DDA ask for, the process authority by authority, and how mutation differs from ownership itself.",
      keywords: [
        "mutation of property after death Delhi",
        "dakhil kharij after death",
        "MCD mutation documents",
        "DDA mutation after death",
      ],
    },
  },

  {
    slug: "legal-heirs-property-transfer",
    title: "Legal Heirs and Property Transfer: What the Documents Actually Prove",
    category: "Property Succession",
    lastReviewed: REVIEWED,
    shortAnswer:
      "A legal heir certificate, a surviving member certificate and a succession certificate are three different documents used for different purposes; for immovable property in Delhi, the surviving member certificate is generally the relevant one, not the court-issued succession certificate.",
    keyTakeaway:
      "These documents are frequently confused. Using the wrong one for the wrong asset is one of the most common, and most avoidable, causes of delay in property succession matters.",
    toc: [
      { id: "the-three-documents", label: "Three different documents" },
      { id: "which-one-for-property", label: "Which one for immovable property" },
      { id: "obtaining-it", label: "Obtaining a surviving member certificate" },
      { id: "when-court-gets-involved", label: "When a court document is actually needed" },
    ],
    sections: [
      {
        id: "the-three-documents",
        heading: "Three different documents, three different purposes",
        body: [
          "A legal heir certificate or surviving member certificate is an executive document, issued in Delhi by the Sub-Divisional Magistrate, listing the immediate family members of a deceased person. It is used to establish, for administrative purposes, who the family considers, and can show, to be the legal heirs.",
          "A succession certificate is a court document, granted by a civil court under the Indian Succession Act, and its specific legal purpose is to entitle the holder to collect the debts and securities of the deceased, bank deposits, shares, and similar movable assets, and to give a debtor who pays the certificate holder in good faith a valid discharge.",
          "A probate or letters of administration, covered in more detail in Property Transfer After Death When There Is a Will, relates specifically to a Will and the administration of an estate under that Will, and is a court process distinct from both of the above.",
        ],
      },
      {
        id: "which-one-for-property",
        heading: "Which one is actually needed for immovable property",
        body: [
          "Ownership of immovable property passes by succession itself, not by any of these certificates, they are evidence of heirship, not the source of title. In practice, Delhi authorities responsible for mutating immovable property, MCD, DDA and others, generally accept the surviving member certificate, together with the death certificate and supporting affidavits, without insisting on a court-issued succession certificate, which is more properly aimed at movable assets and is neither necessary nor sufficient by itself for immovable property.",
          "Where a family's only concern is transferring or mutating a house, flat or plot, pursuing a succession certificate first is usually an unnecessary, and more expensive, detour; the surviving member certificate route is normally quicker and is what the property authority will actually ask for.",
        ],
      },
      {
        id: "obtaining-it",
        heading: "Obtaining a surviving member certificate in Delhi",
        body: [
          "The application is made to the SDM of the sub-division where the family resides, with the death certificate, proof of relationship (ration card, Aadhaar, school records and similar), and an affidavit identifying all the surviving immediate family members. The SDM's office typically verifies the claim, sometimes through a local inquiry, before issuing the certificate.",
        ],
      },
      {
        id: "when-court-gets-involved",
        heading: "When a court document is actually needed",
        body: [
          "A succession certificate becomes relevant where the estate includes bank accounts, fixed deposits, shares, mutual funds or similar assets that the institution holding them will not release without one. Probate or letters of administration become relevant where a Will exists and the institution or authority involved specifically asks for the court's certification of that Will, or where the Will is disputed. Neither is, as a rule, the correct starting point for a straightforward immovable property mutation.",
        ],
      },
    ],
    situations: [
      {
        title: "Family only wants to mutate a house",
        body: "The surviving member certificate, death certificate and supporting affidavits are typically sufficient; a succession certificate is not the right document to pursue.",
      },
      {
        title: "Family also needs to close the deceased's bank accounts",
        body: "This is where a succession certificate becomes relevant, and it can be pursued alongside, not necessarily before, the property mutation, since the two serve different assets.",
      },
      {
        title: "Other claimants dispute who the heirs are",
        body: "Where heirship itself is genuinely contested, rather than merely undocumented, an executive certificate may not resolve the dispute, and a civil suit for declaration may become necessary, moving the matter into Property Disputes.",
      },
    ],
    delhiConsiderations: [
      "The SDM's jurisdiction for a surviving member certificate follows the family's residence, which is not always the same sub-division as the property itself, particularly for families who have relocated within Delhi over the years.",
    ],
    officialSources: [
      { label: "India Code — Indian Succession Act, 1925", url: "https://www.indiacode.nic.in" },
      ...officialSourcesCore.slice(0, 2),
    ],
    relatedSlugs: [
      "property-transfer-after-death-delhi",
      "property-owner-died-without-will",
      "property-mutation-after-death-delhi",
      "property-transfer-multiple-legal-heirs",
    ],
    seo: {
      title: "Legal Heir Certificate vs Succession Certificate for Property",
      description:
        "Legal heir certificate, surviving member certificate and succession certificate explained: which one Delhi authorities actually need for immovable property mutation.",
      keywords: [
        "legal heir certificate Delhi",
        "succession certificate vs legal heir certificate",
        "surviving member certificate SDM Delhi",
      ],
    },
  },

  {
    slug: "property-transfer-multiple-legal-heirs",
    title: "Property Transfer With Multiple Legal Heirs",
    category: "Property Succession",
    lastReviewed: REVIEWED,
    shortAnswer:
      "Where several legal heirs inherit one property, they can hold it jointly, agree to divide it through a partition or family settlement, or have some heirs relinquish their shares to others, and the right path depends on whether the heirs agree and what they intend to do with the property.",
    keyTakeaway:
      "Multiple heirs does not mean the property must be sold or physically divided. Most families consolidate ownership in fewer names by agreement, which is simpler than it sounds once the right document is used.",
    toc: [
      { id: "starting-point", label: "The starting point: shares are fixed by law" },
      { id: "options", label: "What heirs can do about it" },
      { id: "choosing-between-them", label: "Choosing between relinquishment, release and settlement" },
      { id: "if-one-heir-disagrees", label: "If one heir disagrees" },
    ],
    sections: [
      {
        id: "starting-point",
        heading: "The starting point: shares are fixed by law",
        body: [
          "When a property owner dies, whether with or without a Will, the resulting ownership shares among multiple heirs are fixed, either by the Will or by intestate succession law. See Property Owner Died Without a Will for how those shares are actually calculated where there is no Will. From that starting point, mutation can proceed to reflect all heirs as joint owners in those shares.",
        ],
      },
      {
        id: "options",
        heading: "What heirs can do about joint ownership",
        body: [
          "Joint ownership in the shares fixed by law is a perfectly valid, permanent arrangement if the family is content with it, all heirs are named in the mutation record, and decisions about the property are made jointly going forward.",
          "More commonly, families prefer to consolidate the property, usually in the name of whichever heir will actually live in or manage it, with the other heirs compensated in some other way or simply agreeing to give up their share. This is done through a registered relinquishment deed (one or more heirs releasing their share in favour of another named heir), a release deed (similar, sometimes used interchangeably with relinquishment in practice), or a family settlement deed (a broader document that can divide multiple assets among multiple heirs in one instrument, useful where the estate has more than one property or asset to allocate).",
          "Where heirs instead want to physically divide a property that can be divided, a plot of land, for instance, a partition deed achieves that, converting undivided shares into separately owned, demarcated portions.",
        ],
      },
      {
        id: "choosing-between-them",
        heading: "Choosing between relinquishment, release and family settlement",
        body: [
          "A relinquishment or release deed is the right instrument where the arrangement is simple: one or more heirs are giving up their share in one property in favour of one or more other heirs, without a complex web of cross-transfers. It requires registration and attracts stamp duty, though several states offer concessional rates for transfers among specified close relatives; the applicable rate in Delhi should be confirmed at the time of drafting rather than assumed.",
          "A family settlement is generally preferable where the estate has multiple properties or assets and heirs are trading interests across them, one heir taking the flat, another taking agricultural land, a third taking cash or securities, since it records the whole arrangement, and the reasoning behind it, in one document, which is useful evidence if any part of the arrangement is later questioned.",
        ],
      },
      {
        id: "if-one-heir-disagrees",
        heading: "If one heir disagrees",
        body: [
          "Consolidation by relinquishment, release or family settlement requires the consent of the heirs giving something up; it cannot be imposed on a dissenting heir. Where an heir will not agree to relinquish or settle, the remaining option, for an heir who wants their share realised, is a partition suit, which a court can grant even over another co-owner's objection. This moves the matter into contested litigation, covered under Property Disputes, and is generally a longer and more expensive path than agreement, which is worth weighing before it is pursued.",
        ],
      },
    ],
    situations: [
      {
        title: "Three siblings, one wants to live in the property",
        body: "The two siblings not living in the property can each execute a relinquishment deed in favour of the third, who then mutates the property solely in their own name.",
      },
      {
        title: "Multiple properties and multiple heirs",
        body: "A family settlement allocating specific properties to specific heirs, rather than leaving everyone with a fractional share in everything, is usually easier to administer going forward.",
      },
      {
        title: "Heirs want to sell and split the proceeds",
        body: "This does not require relinquishment or partition first; all heirs can jointly execute the sale deed as co-owners and divide the sale proceeds as agreed, provided mutation reflecting all their names is in place beforehand.",
      },
    ],
    commonMistakes: [
      {
        title: "Leaving the property in joint names indefinitely by default, rather than by choice",
        body: "Joint ownership is a legitimate choice, but it should be a decision the heirs actually make, not simply what happens because no one got around to executing a relinquishment or settlement.",
      },
      {
        title: "Using a gift deed where a relinquishment deed is what is actually meant",
        body: "An heir giving up their share in inherited property to a co-heir is a relinquishment, a specific legal instrument with its own stamp duty treatment; drafting it as a gift deed instead can attract different, and sometimes higher, duty and does not always achieve the same legal effect.",
      },
    ],
    delhiConsiderations: [
      "Stamp duty concessions for transfers among specified relatives, where applicable, need to be checked against the current schedule in force in Delhi at the time of registration, since these rates and the list of qualifying relationships are periodically revised.",
    ],
    officialSources: officialSourcesCore,
    relatedSlugs: [
      "relinquishment-deed-after-death",
      "property-owner-died-without-will",
      "property-transfer-after-death-delhi",
      "mutation-vs-registration",
    ],
    seo: {
      title: "Property Transfer With Multiple Legal Heirs in Delhi",
      description:
        "How multiple legal heirs handle an inherited property in Delhi: joint ownership, relinquishment, family settlement or partition, and how to choose between them.",
      keywords: [
        "property transfer multiple legal heirs",
        "multiple heirs one property Delhi",
        "family settlement vs relinquishment deed",
      ],
    },
  },

  {
    slug: "relinquishment-deed-after-death",
    title: "Relinquishment Deed Between Legal Heirs After Death",
    category: "Property Succession",
    lastReviewed: REVIEWED,
    shortAnswer:
      "A relinquishment deed is a registered document by which one legal heir gives up their share in an inherited property in favour of one or more co-heirs, and it is the standard way Delhi families consolidate jointly inherited property in fewer names.",
    keyTakeaway:
      "A relinquishment only works in favour of a co-owner. Giving up a share to someone who is not already a co-owner of the property is a gift, not a relinquishment, and is treated differently.",
    toc: [
      { id: "what-it-is", label: "What a relinquishment deed is" },
      { id: "requirements", label: "Requirements for a valid relinquishment" },
      { id: "process", label: "Drafting, stamping and registration" },
      { id: "after-registration", label: "After the deed is registered" },
    ],
    sections: [
      {
        id: "what-it-is",
        heading: "What a relinquishment deed is",
        body: [
          "When a property is inherited by more than one legal heir, each heir holds an undivided share in the whole property, not a specific, demarcated portion. A relinquishment deed is how one or more of those co-owner heirs formally give up their undivided share, in favour of one or more of the remaining co-owner heirs, who then hold a correspondingly larger share.",
          "Relinquishment is specific to co-owners releasing their existing share to other existing co-owners. It is distinct from a release deed in some usages, though the terms are often used interchangeably in practice, and it is entirely distinct from a gift deed, which is the correct instrument where property or a share is being given to someone who is not already a co-owner.",
        ],
      },
      {
        id: "requirements",
        heading: "Requirements for a valid relinquishment",
        body: [
          "The person relinquishing must actually hold a share in the property, as a co-owner, typically established through the same heirship documents, death certificate, surviving member certificate or Will, used for mutation. The deed must identify the property, the relinquishing heir's share, and the heir or heirs in whose favour it is relinquished, and it must be signed by the relinquishing party and attested by witnesses in the manner required for registration.",
          "A relinquishment can be for consideration (payment) or without consideration; both are valid, though the stamp duty and any tax treatment can differ, which is worth confirming for the specific facts before execution.",
        ],
      },
      {
        id: "process",
        heading: "Drafting, stamping and registration",
        body: [
          "The deed is drafted with a precise description of the property and the share being relinquished, then stamped according to the applicable duty, and registered before the jurisdictional Sub-Registrar, with the relinquishing heir, the heirs receiving the share, and witnesses, all required to appear, or otherwise be represented under a valid Power of Attorney, at execution.",
          "Once registered, the relinquishment deed, along with the original heirship documents, forms the basis for updating the mutation record to reflect the new, consolidated shareholding.",
        ],
      },
      {
        id: "after-registration",
        heading: "After the deed is registered",
        body: [
          "Registration of the relinquishment deed does not, by itself, update the MCD, DDA or other authority's record; a separate mutation application, referencing the registered deed, is still required. See Mutation of Property After Death in Delhi for that process.",
        ],
      },
    ],
    situations: [
      {
        title: "One sibling relinquishes to two others",
        body: "A single deed can record one heir relinquishing their share in favour of multiple co-heirs, who then hold the relinquished share between them in whatever proportion the deed specifies.",
      },
      {
        title: "Relinquishing heir wants payment for giving up their share",
        body: "A relinquishment for consideration is valid and common; the amount and its treatment should be clearly recorded in the deed itself.",
      },
      {
        title: "Property has more than one relinquishment happening at once",
        body: "Where several heirs are simultaneously consolidating shares among a smaller group, this can often be achieved in one deed rather than several separate ones, which is usually simpler and less expensive to register.",
      },
    ],
    commonMistakes: [
      {
        title: "Relinquishing in favour of someone who isn't already a co-owner",
        body: "This is not a valid relinquishment; it needs to be structured as a gift or sale instead, with the stamp duty and formalities that instrument requires.",
      },
      {
        title: "Treating an unregistered family understanding as sufficient",
        body: "A verbal or written-but-unregistered agreement among heirs to relinquish shares does not, by itself, effect a valid transfer of an interest in immovable property, and will not be accepted for mutation.",
      },
    ],
    delhiConsiderations: [
      "Stamp duty on a relinquishment deed in Delhi depends on the relationship between the parties and, in some cases, whether it is for consideration; the current rate should be confirmed with the Sub-Registrar's office or the advocate at the time of drafting.",
    ],
    officialSources: officialSourcesCore,
    relatedSlugs: [
      "property-transfer-multiple-legal-heirs",
      "property-mutation-after-death-delhi",
      "property-transfer-after-death-delhi",
    ],
    seo: {
      title: "Relinquishment Deed Between Legal Heirs in Delhi",
      description:
        "How a relinquishment deed works between legal heirs after a death in Delhi: requirements, drafting and registration, and how it differs from a gift or release deed.",
      keywords: [
        "relinquishment deed after death Delhi",
        "relinquishment deed between siblings",
        "relinquishment deed vs release deed",
      ],
    },
  },

  {
    slug: "dda-property-after-death",
    title: "DDA Property After Death: Transfer, Mutation and Succession",
    category: "DDA Property Matters",
    lastReviewed: REVIEWED,
    shortAnswer:
      "A DDA flat or plot passes to the legal heirs on the allottee's death the same as any other property, but it also needs its own mutation with the DDA's own record, separate from any MCD house tax mutation, and a missing conveyance deed can complicate the process if it was never obtained.",
    keyTakeaway:
      "DDA mutation and MCD mutation are two different processes on two different records. A family that has done one often assumes, wrongly, that the other is also done.",
    toc: [
      { id: "dda-specific-issues", label: "What makes DDA property different" },
      { id: "documents-and-process", label: "Documents and process" },
      { id: "leasehold-considerations", label: "Where the flat is still leasehold" },
      { id: "conveyance-deed-gap", label: "When no conveyance deed was ever executed" },
    ],
    sections: [
      {
        id: "dda-specific-issues",
        heading: "What makes DDA property different after a death",
        body: [
          "A DDA flat or plot is allotted by, and its primary record is held by, the Delhi Development Authority itself, separately from whatever MCD house tax record also exists for the same property. On the allottee's death, the heirs need to be substituted in the DDA's own file, a distinct process from MCD mutation, and one that DDA's own concerned branch handles under its own procedure and forms.",
          "Many DDA allotments, particularly older ones, were never followed through to a formally executed conveyance deed, the deed by which DDA finally conveys full title to the allottee. Where the original allottee has since died without that deed ever having been executed, the heirs typically need to pursue the conveyance deed process themselves, now in their own names as heirs, which adds a step beyond ordinary mutation.",
        ],
      },
      {
        id: "documents-and-process",
        heading: "Documents and process for DDA succession",
        body: [
          "The application to DDA typically requires the death certificate, the allotment letter and demand letters, payment receipts, the Will if any or the surviving member certificate if not, an indemnity bond and affidavit, and identity proof of the heirs. DDA reviews the file, may raise queries or ask for a public notice period, and then updates its lessee or allottee record, or proceeds to conveyance deed execution if that step is also outstanding.",
        ],
      },
      {
        id: "leasehold-considerations",
        heading: "Where the flat or plot is still leasehold",
        body: [
          "If the property has not yet been converted from leasehold to freehold, that status carries over to the heirs; it is not reset or lost on inheritance. The heirs can pursue conversion in their own names, following succession, on the same basis the original allottee could have. See our guide on leasehold to freehold conversion in Delhi for that process specifically.",
        ],
      },
      {
        id: "conveyance-deed-gap",
        heading: "When no conveyance deed was ever executed",
        body: [
          "Where the original allottee held the property for decades without a conveyance deed ever being formally executed, and has since died, the heirs are, in effect, completing a step the original allottee should have completed. This does not defeat their inheritance, but it does mean the DDA file needs closer examination than a straightforward mutation, and it is worth budgeting more time for this specific scenario.",
        ],
      },
    ],
    situations: [
      {
        title: "DDA flat with conveyance deed already executed, sole heir",
        body: "The most straightforward case: DDA substitution follows much the same documentation as MCD mutation, referencing the existing conveyance deed.",
      },
      {
        title: "DDA flat, conveyance deed never executed, multiple heirs",
        body: "Heirs may need to jointly pursue the conveyance deed in their names first, or agree among themselves which heir will do so, before or alongside DDA's substitution process.",
      },
      {
        title: "DDA plot still on leasehold, allottee has died",
        body: "Heirs inherit the leasehold interest as it stood; conversion to freehold, if desired, is then pursued by the heirs under the current DDA scheme.",
      },
    ],
    commonMistakes: [
      {
        title: "Assuming MCD mutation is sufficient for a DDA property",
        body: "It updates a different record for a different purpose. DDA's own file needs its own, separate substitution application.",
      },
      {
        title: "Discovering the conveyance deed gap only when trying to sell",
        body: "This is far more commonly discovered, and far more disruptive, at the point of an intended sale than if it is addressed proactively at the time of inheritance.",
      },
    ],
    delhiConsiderations: [
      "DDA's processing timelines and the specific branch responsible vary by the housing scheme and location of the flat or plot; the allotment letter usually indicates which zone or division originally handled the file, which is the starting point for locating the current record.",
    ],
    officialSources: [{ label: "Delhi Development Authority (DDA)", url: "https://dda.gov.in" }],
    relatedSlugs: [
      "property-mutation-after-death-delhi",
      "leasehold-to-freehold-delhi",
      "property-transfer-after-death-delhi",
    ],
    seo: {
      title: "DDA Property After Death | Transfer, Mutation & Succession",
      description:
        "What happens to a DDA flat or plot after the allottee's death: DDA-specific mutation, the missing conveyance deed problem, and leasehold succession, explained for Delhi families.",
      keywords: [
        "DDA property after death",
        "DDA flat transfer after death",
        "DDA mutation after death",
        "DDA legal heir succession",
      ],
    },
  },
];

export const getGuide = (slug) => guides.find((g) => g.slug === slug);

export const getGuidesByCategory = (category) =>
  guides.filter((g) => g.category === category);
