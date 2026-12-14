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
  cardData?:{
    title?:string
    short_description?:string
    description?:string
    emoji?:string
  }
}

function titleFor(space:Space){
  return space.cardData?.title?.trim()||space.id.split('/').pop()?.replace(/[-_]/g,' ')||space.id
}

function isFeatured(space:Space){
  return /nigeria.?tax|lion.?of.?ngx/i.test(space.id+' '+titleFor(space))
}

function SpaceCard({space,featured=false}:{space:Space;featured?:boolean}){
  const title=titleFor(space)
  const description=space.cardData?.short_description?.trim()||space.cardData?.description?.trim()||'Explore this AI application directly on Hugging Face Spaces.'
  const tags=(space.tags||[]).filter(tag=>!['region:us','region:eu'].includes(tag)).slice(0,3)
  return <article className="ai-space-card">
    <div className="ai-space-cover">
      <div className="ai-space-cover-top">
        <span className="ai-space-platform">🤗 HUGGING FACE SPACE</span>
        {featured&&<span className="ai-space-featured">Featured</span>}
      </div>
      <div className="ai-space-cover-main">
        <span className="ai-space-emoji" aria-hidden="true">{space.cardData?.emoji||'🤗'}</span>
        <span className="ai-space-cover-title">{title}</span>
      </div>
      <span className="ai-space-sdk">{space.sdk||'AI application'}</span>
    </div>
    <div className="ai-space-body">
      <div className="tag-row">
        {space.sdk&&<span className="tag">{space.sdk}</span>}
        {tags.map(tag=><span className="tag" key={tag}>{tag}</span>)}
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="ai-space-footer">
        <span className="ai-space-likes">{typeof space.likes==='number'?space.likes.toLocaleString()+' likes':'Public Space'}</span>
        <a className="text-link" href={'https://huggingface.co/spaces/'+space.id} target="_blank" rel="noreferrer">Open Space <ExternalLink size={15}/></a>
      </div>
    </div>
  </article>
}

export function AIProjects(){
  const [spaces,setSpaces]=useState<Space[]>([])
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState('')
  useEffect(()=>{
    const controller=new AbortController()
    const query='https://huggingface.co/api/spaces?author=evanbuddy&limit=100&expand[]=cardData&expand[]=likes&expand[]=sdk&expand[]=tags&expand[]=private'
    fetch(query,{signal:controller.signal})
      .then(async response=>{
        if(!response.ok) throw new Error('Hugging Face returned HTTP '+response.status)
        return response.json() as Promise<Space[]>
      })
      .then(data=>setSpaces(Array.isArray(data)?data.filter(space=>space.id&&!space.private):[]))
      .catch(reason=>{
        if(reason instanceof Error&&reason.name==='AbortError') return
        setError('Public Spaces could not be loaded automatically right now.')
      })
      .finally(()=>{if(!controller.signal.aborted)setLoading(false)})
    return ()=>controller.abort()
  },[])
  const {featured,more}=useMemo(()=>{
    const sorted=[...spaces].sort((a,b)=>{
      if(isFeatured(a)!==isFeatured(b)) return isFeatured(a)?-1:1
      return (b.likes||0)-(a.likes||0)
    })
    return {featured:sorted.filter(isFeatured),more:sorted.filter(space=>!isFeatured(space))}
  },[spaces])
  return <>
    <PageHero eyebrow="APPLIED AI · HUGGING FACE" title="AI projects you can explore." description="A dedicated collection of public AI applications and experiments published through Hugging Face Spaces. Open each Space directly to explore the application."/>
    <section className="section">
      <div className="container">
        <div className="ai-spaces-intro">
          <div>
            <p className="eyebrow">MY HUGGING FACE WORK</p>
            <h2>Built as applications. Shared as Spaces.</h2>
            <p className="lead">These projects sit alongside my software engineering work, with their own space to explore, test and understand.</p>
          </div>
          <a className="button button-ghost" href={site.huggingface} target="_blank" rel="noreferrer">View Hugging Face Profile <ArrowUpRight size={16}/></a>
        </div>
        {loading&&<div className="ai-space-loading" aria-live="polite" aria-busy="true"><span/><span/><span/></div>}
        {!loading&&error&&<div className="detail-block ai-space-message"><p className="body-copy">{error} You can still browse the complete profile directly.</p><a className="button" href={site.huggingface} target="_blank" rel="noreferrer">Open Hugging Face Profile <ArrowUpRight size={16}/></a></div>}
        {!loading&&!error&&spaces.length===0&&<div className="detail-block ai-space-message"><p className="body-copy">No public Spaces were returned for this account. Visit the profile to see the latest projects.</p><a className="button" href={site.huggingface} target="_blank" rel="noreferrer">Browse Hugging Face Profile <ArrowUpRight size={16}/></a></div>}
        {!loading&&!error&&featured.length>0&&<section className="ai-space-group" aria-label="Featured AI applications">
          <SectionHeader eyebrow="FEATURED APPLICATIONS" title="Selected AI projects" description="Highlighted applications from the public Spaces on my Hugging Face account."/>
          <div className="ai-spaces-grid">{featured.map(space=><SpaceCard key={space.id} space={space} featured/>)}</div>
        </section>}
        {!loading&&!error&&more.length>0&&<section className="ai-space-group" aria-label="More public Hugging Face Spaces">
          <SectionHeader eyebrow="MORE EXPERIMENTS & APPLICATIONS" title="More public Spaces" description="Other public applications and experiments published under the same profile."/>
          <div className="ai-spaces-grid">{more.map(space=><SpaceCard key={space.id} space={space}/>)}</div>
        </section>}
        <div className="cta-box ai-space-cta">
          <div><p className="eyebrow">FOLLOW THE WORK</p><h2>More AI projects on Hugging Face.</h2><p className="lead">Visit the profile for the full collection, updates and newly published Spaces.</p></div>
          <a className="button" href={site.huggingface} target="_blank" rel="noreferrer">Explore Profile <ArrowUpRight size={16}/></a>
        </div>
      </div>
    </section>
  </>
}
