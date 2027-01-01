import {useState,useRef,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowDown,ArrowUpRight,Menu,X,GitPullRequest,GitMerge} from 'lucide-react'
import {Blocks} from './Blocks'
import {projects,categories,type Project,type Pair} from './projects'
import '@fontsource-variable/inter'
import 'pretendard/dist/web/variable/pretendardvariable.css'
import './style.css'

const nav=['Home','Projects','About','Skills','Background','Contact']
const profiles=['TereBin','ChanLee420']
function Github(){
 return <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.55v-2.14c-3.21.7-3.88-1.36-3.88-1.36-.52-1.34-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.42.36.78 1.06.78 2.14v3.16c0 .31.21.67.8.55A11.5 11.5 0 0 0 12 .7Z"/></svg>
}
function ProjectIcon({project,size}:{project:Project,size:number}){
 const [failed,setFailed]=useState(false)
 if(!project.logo||failed)return <project.icon size={size} strokeWidth={size===32?1.45:2}/>
 return <img className="projectLogo" src={project.logo} alt="" width={size+8} height={size+8} onError={()=>setFailed(true)}/>
}
function Screens({images,l}:{images:NonNullable<Project['screens']>,l:number}){
 const viewer=useRef<HTMLDialogElement>(null)
 const [current,setCurrent]=useState(0)
 const [full,setFull]=useState(false)
 const image=images[current]
 const caption=(screen:typeof image)=><>{screen.caption[l]}
  {screen.masked&&<em className="maskNote">{screen.masked[l]}</em>}
 </>

 return <>
  <h3>{l?'Gallery':'갤러리'}</h3>
  <div className="screens">
   {images.map((screen,i)=><button key={screen.file} aria-haspopup="dialog" onClick={()=>{
    setCurrent(i);setFull(false);viewer.current?.showModal()
   }}>
    <img loading="lazy" src={screen.file} alt={screen.alt[l]}/>
    {caption(screen)}
   </button>)}
  </div>
  <dialog className="viewer" ref={viewer} aria-labelledby="screenTitle" onClick={e=>{
   if(e.target===viewer.current)viewer.current.close()
  }}>
   <div className="viewerBar">
    <span id="screenTitle">{caption(image)}</span>
    <button aria-pressed={full} onClick={()=>setFull(!full)}>{full?(l?'Fit':'맞춤'):(l?'Actual size':'원본 크기')}</button>
    <button autoFocus aria-label={l?'Close image':'이미지 닫기'} onClick={()=>viewer.current?.close()}><X/></button>
   </div>
   <div className="imagePane" key={current+String(full)} tabIndex={0}>
    <img className={full?'full':''} src={image.file} alt={image.alt[l]}/>
   </div>
  </dialog>
 </>
}
function App(){
 const [l,language]=useState(localStorage.lang==='en'?1:0)
 const [filter,setFilter]=useState(0)
 const [item,select]=useState<Project>()
 const [open,toggle]=useState(false)
 const [active,setActive]=useState('Home')
 const modal=useRef<HTMLDialogElement>(null)
 const local=(value:string|Pair)=>typeof value==='string'?value:value[l]
 const t=(ko:string,en:string)=>l?en:ko
 useEffect(()=>{document.documentElement.lang=localStorage.lang=t('ko','en')},[l])
 useEffect(()=>{
   function update(){
    const current=nav.filter(id=>document.getElementById(id)!.getBoundingClientRect().top<130).pop()
    setActive(window.scrollY+innerHeight>=document.documentElement.scrollHeight-2?'Contact':current||'Home')
   }
   update();window.addEventListener('scroll',update)
   return ()=>window.removeEventListener('scroll',update)
 },[filter])
 return <>
 <header><div className="wrap flex items-center justify-between">
 <a className="logo" href="#Home" onClick={()=>toggle(false)}>CL.</a>
 <nav className={open?'shown':''}>{nav.map(n=><a key={n} className={active===n?'active':''} href={'#'+n} onClick={()=>toggle(false)}>{n}</a>)}</nav>
 <div className="flex items-center gap-4">
 <div className="lang">{['KO','EN'].map((s,i)=><button key={s} aria-pressed={l===i} onClick={()=>language(i)}>{s}</button>)}</div>
 <button className="md:hidden" aria-label={t('메뉴','Menu')} aria-expanded={open} onClick={()=>toggle(!open)}>{open?<X/>:<Menu/>}</button>
 </div></div></header>
 <main className="wrap">
 <section id="Home"><div>
 <div className="eyebrow">Game & Software Developer</div>
 <h1>Chan Lee</h1>
 <p>{t('기획과 구현을 함께 고민하는 개발자입니다.','I design and build games and software.')}<br/>{t('게임을 만들고, 방송과 행사 현장의 불편을 해결합니다.','My tools help streamers and event staff in their daily work.')}</p>
 <div className="flex gap-3 mt-8">
 <a className="btn primary" href="#Projects">{t('프로젝트 보기','View projects')}<ArrowDown size={17}/></a>
 <a className="btn" href="#Contact"><Github/> GitHub</a>
 </div></div><Blocks/></section>
 <section id="Projects">
 <div className="projectHead"><h2>Projects <sup>{String(projects.filter(p=>!filter||p.category===filter).length).padStart(2,'0')}</sup></h2>
 <div className="filters">{categories.map((c,i)=><button key={i} aria-pressed={filter===i} onClick={()=>setFilter(i)}>{c[l]}</button>)}</div></div>
 {projects.filter(p=>!filter||p.category===filter).map(p=>
 <button key={p.name} className="row" onClick={()=>{select(p);modal.current?.showModal();modal.current?.scrollTo(0,0)}}>
 <span className="tile"><ProjectIcon project={p} size={32}/></span>
 <span><span className="period">{local(p.period)} · {p.status[l]}</span><strong>{p.name}</strong><span className="summary">{p.summary[l]}</span>
 {p.stats&&<span className="stats"><GitPullRequest size={15}/>{p.stats[0]} PRs <GitMerge size={15}/>{p.stats[1]} merged</span>}</span>
 <span className="tags">{p.tags.map(tag=><span key={tag}>{tag}</span>)}</span><ArrowUpRight className="arrow" size={23}/>
 </button>)}</section>
 <section id="About" className="info"><h2>About</h2><div>
 <p>{t('서강대학교에서 아트&테크놀로지와 컴퓨터공학을 복수전공했습니다. 게임을 만들 때는 기획 의도가 실제 플레이로 어떻게 이어지는지, 도구를 만들 때는 사용자가 어느 단계에서 막히는지 살핍니다.','I studied Art & Technology and Computer Science at Sogang University. In games, I look at how design decisions translate into play. In tools, I watch where people get stuck.')}</p>
 <p className="mt-4">{t('방송을 하며 반복하던 공지 작업은 알림 봇으로, 행사장에서 쓰던 종이 명부는 키오스크로 바꿨습니다. 직접 배포한 뒤에도 사용자와 대화하며 다음에 고칠 부분을 찾습니다.','I turned repetitive stream announcements into a bot and paper check-in logs into a kiosk. After release, I talk to the people using these tools to decide what to change next.')}</p></div></section>
 <section id="Skills" className="info"><h2>Skills</h2><div className="entries">
 {[
 [t('독립 프로젝트 개발','Independent development'),'Python · Unity · Unreal Engine · Blueprint'],
 [t('기본 기능 구현과 도구 활용','Hands-on fundamentals'),'C · C++ · C# · OAuth 2.0 · GitHub'],
 [t('기존 코드 수정과 배포','Editing and deployment'),'HTML · CSS · Git · GitHub Pages'],
 [t('기초 학습','Foundational study'),t('Java · 학부 과정에서 SQL과 데이터베이스 기초 학습','Java · Undergraduate coursework in SQL and database fundamentals')],
 [t('데이터 분석과 업무 도구','Research and office tools'),t('Excel과 RStudio로 연구 데이터 분석 · Excel, Word, PowerPoint 기본 기능 활용','Research data analysis with Excel and RStudio · Basic use of Excel, Word and PowerPoint')],
 [t('영어','English'),t('TOEIC 980/990 (2026.01) · 2011~2012년 호주 거주 · 영어 회화 및 청취 가능','TOEIC 980/990 (Jan 2026) · Lived in Australia from 2011 to 2012 · Conversational speaking and listening')],
 [t('직접 구현한 실시간 통신','Communication code I wrote'),t('C# TCP로 Twitch IRC 채팅 수신, Python Socket.IO로 치지직 채팅 수신, 표준 출력으로 Python과 Unity 연결','Twitch IRC over TCP in C#, CHZZK chat with Python Socket.IO, and Python to Unity messaging over standard output.')],
 [t('AI 중심 구현 경험','Primarily AI-written implementations'),'TypeScript · React · Next.js · Cloudflare Workers · .NET · GitHub Actions · OBS Studio'],
 [t('AI 활용 경험','Experience with AI'),t('2025년에는 직접 코딩하며 ChatGPT와 Gemini에 개별 질문을 했습니다. 2026년 교통 시뮬레이션에서는 직접 작성한 상태 머신의 검증과 계산, 세부 조정에 Codex를 썼습니다. Factory Space에서는 기획과 UI 디자인, 파트 리딩, 개발, QA를 병행해 후반에는 Codex 구현 비중을 높이고 코드 확인과 테스트에 집중했습니다.','In 2025 I wrote my own code and asked ChatGPT and Gemini specific questions. In 2026 I used Codex to check calculations and fine-tune my traffic simulation state machine. Balancing planning, UI design, leadership, development and QA on Factory Space, I delegated more implementation to Codex and focused on review and testing late in the project.')],
 [t('현재 작업 방식','Current workflow'),t('요구사항과 설계 방향을 정하고 AI가 제안한 구현안을 검토·수정합니다. 확정한 방향으로 구현한 뒤 실제 사용 흐름을 테스트하고 유지보수합니다. 익숙하지 않은 언어의 코드와 예외 처리, 보안은 동작 테스트 외에 추가 검토가 필요할 수 있습니다.','I set requirements and design direction, then review and revise AI proposals. After implementation, I test real workflows and maintain the software. Unfamiliar languages, error handling and security may require additional review beyond functional testing.')]
 ].map(([a,b])=><div key={a}><b>{a}</b><p>{b}</p></div>)}
 <a className="underline underline-offset-4" href="https://github.com/TereBin/Discord_Translation_Bot" target="_blank" rel="noreferrer">{t('다른 Python 작업 · Discord 번역 봇','More Python work · Discord Translation Bot')} ↗</a></div></section>
 <section id="Background" className="info"><h2>Background</h2><div className="entries">
 {[
 ['2026.01.12 – 2026.07.09',t('원티드 AI Agent & 언리얼 개발자 협업과정 3기 수료','Wanted AI Agent & Unreal Developer Collaboration · Cohort 3'),t('매월 팀 프로젝트에 참여했습니다. 첫 과제는 NLS_Dishonored, 최종 과제는 Factory Space였습니다. 중간 과제로 교통 시뮬레이션 등을 다뤘습니다.','Monthly team projects included NLS_Dishonored, a traffic simulation and the Factory Space capstone.')],
 ['2019.03 – 2026.02',t('서강대학교 졸업','Sogang University · Graduated'),t('1전공 아트&테크놀로지(예술공학사) · 2전공 컴퓨터공학(공학사) 복수전공','Double major in Art & Technology and Computer Science · Two bachelor’s degrees')],
 ['2022 –',t('코스앤코믹페스티벌 운영 스태프','Cos & Comic Festival staff'),t('짐보관 현장 운영과 접수 시스템 기획·테스트','Storage counter operations, kiosk planning and testing')],
 ['2019.12 –',t('인터넷 방송','Livestreaming'),t('방송 알림 자동화와 OBS 도구 기획의 출발점','The starting point for my notification service and OBS tools')]
 ].map(([date,title,body])=><div key={date}><span className="period">{date}</span><b>{title}</b><p>{body}</p></div>)}</div></section>
 <section id="Contact" className="info"><h2>Contact</h2><div className="flex flex-wrap gap-3">{profiles.map(id=><a className="btn" key={id} href={'https://github.com/'+id} target="_blank" rel="noreferrer"><Github/>{id}<ArrowUpRight size={16}/></a>)}</div></section>
 <footer>© Chan Lee <a href="#Home">{t('맨 위로','Back to top')} ↑</a></footer>
 </main>
 <dialog ref={modal} aria-labelledby="detail" onClick={e=>{if(e.target===modal.current)modal.current.close()}}>
 {item&&<article key={item.name}>
 <div className="dialogBar"><ProjectIcon project={item} size={26}/><span>{categories[item.category][l]} · {item.status[l]}</span><button autoFocus aria-label={t('닫기','Close')} onClick={()=>modal.current?.close()}><X/></button></div>
 <h2 id="detail">{item.name}</h2><p className="lead">{item.summary[l]}</p>
 <dl>{[[t('개발 기간','Development'),local(item.period)],[t('구성','Team'),item.team[l]],[t('담당 역할','Role'),item.role[l]],[t('코드 작성','Code authorship'),item.ai[l]],[t('기술','Stack'),item.tags.join(' · ')]].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
 {item.screens&&<Screens images={item.screens} l={l}/>}
 <h3>{t('개발 과정','Development notes')}</h3>
 <ul>{item.story.map(line=><li key={line[0]}>{line[l]}</li>)}</ul>
 {item.parts?.map(part=><details key={part.name}><summary>{part.name} <small>{part.date}</small></summary><p>{part.body[l]}</p>
 {part.repo&&<a href={'https://github.com/TereBin/'+part.repo} target="_blank" rel="noreferrer">{t('소스','Source')} ↗</a>}
 {part.release&&<a className="ml-4" href={'https://github.com/TereBin/'+part.release} target="_blank" rel="noreferrer">{t('배포','Releases')} ↗</a>}</details>)}
 <h3>{t('결과','Outcome')}</h3><p>{item.outcome[l]}</p>
 {item.links&&<div className="flex gap-4 flex-wrap mt-6">{item.links.map(([title,url])=><a key={url} href={url} target="_blank" rel="noreferrer">{local(title)} ↗</a>)}</div>}
 </article>}</dialog>
 </>
}
createRoot(document.getElementById('root')!).render(<App/>)
