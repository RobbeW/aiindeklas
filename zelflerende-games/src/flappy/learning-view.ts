import { mountNavigationDrawer } from '../ui/navigation-drawer.ts';
import { mountControlTour } from '../ui/control-tour.ts';
import { mountFlappyDuelView } from './duel-view.ts';
import { mountFlappyTeachView,type TeachState } from './teach-view.ts';
import { mountFlappyPracticeView } from './practice-view.ts';
import { practiceCheckText } from '../ui/practice-check-text.ts';
import { mountModelMatchView } from './model-match-view.ts';
import {mountLessonIllustration} from './lesson-illustrations.ts';
import type { PolicySnapshot } from '../learning/policy-snapshot.ts';
import type { PracticeProgress } from '../learning/practice-job.ts';
import { stableIdentity,type EvaluationRecord } from '../evaluation/records.ts';
import { BernoulliPolicy } from '../learning/policy.ts';
import { createPolicySnapshot } from '../learning/policy-snapshot.ts';
import { MAX_ANSWER_LENGTH,type FlappyLessonNotes,type FlappyLessonStep,type LessonAnswers,type LessonPage } from './lesson-notes.ts';
import { flappyTourSteps } from './lesson-tour.ts';
import { mountRewardLesson } from './reward-lesson.ts';
import { mountFlappyArenaView } from './arena-view.ts';
import { beginScreenLoad, latestNavigation } from '../ui/screen-motion.ts';
import { mountActiveMarker } from '../ui/active-marker.ts';
import intro from '../content/flappy-intro.nl.json';
import '../styles/flappy-lesson.css';

export interface FlappyLearningState {
 readonly teach?:TeachState;readonly postRl?:PolicySnapshot;readonly practice?:PracticeProgress;
 readonly human:readonly EvaluationRecord[];readonly records?:readonly EvaluationRecord[];readonly notes?:FlappyLessonNotes;
}
const esc=(text:string)=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
type ExperienceStep=FlappyLessonStep|'arena';
const tabs=[['play','1 · Speel'],['teach','2 · Doe het voor'],['practice','3 · Oefen zelfstandig'],['compare','4 · Vergelijk'],['arena','5 · Daag het AI-model uit']] as const;
const pages=[['before','Vooraf'],['experiment','Experiment'],['after','Terugblik']] as const;
export async function mountFlappyLearningView(root:HTMLElement,options:{state?:FlappyLearningState;initialStep?:string;initialLesson?:LessonPage;onStepChange?:(step:string,page:LessonPage)=>void;onChange?:(state:FlappyLearningState)=>void}={}) {
 root.innerHTML='<div class="learning-shell flappy-lesson"><div class="exercise-menu"><nav aria-label="Flappy leerroute"></nav></div><nav class="lesson-pages" aria-label="Onderdelen van de oefening"></nav><div class="lesson-page-content"></div><nav class="lesson-actions" aria-label="Verder in deze oefening"></nav></div>';
 const nav=root.querySelector('nav')!,content=root.querySelector<HTMLElement>('.lesson-page-content')!,pageNav=root.querySelector<HTMLElement>('.lesson-pages')!,actions=root.querySelector<HTMLElement>('.lesson-actions')!;
 const menu=mountNavigationDrawer(root.querySelector<HTMLElement>('.exercise-menu')!,{label:'Open oefeningen',kind:'exercise'});
 let active:{dispose():void}|undefined,tour:ReturnType<typeof mountControlTour>|undefined,epoch=0,disposed=false;
 let screenMotion: ReturnType<typeof beginScreenLoad> | undefined;
 const navigation = latestNavigation();
 const pageMarker = mountActiveMarker(pageNav);
 let currentTab:FlappyLessonStep='play',currentPage:LessonPage='before';
 let teach=options.state?.teach,postRl=options.state?.postRl,practice=options.state?.practice,notes:FlappyLessonNotes={...options.state?.notes};
 let human:readonly EvaluationRecord[]=options.state?.human??[],modelRecords=options.state?.records??[];
 let imitationId=teach?.imitationSnapshot&&!teach.imitationIsStale?stableIdentity(teach.imitationSnapshot.parameters):'';
 const getState=():FlappyLearningState=>({teach,postRl,practice,human,records:modelRecords,notes});
 const publish=()=>options.onChange?.(getState());
 const updateTeach=(value:TeachState)=>{const id=value.imitationSnapshot&&!value.imitationIsStale?stableIdentity(value.imitationSnapshot.parameters):'';if(id!==imitationId){postRl=undefined;practice=undefined;imitationId=id;}teach=value;publish();};
 const answer=(field:keyof LessonAnswers,label:string,hypotheses?:readonly string[])=>{
  const wrapper=document.createElement('div');wrapper.className='lesson-answer';const caption=document.createElement('label'),input=document.createElement('textarea');
  input.id=`answer-${currentTab}-${field}`;input.rows=3;input.maxLength=MAX_ANSWER_LENGTH;input.value=notes[currentTab]?.[field]??'';caption.htmlFor=input.id;caption.textContent=label;
  const step=currentTab;input.addEventListener('input',()=>{notes={...notes,[step]:{prediction:'',reflection:'',nextTry:'',...notes[step],[field]:input.value}};publish();});wrapper.append(caption);
  if(hypotheses){
   const list=document.createElement('ul');list.id=`${input.id}-hypotheses`;
   for(const hypothesis of hypotheses){const item=document.createElement('li');item.textContent=hypothesis;list.append(item);}
   input.setAttribute('aria-describedby',list.id);wrapper.append(list);
  }
  wrapper.append(input);return wrapper;
 };
 const addAction=(label:string,page:LessonPage,secondary=false,tab:ExperienceStep=currentTab)=>{const button=document.createElement('button');button.type='button';button.textContent=label;if(secondary)button.className='secondary';button.onclick=()=>void show(tab,page,true);actions.append(button);};
 function show(tab:ExperienceStep,page:LessonPage='before',focus=false){
  if(!focus)return render(tab,page,false);
  navigation.run(async()=>{await render(tab,page,true);await screenMotion?.finished;});
 }
 async function render(tab:ExperienceStep,page:LessonPage,focus:boolean){
  const token=++epoch;tour?.dispose();tour=undefined;active?.dispose();active=undefined;
  root.querySelector('.flappy-lesson')!.classList.toggle('flappy-lesson--arena',tab==='arena');pageNav.hidden=tab==='arena';
  if(tab==='arena')page='experiment';else currentTab=tab;currentPage=page;
  screenMotion?.cancel();
  const host=document.createElement('div');host.className=`lesson-screen lesson-screen--${page}`;content.replaceChildren(host);actions.replaceChildren();
  const label = page === 'experiment' ? 'Het speelveld klaarmaken…' : page === 'after' ? 'Je terugblik openen…' : 'De vliegles openen…';
  const motion = focus ? beginScreenLoad(content, host, label, page==='experiment'?'playfield':page==='after'?'results':'reading') : undefined;
  screenMotion = motion;
  try {
  for(const b of nav.querySelectorAll('button'))if(b.dataset.tab===tab)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
  for(const b of pageNav.querySelectorAll('button'))if(b.dataset.page===page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
  options.onStepChange?.(tab,page);menu.setCurrent(tabs.find(([id])=>id===tab)![1]);
  if(tab==='arena'){
   try{const view=await mountFlappyArenaView(host,{snapshot:postRl,onPractice:()=>void show('practice','experiment',true)});if(disposed||token!==epoch){view.dispose();return;}active=view;}
   catch(e){if(token===epoch&&!disposed){const p=document.createElement('p');p.setAttribute('role','alert');p.textContent=e instanceof Error?e.message:String(e);host.append(p);}}
   if(focus&&token===epoch&&!disposed){const heading=host.querySelector<HTMLElement>('h1');heading?.setAttribute('tabindex','-1');heading?.focus({preventScroll:true});root.scrollIntoView({block:'start',behavior:'instant'});}return;
  }
  const phase=intro.phases.find(p=>p.id===tab)!;
  if(page==='before'){
   host.innerHTML=`<section class="card lesson-brief"><p class="eyebrow">${esc(tabs.find(([id])=>id===tab)![1])} · Vooraf</p><h1 tabindex="-1" class="lesson-screen-title">${esc(phase.title)}</h1><p class="lesson-explanation">${esc(phase.explanation)}</p><div class="lesson-illustration-host"></div>${tab==='compare'?`<ol class="compare-lineup">${phase.instructions?.map(line=>`<li>${esc(line)}</li>`).join('')}</ol>`:''}<div class="lesson-reward-host"></div><div class="lesson-answers"></div></section>`;
   const children:{dispose():void}[]=[];
   if(tab!=='compare')children.push(mountLessonIllustration(host.querySelector('.lesson-illustration-host')!,tab,{hasHumanExamples:!!teach?.episodes.some(e=>e.source==='human')}));
   if(tab==='practice')children.push(mountRewardLesson(host.querySelector('.lesson-reward-host')!));
   active={dispose(){children.forEach(child=>child.dispose());}};
   const answers=host.querySelector('.lesson-answers')!;answers.append(answer('prediction',phase.prediction));
   if(tab==='play')answers.append(answer('goal','Wat wil je bereiken?'),answer('avoid','Wat wil je vermijden?'));
   addAction(({play:'Ga spelen',teach:'Doe het voor',practice:'Laat de vogels oefenen',compare:'Vingers aan de knoppen'})[tab],'experiment');
  }else if(page==='after'){
   const prediction=notes[tab]?.prediction;
   host.innerHTML=`<section class="card lesson-brief"><p class="eyebrow">${esc(tabs.find(([id])=>id===tab)![1])} · Terugblik</p><h1 tabindex="-1" class="lesson-screen-title">Wat heb je ontdekt?</h1>${tab==='compare'&&prediction?`<blockquote><strong>Je voorspelling</strong><p>${esc(prediction)}</p></blockquote>`:''}<div class="lesson-results-summary"></div><div class="lesson-answers"></div></section>`;
   if(tab==='practice'&&practice?.trainingRuns?.length){const list=document.createElement('ul');list.className='training-run-list';for(const run of practice.trainingRuns){const li=document.createElement('li');li.textContent=`${run.rounds}${run.requestedRounds&&run.requestedRounds!==run.rounds?` van ${run.requestedRounds}`:''} rondes · ${run.agents} vogels · ${run.mode==='fast'?'snelle training':`${run.speed}×`} · ${(run.elapsedMs/1000).toFixed(1).replace('.',',')} s`;const score=document.createElement('p');score.textContent=run.modelCheck?practiceCheckText(run.modelCheck):`Gemiddelde score tijdens oefenen: ${run.meanScore.toFixed(1).replace('.',',')} punten. Geen test vóór en na deze training bewaard.`;li.append(score);list.append(li);}host.querySelector('.lesson-results-summary')!.append(list);}
   host.querySelector('.lesson-answers')!.append(answer('reflection',phase.reflection,phase.hypotheses));
   if(tab==='play')host.querySelector('.lesson-answers')!.append(answer('nextTry',phase.nextTry??'Hoe presteerde het ongetrainde AI-model? Kan je dit verklaren?'));
   addAction('Terug naar het experiment','experiment',true);const next=tabs[tabs.findIndex(([id])=>id===tab)+1];if(next)addAction(`Volgende: ${next[1].replace(/^\d+ · /,'')}`,'before',false,next[0]);
  }else{
   host.innerHTML='<div class="lesson-experiment-tools"><button type="button" class="secondary lesson-tour-button">Rondleiding</button><p class="lesson-tour-hint" role="status" hidden></p></div><div class="lesson-guidance"></div><div class="lesson-experiment-host"></div>';
   const experiment=host.querySelector<HTMLElement>('.lesson-experiment-host')!;
   if(tab==='practice'&&(!teach?.imitationSnapshot||teach.imitationIsStale)){const b=document.createElement('button');b.className='secondary';b.textContent='Ga naar voorbeelden en train je model';b.onclick=()=>void show('teach','experiment',true);host.querySelector('.lesson-guidance')!.append(b);}
   // Mount the existing simulation only on the experiment page; leaving it stops active work.
   addAction('Terug naar vooraf','before',true);addAction('Naar de terugblik','after');
   try{
    let view:{dispose():void};
    if(tab==='play')view=await mountFlappyDuelView(experiment);
    else if(tab==='teach')view=await mountFlappyTeachView(experiment,{restoreState:teach,onStateChange:s=>{if(token===epoch&&!disposed)updateTeach(s);}});
    else if(tab==='practice'){
     let p:Awaited<ReturnType<typeof mountFlappyPracticeView>>;
     p=await mountFlappyPracticeView(experiment,{onTest:()=>void show('compare','experiment',true),onReset:()=>{postRl=undefined;practice=undefined;p.setSource(teach&&!teach.imitationIsStale?teach.imitationSnapshot:undefined,true);publish();},onSnapshot:(s,progress)=>{if(token===epoch&&!disposed){if(s.stage==='post_rl')postRl=s;practice=progress;publish();}}});
     p.setSource(postRl??(teach&&!teach.imitationIsStale?teach.imitationSnapshot:undefined));if(practice)p.restoreProgress(practice);view=p;
    }else view=await mountModelMatchView(experiment,{onGoTeach:()=>void show('teach','experiment',true),onGoPractice:()=>void show('practice','experiment',true),initial:teach?.initialSnapshot??createPolicySnapshot(new BernoulliPolicy(1222),{stage:'initial'}),imitation:teach&&!teach.imitationIsStale?teach.imitationSnapshot:undefined,postRl,
     demonstrationSeconds:teach?.episodes.filter(e=>e.seed<2000).reduce((n,e)=>n+e.durationSeconds,0)??0,practiceSteps:practice?.cumulativeSteps??practice?.steps,practiceElapsedMs:practice?.cumulativeElapsedMs??practice?.elapsedMs,humanRecords:human,modelRecords,
     onModelRecords:r=>{if(token===epoch&&!disposed){modelRecords=r;publish();}},onHumanRecords:r=>{if(token===epoch&&!disposed){human=r;publish();}}});
    if(disposed||token!==epoch){view.dispose();return;}active=view;
    host.querySelector<HTMLButtonElement>('.lesson-tour-button')!.hidden=tab==='compare';
    tour=mountControlTour(experiment,flappyTourSteps(tab),()=>{
     // Pause running controls before explaining them; training resumes only by an explicit student action.
     for(const selector of ['#duel-pause','#teach-pause','#practice-pause','.flock-pause','#human-pause']){const button=experiment.querySelector<HTMLButtonElement>(selector);if(button&&!button.disabled&&button.textContent?.startsWith('Pauzeer'))button.click();}
    });
    host.querySelector<HTMLButtonElement>('.lesson-tour-button')!.onclick=()=>{const hint=host.querySelector<HTMLElement>('.lesson-tour-hint')!,cancel=experiment.querySelector<HTMLButtonElement>('#cancel-button');if(cancel&&!cancel.disabled){hint.textContent='Laat de training eerst afronden of annuleer ze. Open daarna de rondleiding.';hint.classList.add('is-notice');return;}hint.textContent='Een korte uitleg bij de knoppen. Je kunt die altijd overslaan.';hint.classList.remove('is-notice');tour?.start();};
   }catch(e){if(token===epoch&&!disposed){const p=document.createElement('p');p.setAttribute('role','alert');p.textContent=e instanceof Error?e.message:String(e);experiment.replaceChildren(p);}}
  }
  if(focus&&token===epoch&&!disposed){const heading=host.querySelector<HTMLElement>('h1,h2')??host;heading.tabIndex=-1;heading.focus({preventScroll:true});root.querySelector('.flappy-lesson')?.scrollIntoView({block:'start',behavior:'instant'});}
  } finally {
   motion?.ready();
  }
 }
 for(const [id,text]of tabs){const b=document.createElement('button');b.className='secondary';b.type='button';b.dataset.tab=id;b.textContent=text;b.onclick=()=>void show(id,'before',true);nav.append(b);}
 for(const [id,text]of pages){const b=document.createElement('button');b.className='secondary';b.type='button';b.dataset.page=id;b.textContent=text;b.onclick=()=>navigation.run(async()=>{
  if(currentPage===id)return;
  await render(currentTab,id,true);await screenMotion?.finished;
 });pageNav.append(b);}

 await show(tabs.some(([id])=>id===options.initialStep)?options.initialStep as ExperienceStep:'play',options.initialLesson??'before');
 return{getState,async reset(){navigation.clear();teach=undefined;postRl=undefined;practice=undefined;human=[];modelRecords=[];notes={};imitationId='';publish();await render('play','before',true);},dispose(){disposed=true;epoch++;navigation.clear();screenMotion?.cancel();tour?.dispose();active?.dispose();pageMarker.dispose();menu.dispose();root.replaceChildren();}};
}
