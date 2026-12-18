import {FormEvent, useMemo, useState} from 'react'
import {Bot, ExternalLink, Send, Sparkles, UserRound, X} from 'lucide-react'
import {Link} from 'react-router-dom'
import {site, projects, services, skills, experience, careerInterests} from '../data/site'
import {findProjectForQuestion, isCuratedTopic, isCodeFlowFollowUp, projectPath} from '../lib/assistant-routing.js'

type Message = {id:number; role:'assistant'|'user'; text:string; sources?:{label:string;to:string}[]}

const normalize=(value:string)=>value.toLowerCase().replace(/[^a-z0-9\s]/g,' ')

function localAnswer(question:string,history:Message[]=[]){
  const q=normalize(question)
  const sources:{label:string;to:string}[]=[]
  const add=(label:string,to:string)=>sources.push({label,to})

  // Resolve short follow-ups using the immediately preceding hiring exchange.
  const lastAssistant=[...history].reverse().find(message=>message.role==='assistant')?.text ?? ''
  const hiringFollowUp=/what kind of role or work are you looking to hire him for/i.test(lastAssistant)
  if (hiringFollowUp) {
    if (/\b(ai|machine learning|ml engineer|llm|rag)\b/.test(q)) {
      add('Experience','/experience'); add('AI projects','/ai-projects'); add('View CV','/resume')
      return {text:`For an AI/ML Engineer role, George’s most relevant areas are applied AI/ML, LLM-powered applications, RAG, conversational AI, model/API integration, structured response evaluation and MLOps workflows. At NASITDEA, he contributes to AI-system response assessment, evaluation datasets, structured test cases and technical documentation. He also leads AI/ML workstreams at DalaCare AI and builds practical AI-enabled products through his independent engineering work.

His experience is strongest in applying and integrating AI systems into software products rather than training foundation models from scratch. You can review his experience and CV using the links below. If you share the role description, the assistant can help identify the most relevant projects and skills.`,sources}
    }
    if (/\b(mlops|evalops|evaluation|model evaluation)\b/.test(q)) {
      add('Experience','/experience'); add('AI projects','/ai-projects'); add('View CV','/resume')
      return {text:`For an ML Evaluation or MLOps-focused role, George brings practical experience with AI response assessment, evaluation datasets, structured test cases, experiment documentation, model/API integration and reproducible engineering workflows. His current NASITDEA role is specifically focused on ML evaluation and MLOps support. He can also bring full-stack and Python API skills to the integration side of ML systems.

If you share the job description, I can help map its requirements to the work documented in his portfolio.`,sources}
    }
    if (/\b(full.?stack|software engineer|frontend|backend|web developer)\b/.test(q)) {
      add('Projects','/projects'); add('Skills','/skills'); add('View CV','/resume')
      return {text:`For a Software or Full-Stack Engineer role, George works with React, TypeScript, JavaScript, Python, FastAPI, Node.js, Express, REST APIs and databases including MongoDB and PostgreSQL. CodeFlow is a useful example of his product engineering: recovering an existing application, restoring its database and user data, integrating multiple AI providers and deploying the frontend and backend across separate hosting platforms.

You can review his projects and technical skills below. Share the role description if you want a more focused match.`,sources}
    }
    if (/\b(automation|workflow|integration)\b/.test(q)) {
      add('Services','/services'); add('Projects','/projects'); add('View CV','/resume')
      return {text:`For an AI Automation or Integration role, George works with API-based workflows, webhooks, Zapier, Make.com and LLM provider integrations. His broader engineering background helps connect those automations to real application interfaces, backend services and data stores. The Services and Projects pages show the areas he offers and examples of his work.`,sources}
    }
    if (/\b(experience|background|cv|resume|portfolio)\b/.test(q)) {
      add('Experience','/experience'); add('View CV','/resume')
      return {text:`George’s experience spans ML evaluation and MLOps support at NASITDEA through NJFP, AI/ML team leadership at DalaCare AI, and independent full-stack engineering with AI integration and automation. His CV and Experience page provide the fuller timeline and responsibilities.`,sources}
    }
  }

  // Handle high-intent requests before broad profile keywords. A visitor may
  // mention George in a hiring request, which must not become an About query.
  if (/\b(hire|hiring|recruit|recruiting|employment|employ|job offer|job opening|work with|engage|book a call|consultation)\b/.test(q)) {
    add('Start a project','/start-a-project')
    add('Contact George','/contact')
    add('View CV','/resume')
    if (site.booking && !site.booking.startsWith('[')) add('Book a call',site.booking)
    if (site.whatsapp) add('WhatsApp',site.whatsapp)
    return {text:`That’s great to hear. George is an AI/ML Engineer and Software Engineer available for remote opportunities and suitable Nasarawa-based engagements. He works across applied AI/ML, LLM integration, RAG systems, AI evaluation, Python APIs, full-stack development and workflow automation.

To help you take the next step, you can share a role or project brief through the project intake page, review his CV, or contact him directly. What kind of role or work are you looking to hire him for?`,sources}
  }

  const matchedProject=findProjectForQuestion(question,projects)
  if (matchedProject?.slug==='codeflow-ai') {
    add('CodeFlow case study',projectPath(matchedProject))
    if (matchedProject.links?.live) add('Open CodeFlow',matchedProject.links.live)
    if (matchedProject.links?.openVsx) add('VS Code extension',matchedProject.links.openVsx)
    if (/\b(extension|vs code|preview and apply)\b/.test(q)) {
      return {text:"CodeFlow's Bridge 4 VS Code extension connects the coding workflow to Visual Studio Code. The v1.0.1 release includes a native Preview & Apply flow: proposed changes can be reviewed in a side-by-side diff and accepted through a VS Code WorkspaceEdit. The release is published on Open VSX. The portfolio case study records the supplied release checks as reported evidence, not as an independently reproduced benchmark.",sources}
    }
    if (/\b(stack|technology|technologies|tech stack|frameworks?)\b/.test(q)) {
      return {text:"CodeFlow's documented stack includes " + matchedProject.stack.join(', ') + ". Its architecture separates the React/Vite frontend, Express API, MongoDB persistence and AI-provider integrations. The case study distinguishes shipped functionality from roadmap items.",sources}
    }
    if (/\b(build|built|contribution|contributions|work|implemented|developed)\b/.test(q)) {
      return {text:matchedProject.solution + " Current status: " + matchedProject.status + ". The full case study includes the architecture, engineering decisions, security considerations and release links.",sources}
    }
    return {text:"CodeFlow is George's multi-model AI coding and productivity studio. It combines multi-provider AI chat and coding assistance with document generation, browser-native voice input and image-generation workflows. George recovered the existing MongoDB Atlas data and application, migrated the API and frontend hosting, integrated Gemini, Groq, OpenRouter and OpenAI, and expanded the product with document, voice and image workflows. He also developed the Bridge 4 VS Code extension with a native Preview & Apply experience. Current status: " + matchedProject.status + ". The case study distinguishes shipped features from the prepared roadmap.",sources}
  }

  // Support a natural follow-up that refers to CodeFlow without repeating its name.
  if (isCodeFlowFollowUp(question,lastAssistant)) {
    const codeflow=projects.find(item=>item.slug==='codeflow-ai')
    if (codeflow) {
      add('CodeFlow case study',projectPath(codeflow))
      if (codeflow.links?.live) add('Open CodeFlow',codeflow.links.live)
      if (codeflow.links?.openVsx) add('VS Code extension',codeflow.links.openVsx)
      if (/\b(extension|vs code|preview and apply)\b/.test(q)) {
        return {text:"CodeFlow's Bridge 4 VS Code extension provides a native Preview & Apply workflow. Proposed code changes can be reviewed in a side-by-side diff and accepted through a VS Code WorkspaceEdit. The v1.0.1 release is published on Open VSX.",sources}
      }
      if (/\b(stack|technology|technologies|tech stack|frameworks?)\b/.test(q)) {
        return {text:"CodeFlow's documented stack includes " + codeflow.stack.join(', ') + ".",sources}
      }
      if (/\b(build|built|contribution|contributions|features|capabilities|implemented|developed)\b/.test(q)) {
        return {text:codeflow.solution + " Current status: " + codeflow.status + ".",sources}
      }
      return {text:"CodeFlow is a multi-model AI coding and productivity studio with AI chat and coding assistance, document generation, browser-native voice input and image-generation workflows. Its case study describes the recovery, integrations, architecture and release links.",sources}
    }
  }
  if (/\b(dalacare|healthcare assistant|doctor rag)\b/.test(q)) {
    add('Experience','/experience')
    add('AI projects','/ai-projects')
    return {text:`At DalaCare AI under Dala Innovations, George serves as Team Lead of the AI/ML Department. His responsibilities include coordinating chatbot engineering, symptom and triage intelligence, and evaluation/MLOps workstreams for a safety-sensitive healthcare assistant. This is engineering and team-leadership work; it should not be interpreted as clinical practice or as evidence that the assistant is clinically approved or deployed for production use.`,sources}
  }
  if (/\b(nigeria tax|lion of ngx|hugging face|spaces|ai projects)\b/.test(q)) {
    add('AI Projects and Spaces','/ai-projects')
    add('Hugging Face profile','https://huggingface.co/evanbuddy')
    return {text:`George’s AI Projects page collects public Hugging Face Spaces from his evanbuddy account. It is the best place to explore the available AI demos, including projects such as Nigeria Tax AI and Lion of NGX when those Spaces are publicly available. Each listed card links to its own Space, so visitors can try the demo and inspect its current public status.`,sources}
  }
  if (/\b(project|georgepay|regismeet|work)\b/.test(q)) {
    add('Projects','/projects')
    return {text:`The portfolio presents ${projects.length} structured project records, including CodeFlow, RegisMeet, GeorgePay and other software projects. Their pages describe the problem, George’s contribution, technical decisions, architecture and current project status. Ask about a specific project and I can give you a more focused summary.`,sources}
  }
  if (/\b(who is|who|about|profile|background|journey)\b/.test(q) || /\bgeorge\b/.test(q) && q.split(' ').length<=2) {
    add('About George','/about')
    return {text:site.professionalSummary,sources}
  }
  if (/\b(contact|email|phone|whatsapp|reach)\b/.test(q)) {
    add('Contact George','/contact')
    if (site.whatsapp) add('WhatsApp',site.whatsapp)
    add('Email',`mailto:${site.email}`)
    return {text:`You can reach George through the Contact page, email or WhatsApp. If you have a defined project, the project intake page is a useful way to share the scope and preferred next step.`,sources}
  }
  if (/\b(skill|technology|stack|tech|python|react|typescript|fastapi|openai|gemini|anthropic|groq|redis|postgres|supabase|mongo)\b/.test(q)) {
    add('Skills','/skills')
    return {text:`George's technical profile spans React.js, TypeScript, JavaScript, Python, FastAPI, REST APIs, authentication, databases, Docker, Git/GitHub, Vercel, Netlify, Railway, Render, Zapier and Make.com. AI/LLM work includes OpenAI, Anthropic, Google Gemini, OpenRouter and Groq, alongside prompt engineering, AI-assisted development, AI evaluation and AI agents.`,sources}
  }
  if (/\b(service|offer|build|can you build)\b/.test(q)) {
    add('Services','/services')
    return {text:`Services presented on the portfolio include frontend development, backend/API work, AI and LLM integration, workflow automation, third-party integrations, troubleshooting and technical support. The exact scope is defined during project discovery.`,sources}
  }
  if (/\b(experience|career|nasitdea|njfp|nysc)\b/.test(q)) {
    add('Experience','/experience')
    return {text:`George’s current professional experience includes ML / Evaluation & MLOps Engineering at NASITDEA through NJFP, AI/ML team leadership at DalaCare AI under Dala Innovations, and independent full-stack engineering focused on AI integration and automation.`,sources}
  }
  if (/\b(ai|llm|agent|automation|rag|machine learning)\b/.test(q)) {
    add('AI / software approach','/about')
    return {text:`George focuses on applied AI/ML and practical LLM-powered applications, including RAG, conversational AI, model/API integration, structured response evaluation and MLOps workflows. Software engineering provides the foundation for building, integrating, securing and deploying these systems.`,sources}
  }
  if (/\b(remote|global|location|where)\b/.test(q)) {
    return {text:`George is based in Nigeria and is available for remote opportunities and suitable on-site opportunities in Nasarawa State. The portfolio does not claim specific international clients or locations that have not been verified.`}
  }
  if (/\b(github|repository|code)\b/.test(q)) {
    add('GitHub','https://github.com/evanandzutsi-eng')
    return {text:`George's GitHub profile is available here. Individual project repositories are linked from their project pages where a verified repository is configured.`,sources}
  }
  if (/\b(cv|resume|curriculum)\b/.test(q)) {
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
    const local=localAnswer(clean,messages)
    // Hiring and contact intent should always receive the curated portfolio
    // response instead of an ungrounded or generic remote completion.
    const lastAssistant=[...messages].reverse().find(message=>message.role==='assistant')?.text ?? ''
    const isCurated=isCuratedTopic(clean) || Boolean(findProjectForQuestion(clean,projects))
    const isHiringFollowUp=/what kind of role or work are you looking to hire him for/i.test(lastAssistant)
    const isProjectFollowUp=isCodeFlowFollowUp(clean,lastAssistant)
    const result=(isCurated||isHiringFollowUp||isProjectFollowUp) ? local : (await remoteAnswer(clean) ?? local)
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
