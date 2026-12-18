import {Download,ArrowUpRight,ExternalLink} from 'lucide-react'
import {Link} from 'react-router-dom'
import {site,projects as portfolioProjects,experience as professionalExperience,education as educationItems} from '../data/site'
import {PageHero} from '../components/Section'

const additionalProjects = [
  {name:'Academic Portfolio Website — Dr. Gabriel Akwashiki Andzutsi',role:'Independent web development project',status:'Website project',stack:['React 19','TypeScript','Vite','SSR / prerendering','SEO metadata','JSON-LD','Accessibility'],description:'Built a responsive academic portfolio presenting biography, research interests, teaching areas, publications, book information and contact pathways.',proof:['Implemented prerendered HTML, publication records, structured metadata, sitemap generation and SEO/social sharing metadata.','Added accessible navigation, responsive layouts, reduced-motion support and content checks designed to prevent unsupported biographical claims.'],url:'https://gabrielandzutsi.vercel.app',github:'https://github.com/evanandzutsi-eng/GabrielAndzutsi'},
  {name:'Nigeria Tax AI — LLM Application Experiment',role:'Applied AI / Hugging Face project',status:'AI prototype',stack:['LLM integration','Python','Hugging Face Hub / Spaces'],description:'Explored an LLM-based assistant for Nigerian tax information, applying language-model integration to a locally relevant information use case.',proof:['Designed as an applied AI experiment; not presented as official tax advice or a government service.'],url:'https://huggingface.co/evanbuddy',github:''},
  {name:'Lion AI Engine — NGX Analysis Experiment',role:'Applied AI / financial-data project',status:'Early-stage experiment',stack:['Python','Hugging Face','LLM / AI integration','NGX domain context'],description:'Explored a standalone AI engine concept for Nigerian Exchange stock research and analysis, with data availability and historical-data constraints treated as explicit development considerations.',proof:['Early-stage project direction; not represented as a trained predictive model or a validated investment system.'],url:'https://huggingface.co/evanbuddy',github:''}
]

const skillGroups = [
  ['AI & LLM Engineering','Applied AI Engineering, LLM Applications, Generative AI, NLP, Conversational AI, Retrieval-Augmented Generation (RAG), Prompt Engineering, Model/API Integration, AI Assistant Design'],
  ['AI Evaluation & MLOps','ML Evaluation, AI Response Evaluation, Evaluation Dataset Design, Structured Test Cases, Quality Assessment, Experiment Documentation, Reproducibility Practices, Model-Versioning Concepts, DVC, Langfuse'],
  ['LLM Providers & AI Tooling','Hugging Face Hub and Spaces, Sentence Transformers, OpenAI API, Anthropic API, Google Gemini, Groq, OpenRouter, FAISS, Whisper, Exa Search, Pollinations AI'],
  ['Programming & Backend','Python, FastAPI, JavaScript, TypeScript, Node.js, Express.js, REST API Design, Async APIs, Backend Architecture'],
  ['Data & Databases','PostgreSQL, pgvector, MongoDB, Supabase, Neon, Redis, SQLAlchemy, AsyncPG, Embedding Retrieval, Data Validation'],
  ['Frontend','React, React Native, Expo, Vite, Responsive Web Development, HTML, CSS, Tailwind CSS, Progressive Web Apps'],
  ['Security & Engineering Practice','JWT, OAuth, Argon2id, OWASP Principles, Input Validation, Rate Limiting, Webhook Verification, Row-Level Security, Integration Testing, Postman, Git, GitHub, GitHub Actions'],
  ['Deployment & Automation','Docker, Docker Compose, Hugging Face Spaces, Railway, Render, Vercel, Netlify, Cloudflare, Zapier, Make.com, Celery, Upstash QStash']
]

function projectUrl(p:any){
  return p.links?.github || p.github || p.links?.live || p.url || ''
}
function projectStack(p:any){
  return Array.isArray(p.stack) ? p.stack.join(', ') : (p.stack || '')
}
function projectBullets(p:any){
  if(Array.isArray(p.proof) && p.proof.length) return p.proof.slice(0,4)
  if(Array.isArray(p.bullets) && p.bullets.length) return p.bullets.slice(0,4)
  return []
}

export function Resume(){return <>
  <PageHero eyebrow="OFFICIAL RESUME" title="George Owulama Andzutsi" description="AI/ML Engineer | LLM Engineering | ML Evaluation & MLOps | Full-Stack Software Engineering · Remote & Global Collaboration"/>
  <section className="section"><div className="container resume-page">
    <div className="resume-actions">
      <div><p className="eyebrow">COMPREHENSIVE PROFESSIONAL RESUME · DECEMBER 2026</p><p className="small muted">Print this ATS-friendly version or choose Save as PDF in your browser's print destination.</p></div>
      <button type="button" className="button" onClick={()=>window.print()}><Download size={17}/> Print / Save as PDF</button>
    </div>
    <article className="resume-print-area">
      <header className="resume-document-header">
        <h1>{site.name}</h1>
        <p className="resume-document-title">AI/ML Engineer | LLM Engineering | ML Evaluation & MLOps | Full-Stack Software Engineering</p>
        <p>{site.location} · {site.phone} · <a href={'mailto:'+site.email}>{site.email}</a></p>
        <p>GitHub: <a href={site.github}>github.com/evanandzutsi-eng</a> · LinkedIn: <a href={site.linkedin}>linkedin.com/in/george-andzutsi-833948268</a></p>
        <p>Portfolio: <a href={site.portfolio}>george-andzutsi.vercel.app</a> · Hugging Face: <a href={site.huggingface}>huggingface.co/evanbuddy</a></p>
      </header>

      <section className="resume-document-section"><h2>Professional Summary</h2><p>{site.professionalSummary}</p></section>

      <section className="resume-document-section"><h2>Professional Experience & Leadership</h2>
        {professionalExperience.map((item:any)=><div className="resume-document-role" key={item.role}>
          <div className="resume-role-heading"><h3>{item.role}</h3><span>{item.period}</span></div>
          {(item.bullets||[]).map((b:string)=><p className="resume-bullet" key={b}>{b}</p>)}
        </div>)}
      </section>

      <section className="resume-document-section"><h2>Selected Projects & Applied Engineering Work</h2>
        {[...portfolioProjects,...additionalProjects].map((project:any)=><div className="resume-document-project" key={project.slug||project.name||project.title}>
          <div className="resume-project-heading"><h3>{project.title||project.name}</h3>{projectUrl(project)&&<a href={projectUrl(project)} target="_blank" rel="noreferrer">Project link <ExternalLink size={11}/></a>}</div>
          {project.role&&<p className="resume-project-role">{project.role}</p>}
          {project.status&&<p className="resume-project-role">Status: {project.status}</p>}
          {project.description&&<p>{project.description}</p>}
          {project.stack&&<p className="resume-stack"><b>Stack:</b> {projectStack(project)}</p>}
          {projectBullets(project).map((b:string)=><p className="resume-bullet" key={b}>{b}</p>)}
          {project.roadmapNote&&<p className="resume-project-role">{project.roadmapNote}</p>}
        </div>)}
      </section>

      <section className="resume-document-section"><h2>Technical Skills</h2>
        {skillGroups.map(([label,items])=><p className="resume-skill-row" key={label}><b>{label}:</b> {items}</p>)}
      </section>

      <section className="resume-document-section"><h2>Education & Certifications</h2>
        {educationItems.map((item:any)=><div className="resume-education-item" key={item.title}><b>{item.title}</b><span>{item.institution} · {item.period}</span></div>)}
        <div className="resume-education-item"><b>Scientific Computing with Python</b><span>freeCodeCamp · <a href="https://freecodecamp.org/certification/fcc-74269a2b-0e4c-4508-b7e3-299ebc76e4cf-python-v9">Verify certificate</a></span></div>
        <div className="resume-education-item"><b>Digital Safety and Security Awareness</b><span>Cisco Networking Academy · Completed 14 November 2026 · <a href="https://drive.google.com/file/d/14T3VBMGIm_qGcKbVH1gFSZOV6mnArkmv/view?usp=drivesdk" target="_blank" rel="noreferrer">View certificate</a></span></div>
        <div className="resume-education-item"><b>Mastercard Foundation PREP2SOAR</b><span>2026</span></div>
      </section>
    </article>
    <div className="resume-bottom-actions"><button type="button" className="button" onClick={()=>window.print()}><Download size={17}/> Print / Save as PDF</button><Link to="/contact" className="text-link">Discuss an opportunity <ArrowUpRight size={15}/></Link></div>
  </div></section>
</>}
