import {Download,ArrowUpRight,ExternalLink} from 'lucide-react'
import {Link} from 'react-router-dom'
import {site} from '../data/site'
import {PageHero} from '../components/Section'

const experienceItems = [
  {period:'2026 — Present',role:'ML / Evaluation & MLOps Engineer (ML/EvalOps)',organization:'Nasarawa State Information and Digital Economy Agency (NASITDEA) | Nigeria Jubilee Fellows Programme (NJFP)',bullets:[
    'Progressed from Stack Assistant, supporting permanent full-stack developers, into the ML/EvalOps engineering role.',
    'Contribute to AI and machine-learning evaluation workflows, assessing system responses for quality, consistency, reliability and alignment with task requirements.',
    'Work with evaluation datasets, structured test cases and repeatable assessment processes; document findings and evaluation procedures.',
    'Support experiment documentation, reproducibility and model-versioning practices so results can be compared across iterations.',
    'Collaborate with software developers and technical stakeholders to test, integrate and improve AI-powered systems.',
    'Apply software engineering practices including version control, testing and clear technical documentation to evaluation and ML workflows.'
  ]},
  {period:'Current',role:'Team Lead, AI/ML Department',organization:'DalaCare AI | Dala Innovations',bullets:[
    'Lead and coordinate the AI/ML department across chatbot engineering, symptom and triage intelligence, and evaluation/MLOps workstreams.',
    'Provide technical direction for LLM integration, retrieval-grounded responses, AI system architecture and response-quality evaluation.',
    'Coordinate sprint priorities, task allocation, technical reviews and cross-functional integration across AI/ML workstreams.',
    'Guide the design of a healthcare decision-support workflow combining clinician-defined urgency rules, a doctor-facing assistant with source-grounded explanations and response checks.',
    'Keep system behavior aligned with documented clinical constraints, escalation expectations and the principle that the assistant does not replace professional diagnosis.'
  ]},
  {period:'2024 — Present',role:'Independent Full-Stack Software Engineer | Applied AI & Automation',organization:'Independent Projects',bullets:[
    'Build web applications and AI-enabled software using Python, FastAPI, JavaScript, TypeScript, React and Node.js.',
    'Integrate LLM APIs and services including OpenAI, Anthropic, Google Gemini, Groq and OpenRouter into assistants and application workflows.',
    'Design backend services and REST APIs; implement authentication, authorization, input validation, rate limiting and database-backed features.',
    'Work with PostgreSQL, MongoDB, Supabase and related data tools; deploy and maintain applications with Docker, Railway, Render, Vercel and Netlify.',
    'Use structured testing, debugging, Git-based collaboration and technical documentation to improve application reliability.'
  ]}
]

const projects = [
  {name:'StockDaddy Terminal — NGX Paper-Trading & Investor Learning Platform',role:'Independent product engineering project',stack:'Python, FastAPI, SQLAlchemy, PostgreSQL/Supabase, Redis, Celery, Docker, Equibles market-data API, yfinance, Pollinations AI, Paystack',url:'https://github.com/evanandzutsi-eng/stockdaddy-backend',bullets:[
    'Developing a mobile-first Nigerian Exchange learning and paper-trading concept designed to help beginners practise with virtual funds rather than risk real capital.',
    'Built a FastAPI backend structure for market data, user accounts, virtual portfolios, trade execution, social/community features and persistent application data.',
    'Implemented server-side virtual BUY/SELL transaction logic with balance and holdings checks, weighted-average cost basis, database row locking and trade records.',
    'Added supporting services for Redis market-data caching, asynchronous Celery tasks, chart rendering, AI-assisted summaries of corporate transcripts, content moderation and peer tipping/payment routing.',
    'The repository includes development-stage simulation pricing placeholders; it is a paper-trading/learning product, not a live brokerage or investment-advice service.'
  ]},
  {name:'DalaCare AI — Healthcare Decision-Support Assistant',role:'AI/ML Department Team Lead | Dala Innovations',stack:'Python, FastAPI, LLMs, RAG, FAISS, Sentence Transformers, WHO source material, Groq, Exa Search, Whisper, Langfuse, Docker, Hugging Face Spaces',url:'https://github.com/DalaCare-AI-Architecture/DalaCare-AI-2',bullets:[
    'Lead AI/ML technical coordination across conversational support, symptom and urgency intelligence, and evaluation/MLOps.',
    'Contribute to an architecture combining clinician-defined deterministic urgency rules with a retrieval-grounded doctor assistant and response validation.',
    'Guide evaluation cases and safety constraints, including emergency escalation, missing-information handling and source-grounded explanations.',
    'Current V1 work is an engineering and test-readiness effort, not a clinically validated production system.'
  ]},
  {name:'CodeFlow — Multi-Surface AI Engineering Platform',role:'Independent product engineering project',stack:'React 19, TypeScript, Vite, Node.js, Express, MongoDB, LLM APIs, VS Code Extension, Open VSX',url:'https://codeflow-app-mu.vercel.app/',bullets:[
    'Designed a multi-surface AI coding platform connecting a shared credit wallet and workspace across web, IDE, browser and team-chat experiences.',
    'Built the web application and backend foundation using React, Node.js/Express and MongoDB, with multi-provider AI integration.',
    'Developed the CodeFlow VS Code extension and distributed it through Open VSX and GitHub Releases.'
  ]},
  {name:'RegisMeet — AI Meeting Intelligence Platform',role:'Independent full-stack / AI project',stack:'Python, FastAPI, React, Whisper, Gemini 2.5 Flash, OpenAI Embeddings, PostgreSQL, pgvector, Supabase RLS, Upstash QStash/Redis, Paystack, Resend',url:'https://github.com/evanandzutsi-eng/regismeet',bullets:[
    'Designed an AI workflow for audio ingestion, transcription, structured meeting summaries and semantic retrieval across meeting records.',
    'Integrated Whisper transcription, Gemini structured summarisation and embedding-based search using PostgreSQL/pgvector.',
    'Implemented an asynchronous serverless processing design with FastAPI, Upstash QStash, Redis and Supabase Realtime.',
    'Designed tenant-aware data access with Row-Level Security, server-side provider credentials, rate limiting, webhook verification and temporary audio-file cleanup.'
  ]},
  {name:'2WaY — Private Invite-Only Social Lounge',role:'Independent full-stack project',stack:'Node.js 22, Express 5, Socket.IO, PostgreSQL 16, Docker Compose, Caddy, HTML, CSS, JavaScript, PWA',url:'https://github.com/evanandzutsi-eng/2way',bullets:[
    'Built a private, invite-only community application with real-time chat rooms, one-to-one messaging, member presence, reactions and activity feeds.',
    'Implemented invitation-based membership, role-aware administration, ranks and XP, restricted rooms and privacy controls.',
    'Applied Argon2id password hashing and secure HttpOnly session cookies with token hashing, session expiry and account lockout controls.',
    'Packaged the application with Docker Compose and Caddy, including HTTPS, WebSocket support and encrypted backup workflows.'
  ]},
  {name:'GeorgePay — Cross-Border Payments for African SMEs',role:'Independent fintech application prototype',stack:'React, Vite, TypeScript, Express, TypeScript, Zod, shared TypeScript packages',url:'https://github.com/evanandzutsi-eng/georgepay',bullets:[
    'Developed a cross-border payments application concept for African small and medium-sized businesses.',
    'Structured the codebase as a web application, typed API service and shared package for reusable types and Zod validation schemas.',
    'Focused on modular application architecture and a consistent typed contract between frontend and backend.'
  ]},
  {name:'Getby — Security-Hardened Trading Platform Prototype',role:'Independent application prototype',stack:'JavaScript, Tailwind CSS, Netlify Functions, JWT, bcrypt, serverless APIs',url:'https://github.com/evanandzutsi-eng/getby',bullets:[
    'Built a trading-platform-style application prototype with account flows, dashboard, transaction history, profile and referral interfaces.',
    'Implemented serverless API endpoints, JWT-based authentication, password hashing, input validation, rate limiting and security headers.',
    'The repository documents a demo-oriented data store and payment integration placeholders; it is not presented as a live exchange or financial service.'
  ]},
  {name:'Portfolio AI Assistant — Retrieval-Grounded Profile Assistant',role:'Personal engineering project',stack:'React, TypeScript, FastAPI, Python, JSON knowledge library, Groq API',url:'https://george-andzutsi.vercel.app/ai-assistant',bullets:[
    'Built an assistant that retrieves relevant information from a curated knowledge library about professional experience, skills and projects.',
    'Implemented deterministic frontend retrieval and an optional FastAPI backend for grounded responses, keeping provider credentials server-side.',
    'Designed the assistant to avoid unsupported answers when relevant information is not present.'
  ]},
  {name:'Academic Portfolio Website — Dr. Gabriel Akwashiki Andzutsi',role:'Independent web development project',stack:'React 19, TypeScript, Vite, SSR/prerendering, SEO metadata, JSON-LD, accessibility-focused CSS',url:'https://gabrielandzutsi.vercel.app',bullets:[
    'Built a responsive academic portfolio presenting biography, research interests, teaching areas, publications, book information and contact pathways.',
    'Implemented prerendered HTML, publication records, structured metadata, sitemap generation and SEO/social sharing metadata.',
    'Added accessible navigation, responsive layouts, reduced-motion support and content checks designed to prevent unsupported biographical claims.'
  ]},
  {name:'Foundation Website — Nonprofit Web Presence',role:'Independent web development project',stack:'React 18, Vite 6, CSS, Lucide React, Netlify',url:'https://github.com/evanandzutsi-eng/foundation-website',bullets:[
    'Built a responsive nonprofit foundation website with navigation, hero, impact, about, programmes and contact sections.',
    'Implemented a reusable React component structure and responsive styling with a Vite build and Netlify deployment configuration.'
  ]},
  {name:'Nigeria Tax AI & Lion AI Engine',role:'Applied AI / Hugging Face experiments',stack:'LLM integration, Hugging Face Hub and Spaces, Python',url:'https://huggingface.co/evanbuddy',bullets:[
    'Explored LLM-based assistance for Nigerian tax information through the Nigeria Tax AI project.',
    'Developed the Lion AI Engine concept as an NGX-focused stock-analysis experiment, with the project scope and data availability treated as development constraints.'
  ]}
]

const skillGroups = [
  ['AI & LLM Engineering','Applied AI Engineering, LLM Applications, Generative AI, NLP, Conversational AI, Retrieval-Augmented Generation (RAG), Prompt Engineering, Model/API Integration, AI Assistant Design'],
  ['AI Evaluation & MLOps','ML Evaluation, AI Response Evaluation, Evaluation Dataset Design, Structured Test Cases, Quality Assessment, Experiment Documentation, Reproducibility Practices, Model-Versioning Concepts, DVC, Langfuse'],
  ['LLM Providers & AI Tooling','Hugging Face Hub and Spaces, Sentence Transformers, OpenAI API, Anthropic API, Google Gemini, Groq, OpenRouter, FAISS, Whisper, Exa Search, Pollinations AI'],
  ['Programming & Backend','Python, FastAPI, JavaScript, TypeScript, Node.js, Express.js, REST API Design, Async APIs, Backend Architecture'],
  ['Data & Databases','PostgreSQL, pgvector, MongoDB, Supabase, Neon, Redis, SQLAlchemy, AsyncPG, Embedding Retrieval, Data Validation'],
  ['Frontend','React, Vite, Responsive Web Development, HTML, CSS, Tailwind CSS, Progressive Web Apps'],
  ['Security & Engineering Practice','JWT, OAuth, Argon2id, OWASP Principles, Input Validation, Rate Limiting, Webhook Verification, Row-Level Security, Integration Testing, Postman, Git, GitHub, GitHub Actions'],
  ['Deployment & Automation','Docker, Docker Compose, Hugging Face Spaces, Railway, Render, Vercel, Netlify, Cloudflare, Zapier, Make.com, Celery, Upstash QStash']
]

export function Resume(){return <>
  <PageHero eyebrow="OFFICIAL RESUME" title="George Owulama Andzutsi" description="AI/ML Engineer | LLM Engineering | ML Evaluation & MLOps | Software Engineering · Remote & Global Collaboration"/>
  <section className="section"><div className="container resume-page">
    <div className="resume-actions">
      <div><p className="eyebrow">COMPREHENSIVE PROFESSIONAL RESUME · DECEMBER 2026</p><p className="small muted">Print this ATS-friendly version or choose Save as PDF in your browser's print destination.</p></div>
      <button type="button" className="button" onClick={()=>window.print()}><Download size={17}/> Print / Save as PDF</button>
    </div>
    <article className="resume-print-area">
      <header className="resume-document-header">
        <h1>{site.name}</h1>
        <p className="resume-document-title">AI/ML Engineer | LLM Engineering | ML Evaluation & MLOps | Full-Stack Software Engineering</p>
        <p>Nigeria · {site.phone} · <a href={'mailto:'+site.email}>{site.email}</a></p>
        <p>GitHub: <a href={site.github}>github.com/evanandzutsi-eng</a> · LinkedIn: <a href={site.linkedin}>linkedin.com/in/george-andzutsi-833948268</a></p>
        <p>Portfolio: <a href={site.portfolio}>george-andzutsi.vercel.app</a> · Hugging Face: <a href={site.huggingface}>huggingface.co/evanbuddy</a></p>
      </header>
      <section className="resume-document-section"><h2>Professional Summary</h2><p>{site.professionalSummary}</p></section>
      <section className="resume-document-section"><h2>Professional Experience</h2>
        {experienceItems.map((item)=><div className="resume-document-role" key={item.role}>
          <div className="resume-role-heading"><h3>{item.role}{item.organization?' | '+item.organization:''}</h3><span>{item.period}</span></div>
          {item.bullets.map(b=><p className="resume-bullet" key={b}>{b}</p>)}
        </div>)}
      </section>
      <section className="resume-document-section"><h2>Selected Projects & Applied Engineering Work</h2>
        {projects.map((project)=><div className="resume-document-project" key={project.name}>
          <div className="resume-project-heading"><h3>{project.name}</h3>{project.url&&<a href={project.url}>Project link <ExternalLink size={11}/></a>}</div>
          {project.role&&<p className="resume-project-role">{project.role}</p>}
          <p className="resume-stack"><b>Stack:</b> {project.stack}</p>
          {project.bullets.map(b=><p className="resume-bullet" key={b}>{b}</p>)}
        </div>)}
      </section>
      <section className="resume-document-section"><h2>Technical Skills</h2>
        {skillGroups.map(([label,items])=><p className="resume-skill-row" key={label}><b>{label}:</b> {items}</p>)}
      </section>
      <section className="resume-document-section"><h2>Education & Certifications</h2>
        <div className="resume-education-item"><b>BSc, Mass Communication, Nasarawa State University, Keffi (NSUK)</b><span>2017 — 2023</span></div>
        <div className="resume-education-item"><b>National Youth Service Corps (NYSC), Jos South, Jos, Plateau State</b><span>2023 — 2024</span></div>
        <div className="resume-education-item"><b>Scientific Computing with Python, freeCodeCamp</b><a href="https://freecodecamp.org/certification/fcc-74269a2b-0e4c-4508-b7e3-299ebc76e4cf-python-v9">Verify certificate</a></div>
        <div className="resume-education-item"><b>Digital Safety and Security Awareness, Cisco Networking Academy</b><span>November 2026 · NJFP</span></div>
        <div className="resume-education-item"><b>Mastercard Foundation PREP2SOAR</b><span>2026</span></div>
      </section>
    </article>
    <div className="resume-bottom-actions"><button type="button" className="button" onClick={()=>window.print()}><Download size={17}/> Print / Save as PDF</button><Link to="/contact" className="text-link">Discuss an opportunity <ArrowUpRight size={15}/></Link></div>
  </div></section>
</>}
