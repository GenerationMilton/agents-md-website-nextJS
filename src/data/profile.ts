export type TimelineKind = "experience" | "education";

export type TimelineEntry = {
  id: string;
  kind: TimelineKind;
  title: string;
  org: string;
  location?: string;
  start: string;
  end: string;
  highlights: string[];
};

export type PortfolioHighlight = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  tags: readonly string[];
};

export const profile = {
  name: "Fabian Riaños",
  tagline: "Full-stack engineer · secure banking delivery · lab-honed rigor",
  location: "Bogotá, D.C., Colombia",
  email: "livemilton@gmail.com",
  linkedin: "https://www.linkedin.com/in/fabian-r-a24083245",
  portfolio: {
    label: "Portfolio",
    href: "#portfolio",
    note:
      "Highlights from regulated banking work and the analytical path that shaped how I build software.",
  },
  summary: [
    "I build secure, scalable solutions for the financial sector at financial entity in Bogota: Java 11/17 and Spring Boot microservices, Angular 14/18, reusable Java libraries and adapters, and AWS (CloudWatch, ECS, EC2, API Gateway, Parameter Store, Secrets Manager) for reliable, observable systems.",
    "I own CI/CD practices, collaborate in Agile teams, lead production releases for high-security banking applications, and use AI-assisted tooling (Codex, Claude, Copilot) to ship faster without sacrificing quality. My earlier career in pharmaceutical QC and stability studies taught me validation, traceability, and GMP/GLP discipline that still informs how I work.",
  ],
  coreSkills: [
    "Java 11/17",
    "Spring Boot",
    "Angular 14/18",
    "AWS",
    "Elasticsearch",
    "CI/CD",
    "REST & integrations",
    "Anthropic Claude",
    "GitHub Copilot",
    "Observability",
    "Agile delivery",
  ],
  portfolioHighlights: [
    {
      id: "banking",
      eyebrow: "Current focus",
      title: "Enterprise banking & cloud",
      body: "Microservices, resilient integrations, and AWS-backed operations with strong monitoring and release discipline for high-security applications.",
      tags: ["Java", "Spring Boot", "Angular", "AWS", "CI/CD"],
    },
    {
      id: "quality",
      eyebrow: "Foundation",
      title: "From the lab to production code",
      body: "Years in pharmaceutical quality and stability—HPLC, pharmacopeias (USP, BP), INVIMA reporting, and GMP/GLP—now expressed as clear ownership, documentation, and traceability in software.",
      tags: ["Validation mindset", "GMP/GLP", "Analytical science"],
    },
    {
      id: "collab",
      eyebrow: "Connect",
      title: "Case studies & code samples",
      body: "Detailed write-ups and public demos will live here over time. Until then, the fastest way to see how I work is a conversation on LinkedIn or by email.",
      tags: ["Open to dialogue", "Bogotá / remote"],
    },
  ] as const satisfies readonly PortfolioHighlight[],
  timeline: [
    {
      id: "financial-entity",
      kind: "experience",
      title: "Full stack engineer",
      org: "Financial Entity",
      location: "Colombia",
      start: "Jan 2023",
      end: "Present",
      highlights: [
        "Java 11/17, Spring Boot microservices, Angular 14/18; design of Java libraries and adapters for resilient integrations.",
        "AWS: CloudWatch, ECS, EC2, API Gateway, Parameter Store, Secrets Manager for monitored, dependable delivery.",
        "CI/CD standards, Agile collaboration, production releases for high-security banking apps; AI tools (Codex, Claude, Copilot) to accelerate delivery and improve code quality.",
      ],
    },
    {
      id: "bussie",
      kind: "experience",
      title: "Quality control analyst",
      org: "Laboratorios Bussie S.A.",
      location: "Colombia",
      start: "Apr 2018",
      end: "Oct 2022",
      highlights: [
        "Quality control and validation for product release across pharmaceutical, food, cosmetic, and veterinary industries.",
        "Standardized and validated analytical methods per pharmacopeias (USP, BP); technical reports aligned with clients and official compendia.",
        "HPLC (Waters); USP primary and secondary standards; raw, in-process, and finished testing with statistical approaches (e.g. least squares) for batches.",
        "Manufacturing process validations; review of release and validation reports; analytical control schedules under GMP and GLP.",
      ],
    },
    {
      id: "biogen",
      kind: "experience",
      title: "Stability analyst",
      org: "Laboratorios Biogen de Colombia",
      location: "Colombia",
      start: "Feb 2015",
      end: "Feb 2018",
      highlights: [
        "Pharmaceutical stability studies; partial and final reports for INVIMA submission.",
        "HPLC (Shimadzu Prominence, Elite Hitachi, Merck Lachrom); USP standards; shelf-life curves with least squares and Excel/StarOffice.",
        "Natural and accelerated stability protocols (e.g. Resolution 2514 of 1995); GMP recertification; oversight of the stability program.",
      ],
    },
    {
      id: "cun",
      kind: "education",
      title: "Systems engineering",
      org: "Corporación Unificada Nacional de Educación Superior (CUN)",
      start: "Feb 2023",
      end: "Jan 2027",
      highlights: ["Systems engineering degree in progress, complementing hands-on engineering work."],
    },
    {
      id: "udea",
      kind: "education",
      title: "Programmer",
      org: "Universidad de Antioquia",
      start: "Feb 2022",
      end: "Dec 2022",
      highlights: ["Focused software development program."],
    },
    {
      id: "upn",
      kind: "education",
      title: "Bachelor of Science in Chemistry",
      org: "Universidad Pedagógica Nacional",
      start: "2004",
      end: "2009",
      highlights: ["Chemistry degree grounding analytical and quality practice."],
    },
  ] satisfies TimelineEntry[],
} as const;
