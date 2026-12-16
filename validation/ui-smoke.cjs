/* Minimal emulated DOM exercising actual UI rendering, event routing and local storage.
   It does not certify browser visuals, native form validation or GitHub deployment. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'..'),events={},store=new Map();let html='',errors=[];
const el={get innerHTML(){return html},set innerHTML(v){html=String(v);},addEventListener(name,fn){events[name]=fn;},querySelector(){return null;}};
const ctx={console,location:{pathname:'/dte-test/index.html'},window:{localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)},confirm:()=>true,scrollTo(){},addEventListener(){}},document:{getElementById:()=>el,createElement:()=>({setAttribute(){},textContent:'',className:''})},FormData:class{constructor(form){this.data=form.values;}*[Symbol.iterator](){yield* Object.entries(this.data);}},setTimeout};
ctx.window.document=ctx.document;el.focus=()=>{};el.prepend=e=>errors.push(e.textContent);
vm.createContext(ctx);
for(const f of ['content/catalog.js','core/model.js','core/storage.js','core/app.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
const contains=(v)=>assert.ok(html.includes(v),'Expected UI text: '+v);
const excludes=(v)=>assert.ok(!html.includes(v),'Unexpected UI text: '+v);
const change=(id,value)=>events.change({target:{id,value}});
const click=(action,value='')=>events.click({target:{closest:()=>({dataset:{action,value}})}});
const submit=(action,id,values,submitter='')=>events.submit({target:{closest:()=>({dataset:{form:action,id},values})},preventDefault(){},submitter:{value:submitter}});
const raw=()=>JSON.parse(store.values().next().value);
contains('Training administration');contains('Pending requests');
click('navigate','requests');contains('Demo Applicant 001');contains('Approve and enroll');
change('role-select','Applicant');contains('Request fictional account');submit('request','',{experience:'Aircraft line maintenance (fictional)'});contains('request submitted');const req=raw().requests.at(-1);
change('role-select','Master');click('navigate','requests');submit('approve',req.id,{programId:'N-MIF',mentorId:'N-M01'});contains('Candidate registered');const id=raw().candidates.at(-1).id;
change('role-select','Mentor');contains('Assigned candidates');click('select-candidate',id+'|plan');contains('Prepare development plan');
submit('plan',id,{goal:'Fictional goal',prior:'Fictional experience',gaps:'Fictional needs',target:'2027-01-31',assessorId:'N-A01'});contains('Candidate acknowledgement required');
change('role-select','Candidate');change('actor-select',id);click('navigate','plan');contains('Acknowledge development plan');submit('acknowledge',id,{});contains('Learning is now active');
click('navigate','learning');contains('Start with performance');excludes('Instructor guidance');excludes('Criteria and evidence');contains('Guided practice');
for(const u of ctx.DTECatalog.organizations[0].programs[0].module.units){click('unit',u.id);contains(u.title);const answers=Object.fromEntries(u.practice.fields.map(f=>[f.id,'<fictional> response for '+f.id]));submit('practice',id,answers,'Submitted');contains('Practice submitted');contains('&lt;fictional&gt;');}
change('role-select','Mentor');click('select-candidate',id+'|learning');contains('Instructor guidance');click('navigate','readiness');contains('Readiness recommendation');submit('readiness',id,{decision:'Ready',feedback:'Observed fictional practice'});contains('recommendation saved');
change('role-select','Candidate');change('actor-select',id);click('navigate','mastery');contains('Independent task brief');submit('mastery',id,{response:'My fictional plan'});contains('Submitted independent task');
change('role-select','Assessor');click('select-candidate',id+'|assessment');contains('Criteria and evidence');const ratings={feedback:'Fictionally met'};for(const c of ctx.DTECatalog.organizations[0].programs[0].module.mastery.criteria){ratings['rating-'+c.id]='Met';ratings['evidence-'+c.id]='Observed fictional evidence';}
submit('assess',id,ratings);contains('Recorded assessment');contains('Fictionally met');
change('role-select','Master');click('navigate','qualification');contains('Eligible candidates');submit('qualify',id,{decision:'Approved',remarks:'Fictional review approved'});contains('Demonstration qualification recorded');assert.equal(raw().candidates.find(c=>c.id===id).qualification.decision,'Approved');
change('org-select','ORG-R02');contains('Ridgeline Aviation Skills');contains('Demo Candidate 002');excludes(id);change('role-select','Developer');click('navigate','packages');contains('Combined role permitted');contains('fictional learning activity');
click('reset');contains('Demo records reset');assert.equal(raw().candidates.length,2);assert.deepEqual(errors,[]);console.log('PASS actual UI rendering and emulated role switching, request, approval, plan, acknowledgement, practice, readiness, independent task, assessment, qualification, organization scoping, escaped responses and reset.');
