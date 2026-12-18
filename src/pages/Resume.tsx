import {Download,ArrowUpRight,ExternalLink} from 'lucide-react'
import {Link} from 'react-router-dom'
import {site} from '../data/site'
import {PageHero} from '../components/Section'

const experienceItems = [
  {period:'2026 — Present',role:'ML / Evaluation & MLOps Engineer (ML/EvalOps)',organization:'Nasarawa State Information and Digital Economy Agency (NASITDEA) | Nigeria Jubilee Fellows Programme (NJFP)',bullets:[
    'Promoted from Stack Assistant into the ML/EvalOps engineering role in 2026.',
    'Contribute to AI and machine-learning evaluation workflows, assessing system responses for quality, consistency, reliability and alignment with task requirements.',
    'Work with evaluation datasets, structured test cases and repeatable assessment processes; document findings and evaluation procedures.',
    'Support experiment documentation, reproducibility and model-versioning practices so results can be compared across iterations.',
    'Collaborate with software developers and technical stakeholders to test, integrate and improve AI-powered systems.',
    'Apply software engineering practices including version control, testing and clear technical documentation to evaluation and ML workflows.'
  ]},
  {period:'Current',role:'Team Lead, AI/ML Department',organization:'DalaCare AI | Dala Innovations',bullets:[
    'Lead and coordinate the AI/ML department across chatbot engineering, symptom and triage intelligence, and evaluation/MLOps workstreams.',
    'Provide technical direction for LLM integration, retrieval-grounded responses, AI system architecture and response-quality evaluation.',
    'Coordinate sprint priorities, task allocation, technical reviews and cross-functional integration across the AI/ML workstreams.',
    'Guide the design of a healthcare decision-support workflow combining clinician-defined urgency rules, a doctor-facing assistant with source-grounded explanations and response checks.',
    'Keep system behavior aligned with documented clinical constraints, escalation expectations and the principle that the assistant does not replace professional diagnosis.'
  ]},
  {period:'2024 — Present',role:'Independent Full-Stack Software Engineer | AI Integration & Automation',organization:'Independent Projects',bullets:[
    'Build web applications and AI-enabled software using Python, FastAPI, JavaScript, TypeScript, React and Node.js.',
    'Integrate LLM APIs and services including OpenAI, Anthropic, Google Gemini, Groq and OpenRouter into assistants and application workflows.',
    'Design backend services and REST APIs; implement authentication, authorization, input validation, rate limiting and database-backed features.',
    'Work with PostgreSQL, MongoDB, Supabase and related data tools; deploy and maintain applications with Docker, Railway, Render, Vercel and Netlify.',
    'Use structured testing, debugging, Git-based collaboration and technical documentation to improve application reliability.'
  ]}
]

const projects = [
  {name:'DalaCare AI — Healthcare Decision-Support Assistant',role:'AI/ML Department Team Lead | Dala Innovations',stack:'Python, FastAPI, LLMs, RAG, FAISS, Sentence Transformers, WHO source material, Groq, Exa Search, Whisper, Langfuse, Docker, Hugging Face Spaces',url:'https://github.com/DalaCare-AI-Architecture/DalaCare-AI-2',bullets:[
    'Lead AI/ML technical coordination for a healthcare assistant spanning conversational support, symptom and urgency intelligence, and evaluation/MLOps.',
    'Contribute to an architecture that combines clinician-defined deterministic urgency rules with a retrieval-grounded doctor assistant and response validation.',
    'Guide evaluation cases and safety constraints, including emergency escalation, explicit handling of missing information and source-grounded explanations.',
    'Coordinate technical integration and deployment planning; the current V1 work is an engineering and test-readiness effort, not a clinically validated production system.'
  ]},
  {name:'CodeFlow — Multi-Surface AI Engineering Platform',role:'Independent product engineering project',stack:'React, TypeScript, Vite, Node.js, Express, MongoDB, Gemini, Groq, Paystack, VS Code Extension',url:'https://codeflow-app-mu.vercel.app/',bullets:[
    'Designed a multi-surface AI coding platform connecting a shared credit wallet and workspace across the web application, IDE, browser and team chat experiences.',
    'Built the web application and backend foundation using React/Vite, Node.js/Express and MongoDB, with multi-provider AI integration.',
    'Developed the CodeFlow VS Code extension and distributed it through Open VSX and GitHub Releases.'
  ]},
  {name:'Portfolio AI Assistant — Retrieval-Grounded Profile Assistant',role:'Personal engineering project',stack:'React, TypeScript, FastAPI, Python, JSON knowledge library, Groq API',url:'https://george-andzutsi.vercel.app/ai-assistant',bullets:[
    'Built a portfolio assistant that retrieves relevant information from a curated knowledge library about professional experience, skills and projects.',
    'Implemented a deterministic frontend retrieval path and an optional FastAPI backend for grounded responses, with provider credentials kept server-side.',
    'Designed the assistant to rely on available evidence and avoid unsupported answers when relevant information is not present.'
  ]},
  {name:'RegisMeet — AI Meeting Intelligence',role:'Reference implementation',stack:'Whisper, Gemini 2.5 Flash, OpenAI Embeddings, PostgreSQL, pgvector, Supabase RLS, Upstash QStash',bullets:[
    'Developed an AI meeting workflow for transcription, meeting analysis and semantic retrieval using Whisper, Gemini and vector embeddings.',
    'Used PostgreSQL/pgvector for retrieval, Supabase Row-Level Security for tenant-aware data access and background job processing with Upstash QStash.',
    'Presented as a technical reference implementation, not an established commercial product.'
  ]},
  {name:'2WaY — Private Social Lounge',role:'Independent full-stack project',stack:'Node.js, Express, Socket.IO, PostgreSQL, Argon2id, PWA',url:'https://github.com/evanandzutsi-eng/2way',bullets:[
    'Built a private community application with real-time rooms, direct messaging, presence and installable Progressive Web App capabilities.',
    'Implemented security-focused application features including Argon2id password hashing, access controls and secure session handling.'
  ]}
]

const skillGroups = [
  ['AI & LLM Engineering','Applied AI Engineering, LLM Engineering, Generative AI Applications, NLP, Conversational AI, Retrieval-Augmented Generation (RAG), Prompt Engineering, Model/API Integration, AI Assistant Design'],
  ['AI Evaluation & MLOps','ML Evaluation, AI Response Evaluation, Evaluation Dataset Design, Structured Test Cases, Quality Assessment, Experiment Documentation, Reproducibility Practices, Model-Versioning Concepts, DVC, Langfuse'],
  ['LLM Providers & AI Tooling','Hugging Face Hub and Spaces, Sentence Transformers, OpenAI API, Anthropic API, Google Gemini, Groq, OpenRouter, FAISS, Whisper, Exa Search'],
  ['Programming & Backend','Python, FastAPI, JavaScript, TypeScript, Node.js, Express.js, REST API Design, Backend Architecture, API Integration'],
  ['Data & Databases','PostgreSQL, pgvector, MongoDB, Supabase, Neon, Redis, Upstash, Embedding Generation and Retrieval, Data Validation'],
  ['Frontend','React, Vite, TypeScript UI Development, Responsive Web Development, HTML, CSS'],
  ['Security & Engineering Practice','JWT, OAuth, Argon2id, OWASP Principles, Input Validation, Rate Limiting, Integration Testing, Postman, Git, GitHub, GitHub Actions'],
  ['Deployment & Automation','Docker, Hugging Face Spaces, Railway, Render, Vercel, Netlify, Zapier, Make.com, API/Webhook Workflows']
]

export function Resume(){return <>
  <PageHero eyebrow="OFFICIAL RESUME" title="George Owulama Andzutsi" description="AI/ML Engineer | LLM Engineering | ML Evaluation & MLOps | Software Engineering · Remote & Nasarawa-Based Opportunities"/>
  <section className="section"><div className="container resume-page">
    <div className="resume-actions">
      <div><p className="eyebrow">UPDATED PROFESSIONAL RESUME · DECEMBER 2026</p><p className="small muted">Print this ATS-friendly version or choose Save as PDF in your browser's print destination.</p></div>
      <button type="button" className="button" onClick={()=>window.print()}><Download size={17}/> Print / Save as PDF</button>
    </div>
    <article className="resume-print-area">
      <header className="resume-document-header">
        <h1>{site.name}</h1>
        <p className="resume-document-title">AI/ML Engineer | LLM Engineering | ML Evaluation & MLOps | Software Engineering</p>
        <p>Nigeria (Open to Remote) · {site.phone} · <a href={'mailto:'+site.email}>{site.email}</a></p>
        <p>GitHub: <a href={site.github}>github.com/evanandzutsi-eng</a> · LinkedIn: <a href={site.linkedin}>linkedin.com/in/george-andzutsi-833948268</a></p>
        <p>Portfolio: <a href={site.portfolio}>george-andzutsi.vercel.app</a> · Hugging Face: <a href={site.huggingface}>huggingface.co/evanbuddy</a></p>
      </header>

      <section className="resume-document-section"><h2>Professional Summary</h2><p>{site.professionalSummary}</p></section>

      <section className="resume-document-section"><h2>Professional Experience</h2>
        {experienceItems.map((item)=><div className="resume-document-role" key={item.role}>
          <div className="resume-role-heading"><h3>{item.role}{item.organization?' | '+item.organization:''}</h3>{item.period&&<span>{item.period}</span>}</div>
          {item.bullets.map(b=><p className="resume-bullet" key={b}>{b}</p>)}
        </div>)}
      </section>

      <section className="resume-document-section"><h2>Selected AI/ML & Software Projects</h2>
        {projects.map((project)=><div className="resume-document-project" key={project.name}>
          <div className="resume-project-heading"><h3>{project.name}</h3>{project.url&&<a href={project.url}>Project link <ExternalLink size={11}/></a>}</div>
          {project.role&&<p className="resume-project-role">{project.role}</p>}
          <p className="resume-stack"><b>Stack:</b> {project.stack}</p>
          {project.bullets.map(b=><p className="resume-bullet" key={b}>{b}</p>)}
        </div>)}
        <p className="resume-additional"><b>Additional projects:</b> GeorgePay, a pre-production cross-border payments platform demonstrating a TypeScript monorepo, React/Vite, Express and shared validation; Getby, a security-focused trading platform prototype demonstrating serverless functions, authentication, rate limiting and OWASP-oriented practices. Neither is presented as a live financial service.</p>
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
