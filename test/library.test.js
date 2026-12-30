import assert from 'node:assert/strict';
import test from 'node:test';
import {runInNewContext} from 'node:vm';
import {buildSync} from 'esbuild';

const {outputFiles} = buildSync({
  entryPoints: ['src/editor/library.js'], bundle: true, format: 'iife',
  globalName: 'library', write: false, loader: { '.css':'text' },
});

// No DOM or HA credentials required. Dispatch actions through the same handler
// as the panel, retaining the exact revision shown to the user.
function fixture(plans = []) {
  const storage = new Map();
  const scope = { localStorage: {
    getItem: k => storage.get(k), setItem: (k,v) => storage.set(k,v), removeItem: k => storage.delete(k),
  }, console, URL, TextEncoder, structuredClone };
  runInNewContext(outputFiles[0].text,scope);
  const flows = [], requests = [];
  const root = {
    classList:{ add(){}, remove(){} }, isConnected:true, querySelectorAll:() => [],
    addEventListener(_,fn){ this.click = fn; }, removeEventListener(){ this.click = null; },
  };
  const host = {
    _hass:{user:{id:'one'},callWS:async msg => { requests.push({...msg}); }},
    _tr:(_,en) => en, _zh:()=>false, _plans:plans,
    _flow:(action,id,detail) => flows.push({action,id,detail:{...detail}}),
    _toast(){},
    _openModal(html){
      this._closeModal();
      const nodes = {};
      this.card = {html, isConnected:true, querySelector:s => nodes[s] ??= {select(){},focus(){}}};
      return {querySelector:()=>this.card};
    },
    _closeModal(){ if(this.card)this.card.isConnected=false; },
  };
  const click = (action,id) => root.click({target:{closest:()=>({dataset:{do:action},closest:()=>({dataset:{plan:id}})})}});
  const open = (action,id='first') => {
    click('more',id);
    host.card.onclick({target:{closest:()=>({dataset:{do:action}})}});
    return s => host.card.querySelector(s);
  };
  return {host, root, click, open, requests, flows, storage, ...scope.library};
}
const sample = {
  id:'first',name:'Primary',hasDraft:true,hasPublished:true,draftRevision:7,publishedRevision:6,
  totalAreaM2:72,estimatedDimensions:true,roomCount:8,lightCount:7,boundLightCount:2,
};

test('first run exposes Southlight, AI, import and independent template paths',()=>{
  const {host,root,click,flows,requests,renderLibrary}=fixture();
  const dispose=renderLibrary(host,root,'home');
  assert.match(root.innerHTML,/Southlight/);
  for (const name of ['demo','ai','import','template']) {
    assert.ok(root.innerHTML.includes(`data-do="${name}"`));
    click(name);
  }
  assert.deepEqual(flows.map(f=>f.action), ['demo','ai','import','template']);
  assert.deepEqual(requests,[]);
  dispose();
  assert.equal(root.click,null);
});

test('library displays safe server summaries and separates defaults by user',()=>{
  const {host,root,renderLibrary,getDefaultId,setDefaultId,storage}=fixture([
    {...sample,name:'<img src=x onerror=bad>'}, {...sample,id:'second',totalAreaM2:null},
  ]);
  assert.equal(setDefaultId(host,'../bad'),false);
  assert.equal(setDefaultId(host,'second'),true);
  assert.deepEqual([...storage.values()],['second']);
  host._hass.user.id='two';
  assert.equal(getDefaultId(host),null);
  host._hass.user.id='one';
  renderLibrary(host,root,'library');
  assert.ok(root.innerHTML.indexOf('data-plan="second"')<root.innerHTML.indexOf('data-plan="first"'));
  assert.doesNotMatch(root.innerHTML,/<img src=x/);
  assert.match(root.innerHTML,/≈ 72 m²/);
  assert.match(root.innerHTML,/2 \/ 7/);
  assert.match(root.innerHTML,/Unpublished changes/);
  assert.match(root.innerHTML,/data-do="guide"/);
  assert.equal(setDefaultId(host,null),true);
  assert.equal(getDefaultId(host),null);
});

test('duplicate and rename send only reviewed fields and reject duplicate IDs',async()=>{
  const {host,root,open,renderLibrary,requests,flows}=fixture([sample]);
  renderLibrary(host,root,'library');
  const copy=open('duplicate');
  copy('#libraryName').value=' New ';
  copy('#libraryId').value='first';
  await copy('[data-do=accept]').onclick();
  assert.equal(requests.length,0);
  copy('#libraryId').value='second';
  await copy('[data-do=accept]').onclick();
  assert.deepEqual(requests[0],{
    type:'house_control/plans/duplicate',plan_id:'first',expected_revision:7,name:'New',new_plan_id:'second',
  });
  assert.equal(flows[0].id,'second');
  const rename=open('rename');
  rename('#libraryName').value='New name';
  await rename('[data-do=accept]').onclick();
  assert.deepEqual(requests[1],{
    type:'house_control/plans/rename',plan_id:'first',expected_revision:7,name:'New name',
  });
});

test('delete requires explicit confirmation and keeps defaults on revision conflict',async()=>{
  const {host,root,open,renderLibrary,setDefaultId,getDefaultId,requests,flows}=fixture([sample]);
  setDefaultId(host,'first');
  renderLibrary(host,root,'library');
  const del=open('delete');
  assert.match(host.card.html,/dashboard cards/);
  assert.equal(requests.length,0);
  const original=host._hass.callWS;
  host._hass.callWS=async()=>{throw {code:'REVISION_CONFLICT'};};
  await del('[data-do=accept]').onclick();
  assert.equal(flows.length,0);
  assert.match(del('[role=alert]').textContent,/changed/);
  assert.equal(getDefaultId(host),'first');
  host._hass.callWS=original;
  await Promise.all([del('[data-do=accept]').onclick(),del('[data-do=accept]').onclick()]);
  assert.deepEqual(requests,[{type:'house_control/plans/delete',plan_id:'first',expected_revision:7,confirm:true}]);
  assert.equal(getDefaultId(host),null);
});


test('dashboard shortcut prefers the default published plan and skips drafts', () => {
  const {host, root, renderLibrary, setDefaultId, click, flows} = fixture([
    { ...sample, id:'draft', hasPublished:false }, sample, { ...sample, id:'second' },
  ]);
  renderLibrary(host,root,'library');
  click('boards');
  setDefaultId(host, 'second');
  click('boards');
  assert.deepEqual(flows.map(f=>[f.action, f.id]), [['dashboard','first'],['dashboard','second']]);
});
