/* DTE P11 independent demonstration model. Browser-only; NOT an authorization boundary. */
(function(root,factory){const api=factory(typeof module==='object'&&module.exports?require('../content/catalog.js'):root.DTECatalog);if(typeof module==='object'&&module.exports)module.exports=api;else root.DTEModel=api;})(globalThis,(catalog)=>{
 'use strict';
 const clone=x=>JSON.parse(JSON.stringify(x));
 const assert=(v,msg)=>{if(!v)throw new Error(msg);return v;};
 const org=id=>assert(catalog.organizations.find(o=>o.id===id),'Unknown organization.');
 const program=(oid,pid)=>assert(org(oid).programs.find(p=>p.id===pid),'Program is not available in this organization.');
 const staff=(oid,id,role)=>assert(org(oid).staff.find(p=>p.id===id&&p.roles.includes(role)),'Staff member is not assigned to this role and organization.');
 const text=(v,label,max=2000)=>{v=String(v??'').trim();assert(v&&v.length<=max,label+' is required (maximum '+max+' characters).');return v;};
 const timestamp=()=>new Date().toISOString();
 function newState(){
  return {schema:1,sequence:2,requests:[{id:'REQ-0001',orgId:'ORG-N01',name:'Demo Applicant 001',experience:'Aircraft line maintenance (fictional)',status:'Pending',created:'2026-01-15T09:00:00Z'}],candidates:[
   {id:'CAN-0001',name:'Demo Candidate 001',orgId:'ORG-N01',programId:'N-MIF',mentorId:'N-M01',experience:'Aircraft base maintenance (fictional)',enrolled:'2026-01-15T09:00:00Z',plan:{goal:'Develop foundational instructor competencies.',prior:'Fictional technical experience; no verified instructor experience.',gaps:'Write performance objectives, plan practice and identify evidence.',target:'2027-01-31',assessorId:'N-A01',status:'Active',acknowledged:true},practice:{},readiness:null,mastery:null,assessment:null,qualification:null},
   {id:'CAN-0002',name:'Demo Candidate 002',orgId:'ORG-R02',programId:'R-MIF',mentorId:'R-M01',experience:'Component maintenance (fictional)',enrolled:'2026-01-15T09:00:00Z',plan:null,practice:{},readiness:null,mastery:null,assessment:null,qualification:null}
  ],audit:[]};
 }
 function validateState(s){assert(s&&s.schema===1&&Number.isInteger(s.sequence)&&Array.isArray(s.requests)&&Array.isArray(s.candidates)&&Array.isArray(s.audit),'Invalid or incompatible demo record store.');for(const c of s.candidates){program(c.orgId,c.programId);staff(c.orgId,c.mentorId,'Mentor');assert(c.practice&&typeof c.practice==='object','Invalid practice record.');if(c.plan)staff(c.orgId,c.plan.assessorId,'Assessor');}for(const r of s.requests)org(r.orgId);return s;}
 function actor(ctx,role){assert(ctx&&ctx.role===role,'This action is not available in the current demo workspace.');const o=org(ctx.orgId);if(role==='Master'||role==='Applicant'||role==='Developer')return o;if(role==='Mentor'||role==='Assessor')staff(o.id,ctx.actorId,role);return o;}
 function scoped(s,ctx,id,role){actor(ctx,role);const c=assert(s.candidates.find(x=>x.id===id&&x.orgId===ctx.orgId),'Candidate is outside this demo workspace.');if(role==='Candidate')assert(ctx.actorId===c.id,'Candidate may access only their own record.');if(role==='Mentor')assert(c.mentorId===ctx.actorId,'Candidate is not assigned to this mentor.');if(role==='Assessor')assert(c.plan?.assessorId===ctx.actorId,'Candidate is not assigned to this assessor.');return c;}
 function log(s,ctx,action,target,detail){s.audit.unshift({at:timestamp(),orgId:ctx.orgId,role:ctx.role,actorId:ctx.actorId||ctx.role,action,target,detail});}
 function candidates(s,ctx){
  const cs=s.candidates.filter(c=>c.orgId===ctx.orgId);
  switch(ctx.role){case 'Master':return cs;case 'Mentor':return cs.filter(c=>c.mentorId===ctx.actorId);case 'Assessor':return cs.filter(c=>c.plan?.assessorId===ctx.actorId);case 'Candidate':return cs.filter(c=>c.id===ctx.actorId);default:return [];}
 }
 function status(c){if(c.qualification?.decision==='Approved')return 'Demo qualification approved';if(c.assessment?.decision==='Met')return c.qualification?.decision==='Returned'?'Qualification returned':'Qualification review';if(c.assessment?.decision==='Not yet met')return 'Further development';if(c.mastery?.status==='Submitted')return 'Awaiting assessment';if(c.readiness?.decision==='Ready')return 'Ready for mastery';if(c.readiness?.decision==='Revise')return 'Practice revision';if(c.plan?.status==='Active')return 'Training active';if(c.plan)return 'Awaiting acknowledgement';return 'Plan required';}
 function completed(c){const p=program(c.orgId,c.programId);return p.module.units.filter(u=>c.practice[u.id]?.status==='Submitted').length;}
 function transact(state,ctx,type,payload={}){
  const s=clone(validateState(state));let c,p,r,o;
  switch(type){
   case 'request':{
    actor(ctx,'Applicant');assert(['Aircraft line maintenance (fictional)','Aircraft base maintenance (fictional)','Component maintenance (fictional)'].includes(payload.experience),'Select a fictional experience profile.');
    const n=String(++s.sequence).padStart(4,'0');r={id:'REQ-'+n,orgId:ctx.orgId,name:'Demo Applicant '+n,experience:payload.experience,status:'Pending',created:timestamp()};s.requests.push(r);log(s,ctx,'Account requested',r.id,r.experience);break;}
   case 'approve':{
    actor(ctx,'Master');r=assert(s.requests.find(x=>x.id===payload.requestId&&x.orgId===ctx.orgId&&x.status==='Pending'),'Pending request not found.');p=program(ctx.orgId,payload.programId);staff(ctx.orgId,payload.mentorId,'Mentor');
    const id='CAN-'+String(++s.sequence).padStart(4,'0');c={id,name:r.name.replace('Applicant','Candidate'),orgId:ctx.orgId,programId:p.id,mentorId:payload.mentorId,experience:r.experience,enrolled:timestamp(),plan:null,practice:{},readiness:null,mastery:null,assessment:null,qualification:null};s.candidates.push(c);r.status='Approved';r.candidateId=id;log(s,ctx,'Account approved and enrolled',id,p.title+' / '+payload.mentorId);break;}
   case 'decline':actor(ctx,'Master');r=assert(s.requests.find(x=>x.id===payload.requestId&&x.orgId===ctx.orgId&&x.status==='Pending'),'Pending request not found.');r.status='Declined';log(s,ctx,'Account request declined',r.id,'Fictional request');break;
   case 'plan':{
    c=scoped(s,ctx,payload.candidateId,'Mentor');o=org(c.orgId);assert(!c.plan?.acknowledged,'An acknowledged plan is locked in this prototype.');staff(c.orgId,payload.assessorId,'Assessor');
    assert(payload.assessorId!==c.mentorId||o.policy.allowCombinedMentorAssessor,'Organization policy requires a separate assessor.');
    assert(/^\d{4}-\d{2}-\d{2}$/.test(payload.target)&&!isNaN(Date.parse(payload.target))&&new Date(payload.target).toISOString().startsWith(payload.target),'Enter a valid target date.');
    c.plan={goal:text(payload.goal,'Development goal'),prior:text(payload.prior,'Prior experience'),gaps:text(payload.gaps,'Development needs'),target:payload.target,assessorId:payload.assessorId,status:'Awaiting acknowledgement',acknowledged:false};log(s,ctx,'Development plan prepared',c.id,'Assessor '+payload.assessorId);break;}
   case 'acknowledge':c=scoped(s,ctx,payload.candidateId,'Candidate');assert(c.plan?.status==='Awaiting acknowledgement','No plan awaiting acknowledgement.');c.plan.acknowledged=true;c.plan.status='Active';log(s,ctx,'Plan acknowledged',c.id,'Training activated');break;
   case 'practice':{
    c=scoped(s,ctx,payload.candidateId,'Candidate');assert(c.plan?.status==='Active','Acknowledge the plan before training.');assert(!c.mastery||c.mastery.status!=='Submitted'||c.assessment?.decision==='Not yet met','Submitted mastery locks training evidence.');assert(!c.assessment||c.assessment.decision!=='Met','Completed assessment locks practice.');
    assert(c.readiness?.decision!=='Ready','Mentor readiness has been granted. Practice is locked.');
    const unit=assert(program(c.orgId,c.programId).module.units.find(u=>u.id===payload.unitId),'Unknown learning unit.');
    assert(['Draft','Submitted'].includes(payload.status),'Invalid practice status.');
    const answers={};for(const f of unit.practice.fields){const v=String(payload.answers?.[f.id]??'').trim();assert(v.length<=2000,'Answer too long.');if(payload.status==='Submitted')text(v,f.label);answers[f.id]=v;}
    c.practice[unit.id]={status:payload.status,answers,updated:timestamp()};if(payload.status==='Submitted')log(s,ctx,'Practice submitted',c.id,unit.title);break;}
   case 'readiness':{
    c=scoped(s,ctx,payload.candidateId,'Mentor');assert(c.plan?.status==='Active','Training is not active.');assert(!c.mastery||c.assessment?.decision==='Not yet met','A mastery submission or attempt is already active.');assert(completed(c)===program(c.orgId,c.programId).module.units.length,'All practice units must be submitted.');assert(['Ready','Revise'].includes(payload.decision),'Invalid readiness decision.');c.readiness={decision:payload.decision,feedback:text(payload.feedback,'Formative feedback'),at:timestamp()};if(payload.decision==='Revise'){for(const v of Object.values(c.practice))v.status='Draft';}log(s,ctx,'Formative readiness reviewed',c.id,payload.decision);break;}
   case 'mastery':{
    c=scoped(s,ctx,payload.candidateId,'Candidate');assert(c.readiness?.decision==='Ready','Mentor readiness is required.');assert(!c.mastery||c.assessment?.decision==='Not yet met','Mastery is already submitted.');assert(!c.assessment||c.assessment.decision==='Not yet met','Assessment already completed.');
    if(c.mastery){c.attempts=c.attempts||[];c.attempts.push({mastery:clone(c.mastery),assessment:clone(c.assessment)});}
    c.mastery={status:'Submitted',response:text(payload.response,'Independent task response',6000),at:timestamp(),attempt:(c.attempts?.length||0)+1};c.assessment=null;c.qualification=null;log(s,ctx,'Independent task submitted',c.id,'Attempt '+c.mastery.attempt);break;}
   case 'assess':{
    c=scoped(s,ctx,payload.candidateId,'Assessor');assert(c.mastery?.status==='Submitted'&&!c.assessment,'No unassessed independent task.');const criteria=program(c.orgId,c.programId).module.mastery.criteria;
    const ratings=criteria.map(k=>{const r=payload.ratings?.[k.id];assert(r&&['Met','Not yet met'].includes(r.rating),'Rate every criterion.');return {criterionId:k.id,rating:r.rating,evidence:text(r.evidence,'Evidence for '+k.title)};});
    const decision=ratings.every(x=>x.rating==='Met')?'Met':'Not yet met';c.assessment={decision,ratings,feedback:text(payload.feedback,'Assessment feedback'),at:timestamp(),assessorId:ctx.actorId};if(decision==='Not yet met'){c.readiness={decision:'Revise',feedback:'Independent assessment requires further practice.',at:timestamp()};for(const v of Object.values(c.practice))v.status='Draft';}
    log(s,ctx,'Independent assessment recorded',c.id,decision);break;}
   case 'qualify':c=scoped(s,ctx,payload.candidateId,'Master');assert(c.assessment?.decision==='Met'&&c.qualification?.decision!=='Approved','A successful assessment is required.');assert(['Approved','Returned'].includes(payload.decision),'Invalid review decision.');c.qualification={decision:payload.decision,remarks:text(payload.remarks,'Review remarks'),at:timestamp(),authority:'Demo Master'};log(s,ctx,'Demo qualification '+payload.decision.toLowerCase(),c.id,'No operational authorization');break;
   default:throw Error('Unsupported workflow action.');
  }
  return validateState(s);
 }
 return {catalog,org,program,staff,newState,validateState,candidates,completed,status,transact};
});
