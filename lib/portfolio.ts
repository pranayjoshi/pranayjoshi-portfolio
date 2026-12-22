// Everything the page says, in one place.

export const me = {
  name: "Pranay Joshi",
  focus: ["Physical AI", "AI Safety", "BCI", "Backend"],
  line: "I build the software behind machines that sense and move, and the checks that keep them safe.",
  email: "pranayjoshi4466@gmail.com",
  uni: "pjoshi6@crimson.ua.edu",
  github: "https://github.com/pranayjoshi/",
  linkedin: "https://linkedin.com/in/pranay-joshi-/",
  x: "https://x.com/pranayjoshi_4",
  xHandle: "@pranayjoshi_4",
  resume: "/resume.pdf",
}

export type Project = {
  id: string
  title: string
  domain: string
  role: string
  line: string
  desc: string
  img: string
  tags: string[]
  url?: string
  gh?: string
  /** link to a demo video post */
  video?: string
  /** local demo clip that plays in place; img is its poster */
  clip?: string
  /** the site allows embedding, so the demo viewer can run it in place */
  live?: boolean
  kind?: "video" | "phone"
  /** object-position for the screenshot crop */
  pos?: string
}

export const projects: Project[] = [
  {
    id: "halo", title: "Halo Competition", domain: "AI Safety · Post-training", role: "$20K · 2nd of 1,011 · 1st Meta track",
    line: "Trained a 30B model to ignore prompt injection.",
    desc: "One DPO LoRA adapter for Meta's Muse Glimmer 30B, trained solo on 1,953 self-built pairs. AgentDojo hijacks fell 6x (71 to 11 of 949), BFCL tool calling rose from 71.6% to 89.7%, and general ability held. Halo Competition, 1,011 teams from 63 countries.",
    img: "halo.jpg", url: "https://huggingface.co/spaces/pranayjoshi/halo-glimmer-writeup", gh: "https://github.com/pranayjoshi/halo",
    tags: ["DPO", "LoRA", "AgentDojo", "BFCL", "vLLM", "H200"], pos: "center top",
  },
  {
    id: "armed", title: "Armed", domain: "Robotics · EMG", role: "Meta AI Hackathon · Featured",
    line: "A third robot arm that autocompletes you.",
    desc: "It watches the desk, proposes what you need next, and moves on a forearm twitch. A brace freezes it with no model in the loop.",
    img: "armed.jpg", clip: "armed-demo.mp4", video: "https://x.com/pranayjoshi_4/status/2118247247930400804",
    gh: "https://github.com/pranayjoshi/armed",
    tags: ["Robotics", "EMG", "SAM 3.1", "Muse Spark", "Python", "SO-101"], kind: "video", pos: "center",
  },
  {
    id: "ripple", title: "Ripple", domain: "AI Agents", role: "Open Agent Hackathon · Featured",
    line: "See how the public reacts before you post.",
    desc: "Simulates reactions on an audience built from Census and Pew data, then explains who reacts and why, with evidence for every reason.",
    img: "ripple.jpg", gh: "https://github.com/pranayjoshi/Ripple",
    tags: ["AI Agents", "Nemotron", "TypeScript", "SQL", "Docker"], pos: "28% center",
  },
  {
    id: "magic-city", title: "Magic City Code", domain: "Education · Civic", role: "Winner · Shipt Hacks #1",
    line: "Kids learn to code by fixing real Birmingham problems.",
    desc: "Residents report a problem, it becomes a coding mission on a 3D map of the city, and a student's Python runs in the browser through one deterministic scoring engine. I built the backend, engine, challenges and 207 tests.",
    img: "magic-city.jpg", gh: "https://github.com/pranayjoshi/Magic-City-Code",
    tags: ["Python", "Pyodide", "TypeScript", "deck.gl", "Claude"], pos: "center",
  },
  {
    id: "physlint", title: "Physlint", domain: "Robotics", role: "Builder",
    line: "Catches broken robot-learning data before it reaches training.",
    desc: "Local checks for LeRobot and MCAP recordings, with a CI report and a stable exit code.",
    img: "physlint.png", url: "https://physlint.com", gh: "https://github.com/pranayjoshi/physlint",
    tags: ["Python", "LeRobot", "MCAP", "CLI"], live: true,
  },
  {
    id: "crisprr", title: "CRISPRR.bio", domain: "Genomics", role: "Builder",
    line: "CRISPR guide design and Cas9 analysis in the browser.",
    desc: "Guide scoring, off-target search and export-ready instructions for researchers.",
    img: "crisprr.jpg", url: "https://crisprr.bio",
    tags: ["CRISPR", "Cas9", "Bioinformatics", "Next.js", "Python"], live: true,
  },
  {
    id: "mindbeats", title: "MindBeats", domain: "Neurotech", role: "Winner · UGAHacks",
    line: "Music picked by your live brain signals.",
    desc: "Real-time EEG and a custom CNN detect emotion, then build the playlist.",
    img: "mindbeats.png", gh: "https://github.com/pranayjoshi/mindbeat",
    tags: ["EEG", "CNN", "TensorFlow", "Streamlit"],
  },
  {
    id: "lifeline", title: "Lifeline", domain: "Voice AI", role: "Winner · HackUGA 11",
    line: "An AI second responder that ends busy signals.",
    desc: "Ultra-low-latency voice agent in 29+ languages with dispatch escalation.",
    img: "lifeline.jpg", gh: "https://github.com/pranayjoshi/ugahacks11",
    tags: ["Twilio", "Gemini", "ElevenLabs", "WebSockets"],
  },
  {
    id: "frl", title: "Find Research Labs", domain: "Research", role: "Founder",
    line: "Students and research labs find each other.",
    desc: "Compare a lab's questions, people and open roles, then take the next step.",
    img: "find-research-labs.png", url: "https://findresearchlabs.com",
    tags: ["Matching", "Discovery", "Labs"],
  },
  {
    id: "game", title: "The Game Factory", domain: "Agents", role: "Builder",
    line: "Describe a game or sketch a level. Play it in the browser.",
    desc: "Agents build the game, then you remix it and share it.",
    img: "game-factory.jpg", gh: "https://github.com/pranayjoshi/The-Game-Factory",
    tags: ["TypeScript", "Phaser", "FastAPI", "AI"],
  },
  {
    id: "oop", title: "Out of Pocket", domain: "iOS", role: "2nd place · HackBama",
    line: "Campus life in one app, with a buying agent.",
    desc: "Find a tutor, pass on a ticket, share a ride, or let an agent negotiate a textbook trade.",
    img: "out-of-pocket.png", gh: "https://github.com/pranayjoshi/Out-Of-Pocket",
    tags: ["SwiftUI", "TypeScript", "React"], kind: "phone",
  },
]

export const stats: [string, string][] = [
  ["150+", "Repos shipped"],
  ["2019", "Building since"],
  ["7", "Roles · WorldEngine to GSoC"],
  ["7×", "Hackathon wins"],
]

export type Role = {
  logo: string
  company: string
  title: string
  subtitle?: string
  location: string
  period: string
  current?: boolean
  upcoming?: boolean
  // [verb, headline, metric?, one-line detail?]
  impacts: [string, string, string?, string?][]
  stack: string[]
}

export const experience: Role[] = [
  {
    logo: "worldengine.png", company: "WorldEngine AI", title: "Forward Deployed Engineer", subtitle: "Physical AGI · Robotics Data",
    location: "Santa Clara, CA", period: "Starting Jun 2027", upcoming: true,
    impacts: [
      ["Focus", "Robotics Data Pipelines", undefined, "Building and operating the pipelines that deliver robot data to customers."],
      ["Focus", "Data Quality Validation", undefined, "Catching bad robot data before it reaches training."],
      ["Focus", "Customer Deployments", undefined, "Working directly with customers on their robotics data."],
    ],
    stack: ["Python", "Robotics Data", "Data Pipelines", "Validation"],
  },
  {
    logo: "shipt.svg", company: "Shipt", title: "AI Software Engineer Intern", subtitle: "Marketplace · Search · Payments",
    location: "Birmingham, AL", period: "Jun 2026 — Aug 2026",
    impacts: [
      ["Launched", "Ask Shipt", "97%", "AI shopping assistant. Cart building went from ~20 min to 30 s."],
      ["Architected", "AI Safety & Evals", undefined, "Search red-team guardrails and automated evals catch hallucinations and bias before release."],
      ["Built", "Coding-Agent Harness", "70%", "Adopted by 70% of engineering teams, with 2\u2060–\u20603× token efficiency."],
    ],
    stack: ["Go", "LLMs", "Agents", "Evals", "Elasticsearch"],
  },
  {
    logo: "shipt.svg", company: "Shipt", title: "Software Engineer Intern", subtitle: "Payments",
    location: "Birmingham, AL", period: "Jun 2025 — Aug 2025",
    impacts: [
      ["Shipped", "GenAI Code Chatbot", "12×", "Go + Ollama across 3,000+ services. VP/CTO recognition and a return offer."],
      ["Integrated", "Stripe Refunds", "100K+", "Refund requests a year, streamed to the Kafka data lake."],
      ["Fixed", "Bulk Reorder", undefined, "GraphQL mutations and coupon redemption with checkout rollback."],
    ],
    stack: ["Go", "Ollama", "GraphQL", "Kafka", "Stripe"],
  },
  {
    logo: "caps.png", company: "Center for Advanced Public Safety", title: "Software Engineer",
    location: "Tuscaloosa, AL", period: "Aug 2024 — May 2025",
    impacts: [
      ["Automated", "Geospatial Data Entry", "$100K+", "Saved a year by replacing manual labeling."],
      ["Built", "eCrash Analytics", "67", "Every Alabama county and 170+ divisions, in Go and Next.js."],
      ["Deployed", "On AWS", undefined, "Docker, EC2, RDS and IAM, with GraphQL feature extraction."],
    ],
    stack: ["Go", "Next.js", "SQL", "GraphQL", "AWS"],
  },
  {
    logo: "alabama.png", company: "Human Tech & Interaction Lab", title: "Research Assistant",
    location: "Tuscaloosa, AL", period: "Jan 2024 — Dec 2025",
    impacts: [
      ["Led", "EEG Desktop Team", undefined, "Live EEG/EMG movement and emotion detection in Electron."],
      ["Built", "NeuroScope & NeuroBlock", "BCI", "Brain-computer interfaces that steer robots and DJI drones."],
      ["Co-authored", "PhysioBots", "CHI ’25", "Physiological computing and robotics for K-12, at ACM CHI 2025."],
    ],
    stack: ["TensorFlow.js", "React Flow", "Electron", "BCI"],
  },
  {
    logo: "gsoc.svg", company: "Google Summer of Code", title: "Software Developer", subtitle: "Postman · Open Source",
    location: "Remote", period: "May 2024 — Aug 2024",
    impacts: [
      ["Built", "Source Generator CLI", "OSS", "Standards-compliant code from JSON Schema for Corvus.JsonSchema."],
      ["Handled", "Nested References", undefined, "Generated models follow nested schema references."],
    ],
    stack: ["C#", ".NET", "CLI", "JSON Schema"],
  },
  {
    logo: "dubverse.jpg", company: "Dubverse", title: "AI Developer",
    location: "Delhi, India", period: "Oct 2021 — Oct 2022",
    impacts: [["Led", "CV Product Team", "6"], ["Shipped", "Lens Masking", "$100/wk"]],
    stack: ["Python", "TensorFlow", "GCP", "OpenCV"],
  },
]

export const achievements: [string, string][] = [
  ["Google Summer of Code", "Postman · Open Source"],
  ["Google Code-in Winner", "Open Source · Global"],
  ["ACM ICPC Finalist", "Competitive Programming"],
  ["4× President's List", "University Honors & Emerging Scholar"],
  ["7× Hackathon Winner", "Halo 2nd of 1,011 · Shipt Hacks #1 · more"],
]

export const skills: string[][] = [
  ["Golang", "Python", "TypeScript", "SQL", "C/C++", "React", "Next.js", "Node.js", "FastAPI", "GraphQL", "gRPC"],
  ["AI Agents", "LangGraph", "LangChain", "RAG", "Harness Engineering", "LLM Evaluation", "MCP", "Vector DBs"],
  ["AWS", "Docker", "Kubernetes", "Terraform", "Kafka", "Redis", "PostgreSQL", "MongoDB", "Git", "Linux", "GCP"],
]

export const research = {
  title: "PhysioBots: Engaging K-12 Students with Physiological Computing and Robotics",
  authors: "Myles Lewis, Pranay Joshi, Wesley Cade Junkins, Vincent Ingram, Chris S. Crawford",
  venue: "CHI EA ’25 · ACM · 2025",
  url: "https://dl.acm.org/doi/10.1145/3706599.3720106",
  keywords: ["Physiological Computing", "Robotics", "EEG", "EMG", "HCI", "K-12"],
}

export const pad = (n: number) => String(n).padStart(2, "0")
export const host = (p: Project) => (p.url || p.gh || "").replace("https://", "").replace(/\/$/, "")
