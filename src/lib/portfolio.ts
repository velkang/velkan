export const profile = {
  "name": "Oluwadamilare Osinaya",
  "alias": "Velkan",
  "role": "Full-Stack Software Engineer",
  "location": "Lagos, Nigeria",
  "email": "osinayaoludare@gmail.com",
  "github": "https://github.com/velkang",
  "linkedin": "https://www.linkedin.com/in/oluwadamilare-osinaya/",
  "portfolio": "https://velkan.xyz",
  "resume": "/velkan.pdf",
  "summary": "Full-stack Software Engineer with 5+ years of experience developing web applications, backend services, and payment-integrated products. Skilled in TypeScript, Node.js, NestJS, React, Next.js, API design, and data modeling. Experience spans fintech, healthcare, and e-commerce, including sole-developer ownership of a payment platform and independently built multi-service software products."
};

export const experience = [
  {
    "employer": "Firespot",
    "role": "Lead Developer",
    "dates": "Mar 2025 – Present",
    "bullets": [
      "Built Firespot from the ground up as its sole developer, owning a NestJS/MongoDB API, Next.js customer and merchant applications, and administration tools.",
      "Implemented Paystack collections, merchant subaccounts, subscriptions, and sales and settlement reporting, validating transaction references, amounts, currency, and payment status.",
      "Developed persistent webhook processing with duplicate-delivery handling, retries, and recovery paths for interrupted payment workflows.",
      "Built merchant-scoped transaction and settlement services, integrating payment recovery, sales history, provider fees, and frontend data flows.",
      "Integrated phone-based authentication and merchant identity-verification workflows with OTP, session management, and external verification services."
    ]
  },
  {
    "employer": "MyItura Health",
    "role": "Frontend Engineer",
    "dates": "Jan 2023 – Mar 2025",
    "bullets": [
      "Developed the healthcare website with Vite and MobX, implementing application interfaces and client-side state management.",
      "Built dedicated doctor, patient, and laboratory dashboards for appointments, services, profiles, test management, and results.",
      "Implemented appointment scheduling for video consultations and integrated Paystack payments for healthcare services and purchases."
    ]
  },
  {
    "employer": "MICH Consulting Services",
    "role": "Fullstack Engineer",
    "dates": "Aug – Nov 2022",
    "bullets": [
      "Built a Next.js HR-services application with TypeScript, Tailwind CSS, MobX, and a Supabase SQL backend.",
      "Implemented a vacancy search/application job board and an e-commerce storefront with Paystack payment integration."
    ]
  },
  {
    "employer": "HotelsNG",
    "role": "Fullstack Engineering Intern",
    "dates": "Jan – Aug 2020",
    "bullets": [
      "Developed an Online Tutor REST API using Node.js, Express.js, MongoDB, and JWT authentication; contributed to frontend training projects including a hotel website and an e-learning platform."
    ]
  }
];

export const projects = [
  {
    "name": "Verity",
    "kind": "Prediction Market Platform",
    "stack": [
      "Next.js",
      "NestJS",
      "MongoDB",
      "Solidity"
    ],
    "bullets": [
      "Lead contributor on a three-person project, building a full-stack application spanning market APIs, user interfaces, administrative workflows, and smart contracts.",
      "Implemented prediction-ticket submission, PvP matchmaking, scoring and progression, and scheduled market locking and resolution.",
      "Built collateral-backed outcome-token, liquidity, dispute, and redemption contract functionality."
    ],
    "github": "https://github.com/velkang/Verity",
    "url": "https://www.veritysocial.xyz/",
    "description": "A prediction platform connecting competitive matchmaking, market APIs, administration, and smart contracts.",
    "focus": "Full-stack product architecture",
    "image": "/images/verity-sample-markets.webp",
    "imageAlt": "Verity homepage screenshot edited to show clearly labelled sample prediction markets",
    "status": "Arc Testnet"
  },
  {
    "name": "Ordiva",
    "kind": "AI-Assisted Procurement Platform",
    "stack": [
      "NestJS",
      "TypeScript",
      "MongoDB",
      "Solidity"
    ],
    "bullets": [
      "Implemented sourcing workflows integrating supplier research, paid verification data, and user-approved outreach through typed provider adapters and persistent purchase records.",
      "Separated AI recommendations from payment authority through deterministic checks of providers, networks, recipients, and quoted payment terms.",
      "Bound outreach approval to specific recipients and draft content using hashes and idempotent delivery requests."
    ],
    "github": "https://github.com/velkang/ordiva",
    "url": "https://ordiva.vercel.app/",
    "description": "A procurement workflow that connects supplier research, paid verification, and human-approved outreach.",
    "focus": "Backend workflows & AI integrations",
    "image": "/images/ordiva-site.webp",
    "imageAlt": "Ordiva homepage showing its supplier sourcing and execution policy interface",
    "status": "Arc Testnet prototype"
  },
  {
    "name": "Nad.fun MCP Server",
    "kind": "AI Agent Tooling",
    "stack": [
      "TypeScript",
      "Model Context Protocol",
      "Next.js",
      "viem"
    ],
    "bullets": [
      "Built an MCP server that gives AI assistants 21 typed tools for token data and testnet trading, over stdio and SSE transports.",
      "Kept signing keys out of model context by holding them server-side and exposing only read-only tools over HTTP."
    ],
    "github": "https://github.com/velkang/nadcp_dot_fun",
    "description": "A Model Context Protocol server that lets AI assistants look up token data and, with a local wallet, trade on testnet.",
    "focus": "AI tooling & key security"
  },
  {
    "name": "Waffles",
    "kind": "Trading & Rewards Application",
    "stack": [
      "Solidity",
      "NestJS",
      "MongoDB",
      "Event Indexing"
    ],
    "bullets": [
      "Developed bonding-curve trading components with virtual constant-product pricing, fee allocation, USDC unit conversion, and migration into AMM liquidity.",
      "Built event-processing logic for signature validation, duplicate delivery, receipt recovery, and out-of-order reserve and swap events.",
      "Implemented deterministic weighted reward selection and Merkle proof generation for funded epoch allocations and on-chain claims."
    ],
    "github": "https://github.com/velkang/waffles",
    "url": "https://waffles.velkan.xyz/",
    "description": "Trading and rewards built around custom pricing, reliable event processing, and verifiable claims.",
    "focus": "Financial mechanics & event processing",
    "status": "Testnet"
  },
  {
    "name": "Fenno",
    "kind": "Managed Liquidity Application",
    "stack": [
      "TypeScript",
      "Cloudflare Workers",
      "D1"
    ],
    "bullets": [
      "Developed distinct API, signing, automation, and indexing services for managed liquidity workflows.",
      "Implemented transaction policy checks, nonce reservation, signing, submission, and reconciliation."
    ],
    "github": "https://github.com/velkang/fenno",
    "url": "https://fenno.velkan.xyz/",
    "description": "A managed liquidity application with separate services for APIs, signing, automation, and indexing.",
    "focus": "Service architecture & transaction orchestration"
  },
  {
    "name": "Ego",
    "kind": "Consumer Payments Application",
    "stack": [
      "TypeScript",
      "Cloudflare Workers",
      "D1",
      "Solidity"
    ],
    "bullets": [
      "Built campaign and claim workflows with eligibility checks, capacity reservations, wallet provisioning, and Solidity escrow.",
      "Implemented payout reconciliation with idempotent claim processing and receipt verification for uncertain payment outcomes."
    ],
    "github": "https://github.com/velkang/ego",
    "description": "Consumer payment campaigns with eligibility, reserved claims, wallet provisioning, and payout reconciliation.",
    "focus": "Consumer payments & data consistency",
    "url": "https://ego.velkan.xyz"
  },
  {
    "name": "Renly",
    "kind": "Developer CLI",
    "stack": [
      "TypeScript",
      "Node.js",
      "Docker"
    ],
    "bullets": [
      "Built a CLI that scaffolds Next.js and NestJS projects, generates their Dockerfiles, and deploys them through Git remotes."
    ],
    "github": "https://github.com/velkang/renly",
    "url": "https://renly.velkan.xyz",
    "description": "A command-line tool that takes a project from scaffold to deployment on Locus.",
    "focus": "Developer tooling"
  }
];

export const skillCategories = [
  {
    "title": "Languages",
    "items": [
      "TypeScript",
      "JavaScript",
      "SQL",
      "Solidity"
    ]
  },
  {
    "title": "Frontend",
    "items": [
      "React",
      "Next.js",
      "Vite",
      "Tailwind CSS",
      "Redux Toolkit",
      "MobX",
      "TanStack Query"
    ]
  },
  {
    "title": "Backend & data",
    "items": [
      "Node.js",
      "NestJS",
      "Express.js",
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "Supabase"
    ]
  },
  {
    "title": "Tools & integrations",
    "items": [
      "Git & GitHub",
      "Prisma",
      "Cloudflare Workers & D1",
      "Paystack",
      "Webhooks",
      "WebSockets",
      "Smart contracts",
      "Model Context Protocol (MCP)"
    ]
  }
];
