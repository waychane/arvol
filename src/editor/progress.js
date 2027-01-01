import {createFloorPlanScene} from '../core/web.js';
import {findDashboardCards} from './dashboard.js';
import css from './progress.css';
import {markProgress, progressState} from './setup.js';
export {renderProgress};

const esc = v => String(v ?? '').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
function renderProgress(h,root,review) {
  const tr=h._tr.bind(h),id=h._activePlanId,revision=h._serverRevision;
  const plan=h._controller.plan;
  const {valid,stats,warnings,errors}=h._controller.validation;
  const {step,reviewed,skipped,count,linked}=progressState(h);
  const rooms=stats?.rooms??0, openings=stats?.openings??0;
  const facts=[
    `${plan.metadata?.estimatedDimensions?tr('约 ','≈ '):''}${stats?.totalAreaM2??'–'} m²`,
    tr(`${rooms} 个空间`,`${rooms} ${rooms===1?'space':'spaces'}`),
  ];
  if(review) facts.push(tr(`门窗及洞口 ${openings} 处`,`${openings} ${openings===1?'opening':'openings'}`));
  const summary=facts.map(value=>`<span>${esc(value)}</span>`).join(' ');
  const button=(action,text,cls='',label='')=>`<button type="button" class="${cls}" data-step="${action}"${label?` aria-label="${esc(label)}"`:''}>${esc(text)}</button>`;
  const picker=plan.floors.length>1?`<select aria-label="${tr('楼层','Floor')}">${plan.floors.map(f=>`<option value="${esc(f.id)}">${esc(f.name||f.id)}</option>`).join('')}</select>`:'';
  const title=esc(plan.name||id);
  root.innerHTML=`<style>${css}</style><div class="pg-wrap">
    <div class="pg-line pg-header"><b>Arvol Studio</b>${review?button('guide',tr('‹ 配置进度','‹ Setup')):button('library',tr('‹ 我的户型','‹ My plans'))}</div>
    <div class="pg-layout ${review?'pg-review':''}"><div class="pg-scene">
      <div class="pg-line">${review?`<div class="pg-tabs">${button('iso','3D')}${button('top',tr('俯视','Top'))}</div><div class="pg-tabs">${button('natural',tr('自然','Natural'))}${button('white',tr('白模','White model'))}</div>`:button('control',tr('打开 3D','Open 3D'),'pg-pill')}</div>
      <div class="pg-canvas"><canvas aria-label="${tr('3D 户型','3D floor plan')}"></canvas></div>
      <div class="pg-line">${picker||(review?`<small>${tr('拖动旋转，双指缩放','Drag to rotate. Pinch to zoom.')}</small>`:'')}
      ${review?`<div class="pg-zoom">${button('out','−', '', tr('缩小','Zoom out'))}${button('in','+', '', tr('放大','Zoom in'))}${button('reset',tr('重置','Reset'))}</div>`:''}</div>
      ${review?'':`<div class="pg-line pg-caption"><div><h2>${title}</h2><small class="hc-facts">${summary}</small></div>${button('edit',tr('编辑','Edit'),'pg-pill')}</div>`}
    </div>
    ${review?`<div class="pg-summary"><small>${title}</small><h1>${tr('和原图一致吗？','Does the layout match?')}</h1>
      <p class="hc-facts">${summary}</p>
      <h3>${tr('先看平面布局','Check the layout')}</h3><p>${tr('切到俯视图，核对房间布局、门窗位置和朝向。也可以在编辑器里叠加原图。','Use the top view to check rooms, doors, windows and orientation. In the editor, choose Overlay to compare with your drawing.')}</p>
      <h3>${tr('再看比例','Check proportions')}</h3><p>${tr('转动模型，看看隔墙的位置和家具之间的距离是否合适。白模只用于预览。','Rotate the model to check the walls and the space between furniture. White model only affects this preview.')}</p>
      ${errors.length||warnings.length?`<details><summary>${errors.length} ${tr('项错误，',errors.length===1?'error, ':'errors, ')}${warnings.length} ${tr('项提醒',warnings.length===1?'warning':'warnings')}</summary>
      ${[...errors,...warnings].map(w=>`<p>${esc(w.message)}</p>`).join('')}</details>`:''}
      <div class="pg-actions">${button('edit',tr('编辑户型','Edit'))}${valid?button('confirm',tr('核对完成','Finish review'),'pg-primary'):''}</div></div>`:'<div class="pg-steps"></div>'}
    </div></div>`;
  const q=s=>root.querySelector(s);
  let scene,disposed=false;
  const current=()=>!disposed&&h._controller.plan===plan&&h._serverRevision===revision&&h._activePlanId===id;
  function draw(cards=[]) {
    const complete=step===5&&cards.length>0;
    const stages=[
      [tr('创建户型','Create a plan'),tr('已保存到 Home Assistant','Saved to Home Assistant')],
      [tr('核对模型','Review model'),reviewed?tr('已核对','Reviewed'):tr('对照平面图检查布局、门窗和家具','Check the layout, doors, windows and furniture'),
        button('review',reviewed?tr('重新查看','Review'):tr('开始核对','Start review'),reviewed?'pg-link':'pg-primary')],
      [tr('配置灯光（可选）','Connect lights (optional)'),skipped?tr('已跳过','Skipped'):linked?tr(`已绑定 ${linked}/${count} 个灯位`,`${linked} of ${count} linked`):tr(`${count} 个灯位，可稍后配置`,`${count} ${count===1?'light':'lights'} in this plan`),
        step>=3?button('lights',!count?tr('添加灯位','Add lights'):step===3?tr('绑定灯光','Link lights'):tr('调整','Edit'),step===3?'pg-primary':'pg-link')+(step===3?button('skip',tr('稍后再说','Skip for now')):''):''],
      [tr('发布户型','Publish plan'),h._hasDraft?tr('使用这个户型的卡片也会更新','Updates cards using this plan'):tr('已发布','Published'),step===4?button('publish',tr('发布户型','Publish'),'pg-primary'):''],
      [tr('添加到仪表板','Add to dashboard'),cards.length?(h._hasDraft?tr('卡片仍显示上次发布的版本','Cards still show the last published version'):cards.map(c=>c.title).join(tr('、',', '))):step===5?tr('选择仪表板，预览并保存卡片','Choose a dashboard and preview the card'):tr('发布后即可添加','Available after publishing'),
        step===5 || cards.length?button('dashboard',cards.length?tr('管理卡片','Manage cards'):tr('添加到仪表板','Add to dashboard'),step===5?'pg-primary':'pg-link'):''],
    ];
    q('.pg-steps').innerHTML=`<div class="pg-line"><h1>${tr('配置进度','Setup')}</h1><small>${complete?tr('配置已完成','Complete'):tr(`第 ${step} 步，共 5 步`,`Step ${step} of 5`)}</small></div>
      <ol>${stages.map(([title,detail,action],i)=>{
        const done=i+1<step||complete, active=i+1===step;
        return `<li class="${done?'pg-done':active?'pg-now':''}" ${active&&!complete?'aria-current="step"':''}>
          <span>${i===2&&skipped?'–':done?'✓':i+1}</span><div><h3>${title}</h3><p>${esc(detail)}</p>${active&&action?`<div class="pg-actions">${action}</div>`:''}</div>${!active&&action?action:''}</li>`;
      }).join('')}</ol>`;
  }
  if(!review){
    draw();
    if(h._hasPublished)findDashboardCards(h._hass,id).then(cards=>{if(current())draw(cards);}).catch(()=>{});
  }
  try {
    scene=createFloorPlanScene(q('canvas'),plan,{theme:'natural',viewMode:'isometric',onProject(){}});
    if(q('select'))q('select').onchange=e=>scene.setFloor(e.target.value);
  } catch {
    q('.pg-canvas').textContent=tr('无法显示模型。请检查浏览器是否支持 WebGL 2，或在编辑器中检查户型。','WebGL 2 is unavailable. Open the editor to check your plan.');
    root.querySelectorAll('.pg-scene button:not(.pg-pill),[data-step=confirm]').forEach(b=>b.disabled=true);
  }
  const mark=(a,b)=>{
    if(!review)return;
    q(`[data-step=${a}]`).setAttribute('aria-pressed','true');
    q(`[data-step=${b}]`).setAttribute('aria-pressed','false');
  };
  mark('iso','top');mark('natural','white');
  root.onclick=e=>{
    const action=e.target.closest('[data-step]')?.dataset.step;
    if(!action)return;
    if(!current()){h._flow('guide',id);return;}
    if(action==='confirm'||action==='skip'){
      if(!valid||h._pendingDraft||h._loadError)return;
      markProgress(h,action==='skip');
      h._flow('guide',id);
    } else if(action==='white'||action==='natural'){
      scene.setTheme(action==='white'?'architectural':'natural');
      mark(action,action==='white'?'natural':'white');
    } else if(action==='top'||action==='iso'){
      scene.setViewMode(action==='top'?'top':'isometric');
      mark(action,action==='top'?'iso':'top');
    } else if(action==='out'||action==='in')scene.zoomBy(action==='in'?1.25:.8);
    else if(action==='reset')scene.resetView();
    else h._flow(action,id);
  };
  return () => {
    disposed = true;
    root.onclick = null;
    if (scene) {
      scene.dispose();
      // Each review owns a temporary canvas. Release its context immediately
      // on phones with low WebGL context limits, leaving Studio's canvas alone.
      q('canvas')?.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext();
    }
  };
}
