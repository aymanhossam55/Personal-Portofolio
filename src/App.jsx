import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import gsap from 'gsap'
import Lenis from 'lenis'
import { ArrowDown, ArrowUpRight, BriefcaseBusiness, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { certificates, experience, projects, skillGroups } from './data/portfolio'

function Reveal({ children, className='', delay=0 }) {
  return <motion.div className={className} initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.14}} transition={{duration:.75,delay,ease:[.22,1,.36,1]}}>{children}</motion.div>
}

function ProjectCard({ p, i }) {
  const ref = useRef(null)
  const move = e => {
    const r = ref.current.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5
    gsap.to(ref.current,{rotateY:x*7,rotateX:y*-7,duration:.45,ease:'power2.out',transformPerspective:900})
  }
  const leave = () => gsap.to(ref.current,{rotateX:0,rotateY:0,duration:.7,ease:'elastic.out(1,.5)'})
  return <motion.article ref={ref} className="project-card" onMouseMove={move} onMouseLeave={leave} initial={{opacity:0,y:45}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.8,delay:i*.08}}>
    <div className="project-top"><span>{p.number}</span><span>{p.date}</span></div>
    <div className="project-orb"><span /></div>
    <div className="project-content">
      <p>{p.subtitle}</p>
      <h3>{p.title}</h3>
      <p className="project-description">{p.description}</p>
      <div className="tag-row">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
      {p.url && (
        <a className="project-link" href={p.url} target="_blank" rel="noreferrer">
          View project <ArrowUpRight size={16}/>
        </a>
      )}
    </div>
  </motion.article>
}

export default function App() {
  const [menu,setMenu] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress,{stiffness:120,damping:30})

  useEffect(() => {
    const lenis = new Lenis({duration:1.1,smoothWheel:true})
    let frame
    const raf=time => {lenis.raf(time); frame=requestAnimationFrame(raf)}
    frame=requestAnimationFrame(raf)
    const ctx=gsap.context(()=>gsap.to('.hero-name .char',{y:0,opacity:1,stagger:.025,duration:.8,ease:'power4.out',delay:.25}))
    const heroGrid=document.querySelector('.hero-grid')
    const portrait=document.querySelector('.portrait-wrap')
    const handleHeroMove=(event)=>{
      if(!heroGrid||!portrait||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
      const rect=heroGrid.getBoundingClientRect()
      const x=(event.clientX-rect.left)/rect.width-.5
      const y=(event.clientY-rect.top)/rect.height-.5
      gsap.to(portrait,{rotateY:x*10,rotateX:y*-8,x:x*18,y:y*12,duration:.7,ease:'power3.out',transformPerspective:1000})
    }
    const resetHero=()=>gsap.to(portrait,{rotateY:0,rotateX:0,x:0,y:0,duration:.9,ease:'elastic.out(1,.55)'})
    heroGrid?.addEventListener('mousemove',handleHeroMove)
    heroGrid?.addEventListener('mouseleave',resetHero)
    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
      heroGrid?.removeEventListener('mousemove',handleHeroMove)
      heroGrid?.removeEventListener('mouseleave',resetHero)
      ctx.revert()
    }
  },[])

  const go=id => {setMenu(false);document.getElementById(id.toLowerCase())?.scrollIntoView({behavior:'smooth'})}
  const nav=['About','Experience','Education','Projects','Skills','Contact']

  return <div className="site-shell">
    <motion.div className="scroll-progress" style={{scaleX}} />
    <header className="nav">
      <button className="brand" onClick={()=>go('Home')} aria-label="Back to home"><span>AH</span><i /></button>
      <nav className="desktop-nav">{nav.map((n,i)=><button key={n} onClick={()=>go(n)}><span>0{i+1}</span>{n}</button>)}</nav>
      <button className="menu-button" onClick={()=>setMenu(true)} aria-label="Open menu"><Menu size={22}/></button>
    </header>
    {menu && <motion.div className="mobile-menu" initial={{x:'100%'}} animate={{x:0}} transition={{duration:.45,ease:[.22,1,.36,1]}}>
      <button className="menu-close" onClick={()=>setMenu(false)} aria-label="Close menu"><X/></button>
      {nav.map((n,i)=><button key={n} onClick={()=>go(n)}><span>0{i+1}</span>{n}</button>)}
    </motion.div>}

    <main>
      <section className="hero" id="home">
        <div className="hero-grid">
          <Reveal className="hero-copy" delay={.1}>
            <div className="availability"><span/>Available for opportunities</div>
            <p className="eyebrow">React Developer / Front-End Engineer</p>
            <h1 className="hero-name" aria-label="Ayman Hossam">
              {'AYMAN'.split('').map((c,i)=><span className="char" key={i}>{c}</span>)}
              <br/><em>{'HOSSAM'.split('').map((c,i)=><span className="char" key={i}>{c}</span>)}</em>
            </h1>
            <div className="hero-footer">
              <p>I build fast, responsive and memorable digital experiences with clean code and thoughtful interaction.</p>
              <div className="hero-actions">
                <a className="download-button" href="/Ayman_Hossam_Full_Stack_CV.pdf" download>Download CV <ArrowDown size={16}/></a>
                <button className="circle-button" onClick={()=>go('Projects')} aria-label="Explore projects"><ArrowDown size={20}/></button>
              </div>
            </div>
            <div className="profile-links" aria-label="Professional profiles">
              <a href="https://github.com/aymanhossam55" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a>
              <a href="https://www.linkedin.com/in/ayman-hossam/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14}/></a>
            </div>
          </Reveal>
          <motion.div className="portrait-wrap" initial={{opacity:0,scale:.82,rotate:3}} animate={{opacity:1,scale:1,rotate:0}} transition={{duration:1.2,delay:.15,ease:[.22,1,.36,1]}}>
            <div className="portrait-ring ring-one"/>
            <div className="portrait-ring ring-two"/>
            <div className="portrait-glow"/>
            <div className="portrait-frame"><div className="portrait-code"><span>&lt;developer&gt;</span><div className="code-window"><i/><i/><i/></div><strong>AH</strong><small>React.js</small><span>&lt;/developer&gt;</span></div></div>
            <motion.div className="floating-badge" animate={{y:[0,-12,0],rotate:[-4,2,-4]}} transition={{duration:4,repeat:Infinity,ease:'easeInOut'}}><span>2+</span><small>Years of<br/>experience</small></motion.div>
          </motion.div>
        </div>
      </section>

      <section className="marquee"><div className="marquee-track">{[0,1].map(x=><div key={x}><span>REACT</span><b>✦</b><span>TYPESCRIPT</span><b>✦</b><span>NODE.JS</span><b>✦</b><span>MONGODB</span><b>✦</b><span>CREATIVE DEVELOPMENT</span><b>✦</b></div>)}</div></section>

      <section className="section about" id="about">
        <Reveal className="section-index"><span>01</span><p>About me</p></Reveal>
        <Reveal className="about-main"><h2>Turning ideas into <em>digital reality.</em></h2><div className="about-body"><p className="lead">Full-stack developer with 2 years of front-end experience.</p><p>I build responsive web applications and user-focused digital experiences. My work combines React.js, JavaScript, TypeScript, Node.js, Express.js and MongoDB with a focus on reusable components, maintainable code and practical problem-solving.</p><a className="text-link" href="mailto:aymanhossam669@gmail.com">Let's work together <ArrowUpRight size={17}/></a></div></Reveal>
      </section>

      <section className="section experience" id="experience">
        <Reveal className="section-heading"><div className="section-index"><span>02</span><p>Experience</p></div><h2>Where I've <em>grown.</em></h2></Reveal>
        <div className="experience-list">{experience.map((e,i)=><Reveal className="experience-row" key={e.role} delay={i*.08}><div className="experience-period"><BriefcaseBusiness size={18}/><span>{e.period}</span></div><div className="experience-info"><h3>{e.role}</h3><p className="company">{e.company}</p><p className="location"><MapPin size={14}/>{e.location}</p><ul>{e.points.map(p=><li key={p}>{p}</li>)}</ul></div></Reveal>)}</div>
      </section>

      <section className="section credentials" id="education">
        <Reveal className="credentials-grid">
          <div className="education-card">
            <div className="section-index"><span>03</span><p>Education</p></div>
            <p className="credential-period">Oct 2021 — Jun 2025</p>
            <h2>Computer Science</h2>
            <p>Culture And Science City<br/>6 October, Egypt</p>
          </div>
          <div className="certificate-card">
            <p className="eyebrow">Certificates</p>
            <ul>{certificates.map((certificate,i)=>(
              <li key={certificate.name}>
                <span>0{i+1}</span>
                {certificate.url ? (
                  <a href={certificate.url} target="_blank" rel="noreferrer" className="certificate-link">
                    <span className="certificate-name">{certificate.name}</span>
                    <span className="certificate-action">View certificate <ArrowUpRight size={14}/></span>
                  </a>
                ) : certificate.name}
              </li>
            ))}</ul>
          </div>
        </Reveal>
      </section>

      <section className="section projects" id="projects">
        <Reveal className="section-heading"><div className="section-index"><span>04</span><p>Selected work</p></div><h2>Projects with <em>purpose.</em></h2></Reveal>
        <div className="project-grid">{projects.map((p,i)=><ProjectCard p={p} i={i} key={p.title}/>)}</div>
      </section>

      <section className="section skills" id="skills">
        <Reveal className="section-heading"><div className="section-index"><span>05</span><p>Capabilities</p></div><h2>Tools I build <em>with.</em></h2></Reveal>
        <div className="skills-grid">{skillGroups.map((g,i)=><Reveal className="skill-group" key={g.label} delay={i*.07}><span>0{i+1}</span><h3>{g.label}</h3><ul>{g.skills.map(s=><li key={s}>{s}</li>)}</ul></Reveal>)}</div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-glow"/>
        <Reveal><p className="eyebrow">Have a project in mind?</p><h2>LET'S CREATE<br/><em>SOMETHING GREAT.</em></h2></Reveal>
        <Reveal className="contact-actions" delay={.15}>
          <a className="contact-button" href="mailto:aymanhossam669@gmail.com"><Mail size={19}/>Start a conversation<ArrowUpRight size={19}/></a>
          <div className="contact-details">
            <a href="tel:+201007508372"><Phone size={16}/>01007508372</a>
            <a href="mailto:aymanhossam669@gmail.com"><Mail size={16}/>aymanhossam669@gmail.com</a>
            <span><MapPin size={16}/>Giza, Egypt</span>
          </div>
          <div className="contact-socials">
            <a href="https://www.linkedin.com/in/ayman-hossam/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14}/></a>
            <a href="https://github.com/aymanhossam55" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a>
          </div>
        </Reveal>
      </section>
    </main>

    <footer>
      <button className="brand footer-brand" onClick={()=>go('Home')} aria-label="Back to home"><span>AH</span><i/></button>
      <p>© 2026 Ayman Hossam</p>
      <div className="socials">
        <a href="https://github.com/aymanhossam55" target="_blank" rel="noreferrer" aria-label="GitHub">GH</a>
        <a href="https://www.linkedin.com/in/ayman-hossam/" target="_blank" rel="noreferrer" aria-label="LinkedIn">LI</a>
        <a href="mailto:aymanhossam669@gmail.com" aria-label="Email"><Mail size={18}/></a>
      </div>
    </footer>
  </div>
}
