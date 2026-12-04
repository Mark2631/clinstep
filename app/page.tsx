"use client";

import Image from "next/image";
import { useMemo, useState, useSyncExternalStore, type ReactNode } from "react";

import { courses, skills, programmes, disciplines, previewProgrammes, courseProgrammes, photoTeam, photoIdentification, type Course, type Programme, type Discipline, type MasteryState, type SkillProgressRecord, type PracticeAttempt, type AssessmentAttempt, type StudyNote } from "../lib/skills";
import { ReviewBadge } from "../components/learning/ReviewBadge";
import { ProcedureTab } from "../components/learning/ProcedureTab";
import { PracticeLab } from "../components/learning/PracticeLab";
import { ClinicalIssueReport } from "../components/learning/ClinicalIssueReport";
import { StudyNotes } from "../components/learning/StudyNotes";
import { SimulationHistorySummary, SimulationStudio } from "../components/simulation/SimulationStudio";
import { IntelligenceStudio } from "../components/intelligence/IntelligenceStudio";
type Progress={completed:string[];lastCourse:string|null;lastLesson:number;scores:Record<string,number>;savedCourses:string[];skillProgress:Record<string,SkillProgressRecord>;notes:StudyNote[]};
const EMPTY:Progress={completed:[],lastCourse:null,lastLesson:0,scores:{},savedCourses:[],skillProgress:{},notes:[]};
const KEY="clinstep-mvp-v1";
const PROFILE_KEY="clinstep-profile-v1";
function readProgress(){return typeof window==="undefined"?"":window.localStorage.getItem(KEY)||"";}
function readProfile(){return typeof window==="undefined"?"":window.localStorage.getItem(PROFILE_KEY)||"";}
function subscribeProfile(cb:()=>void){window.addEventListener("storage",cb);window.addEventListener("clinstep-profile-change",cb);return()=>{window.removeEventListener("storage",cb);window.removeEventListener("clinstep-profile-change",cb)};}
function parseProfile(raw:string):{name:string;programme:Programme;year:string}{try{const p=JSON.parse(raw);return{name:typeof p.name==="string"?p.name:"",programme:programmes.includes(p.programme)?p.programme:programmes[1],year:typeof p.year==="string"?p.year:""}}catch{return{name:"",programme:programmes[1],year:""}}}
function subscribe(cb:()=>void){window.addEventListener("storage",cb);window.addEventListener("clinstep-change",cb);return()=>{window.removeEventListener("storage",cb);window.removeEventListener("clinstep-change",cb)};}
function parseProgress(raw:string):Progress{
 try{
  const p=JSON.parse(raw);
  const rawSkillProgress=p.skillProgress&&typeof p.skillProgress==="object"&&!Array.isArray(p.skillProgress)?p.skillProgress:{};
  const skillProgress:Record<string,SkillProgressRecord>={};
  for(const [id,value] of Object.entries(rawSkillProgress)){
   if(!value||typeof value!=="object")continue;
   const record=value as Record<string,unknown>;
   const storedState=record.masteryState;
   if(storedState!=="not_started"&&storedState!=="studying"&&storedState!=="knowledge_checked"&&storedState!=="educator_observed")continue;
   // Browser-local storage is editable by the learner; it cannot establish educator observation.
   const state:MasteryState=storedState==="educator_observed"?"knowledge_checked":storedState;
   const lessonsCompleted=Array.isArray(record.lessonsCompleted)?record.lessonsCompleted.filter((item):item is string=>typeof item==="string"):[];
   const practiceAttempts:PracticeAttempt[]=[];
   if(Array.isArray(record.practiceAttempts)){
    for(const candidate of record.practiceAttempts){
     if(!candidate||typeof candidate!=="object")continue;
     const attempt=candidate as Record<string,unknown>;
     if(typeof attempt.activityId!=="string"||(attempt.type!=="scenario"&&attempt.type!=="sequence"&&attempt.type!=="spotError")||typeof attempt.attemptedAt!=="string"||typeof attempt.correct!=="boolean")continue;
     practiceAttempts.push({activityId:attempt.activityId,type:attempt.type,attemptedAt:attempt.attemptedAt,correct:attempt.correct});
    }
   }
   const assessmentAttempts:AssessmentAttempt[]=[];
   if(Array.isArray(record.assessmentAttempts)){
    for(const candidate of record.assessmentAttempts){
     if(!candidate||typeof candidate!=="object")continue;
     const attempt=candidate as Record<string,unknown>;
     if(typeof attempt.attemptedAt!=="string"||typeof attempt.score!=="number"||!Number.isFinite(attempt.score)||typeof attempt.correct!=="number"||!Number.isInteger(attempt.correct)||typeof attempt.total!=="number"||!Number.isInteger(attempt.total)||attempt.total<1||attempt.correct<0||attempt.correct>attempt.total)continue;
     const splitFields = ["generalCorrect","generalTotal","safetyCriticalCorrect","safetyCriticalTotal"] as const;
     const split = Object.fromEntries(splitFields.filter((field)=>Number.isInteger(attempt[field])&&Number(attempt[field])>=0).map((field)=>[field,Number(attempt[field])])) as Pick<AssessmentAttempt,"generalCorrect"|"generalTotal"|"safetyCriticalCorrect"|"safetyCriticalTotal">;
     const missedOutcomeIds=Array.isArray(attempt.missedOutcomeIds)?attempt.missedOutcomeIds.filter((item):item is string=>typeof item==="string"):undefined;
     assessmentAttempts.push({
      attemptedAt:attempt.attemptedAt,
      score:Math.max(0,Math.min(100,attempt.score)),
      correct:attempt.correct,
      total:attempt.total,
      ...split,
      ...(missedOutcomeIds?{missedOutcomeIds}:{})
     });
    }
   }
   const entry:SkillProgressRecord={
    masteryState:state,
    updatedAt:typeof record.updatedAt==="string"?record.updatedAt:"",
    lessonsCompleted,
    practiceAttempts,
    assessmentAttempts
   };
   if(typeof record.selfRating==="number"&&Number.isInteger(record.selfRating)&&record.selfRating>=1&&record.selfRating<=5)entry.selfRating=record.selfRating as 1|2|3|4|5;
   // Educator sign-off is deliberately not read from editable localStorage. It requires a trusted educator workflow.
   skillProgress[id]=entry;
  }
  return{
   completed:Array.isArray(p.completed)?p.completed.filter((item:unknown):item is string=>typeof item==="string"):[],
   lastCourse:typeof p.lastCourse==="string"?p.lastCourse:null,
   lastLesson:Number.isInteger(p.lastLesson)?Math.max(0,p.lastLesson):0,
   scores:p.scores&&typeof p.scores==="object"&&!Array.isArray(p.scores)?p.scores:{},
   savedCourses:Array.isArray(p.savedCourses)?p.savedCourses.filter((item:unknown):item is string=>typeof item==="string"):[],
   skillProgress,
   notes:Array.isArray(p.notes)?p.notes.filter((value:unknown):value is StudyNote=>{
    if(!value||typeof value!=="object")return false;
    const note=value as Record<string,unknown>;
    return typeof note.id==="string"&&typeof note.skillId==="string"&&typeof note.title==="string"&&note.title.trim().length>0&&typeof note.body==="string"&&note.body.trim().length>0&&typeof note.createdAt==="string"&&typeof note.updatedAt==="string"&&note.title.length<=80&&note.body.length<=4000;
   }):[]
  };
 }catch{return EMPTY;}
}
function saveProgress(p:Progress){window.localStorage.setItem(KEY,JSON.stringify(p));window.dispatchEvent(new Event("clinstep-change"));}
function recordSkillProgress(progress:Progress,skillId:string,nextState:MasteryState):Progress{
 const previous=progress.skillProgress[skillId];
 const rank:Record<MasteryState,number>={not_started:0,studying:1,knowledge_checked:2,educator_observed:3};
 const requested=nextState==="educator_observed"&&!previous?.educatorSignoff?"knowledge_checked":nextState;
 const state=previous&&rank[previous.masteryState]>rank[requested]?previous.masteryState:requested;
 const nextRecord:SkillProgressRecord={
  masteryState:state,
  updatedAt:new Date().toISOString(),
  lessonsCompleted:previous?.lessonsCompleted??[],
  practiceAttempts:previous?.practiceAttempts??[],
  assessmentAttempts:previous?.assessmentAttempts??[],
  ...(previous?.selfRating?{selfRating:previous.selfRating}:{}),
  ...(previous?.educatorSignoff?{educatorSignoff:previous.educatorSignoff}:{})
 };
 return{...progress,skillProgress:{...progress.skillProgress,[skillId]:nextRecord}};
}
function recordLessonCompletion(progress:Progress,skillId:string,lessonId:string):Progress{
 const base=recordSkillProgress(progress,skillId,"studying");
 const record=base.skillProgress[skillId];
 return{...base,skillProgress:{...base.skillProgress,[skillId]:{...record,lessonsCompleted:[...new Set([...record.lessonsCompleted,lessonId])]}}};
}
function appendPracticeAttempt(progress:Progress,skillId:string,attempt:Omit<PracticeAttempt,"attemptedAt">):Progress{
 const base=recordSkillProgress(progress,skillId,"studying");
 const record=base.skillProgress[skillId];
 return{...base,skillProgress:{...base.skillProgress,[skillId]:{...record,practiceAttempts:[...record.practiceAttempts,{...attempt,attemptedAt:new Date().toISOString()}]}}};
}
function appendAssessmentAttempt(progress:Progress,skillId:string,attempt:Omit<AssessmentAttempt,"attemptedAt">):Progress{
 const base=recordSkillProgress(progress,skillId,"knowledge_checked");
 const record=base.skillProgress[skillId];
 return{...base,skillProgress:{...base.skillProgress,[skillId]:{...record,assessmentAttempts:[...record.assessmentAttempts,{...attempt,attemptedAt:new Date().toISOString()}]}}};
}
function masteryFor(skill:Course,progress:Progress):MasteryState{const record=progress.skillProgress[skill.id];if(record?.masteryState==="educator_observed"&&record.educatorSignoff)return"educator_observed";if(record?.masteryState==="knowledge_checked"||progress.scores[skill.id]!==undefined)return"knowledge_checked";if(record?.masteryState==="studying"||progress.lastCourse===skill.id||progress.completed.some((item)=>item.startsWith(skill.id+":")))return"studying";return"not_started";}
function masteryLabel(state:MasteryState){return state==="not_started"?"Not started":state==="studying"?"Studying":state==="knowledge_checked"?"Knowledge checked":"Educator observed";}
function createStudyNote(progress:Progress,skillId:string,title:string,body:string):Progress{
 const cleanTitle=title.trim().slice(0,80),cleanBody=body.trim().slice(0,4000);
 if(!cleanTitle||!cleanBody)return progress;
 const now=new Date().toISOString();
 const note:StudyNote={id:"note-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,8),skillId,title:cleanTitle,body:cleanBody,createdAt:now,updatedAt:now};
 return{...progress,notes:[note,...progress.notes]};
}
function updateStudyNote(progress:Progress,noteId:string,title:string,body:string):Progress{
 const cleanTitle=title.trim().slice(0,80),cleanBody=body.trim().slice(0,4000);
 if(!cleanTitle||!cleanBody)return progress;
 return{...progress,notes:progress.notes.map((note)=>note.id===noteId?{...note,title:cleanTitle,body:cleanBody,updatedAt:new Date().toISOString()}:note)};
}
function deleteStudyNote(progress:Progress,noteId:string):Progress{
 return{...progress,notes:progress.notes.filter((note)=>note.id!==noteId)};
}

function Logo(){return <svg className="logo-mark" viewBox="0 0 48 48" role="img" aria-label="ClinStep stepped reasoning path logo"><rect x="1" y="1" width="46" height="46" rx="13" fill="currentColor"/><path d="M10 34h9V25h9V16h10" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><path d="M19 25h9V34" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/><circle cx="38" cy="16" r="4" fill="#d77a5b"/></svg>}
function SearchIcon(){return <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>}
function Arrow(){return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>}
type Screen="home"|"catalogue"|"simulate"|"intelligence"|"my-learning"|"about"|"profile";
type Tab="learn"|"procedure"|"practice"|"assess";
function Icon({name}:{name:"home"|"book"|"clock"|"user"|"info"|"chevron"|"flask"|"chart"}){const paths:Record<string,ReactNode>={
 home:<><path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9M9 20v-6h6v6"/></>,
 book:<><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 1 4 17.5z"/><path d="M4 16a2 2 0 0 1 2-2h14M8 6h8"/></>,
 clock:<><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
 user:<><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
 info:<><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9h.01"/></>,
 flask:<><path d="M9 3h6m-5 0v6l-5.5 9.5A2.5 2.5 0 0 0 6.7 22h10.6a2.5 2.5 0 0 0 2.2-3.5L14 9V3"/><path d="M8 15h8"/></>,
 chart:<><path d="M4 19V5m0 14h17"/><path d="m7 15 4-4 3 2 6-7"/></>,
 chevron:<path d="m9 18 6-6-6-6"/>
 };return <svg className="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>}
function Profile({name,setName,programme,setProgramme,year,setYear,saved,onSave,onBack}:{name:string;setName:(v:string)=>void;programme:Programme;setProgramme:(v:Programme)=>void;year:string;setYear:(v:string)=>void;saved:{name:string;programme:Programme;year:string};onSave:()=>void;onBack:()=>void}){
 return <section className="profile-page"><div className="page-intro"><div className="eyebrow">YOUR SPACE</div><h1>Student profile</h1><p>Set up a simple profile to make your learning space relevant. This stays on this device; no account or sign-in is required.</p></div><div className="profile-layout"><div className="profile-avatar"><Icon name="user"/><span>{saved.name?saved.name.split(/\\s+/).map(x=>x[0]).join("").slice(0,2).toUpperCase():"CS"}</span></div><div className="profile-form"><label>Full name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" autoComplete="name"/></label><label>Course / programme<select value={programme} onChange={e=>setProgramme(e.target.value as Programme)}>{programmes.slice(1).map(p=><option key={p} value={p}>{previewProgrammes.includes(p)?p:p+" — coming soon"}</option>)}</select></label><label>Year of study<select value={year} onChange={e=>setYear(e.target.value)}><option value="">Select year</option>{["Year 1","Year 2","Year 3","Year 4","Year 5","Year 6"].map(y=><option key={y}>{y}</option>)}</select></label><div className="profile-actions"><button className="primary-button" onClick={onSave}>Save profile <Arrow/></button><button className="secondary-button" onClick={onBack}>Cancel</button></div><p className="profile-privacy">Local profile only · No password · No cloud sync yet</p></div></div></section>
}

export default function Home(){
 const [screen,setScreen]=useState<Screen>("home");const [category,setCategory]=useState<Programme>(programmes[0]);const [disciplineFilter,setDisciplineFilter]=useState<Discipline>(disciplines[0]);const [levelFilter,setLevelFilter]=useState("All levels");
 const profileRaw=useSyncExternalStore(subscribeProfile,readProfile,()=>"");const profile=useMemo(()=>parseProfile(profileRaw),[profileRaw]);
 const [profileName,setProfileName]=useState("");const [profileProgramme,setProfileProgramme]=useState<Programme>(programmes[1]);const [profileYear,setProfileYear]=useState("");
 const [query,setQuery]=useState("");const [courseId,setCourseId]=useState<string|null>(null);const [lesson,setLesson]=useState(0);const [tab,setTab]=useState<Tab>("learn");const [mobileNav,setMobileNav]=useState(false);
 const raw=useSyncExternalStore(subscribe,readProgress,()=>"");const progress=useMemo(()=>parseProgress(raw),[raw]);const active=courses.find(c=>c.id===courseId)||null;
 const filtered=courses.filter(c=>(category==="All programmes"||(courseProgrammes[c.id]||[]).includes(category))&&(disciplineFilter==="All disciplines"||c.discipline===disciplineFilter)&&(levelFilter==="All levels"||c.level===levelFilter)&&(c.title+" "+c.category+" "+c.discipline+" "+c.description+" "+c.source+" "+c.lessons.map((lesson)=>lesson.title+" "+lesson.paragraphs.join(" ")).join(" ")+" "+(courseProgrammes[c.id]||[]).join(" ")).toLowerCase().includes(query.toLowerCase()));
 const lastCourse=courses.find(c=>c.id===progress.lastCourse);
 function openCourse(c:Course){const start=progress.lastCourse===c.id?Math.min(progress.lastLesson,c.lessons.length-1):0;setCourseId(c.id);setLesson(start);setTab("learn");saveProgress(recordSkillProgress({...progress,lastCourse:c.id,lastLesson:start},c.id,"studying"));setMobileNav(false);}
 function startStage(stage:Tab){const reviewedCourse=stage==="procedure"?courses.find((course)=>course.procedure?.status==="reviewed"&&Boolean(course.procedure.steps.length)):undefined;const c=reviewedCourse||lastCourse||courses[0];const safeStage=stage==="procedure"&&!(c.procedure?.status==="reviewed"&&Boolean(c.procedure.steps.length))?"learn":stage;const start=progress.lastCourse===c.id?Math.min(progress.lastLesson,c.lessons.length-1):0;setCourseId(c.id);setLesson(start);setTab(safeStage);saveProgress(recordSkillProgress({...progress,lastCourse:c.id,lastLesson:start},c.id,"studying"));setMobileNav(false);}
 function selectLesson(n:number){if(!active)return;setLesson(n);saveProgress(recordSkillProgress({...progress,lastCourse:active.id,lastLesson:n},active.id,"studying"));}
 function completeLesson(){if(!active)return;const lessonId=active.id+":"+lesson;const completed=[...new Set([...progress.completed,lessonId])];const next=Math.min(lesson+1,active.lessons.length-1);saveProgress(recordLessonCompletion({...progress,completed,lastCourse:active.id,lastLesson:next},active.id,lessonId));if(lesson<active.lessons.length-1)setLesson(next);}
 function go(next:Screen){setScreen(next);setCourseId(null);setMobileNav(false);if(next==="profile"){setProfileName(profile.name);setProfileProgramme(profile.programme||programmes[1]);setProfileYear(profile.year);}}
 function saveProfile(){const next={name:profileName.trim(),programme:profileProgramme,year:profileYear};localStorage.setItem(PROFILE_KEY,JSON.stringify(next));window.dispatchEvent(new Event("clinstep-profile-change"));setScreen("home");}
 function saveScore(attempt:Omit<AssessmentAttempt,"attemptedAt">){if(!active)return;saveProgress(appendAssessmentAttempt({...progress,scores:{...progress.scores,[active.id]:attempt.score},lastCourse:active.id,lastLesson:active.lessons.length-1},active.id,attempt));}
 function saveSelfRating(rating:1|2|3|4|5){if(!active)return;const base=recordSkillProgress(progress,active.id,"knowledge_checked");const record=base.skillProgress[active.id];saveProgress({...base,skillProgress:{...base.skillProgress,[active.id]:{...record,selfRating:rating}}});}
 function savePracticeAttempt(attempt:Omit<PracticeAttempt,"attemptedAt">){if(!active)return;saveProgress(appendPracticeAttempt(progress,active.id,attempt));}
 function addNote(skillId:string,title:string,body:string){saveProgress(createStudyNote(progress,skillId,title,body));}
 function editNote(noteId:string,title:string,body:string){saveProgress(updateStudyNote(progress,noteId,title,body));}
 function removeNote(noteId:string){saveProgress(deleteStudyNote(progress,noteId));}
 function toggleSaved(id:string){const saved=progress.savedCourses.includes(id)?progress.savedCourses.filter(x=>x!==id):[...progress.savedCourses,id];saveProgress({...progress,savedCourses:saved});}
 function resetProgress(){if(window.confirm("Clear all learning progress and saved courses on this device?")){saveProgress(EMPTY);setCourseId(null);setScreen("my-learning");}}
 return <div className="app-shell">
  <a className="skip-link" href="#main-content">Skip to main content</a>
  <aside id="primary-navigation" className={"sidebar "+(mobileNav?"sidebar-open":"")}><button className="brand" onClick={()=>go("home")}><Logo/><span>ClinStep</span></button><div className="side-caption">LEARN · PREPARE · REHEARSE · CHECK</div><nav className="side-nav" aria-label="Desktop primary navigation">
   <button className={screen==="home"&&!active?"selected":""} onClick={()=>go("home")}><Icon name="home"/>Home</button><button className={screen==="catalogue"&&!active?"selected":""} onClick={()=>go("catalogue")}><Icon name="book"/>Explore skills</button><button className={screen==="simulate"&&!active?"selected":""} onClick={()=>go("simulate")}><Icon name="flask"/>Simulate</button><button className={screen==="intelligence"&&!active?"selected":""} onClick={()=>go("intelligence")}><Icon name="chart"/>Intelligence</button><button className={screen==="my-learning"&&!active?"selected":""} onClick={()=>go("my-learning")}><Icon name="clock"/>My learning</button><button className={screen==="profile"&&!active?"selected":""} onClick={()=>go("profile")}><Icon name="user"/>My profile</button><button className={screen==="about"&&!active?"selected":""} onClick={()=>go("about")}><Icon name="info"/>About ClinStep</button>
  </nav><div className="side-bottom"><div className="side-rule"/><p>Build understanding before supervised practice.</p></div></aside>
  <main className="main-area" id="main-content" tabIndex={-1}><header className="topbar"><button className="mobile-toggle" onClick={()=>setMobileNav(!mobileNav)} aria-label="Toggle navigation" aria-expanded={mobileNav} aria-controls="primary-navigation">☰</button><button className="mobile-brand" onClick={()=>go("home")} aria-label="ClinStep home"><Logo/><span>ClinStep</span></button><div className="top-search"><SearchIcon/><input value={query} onChange={e=>{setQuery(e.target.value);if(e.target.value)setScreen("catalogue")}} placeholder="Search skills, topics and learning resources" aria-label="Search skills"/></div><div className="top-actions"><button onClick={()=>go("my-learning")}>My learning</button><button className="profile-trigger" onClick={()=>go("profile")} aria-label="Open profile"><Icon name="user"/><span>{profile.name?profile.name.split(" ")[0]:"Profile"}</span></button><span className="open-pill">OPEN ACCESS</span></div></header>
   <div className="page-wrap">{active?<CourseRoom key={active.id} course={active} lesson={lesson} tab={tab} setTab={setTab} completed={progress.completed} savedScore={progress.scores[active.id]} selfRating={progress.skillProgress[active.id]?.selfRating} notes={progress.notes.filter((note)=>note.skillId===active.id)} onSelectLesson={selectLesson} onComplete={completeLesson} onSaveScore={saveScore} onSetSelfRating={saveSelfRating} onRecordPractice={savePracticeAttempt} onAddNote={(title,body)=>addNote(active.id,title,body)} onEditNote={editNote} onDeleteNote={removeNote} onBack={()=>setCourseId(null)}/>:
   screen==="home"?<HomeFeed progress={progress} lastCourse={lastCourse} hasReviewedProcedure={courses.some((course)=>course.procedure?.status==="reviewed"&&Boolean(course.procedure.steps.length))} onToggleSave={toggleSaved} onOpen={openCourse} onBrowse={()=>go("catalogue")} onCategory={c=>{setCategory(c);setDisciplineFilter("All disciplines");setLevelFilter("All levels");go("catalogue")}} onStartStage={startStage} onSimulate={()=>go("simulate")}/>:
   screen==="catalogue"?<Catalogue courses={filtered} progress={progress} onToggleSave={toggleSaved} category={category} setCategory={setCategory} disciplineFilter={disciplineFilter} setDisciplineFilter={setDisciplineFilter} levelFilter={levelFilter} setLevelFilter={setLevelFilter} query={query} setQuery={setQuery} onOpen={openCourse}/>:
   screen==="simulate"?<SimulationStudio onExploreSkills={()=>{setQuery("communication");setScreen("catalogue");setCourseId(null);setMobileNav(false);}}/>:
   screen==="profile"?<Profile name={profileName} setName={setProfileName} programme={profileProgramme} setProgramme={setProfileProgramme} year={profileYear} setYear={setProfileYear} saved={profile} onSave={saveProfile} onBack={()=>go("home")}/>:
   screen==="my-learning"?<MyLearning progress={progress} lastCourse={lastCourse} notes={progress.notes} onOpen={openCourse} onOpenNote={(skillId)=>{const skill=courses.find((item)=>item.id===skillId);if(skill)openCourse(skill);}} onBrowse={()=>go("catalogue")} onToggleSave={toggleSaved} onReset={resetProgress} onOpenSimulation={()=>go("simulate")}/>:
   <About/>}</div>
   <nav className="mobile-bottom-nav" aria-label="Mobile primary navigation"><button className={screen==="home"&&!active?"active":""} onClick={()=>go("home")}><Icon name="home"/>Home</button><button className={screen==="catalogue"&&!active?"active":""} onClick={()=>go("catalogue")}><Icon name="book"/>Explore</button><button className={screen==="simulate"&&!active?"active":""} onClick={()=>go("simulate")}><Icon name="flask"/>Simulate</button><button className={screen==="intelligence"&&!active?"active":""} onClick={()=>go("intelligence")}><Icon name="chart"/>Insights</button><button className={screen==="my-learning"&&!active?"active":""} onClick={()=>go("my-learning")}><Icon name="clock"/>My learning</button><button className={screen==="profile"&&!active?"active":""} onClick={()=>go("profile")}><Icon name="user"/>Profile</button></nav><footer className="site-footer"><span className="footer-brand">ClinStep</span><span>Independent learning. Supervised practice. Better preparation.</span><a href="https://www.who.int/teams/integrated-health-services/infection-prevention-control/ipc-training-resources" target="_blank" rel="noreferrer">WHO learning resources ↗</a></footer>
  </main>
 </div>
}
function HomeFeed({progress,lastCourse,hasReviewedProcedure,onOpen,onBrowse,onCategory,onToggleSave,onStartStage,onSimulate}:{progress:Progress;lastCourse:Course|undefined;hasReviewedProcedure:boolean;onOpen:(c:Course)=>void;onBrowse:()=>void;onCategory:(c:Programme)=>void;onToggleSave:(id:string)=>void;onStartStage:(tab:Tab)=>void;onSimulate:()=>void}){
 const featured=lastCourse||courses[0];
 const completed=progress.completed.length;
 const foundationPrograms=programmes.slice(1,7);
 return <section className="home-feed">
  <div className="home-hero">
   <div className="home-hero-copy">
    <div className="eyebrow"><span className="eyebrow-dot"/> CLINICAL LEARNING, BUILT AROUND YOU</div>
    <h1>Prepare with purpose.<br/><em>Learn with confidence.</em></h1>
    <p>Find the concept, understand the reason behind it, rehearse a decision and identify what to revisit before supervised practical learning.</p>
    <div className="home-hero-actions">
      <button className="primary-button" onClick={()=>onOpen(featured)}>{lastCourse?"Continue learning":"Explore a starter skill"} <Arrow/></button>
      <button className="secondary-button" onClick={onBrowse}>Explore all skills</button>
    </div>
    <div className="home-trust-line"><span>{skills.length} starter skills</span><i/><span>Source-linked resources</span><i/><span>No account required</span></div>
   </div>
   <div className="home-hero-visual">
    <Image className="cover-photo" src={photoTeam} alt="Healthcare students taking part in a clinical simulation exercise" fill priority sizes="(max-width: 760px) 100vw, 52vw"/>
    <a className="photo-credit" href="https://unsplash.com/photos/medical-students-practice-on-a-dummy-in-a-hospital-bed-tz6R39IjUQE" target="_blank" rel="noreferrer">NAVY MEDICINE · UNSPLASH ↗</a>
    <div className="hero-visual-label"><span>THE CLINSTEP METHOD</span><b>Understand the why.<br/>Prepare for the how.</b></div>
   </div>
  </div>

  <div className="pilot-notice" role="note"><b>STUDENT PREVIEW</b><span>Current skills are source-linked study routes, not institution-approved procedures. Always follow your programme’s current guidance and supervised practice.</span></div>

  <section className="home-simulation-callout"><div><div className="eyebrow">SIMULATION STUDIO · NEW</div><h2>Turn learning into rehearsal.</h2><p>Practise a fictional team handover, work through each decision and review the reasoning in a guided debrief.</p></div><button className="primary-button" onClick={onSimulate}>Enter simulation studio <Arrow/></button></section>

  {lastCourse && (
   <section className="home-continue">
    <div className="section-heading"><div><div className="eyebrow">PICK UP WHERE YOU LEFT OFF</div><h2>Continue your learning</h2></div></div>
    <div className="featured-course-row">
     <div className="featured-course-image"><Image className="cover-photo" src={featured.image} alt={featured.imageAlt} fill sizes="(max-width: 760px) 100vw, 34vw"/><a href={featured.imageSource} target="_blank" rel="noreferrer" className="photo-credit">PHOTO · {featured.imageCredit?.toUpperCase()} ↗</a></div>
     <div className="featured-course-copy"><span className="eyebrow">{featured.discipline} · {featured.level}</span><h3>{featured.title}</h3><p>{featured.description}</p><div className="hero-meta"><span>{featured.duration}</span><span>{featured.lessons.length} lessons</span><span>{completed} lessons completed across your library</span></div><button className="primary-button" onClick={()=>onOpen(featured)}>Continue skill <Arrow/></button></div>
    </div>
   </section>
  )}

  <div className="stage-section">
   <div className="section-heading"><div><div className="eyebrow">ONE CONNECTED LEARNING LOOP</div><h2>Three ways to build understanding.</h2></div></div>
   <div className="stage-grid">
    <button className="stage-card stage-learn" onClick={()=>onStartStage("learn")}><span className="stage-number">01</span><span className="stage-icon">▤</span><b>Learn</b><p>Understand the concept through short lessons, clear explanations and trusted sources.</p><span className="stage-link">Study the topic <Arrow/></span></button>
    {hasReviewedProcedure&&<button className="stage-card stage-procedure" onClick={()=>onStartStage("procedure")}><span className="stage-number">02</span><span className="stage-icon">☷</span><b>Prepare</b><p>Find preparation, equipment and safety context from reviewed learning content.</p><span className="stage-link">Review preparation <Arrow/></span></button>}
    <button className="stage-card stage-practice" onClick={()=>onStartStage("practice")}><span className="stage-number">02</span><span className="stage-icon">◎</span><b>Rehearse</b><p>Rehearse fictional decisions, sequence order and error recognition with feedback.</p><span className="stage-link">Rehearse a decision <Arrow/></span></button>
    <button className="stage-card stage-assess" onClick={()=>onStartStage("assess")}><span className="stage-number">03</span><span className="stage-icon">✓</span><b>Check</b><p>Check knowledge, review explanations and see which learning outcomes to revisit.</p><span className="stage-link">Check understanding <Arrow/></span></button>
   </div>
  </div>

  <div className="section-heading"><div><div className="eyebrow">FIND YOUR STUDY AREA</div><h2>Browse by programme.</h2></div><button className="text-link" onClick={onBrowse}>All programmes <Arrow/></button></div>
  <div className="subject-strip">{foundationPrograms.map((programme,index)=><button key={programme} onClick={()=>onCategory(programme)}><span>{String(index+1).padStart(2,"0")}</span><b>{programme}</b><i>↗</i></button>)}</div>

  <div className="section-heading course-heading"><div><div className="eyebrow">START WITH THE FOUNDATIONS</div><h2>Explore starter skills.</h2><p>More programme-specific learning will be added after curriculum mapping and educator review.</p></div><button className="text-link" onClick={onBrowse}>Browse skill library <Arrow/></button></div>
  <div className="course-grid">{courses.slice(0,3).map(c=><SkillCard key={c.id} course={c} progress={progress} onOpen={onOpen} onToggleSave={onToggleSave}/>)}</div>
  <div className="editorial-note"><span>“</span><div><b>Digital preparation is one part of healthcare education.</b><p>Use ClinStep to build understanding and rehearse decisions. Develop hands-on ability with educators, skills-lab teams and clinical supervisors.</p></div></div>
 </section>
}
function SkillCard({course,progress,onOpen,onToggleSave}:{course:Course;progress:Progress;onOpen:(c:Course)=>void;onToggleSave:(id:string)=>void}){
 const done=course.lessons.filter((_,i)=>progress.completed.includes(course.id+":"+i)).length;
 const mastery=masteryFor(course,progress);
 return <article className="course-card skill-card">
  <button className="course-image skill-card-media" onClick={()=>onOpen(course)} aria-label={"Open "+course.title+". "+course.imageAlt}>
   <Image className="cover-photo" src={course.image} alt="" fill sizes="(max-width: 760px) 100vw, 40vw"/>
   <span className="skill-card-review"><ReviewBadge skill={course} compact/></span>
   <span className="skill-card-count" aria-label={done+" of "+course.lessons.length+" lessons complete"}>{done}/{course.lessons.length}</span>
   <small className="course-photo-credit">PHOTO · {course.imageCredit||"Unsplash contributor"}</small>
  </button>
  <div className="course-card-body">
   <div className="skill-card-meta">
    <span><Icon name="clock"/>{course.duration}</span>
    <span><Icon name="book"/>{course.category}</span>
   </div>
   <div className="skill-card-title-row">
    <h3>{course.title}</h3>
    <button className="save-course" onClick={()=>onToggleSave(course.id)} aria-label={progress.savedCourses.includes(course.id)?"Remove saved skill":"Save skill"} aria-pressed={progress.savedCourses.includes(course.id)}>{progress.savedCourses.includes(course.id)?"♥":"♡"}</button>
   </div>
   <p>{course.description}</p>
   <div className="skill-card-progress">
    <span className={"mastery-state mastery-state--"+mastery}>{masteryLabel(mastery)}</span>
    <span>{course.lessons.length} lessons · {course.level}</span>
   </div>
   <button className="card-open" onClick={()=>onOpen(course)}>{done?"Continue skill":"Open skill"} <Arrow/></button>
  </div>
 </article>
}
function Catalogue({courses:items,progress,category,setCategory,disciplineFilter,setDisciplineFilter,levelFilter,setLevelFilter,query,setQuery,onOpen,onToggleSave}:{courses:Course[];progress:Progress;category:Programme;setCategory:(v:Programme)=>void;disciplineFilter:Discipline;setDisciplineFilter:(v:Discipline)=>void;levelFilter:string;setLevelFilter:(v:string)=>void;query:string;setQuery:(v:string)=>void;onOpen:(c:Course)=>void;onToggleSave:(id:string)=>void}){
 return <section className="catalogue-page"><div className="page-intro"><div className="eyebrow">THE CLINSTEP LIBRARY</div><h1>Explore healthcare skills.</h1><p>Find source-linked study routes, practical preparation and knowledge checks across healthcare disciplines.</p></div><div className="catalogue-tools"><div className="catalogue-search"><SearchIcon/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search skills, topics and learning resources" aria-label="Search skills, topics and learning resources"/></div><div className="catalogue-filters"><label>Programme or field<select value={category} onChange={e=>setCategory(e.target.value as Programme)}>{programmes.map(value=><option key={value} value={value}>{value==="All programmes"||previewProgrammes.includes(value)?value:value+" — coming soon"}</option>)}</select></label><label>Discipline<select value={disciplineFilter} onChange={e=>setDisciplineFilter(e.target.value as Discipline)}>{disciplines.map(value=><option key={value} value={value}>{value}</option>)}</select></label><label>Level<select value={levelFilter} onChange={e=>setLevelFilter(e.target.value)}>{["All levels",...Array.from(new Set(courses.map(course=>course.level)))].map(value=><option key={value} value={value}>{value}</option>)}</select></label></div><p className="catalogue-governance-note">Programme tags show broad subject relevance. They are not a claim of approval or formal mapping to your institution&apos;s curriculum.</p></div><div className="catalogue-count"><b>{items.length} {items.length===1?"skill":"skills"}</b><span>{category==="All programmes"?"Across healthcare study areas":category} · {disciplineFilter==="All disciplines"?"All disciplines":disciplineFilter}</span></div>{items.length?<div className="course-grid">{items.map(c=><SkillCard key={c.id} course={c} progress={progress} onOpen={onOpen} onToggleSave={onToggleSave}/>)}</div>:<div className="empty-learning"><h3>No skills match these filters.</h3><p>{category!=="All programmes"&&!previewProgrammes.includes(category)?"This programme is listed in ClinStep’s expansion plan, but no learning content has been mapped and reviewed for it yet.":"Try a broader search or reset one of the filters. New programme areas will appear as reviewed learning content is added."}</p><button className="text-link" onClick={()=>{setQuery("");setCategory("All programmes");setDisciplineFilter("All disciplines");setLevelFilter("All levels")}}>Clear search and filters <Arrow/></button></div>}</section>
}
function ReviewQueue({progress,onOpen}:{progress:Progress;onOpen:(skill:Course)=>void}){
 const reviews=courses.flatMap((skill)=>{
  const record=progress.skillProgress[skill.id];
  const latest=record?.assessmentAttempts.slice().sort((a,b)=>b.attemptedAt.localeCompare(a.attemptedAt))[0];
  if(!latest)return [];
  const interval=latest.score<70||((record?.selfRating??5)<=2)?1:latest.score<85||((record?.selfRating??5)<=3)?3:7;
  const attemptedAt=new Date(latest.attemptedAt);
  if(!Number.isFinite(attemptedAt.getTime()))return [];
  const dueAt=new Date(attemptedAt);
  dueAt.setDate(dueAt.getDate()+interval);
  return [{skill,dueAt,interval,score:latest.score}];
 }).sort((a,b)=>a.dueAt.getTime()-b.dueAt.getTime());
 return <section className="review-queue"><div className="section-heading"><div><div className="eyebrow">SPACED LEARNING</div><h2>Review queue</h2><p>Suggested revisit dates based on your latest knowledge check and optional confidence reflection. This is a study aid, not a competence judgement.</p></div></div>{reviews.length?<div className="review-queue-list">{reviews.map((item)=><article className="review-queue-item" key={item.skill.id}><div><strong>{item.skill.title}</strong><span>Last check: {item.score}% · Suggested interval: {item.interval} {item.interval===1?"day":"days"}</span><small>Suggested review: {item.dueAt.toLocaleDateString()}</small></div><button className="text-link" onClick={()=>onOpen(item.skill)}>Review skill <Arrow/></button></article>)}</div>:<div className="empty-learning"><h3>No reviews scheduled yet.</h3><p>Complete a knowledge check to create your first suggested review.</p></div>}</section>
}
function SkillPassport({progress}:{progress:Progress}){return <section className="skill-passport"><div className="skill-passport-heading"><div className="eyebrow">YOUR SKILL RECORD</div><h2>Learning record</h2><p>Tracks study and knowledge-check activity. It is not a clinical competency logbook or credential.</p></div><div className="skill-passport-list">{skills.map((skill)=>{const state=masteryFor(skill,progress);const record=progress.skillProgress[skill.id];return <div className="skill-passport-row" key={skill.id}><div><strong>{skill.title}</strong><span>{record?record.lessonsCompleted.length+(record.lessonsCompleted.length===1?" lesson · ":" lessons · ")+record.practiceAttempts.length+(record.practiceAttempts.length===1?" practice attempt · ":" practice attempts · ")+record.assessmentAttempts.length+(record.assessmentAttempts.length===1?" knowledge check":" knowledge checks"):"No activity recorded"}</span><span>{record?.educatorSignoff?record.educatorSignoff.by+" · "+record.educatorSignoff.qualification:"No educator observation recorded"}{record?.selfRating&&<span>Self-rated confidence: {record.selfRating}/5 · Reflection only</span>}</span></div><div><b className={`mastery-state mastery-state--${state}`}>{masteryLabel(state)}</b><small>{record?.updatedAt?new Date(record.updatedAt).toLocaleDateString():"Not started"}</small></div></div>})}</div><p className="skill-passport-note">Educator sign-off is not available in this release. A digital score or self-reported activity must never be treated as observed competence.</p></section>}
function MyLearning({progress,lastCourse,notes,onOpen,onOpenNote,onBrowse,onToggleSave,onReset,onOpenSimulation}:{progress:Progress;lastCourse:Course|undefined;notes:StudyNote[];onOpen:(c:Course)=>void;onOpenNote:(skillId:string)=>void;onBrowse:()=>void;onToggleSave:(id:string)=>void;onReset:()=>void;onOpenSimulation:()=>void}){
 const total=progress.completed.length;const started=courses.filter(c=>progress.lastCourse===c.id||progress.completed.some(x=>x.startsWith(c.id+":"))).length;const saved=courses.filter(c=>progress.savedCourses.includes(c.id));return <section className="my-page"><div className="page-intro"><div className="eyebrow">YOUR LEARNING SPACE</div><h1>My learning</h1><p>Your progress and saved courses stay on this device. No account is needed.</p><button className="text-link reset-link" onClick={onReset}>Reset local learning data</button></div><div className="learning-summary"><div><span>Lessons completed</span><b>{total}</b></div><div><span>Paths started</span><b>{started}</b></div><div><span>Knowledge checks</span><b>{Object.keys(progress.scores).length}</b></div><div><span>Study notes</span><b>{notes.length}</b></div></div><SkillPassport progress={progress}/><SimulationHistorySummary onOpen={onOpenSimulation}/><ReviewQueue progress={progress} onOpen={onOpen}/><section className="my-notebook"><div className="section-heading"><div><div className="eyebrow">YOUR PERSONAL NOTEBOOK</div><h2>Study notes</h2></div></div>{notes.length?<div className="my-notebook-list">{notes.slice().sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt)).map(note=>{const skill=courses.find(item=>item.id===note.skillId);return <article className="my-notebook-item" key={note.id}><div><span className="eyebrow">{skill?.title||"Saved skill"}</span><h3>{note.title}</h3><p>{note.body}</p><small>Updated {new Date(note.updatedAt).toLocaleDateString()}</small></div><button className="text-link" onClick={()=>onOpenNote(note.skillId)}>Open skill <Arrow/></button></article>})}</div>:<div className="empty-learning"><h3>Your study notebook is empty.</h3><p>Create notes inside any skill. They stay on this device and are not synced.</p><button className="text-link" onClick={onBrowse}>Explore skills <Arrow/></button></div>}</section><div className="section-heading"><div><div className="eyebrow">CONTINUE</div><h2>Pick up where you stopped</h2></div></div>{lastCourse?<div className="continue-card"><div className="continue-image"><Image className="cover-photo" src={lastCourse.image} alt={lastCourse.imageAlt} fill sizes="(max-width: 760px) 100vw, 240px"/></div><div><span className="eyebrow">LAST OPENED</span><h3>{lastCourse.title}</h3><p>{lastCourse.lessons[progress.lastLesson]?.title||"Course overview"}</p><button className="primary-button" onClick={()=>onOpen(lastCourse)}>Continue skill <Arrow/></button></div></div>:<div className="empty-learning"><h3>Your first learning path is ready.</h3><p>Choose a course and your completed lessons will appear here.</p><button className="primary-button" onClick={onBrowse}>Explore skills <Arrow/></button></div>}<div className="section-heading course-heading"><div><div className="eyebrow">SAVED SKILLS</div><h2>Your saved skills</h2></div></div>{saved.length?<div className="course-grid">{saved.map(c=><SkillCard key={c.id} course={c} progress={progress} onOpen={onOpen} onToggleSave={onToggleSave}/>)}</div>:<div className="empty-learning"><h3>No saved skills yet.</h3><p>Save a skill from the library to keep it here.</p><button className="text-link" onClick={onBrowse}>Explore courses <Arrow/></button></div>}<div className="section-heading course-heading"><div><div className="eyebrow">YOUR LIBRARY</div><h2>Available skills</h2></div></div><div className="course-grid">{courses.map(c=><SkillCard key={c.id} course={c} progress={progress} onOpen={onOpen} onToggleSave={onToggleSave}/>)}</div><PilotFeedback/></section>
}
function CourseRoom({course,lesson,tab,setTab,completed,savedScore,selfRating,notes,onSelectLesson,onComplete,onSaveScore,onSetSelfRating,onRecordPractice,onAddNote,onEditNote,onDeleteNote,onBack}:{course:Course;lesson:number;tab:Tab;setTab:(v:Tab)=>void;completed:string[];savedScore?:number;selfRating?:1|2|3|4|5;notes:StudyNote[];onSelectLesson:(n:number)=>void;onComplete:()=>void;onSaveScore:(attempt:Omit<AssessmentAttempt,"attemptedAt">)=>void;onSetSelfRating:(rating:1|2|3|4|5)=>void;onRecordPractice:(attempt:Omit<PracticeAttempt,"attemptedAt">)=>void;onAddNote:(title:string,body:string)=>void;onEditNote:(id:string,title:string,body:string)=>void;onDeleteNote:(id:string)=>void;onBack:()=>void}){
const [assessmentAnswers,setAssessmentAnswers]=useState<number[]>(()=>Array(course.assessment.length).fill(-1));const [assessmentDone,setAssessmentDone]=useState(false);const [assessmentIndex,setAssessmentIndex]=useState(0);const [assessmentFeedbackShown,setAssessmentFeedbackShown]=useState(false);const currentQuestion=course.assessment[assessmentIndex];const hasReviewedProcedure=course.procedure?.status==="reviewed"&&Boolean(course.procedure?.steps.length);
 const done=course.lessons.filter((_,i)=>completed.includes(course.id+":"+i)).length;const pct=Math.round(done/course.lessons.length*100);const current=course.lessons[lesson];const criticalItems=course.assessment.filter((question)=>question.isCriticalSafetyItem);const generalItems=course.assessment.filter((question)=>!question.isCriticalSafetyItem);const generalCorrect=generalItems.filter((question)=>question.answer===assessmentAnswers[course.assessment.indexOf(question)]).length;const generalScore=generalItems.length?Math.round(generalCorrect/generalItems.length*100):0;const criticalCorrect=criticalItems.filter((question)=>question.answer===assessmentAnswers[course.assessment.indexOf(question)]).length;const missedOutcomes=[...new Set(course.assessment.filter((question,index)=>assessmentDone&&assessmentAnswers[index]!==question.answer).map((question)=>course.learningOutcomes.find((outcome)=>outcome.id===question.mapsToOutcome)?.title||"General knowledge"))];
 function submitAssessment(){
 if(assessmentAnswers.some(a=>a<0))return;
 const correct=course.assessment.reduce((n,q,i)=>n+(q.answer===assessmentAnswers[i]?1:0),0);
 const missedOutcomeIds=[...new Set(course.assessment.filter((question,index)=>assessmentAnswers[index]!==question.answer&&question.mapsToOutcome).map((question)=>question.mapsToOutcome!))];
 onSaveScore({
  score:Math.round(correct/course.assessment.length*100),
  correct,
  total:course.assessment.length,
  generalCorrect,
  generalTotal:generalItems.length,
  safetyCriticalCorrect:criticalCorrect,
  safetyCriticalTotal:criticalItems.length,
  missedOutcomeIds
 });
 setAssessmentDone(true);
}
 return <section className="course-room"><button className="back-link" onClick={onBack}>← Back to skill library</button><div className="course-hero"><div className="course-hero-photo"><Image className="cover-photo" src={course.image} alt={course.imageAlt} fill sizes="(max-width: 760px) 100vw, 36vw"/></div><div className="course-hero-copy"><div className="eyebrow">{course.category} · {course.level}</div><ReviewBadge skill={course}/><h1>{course.title}</h1><p>{course.description}</p><div className="hero-meta"><span>{course.duration}</span><span>{course.lessons.length} lessons</span><span>{pct}% complete</span></div><div className="progress-track"><i style={{width:pct+"%"}}/></div></div></div>
 <div className="learning-tabs"><button className={tab==="learn"?"active":""} onClick={()=>setTab("learn")}>01 <b>Learn</b></button>{hasReviewedProcedure&&<button className={tab==="procedure"?"active":""} onClick={()=>setTab("procedure")}>02 <b>Prepare</b></button>}<button className={tab==="practice"?"active":""} onClick={()=>setTab("practice")}>{hasReviewedProcedure?"03":"02"} <b>Rehearse</b></button><button className={tab==="assess"?"active":""} onClick={()=>setTab("assess")}>{hasReviewedProcedure?"04":"03"} <b>Check</b></button></div>
 {tab==="learn"?<><div className="room-layout"><aside className="lesson-outline"><div className="outline-top"><b>SKILL CONTENT</b><span>{done}/{course.lessons.length}</span></div><div className="outline-track"><i style={{width:pct+"%"}}/></div>{course.lessons.map((l,i)=><button key={l.title} className={lesson===i?"lesson-current":""} onClick={()=>onSelectLesson(i)}><span className="lesson-index">{completed.includes(course.id+":"+i)?"✓":String(i+1).padStart(2,"0")}</span><span>{l.title}<small>{l.minutes} min</small></span></button>)}</aside><article className="lesson-content"><div className="lesson-heading"><span>LESSON {String(lesson+1).padStart(2,"0")} OF {String(course.lessons.length).padStart(2,"0")}</span><span>{current.minutes} MIN READ</span></div><h2>{current.title}</h2>{current.videoId?<VideoEmbed key={current.videoId} videoId={current.videoId} title={current.videoTitle||current.title} source={current.videoSource||course.source}/>:<div className="lesson-photo"><Image className="cover-photo" src={course.image} alt={course.imageAlt} fill sizes="(max-width: 760px) 100vw, 36vw"/><a className="lesson-image-credit" href={course.imageSource||"https://unsplash.com/license"} target="_blank" rel="noreferrer">Photo: {course.imageCredit||"Unsplash contributor"} · View photo ↗</a></div>}<div className="lesson-copy">{current.paragraphs.map((p,i)=><p key={i}>{p}</p>)}{current.bullets&&<><h3>Key points</h3><ul>{current.bullets.map(b=><li key={b}>{b}</li>)}</ul></>}</div><div className="source-line">SOURCES: <a href={course.sourceUrl} target="_blank" rel="noreferrer">{course.source} ↗</a>{course.references?.map(r=><span key={r.url}> · <a href={r.url} target="_blank" rel="noreferrer">{r.label} ↗</a></span>)}</div><div className="lesson-controls"><button className="outline-button" disabled={lesson===0} onClick={()=>onSelectLesson(lesson-1)}>Previous</button><button className="primary-button" onClick={onComplete}>{completed.includes(course.id+":"+lesson)?"Completed ✓":"Mark lesson complete"} <Arrow/></button></div></article></div><StudyNotes notes={notes} onCreate={({title,body})=>onAddNote(title,body)} onUpdate={(id,{title,body})=>onEditNote(id,title,body)} onDelete={onDeleteNote}/></>:
 tab==="procedure"&&hasReviewedProcedure?<ProcedureTab skill={course}/>:tab==="practice"?<PracticeLab items={course.practiceItems} onAttempt={onRecordPractice} onContinue={()=>setTab("assess")}/>: <div className="assessment-layout"><div className="assessment-intro"><div className="eyebrow">KNOWLEDGE CHECK</div><h2>Check what you understood.</h2><p>This short assessment checks the concepts covered in the learning path. It does not assess hands-on clinical competence.</p>{savedScore!==undefined&&<div className="saved-score">Previous result <b>{savedScore}%</b></div>}</div><div className="assessment-paper"><div className="assessment-question" key={currentQuestion.prompt}><span>QUESTION {assessmentIndex+1} OF {course.assessment.length}</span><h3>{currentQuestion.prompt}</h3><p className="question-outcome">Learning outcome: {course.learningOutcomes.find((outcome)=>outcome.id===currentQuestion.mapsToOutcome)?.title||"General knowledge"}</p>{currentQuestion.isCriticalSafetyItem&&<span className="critical-label">Safety-critical item</span>}{currentQuestion.options.map((option,index)=><label key={option} className={"assessment-option "+(assessmentAnswers[assessmentIndex]===index?"chosen":"")}><input type="radio" name={"q"+assessmentIndex} checked={assessmentAnswers[assessmentIndex]===index} onChange={()=>{const answers=[...assessmentAnswers];answers[assessmentIndex]=index;setAssessmentAnswers(answers);setAssessmentDone(false);setAssessmentFeedbackShown(false)}}/>{option}</label>)}{assessmentAnswers[assessmentIndex]>=0&&!assessmentFeedbackShown&&<button className="outline-button assessment-check-answer" onClick={()=>setAssessmentFeedbackShown(true)}>Check answer</button>}{assessmentFeedbackShown&&<p className={assessmentAnswers[assessmentIndex]===currentQuestion.answer?"answer-good":"answer-review"} role="status">{assessmentAnswers[assessmentIndex]===currentQuestion.answer?"Correct. ":"Review: "}{currentQuestion.explanation}</p>}<div className="assessment-stepper"><button className="secondary-button" disabled={assessmentIndex===0} onClick={()=>{setAssessmentIndex(index=>Math.max(0,index-1));setAssessmentFeedbackShown(false)}}>Previous</button><span>Question {assessmentIndex+1} of {course.assessment.length}</span>{assessmentIndex<course.assessment.length-1?<button className="primary-button" disabled={!assessmentFeedbackShown} onClick={()=>{setAssessmentIndex(index=>Math.min(course.assessment.length-1,index+1));setAssessmentFeedbackShown(false)}}>Next question <Arrow/></button>:<button className="primary-button" disabled={!assessmentFeedbackShown||assessmentAnswers.some(answer=>answer<0)} onClick={submitAssessment}>Finish assessment <Arrow/></button>}</div></div>{assessmentDone?<section className="assessment-result" aria-live="polite" aria-labelledby="assessment-result-title">
 <div className="assessment-result-heading"><span>KNOWLEDGE CHECK RESULT</span><b className="assessment-status">Knowledge-checked</b></div>
 <h3 id="assessment-result-title">Your result, by learning area.</h3>
 <div className="assessment-answer-review" aria-label="Answer review">{course.assessment.map((question,index)=><article className="assessment-answer-review-item" key={question.prompt}><div className="assessment-answer-review-label">QUESTION {index+1} OF {course.assessment.length}</div><h4>{question.prompt}</h4><p className={assessmentAnswers[index]===question.answer?"answer-good":"answer-review"}>{assessmentAnswers[index]===question.answer?"Your answer is correct.":"Your answer: "+question.options[assessmentAnswers[index]]}</p><p><strong>Best answer:</strong> {question.options[question.answer]}</p><p>{question.explanation}</p><small>Learning outcome: {course.learningOutcomes.find((outcome)=>outcome.id===question.mapsToOutcome)?.title||"General knowledge"}</small></article>)}</div>
 <div className="assessment-result-grid">
  <div className="assessment-result-card"><span>General knowledge</span><strong>{generalItems.length?generalCorrect+"/"+generalItems.length:"—"}</strong><small>{generalItems.length?(generalCorrect===generalItems.length?"All correct":generalScore+"% of general questions correct"):"No general questions in this check"}</small></div>
  <div className={"assessment-result-card "+(criticalItems.length>0&&criticalCorrect<criticalItems.length?"assessment-result-card--review":"")}><span>Safety-critical items</span><strong>{criticalItems.length?criticalCorrect+"/"+criticalItems.length:"Not classified"}</strong><small>{criticalItems.length?(criticalCorrect===criticalItems.length?"All designated items correct":"Needs review · "+criticalCorrect+" of "+criticalItems.length+" correct"):"No items designated by a qualified reviewer"}</small></div>
 </div>
 {criticalItems.length>0&&criticalCorrect<criticalItems.length&&<p className="assessment-critical-note"><strong>Review before practical rehearsal.</strong> One or more designated safety-critical questions need another look. Revisit the explanations below and use your educator&apos;s guidance.</p>}
 {missedOutcomes.length>0?<div className="assessment-outcome-review"><strong>Revisit these outcomes:</strong><ul>{missedOutcomes.map((outcome)=><li key={outcome}>{outcome}</li>)}</ul></div>:<p className="assessment-outcome-complete">No mapped learning outcomes were missed in this attempt.</p>}
 <fieldset className="confidence-reflection"><legend>How confident do you feel about this topic now?</legend><p>Rate your own understanding after this attempt. This is a reflection, not an assessment of practical competence.</p><div className="confidence-options">{([1,2,3,4,5] as const).map((rating)=><label key={rating} className={selfRating===rating?"selected":""}><input type="radio" name="skill-confidence" value={rating} checked={selfRating===rating} onChange={()=>onSetSelfRating(rating)}/><span>{rating}</span><small>{["Not confident","Slightly","Moderate","Confident","Very confident"][rating-1]}</small></label>)}</div>{selfRating&&<p className="confidence-saved" role="status">Your confidence reflection is saved on this device.</p>}</fieldset>
 {criticalItems.length===0&&<p className="assessment-governance-note">No questions in this preview have been designated as safety-critical by a qualified clinical reviewer. This category will remain unclassified until that review exists.</p>}
 <p className="assessment-result-boundary">This is a knowledge check only. It is not a pass, qualification or proof of hands-on competence.</p>
 <div className="assessment-result-actions"><button className="secondary-button" onClick={()=>setTab("learn")}>Review learning content</button><button className="outline-button" onClick={()=>{setAssessmentAnswers(Array(course.assessment.length).fill(-1));setAssessmentDone(false);setAssessmentIndex(0);setAssessmentFeedbackShown(false)}}>Try again</button></div>
 </section>:null}</div></div>}
 <div className="clinical-boundary"><b>Educational use</b><p>ClinStep supports independent preparation. It does not replace current institutional policy, clinical placement, supervised skills-lab instruction or formal assessment of hands-on competence. Do not enter patient-identifiable information.</p></div><ClinicalIssueReport skill={course}/>
 </section>
}
function VideoEmbed({videoId,title,source}:{videoId:string;title:string;source:string}){const [playing,setPlaying]=useState(false);return <div className="video-frame">{playing?<iframe src={"https://www.youtube-nocookie.com/embed/"+videoId+"?autoplay=1&rel=0&playsinline=1"} title={title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy"/>:<button className="video-preview" onClick={()=>setPlaying(true)} aria-label={"Play video: "+title}><Image className="video-thumb" src={"https://i.ytimg.com/vi/"+videoId+"/hqdefault.jpg"} alt={title+" video thumbnail"} width={480} height={360} unoptimized/><span className="video-play"><i>▶</i> Play video</span></button>}<div className="video-caption"><span>VIDEO · {source.toUpperCase()}</span><a href={"https://www.youtube.com/watch?v="+videoId} target="_blank" rel="noreferrer">Open on YouTube ↗</a></div></div>}
function PilotFeedback(){const [courseId,setCourseId]=useState(courses[0].id);const [rating,setRating]=useState("4");const [comment,setComment]=useState("");const [status,setStatus]=useState("");async function share(){const course=courses.find(c=>c.id===courseId);const report="CLINSTEP STUDENT PILOT FEEDBACK\nCourse: "+(course?.title||"Not selected")+"\nUsefulness: "+rating+"/5\nFeedback: "+(comment.trim()||"No written comment") +"\n\nSent by a student tester. No patient information included.";try{if(typeof navigator!=="undefined"&&navigator.share){await navigator.share({title:"ClinStep pilot feedback",text:report});setStatus("Feedback shared. Thank you.");}else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(report);setStatus("Feedback copied. Paste it into WhatsApp or your class group.");}else{setStatus("Copy this feedback manually: "+report);}}catch(error){if(error instanceof Error&&error.name==="AbortError")return;try{await navigator.clipboard.writeText(report);setStatus("Feedback copied. Paste it into WhatsApp or your class group.");}catch{setStatus("Sharing is unavailable in this browser. Try opening ClinStep in Chrome.");}}}return <div className="pilot-feedback"><div className="eyebrow">HELP US IMPROVE CLINSTEP</div><h2>How did this learning route work for you?</h2><p>Your feedback helps us improve the student experience. Do not include patient names, records or other personal health information.</p><label>Which course did you try?<select value={courseId} onChange={e=>setCourseId(e.target.value)}>{courses.map(c=><option key={c.id} value={c.id}>{c.title}</option>)}</select></label><label>How useful was it?<select value={rating} onChange={e=>setRating(e.target.value)}><option value="1">1 — Not useful</option><option value="2">2 — Slightly useful</option><option value="3">3 — Okay</option><option value="4">4 — Useful</option><option value="5">5 — Very useful</option></select></label><label>What worked, confused you or needs improvement?<textarea value={comment} onChange={e=>setComment(e.target.value)} placeholder="For example: the video helped, but I could not find the next lesson..." rows={3}/></label><button className="primary-button" onClick={share}>Share feedback <Arrow/></button>{status&&<p className="feedback-status" role="status">{status}</p>}</div>}
function About(){return <section className="about-page"><div className="eyebrow">THE CLINSTEP APPROACH</div><h1>Better prepared for the practical.</h1><p className="about-lead">Healthcare students can find demonstrations, notes and checklists in many different places. ClinStep brings selected resources into a clear learning route: understand the concept, rehearse a decision, then check what you have learned.</p><div className="about-photo"><Image className="cover-photo" src={photoIdentification} alt="Nursing students practising patient care with an instructor in a simulation laboratory" fill sizes="100vw"/></div><div className="about-columns"><div><h2>For students</h2><p>One place to discover a topic, follow a short lesson sequence, watch relevant demonstrations, practice with a fictional scenario and revisit progress.</p></div><div><h2>For educators</h2><p>A structured way to organise preparation around learning outcomes. Local curriculum mapping and educator review are required before procedure content is published as approved instruction.</p></div><div><h2>For institutions</h2><p>A potential companion to skills-lab teaching and clinical placement. The current release is an early product prototype, not a validated institutional solution.</p></div></div><div className="about-source"><b>How a ClinStep learning path works</b><p><strong>Learn.</strong> Short written lessons and relevant videos with links to the original publisher.</p><p><strong>Rehearse.</strong> Fictional decision scenarios, sequence reconstruction and error recognition with feedback.</p><p><strong>Check.</strong> An outcome-mapped knowledge check with a saved result. It measures knowledge, not hands-on competence.</p><p><strong>Continue.</strong> Lesson progress and saved courses stay in the learner’s browser. No account or patient data is collected.</p></div><div className="about-source pilot-note"><b>What we are validating next</b><p>ClinStep is seeking a qualified nursing educator and a small student cohort to review one programme-aligned learning path. The pilot will test clarity, relevance, mobile usability, lesson completion and educator approval before the content library expands.</p><p>There are no claimed user numbers, learning-outcome results or institutional partnerships at this stage.</p></div><PilotFeedback/><div className="about-source"><b>Clinical boundary and sources</b><p>Digital preparation supports but does not replace supervised practical learning, clinical placement, institutional procedures or formal assessment of hands-on skills.</p><a href="https://www.who.int/publications/i/item/simulation-training-in-nursing-and-midwifery-education" target="_blank" rel="noreferrer">WHO simulation education guidance ↗</a><span className="photo-attribution">Photography: credited Unsplash contributors. <a href="https://unsplash.com/license" target="_blank" rel="noreferrer">Unsplash licence ↗</a></span></div></section>}
