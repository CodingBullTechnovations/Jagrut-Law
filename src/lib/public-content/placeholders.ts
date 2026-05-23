export type PracticeAreaPlaceholder = {
  title: string;
  slug: string;
  summary: string;
  detail: string;
  scope: string;
};

export type ArticlePlaceholder = {
  title: string;
  slug: string;
  category: string;
  date: string;
  excerpt: string;
  sections: Array<{
    heading: string;
    body: string;
  }>;
};

export type FaqPlaceholder = {
  id: string;
  question: string;
  answer: string;
};

export const PRACTICE_AREAS: PracticeAreaPlaceholder[] = [
  {
    title: "Family Law",
    slug: "family-law",
    summary: "Guidance for family disputes, mutual divorce, maintenance, and settlement-oriented discussions.",
    detail:
      "Family law matters require careful review of facts, documents, and personal circumstances. Jagrut Law Firm provides structured guidance for family disputes, mutual divorce discussions, maintenance-related questions, and settlement-focused legal steps after reviewing the specific matter.",
    scope: "Family matters",
  },
  {
    title: "Civil Law",
    slug: "civil-law",
    summary: "Support for civil disputes, notices, documentation, and proceedings requiring structured legal review.",
    detail:
      "Civil law concerns may involve notices, claims, agreements, documentation, and proceedings before appropriate forums. The firm reviews available records and explains practical legal options before any next step is considered.",
    scope: "Civil advisory",
  },
  {
    title: "Criminal Law",
    slug: "criminal-law",
    summary: "Legal support for criminal defence matters and procedural steps before appropriate forums.",
    detail:
      "Criminal law matters require timely, responsible legal assessment. The firm supports procedural preparation, document review, and representation steps based on the facts, forum, and urgency of the matter.",
    scope: "Defence matters",
  },
  {
    title: "Bail Matters",
    slug: "bail-matters",
    summary: "Bail-related guidance where urgent legal assessment and procedural preparation may be required.",
    detail:
      "Bail-related matters can be time-sensitive and should be reviewed with available documents, FIR details where applicable, court status, and relevant dates. Jagrut Law Firm provides legal support after assessing the specific facts and procedural stage.",
    scope: "Urgent review",
  },
  {
    title: "Property Matters",
    slug: "property-matters",
    summary: "Assistance with property disputes, agreements, possession concerns, and legal documentation.",
    detail:
      "Property concerns may involve possession, title documents, agreements, notices, family arrangements, or civil disputes. The firm reviews the available record and explains possible legal routes with clear preparation requirements.",
    scope: "Property disputes",
  },
  {
    title: "Cheque Bounce",
    slug: "cheque-bounce",
    summary: "Matter review for cheque dishonour concerns, notices, and related legal process questions.",
    detail:
      "Cheque dishonour matters are document and timeline sensitive. The firm can review cheque details, bank memo, notices, communication, and relevant dates to explain legal process options.",
    scope: "Notice review",
  },
  {
    title: "Consumer Disputes",
    slug: "consumer-disputes",
    summary: "Guidance for consumer complaints, deficient services, defective goods, and related remedies.",
    detail:
      "Consumer disputes may involve defective goods, service deficiency, billing concerns, delay, or warranty-related issues. The firm reviews the documents and communication before suggesting appropriate consumer forum steps.",
    scope: "Consumer forums",
  },
  {
    title: "Marriage Registration",
    slug: "marriage-registration",
    summary: "General guidance for documentation and process questions around marriage registration.",
    detail:
      "Marriage registration usually depends on documentation, eligibility, identity details, and applicable local process. The firm can provide general guidance after reviewing the specific documentation requirements.",
    scope: "Documentation",
  },
];

export const ARTICLES: ArticlePlaceholder[] = [
  {
    title: "Legal Resource Draft Pending Review",
    slug: "legal-resource-draft",
    category: "Legal Resources",
    date: "Pending review",
    excerpt:
      "This article card is placeholder content for layout review. Final legal resources must be reviewed and approved before publishing.",
    sections: [
      {
        heading: "Draft Content Notice",
        body:
          "This page is reserved for a future legal resource. It is not legal advice and should not be treated as an explanation of current law.",
      },
      {
        heading: "Review Requirement",
        body:
          "All legal resources, citations, examples, and practical guidance must be reviewed and approved by Jagrut Law Firm before publication.",
      },
    ],
  },
];

export const FAQS: FaqPlaceholder[] = [
  {
    id: "faq-1",
    question: "How do I schedule a consultation?",
    answer:
      "Consultations are by appointment. You can use the contact form to request a discussion, and the firm will confirm next steps after reviewing the basic inquiry details.",
  },
  {
    id: "faq-2",
    question: "Should I submit legal documents through the website?",
    answer:
      "No. Do not submit confidential legal files, identity documents, court papers, or sensitive matter details through the website contact form.",
  },
  {
    id: "faq-3",
    question: "Does submitting the contact form create an advocate-client relationship?",
    answer:
      "No. Submitting the form only sends a basic inquiry request. An advocate-client relationship is formed only after conflict checks, acceptance, and formal engagement terms.",
  },
  {
    id: "faq-4",
    question: "Are legal fees listed on the website?",
    answer:
      "No. Fees depend on the nature, urgency, complexity, and forum of the matter. Fee details should be discussed directly with the firm before engagement.",
  },
  {
    id: "faq-5",
    question: "Is the website content legal advice?",
    answer:
      "No. Website content is general information only. Matter-specific advice requires consultation with qualified legal counsel.",
  },
];

export function getPracticeAreaBySlug(slug: string): PracticeAreaPlaceholder | undefined {
  return PRACTICE_AREAS.find((area) => area.slug === slug);
}

export function getArticleBySlug(slug: string): ArticlePlaceholder | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}
