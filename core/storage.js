/* Browser-only demonstration records; no network or server writes. */
(function(root,factory){const api=factory(typeof module==='object'&&module.exports?require('./model.js'):root.DTEModel);if(typeof module==='object'&&module.exports)module.exports=api;else root.DTEStorage=api;})(globalThis,(M)=>{
 function open(storage,key){
  let mode='persistent',warning='',state;
  try{const raw=storage.getItem(key);state=raw?M.validateState(JSON.parse(raw)):M.newState();}catch(e){mode='memory';warning='Stored demo records are unavailable or invalid. This session uses temporary records. Reset to restore browser storage.';state=M.newState();}
  function save(next){M.validateState(next);state=next;if(mode==='persistent')try{storage.setItem(key,JSON.stringify(next));}catch(e){mode='memory';warning='Browser storage is unavailable. Demo changes will be lost when this page closes.';}return state;}
  function reset(){state=M.newState();try{storage.removeItem(key);mode='persistent';warning='';storage.setItem(key,JSON.stringify(state));}catch(e){mode='memory';warning='Browser storage is unavailable. Demo changes will not persist.';}return state;}
  return {get state(){return state;},get mode(){return mode;},get warning(){return warning;},save,reset};
 }
 return {open};
});
