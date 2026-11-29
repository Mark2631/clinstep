"use client";

import { useMemo, useState, useSyncExternalStore } from "react";

type Course = {
  id: string; title: string; category: string; level: string; duration: string;
  description: string; lessons: string[]; videoId?: string; videoTitle?: string;
  source: string; sourceUrl: string; status: "Available" | "Coming soon" | "External resource";
  kind: "Video course" | "Guided study";
};
const courses: Course[] = [
  { id:"hand-hygiene", title:"Hand hygiene in healthcare", category:"Infection prevention", level:"Foundations", duration:"25 min", description:"Understand why hand hygiene matters, when it is required and the difference between handwashing and alcohol-based handrub.", lessons:["Why clean hands matter","The five moments for hand hygiene","Handrub: technique and timing","Handwashing: technique and timing","Knowledge check"], videoId:"ZnSjFr6J9HI", videoTitle:"WHO: How to handrub? With alcohol-based formulation", source:"World Health Organization", sourceUrl:"https://www.who.int/teams/integrated-health-services/infection-prevention-control/hand-hygiene/training-tools", status:"Available", kind:"Video course" },
  { id:"handwashing", title:"Handwashing with soap and water", category:"Infection prevention", level:"Foundations", duration:"20 min", description:"Follow the WHO demonstration and study why washing with soap and water is important when hands are visibly soiled.", lessons:["Why handwashing matters","The WHO handwashing demonstration","Key stages in the handwashing sequence","Knowledge check"], videoId:"3PmVJQUCm4E", videoTitle:"WHO: How to handwash? With soap and water", source:"World Health Organization", sourceUrl:"https://www.who.int/teams/integrated-health-services/infection-prevention-control/hand-hygiene/training-tools", status:"Available", kind:"Video course" },
  { id:"five-moments", title:"The five moments for hand hygiene", category:"Infection prevention", level:"Interactive resource", duration:"10 min", description:"Test your understanding of the WHO five moments through a free interactive learning game.", lessons:["WHO interactive game"], source:"WHO Academy and WHO IPC", sourceUrl:"https://5mgame.lxp.academy.who.int/", status:"External resource", kind:"Guided study" },
  { id:"patient-safety", title:"Foundations of patient safety", category:"Patient safety", level:"Foundations", duration:"30 min", description:"Explore safety culture, speaking up, situational awareness and the role of clear communication in safer care.", lessons:["What patient safety means","Human factors and everyday care","Speaking up about concerns","Learning from incidents"], source:"WHO Patient Safety", sourceUrl:"https://www.who.int/teams/integrated-health-services/patient-safety", status:"Coming soon", kind:"Guided study" },
  { id:"clinical-communication", title:"Communication in clinical settings", category:"Clinical communication", level:"Foundations", duration:"20 min", description:"Build a foundation in listening, clarification, structured handover and respectful communication.", lessons:["Listening with purpose","Clarifying uncertainty","Structured handover","Communicating with empathy"], source:"ClinStep learning team", sourceUrl:"https://www.who.int/teams/integrated-health-services/patient-safety", status:"Coming soon", kind:"Guided study" },
  { id:"vital-signs", title:"Introduction to vital signs", category:"Patient assessment", level:"Foundations", duration:"35 min", description:"A learning route covering the purpose of vital signs, factors that influence observations and why local protocols matter.", lessons:["Why observations matter","Temperature and pulse: concepts","Respiration and blood pressure: concepts","Recording and escalation"], source:"For educator review", sourceUrl:"https://www.nice.org.uk/guidance", status:"Coming soon", kind:"Guided study" },
  { id:"infection-control", title:"Standard precautions", category:"Infection prevention", level:"Foundations", duration:"40 min", description:"An introduction to standard precautions and the role of infection prevention in routine healthcare.", lessons:["Principles of standard precautions","Hand hygiene and PPE","Environmental cleaning","Safe handling of equipment"], source:"WHO IPC resources", sourceUrl:"https://www.who.int/teams/integrated-health-services/infection-prevention-control/ipc-training-resources", status:"Coming soon", kind:"Guided study" },
  { id:"clinical-learning", title:"Preparing for the skills laboratory", category:"Study skills", level:"Starter", duration:"15 min", description:"Plan a purposeful practice session, set learning goals and make the most of educator feedback.", lessons:["Set a clear learning goal","Prepare questions","Use feedback","Reflect after practice"], source:"ClinStep learning team", sourceUrl:"https://www.who.int/publications/i/item/simulation-training-in-nursing-and-midwifery-education", status:"Coming soon", kind:"Guided study" }
];
const categories = ["All courses","Infection prevention","Patient safety","Clinical communication","Patient assessment","Study skills"];
type Progress = { completed: string[]; lastCourse: string | null; lastLesson: number };
const EMPTY: Progress = { completed: [], lastCourse: null, lastLesson: 0 };
const KEY = "clinstep-learning-v2";
function readProgress(): string { return typeof window === "undefined" ? "" : window.localStorage.getItem(KEY) || ""; }
function subscribe(cb:()=>void){ window.addEventListener("storage",cb); window.addEventListener("clinstep-change",cb); return ()=>{window.removeEventListener("storage",cb);window.removeEventListener("clinstep-change",cb)}; }
function parseProgress(raw:string):Progress { try { const p=JSON.parse(raw); return {completed:Array.isArray(p.completed)?p.completed:[],lastCourse:p.lastCourse||null,lastLesson:Number.isInteger(p.lastLesson)?Math.max(0,p.lastLesson):0}; } catch { return EMPTY; } }
function saveProgress(p:Progress){window.localStorage.setItem(KEY,JSON.stringify(p));window.dispatchEvent(new Event("clinstep-change"));}
function Mark(){return <svg className="brand-symbol" viewBox="0 0 40 40" aria-hidden="true"><path d="M5 8h13v9h8v8h9v10H5z" fill="currentColor"/><path d="M11 14h7m-1 9h9m-1 8h8" stroke="#fff" strokeWidth="2.4" strokeLinecap="round"/></svg>}
function Arrow(){return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>}
function Clock(){return <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.2" fill="none" stroke="currentColor" strokeWidth="1.4"/><path d="M10 5.8v4.5l3 1.8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>}
function SearchIcon(){return <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>}
type Screen = "home" | "catalogue" | "my-learning";
export default function Home(){
  const [screen,setScreen]=useState<Screen>("home");
  const [category,setCategory]=useState("All courses");
  const [query,setQuery]=useState("");
  const [courseId,setCourseId]=useState<string|null>(null);
  const [lesson,setLesson]=useState(0);
  const [mobileNav,setMobileNav]=useState(false);
  const raw=useSyncExternalStore(subscribe,readProgress,()=> "");
  const progress=useMemo(()=>parseProgress(raw),[raw]);
  const active=courses.find(c=>c.id===courseId)||null;
  const available=courses.filter(c=>c.status==="Available");
  const filtered=courses.filter(c=>(category==="All courses"||c.category===category)&&(c.title+" "+c.category+" "+c.description).toLowerCase().includes(query.toLowerCase()));
  const completed=progress.completed.length;
  function openCourse(c:Course){if(c.status!=="Available")return;const start=progress.lastCourse===c.id?Math.min(progress.lastLesson,c.lessons.length-1):0;setCourseId(c.id);setLesson(start);saveProgress({...progress,lastCourse:c.id,lastLesson:start});setMobileNav(false);}
  function finishLesson(nextLesson:number){if(!active)return;const done=[...new Set([...progress.completed,active.id+":"+lesson])];saveProgress({...progress,completed:done,lastCourse:active.id,lastLesson:nextLesson});if(nextLesson<active.lessons.length)setLesson(nextLesson);}
  function go(screenName:Screen){setScreen(screenName);setCourseId(null);setMobileNav(false);}
  return <div className="app-shell">
    <aside className={"sidebar "+(mobileNav?"sidebar-open":"")}>
      <button className="brand" onClick={()=>go("home")}><Mark/><span>clin<span>step</span></span></button>
      <div className="side-caption">YOUR LEARNING</div>
      <nav className="side-nav">
        <button className={screen==="home"&&!active?"selected":""} onClick={()=>go("home")}><span className="nav-glyph">⌂</span>Home</button>
        <button className={screen==="catalogue"&&!active?"selected":""} onClick={()=>go("catalogue")}><span className="nav-glyph">▤</span>Explore courses</button>
        <button className={screen==="my-learning"&&!active?"selected":""} onClick={()=>go("my-learning")}><span className="nav-glyph">◷</span>My learning</button>
      </nav>
      <div className="side-bottom"><div className="side-rule"/><div className="access-note"><span className="access-dot"/> Free to learn</div><p>Study at your pace. Practise with purpose.</p><small>ClinStep · Learning edition</small></div>
    </aside>
    <main className="main-area">
      <header className="topbar">
        <button className="mobile-toggle" onClick={()=>setMobileNav(!mobileNav)} aria-label="Open menu">☰</button>
        <div className="top-search"><SearchIcon/><input value={query} onChange={e=>{setQuery(e.target.value);if(e.target.value)setScreen("catalogue")}} placeholder="What would you like to learn?" aria-label="Search courses"/></div>
        <div className="top-actions"><button onClick={()=>go("my-learning")}>My learning</button></div>
      </header>
      <div className="page-wrap">
        {active ? <CourseRoom course={active} lesson={lesson} completed={progress.completed} onSelectLesson={(n)=>{setLesson(n);saveProgress({...progress,lastCourse:active.id,lastLesson:n});}} onComplete={finishLesson} onBack={()=>setCourseId(null)}/> :
        screen==="home" ? <HomeFeed onOpen={openCourse} onBrowse={()=>go("catalogue")} onCategory={(c)=>{setCategory(c);go("catalogue")}}/> :
        screen==="catalogue" ? <section className="catalogue-page">
          <div className="page-intro"><div className="overline">THE CLINSTEP LIBRARY</div><h1>Find your next lesson.</h1><p>Short courses and guided study routes for healthcare students.</p></div>
          <div className="category-tabs">{categories.map(c=><button key={c} className={category===c?"active-tab":""} onClick={()=>setCategory(c)}>{c}</button>)}</div>
          <div className="catalogue-count">{filtered.length} courses <span>Free access · Self-paced</span></div>
          {filtered.length?<div className="course-grid">{filtered.map(c=><CourseCard key={c.id} course={c} onOpen={openCourse}/>)}</div>:<div className="empty-learning"><h3>No matching courses.</h3><p>Try a different search or return to the full library.</p><button className="text-link" onClick={()=>{setQuery("");setCategory("All courses")}}>Clear search and filters <Arrow/></button></div>}
        </section> :
        <section className="my-page"><div className="page-intro"><div className="overline">YOUR SPACE</div><h1>My learning</h1><p>Pick up where you left off and keep track of lessons completed on this device.</p></div><div className="learning-summary"><div><span>Lessons completed</span><b>{completed}</b></div><div><span>Courses available</span><b>{available.length}</b></div><div><span>Access</span><b>Open</b></div></div><h2 className="section-title">Continue learning</h2>{progress.lastCourse&&courses.find(c=>c.id===progress.lastCourse)?<CourseCard course={courses.find(c=>c.id===progress.lastCourse)!} onOpen={openCourse}/>:<div className="empty-learning"><h3>Your learning starts here.</h3><p>Choose a course from the library to begin building your study history.</p><button className="text-link" onClick={()=>go("catalogue")}>Explore courses <Arrow/></button></div>}<h2 className="section-title">All courses</h2><div className="course-grid">{courses.map(c=><CourseCard key={c.id} course={c} onOpen={openCourse}/>)}</div></section>}
      </div>
      <footer className="site-footer"><span>ClinStep</span><span>Independent learning. Supervised practice. Better preparation.</span><a href="https://www.who.int/teams/integrated-health-services/infection-prevention-control/ipc-training-resources" target="_blank" rel="noreferrer">Learning resources ↗</a></footer>
    </main>
  </div>
}
function HomeFeed({onOpen,onBrowse,onCategory}:{onOpen:(c:Course)=>void;onBrowse:()=>void;onCategory:(c:string)=>void}){
 const featured=courses[0];
 return <section className="home-feed">
  <div className="welcome-line"><div><div className="overline">YOUR NEXT STEP STARTS HERE</div><h1>Learn the skill.<br/><em>Understand the why.</em></h1><p>Practical learning for the moments that matter in healthcare.</p></div><div className="welcome-aside"><span className="aside-number">01</span><span>Learn with intention<br/>Practise with guidance</span></div></div>
  <div className="feature-banner"><div className="feature-image"><div className="feature-label">FEATURED COURSE</div><div className="feature-illustration"><div className="hand-shape">✳</div><span>WHO VIDEO LESSON</span></div></div><div className="feature-details"><div className="course-meta">INFECTION PREVENTION <span>·</span> FOUNDATIONS</div><h2>Hand hygiene<br/>in healthcare</h2><p>Know when to clean your hands, understand the five moments and learn the difference between handrub and handwashing.</p><div className="feature-facts"><span><Clock/> 25 min</span><span>5 lessons</span><span>WHO video</span></div><button className="solid-button" onClick={()=>onOpen(featured)}>Start this course <Arrow/></button></div></div>
  <div className="section-row"><div><div className="overline">BROWSE BY SUBJECT</div><h2>What are you studying today?</h2></div><button className="text-link" onClick={onBrowse}>View all courses <Arrow/></button></div>
  <div className="subject-grid">{categories.slice(1).map((c,i)=><button key={c} onClick={()=>onCategory(c)} className="subject-card"><span className={"subject-index index-"+i}>0{i+1}</span><b>{c}</b><span className="subject-arrow">↗</span></button>)}</div>
  <div className="section-row course-section-head"><div><div className="overline">PICK UP SOMETHING NEW</div><h2>Courses to get you started</h2></div><button className="text-link" onClick={onBrowse}>Explore library <Arrow/></button></div>
  <div className="course-grid">{courses.slice(0,3).map(c=><CourseCard key={c.id} course={c} onOpen={onOpen}/>)}</div>
  <div className="editorial-note"><div className="note-mark">“</div><div><b>Good practice starts with good preparation.</b><p>Use digital learning to build understanding. Develop hands-on ability with your educators, skills-lab team and clinical supervisors.</p></div></div>
 </section>
}
function CourseCard({course,onOpen}:{course:Course;onOpen:(c:Course)=>void}){
 return <article className="course-card">
  <button className={"course-art art-"+(course.id==="hand-hygiene"?"hands":course.id==="patient-safety"?"safety":course.id==="clinical-communication"?"talk":course.id==="vital-signs"?"vitals":"study")} onClick={()=>onOpen(course)} disabled={course.status!=="Available"} aria-label={"Open "+course.title}><span>{course.category}</span><b>{course.id==="hand-hygiene"?"Clean hands.":course.id==="patient-safety"?"Safer care.":course.id==="clinical-communication"?"Clear words.":course.id==="vital-signs"?"Observe well.":"Keep learning."}</b><i>{course.id==="hand-hygiene"?"✳":course.id==="patient-safety"?"＋":course.id==="clinical-communication"?"“":course.id==="vital-signs"?"⌁":"↗"}</i></button>
  <div className="course-card-body"><div className="course-card-meta">{course.category} <span>·</span> {course.level}</div><h3>{course.title}</h3><p>{course.description}</p><div className="card-bottom"><span><Clock/> {course.duration}</span><span className={course.status==="Available"?"status-live":"status-soon"}>{course.status}</span></div>{course.status==="Available"?<button className="card-open" onClick={()=>onOpen(course)}>View course <Arrow/></button>:<a className="card-open source-open" href={course.sourceUrl} target="_blank" rel="noreferrer">{course.status==="External resource"?"Open WHO resource ↗":"Study external source ↗"}</a>}</div>
 </article>
}
function CourseRoom({course,lesson,onSelectLesson,completed,onComplete,onBack}:{course:Course;lesson:number;onSelectLesson:(n:number)=>void;completed:string[];onComplete:(nextLesson:number)=>void;onBack:()=>void}){
 const [answer,setAnswer]=useState<number|null>(null);const [checked,setChecked]=useState(false);
 const done=course.lessons.filter((_,i)=>completed.includes(course.id+":"+i)).length;
 const last=lesson===course.lessons.length-1;
 return <section className="course-room">
  <button className="back-link" onClick={onBack}>← Course library</button>
  <div className="course-room-head"><div><div className="course-meta">{course.category.toUpperCase()} <span>·</span> {course.level.toUpperCase()}</div><h1>{course.title}</h1><p>{course.description}</p></div><div className="course-progress"><b>{Math.round(done/course.lessons.length*100)}%</b><span>course progress</span></div></div>
  <div className="room-layout"><aside className="lesson-outline"><div className="outline-top"><b>COURSE CONTENT</b><span>{done}/{course.lessons.length}</span></div><div className="outline-track"><i style={{width:(done/course.lessons.length*100)+"%"}}/></div>{course.lessons.map((t,i)=><button key={t} className={lesson===i?"lesson-current":""} onClick={()=>{onSelectLesson(i);setAnswer(null);setChecked(false)}}><span className="lesson-index">{completed.includes(course.id+":"+i)?"✓":String(i+1).padStart(2,"0")}</span><span>{t}</span></button>)}</aside>
   <article className="lesson-content">
    <div className="lesson-heading"><span>LESSON {String(lesson+1).padStart(2,"0")} OF {String(course.lessons.length).padStart(2,"0")}</span><span><Clock/> {course.duration}</span></div>
    <h2>{course.lessons[lesson]}</h2>
    {lesson===0&&course.videoId?<div className="video-frame"><iframe src={"https://www.youtube-nocookie.com/embed/"+course.videoId+"?rel=0"} title={course.videoTitle||course.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/><div className="video-caption"><span>VIDEO LESSON</span><a href={"https://www.youtube.com/watch?v="+course.videoId} target="_blank" rel="noreferrer">Watch on YouTube ↗</a></div></div>:null}
    {(course.id==="hand-hygiene"||course.id==="handwashing")?<HandHygieneLesson lesson={lesson}/>:<div className="lesson-placeholder"><h3>Learning material is being prepared.</h3><p>This course will open when its lesson content has been checked against current guidance and reviewed by a qualified educator.</p></div>}
    <div className="source-line">Learning reference: <a href={course.sourceUrl} target="_blank" rel="noreferrer">{course.source} ↗</a></div>
    {(course.id==="hand-hygiene"||course.id==="handwashing")&&lesson===course.lessons.length-1?<div className="knowledge-check"><div className="overline">QUICK KNOWLEDGE CHECK</div><h3>Which hand hygiene method is recommended when hands are visibly soiled?</h3>{["Alcohol-based handrub","Soap and water","Gloves only"].map((v,i)=><button key={v} className={answer===i?"answer-selected":""} onClick={()=>{setAnswer(i);setChecked(false)}}>{v}</button>)}{checked?<p className={answer===1?"check-right":"check-wrong"}>{answer===1?"Correct.":"Not quite. " }WHO guidance says to wash hands with soap and water when visibly soiled.</p>:null}<button className="check-answer" disabled={answer===null} onClick={()=>setChecked(true)}>Check answer</button></div>:null}
    <div className="lesson-controls"><button className="outline-button" disabled={lesson===0} onClick={()=>{onSelectLesson(lesson-1);setAnswer(null);setChecked(false)}}>Previous lesson</button><button className="solid-button" onClick={()=>{if((course.id==="hand-hygiene"||course.id==="handwashing")&&lesson===course.lessons.length-1&&(!checked||answer!==1))return;onComplete(last?lesson:lesson+1);setAnswer(null);setChecked(false)}}>{last?"Complete course":"Mark lesson complete"} <Arrow/></button></div>
   </article>
  </div>
  <div className="clinical-boundary"><b>Learning note</b><p>This is an independent learning resource. It does not replace your institution&apos;s current policy, skills-lab instruction or supervised assessment.</p></div>
 </section>
}
function HandHygieneLesson({lesson}:{lesson:number}){
 const content=[
  <><p>Hand hygiene is one of the most important ways to reduce the spread of microorganisms in healthcare. The World Health Organization (WHO) provides practical learning resources for health workers and students.</p><h3>In this course</h3><ul><li>Understand the role of hand hygiene in preventing infection.</li><li>Recognise the five moments for hand hygiene.</li><li>Compare alcohol-based handrub with soap and water.</li></ul><p>Watch the WHO demonstration, then work through the lesson outline and check your understanding.</p></>,
  <><p>The WHO describes five key moments when healthcare workers should perform hand hygiene. They are designed around contact with the patient, exposure risk and the care environment.</p><ol><li>Before touching a patient.</li><li>Before a clean or aseptic procedure.</li><li>After body fluid exposure risk.</li><li>After touching a patient.</li><li>After touching patient surroundings.</li></ol><p>Use the WHO resource below to study the moments in context. Your institution may provide additional local instructions.</p></>,
  <><p>Alcohol-based handrub is used when hands are not visibly soiled. WHO&apos;s demonstration shows the full hand-rubbing sequence and the importance of covering all hand surfaces.</p><p>The WHO reference describes a 20–30 second duration for the handrub procedure. Follow product instructions and your institution&apos;s current guidance.</p><p>Video: WHO, “How to handrub? With alcohol-based formulation”.</p></>,
  <><p>When hands are visibly soiled, soap and water should be used. The WHO handwashing guide describes a 40–60 second procedure, including rinsing and drying with a single-use towel.</p><p>Compare the handwashing and handrub resources. Notice which steps are shared and where the two methods differ.</p></>,
  <><p>Use the question below to check one key point from the WHO guidance. Revisit the earlier lessons if you need to review the distinction between the two methods.</p></>
 ];
 return <div className="lesson-copy">{content[lesson]||content[0]}<div className="resource-box"><b>WHO learning resources</b><a href="https://www.who.int/teams/integrated-health-services/infection-prevention-control/hand-hygiene/training-tools" target="_blank" rel="noreferrer">Hand hygiene training tools ↗</a><a href="https://www.who.int/campaigns/world-hand-hygiene-day/key-resources-on-hand-hygiene" target="_blank" rel="noreferrer">The five moments for hand hygiene ↗</a><a href="https://5mgame.lxp.academy.who.int/" target="_blank" rel="noreferrer">WHO five-moments interactive game ↗</a></div></div>
}
