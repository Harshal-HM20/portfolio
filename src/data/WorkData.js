// work data + case studies
//
// Each project has a short card (name, summary, tags) and an optional case study
// shown at /work/<slug>. Only fill in what is true: empty sections are hidden.
//   role, problem      one or two sentences
//   built, challenges  lists of short action statements
//   facts              verifiable scope numbers   [{ label, value }]
//   results            measured outcomes          [{ label, value }]  (e.g. users, time saved)
//   diagram            "crm" shows the architecture diagram
//   snippet            real source code from a PUBLIC repo
//   private            why there is no public link
import sticky from "../assets/Images/projects/sticky.jpg";
import legend from "../assets/Images/projects/legend.jpg";
import vault from "../assets/Images/projects/vault.jpg";
import pulse from "../assets/Images/projects/pulse.jpg";
import crm from "../assets/Images/projects/crm.jpg";

export const Work = [
  {
    id: 1,
    slug: "axiom-sales-crm",
    name: "Axiom Sales CRM",
    kind: "In-house",
    summary: "Building features for Axiom's in-house sales CRM with React, Node.js and Express.",
    tags: ["react", "nodejs", "express"],
    img: crm,
    imgAlt: "Axiom Sales CRM sign-in page with a dashboard preview",
    role: "Full-stack developer on the in-house CRM team",
    period: "Dec 2025 – present",
    problem:
      "Sales teams need one place to track leads and pipelines, manage customers and get insight into what to do next. These are the three promises on the CRM's own sign-in page.",
    built: [
      "Build and maintain features across the React front end and the Node.js / Express.js back end.",
      "Debug, review and improve code together with senior developers.",
    ],
    challenges: [],
    facts: [],
    results: [],
    stack: ["React", "Node.js", "Express.js"],
    diagram: "crm",
    private:
      "This is a company-internal application, so the live app and source code are private. The screenshot shows its public sign-in page.",
  },
  {
    id: 2,
    slug: "axiom-pulse",
    name: "Axiom Pulse",
    kind: "In-house",
    summary: "Built an in-house time-tracking app, an alternative to Clockify, for recording and managing working hours.",
    tags: ["time-tracking", "web-app"],
    img: pulse,
    imgAlt: "Axiom Pulse sign-in page with a live clock",
    role: "Developer: built independently, with a senior developer's guidance",
    problem:
      "Record and manage employee working hours in an in-house tool, as an alternative to Clockify.",
    built: [
      "Built the functionality to record and manage employee working hours.",
      "Developed additional features that support the team's time-management workflow.",
      "Designed it for internal team use.",
    ],
    challenges: [],
    facts: [{ label: "Product principles", value: "Productivity · Utilization · Logging · Scheduling · Efficiency" }],
    results: [],
    stack: ["Web application"],
    private:
      "Internal tool for the Axiom team, so there is no public link. The screenshot shows its sign-in page, where the PULSE principles are listed.",
  },
  {
    id: 3,
    slug: "axiom-vault",
    name: "Axiom Vault",
    kind: "In-house",
    summary: "Developed secure file-access and sharing features for a PHP document-sharing app.",
    tags: ["php", "file-sharing"],
    img: vault,
    imgAlt: "Axiom Vault sign-in page: Everything the team shares, nothing anyone shouldn't see",
    role: "Developer on a PHP application, contributing to secure file access and sharing",
    problem:
      "Teams and clients need to share documents and files securely, with access controlled per person.",
    built: [
      "Contributed to the development of secure file access and sharing in the application.",
      "Worked within the product's stated rule, shown on its sign-in page: authorization is checked server-side on every request.",
    ],
    challenges: [],
    facts: [],
    results: [],
    stack: ["PHP"],
    private:
      "Internal tool, so there is no public link. The screenshot shows its sign-in page.",
  },
  {
    id: 4,
    slug: "energy-fit-survey-plugin",
    name: "Energy Fit Survey Plugin",
    kind: "Client",
    summary: "Built a custom WordPress survey plugin that implements the client's business logic.",
    tags: ["wordpress", "php"],
    placeholder: "WP",
    role: "Plugin developer, working under a senior developer's guidance",
    problem:
      "The client needed their Energy Fit survey, with its own rules, running inside WordPress.",
    built: [
      "Developed a custom WordPress plugin from the client's Energy Fit survey requirements.",
      "Implemented the survey functionality and the business logic the client specified.",
    ],
    challenges: [],
    facts: [],
    results: [],
    stack: ["WordPress", "PHP"],
    private: "Client work for PhiaLab, so there is no public link or screenshot here.",
  },
  {
    id: 5,
    slug: "mvas-landing-page",
    name: "MVAS Landing Page",
    kind: "Client",
    summary: "Developed a client landing page and tested its API integrations with the team.",
    tags: ["landing-page", "api-testing"],
    placeholder: "MVAS",
    role: "Developer of the project's landing page",
    problem: "A client project needed a landing page connected to its APIs.",
    built: [
      "Developed the project's landing page.",
      "Tested the integrated APIs against the landing page together with the team.",
    ],
    challenges: [],
    facts: [],
    results: [],
    stack: ["Landing page", "API integration testing"],
    private: "Client work, so there is no public link or screenshot here.",
  },
  {
    id: 6,
    slug: "legend-cookhouse",
    name: "The Legend Cookhouse",
    kind: "Personal",
    summary: "Multi-page restaurant storefront: 12 sauces, cart, checkout, recipes and order tracking.",
    tags: ["html", "bootstrap", "javascript"],
    img: legend,
    imgAlt: "The Legend Cookhouse home page with a hot sauce hero banner",
    role: "Personal project: built end to end",
    problem:
      "Show a Guyanese American fusion restaurant and its hot sauces online, with a complete shopping journey from browsing to order tracking.",
    built: [
      "20 HTML pages: shop, product details, cart, checkout, order tracking, recipes, news, events, login and sign-up.",
      "12 sauces across 5 heat levels, with search, category and heat filters, sorting and quick view.",
      "Cart and wishlist saved in localStorage, with hero and spotlight carousels that respect reduced-motion settings.",
    ],
    challenges: [
      "Keeping the cart working when the browser blocks storage (for example in private mode). Reads and writes fall back to an in-memory copy.",
    ],
    facts: [
      { label: "Pages", value: "20" },
      { label: "Sauces", value: "12" },
      { label: "Heat levels", value: "5" },
      { label: "Build step", value: "None" },
    ],
    results: [],
    stack: ["HTML", "CSS", "Bootstrap 5", "JavaScript"],
    demo: "https://harshal-hm20.github.io/Legend-Cookhouse-site/",
    github: "https://github.com/Harshal-HM20/Legend-Cookhouse-site",
    snippet: {
      title: "Storage that survives a blocked localStorage",
      file: "assets/js/main.js",
      code: "/* localStorage can throw (private mode / blocked): fall back to memory. */\nvar mem = {};\nfunction load(key, fallback) {\n  try { var raw = localStorage.getItem(key); if (raw) return JSON.parse(raw); } catch (e) { if (mem[key]) return mem[key]; }\n  return mem[key] || fallback;\n}\nfunction save(key, val) { mem[key] = val; try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* ignore */ } }",
    },
  },
  {
    id: 7,
    slug: "sticky-notes",
    name: "Sticky Notes",
    kind: "Personal",
    summary: "Task board with priorities, tags, due dates, search and JSON backup. No dependencies.",
    tags: ["html", "css", "javascript"],
    img: sticky,
    imgAlt: "Sticky Notes board with six coloured notes",
    role: "Personal project: built end to end",
    problem:
      "A lightweight task board that needs no account or server: notes stay in the browser and can be backed up.",
    built: [
      "Notes with priority, status, category, tags, colour, due date and pinning, plus an archive.",
      "Seven views (All, To Do, In Progress, Completed, Pinned, High Priority, Overdue), five sort orders, live search and overdue detection.",
      "Light and dark theme, and JSON export and import for backups.",
    ],
    challenges: [
      "Protecting saved data: loading validates and normalises every note, falls back safely when storage is blocked or corrupted, and warns when storage is full.",
    ],
    facts: [
      { label: "JavaScript", value: "1,269 lines" },
      { label: "Dependencies", value: "0" },
      { label: "Views", value: "7 + archive" },
      { label: "Sort orders", value: "5" },
    ],
    results: [],
    stack: ["HTML", "CSS", "JavaScript"],
    demo: "https://harshal-hm20.github.io/Sticky-Notes/",
    github: "https://github.com/Harshal-HM20/Sticky-Notes",
    snippet: {
      title: "Loading notes defensively",
      file: "script.js",
      code: "function loadNotes() {\n  let raw;\n  try {\n    raw = localStorage.getItem(STORAGE_KEY);\n  } catch (err) {\n    console.error(\"Unable to access localStorage\", err);\n    return [];\n  }\n  if (!raw) return [];\n  try {\n    const parsed = JSON.parse(raw);\n    if (!Array.isArray(parsed)) return [];\n    return parsed.filter(isValidNoteShape).map(normalizeNote);\n  } catch (err) {\n    console.error(\"Corrupted sticky notes data, resetting.\", err);\n    return [];\n  }\n}",
    },
  },
];

export const findProject = (slug) => Work.find((w) => w.slug === slug);
