import {useEffect,useMemo,useState} from 'react'
import {ArrowUpRight,ExternalLink} from 'lucide-react'
import {PageHero,SectionHeader} from '../components/Section'
import {site} from '../data/site'

type Space = {
  id:string
  likes?:number
  sdk?:string
  tags?:string[]
  private?:boolean
  cardData?:{title?:string;short_description?:string;description?:string}
}

export function AIProjects(){
  const [spaces,setSpaces]=useState<Space[]>([])
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState('')
  useEffect(()=>{
    const controller=new AbortController()
    fetch('https://huggingface.co/api/spaces?author=evanbuddy&limit=100',{signal:controller.signal})
      .then(async response=>{
        if(!response.ok) throw new Error(`Hugging Face returned HTTP ${response.status}`)
        return response.json() as Promise<Space[]>
      })
      .then(data=>setSpaces(Array.isArray(data)?data.filter(space=>space.id&&!space.private):[]))
      .catch(reason=>{
        if(reason instanceof Error&&reason.name==='AbortError') return
        setError('Spaces could not be loaded automatically right now.')
      })
      .finally(()=>setLoading(false))
    return ()=>controller.abort()
  },[])
  const ordered=useMemo(()=>[...spaces].sort((a,b)=>{
    const featured=(space:Space)=>/nigeria.?tax|lion.?of.?ngx/i.test(`${space.id} ${space.cardData?.title??''}`)?1:0
    return featured(b)-featured(a)
  }),[spaces])
  return <>
    <PageHero eyebrow="APPLIED AI · HUGGING FACE" title="AI projects you can explore." description="A dedicated collection of public AI applications and experiments published through Hugging Face Spaces. Open each Space directly to explore the working application."/>
    <section className="section"><div className="container">
      <SectionHeader eyebrow="HUGGING FACE SPACES" title="Built, deployed and ready to explore." description="This section reads the public Spaces published under the evanbuddy Hugging Face account. Each card links directly to its own Space."/>
      {loading&&<p className="body-copy">Loading public Hugging Face Spaces…</p>}
      {!loading&&error&&<div className="detail-block"><p className="body-copy">{error} You can still browse the complete profile.</p><a className="button" href={site.huggingface} target="_blank" rel="noreferrer">Open Hugging Face Profile <ArrowUpRight size={16}/></a></div>}
      {!loading&&!error&&ordered.length===0&&<div className="detail-block"><p className="body-copy">No public Spaces were returned for this account.</p><a className="button" href={site.huggingface} target="_blank" rel="noreferrer">Browse Hugging Face Profile <ArrowUpRight size={16}/></a></div>}
      <div className="project-grid">{ordered.map(space=>{
        const title=space.cardData?.title||space.id.split('/').pop()?.replace(/[-_]/g,' ')||space.id
        const description=space.cardData?.short_description||space.cardData?.description||'Open this AI application on Hugging Face Spaces.'
        return <article className="project-card" key={space.id}>
          <div className="project-cover" style={{display:"flex",flexDirection:"column",justifyContent:"center",gap:"0.75rem",padding:"1.5rem",color:"#f8fafc"}}><span className="eyebrow">🤗 HUGGING FACE SPACE</span><strong style={{fontSize:"1.35rem",lineHeight:1.2}}>{title}</strong><span>{space.sdk||'AI application'}</span></div>
          <div className="project-body">
            <div className="tag-row"><span className="tag">AI Project</span>{space.sdk&&<span className="tag">{space.sdk}</span>}{(space.tags||[]).slice(0,2).map(tag=><span className="tag" key={tag}>{tag}</span>)}</div>
            <h3>{title}</h3><p>{description}</p>
            <div className="card-actions"><span className="small">{typeof space.likes==='number'?space.likes.toLocaleString()+' likes':'Public Space'}</span><a className="text-link" href={`https://huggingface.co/spaces/${space.id}`} target="_blank" rel="noreferrer">Open Space <ExternalLink size={15}/></a></div>
          </div>
        </article>
      })}</div>
      <div className="cta-box" style={{marginTop:'2rem'}}><div><p className="eyebrow">MORE FROM MY AI WORK</p><h2>Explore my Hugging Face profile.</h2></div><a className="button" href={site.huggingface} target="_blank" rel="noreferrer">View Profile <ArrowUpRight size={16}/></a></div>
    </div></section>
  </>
}
