import {icon} from './icons.mjs';
import {creators,sum,initials,compact,risk,riskLabel,rowsFor,chartSeries,periodLabel,dateLabel} from './data.mjs';

const $=selector=>document.querySelector(selector);
const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
document.querySelectorAll('[data-icon]').forEach(n=>n.innerHTML=icon(n.dataset.icon));
let saved={};try{saved=JSON.parse(localStorage.getItem('kwai-demo-followups-v1')||'{}');if(!saved||typeof saved!=='object'||Array.isArray(saved))saved={};}catch{}
const state={view:'overview',days:7,team:'All teams',filter:'attention',search:'',metric:'revenue',compare:true,sort:'change',direction:1,followups:saved,creator:null};
const labels={overview:['Your guild, at a glance','Guild overview','See what’s growing. Know who needs a check-in.'],creators:['The people behind your guild','Your creators','Compare performance, understand momentum and support your roster.'],alerts:['A signal to check in','Retention alerts','Revenue decline and fewer broadcast days can signal a creator needs support.'],report:['A clear view of the week','Weekly report','Review the numbers and export a report for your team.']};
let notificationTimer,chartData,chartIndex=0,opener;
const changeText=value=>`${value>=0?'+':''}${value.toFixed(1)}%`;
const delta=(current,previous)=>previous?(current-previous)/previous*100:0;
const currentRows=()=>rowsFor(state.days,state.team);
const currentFollowups=()=>currentRows().filter(r=>state.followups[r.id]);
const statusHTML=row=>state.followups[row.id]?'<span class="status planned">Follow-up planned</span>':`<span class="status ${risk(row)}">${riskLabel(row)}</span>`;
function notify(message){clearTimeout(notificationTimer);$('#notification').textContent=message;$('#notification').hidden=false;notificationTimer=setTimeout(()=>$('#notification').hidden=true,2600);}
function animate(element){if(!matchMedia('(prefers-reduced-motion: reduce)').matches)element.animate([{opacity:.5},{opacity:1}],{duration:220,easing:'ease-out'});}
function metricsHTML(rows){
 const total=sum(rows.map(r=>r.revenue)),prior=sum(rows.map(r=>r.prior)),hours=sum(rows.map(r=>r.hours)),previousHours=sum(rows.map(r=>r.previousHours)),active=rows.filter(r=>r.days>0).length;
 const items=[['Diamonds earned',compact(total),delta(total,prior),'vs. previous period','diamond'],['Total live hours',compact(hours)+' h',delta(hours,previousHours),'vs. previous period','clock'],['Active creators',String(active),null,`of ${rows.length} in your roster`,'people'],['Total creators',String(rows.length),null,state.team==='All teams'?'Across 3 creator teams':state.team+' team','overview']];
 return items.map(([label,value,change,foot,ico])=>`<article class="metric"><div class="metric-top"><span>${label}</span>${icon(ico)}</div><div class="metric-value" data-metric-value="${label}">${value}</div><div class="metric-foot">${change===null?'':`<span class="metric-change ${change>=0?'positive':'negative'}">${change>=0?'↗':'↘'} ${Math.abs(change).toFixed(1)}%</span>`}<span>${foot}</span></div></article>`).join('');
}
function curve(points){return points.map(([x,y],i)=>i?`C${(points[i-1][0]+x)/2} ${points[i-1][1]},${(points[i-1][0]+x)/2} ${y},${x} ${y}`:`M${x} ${y}`).join(' ');}
function chartHTML(current,previous,{width=650,height=172,labels=true,id='guild'}={}){
 const left=labels?42:3,right=labels?10:3,top=12,bottom=labels?27:4,plotWidth=width-left-right,plotHeight=height-top-bottom;
 const maximum=Math.max(1,...current,...(state.compare?previous:[]))*1.15;
 const points=values=>values.map((value,i)=>[left+i/(Math.max(1,values.length-1))*plotWidth,top+plotHeight-value/maximum*plotHeight]);
 const p=points(current),q=points(previous),baseline=top+plotHeight;
 const grid=labels?[0,.5,1].map(f=>`<line class="chart-grid" x1="${left}" x2="${width-right}" y1="${top+plotHeight*f}" y2="${top+plotHeight*f}"/><text class="chart-label" x="0" y="${top+plotHeight*f+3}">${compact(maximum*(1-f))}</text>`).join(''):'';
 const dates=labels?[...new Set([0,Math.round((current.length-1)*.2),Math.round((current.length-1)*.4),Math.round((current.length-1)*.6),Math.round((current.length-1)*.8),current.length-1])].map(i=>`<text class="chart-label" x="${p[i][0]}" y="${height-4}" text-anchor="${i===0?'start':i===current.length-1?'end':'middle'}">${dateLabel(i,state.days)}</text>`).join(''):'';
 return {svg:`<svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${id}-trend-fill" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#ff421c" stop-opacity=".12"/><stop offset="1" stop-color="#ff421c" stop-opacity="0"/></linearGradient></defs>${grid}<path d="${curve(p)} L${p.at(-1)[0]} ${baseline} L${p[0][0]} ${baseline}Z" fill="url(#${id}-trend-fill)"/>${state.compare?`<path class="chart-previous" d="${curve(q)}"/>`:''}<path class="chart-current" d="${curve(p)}"/>${dates}<circle id="${id==='guild'?'chart-marker':'creator-chart-marker'}" r="3" fill="#ff421c" stroke="#fff" stroke-width="2" visibility="hidden"/></svg>`,points:p,width};
}
function renderChart(rows){
 const values=chartSeries(rows,state.days,state.metric);chartData={...values,...chartHTML(values.current,values.previous)};
 $('#trend-chart').innerHTML=chartData.svg;$('#trend-chart').tabIndex=0;$('#trend-chart').setAttribute('aria-label',`${state.metric==='revenue'?'Diamonds earned':'Live hours'} over ${state.days} days. Use arrow keys to explore daily values.`);
 $('#trend-total').textContent=compact(sum(values.current))+(state.metric==='hours'?' hours':' diamonds');
 $('#trend-caption').textContent=state.metric==='revenue'?'Diamonds earned across your guild':'Time your creators spent live';$('#chart-tooltip').hidden=true;
 animate($('#trend-chart'));
}
function renderTiers(rows){
 $('#tier-bars').innerHTML=[800,600,50].map((threshold,i)=>{const count=rows.filter(r=>r.income>=threshold).length;return `<div class="tier-row"><div><span>$${threshold}+ monthly</span><b>${count} creators</b></div><div class="tier-track"><i style="width:${rows.length?count/rows.length*100:0}%"></i></div></div>`;}).join('');
}
function visibleRows(){
 let rows=currentRows();if(state.filter==='attention')rows=rows.filter(r=>risk(r)!=='healthy');
 if(state.filter==='top')rows=rows.filter(r=>r.diamonds>=1e7&&r.change>0);
 if(state.filter==='followups')rows=rows.filter(r=>state.followups[r.id]);
 const search=state.search.toLocaleLowerCase().trim();if(search)rows=rows.filter(r=>(r.name+' '+r.team).toLocaleLowerCase().includes(search));
 return rows.sort((a,b)=>(a[state.sort]-b[state.sort])*state.direction);
}
function renderTable(){
 const all=currentRows(),matching=visibleRows(),rows=state.view==='overview'?matching.slice(0,3):matching;
 $('#table-total').textContent=all.length;$('#attention-count').textContent=all.filter(r=>risk(r)!=='healthy').length;$('#followup-count').textContent=currentFollowups().length;
 $('#table-note').textContent=state.filter==='top'?'10M+ monthly diamonds · positive growth':state.sort==='change'&&state.direction===1?'Sorted by revenue decline':`Sorted by ${state.sort==='revenue'?'diamonds':state.sort==='hours'?'live hours':'change'}`;
 $('#creator-rows').innerHTML=rows.length?rows.map(row=>`<tr data-creator-row="${row.id}"><td><button class="creator-name" data-creator="${row.id}" aria-label="View ${row.name}"><span class="avatar" style="background:${row.color}">${initials(row.name)}</span><span><strong>${row.name}</strong><small>${row.team} · ID ${String(creators.findIndex(c=>c.id===row.id)+10482)}</small></span></button></td><td>${compact(row.revenue)}</td><td class="${row.change>=0?'positive':'negative'}">${row.change>=0?'↗':'↘'} ${Math.abs(row.change).toFixed(1)}%</td><td>${row.hours.toFixed(1)} h</td><td>${row.broadcastDays} <span style="color:#b9bfc8">/ ${state.days}</span></td><td>${statusHTML(row)}</td><td><button class="row-arrow" data-creator="${row.id}" aria-label="Details for ${row.name}">${icon('arrow')}</button></td></tr>`).join(''):'<tr><td colspan="7"><div class="empty">'+(state.search?'No creators match your search.':state.filter==='followups'?'No follow-ups yet. Open a creator to plan a check-in.':'No creators match this view.')+'</div></td></tr>';
 $('#row-count').innerHTML=`${rows.length}${matching.length>rows.length?' of '+matching.length:''} ${matching.length===1?'creator':'creators'} shown${matching.length>rows.length?` <button type="button" id="view-all-creators">View all ${matching.length} ↗</button>`:''}`;
 document.querySelectorAll('[data-filter]').forEach(n=>n.setAttribute('aria-selected',String(n.dataset.filter===state.filter)));
 document.querySelectorAll('[data-sort-header]').forEach(n=>{if(n.dataset.sortHeader===state.sort)n.setAttribute('aria-sort',state.direction===1?'ascending':'descending');else n.removeAttribute('aria-sort');});
}
function render(){
 const [eyebrow,title,description]=labels[state.view];$('#page-eyebrow').textContent=eyebrow.toUpperCase();$('#page-title').textContent=title;$('#page-description').textContent=description;$('#breadcrumb').textContent={overview:'Overview',creators:'Creators',alerts:'Retention alerts',report:'Weekly report'}[state.view];
 document.querySelectorAll('.sidebar [data-nav]').forEach(n=>{if(n.dataset.nav===state.view)n.setAttribute('aria-current','page');else n.removeAttribute('aria-current');});
 const rows=currentRows();$('#nav-alert-count').textContent=rows.filter(r=>risk(r)!=='healthy').length;$('#period-label').textContent=periodLabel(state.days);$('#metrics').innerHTML=metricsHTML(rows);
 $('#overview-panels').hidden=state.view!=='overview';$('#report-summary').hidden=state.view!=='report';
 $('#table-heading').firstChild.textContent=state.view==='alerts'?'Creators to check in with ':state.view==='report'?'Report detail ':'Creator performance ';
 $('#table-description').textContent=state.view==='alerts'?'Income decline, broadcast days and a clear next step.':'The right people, with the right context.';
 renderChart(rows);renderTiers(rows);renderTable();
 if(state.view==='report')$('#report-summary').innerHTML=`<article><h3>Guild momentum</h3><p>${compact(sum(rows.map(r=>r.revenue)))} diamonds across ${rows.filter(r=>r.days>0).length} active creators during ${periodLabel(state.days)}.</p></article><article><h3>Retention check-ins</h3><p>${rows.filter(r=>risk(r)!=='healthy').length} creators show a decline worth reviewing. ${currentFollowups().length} follow-ups are planned.</p></article><article><h3>Share the same context</h3><p>Export the selected period, creator metrics and follow-up status as a CSV for your team.</p></article>`;
}
function navigate(view){if(!labels[view])return;state.view=view;state.filter=view==='creators'||view==='report'?'all':'attention';state.sort='change';state.direction=1;state.search='';$('#search').value='';render();$('#workspace').scrollTop=0;history.replaceState(null,'','#'+view);}
function openCreator(id,source){
 const row=currentRows().find(r=>r.id===id);if(!row)return;state.creator=id;opener=source;const follow=state.followups[id];
 const mini=chartHTML(row.currentSeries,row.previousSeries,{width:360,height:100,labels:false,id:'creator'});
 const insight=risk(row)==='healthy'?'Performance is growing. Keep a record of what is working and consider a coaching conversation.':`${row.change===-100?'No earnings were recorded':`Diamonds fell ${Math.abs(row.change).toFixed(1)}%`} compared with the previous period. ${row.broadcastDays} active days provide context for the decline. A check-in can help you understand what changed.`;
 $('#creator-detail').innerHTML=`<div class="creator-profile"><span class="avatar" style="background:${row.color}">${initials(row.name)}</span><div><h2 id="creator-title">${row.name}</h2><p>${row.team} · Nova Guild</p></div></div><div class="drawer-status" id="drawer-status">${statusHTML(row)}</div><div class="insight"><h3>${risk(row)==='healthy'?'Momentum worth learning from':'Why this creator needs attention'}</h3><p>${insight}</p></div><dl class="drawer-metrics"><div><dt>Diamonds earned</dt><dd>${compact(row.revenue)}</dd></div><div><dt>Revenue change</dt><dd class="${row.change>=0?'positive':'negative'}">${changeText(row.change)}</dd></div><div><dt>Live hours</dt><dd>${row.hours.toFixed(1)} h</dd></div><div><dt>Active days</dt><dd>${row.broadcastDays} <span style="font-size:12px;color:#a1a8b2">/ ${state.days}</span></dd></div></dl><h3 class="section-title">Earnings over ${state.days} days</h3><div class="creator-mini-chart">${mini.svg}</div><h3 class="section-title">Plan a check-in</h3><p style="font-size:11px;color:#9aa2ae;line-height:18px">Keep the next step alongside the numbers.</p><label class="followup-label" for="followup-note">What would you like to discuss?</label><textarea id="followup-note" maxlength="500" placeholder="Ask about the change in streaming schedule…">${escape(follow?.note||'')}</textarea><div class="followup-actions"><select id="followup-due" aria-label="Follow-up timing"><option${follow?.due==='Tomorrow'?' selected':''}>Tomorrow</option><option${follow?.due==='This week'?' selected':''}>This week</option><option${follow?.due==='Next week'?' selected':''}>Next week</option></select><button type="button" class="primary" id="save-followup">${follow?'Update follow-up':'Plan follow-up'}</button></div><p id="followup-saved" class="followup-saved"${follow?'':' hidden'}>${follow?'Follow-up planned · '+escape(follow.due):''}</p>`;
 const dialog=$('#creator-dialog');if(!dialog.open)dialog.showModal();
}
function saveFollowup(){
 const note=$('#followup-note').value.trim(),due=$('#followup-due').value;
 if(!note){$('#followup-note').setAttribute('aria-invalid','true');$('#followup-note').focus();$('#followup-saved').hidden=false;$('#followup-saved').dataset.error='true';$('#followup-saved').textContent='Add a short note before planning the follow-up.';return;}
 state.followups[state.creator]={note,due};try{localStorage.setItem('kwai-demo-followups-v1',JSON.stringify(state.followups));}catch{}
 $('#followup-note').removeAttribute('aria-invalid');delete $('#followup-saved').dataset.error;$('#save-followup').textContent='Update follow-up';$('#followup-saved').hidden=false;$('#followup-saved').textContent='Follow-up planned · '+due;$('#drawer-status').innerHTML='<span class="status planned">Follow-up planned</span>';renderTable();notify('Follow-up planned for '+due.toLowerCase());
}
function openTiers(){const rows=currentRows();$('#tier-detail').innerHTML=[800,600,50].map(threshold=>{const list=rows.filter(r=>r.income>=threshold);return `<section class="tier-detail-row"><div><span>$${threshold}+ monthly income</span><strong>${list.length} <span style="font-size:11px;color:#a1a8b2">/ ${rows.length}</span></strong></div><div class="tier-track"><i style="width:${rows.length?list.length/rows.length*100:0}%"></i></div><p>${list.map(r=>r.name).join(' · ')||'No creators in this tier.'}</p></section>`;}).join('');$('#tier-dialog').showModal();}
function exportReport(){
 const rows=visibleRows(),escapeCSV=value=>'"'+String(value).replace(/"/g,'""')+'"';
 const csv=[['Creator','Team','Diamonds','Change (%)','Live hours','Active days','Period days','Status','Follow-up','Note'],...rows.map(r=>[r.name,r.team,r.revenue,r.change,r.hours,r.broadcastDays,state.days,state.followups[r.id]?'Follow-up planned':riskLabel(r),state.followups[r.id]?.due||'',state.followups[r.id]?.note||''])].map(row=>row.map(escapeCSV).join(',')).join('\r\n');
 const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})),link=document.createElement('a');link.href=url;link.download=`kwai-guild-${state.days}-day-report.csv`;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);notify(`Report exported · ${rows.length} creators`);
}
document.addEventListener('click',event=>{
 const target=event.target.closest('button');if(!target)return;
 if(target.dataset.nav)navigate(target.dataset.nav);
 else if(target.dataset.creator)openCreator(target.dataset.creator,target);
 else if(target.dataset.filter){state.filter=target.dataset.filter;state.sort='change';state.direction=state.filter==='top'?-1:1;renderTable();}
 else if(target.dataset.sort){state.direction=state.sort===target.dataset.sort?-state.direction:-1;state.sort=target.dataset.sort;renderTable();}
 else if(target.dataset.metric){state.metric=target.dataset.metric;document.querySelectorAll('[data-metric]').forEach(n=>n.setAttribute('aria-selected',String(n===target)));renderChart(currentRows());}
 else if(target.dataset.close)$('#'+target.dataset.close).close();
 else if(target.id==='save-followup')saveFollowup();
 else if(target.id==='open-tiers')openTiers();
 else if(target.id==='export-report')exportReport();
 else if(target.id==='view-all-creators'){const filter=state.filter;navigate(filter==='attention'?'alerts':'creators');state.filter=filter;renderTable();}
});
$('#period').addEventListener('change',event=>{state.days=Number(event.target.value);render();});
$('#team').addEventListener('change',event=>{state.team=event.target.value;render();});
$('#search').addEventListener('input',event=>{state.search=event.target.value;renderTable();});
$('#compare').addEventListener('change',event=>{state.compare=event.target.checked;renderChart(currentRows());});
function showChartPoint(index){
 if(!chartData)return;chartIndex=Math.max(0,Math.min(state.days-1,index));const point=chartData.points[chartIndex],marker=$('#trend-chart #chart-marker');marker?.setAttribute('cx',point[0]);marker?.setAttribute('cy',point[1]);marker?.setAttribute('visibility','visible');
 const tooltip=$('#chart-tooltip'),rect=$('#trend-chart').getBoundingClientRect();tooltip.hidden=false;tooltip.innerHTML=`<span>${dateLabel(chartIndex,state.days)}</span><br>${compact(chartData.current[chartIndex])} ${state.metric==='revenue'?'diamonds':'hours'}`;tooltip.style.left=Math.max(14,Math.min(rect.width-125,point[0]/chartData.width*rect.width+25))+'px';tooltip.style.top='66px';
}
$('#trend-chart').addEventListener('pointermove',event=>{const b=event.currentTarget.getBoundingClientRect(),x=(event.clientX-b.left)/b.width*chartData.width;showChartPoint(Math.round((x-42)/(chartData.width-52)*(state.days-1)));});
$('#trend-chart').addEventListener('pointerleave',()=>{$('#chart-tooltip').hidden=true;$('#trend-chart #chart-marker')?.setAttribute('visibility','hidden');});
$('#trend-chart').addEventListener('keydown',event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();showChartPoint(chartIndex+(event.key==='ArrowRight'?1:-1));}});
document.querySelectorAll('dialog').forEach(dialog=>{dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();});});
$('#creator-dialog').addEventListener('close',()=>{const target=opener?.isConnected?opener:document.querySelector(`[data-creator="${state.creator}"]`);target?.focus({preventScroll:true});});
window.kwai={getState:()=>JSON.parse(JSON.stringify(state)),getRows:()=>visibleRows(),reset:()=>{state.followups={};try{localStorage.removeItem('kwai-demo-followups-v1');}catch{}state.days=7;state.team='All teams';state.metric='revenue';state.compare=true;$('#period').value='7';$('#team').value='All teams';$('#compare').checked=true;$('#creator-dialog').close();$('#tier-dialog').close();document.querySelectorAll('[data-metric]').forEach(n=>n.setAttribute('aria-selected',String(n.dataset.metric==='revenue')));navigate('overview');}};
if(labels[location.hash.slice(1)])state.view=location.hash.slice(1);
if(state.view==='creators'||state.view==='report')state.filter='all';
render();
