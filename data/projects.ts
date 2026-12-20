import { PROJECT_CATEGORIES, PROJECT_LINK_TYPE } from "@/constants/PROJECTS";
import { ProjectItem } from "@/types/types";

export const Projects: ProjectItem[] = [
    {
      image: "/projects/swipescholar.webp",
      title: "SwipeScholar",
      featured: true,
      desc: "Tinder-style PhD advisor matching with AI-generated cold emails — Anthropic x Maryland Hackathon",
      categories: [PROJECT_CATEGORIES.AI_ML, PROJECT_CATEGORIES.WEB, PROJECT_CATEGORIES.HACKATHON],
      bullets: [
        "Built a Tinder-style professor discovery tool where students upload their resume, set target companies, and swipe through AI-ranked advisor profiles with compatibility scores.",
        "Uniquely matched labs by funding source to student career goals, surfacing which professors' research is backed by the student's target companies.",
        "Used OpenRouter to auto-draft personalized cold emails grounded in each professor's actual research content, reducing outreach time from hours to minutes.",
      ],
      link: [
        { link: "https://devpost.com/software/swipescholar", text: PROJECT_LINK_TYPE.DEVPOST },
        { link: "https://github.com/danitrical/SwipeScholar", text: PROJECT_LINK_TYPE.GIT },
        { link: "https://swipe-scholar.vercel.app", text: PROJECT_LINK_TYPE.WEB },
      ],
    },
    {
      image: "/projects/danishasim.png",
      title: "My Portfolio Website",
      desc: "My Personal Portfolio",
      categories: [PROJECT_CATEGORIES.WEB],
      bullets: [
        "Built a personal portfolio with Next.js App Router, TypeScript, and Tailwind CSS to showcase projects, experience, skills, and certifications.",
        "Designed a modular, section‑based layout with reusable UI components and scroll‑triggered reveal animations.",
        "Set up a GitHub Actions CI/CD pipeline to build the app and deploy the static export to cPanel via FTP on each main push."
      ],
      link: [{link: "https://danishasim.com", text: PROJECT_LINK_TYPE.WEB}],
    },
    {
      image: "/projects/code_vuln.png",
      title: "Code Vulnerability Identification and Mitigation",
      featured: true,
      desc: "Identification & Mitigation of C/C++ Code Vulnerabilities leveraging Gemeni Pro",
      categories: [PROJECT_CATEGORIES.AI_ML, PROJECT_CATEGORIES.SECURITY],
      bullets: [
        "Built a RAG-based AI system combining Code Property Graphs (CPGs) and LLM reasoning to detect and mitigate security vulnerabilities in C/C++ code.",
        "Engineered a multi-agent architecture, where specialized agents analyze distinct vulnerability classes and resolve conflicting signals on shared code paths.",
        "Integrated graph ML (PyTorch, DGL) with vector search (PineconeDB) and Gemini Pro to deliver context-aware, actionable security fixes."
      ],
      link: [{link: "https://github.com/danitrical/code-vulnerability-detection-and-mitigation", text: PROJECT_LINK_TYPE.GIT}],
    },
    {
      image: "/projects/makro-web-app-1.webp",
      title: "Makro Pro - 🖥️",
      featured: true,
      desc: "A B2C E-commerce web platform 🇹🇭",
      categories: [PROJECT_CATEGORIES.WEB, PROJECT_CATEGORIES.E_COMMERCE],
      bullets: [
        "Architected event-driven backend systems using Kafka, NestJS, and GraphQL to replace legacy batch workflows and enable real-time inventory accuracy at scale.",
        "Designed demand-based ordering and delivery-slot orchestration, automating purchase order generation while reducing unnecessary stock holding.",
        "Engineered extensible product configuration schemas supporting complex variants and options without breaking existing APIs or impacting latency."
      ],
      link: [{link: "https://makro.pro", text: PROJECT_LINK_TYPE.WEB}],
    },
    {
      image: "/projects/etl.webp",
      title: "ETL Pipeline for NVD Database",
      desc: "Extract, Transform, and Load (ETL) pipeline for the National Vulnerability Database (NVD)",
      categories: [PROJECT_CATEGORIES.DATA],
      bullets: [
        "Fetch and process NVD CVE 2.0 JSON feeds, handling schema validation, deduplication, and versioned output generation.",
        "Normalise the data by extracting and structuring key fields such as CVE ID, description, severity scores, affected products, and published dates.",
        "Mapped CVE records by products and their vendors using metadata from the CPE dictionary.",
      ],
      link: [],
    },
    {
      image: "/projects/abet.png",
      title: "ABET Accreditation Document Generation System",
      desc: "AI-driven ABET accreditation automation using RAG and OpenAI.",
      categories: [PROJECT_CATEGORIES.AI_ML],
      bullets: [
        "Built a RAG-based AI system to automate ABET accreditation document generation using LLMs and vector search.",
  "Mapped student assessment data to ABET outcomes (1–7) through automated reasoning pipelines.",
  "Reduced faculty workload by replacing manual compliance drafting with scalable AI-driven workflows."

      ],
      link: [{link: "https://github.com/danitrical/accrediation_backend", text: PROJECT_LINK_TYPE.GIT }],
    },
    {
      image: "/projects/makro-app-transparent-nl.webp",
      title: "Makro Pro - 📱",
      featured: true,
      desc: "A B2C E-commerce hybrid mobile app 🇹🇭",
      categories: [PROJECT_CATEGORIES.MOBILE, PROJECT_CATEGORIES.E_COMMERCE],
      bullets: [
        "Improved React Native performance on low-end devices by debugging JS thread contention and optimizing list rendering with FlashList.",
  "Ensured low-latency mobile API responses through backend coordination and response optimization under unreliable network conditions.",
  "Maintained backward compatibility across mobile releases by enforcing API versioning and non-breaking schema evolution."

      ],
      link: [{link: "https://play.google.com/store/apps/details?id=com.makromangoapp.production&hl=en_US", text: PROJECT_LINK_TYPE.ANDROID }, {link: "https://apps.apple.com/us/app/makro-pro/id1570380497", text: PROJECT_LINK_TYPE.IOS }],
    },
    {
        image: "/projects/retailo-go.webp",
        title: "Retailo Go - 📱",
        desc: "Warehouse Agents Operations App",
        categories: [PROJECT_CATEGORIES.MOBILE],
        bullets: [],
        link: [{link: "https://play.google.com/store/apps/details?id=com.app.retailogo&hl=en_US", text: PROJECT_LINK_TYPE.ANDROID}],
      },
      {
        image: "/company/retailo-new.png",
        title: "Retailo - 📱",
        desc: "A B2B Retail E-commerce Platform",
        categories: [PROJECT_CATEGORIES.MOBILE, PROJECT_CATEGORIES.E_COMMERCE],
        bullets: [],
        link: [{link: "https://play.google.com/store/apps/details?id=com.app.retailerapp&hl=en_US", text: PROJECT_LINK_TYPE.ANDROID}, {link: "https://apps.apple.com/in/app/retailo-b2b-retailer-app/id1607963433", text: PROJECT_LINK_TYPE.IOS}],
      },
      {
        image: "/projects/yadgar.webp",
        title: "Yadgar Kebab House - 🖥️",
        desc: "Restaurant E-commerce Platform",
        categories: [PROJECT_CATEGORIES.WEB, PROJECT_CATEGORIES.E_COMMERCE],
        bullets: [],
        link: [{link: "https://www.yadgar.co.uk/", text: PROJECT_LINK_TYPE.WEB}],
      },
      {
        image: "/projects/covid.jpg",
        title: "Covid-19 Early Diagnosis & Growth Prognosis System - 🖥️",
        desc: "AI-powered system for early diagnosis and prognosis of Covid-19",
        categories: [PROJECT_CATEGORIES.WEB, PROJECT_CATEGORIES.AI_ML],
        bullets: [],
        link: [{link: "/docs/covid-19-growth-prognosis-system.pdf", text: PROJECT_LINK_TYPE.DOC}, {link: "https://github.com/danitrical/med360-fyp", text: PROJECT_LINK_TYPE.GIT}],
      },
  ];
