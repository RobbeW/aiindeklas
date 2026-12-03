import { mountNavigationDrawer } from '../ui/navigation-drawer.ts';
import { assertTrainingTrack } from '../tracks/catalog.ts';
import { trackIdentity,type CircuitDocument } from '../tracks/document.ts';
import { buildRoute } from '../tracks/route.ts';
import { createInitialLibrary,saveCircuit,getTrainingDocuments,type CircuitLibrary } from '../tracks/library.ts';
import { mountCircuitLibrary } from '../tracks/library-view.ts';
import { mountCircuitWorkshop } from '../tracks/workshop-view.ts';
import { mountGenerationView } from './generation-view.ts';
import { mountEvolutionLesson } from './evolution-lesson.ts';
import { mountCarLessonIllustration } from './lesson-illustrations.ts';
import type { EvolutionProgress } from '../evolution/generation-job.ts';
import { mountCarPlayView } from './play-view.ts';
import { mountCarImitationView,type CarTeachState } from './imitation-view.ts';
import { mountCarPracticeView } from './practice-view.ts';
import type { CarPracticeProgress } from './practice-adapter.ts';
import { mountCarRaceView } from './race-view.ts';
import { mountCarComparisonView } from './comparison-view.ts';
import type { EvaluationRecord } from '../evaluation/records.ts';
import { stableIdentity } from '../core/identity.ts';
import { MAX_ANSWER_LENGTH } from '../flappy/lesson-notes.ts';
import type { CarLessonNotes,CarLessonStep,LessonPage } from './lesson-notes.ts';
import { beginScreenLoad, latestNavigation } from '../ui/screen-motion.ts';
import { mountActiveMarker } from '../ui/active-marker.ts';
import intro from '../content/car-intro.nl.json';
import '../styles/car-lesson.css';
export interface CarLearningState {readonly document:CircuitDocument;readonly draft?:CircuitDocument;readonly library?:CircuitLibrary;readonly notes?:CarLessonNotes;readonly teach?:CarTeachState;readonly practice?:CarPracticeProgress;readonly records:readonly EvaluationRecord[];readonly evolution?:EvolutionProgress;}
const entries=[['play','1 · Rijd'],['edit','2 · Bouw circuit'],['tracks','3 · Kies oefencircuits'],['population','4 · Evolueer'],['compare','5 · Vergelijk']] as const;
const legacy=[['teach','Extra · Rijvoorbeelden'],['practice','Extra · Eén model oefenen']] as const;
const pages=[['before','Vooraf'],['experiment','Experiment'],['after','Terugblik']] as const;
const esc=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export async function mountCarLearningView(root:HTMLElement,options:{state?:CarLearningState;initialStep?:string;initialLesson?:LessonPage;onStepChange?:(step:string,page:LessonPage)=>void;onChange?:(state:CarLearningState)=>void}={}){
 let state:CarLearningState=options.state??{document:createInitialLibrary().entries[0]!.document,records:[]},disposed=false,epoch=0;
 if(!state.library){let library=createInitialLibrary();try{assertTrainingTrack(state.document);if(!library.entries.some(e=>trackIdentity(e.document)===trackIdentity(state.document)))library=saveCircuit(library,'Mijn bewaarde circuit',state.document);}catch{/* Reserved legacy test document remains available to drive, outside training. */}state={...state,library};}
 let active:{dispose():void}|undefined,currentStep:CarLessonStep='play',currentPage:LessonPage='before';
 let screenMotion: ReturnType<typeof beginScreenLoad> | undefined;
 const navigation = latestNavigation();
 root.innerHTML='<div class="view-main car-learning car-lesson"><div class="exercise-menu"><nav aria-label="Leerroute raceauto"></nav></div><nav class="lesson-pages" aria-label="Onderdelen van de oefening"></nav><div class="lesson-page-content"></div><nav class="lesson-actions" aria-label="Verder in deze oefening"></nav></div>';
 const nav=root.querySelector<HTMLElement>('.exercise-menu nav')!,stage=root.querySelector<HTMLElement>('.lesson-page-content')!,pageNav=root.querySelector<HTMLElement>('.lesson-pages')!,actions=root.querySelector<HTMLElement>('.lesson-actions')!;
 const menu=mountNavigationDrawer(root.querySelector<HTMLElement>('.exercise-menu')!,{label:'Open oefeningen',kind:'exercise'});
 const pageMarker = mountActiveMarker(pageNav);
 const publish=()=>{if(!disposed)options.onChange?.(state);};
 const all=[...entries,...legacy];
 const addAction=(text:string,step:CarLessonStep,page:LessonPage,secondary=false)=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.className=secondary?'secondary':'';b.onclick=()=>show(step,page,true);actions.append(b);};
 const answer=(field:'prediction'|'reflection',label:string)=>{const wrap=document.createElement('div');wrap.className='lesson-answer';const l=document.createElement('label'),input=document.createElement('textarea');input.id=`car-answer-${currentStep}-${field}`;input.rows=3;input.maxLength=MAX_ANSWER_LENGTH;input.value=state.notes?.[currentStep]?.[field]??'';l.htmlFor=input.id;l.textContent=label;const step=currentStep;input.oninput=()=>{state={...state,notes:{...state.notes,[step]:{prediction:'',reflection:'',...state.notes?.[step],[field]:input.value}}};publish();};wrap.append(l,input);return wrap;};
 const useDocument=(document:CircuitDocument)=>{buildRoute(document);const changed=trackIdentity(document)!==trackIdentity(state.document);state={...state,document,draft:document,...(changed?{practice:undefined,teach:state.teach?{...state.teach,stale:!!state.teach.imitation}:undefined}:{})};publish();};
 function show(step:CarLessonStep,page:LessonPage='before',focus=false){
  if(!focus){render(step,page,false);return;}
  navigation.run(async()=>{render(step,page,true);await screenMotion?.finished;});
 }
 function render(step:CarLessonStep,page:LessonPage,focus:boolean){
  if(disposed)return;if(step==='edit'&&page==='after')page='experiment';
  const token=++epoch;active?.dispose();active=undefined;currentStep=step;currentPage=page;
  const phase=intro.phases.find(p=>p.id===step)!;const index=entries.findIndex(([id])=>id===step);
  for(const b of nav.querySelectorAll<HTMLButtonElement>('[data-step]'))if(b.dataset.step===step)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
  for(const b of pageNav.querySelectorAll<HTMLButtonElement>('[data-page]')){
   b.hidden=step==='edit'&&b.dataset.page==='after';
   if(b.dataset.page===page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
  }
  menu.setCurrent(all.find(([id])=>id===step)![1]);options.onStepChange?.(step,page);actions.replaceChildren();
  screenMotion?.cancel();
  const host=document.createElement('div');host.className=`car-lesson-screen car-lesson-screen--${page}`;stage.replaceChildren(host);
  if(page==='before'){
   host.innerHTML=`<section class="card car-brief"><p class="eyebrow">${esc(all.find(([id])=>id===step)![1])} · Vooraf</p><h1 tabindex="-1">${esc(phase.title)}</h1>${step==='population'?'':`<p class="lesson-explanation">${esc(phase.explanation)}</p>`}<div class="car-illustration-host"></div><div class="car-answers"></div></section>`;
   const art=host.querySelector<HTMLElement>('.car-illustration-host')!;
   if(step==='population')active=mountEvolutionLesson(art,{onContinue:()=>show('population','experiment',true)});
   else if(['play','edit','tracks','compare'].includes(step))active=mountCarLessonIllustration(art,step as 'play'|'edit'|'tracks'|'compare');
   host.querySelector('.car-answers')!.append(answer('prediction',phase.prediction));addAction('Naar het experiment',step,'experiment');
  }else if(page==='after'){
   host.innerHTML=`<section class="card car-brief"><p class="eyebrow">${esc(all.find(([id])=>id===step)![1])} · Terugblik</p><h1 tabindex="-1">Wat heb je ontdekt?</h1><div class="car-result-summary"></div><div class="car-answers"></div></section>`;
   const summary=host.querySelector<HTMLElement>('.car-result-summary')!;
   if(step==='tracks')summary.textContent=`Je oefenreeks: ${state.library!.selectedIds.map(id=>state.library!.entries.find(e=>e.id===id)?.name).filter(Boolean).join(' → ')||'nog geen circuits gekozen'}.`;
   if(step==='population'&&state.evolution){
    const evolution=state.evolution;
    const currentIds=state.library!.selectedIds.map(id=>trackIdentity(state.library!.entries.find(entry=>entry.id===id)!.document));
    const earlier=stableIdentity(evolution.trainingTrackIds)!==stableIdentity(currentIds);
    summary.textContent=`${earlier?'Eerdere oefenreeks · ':''}${evolution.completedGenerations} ${evolution.completedGenerations===1?'generatie':'generaties'} · ${evolution.evaluatedEpisodes} complete ritten · ${(evolution.elapsedMs/1000).toFixed(1).replace('.',',')} seconden oefentijd.`;
    const first=evolution.records[0],last=evolution.records.at(-1);
    if(first&&last){
     const scores=document.createElement('p');
     const format=(score:number)=>score.toLocaleString('nl-BE',{maximumFractionDigits:2});
     const describe=(label:string,record:typeof first)=>`${label} (generatie ${record.generation+1}): beste ${format(record.bestFitness)}, gemiddeld ${format(record.meanFitness)}`;
     scores.textContent=`${describe('Eerste',first)}${last===first?'':` · ${describe('Laatste',last)}`}.`;summary.append(scores);
    }
   }
   if(phase.reflection)host.querySelector('.car-answers')!.append(answer('reflection',phase.reflection));
   addAction('Terug naar het experiment',step,'experiment',true);const next=entries[index+1];if(index>=0&&next)addAction(`Volgende: ${next[1].replace(/^\d+ · /,'')}`,next[0],'before');
  }else{
   host.innerHTML='<h1 class="car-experiment-title" tabindex="-1"></h1><div class="car-experiment-host"></div>';
   host.querySelector('h1')!.textContent=phase.title;const experiment=host.querySelector<HTMLElement>('.car-experiment-host')!;
   addAction('Terug naar vooraf',step,'before',true);
   if(step==='edit')addAction('Volgende: Kies oefencircuits','tracks','before');
   else addAction('Naar de terugblik',step,'after');
   try{
    if(step==='play')active=mountCarPlayView(experiment,{document:state.document});
    else if(step==='edit')active=mountCircuitWorkshop(experiment,{document:state.draft??state.document,onChange:draft=>{state={...state,draft};publish();},onTest:document=>{useDocument(document);show('play','experiment',true);},onSave:(name,document)=>{state={...state,library:saveCircuit(state.library!,name,document)};useDocument(document);}});
    else if(step==='tracks')active=mountCircuitLibrary(experiment,{state:state.library!,onChange:library=>{state={...state,library};publish();},onChoose:entry=>{
     const open=()=>{useDocument(entry.document);show('edit','experiment',true);};
     if(state.draft&&trackIdentity(state.draft)!==trackIdentity(state.document)){
      experiment.querySelector('.circuit-replace-choice')?.remove();const panel=document.createElement('section');panel.className='card circuit-replace-choice';panel.setAttribute('role','alert');const text=document.createElement('p');text.textContent='Je ontwerp bevat wijzigingen die nog niet als circuit zijn bewaard. Bewaar het eerst in de bouwer, of kies bewust een ander circuit.';const keep=document.createElement('button');keep.type='button';keep.textContent='Terug naar mijn ontwerp';keep.onclick=()=>show('edit','experiment',true);const replace=document.createElement('button');replace.type='button';replace.className='secondary';replace.textContent='Open toch het andere circuit';replace.onclick=open;panel.append(text,keep,replace);experiment.prepend(panel);keep.focus();
     }else open();
    }});
    else if(step==='population')active=mountGenerationView(experiment,{document:state.document,documents:getTrainingDocuments(state.library!),progress:state.evolution,showIntro:false,onProgress:evolution=>{if(token===epoch&&!disposed){state={...state,evolution};publish();}}});
    else if(step==='teach')active=mountCarImitationView(experiment,{document:state.document,state:state.teach,onChange:teach=>{const changed=state.teach?.imitation&&stableIdentity(state.teach.imitation)!==stableIdentity(teach.imitation??null);state={...state,teach,practice:changed||teach.stale?undefined:state.practice};publish();}});
    else if(step==='practice')active=mountCarPracticeView(experiment,{document:state.document,source:state.teach?.stale?undefined:state.teach?.imitation,progress:state.teach?.stale?undefined:state.practice,onProgress:practice=>{state={...state,practice};publish();}});
    else {
     const models=[...new Map([...(state.evolution?.milestones??[]),state.evolution?.champion,...(!state.evolution?.champion?[state.teach?.initial,...(!state.teach?.stale?[state.teach?.imitation,state.practice?.snapshot]:[])]:[])].filter((s):s is NonNullable<typeof s>=>!!s).map(s=>[stableIdentity(s),s])).values()];
     const raceHost=document.createElement('div'),details=document.createElement('details'),summary=document.createElement('summary'),measurements=document.createElement('div');details.className='context-help';summary.textContent='Bewaarde modellen vergelijken';details.append(summary,measurements);experiment.append(raceHost,details);
     const race=mountCarRaceView(raceHost,{document:state.document,circuits:state.library!.entries.map(e=>({name:e.name,document:e.document})),model:state.evolution?.champion??(!state.teach?.stale?(state.practice?.snapshot??state.teach?.imitation):undefined),onTrain:()=>show('population','experiment',true)});
     let comparison:ReturnType<typeof mountCarComparisonView>|undefined;
     details.ontoggle=()=>{if(token!==epoch||disposed)return;if(details.open){race.pause();comparison??=mountCarComparisonView(measurements,{models,records:state.records,onRecords:records=>{state={...state,records};publish();}});}else{comparison?.dispose();comparison=undefined;}};
     active={dispose(){details.ontoggle=null;comparison?.dispose();race.dispose();}};
    }
   }catch(e){const p=document.createElement('p');p.setAttribute('role','alert');p.textContent=e instanceof Error?e.message:String(e);experiment.append(p);}
   const duplicate=experiment.querySelector('h2');if(duplicate?.textContent?.replace(/[.!?]+$/,'')===phase.title.replace(/[.!?]+$/,''))duplicate.hidden=true;
  }
  if(focus){
   const label = page === 'experiment' ? 'Het circuit klaarmaken…' : page === 'after' ? 'Je terugblik openen…' : 'De rijles openen…';
   screenMotion = beginScreenLoad(stage, host, label, page==='experiment'?(step==='edit'?'editor':'playfield'):page==='after'?'results':'reading');
   screenMotion.ready();
   const heading=host.querySelector<HTMLElement>('h1')!;heading.focus({preventScroll:true});root.scrollIntoView({block:'start',behavior:'instant'});
  }
 }
 for(const [key,text]of entries){const b=document.createElement('button');b.type='button';b.className='secondary';b.textContent=text;b.dataset.step=key;b.onclick=()=>show(key,'before',true);nav.append(b);}
 for(const[key,text]of pages){const b=document.createElement('button');b.type='button';b.className='secondary';b.textContent=text;b.dataset.page=key;b.onclick=()=>navigation.run(async()=>{
  if(currentPage===key)return;
  render(currentStep,key,true);await screenMotion?.finished;
 });pageNav.append(b);}
 publish();show(all.some(([id])=>id===options.initialStep)?options.initialStep as CarLessonStep:'play',options.initialLesson??'before');
 return{getState:()=>state,dispose(){disposed=true;epoch++;navigation.clear();screenMotion?.cancel();active?.dispose();pageMarker.dispose();menu.dispose();root.replaceChildren();}};
}
