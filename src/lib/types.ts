export type Img = { src: string; alt: string; width: number; height: number };
export type Faq = { q: string; a: string };

export type Block =
  | { type: "text"; heading?: string; paragraphs?: string[]; list?: string[] }
  | { type: "image"; image: Img; caption?: string }
  | { type: "quote"; text: string };

/** Body is either raw WordPress HTML or structured local blocks */
export type Body = { kind: "html"; html: string } | { kind: "blocks"; blocks: Block[] };

export type Media = { kind: "image"; image: Img } | { kind: "video"; src: string; poster: Img; embed?: boolean };

export type CaseStudy = {
  title: string;
  challenge: string;
  action: string;
  result: string;
  duration: string;
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  /** last update (ISO); falls back to date */
  modified?: string;
  category: string;
  cover: Img;
  author: string;
  body: Body;
  faqs: Faq[];
  minutes: number;
  /** service category slugs this post relates to (for related lawyers) */
  topics: string[];
  source: "wp" | "local";
};

export type Member = {
  slug: string;
  name: string;
  role: string;
  bio: string;
  education: string;
  specialties: string[];
  photo?: Img;
  source: "wp" | "local";
};

export type ServiceContent = {
  title: string;
  lead: string;
  media: Media;
  body: Body;
  faqs: Faq[];
  caseStudy: CaseStudy;
  source: "wp" | "local";
};
