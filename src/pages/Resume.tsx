import {Download,ArrowUpRight,ExternalLink} from 'lucide-react'
import {Link} from 'react-router-dom'
import {site,projects as portfolioProjects,experience as professionalExperience,education as educationItems} from '../data/site'
import {PageHero} from '../components/Section'

const additionalProjects = [
  {name:'Portfolio AI Assistant',role:'Independent applied AI project',status:'Portfolio feature',stack:['React','TypeScript','FastAPI','Python','JSON knowledge library','Groq'],description:'Built a profile-grounded assistant that helps visitors explore professional experience, skills and projects using a maintained knowledge library rather than relying on open-ended model memory.',proof:['Structured profile knowledge into a controlled JSON source.','Designed retrieval-style response handling with optional backend model integration and server-side credential handling.'],url:'https://george-andzutsi.vercel.app/ai-assistant',github:'https://github.com/evanandzutsi-eng/george-portfolio'},
  {name:'Academic Portfolio Website — Dr. Gabriel Akwashiki Andzutsi',role:'Independent web development project',status:'Website project',stack:['React 19','TypeScript','Vite','SSR / prerendering','SEO metadata','JSON-LD','Accessibility'],description:'Built a responsive academic portfolio presenting biography, research interests, teaching areas, publications, book information and contact pathways.',proof:['Implemented prerendered HTML, publication records, structured metadata, sitemap generation and SEO/social sharing metadata.','Added accessible navigation, responsive layouts and reduced-motion support.'],url:'https://gabrielandzutsi.vercel.app',github:'https://github.com/evanandzutsi-eng/GabrielAndzutsi'},
  {name:'Nigeria Tax AI',role:'Applied AI / Hugging Face experiment',status:'LLM prototype',stack:['LLM integration','Python','Hugging Face'],description:'Explored an LLM-based assistant for Nigerian tax information, applying language-model integration to a locally relevant information use case.',proof:['An applied information experiment, not official tax guidance or a government service.'],url:'https://huggingface.co/evanbuddy',github:''},
  {name:'Lion AI Engine',role:'Applied AI / financial-data experiment',status:'Early-stage concept',stack:['Python','Hugging Face','LLM / AI integration','NGX domain context'],description:'Explored a standalone AI-assisted Nigerian Exchange research concept, with data availability and historical-data limitations treated as explicit development considerations.',proof:['Not represented as a trained predictive model or a validated investment system.'],url:'https://huggingface.co/evanbuddy',github:''}
]

const skillGroups = [
  ['AI & LLM Engineering','Applied AI engineering, LLM applications, generative AI, NLP, conversational AI, retrieval-augmented generation (RAG), prompt design, model/API integration, prompt-injection defense'],
  ['AI Evaluation & MLOps','AI response evaluation, evaluation dataset and test-case design, quality assessment, experiment documentation, reproducibility practices, model/versioning concepts, DVC, Langfuse'],
  ['AI Platforms & Libraries','Hugging Face Hub and Spaces, Sentence Transformers, FAISS, Whisper, Exa, OpenAI, Anthropic, Google Gemini, Groq, OpenRouter'],
  ['Programming & Backend','Python, C++17, FastAPI, JavaScript, TypeScript, Node.js, Express.js, REST API design, asynchronous services, SQLAlchemy'],
  ['Data & Storage','PostgreSQL, pgvector, MongoDB, Supabase, Neon, Redis, SQL, AsyncPG, embedding retrieval, data validation'],
  ['Frontend & Mobile','React, React Native, Expo, Vite, HTML, CSS, Tailwind CSS, progressive web applications'],
  ['Security & Quality','JWT, OAuth, Argon2id, OWASP principles, input validation, rate limiting, webhook verification, row-level security, Postman, Git, GitHub Actions'],
  ['Cloud, DevSecOps & Observability','Docker, Docker Compose, GitHub Actions CI/CD, Prometheus-compatible metrics, Hugging Face Spaces, Railway, Render, Vercel, Netlify, Cloudflare, Celery, Upstash QStash, Zapier, Make.com']
]

function projectStack(project:any){
  return Array.isArray(project.stack) ? project.stack.join(' · ') : (project.stack || '')
}
function projectBullets(project:any){
  if(Array.isArray(project.proof) && project.proof.length) return project.proof.slice(0,3)
  if(Array.isArray(project.bullets) && project.bullets.length) return project.bullets.slice(0,3)
  return []
}
function projectExternalUrl(project:any){
  return project.links?.github || project.github || project.links?.live || project.url || ''
}

export function Resume(){return <>
  <PageHero eyebrow="OFFICIAL RESUME" title="George Owulama Andzutsi" description="AI/ML Engineer | LLM Engineering | ML Evaluation & MLOps | Full-Stack Software Engineering"/>
  <section className="section"><div className="container resume-page">
    <div className="resume-actions">
      <div><p className="eyebrow">PROFESSIONAL RESUME · DECEMBER 2026</p><p className="small muted">A concise, ATS-friendly record of experience, selected engineering work, skills and credentials.</p></div>
      <button type="button" className="button" onClick={()=>window.print()}><Download size={17}/> Print / Save as PDF</button>
    </div>

    <article className="resume-print-area">
      <header className="resume-document-header">
        <p className="resume-kicker">AI / MACHINE LEARNING ENGINEERING</p>
        <h1>{site.name}</h1>
        <p className="resume-document-title">AI/ML Engineer · LLM Engineering · ML Evaluation & MLOps · Software Engineering</p>
        <p className="resume-contact-line">{site.location} <span>·</span> {site.phone} <span>·</span> <a href={'mailto:'+site.email}>{site.email}</a></p>
        <div className="resume-link-row">
          <a href={site.github} target="_blank" rel="noreferrer">GitHub <ExternalLink size={11}/></a>
          <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn <ExternalLink size={11}/></a>
          <a href={site.portfolio} target="_blank" rel="noreferrer">Portfolio <ExternalLink size={11}/></a>
          <a href={site.huggingface} target="_blank" rel="noreferrer">Hugging Face <ExternalLink size={11}/></a>
        </div>
      </header>

      <section className="resume-document-section"><h2>Professional Summary</h2><p>{site.professionalSummary}</p></section>

      <section className="resume-document-section"><h2>Professional Experience</h2>
        {professionalExperience.map((item:any,index:number)=><div className="resume-document-role" key={item.role}>
          <div className="resume-role-heading"><div><h3>{item.role}</h3></div><span>{index===1?'Current':item.period}</span></div>
          {(item.bullets||[]).map((bullet:string)=><p className="resume-bullet" key={bullet}>{bullet}</p>)}
        </div>)}
      </section>

      <section className="resume-document-section"><h2>Selected Projects & Applied Engineering</h2>
        {[...portfolioProjects,...additionalProjects].map((project:any)=><div className="resume-document-project" key={project.slug||project.name||project.title}>
          <div className="resume-project-heading"><h3>{project.title||project.name}</h3>
            {project.slug&&<Link to={"/projects/"+project.slug} className="resume-case-link">Case study <ArrowUpRight size={11}/></Link>}{projectExternalUrl(project)&&<a href={projectExternalUrl(project)} target="_blank" rel="noreferrer">Project <ExternalLink size={11}/></a>}
          </div>
          {project.role&&<p className="resume-project-role">{project.role}</p>}
          {project.status&&<p className="resume-project-status">{project.status}</p>}
          {project.description&&<p className="resume-project-description">{project.description}</p>}
          {project.stack&&<p className="resume-stack"><b>Technologies:</b> {projectStack(project)}</p>}
          {projectBullets(project).map((bullet:string)=><p className="resume-bullet" key={bullet}>{bullet}</p>)}
        </div>)}
      </section>

      <section className="resume-document-section"><h2>Technical Skills</h2>
        <div className="resume-skills-grid">{skillGroups.map(([label,items])=><p className="resume-skill-row" key={label}><b>{label}</b><span>{items}</span></p>)}</div>
      </section>

      <section className="resume-document-section"><h2>Education</h2>
        {educationItems.filter((item:any)=>!item.title.toLowerCase().includes("secondary")).map((item:any)=><div className="resume-education-item" key={item.title}><div><b>{item.title}</b><span>{item.institution}</span></div><time>{item.period}</time></div>)}
      </section>

      <section className="resume-document-section"><h2>Certifications</h2>
        {(site.certifications||[]).map((credential:any)=><div className="resume-education-item" key={credential.name}><div><b>{credential.name}</b><span>{credential.issuer}{credential.date?' · '+credential.date:''}</span></div>
          {credential.credentialUrl&&<a href={credential.credentialUrl} target="_blank" rel="noreferrer">Verify credential <ExternalLink size={11}/></a>}
        </div>)}
      </section>
    </article>

    <div className="resume-bottom-actions"><button type="button" className="button" onClick={()=>window.print()}><Download size={17}/> Print / Save as PDF</button><Link to="/contact" className="text-link">Discuss an opportunity <ArrowUpRight size={15}/></Link></div>
  </div></section>
</>}
