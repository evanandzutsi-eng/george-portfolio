import {ArrowDown,ArrowUpRight,BrainCircuit,Code2,CloudCog,Sparkles,ShieldCheck} from 'lucide-react'
import {Link} from 'react-router-dom'
import {site,projects,services} from '../data/site'
import {SectionHeader} from '../components/Section'
import {ProjectCard} from '../components/ProjectCard'
import {Architecture} from '../components/Architecture'
import {PortfolioAssistant} from '../components/PortfolioAssistant'
import {ResponsiveImage} from '../components/ResponsiveImage'

export function Home(){
  const featuredProjects=[...projects]
    .sort((a,b)=>(a.slug==='codeflow-ai'?-1:b.slug==='codeflow-ai'?1:0))
    .slice(0,4)

  return <>
    <section className="hero">
      <div className="hero-glow"/>
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="availability"><span className="pulse"/>{site.availability}</div>
          <p className="eyebrow">AI/ML ENGINEER · APPLIED AI · SOFTWARE ENGINEERING</p>
          <h1>I build useful AI products <span className="text-gradient">with solid engineering.</span></h1>
          <p className="hero-lead">I’m an AI/ML Engineer and Software Engineer focused on turning practical ideas into dependable applications. I work across LLM integration, RAG systems, model evaluation, Python APIs and full-stack product development.</p>
          <div className="hero-actions">
            <Link to="/start-a-project" className="button">Hire Me <ArrowUpRight size={17}/></Link>
            <Link to="/projects" className="button button-ghost">View My Work <ArrowDown size={16}/></Link>
            <Link to="/resume" className="text-link">View / Download CV <ArrowUpRight size={15}/></Link>
          </div>
        </div>
        <div className="hero-media">
          <div className="portrait-frame">
            <ResponsiveImage avif={site.heroImage.avif} webp={site.heroImage.webp} fallback={site.heroImage.fallback} alt="George Owulama Andzutsi — AI/ML Engineer and Software Engineer" loading="eager" fetchPriority="high"/>
            <div className="portrait-caption"><span>GEORGE OWULAMA ANDZUTSI</span><span>AI/ML ENGINEER</span></div>
          </div>
          <div className="floating-code"><span>01</span><code>AI + Engineering</code><small>make intelligence useful</small></div>
        </div>
      </div>
    </section>

    <section className="strip" aria-label="Engineering focus areas">
      <div className="container strip-grid">
        {[
          ['Applied AI/ML',BrainCircuit],
          ['LLM Engineering',Sparkles],
          ['RAG Systems',BrainCircuit],
          ['AI Evaluation',ShieldCheck],
          ['Python & FastAPI',Code2],
          ['Software Engineering',CloudCog]
        ].map(([label,Icon])=><div className="strip-item" key={label as string}><Icon size={17}/><span>{label as string}</span></div>)}
      </div>
    </section>

    <section className="section">
      <div className="container two-col">
        <div><p className="eyebrow">THE ENGINEERING APPROACH</p><h2>AI is powerful. <span className="text-gradient">Engineering makes it useful.</span></h2></div>
        <div><p className="lead">Useful AI products need more than a model call. They need thoughtful architecture, reliable APIs, data, security, evaluation, a clear user experience and deployment that works.</p><Link className="text-link" to="/about">Read My Story <ArrowUpRight size={15}/></Link></div>
      </div>
    </section>

    <section className="section">
      <div className="container cta-box">
        <div><p className="eyebrow">HUGGING FACE SPACES</p><h2>Explore my AI applications.</h2><p className="lead">A dedicated collection of public AI projects, each opening directly in its own Hugging Face Space.</p></div>
        <Link className="button" to="/ai-projects">Explore AI Projects <ArrowUpRight size={17}/></Link>
      </div>
    </section>

    <section className="section section-alt">
      <div className="container">
        <SectionHeader eyebrow="SELECTED WORK" title="Projects built around real engineering problems." description="A curated set of projects and engineering references, with live links and project status labeled honestly." link={{label:'View all projects',to:'/projects'}}/>
        <div className="project-grid">{featuredProjects.map(project=><ProjectCard key={project.slug} project={project}/>)}</div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <SectionHeader eyebrow="FROM IDEA TO DEPLOYMENT" title="A complete engineering lifecycle." description="A practical process for moving from an ambiguous problem to a maintainable deployed system."/>
        <div className="process-grid">{['Discover','Architect','Build','Integrate AI','Secure','Test','Deploy','Improve'].map((step,index)=><div className="process-step" key={step}><span>{String(index+1).padStart(2,'0')}</span><strong>{step}</strong></div>)}</div>
      </div>
    </section>

    <section className="section section-dark">
      <div className="container two-col architecture-wrap">
        <div><p className="eyebrow">SYSTEM THINKING</p><h2>AI/ML systems need software architecture to <span className="text-gradient">work in context.</span></h2><p className="lead">From the user interface to APIs, business logic, model providers and data, every layer has to work as one dependable product.</p></div>
        <Architecture/>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <SectionHeader eyebrow="WHAT I CAN BUILD" title="Technology shaped around useful outcomes."/>
        <div className="capability-grid">{services.map((service,index)=><div className="capability" key={service.title}><span>0{index+1}</span><h3>{service.title}</h3><p>{service.description}</p><Link to="/services" className="text-link">Explore <ArrowUpRight size={14}/></Link></div>)}</div>
      </div>
    </section>

    <PortfolioAssistant/>

    <section className="section cta-section">
      <div className="container cta-box">
        <div><p className="eyebrow">LET’S TALK</p><h2>Have a problem worth solving?</h2><p className="lead">Tell me what you are building, where you are stuck, or what you want to automate.</p></div>
        <Link className="button" to="/start-a-project">Start a Project <ArrowUpRight size={17}/></Link>
      </div>
    </section>
  </>
}
