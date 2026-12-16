/* DTE P11 Rev. 0.2 — MyBrand presentation layer; independent fictional content. */
(function(){
 'use strict';
 const M=globalThis.DTEModel,S=globalThis.DTEStorage;
 const root=document.getElementById('app');
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const attr=esc,fmt=x=>x?new Date(x).toLocaleString():'—';
 const storageKey='dte-independent-p11-r01:'+location.pathname.replace(/index\.html$/,'').replace(/\/$/,'');
 let local;try{local=window.localStorage;}catch(e){local={getItem(){throw e;},setItem(){throw e;},removeItem(){throw e;}}}
 const db=S.open(local,storageKey);
 const roles=['Master','Applicant','Candidate','Mentor','Assessor','Developer'];
 const roleNames={Master:'Master user',Applicant:'Prospective candidate',Candidate:'Candidate',Mentor:'Instructor / Mentor',Assessor:'Assessor',Developer:'Developer'};
 const navs={
   Master:[['overview','Overview'],['requests','Account requests'],['registry','Registry & enrollment'],['qualification','Qualification review'],['programs','Training programs'],['history','Activity history']],
   Applicant:[['overview','Account request'],['requests','Request status']],
   Candidate:[['overview','My training'],['plan','Development plan'],['learning','Learning & practice'],['mastery','Independent task'],['record','My training record']],
   Mentor:[['overview','Assigned candidates'],['plan','Development plan'],['learning','Delivery view'],['readiness','Formative review'],['record','Candidate record']],
   Assessor:[['overview','Assessment queue'],['assessment','Assessment review'],['record','Candidate record']],
   Developer:[['overview','Overview'],['programs','Training programs'],['packages','Content package']]
 };
 let ui={orgId:M.catalog.organizations[0].id,role:'Master',actorId:'DEMO-MASTER',candidateId:'',page:'overview',unit:'U1',programId:'',message:'',kind:'',dirty:false};
 const C=()=>db.state;
 const O=()=>M.org(ui.orgId);
 function actorOptions(){
   if(ui.role==='Candidate')return C().candidates.filter(c=>c.orgId===ui.orgId).map(c=>({id:c.id,name:c.name}));
   if(['Mentor','Assessor'].includes(ui.role))return O().staff.filter(s=>s.roles.includes(ui.role));
   return [];
 }
 function context(){return {orgId:ui.orgId,role:ui.role,actorId:ui.actorId||'DEMO-'+ui.role.toUpperCase()};}
 function scopedList(){return M.candidates(C(),context());}
 function current(){return scopedList().find(c=>c.id===ui.candidateId)||scopedList()[0]||null;}
 function normalize(){
   const actors=actorOptions();
   if(['Candidate','Mentor','Assessor'].includes(ui.role)){if(!actors.some(a=>a.id===ui.actorId))ui.actorId=actors[0]?.id||'';}
   else ui.actorId='DEMO-'+ui.role.toUpperCase();
   const cs=scopedList();const eligible=ui.role==='Master'&&ui.page==='qualification'?cs.filter(c=>c.assessment?.decision==='Met'):cs;if(!eligible.some(c=>c.id===ui.candidateId))ui.candidateId=eligible[0]?.id||'';
   if(!O().programs.some(p=>p.id===ui.programId))ui.programId=O().programs[0]?.id||'';
   if(!navs[ui.role].some(p=>p[0]===ui.page))ui.page='overview';
 }
 const option=(v,l,selected)=>'<option value="'+attr(v)+'"'+(v===selected?' selected':'')+'>'+esc(l)+'</option>';
 const badge=(s)=>'<span class="badge '+(/not yet|not ready|required|pending|awaiting|return|revision|further|revise/i.test(s)?'warn':/approved|ready|met|active|submitted/i.test(s)?'good':'')+'">'+esc(s)+'</span>';
 const btn=(label,action,value='',variant='')=>'<button type="button" class="button '+variant+'" data-action="'+attr(action)+'" data-value="'+attr(value)+'">'+esc(label)+'</button>';
 const heading=(title,subtitle='')=>'<div class="page-heading"><h1>'+esc(title)+'</h1>'+(subtitle?'<p>'+esc(subtitle)+'</p>':'')+'</div>';
 const empty=(title,body,extra='')=>'<section class="panel empty"><h2>'+esc(title)+'</h2><p>'+esc(body)+'</p>'+extra+'</section>';
 const note=(s,kind='')=>'<div class="notice '+kind+'">'+esc(s)+'</div>';
 const field=(label,name,value='',required=true,max=2000)=>'<label class="field">'+esc(label)+'<textarea name="'+attr(name)+'" rows="3" maxlength="'+max+'"'+(required?' required':'')+'>'+esc(value)+'</textarea></label>';
 const select=(label,name,opts,selected)=>'<label class="field">'+esc(label)+'<select name="'+attr(name)+'" required>'+opts.map(o=>option(o.id,o.name,selected)).join('')+'</select></label>';
 const submit=(label,variant='primary',value='')=>'<button class="button '+variant+'" type="submit" value="'+attr(value)+'">'+esc(label)+'</button>';
 const form=(action,contents,id='')=>'<form data-form="'+action+'" data-id="'+attr(id)+'">'+contents+'</form>';
 const table=(headers,rows)=>'<div class="tablewrap"><table><thead><tr>'+headers.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 const card=(title,body,extra='')=>'<section class="panel"><h2>'+esc(title)+'</h2>'+body+extra+'</section>';
 const metric=(name,value,sub='')=>'<div class="metric"><p>'+esc(name)+'</p><strong>'+esc(value)+'</strong>'+(sub?'<span>'+esc(sub)+'</span>':'')+'</div>';
 const actions=(...items)=>'<div class="actions">'+items.join('')+'</div>';
 const split=(body,side)=>'<div class="workspace-grid"><div class="workspace-body">'+body+'</div><aside class="workspace-side" aria-label="Workspace context">'+side+'</aside></div>';
 function chosenHeader(c){return '<div class="candidate-context"><div><b>'+esc(c.name)+'</b><span>'+esc(c.id)+' · '+esc(M.program(c.orgId,c.programId).title)+'</span></div>'+badge(M.status(c))+'</div>';}
 function programSummary(p){
   return '<div class="program-info"><div class="section-top"><div><span class="identifier">'+esc(p.id)+' · Rev. '+esc(p.revision)+'</span><h2>'+esc(p.title)+'</h2></div>'+badge(p.status)+'</div><p>'+esc(p.purpose)+'</p><div class="competency"><b>'+esc(p.competency.id)+' · '+esc(p.competency.title)+'</b><p>'+esc(p.competency.standard)+'</p></div><h3>'+esc(p.module.title)+'</h3><div class="unit-list">'+p.module.units.map(u=>'<div><span class="unit-symbol">'+esc(u.id)+'</span><div><b>'+esc(u.title)+'</b><p>'+esc(u.objective)+'</p></div><small>'+u.minutes+' min</small></div>').join('')+'</div></div>';
 }
 function track(c){
   const u=M.program(c.orgId,c.programId).module.units.length,n=M.completed(c);
   const phases=[['Account',true],['Plan',c.plan?.status==='Active'],['Practice',n===u],['Readiness',c.readiness?.decision==='Ready'],['Assessment',c.assessment?.decision==='Met'],['Qualification',c.qualification?.decision==='Approved']];
   return '<div class="track">'+phases.map(([label,on])=>'<div class="'+(on?'done':'')+'"><span aria-hidden="true">'+(on?'✓':'–')+'</span><b>'+esc(label)+'</b></div>').join('')+'</div>';
 }
 function listCandidates(cs,action='record'){
   return cs.length?table(['Candidate','Program','Progress','Status',''],cs.map(c=>[esc(c.name)+'<small class="block">'+esc(c.id)+'</small>',esc(M.program(c.orgId,c.programId).title),'<div class="small-progress"><progress max="'+M.program(c.orgId,c.programId).module.units.length+'" value="'+M.completed(c)+'"></progress><span>'+M.completed(c)+' / '+M.program(c.orgId,c.programId).module.units.length+' units</span></div>',badge(M.status(c)),btn('Open','select-candidate',c.id+'|'+action)])):empty('No candidates assigned','Use the appropriate fictional enrollment workflow to assign a candidate.');
 }
 function dashboard(){
   if(ui.role==='Applicant')return applicant();
   const cs=scopedList(),c=current();
   if(ui.role==='Master'){
    const pending=C().requests.filter(r=>r.orgId===ui.orgId&&r.status==='Pending').length;
    return heading('Training administration',O().name)+'<div class="metric-grid">'+metric('Pending requests',pending,'Account review')+metric('Enrolled candidates',cs.length,'Organization scope')+metric('Training active',cs.filter(c=>c.plan?.status==='Active'&&!c.qualification).length,'Active development plans')+metric('Qualification review',cs.filter(c=>c.assessment?.decision==='Met'&&c.qualification?.decision!=='Approved').length,'Demonstration only')+'</div>'+split(card('Candidate registry',listCandidates(cs,'registry')),card('Start a demonstration', '<p>Switch to Prospective candidate to request a fictional account, then return here to approve the request and assign a program and mentor.</p>',actions(btn('Review account requests','navigate','requests','primary'),btn('Request fictional account','role','Applicant'))));
   }
   if(ui.role==='Developer')return heading('Content development','Organization-specific programs are separate from the platform engine.')+card('Catalog',O().programs.map(programSummary).join(''),actions(btn('Inspect content package','navigate','packages','primary')));
   if(ui.role==='Candidate'){
    if(!c)return heading('My training')+empty('No fictional candidate in this organization','Request an account and have the Master user assign a program.',btn('Request account','role','Applicant','primary'));
    const p=M.program(c.orgId,c.programId);return heading('My training',p.title)+chosenHeader(c)+card('Training pathway',track(c)+'<p>Review your development plan and complete the learning activities before your mentor evaluates readiness.</p>',actions(btn(c.plan?.status==='Active'?'Continue learning':'Review development plan','navigate',c.plan?.status==='Active'?'learning':'plan','primary'),btn('My record','navigate','record')))+programSummary(p);
   }
   return heading(ui.role==='Mentor'?'Assigned candidates':'Assessment queue',O().name)+ '<div class="metric-grid">'+metric('Assigned candidates',cs.length)+metric(ui.role==='Mentor'?'Plans awaiting action':'Awaiting evaluation',cs.filter(c=>ui.role==='Mentor'?!c.plan:c.mastery&&!c.assessment).length)+metric('Practice complete',cs.filter(c=>M.completed(c)===M.program(c.orgId,c.programId).module.units.length).length)+'</div>'+ card(ui.role==='Mentor'?'Candidate assignments':'Assigned assessments',listCandidates(cs,ui.role==='Mentor'?'plan':'assessment'));
 }
 function applicant(){
  return heading('Request a demonstration account','This environment uses synthetic profiles only. Do not enter personal information.')+card('Account request', '<p>Request a fictional candidate account for '+esc(O().name)+'. A Master user will review and assign the training program and mentor.</p>'+form('request',select('Fictional experience profile','experience',[{id:'Aircraft line maintenance (fictional)',name:'Aircraft line maintenance'},{id:'Aircraft base maintenance (fictional)',name:'Aircraft base maintenance'},{id:'Component maintenance (fictional)',name:'Component maintenance'}],'Aircraft line maintenance (fictional)')+actions(submit('Request fictional account'))))+ card('Account requests',requestList(false));
 }
 function requestList(master){
   const rs=C().requests.filter(r=>r.orgId===ui.orgId);
   if(!rs.length)return '<p class="muted">No account requests for this organization.</p>';
   return rs.map(r=>'<article class="request-row"><div class="section-top"><div><span class="identifier">'+esc(r.id)+'</span><h3>'+esc(r.name)+'</h3><p class="muted">'+esc(r.experience)+'</p></div>'+badge(r.status)+'</div>'+(r.candidateId?'<p>Assigned registry ID: '+esc(r.candidateId)+'</p>':'')+(master&&r.status==='Pending'?form('approve', '<div class="form-grid">'+select('Training program','programId',O().programs.map(p=>({id:p.id,name:p.title})),O().programs[0].id)+select('Instructor / Mentor','mentorId',O().staff.filter(s=>s.roles.includes('Mentor')),O().staff.find(s=>s.roles.includes('Mentor')).id)+'</div>'+actions(submit('Approve and enroll'),btn('Decline request','decline',r.id)),r.id):'')+'</article>').join('');
 }
 function masterRequests(){return heading('Account requests','Review and activate fictional candidate accounts.')+card('Requests for '+O().short,requestList(true));}
 function registry(){const cs=scopedList();return heading('Registry & enrollment','View the candidates and assignment records for this organization.')+card('Registered candidates',listCandidates(cs,'registry'))+(current()?card('Selected candidate',chosenHeader(current())+planSummary(current())+track(current())):'');}
 function planSummary(c){const p=c.plan;return p?'<dl class="facts"><dt>Development goal</dt><dd>'+esc(p.goal)+'</dd><dt>Prior experience</dt><dd>'+esc(p.prior)+'</dd><dt>Development needs</dt><dd>'+esc(p.gaps)+'</dd><dt>Mentor</dt><dd>'+esc(M.staff(c.orgId,c.mentorId,'Mentor').name)+'</dd><dt>Assessor</dt><dd>'+esc(M.staff(c.orgId,p.assessorId,'Assessor').name)+'</dd><dt>Target date</dt><dd>'+esc(p.target)+'</dd><dt>Plan status</dt><dd>'+badge(p.status)+'</dd></dl>':'<p class="muted">No individual development plan established.</p>';}
 function plan(){
  const c=current();if(!c)return heading('Development plan')+empty('No candidate selected','Select an assigned candidate.');
  const p=M.program(c.orgId,c.programId);let html=heading('Individual training development plan','Consult with the candidate before activation.')+chosenHeader(c);
  if(ui.role==='Candidate')return html+card('Your development plan',planSummary(c)+(c.plan?.status==='Awaiting acknowledgement'?note('Review this plan with your mentor before acknowledgement.')+form('acknowledge',actions(submit('Acknowledge development plan')),c.id):'')+programSummary(p));
  if(c.plan?.acknowledged)return html+card('Active development plan',planSummary(c)+note('The acknowledged plan is locked in P11. Changes to approved plans will require a controlled revision workflow.'));
  const assessors=O().staff.filter(s=>s.roles.includes('Assessor')&&(O().policy.allowCombinedMentorAssessor||s.id!==c.mentorId));
  const def=c.plan?.assessorId||assessors.find(s=>s.id===c.mentorId)?.id||assessors[0]?.id;
  const target=c.plan?.target||new Date(Date.now()+30*86400000).toISOString().slice(0,10);
  return html+card('Prepare development plan',note(O().policy.allowCombinedMentorAssessor?'This fictional organization allows a qualified mentor to act as assessor.':'This fictional organization requires a separate assessor.')+form('plan',field('Development goal','goal',c.plan?.goal||p.purpose)+field('Prior experience (fictional only)','prior',c.plan?.prior||c.experience)+field('Development needs','gaps',c.plan?.gaps||'')+'<div class="form-grid">'+select('Assigned assessor','assessorId',assessors,def)+'<label class="field">Target date<input type="date" name="target" required value="'+attr(target)+'"></label></div>'+actions(submit('Save plan for candidate acknowledgement')),c.id)+programSummary(p));
 }
 function learning(){
   const c=current();if(!c)return heading('Learning & practice')+empty('No candidate selected','Select an assigned candidate.');
   const p=M.program(c.orgId,c.programId),u=p.module.units.find(x=>x.id===ui.unit)||p.module.units[0],stored=c.practice[u.id],candidate=ui.role==='Candidate';
   if(candidate&&c.plan?.status!=='Active')return heading('Learning & practice')+chosenHeader(c)+empty('Training not activated','Acknowledge the individual development plan before opening the lesson.',btn('Go to development plan','navigate','plan','primary'));
   const view=ui.role==='Mentor'?'<details class="instructor"><summary>Instructor guidance</summary><ul>'+u.guidance.map(g=>'<li>'+esc(g)+'</li>').join('')+'</ul></details>':'';
   const practiceLocked=c.readiness?.decision==='Ready'||c.assessment?.decision==='Met'||(c.mastery&&!c.assessment);
   let practice='<p>'+esc(u.practice.prompt)+'</p>';
   if(candidate&&!practiceLocked)practice+=form('practice',u.practice.fields.map(f=>field(f.label,f.id,stored?.answers[f.id]||'',false)).join('')+actions(submit('Save draft','secondary','Draft'),submit('Submit practice','primary','Submitted')),c.id);
   else practice+=u.practice.fields.map(f=>'<div class="evidence"><b>'+esc(f.label)+'</b><p>'+esc(stored?.answers[f.id]||'No response recorded.')+'</p></div>').join('')+(candidate?note('Practice is locked during readiness or assessment review.'):'');
   return heading(candidate?'Learning & practice':'Instructor delivery view',p.module.title)+chosenHeader(c)+'<div class="lesson-shell"><div class="lesson-body">'+card(u.title,'<div class="objective"><span>Learning objective</span><p>'+esc(u.objective)+'</p></div><div class="presentation"><div class="presentation-title">Instructional presentation</div><h2>'+esc(u.presentation.heading)+'</h2><ul>'+u.presentation.points.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>'+u.lesson.map(x=>'<p>'+esc(x)+'</p>').join('')+view)+card('Guided practice',practice)+'</div><aside class="lesson-side">'+card('Activity context','<p>'+esc(p.module.scenario)+'</p><h3>Competency</h3><p>'+esc(p.competency.title)+'</p><progress max="'+p.module.units.length+'" value="'+M.completed(c)+'"></progress><p class="muted">'+M.completed(c)+' of '+p.module.units.length+' practice units submitted.</p>')+card('Current learning unit','<span class="identifier">'+esc(u.id)+'</span><h3>'+esc(u.title)+'</h3><p>'+u.minutes+' min · '+esc(stored?.status||'Not started')+'</p>')+'</aside></div>';
 }
 function readiness(){
  const c=current();if(!c)return heading('Formative review')+empty('No candidate selected','Select an assigned candidate.');
  const p=M.program(c.orgId,c.programId);let body=heading('Formative readiness review','Use observed practice evidence before making a readiness recommendation.')+chosenHeader(c);
  const rows=p.module.units.map(u=>[esc(u.title),badge(c.practice[u.id]?.status||'Not started'),Object.entries(c.practice[u.id]?.answers||{}).map(([k,v])=>'<b>'+esc(u.practice.fields.find(f=>f.id===k)?.label||k)+'</b><p class="preserve">'+esc(v)+'</p>').join('')||'—']);
  let evidence=card('Guided practice evidence',table(['Learning unit','Status','Work product'],rows));
  if(c.readiness)evidence+=card('Latest formative review',badge(c.readiness.decision)+'<p class="preserve">'+esc(c.readiness.feedback)+'</p>');
  if(c.plan?.status==='Active'&&M.completed(c)===p.module.units.length&&(!c.mastery||c.assessment?.decision==='Not yet met'))return body+split(evidence,card('Readiness recommendation',form('readiness',select('Decision','decision',[{id:'Ready',name:'Ready for independent task'},{id:'Revise',name:'Further guided practice required'}],c.readiness?.decision||'Ready')+field('Formative feedback','feedback',c.readiness?.feedback||'')+actions(submit('Record readiness recommendation')),c.id)));
  else evidence+=note('An active plan and all submitted practice units are required. An active independent task prevents another readiness review.');
  return body+evidence;
 }
 function mastery(){
  const c=current();if(!c)return heading('Independent task')+empty('No candidate selected','Select a candidate.');
  const p=M.program(c.orgId,c.programId);let html=heading('Independent task',p.module.mastery.title)+chosenHeader(c);
  if(c.readiness?.decision!=='Ready')return html+empty('Not available yet','Your mentor must record formative readiness before independent assessment.');
  if(c.mastery&&c.assessment?.decision!=='Not yet met')return html+card('Submitted independent task',badge(c.assessment?.decision||'Submitted')+'<p class="preserve">'+esc(c.mastery.response)+'</p>'+(c.assessment?'<h3>Assessor feedback</h3><p>'+esc(c.assessment.feedback)+'</p>':'<p class="muted">Awaiting assessor review.</p>'));
  return html+card('Independent task brief','<p>'+esc(p.module.mastery.scenario)+'</p>'+note('Demonstration only. Do not enter real aircraft procedures or personnel information.')+form('mastery',field('Independent response','response','',true,6000)+actions(submit('Submit independent task')),c.id));
 }
 function assessment(){
  const c=current();if(!c)return heading('Assessment review')+empty('No assigned candidate','A mentor must assign an assessor in the development plan.');
  const p=M.program(c.orgId,c.programId);let html=heading('Competency assessment review',p.module.mastery.title)+chosenHeader(c);
  if(!c.mastery)return html+empty('No independent task submitted','The candidate must complete the training sequence and submit an independent task.');
  const product=card('Candidate work product','<p class="preserve">'+esc(c.mastery.response)+'</p><p class="muted">Attempt '+c.mastery.attempt+' · '+esc(fmt(c.mastery.at))+'</p>');
  if(c.assessment)return html+product+card('Recorded assessment',assessmentSummary(c,p));
  const rows=p.module.mastery.criteria.map(k=>'<section class="criterion"><h3>'+esc(k.id)+' · '+esc(k.title)+'</h3><p>'+esc(k.standard)+'</p>'+select('Rating','rating-'+k.id,[{id:'',name:'Select rating'},{id:'Met',name:'Met'},{id:'Not yet met',name:'Not yet met'}],'')+field('Observed evidence','evidence-'+k.id)+'</section>').join('');
  return html+split(product,card('Criteria and evidence',note('All criteria must be met in this fictional program. No actual qualification is conferred.')+form('assess',rows+field('Assessment feedback','feedback')+actions(submit('Record assessment')),c.id)));
 }
 function assessmentSummary(c,p){return c.assessment?badge(c.assessment.decision)+table(['Criterion','Rating','Evidence'],c.assessment.ratings.map(r=>[esc(p.module.mastery.criteria.find(x=>x.id===r.criterionId)?.title||r.criterionId),badge(r.rating),esc(r.evidence)]))+'<h3>Feedback</h3><p class="preserve">'+esc(c.assessment.feedback)+'</p>':'<p class="muted">No evaluation recorded.</p>';}
 function qualifications(){
  const cs=scopedList().filter(c=>c.assessment?.decision==='Met');const c=cs.find(x=>x.id===ui.candidateId)||cs[0];
  let html=heading('Qualification review','Review the independent assessment before making a fictional qualification decision.');
  if(!c)return html+empty('No eligible candidate','An assigned assessor must first record all criteria met.');
  return html+card('Eligible candidates',listCandidates(cs,'qualification'))+card('Qualification review · '+c.name,chosenHeader(c)+assessmentSummary(c,M.program(c.orgId,c.programId))+(c.qualification?'<p>'+badge(c.qualification.decision)+' · '+esc(c.qualification.remarks)+'</p>':'')+(c.qualification?.decision==='Approved'?note('Demonstration qualification recorded. No real operational authorization.'):form('qualify',select('Decision','decision',[{id:'Approved',name:'Approve fictional qualification'},{id:'Returned',name:'Return for review'}],'Approved')+field('Qualification review remarks','remarks')+actions(submit('Record demo decision')),c.id)));
 }
 function record(){
  const c=current();if(!c)return heading('Training record')+empty('No record available','Select an assigned candidate.');
  const p=M.program(c.orgId,c.programId);return heading('Training record',c.name)+chosenHeader(c)+card('Development pathway',track(c)+planSummary(c))+card('Practice',table(['Unit','Status','Evidence'],p.module.units.map(u=>[esc(u.title),badge(c.practice[u.id]?.status||'Not started'),Object.entries(c.practice[u.id]?.answers||{}).map(([k,v])=>'<strong>'+esc(u.practice.fields.find(f=>f.id===k)?.label||k)+'</strong><p class="preserve">'+esc(v)+'</p>').join('')||'—'])))+card('Readiness',c.readiness?badge(c.readiness.decision)+'<p class="preserve">'+esc(c.readiness.feedback)+'</p>':'<p class="muted">Not reviewed.</p>')+card('Assessment and qualification',(c.mastery?'<p class="preserve">'+esc(c.mastery.response)+'</p>':'')+assessmentSummary(c,p)+(c.qualification?'<h3>Demo qualification</h3>'+badge(c.qualification.decision)+'<p>'+esc(c.qualification.remarks)+'</p>':'')+(c.attempts?.length?'<h3>Previous independent attempts</h3>'+table(['Attempt','Decision'],c.attempts.map(a=>[esc(a.mastery.attempt),esc(a.assessment?.decision||'—')])):'')+note('Fictional records. Not an actual qualification or authorization.'));
 }
 function programs(){
  return heading('Training programs','Separate program definitions supplied by '+O().name)+O().programs.map(p=>card(p.title,programSummary(p))).join('');
 }
 function packages(){
  const o=O(),p=o.programs.find(p=>p.id===ui.programId)||o.programs[0];
  return heading('Organization content package','Program definitions are data; the DTE engine renders them without organization-specific code.')+card('Package metadata','<dl class="facts"><dt>Organization</dt><dd>'+esc(o.name)+'</dd><dt>Organization ID</dt><dd>'+esc(o.id)+'</dd><dt>Package</dt><dd>content/catalog.js</dd><dt>Revision</dt><dd>'+esc(p.revision)+'</dd><dt>Assessor separation</dt><dd>'+esc(o.policy.allowCombinedMentorAssessor?'Combined role permitted in this fictional program':'Separate assessor required')+'</dd></dl>'+programSummary(p)+actions(btn('Export fictional program JSON','export-program')))+card('Assessment source preview', '<p>'+esc(p.module.mastery.scenario)+'</p>'+table(['Criterion','Standard'],p.module.mastery.criteria.map(k=>[esc(k.title),esc(k.standard)])));
 }
 function history(){
  const rows=C().audit.filter(x=>x.orgId===ui.orgId);return heading('Activity history','Browser-local demonstration history; not immutable or authoritative.')+card('Organization activity',rows.length?table(['Time','Role','Activity','Record','Details'],rows.map(r=>[esc(fmt(r.at)),esc(r.role),esc(r.action),esc(r.target),esc(r.detail)])):'<p class="muted">No actions recorded.</p>');
 }
 function page(){
  const m={overview:dashboard,requests:ui.role==='Applicant'?()=>heading('Request status')+card('Fictional requests',requestList(false)):masterRequests,registry,qualification:qualifications,programs,history,plan,learning,readiness,mastery,assessment,record,packages};
  return m[ui.page]?.()||dashboard();
 }
 function curriculumRail(){
  if(ui.page!=='learning'||!['Candidate','Mentor'].includes(ui.role))return '';
  const c=current();
  if(!c||(ui.role==='Candidate'&&c.plan?.status!=='Active'))return '';
  const p=M.program(c.orgId,c.programId),active=p.module.units.find(x=>x.id===ui.unit)||p.module.units[0];
  return '<section class="curriculum" aria-label="Learning units"><h2 class="eyebrow">Learning units</h2><div class="unit-tabs" role="group" aria-label="Select learning unit">'+p.module.units.map(x=>'<button type="button" data-action="unit" data-value="'+attr(x.id)+'" aria-pressed="'+(x.id===active.id)+'"><span>'+esc(x.id)+'</span><b>'+esc(x.title)+'</b><small>'+x.minutes+' min · '+esc(c.practice[x.id]?.status||'Not started')+'</small></button>').join('')+'</div></section>';
 }
 function render(){
  normalize();
  const actors=actorOptions(),cs=ui.role==='Master'&&ui.page==='qualification'?scopedList().filter(c=>c.assessment?.decision==='Met'):scopedList();
  root.innerHTML='<div class="app-shell"><aside class="sidebar"><div class="brand"><div class="mark">DTE</div><div><strong>Digital training</strong><span>environment</span></div></div><div class="org-label"><span>ORGANIZATION</span><strong>'+esc(O().name)+'</strong><small>Fictional training package</small></div><nav aria-label="Workspace">'+navs[ui.role].map(([id,label])=>'<button type="button" data-action="navigate" data-value="'+id+'" '+(ui.page===id?'aria-current="page"':'')+'>'+esc(label)+'</button>').join('')+'</nav>'+curriculumRail()+'<div class="sidebar-foot"><span>P11 / REV 0.2</span>'+btn('Reset demo data','reset')+'</div></aside><div class="main-shell"><header class="topbar"><div class="topbar-title"><b>'+esc(roleNames[ui.role])+'</b><span>Demonstration workspace</span></div><div class="context-fields"><label>Organization<select id="org-select">'+M.catalog.organizations.map(o=>option(o.id,o.short,ui.orgId)).join('')+'</select></label><label>Workspace<select id="role-select">'+roles.map(r=>option(r,roleNames[r],ui.role)).join('')+'</select></label>'+(actors.length?'<label>Demo identity<select id="actor-select">'+actors.map(a=>option(a.id,a.name,ui.actorId)).join('')+'</select></label>':'')+'</div></header><div class="demo-strip"><strong>Fictional prototype</strong><span>Browser-local data only · no passwords · no real training or personal information</span><span class="storage-state '+(db.mode==='persistent'?'':'temporary')+'">'+esc(db.mode==='persistent'?'LOCAL STORAGE READY':'TEMPORARY SESSION')+' · NO SYNC</span></div><main id="main" tabindex="-1">'+(db.warning?note(db.warning,'warning'):'')+(ui.message?'<div class="message '+esc(ui.kind)+'" role="status" aria-live="polite">'+esc(ui.message)+'</div>':'<div id="live-message" aria-live="polite"></div>')+(cs.length>1&&['Mentor','Assessor','Master'].includes(ui.role)&&!['overview','requests','programs','packages','history'].includes(ui.page)?'<div class="candidate-picker"><label>Selected candidate<select id="candidate-select">'+cs.map(c=>option(c.id,c.name+' · '+c.id,ui.candidateId)).join('')+'</select></label></div>':'')+page()+'</main><footer>DTE · Independent CBTA development demonstration. Not approved for operational training or assessment.</footer></div></div>';
 }
 function go(page){assertNav(page);ui.page=page;ui.message='';ui.kind='';ui.dirty=false;render();window.scrollTo?.(0,0);document.getElementById('main')?.focus();}
 function assertNav(page){if(!navs[ui.role].some(x=>x[0]===page))throw Error('This page is not available in the current workspace.');}
 function confirmLeave(){return !ui.dirty||window.confirm('Discard unsaved form entries? Save your work before leaving.');}
 function act(type,data,after){try{db.save(M.transact(C(),context(),type,data));ui.message=after||'Demonstration record saved.';ui.kind='ok';ui.dirty=false;render();}catch(e){displayError(e.message);}}
 function displayError(message){let existing=root.querySelector('.message');if(existing){existing.textContent=message;existing.className='message error';}else{const e=document.createElement('div');e.className='message error';e.setAttribute('role','alert');e.textContent=message;document.getElementById('main').prepend(e);}window.scrollTo?.(0,0);}
 function downloadProgram(){const blob=new Blob([JSON.stringify(O().programs.find(p=>p.id===ui.programId)||O().programs[0],null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='DTE-fictional-program.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 root.addEventListener('input',e=>{if(e.target.closest('form'))ui.dirty=true;});
 root.addEventListener('click',e=>{
  const b=e.target.closest('[data-action]');if(!b)return;
  const action=b.dataset.action,value=b.dataset.value;
  try{
   if(action==='navigate'){if(confirmLeave())go(value);}
   else if(action==='role'){if(confirmLeave()&&roles.includes(value)){ui.role=value;ui.actorId='';ui.candidateId='';go('overview');}}
   else if(action==='select-candidate'){if(confirmLeave()){const [id,p]=value.split('|');if(!scopedList().some(c=>c.id===id))throw Error('Candidate out of scope.');ui.candidateId=id;go(p);}}
   else if(action==='unit'){if(confirmLeave()){ui.unit=value;ui.dirty=false;ui.message='';render();}}
   else if(action==='decline'){if(window.confirm('Decline this fictional account request?'))act('decline',{requestId:value},'Request declined.');}
   else if(action==='reset'){if(window.confirm('Reset all fictional data in this browser for both organizations? This cannot be undone.')){db.reset();ui.candidateId='';ui.actorId='';ui.page='overview';ui.message='Demo records reset.';ui.kind='ok';ui.dirty=false;render();}}
   else if(action==='export-program')downloadProgram();
  }catch(e){displayError(e.message);}
 });
 root.addEventListener('change',e=>{
  const id=e.target.id,value=e.target.value;
  if(!['org-select','role-select','actor-select','candidate-select'].includes(id))return;
  if(!confirmLeave()){
   e.target.value=({'org-select':ui.orgId,'role-select':ui.role,'actor-select':ui.actorId,'candidate-select':ui.candidateId})[id];return;
  }
  if(id==='org-select'){ui.orgId=value;ui.actorId='';ui.candidateId='';ui.programId='';go('overview');}
  else if(id==='role-select'){ui.role=value;ui.actorId='';ui.candidateId='';go('overview');}
  else if(id==='actor-select'){ui.actorId=value;ui.candidateId='';go('overview');}
  else{ui.candidateId=value;ui.dirty=false;ui.message='';render();}
 });
 root.addEventListener('submit',e=>{
  const f=e.target.closest('[data-form]');if(!f)return;e.preventDefault();
  const fd=Object.fromEntries(new FormData(f)),type=f.dataset.form,id=f.dataset.id;
  try{
   if(type==='request')act(type,fd,'Fictional account request submitted. Switch to Master user to review.');
   else if(type==='approve')act(type,{...fd,requestId:id},'Candidate registered and assigned to the training program and mentor.');
   else if(type==='plan')act(type,{...fd,candidateId:id},'Development plan saved. Candidate acknowledgement required.');
   else if(type==='acknowledge')act(type,{candidateId:id},'Plan acknowledged. Learning is now active.');
   else if(type==='practice')act(type,{candidateId:id,unitId:ui.unit,status:e.submitter?.value||'Draft',answers:fd},e.submitter?.value==='Submitted'?'Practice submitted for formative review.':'Practice draft saved in this browser.');
   else if(type==='readiness')act(type,{...fd,candidateId:id},'Formative readiness recommendation saved.');
   else if(type==='mastery')act(type,{...fd,candidateId:id},'Independent task submitted for assessor review.');
   else if(type==='assess'){const c=current();if(!c||c.id!==id)throw Error('Selected candidate changed.');const criteria=M.program(c.orgId,c.programId).module.mastery.criteria;const ratings=Object.fromEntries(criteria.map(k=>[k.id,{rating:fd['rating-'+k.id],evidence:fd['evidence-'+k.id]}]));act(type,{candidateId:id,ratings,feedback:fd.feedback},'Demonstration assessment recorded.');}
   else if(type==='qualify')act(type,{...fd,candidateId:id},'Fictional qualification review recorded.');
  }catch(e){displayError(e.message);}
 });
 window.addEventListener('beforeunload',e=>{if(ui.dirty){e.preventDefault();e.returnValue='';}});
 render();
})();
