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

export const profile = {
  name: "Fabian R.",
  tagline: "Full-stack engineer · enterprise delivery · analytical rigor",
  location: "Bogotá, D.C., Colombia",
  linkedin: "https://www.linkedin.com/in/fabian-r-9bb882145",
  portfolio: {
    label: "Portfolio",
    href: "#portfolio",
    note: "Case studies and builds will appear here.",
  },
  summary: [
    "I am a full-stack developer focused on reliable services, clean integrations, and measurable outcomes in regulated environments. My background pairs software engineering with deep laboratory experience in pharmaceuticals, cosmetics, food, and fitoterapia—so I bring discipline around validation, traceability, and quality systems into how I ship software.",
    "Technologist in applied chemistry and a bachelor’s in chemistry; currently pursuing systems engineering. I work comfortably across Java and Spring ecosystems, modern front ends (React, Angular), data stores (PostgreSQL, MongoDB, Oracle PL/SQL), and cloud operations on AWS and Azure—with strong fundamentals in security, automation, and observability.",
  ],
  coreSkills: [
    "React",
    "Java",
    "Python",
    "Spring / REST",
    "Angular",
    "PostgreSQL",
    "MongoDB",
    "AWS",
    "Azure",
    "DevOps / Jenkins",
    "QA & load testing",
  ],
  timeline: [
    {
      id: "davivienda",
      kind: "experience",
      title: "IT Professional I",
      org: "Banco Davivienda",
      location: "Colombia",
      start: "Oct 2022",
      end: "Present",
      highlights: [
        "Java modules for MBaaS; WSDL services; SOAP and REST APIs; continuous deployment with Jenkins.",
        "Load testing with JMeter; CloudWatch request/response verification across dev, lab, and prod.",
        "Bitbucket microservices repos; Git workflows; CMS and Angular; SQL product rules for business needs.",
      ],
    },
    {
      id: "bussie",
      kind: "experience",
      title: "Chemical Analyst",
      org: "Laboratorios Bussie S.A.",
      location: "Bogotá, D.C.",
      start: "Apr 2018",
      end: "Oct 2022",
      highlights: [
        "Pharmaceutical release testing; method standardization and validation per pharmacopeias.",
        "HPLC (Waters); USP primary/secondary standards; regression and batch analytics.",
        "Raw materials, in-process, and finished goods across food, cosmetic, veterinary, and pharma.",
        "Manufacturing validation support; report review for release, traceability, and process validation.",
        "Analytical control planning aligned with GMP/GLP.",
      ],
    },
    {
      id: "biogen",
      kind: "experience",
      title: "Stability Analyst I",
      org: "Laboratorios Biogen de Colombia",
      location: "Bogotá, D.C.",
      start: "Feb 2015",
      end: "Jan 2018",
      highlights: [
        "Stability studies for pharmaceutical products; INVIMA documentation for partial and final reports.",
        "HPLC (Shimadzu, Hitachi, Merck); shelf-life curves; accelerated and long-term programs.",
        "GMP recertification support; protocols for natural and accelerated stability.",
      ],
    },
    {
      id: "saf",
      kind: "experience",
      title: "Chemical Analyst",
      org: "Servicios y Análisis Farmacéuticos SAF S.A.S.",
      location: "Bogotá, D.C.",
      start: "Jan 2013",
      end: "Sep 2014",
      highlights: [
        "Raw, in-process, and finished testing across food, cosmetic, fitoterapia, and pharma (USP, BP, GHP, BHP, FP, JP).",
        "HPLC method validation; spectrophotometry; dissolution; TLC for fitoterapia.",
        "Analytical procedure specifications aligned with client and compendial requirements.",
      ],
    },
    {
      id: "postobon",
      kind: "experience",
      title: "Chemical Analyst",
      org: "Postobón S.A.",
      location: "Bogotá, D.C.",
      start: "Jun 2012",
      end: "Oct 2012",
      highlights: [
        "Non-alcoholic beverage quality: raw materials, in-process, and finished goods.",
        "Bottling line physicochemical checks; sensory panels; SAP release of raw materials.",
      ],
    },
    {
      id: "cun",
      kind: "education",
      title: "Systems Engineering (in progress)",
      org: "Corporación Unificada Nacional de Educación Superior (CUN)",
      start: "2023",
      end: "2027",
      highlights: ["Formal engineering foundations complementing professional practice."],
    },
    {
      id: "aws",
      kind: "education",
      title: "Cloud training",
      org: "Amazon Web Services",
      start: "Nov 2022",
      end: "Nov 2022",
      highlights: ["Focused AWS skills sprint alongside production cloud work."],
    },
    {
      id: "udea",
      kind: "education",
      title: "Software development program",
      org: "Universidad de Antioquia",
      start: "2022",
      end: "2022",
      highlights: [
        "Python, Java, web development, and software engineering fundamentals.",
      ],
    },
    {
      id: "sena",
      kind: "education",
      title: "Technologist, chemistry applied to industry",
      org: "Servicio Nacional de Aprendizaje (SENA)",
      start: "2012",
      end: "2014",
      highlights: ["Industry-oriented chemistry and laboratory practice."],
    },
    {
      id: "upn",
      kind: "education",
      title: "Chemistry — analytical track",
      org: "Universidad Pedagógica Nacional",
      start: "2007",
      end: "2012",
      highlights: ["Analytical chemistry foundation underpinning later lab leadership."],
    },
  ] satisfies TimelineEntry[],
} as const;
