import {FormEvent, useMemo, useState} from 'react'
import {Bot, ExternalLink, Send, Sparkles, UserRound, X} from 'lucide-react'
import {Link} from 'react-router-dom'
import {site, projects, services, skills, experience, careerInterests} from '../data/site'

type Message = {id:number; role:'assistant'|'user'; text:string; sources?:{label:string;to:string}[]}

const normalize=(value:string)=>value.toLowerCase().replace(/[^a-z0-9\s]/g,' ')

function localAnswer(question:string){
  const q=normalize(question)
  const sources:{label:string;to:string}[]=[]
  const add=(label:string,to:string)=>sources.push({label,to})

  // Handle high-intent requests before broad profile keywords. A visitor may
  // mention George in a hiring request, which must not become an About query.
  if (/\\b(hire|hiring|recruit|recruiting|employment|employ|job offer|job opening|work with|engage|book a call|consultation)\\b/.test(q)) {
    add('Start a project','/start-a-project')
    add('Contact George','/contact')
    add('View CV','/resume')
    if (site.booking && !site.booking.startsWith('[')) add('Book a call',site.booking)
    if (site.whatsapp) add('WhatsApp',site.whatsapp)
    return {text:`That’s great to hear. George is an AI/ML Engineer and Software Engineer available for remote opportunities and suitable Nasarawa-based engagements. He works across applied AI/ML, LLM integration, RAG systems, AI evaluation, Python APIs, full-stack development and workflow automation.

To help you take the next step, you can share a role or project brief through the project intake page, review his CV, or contact him directly. What kind of role or work are you looking to hire him for?`,sources}
  }

  if (/\\b(who is|who|about|profile|background|journey)\\b/.test(q) || /\\bgeorge\\b/.test(q) && q.split(' ').length<=2) {
    add('About George','/about')
    return {text:site.professionalSummary,sources}
  }
  if (/\\b(contact|email|phone|whatsapp|reach)\\b/.test(q)) {
    add('Contact George','/contact')
    if (site.whatsapp) add('WhatsApp',site.whatsapp)
    add('Email',`mailto:${site.email}`)
    return {text:`You can reach George through the Contact page, email or WhatsApp. If you have a defined project, the project intake page is a useful way to share the scope and preferred next step.`,sources}
  }
  if (/\\b(skill|technology|stack|tech|python|react|typescript|fastapi|openai|gemini|anthropic|groq|redis|postgres|supabase|mongo)\\b/.test(q)) {
    add('Skills','/skills')
    return {text:`George's technical profile spans React.js, TypeScript, JavaScript, Python, FastAPI, REST APIs, authentication, databases, Docker, Git/GitHub, Vercel, Netlify, Railway, Render, Zapier and Make.com. AI/LLM work includes OpenAI, Anthropic, Google Gemini, OpenRouter and Groq, alongside prompt engineering, AI-assisted development, AI evaluation and AI agents.`,sources}
  }
  if (/\\b(project|georgepay|codeflow|regismeet|work)\\b/.test(q)) {
    add('Projects','/projects')
    return {text:`The portfolio presents ${projects.length} structured project records, including CodeFlow, RegisMeet, GeorgePay and other software projects. Their pages describe the problem, George’s contribution, technical decisions, architecture and current project status.`,sources}
  }
  if (/\\b(service|offer|build|can you build)\\b/.test(q)) {
    add('Services','/services')
    return {text:`Services presented on the portfolio include frontend development, backend/API work, AI and LLM integration, workflow automation, third-party integrations, troubleshooting and technical support. The exact scope is defined during project discovery.`,sources}
  }
  if (/\\b(experience|career|nasitdea|njfp|nysc)\\b/.test(q)) {
    add('Experience','/experience')
    return {text:`George’s current professional experience includes ML / Evaluation & MLOps Engineering at NASITDEA through NJFP, AI/ML team leadership at DalaCare AI under Dala Innovations, and independent full-stack engineering focused on AI integration and automation.`,sources}
  }
  if (/\\b(ai|llm|agent|automation|rag|machine learning)\\b/.test(q)) {
    add('AI / software approach','/about')
    return {text:`George focuses on applied AI/ML and practical LLM-powered applications, including RAG, conversational AI, model/API integration, structured response evaluation and MLOps workflows. Software engineering provides the foundation for building, integrating, securing and deploying these systems.`,sources}
  }
  if (/\\b(remote|global|location|where)\\b/.test(q)) {
    return {text:`George is based in Nigeria and is available for remote opportunities and suitable on-site opportunities in Nasarawa State. The portfolio does not claim specific international clients or locations that have not been verified.`}
  }
  if (/\\b(github|repository|code)\\b/.test(q)) {
    add('GitHub','https://github.com/evanandzutsi-eng')
    return {text:`George's GitHub profile is available here. Individual project repositories are linked from their project pages where a verified repository is configured.`,sources}
  }
  if (/\\b(cv|resume|curriculum)\\b/.test(q)) {
    add('View CV','/resume')
    return {text:`You can view George’s résumé and access the current CV from the Resume page.`,sources}
  }
  return {text:`I can help with specific questions about George’s experience, skills, projects, AI/LLM work and services. I can also point you to his CV, contact details or project intake page. What would you like to know?`}
}
async function remoteAnswer(question:string){
  const endpoint=import.meta.env.VITE_PORTFOLIO_AI_ENDPOINT as string|undefined
  if(!endpoint) return null
  const controller=new AbortController(); const timeout=window.setTimeout(()=>controller.abort(),8000)
  try {
    const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question}),signal:controller.signal})
    if(!response.ok) return null
    const data=await response.json() as {answer?:string;sources?:{label:string;to:string}[]}
    if(!data.answer) return null
    return {text:data.answer,sources:data.sources}
  } catch { return null } finally { window.clearTimeout(timeout) }
}

export function PortfolioAssistant({fullPage=false}:{fullPage?:boolean}){
  const [open,setOpen]=useState(fullPage)
  const [question,setQuestion]=useState('')
  const [loading,setLoading]=useState(false)
  const [messages,setMessages]=useState<Message[]>([{id:1,role:'assistant',text:'Hi 👋 I’m here to help you get to know George. Ask me about his work, projects, technical experience, or how you can work with him.'}])
  const suggestions=useMemo(()=>['What does George build?','Show me his AI work','What is his technical stack?','I want to hire George'],[])

  async function submit(value=question){
    const clean=value.trim(); if(!clean||loading)return
    setQuestion(''); setLoading(true)
    const userId=Date.now(); setMessages(prev=>[...prev,{id:userId,role:'user',text:clean}])
    const local=localAnswer(clean)
    // Hiring and contact intent should always receive the curated portfolio
    // response instead of an ungrounded or generic remote completion.
    const isHiringOrContact=/\\b(hire|hiring|recruit|recruiting|employment|employ|job offer|job opening|work with|engage|book a call|consultation|contact|email|phone|whatsapp|reach)\\b/i.test(clean)
    const result=isHiringOrContact ? local : (await remoteAnswer(clean) ?? local)
    setMessages(prev=>[...prev,{id:userId+1,role:'assistant',text:result.text,sources:result.sources}])
    setLoading(false)
  }

  function onSubmit(e:FormEvent){e.preventDefault();void submit()}

  const card=<div className={`assistant-card ${fullPage?'assistant-card-full':''}`}>
    <div className="assistant-header"><span className="assistant-icon"><Sparkles size={18}/></span><div><strong>Chat with George’s portfolio</strong><small>Portfolio-guided answers · no invented credentials</small></div>{!fullPage&&<button className="icon-btn assistant-close" onClick={()=>setOpen(false)} aria-label="Close assistant"><X size={17}/></button>}</div>
    <div className="assistant-messages" aria-live="polite">
      {messages.map(message=><div className={`assistant-message ${message.role}`} key={message.id}><span className="message-avatar">{message.role==='assistant'?<Sparkles size={14}/>:<UserRound size={14}/>}</span><div><p>{message.text}</p>{message.sources?.length?<div className="assistant-sources">{message.sources.map(source=>source.to.startsWith('http')||source.to.startsWith('mailto:')||source.to.startsWith('tel:')?<a key={source.label} href={source.to} target="_blank" rel="noreferrer">{source.label}<ExternalLink size={12}/></a>:<Link key={source.label} to={source.to}>{source.label}<ExternalLink size={12}/></Link>)}</div>:null}</div></div>)}
      {loading&&<div className="assistant-message assistant"><span className="message-avatar"><Sparkles size={14}/></span><div><p className="typing"><i></i><i></i><i></i></p></div></div>}
    </div>
    <div className="quick-prompts">{suggestions.map(item=><button key={item} onClick={()=>void submit(item)}>{item}</button>)}</div>
    <form className="assistant-input" onSubmit={onSubmit}><input aria-label="Ask the portfolio assistant" value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Ask me about George..."/><button type="submit" aria-label="Send question" disabled={loading||!question.trim()}><Send size={17}/></button></form>
    <small className="assistant-disclaimer">Built from verified portfolio information. When the portfolio does not support an answer, the assistant says so.</small>
  </div>

  if(fullPage) return <section className="section"><div className="container assistant-page"><div className="assistant-page-intro"><p className="eyebrow">GET TO KNOW GEORGE</p><h1>Have a question?</h1><p className="lead">Ask about George’s projects, engineering experience, AI work, services or how to start a conversation. The assistant stays grounded in the portfolio.</p></div>{card}</div></section>
  return <section className="section section-alt"><div className="container assistant-grid"><div><p className="eyebrow">A QUICK CONVERSATION</p><h2>Get to know the work.</h2><p className="lead">Ask the portfolio about George’s projects, technical experience, AI work or ways to collaborate.</p><div className="assistant-stats"><span><b>{projects.length}</b> project records</span><span><b>{services.length}</b> service areas</span><span><b>{skills.length}</b> skill groups</span></div><Link className="text-link" to="/ai-assistant">Open full conversation <ExternalLink size={14}/></Link></div>{open?card:<button className="assistant-launch" onClick={()=>setOpen(true)}><Sparkles size={18}/><span>Start a conversation</span></button>}</div></section>
}
