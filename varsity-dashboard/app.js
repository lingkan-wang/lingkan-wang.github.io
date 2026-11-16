(() => {
  'use strict';
  const D=window.VARSITY_DATA;
  const main=document.querySelector('#main');
  const dialog=document.querySelector('.app-dialog');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const names={all:'All practiced skills',mastered:'Mastered',familiar:'Familiar',support:'Need Support'};
  const state={route:'home',session:4,tab:'improve',selected:0,month:'All',week:0,band:'all',domain:'all',query:'',sort:'default',direction:1,page:1,chart:null};
  let transition,toastTimer,dialogTimer,dialogTrigger,metricTrigger;
  const escape=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const image=(file,cls='',alt='')=>`<img src="assets/${file}" class="${cls}" alt="${escape(alt)}" draggable="false">`;
  const session=()=>D.sessions.find(s=>s.id===state.session)||D.sessions[0];
  function sessionGroups(){
    if(state.session===4)return {improve:D.sessionSkills,mastered:D.masteredSkills};
    if(state.session===3)return {improve:[{name:'Factor a quadratic expression',example:'factoring'},{name:'Check quadratic solutions',example:'equations'},{name:'Evaluate numerical expressions',example:'expressions'},{name:'Apply exponent rules',example:'exponential'},{name:'Explain each solution step',example:'factoring'}],mastered:D.masteredSkills.slice(0,3)};
    if(state.session===2)return {improve:[{name:'Solve a system by substitution',example:'equations'},{name:'Choose a solving method',example:'equations'},{name:'Check a solution',example:'expressions'},{name:'Build an equation from a word problem',example:'equations'}],mastered:D.masteredSkills.slice(0,3)};
    return {improve:[{name:'Use the order of operations',example:'expressions'},{name:'Evaluate expressions',example:'expressions'},{name:'Solve one-step equations',example:'equations'},{name:'Explain how a solution was found',example:'equations'}],mastered:D.masteredSkills.slice(0,2)};
  }
  function selectedExample(){const list=sessionGroups()[state.tab]||sessionGroups().improve;return D.examples[list[Math.min(state.selected,list.length-1)]?.example]||D.examples.subtract;}
  function indicator(){
    document.querySelectorAll('.main-nav a').forEach(a=>a.toggleAttribute('aria-current',false));
    const link=document.querySelector(`.main-nav [data-route="${state.route}"]`);
    if(!link)return;link.setAttribute('aria-current','page');
    const underline=document.querySelector('.nav-indicator');underline.style.width=`${link.offsetWidth}px`;underline.style.transform=`translateX(${link.offsetLeft}px)`;
  }
  function closeNotifications(){document.querySelector('#notifications').hidden=true;document.querySelector('[data-action=notifications]').setAttribute('aria-expanded','false');}
  function navigate(route,{history=true,instant=false}={}){
    if(!['home','session','skills'].includes(route))route='home';
    hideMetric();hideChart();closeNotifications();if(dialog.open)closeDialog(true);
    const update=()=>{state.route=route;render();window.scrollTo({top:0,behavior:'instant'});};
    transition?.skipTransition();
    if(!instant&&!reduced.matches&&!document.body.classList.contains('is-keyboard')&&document.startViewTransition){transition=document.startViewTransition(update);transition.finished.catch(()=>{});}
    else update();
    if(history&&location.hash!==`#${route}`)window.history.pushState({route},'',`#${route}`);
  }
  function openSession(id,instant=false){state.session=Number(id);state.tab='improve';state.selected=0;navigate('session',{instant});}
  function render(){
    main.className='';
    main.innerHTML=state.route==='home'?home():state.route==='session'?report():skillsPage();
    indicator();
    if(state.route==='session'){bindMetricHover();bindChartHover();requestAnimationFrame(drawChart);}
    document.title=`${state.route==='home'?'Home':state.route==='session'?'Session Overview':'Skill Breakdown'} · Varsity Tutors`;
  }
  function home(){
    const banners=[
      ['photo-session.png','See What Your Child Learned','Review key skills from the last session and tips to help at home.','Session Overview','session'],
      ['photo-skills.png','Track Skill Mastery Progress','See what’s mastered, familiar, or needs support.','Skill Breakdown','skills'],
      ['photo-support.png','Keep the Momentum Going','Extend your child’s learning journey with continued personalized support.','Review Your Plan','plan']
    ];
    return `<div class="home-layout"><section class="home-primary" aria-labelledby="home-title"><div class="home-intro"><h1 id="home-title">Welcome Alex’s mom!</h1><p>Let’s take a look at your child’s recent learning progress and achievements.</p></div><div class="home-banners">${banners.map(([photo,title,copy,label,action])=>`<article class="home-banner">${image(photo,'banner-photo')}<div class="banner-copy"><h2>${title}</h2><p>${copy}</p><button class="banner-link" data-action="${action==='session'?'latest-session':action==='skills'?'open-skills':'plan'}">${label}<span aria-hidden="true">→</span></button></div></article>`).join('')}</div></section><aside class="home-sidebar" aria-label="Alex’s learning schedule and history"><div class="student"><div><h2>Alex Markus</h2><p>11th Grade</p></div>${image('avatar.png','','Alex')}</div><section class="calendar" aria-label="Weekly tutoring calendar">${calendar()}</section><section class="learning-history"><h2>Learning History</h2><div class="history-filters" aria-label="Filter learning history">${['All','Jun','May','Apr'].map(month=>`<button class="filter-pill" data-month="${month}" aria-pressed="${state.month===month}">${month}</button>`).join('')}</div><div class="history-results">${historyCards()}</div></section></aside></div>`;
  }
  function calendar(){
    const monday=new Date(Date.UTC(2025,5,16+state.week*7));
    const dateLabel=monday.toLocaleDateString('en-US',{month:'long',year:'numeric',timeZone:'UTC'});
    const days=Array.from({length:7},(_,i)=>{const d=new Date(monday);d.setUTCDate(d.getUTCDate()+i);return d;});
    return `<div class="calendar-heading"><h2>${dateLabel}</h2><div class="calendar-controls"><button class="icon-btn" aria-label="Previous week" data-week="-1">‹</button><button class="icon-btn" aria-label="Next week" data-week="1">›</button></div></div><div class="calendar-week">${['MON','TUE','WED','THU','FRI','SAT','SUN'].map(d=>`<small>${d}</small>`).join('')}${days.map(d=>`<button data-date="${d.toISOString().slice(0,10)}" aria-label="${d.toLocaleDateString('en-US',{month:'long',day:'numeric',timeZone:'UTC'})}" aria-pressed="${d.toISOString().slice(0,10)===session().date}">${d.getUTCDate()}</button>`).join('')}</div><button class="upcoming" data-action="upcoming"><span class="calendar-icon">${image('calendar.png')}</span><span><strong>Next Session 05: Quadratic Functions</strong><small>Wed, Jun 25 · 6:00 pm</small><small>With David Atlantic</small></span></button>`;
  }
  function historyCards(){
    const list=D.sessions.filter(s=>state.month==='All'||state.month===s.month);
    if(!list.length)return '<p class="history-empty">No sessions in this month. Choose All to see your learning history.</p>';
    let lastMonth='';
    return `<div class="history-list">${list.map(s=>{const heading=lastMonth!==s.month?`<h3 class="history-month">${{Jun:'June',May:'May',Apr:'April'}[s.month]}</h3>`:'';lastMonth=s.month;return `${heading}<article class="history-card"><h3>Session ${String(s.id).padStart(2,'0')}: ${s.title}</h3><p>${s.time}</p><button data-session="${s.id}" aria-label="View ${s.title} session from ${s.dateLabel}">Detail <span aria-hidden="true">›</span></button></article>`;}).join('')}</div>`;
  }
  function report(){
    const s=session();
    const metrics=[['accuracy',`${s.accuracy}%`,'Accuracy Rate','metric-accuracy.png'],['time',`${s.minutes}<small> / 60min</small>`,'Effective Learning Time','metric-time.png'],['skills',s.skills,'Skills Covered','metric-skills.png']];
    return `<div class="report-page"><div class="page-heading"><h1>Session Report: ${s.dateLabel}</h1><button class="date-button" data-action="choose-session" aria-label="Choose session date">${s.date.slice(5,7)}/${s.date.slice(8)}/${s.date.slice(0,4)}</button></div><section class="report-hero" aria-labelledby="session-headline"><h2 id="session-headline">Alex <em>${s.message}</em> in today’s session!</h2><p>${s.summary}</p><div class="metrics">${metrics.map(([key,value,label,art])=>`<article class="metric" data-metric="${key}" tabindex="0" role="group" aria-label="${key==='accuracy'?s.accuracy+'%':key==='time'?s.minutes+' of 60 minutes':s.skills} ${label}" aria-describedby="metric-description-${key}">${image(art,'metric-art')}<div class="metric-summary"><strong>${value}</strong><div class="metric-label">${label}</div></div><div class="metric-details" aria-hidden="true"><div class="metric-detail-heading"><span class="metric-detail-value">${key==='accuracy'?s.accuracy+'%':key==='time'?s.minutes+'/60 min':s.skills}</span><span>${label}</span></div><p class="metric-description" id="metric-description-${key}">${metricDescriptions[key]}</p></div></article>`).join('')}</div></section><section class="report-section" id="session-highlights" aria-labelledby="highlights-title"><h2 class="section-heading" id="highlights-title">Session Skills Highlight</h2><div class="skills-highlight">${highlights()}</div></section><section class="report-section" id="learning-growth" aria-labelledby="growth-title"><h2 class="section-heading" id="growth-title">Learning Growth Over Time</h2>${growth()}</section><section class="report-section" id="home-support" aria-labelledby="support-title"><h2 class="section-heading" id="support-title">Support at Home</h2>${support()}</section><div class="report-footer"><p>Looking for a longer-term view?</p><button class="text-link" data-action="open-skills">View Skill Breakdown →</button></div></div>`;
  }
  function highlights(){
    const groups=sessionGroups();
    return `<div class="skill-tabs" role="tablist" aria-label="Session skill mastery" data-active="${state.tab}"><svg class="bookmark-page improve-page" viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H450C485 0 485 80 520 80H0Z"/></svg><svg class="bookmark-page mastered-page" viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true"><path d="M1000 0H550C515 0 515 80 480 80H1000Z"/></svg><button role="tab" id="improve-tab" aria-controls="session-skill-panel" aria-selected="${state.tab==='improve'}" tabindex="${state.tab==='improve'?0:-1}" data-skill-tab="improve">Skills to improve <small>(${groups.improve.length} Skills)</small></button><button role="tab" id="mastered-tab" aria-controls="session-skill-panel" aria-selected="${state.tab==='mastered'}" tabindex="${state.tab==='mastered'?0:-1}" data-skill-tab="mastered">Skills mastered <small>(${groups.mastered.length} Skills)</small></button></div><div class="skill-content" id="session-skill-panel" role="tabpanel" aria-labelledby="${state.tab}-tab">${skillPanel()}</div>`;
  }
  function skillPanel(){
    const list=sessionGroups()[state.tab];
    return `<ul class="session-skill-list" role="radiogroup" aria-label="Choose a skill to see an example">${list.map((skill,i)=>`<li><button role="radio" aria-checked="${i===state.selected}" tabindex="${i===state.selected?0:-1}" data-session-skill="${i}"><span class="session-skill-name" title="${escape(skill.name)}">${skill.name}</span><span class="radio-indicator" aria-hidden="true"></span></button></li>`).join('')}</ul><article class="worked-example" aria-live="polite">${exampleContent(selectedExample())}</article>`;
  }
  function exampleContent(e){return `<h3>Worked example</h3><div class="example-paper">${e===D.examples.subtract?image('example-subtract.png','','Subtracting complex numbers, showing like terms and the answer 4 + 5i'):`<h4>${e.title}</h4><p class="equation">${e.prompt}</p><ol>${e.steps.map(step=>`<li>${step}</li>`).join('')}</ol><p class="equation answer">${e.answer}</p>`}</div><p class="example-tip">${e.tip}</p>`;}
  function chooseSessionSkill(index,{keyboard=false}={}){
    const list=sessionGroups()[state.tab];state.selected=Math.max(0,Math.min(list.length-1,Number(index)));
    document.querySelectorAll('[data-session-skill]').forEach((b,i)=>{b.setAttribute('aria-checked',i===state.selected);b.tabIndex=i===state.selected?0:-1;});
    const target=document.querySelector('.worked-example');target.innerHTML=exampleContent(selectedExample());
    if(!keyboard&&!reduced.matches)target.animate([{opacity:.3,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:180,easing:'cubic-bezier(.23,1,.32,1)'});
    if(keyboard)document.querySelector(`[data-session-skill="${state.selected}"]`)?.focus({preventScroll:true});
  }
  function switchSessionTab(tab,keyboard=false){
    if(!['improve','mastered'].includes(tab)||state.tab===tab)return;
    state.tab=tab;state.selected=0;
    const tabs=document.querySelector('.skill-tabs'),panel=document.querySelector('.skill-content');
    tabs.dataset.active=tab;
    tabs.querySelectorAll('[role=tab]').forEach(button=>{const active=button.dataset.skillTab===tab;button.setAttribute('aria-selected',active);button.tabIndex=active?0:-1;});
    panel.innerHTML=skillPanel();panel.setAttribute('aria-labelledby',`${tab}-tab`);
    if(!reduced.matches&&!keyboard)panel.animate([{opacity:.35,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:180,easing:'cubic-bezier(.23,1,.32,1)'});
    if(keyboard)document.querySelector(`[data-skill-tab="${tab}"]`)?.focus({preventScroll:true});
  }
  const growthValues=[2,3,4,7,8,10,13,17,18,21],growthAverage=[7,7,8,12,12,15,16,16,18,18];
  function growth(){return `<div class="growth-card"><div class="chart-legend"><span><i class="legend-key line"></i>Cumulative Skills Mastered</span><span><i class="legend-key teal"></i>Platform Average Skills Mastered</span><span><i class="legend-key"></i>Skills Mastered</span></div><div class="growth-chart"><div class="chart-grid">${[40,30,20,10,0].map(n=>`<span><small>${n}</small></span>`).join('')}</div><div class="chart-bars">${growthValues.map((v,i)=>`<button class="chart-column" data-chart="${i}" aria-label="Session ${i+1}: ${v} skills mastered; platform average ${growthAverage[i]}" style="--bar-height:${v/40*100}%;--average-height:${growthAverage[i]/40*100}%"><span class="chart-bar"></span>${i<9?'<span class="chart-line"></span><span class="chart-line average"></span>':''}<span class="chart-point"></span><span class="chart-point average"></span><small>${i+1}</small></button>`).join('')}</div><div class="chart-tooltip" id="growth-tooltip" role="tooltip" aria-hidden="true"></div></div><p class="chart-caption">Number of Sessions</p></div>`;}
  function chartTip(){return `<strong>Session ${state.chart+1} · Skills mastered</strong><p><span><i class="tip-dot alex"></i>Alex</span><b>${growthValues[state.chart]}</b></p><p><span><i class="tip-dot average"></i>Platform average</span><b>${growthAverage[state.chart]}</b></p>`;}
  function showChart(index){
    const column=document.querySelector(`[data-chart="${index}"]`),tooltip=document.querySelector('.chart-tooltip'),plot=document.querySelector('.growth-chart');
    if(!column||!tooltip||!plot)return;
    const changed=state.chart!==Number(index);state.chart=Number(index);
    if(changed||!tooltip.innerHTML)tooltip.innerHTML=chartTip();
    document.querySelectorAll('[data-chart]').forEach(b=>{const active=b===column;b.toggleAttribute('data-active',active);if(active)b.setAttribute('aria-describedby','growth-tooltip');else b.removeAttribute('aria-describedby');});
    const r=plot.getBoundingClientRect(),bar=column.querySelector('.chart-bar').getBoundingClientRect(),width=tooltip.offsetWidth,height=tooltip.offsetHeight;
    const center=bar.left+bar.width/2-r.left,left=Math.max(4,Math.min(r.width-width-4,center-width/2));
    let top=bar.top-r.top-height-12;const below=top<4;if(below)top=bar.top-r.top+14;
    top=Math.max(4,Math.min(r.height-height-4,top));
    tooltip.style.left=`${left}px`;tooltip.style.top=`${top}px`;tooltip.style.setProperty('--tip-anchor',`${Math.max(12,Math.min(width-12,center-left))}px`);
    tooltip.dataset.below=String(below);tooltip.classList.add('is-visible');tooltip.setAttribute('aria-hidden','false');
  }
  function hideChart(){
    state.chart=null;const tooltip=document.querySelector('.chart-tooltip');if(tooltip){tooltip.classList.remove('is-visible');tooltip.setAttribute('aria-hidden','true');}
    document.querySelectorAll('[data-chart]').forEach(b=>{b.removeAttribute('data-active');b.removeAttribute('aria-describedby');});
  }
  function chartAtPoint(x,y){
    const columns=[...document.querySelectorAll('[data-chart]')];
    const target=columns.find(column=>[...column.querySelectorAll('.chart-bar,.chart-point')].some(mark=>{const r=mark.getBoundingClientRect();return x>=r.left-3&&x<=r.right+3&&y>=r.top-3&&y<=r.bottom+3;}));
    if(target)showChart(target.dataset.chart);else hideChart();
  }
  function bindChartHover(){
    const chart=document.querySelector('.growth-chart');
    chart.addEventListener('pointermove',event=>{if(event.pointerType!=='touch')chartAtPoint(event.clientX,event.clientY);});
    chart.addEventListener('pointerleave',hideChart);
    chart.addEventListener('focusin',event=>{const column=event.target.closest('[data-chart]');if(column)showChart(column.dataset.chart);});
    chart.addEventListener('focusout',hideChart);
  }
  function drawChart(){
    const bars=[...document.querySelectorAll('.chart-column')];
    bars.forEach((bar,i)=>{if(i===bars.length-1)return;const dx=bars[i+1].getBoundingClientRect().x-bar.getBoundingClientRect().x,height=bar.clientHeight;
      for(const [key,values] of [['',growthValues],['average',growthAverage]]){
        const dy=-(values[i+1]-values[i])/40*height,line=bar.querySelector(key?'.chart-line.average':'.chart-line:not(.average)');line.style.width=`${Math.hypot(dx,dy)}px`;line.style.transform=`rotate(${Math.atan2(dy,dx)}rad)`;
      }
    });
  }
  function support(){
    const cards=[['celebrate','Celebrate Every Win, Big or Small','Ask your child what they’re proud of from today’s session. A small “great job” goes a long way!','Read'],['practice','Practice Together: Core Algebra II Skills','Try 2–3 practice questions from today’s topics. Let your child explain how they solved them.','Download'],['reinforce','Reinforce Today’s Learning','Use this worksheet to revisit skills your child is still working on. Just 10 minutes helps!','Download'],['talk','Build Trust Through Everyday Talk','Learn to connect with your child, encourage reflection, and build trust through daily conversations.','Read']];
    return `<div class="support-grid">${cards.map(([key,title,body,action])=>`<article class="support-card"><span class="support-icon">${image(`support-${key}.png`)}</span><h3>${title}</h3><p>${body}</p><button class="small-action" data-support="${key}" aria-label="${action} ${title}">${action}</button></article>`).join('')}</div>`;
  }
  function skillsPage(){return `<div class="skills-page"><div class="page-heading"><div class="heading-with-note"><h1>Skill Breakdown</h1><p>Based on Common Core Standards</p></div><button class="date-button" data-action="choose-session" aria-label="Choose session date">06/18/2025</button></div><section class="mastery-summary" aria-label="Subject mastery summary"><div class="coverage"><strong>25%</strong><p>of all skills covered <span>(66/264)</span></p></div>${[['mastered','21','status-mastered.png'],['familiar','36','status-familiar.png'],['support','9','status-support.png']].map(([band,count,art])=>`<button class="mastery-tile" data-band="${band}" data-mastery="${band}" aria-pressed="${state.band===band}" aria-label="Show ${names[band]} skills">${image(art)}<div><strong>${count}</strong><small>skills practiced</small></div><b>${names[band]}</b></button>`).join('')}</section><section class="skills-table-card" aria-label="Skills and supporting evidence"><div class="table-tools"><div class="table-filters"><select class="select-field" aria-label="Mastery level" id="mastery-filter">${Object.entries(names).map(([k,v])=>`<option value="${k}" ${state.band===k?'selected':''}>${v}</option>`).join('')}</select><select class="select-field" aria-label="Skill domain" id="domain-filter"><option value="all">All domains</option>${D.domains.map(d=>`<option value="${d}" ${state.domain===d?'selected':''}>${d}</option>`).join('')}</select></div><label class="search-field"><span aria-hidden="true">⌕</span><input type="search" id="skill-search" aria-label="Search skills" placeholder="Search skills…" value="${escape(state.query)}" autocomplete="off"></label></div><div class="table-results">${tableResults()}</div></section><div class="report-footer"><p>Mastery combines accuracy with repeated practice.</p><button class="text-link" data-action="mastery-help">How are levels calculated?</button></div></div>`;}
  function filteredSkills(){
    let list=D.skills.filter(s=>(state.band==='all'||s.band===state.band)&&(state.domain==='all'||s.domain===state.domain)&&(!state.query||`${s.name} ${s.domain}`.toLowerCase().includes(state.query.toLowerCase().trim())));
    if(state.sort!=='default')list=list.slice().sort((a,b)=>(state.sort==='name'?a.name.localeCompare(b.name):a[state.sort]-b[state.sort])*state.direction);
    return list;
  }
  function tableResults(){
    const list=filteredSkills(),size=8,pages=Math.max(1,Math.ceil(list.length/size));state.page=Math.min(state.page,pages);
    if(!list.length)return `<div class="table-empty" role="status"><h2>No skills match these filters</h2><p>Try another keyword or reset the filters.</p><button class="text-link" data-action="clear-filters">Clear filters</button></div>`;
    return `<div class="table-scroller"><table class="skills-table"><thead><tr>${[['name','Skill Name'],['accuracy','Correctness Rate'],['count','Practice Count']].map(([key,title])=>`<th scope="col" ${state.sort===key?`aria-sort="${state.direction===1?'ascending':'descending'}"`:''}><button data-sort="${key}">${title}<span class="sort-mark" aria-hidden="true">${state.sort===key?(state.direction===1?'↑':'↓'):'⇅'}</span></button></th>`).join('')}</tr></thead><tbody>${list.slice((state.page-1)*size,state.page*size).map(s=>`<tr class="skill-row" tabindex="0" data-evidence="${s.id}" data-band="${s.band}" aria-label="${escape(s.name)}, ${names[s.band]}, ${s.accuracy}% correct, ${s.count} practices. Open evidence."><td><span class="skill-name"><span class="skill-dot" aria-hidden="true"></span>${s.name}</span></td><td><span class="accuracy-cell"><span class="accuracy-track" style="--accuracy:${s.accuracy}%"><span></span></span><span>${s.accuracy}%</span><span class="trend ${s.trend<0?'down':''}" aria-label="${s.trend<0?'Declining':'Improving'}">${s.trend<0?'↘':'↗'}</span></span></td><td>${s.count}</td></tr>`).join('')}</tbody></table></div><div class="table-footer"><p role="status" aria-live="polite">Showing ${(state.page-1)*size+1}–${Math.min(state.page*size,list.length)} of ${list.length} skills</p><div class="pagination"><button data-page="-1" ${state.page===1?'disabled':''} aria-label="Previous skills page">‹</button><span>${state.page} / ${pages}</span><button data-page="1" ${state.page===pages?'disabled':''} aria-label="Next skills page">›</button></div></div>`;
  }
  function updateTable(){const results=document.querySelector('.table-results');if(results)results.innerHTML=tableResults();document.querySelectorAll('[data-mastery]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mastery===state.band));const select=document.querySelector('#mastery-filter');if(select)select.value=state.band;}
  const metricDescriptions={accuracy:'Correct answers out of all practice attempts identified in the session transcript. A learning signal, not a test grade.',time:'Minutes spent actively engaged in learning, out of the total session time. Opening and closing conversation are excluded.',skills:'The number of distinct skills practiced in this session. Explore the skill highlights below to see what Alex worked on.'};
  function showMetric(card){
    if(!card||card===metricTrigger)return;
    hideMetric();metricTrigger=card;card.classList.add('is-revealed');
    card.querySelector('.metric-summary').setAttribute('aria-hidden','true');card.querySelector('.metric-details').setAttribute('aria-hidden','false');
  }
  function hideMetric(){
    document.querySelectorAll('.metric.is-revealed').forEach(card=>{card.classList.remove('is-revealed');card.removeAttribute('data-touch-open');card.querySelector('.metric-summary').removeAttribute('aria-hidden');card.querySelector('.metric-details').setAttribute('aria-hidden','true');});
    metricTrigger=null;
  }
  function metricAtPoint(x,y){
    const card=[...document.querySelectorAll('.metric')].find(card=>{const r=card.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;});
    if(card)showMetric(card);else hideMetric();
  }
  function bindMetricHover(){document.querySelectorAll('.metric').forEach(card=>{
    card.addEventListener('pointerenter',event=>{if(event.pointerType!=='touch')showMetric(card);});
    card.addEventListener('pointerleave',event=>{if(event.pointerType!=='touch'&&metricTrigger===card)hideMetric();});
    card.addEventListener('focus',()=>showMetric(card));card.addEventListener('blur',()=>{if(metricTrigger===card)hideMetric();});
  });}
  function dialogHeader(title){return `<div class="dialog-header"><h2 id="dialog-title">${title}</h2><button class="close-dialog" data-action="close-dialog" aria-label="Close dialog">×</button></div>`;}
  function openDialog(html){
    clearTimeout(dialogTimer);hideMetric();closeNotifications();dialogTrigger=document.activeElement;
    dialog.querySelector('.dialog-body').innerHTML=html;
    if(!dialog.open)dialog.showModal();
    requestAnimationFrame(()=>dialog.classList.add('is-visible'));
  }
  function closeDialog(instant=false){
    clearTimeout(dialogTimer);dialog.classList.remove('is-visible');
    const close=()=>{dialog.close();if(dialogTrigger?.isConnected)dialogTrigger.focus({preventScroll:true});};
    if(instant||reduced.matches)close();else dialogTimer=setTimeout(close,150);
  }
  function showSkill(id){
    const skill=D.skills.find(s=>s.id===id);if(!skill)return;
    const explanation=skill.band==='mastered'?'At least 3 practice attempts and 90% or higher accuracy.':skill.band==='familiar'?'Accuracy between 70% and 89%. More practice will help this skill become consistent.':'Accuracy below 70%. A focused review and a few guided questions can help.';
    openDialog(`${dialogHeader(skill.name)}<span class="skill-status" data-band="${skill.band}">${names[skill.band]}</span><div class="evidence-grid"><div class="evidence-stat"><strong>${skill.accuracy}%</strong><small>Correctness rate</small></div><div class="evidence-stat"><strong>${skill.count}</strong><small>Practice attempts</small></div></div><p class="dialog-intro">${explanation}</p><div class="dialog-section"><h3>What this is based on</h3><p>The practice attempts and tutor feedback identified in Alex’s Algebra II sessions. Review the session for the context behind the label.</p></div><div class="dialog-actions"><button class="secondary-action" data-action="close-dialog">Close</button><button class="primary-action" data-action="mastery-help">How levels work</button></div>`);
  }
  function showSupport(type){
    if(type==='practice'||type==='reinforce'){
      const e=selectedExample();
      openDialog(`${dialogHeader(type==='practice'?'Practice Together':'Reinforce Today’s Learning')}<p class="dialog-intro">A short practice sheet for ${e.title.toLowerCase()}. Ask Alex to explain each step rather than only give the answer.</p><div class="dialog-section"><h3>Try these three questions</h3><ol>${e.questions.map(q=>`<li>${q}</li>`).join('')}</ol></div><div class="dialog-section"><h3>A useful hint</h3><p>${e.tip}</p></div><div class="dialog-actions"><button class="secondary-action" data-action="close-dialog">Close</button><button class="primary-action" data-action="download-sheet">Download worksheet</button></div>`);
    } else {
      const celebrate=type==='celebrate';
      openDialog(`${dialogHeader(celebrate?'Celebrate Every Win, Big or Small':'Build Trust Through Everyday Talk')}<p class="dialog-intro">${celebrate?'Recognize the effort behind today’s progress. A specific observation is more useful than a general compliment.':'Keep the conversation short, curious and free from pressure. Let Alex explain the learning in his own words.'}</p><div class="dialog-section"><h3>Three ways to start</h3><ol>${(celebrate?['“Which part felt easier today than last time?”','“I noticed you kept trying when the problem was difficult.”','“What is one small thing you are proud of?”']:['“Can you show me one thing you learned today?”','“Where did you get stuck, and what helped?”','“What would you like a little more practice with?”']).map(t=>`<li>${t}</li>`).join('')}</ol></div><div class="dialog-actions"><button class="primary-action" data-action="close-dialog">Got it</button></div>`);
    }
  }
  function downloadSheet(){
    const e=selectedExample();const content=`VARSITY TUTORS · ALGEBRA II\n${e.title}\nSession: ${session().date}\n\nAsk Alex to explain each step.\n\n${e.questions.map((q,i)=>`${i+1}. ${q}`).join('\n\n')}\n\nHint: ${e.tip}\n\nANSWER KEY\n${e.answers.map((a,i)=>`${i+1}. ${a}`).join('\n')}\n`;
    const url=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download=`algebra-practice-${session().date}.txt`;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Practice worksheet downloaded');
  }
  function chooseSession(){openDialog(`${dialogHeader('Choose a session')}<p class="dialog-intro">View the report for a completed tutoring session.</p>${D.sessions.map(s=>`<button class="session-option" data-choose-session="${s.id}" aria-pressed="${s.id===state.session}"><span><strong>${s.title}</strong><small>${s.time}</small></span><span class="option-check" aria-hidden="true">${s.id===state.session?'✓':'→'}</span></button>`).join('')}`);}
  function upcoming(){openDialog(`${dialogHeader('Your next tutoring session')}<p class="dialog-intro">Session 05 · Quadratic Functions</p><div class="dialog-section"><h3>Wednesday, June 25 · 6:00–7:00 pm</h3><p>Algebra II with David Atlantic</p></div><div class="dialog-section"><h3>Before the session</h3><p>Have a notebook ready. Bring one question from the last session that Alex would like to revisit.</p></div><div class="dialog-actions"><button class="primary-action" data-action="close-dialog">Got it</button></div>`);}
  function masteryHelp(){openDialog(`${dialogHeader('How mastery levels work')}<p class="dialog-intro">A level combines correctness with repeated practice, so one good answer is not mistaken for consistent understanding.</p><div class="dialog-section"><h3>Mastered</h3><p>Practiced at least 3 times with 90% or higher accuracy.</p></div><div class="dialog-section"><h3>Familiar</h3><p>Accuracy from 70% to 89%, or a promising result that needs more repeated practice.</p></div><div class="dialog-section"><h3>Need Support</h3><p>Accuracy below 70%. Start with a worked example and a short guided practice.</p></div><div class="dialog-actions"><button class="primary-action" data-action="close-dialog">Got it</button></div>`);}
  function toast(message){clearTimeout(toastTimer);const el=document.querySelector('.toast');el.textContent=message;el.classList.add('is-visible');toastTimer=setTimeout(()=>el.classList.remove('is-visible'),2300);}
  function settings(){
    let prefs={reminders:true,summary:true};try{prefs={...prefs,...JSON.parse(localStorage.getItem('varsity-preferences')||'{}')};}catch{}
    openDialog(`${dialogHeader('Dashboard settings')}<p class="dialog-intro">Choose which updates appear in your dashboard.</p>${[['reminders','Session reminders','See your next session in the notification list.'],['summary','New session reports','See an update when a report is ready.']].map(([key,title,copy])=>`<div class="settings-row"><div><strong>${title}</strong><p>${copy}</p></div><button class="switch" role="switch" aria-label="${title}" aria-checked="${!!prefs[key]}" data-preference="${key}"></button></div>`).join('')}<div class="dialog-actions"><button class="primary-action" data-action="close-dialog">Done</button></div>`);
  }
  function notifications(){
    const el=document.querySelector('#notifications'),show=el.hidden;closeNotifications();if(!show)return;let prefs={reminders:true,summary:true};try{prefs={...prefs,...JSON.parse(localStorage.getItem('varsity-preferences')||'{}')};}catch{}
    el.innerHTML=`<h2>Notifications</h2>${prefs.summary?'<button class="notification-item" data-action="latest-session"><strong>Alex’s session report is ready</strong><p>See the progress from Jun 18 and ways to help at home.</p></button>':''}${prefs.reminders?'<button class="notification-item" data-action="upcoming"><strong>Next session: Jun 25 at 6:00 pm</strong><p>Quadratic Functions with David Atlantic.</p></button>':''}${!prefs.reminders&&!prefs.summary?'<p class="dialog-intro">You’re all caught up. Updates are turned off in dashboard settings.</p>':''}`;el.hidden=false;document.querySelector('[data-action=notifications]').setAttribute('aria-expanded','true');
  }
  function pressFeedback(x,y){if(reduced.matches)return;const dot=document.createElement('span');dot.className='tap-feedback';dot.style.left=`${x}px`;dot.style.top=`${y}px`;document.body.append(dot);dot.addEventListener('animationend',()=>dot.remove(),{once:true});setTimeout(()=>dot.remove(),650);}
  document.addEventListener('pointerdown',event=>{document.body.classList.remove('is-keyboard');if(event.target.closest('button,a,[data-evidence],select'))pressFeedback(event.clientX,event.clientY);});
  document.addEventListener('keydown',event=>{
    document.body.classList.add('is-keyboard');
    if(event.key==='Escape'){hideMetric();hideChart();closeNotifications();}
    const radio=event.target.closest('[data-session-skill]');if(radio&&['ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(event.key)){event.preventDefault();const dir=['ArrowDown','ArrowRight'].includes(event.key)?1:-1;const len=sessionGroups()[state.tab].length;chooseSessionSkill((state.selected+dir+len)%len,{keyboard:true});}
    const tab=event.target.closest('[data-skill-tab]');if(tab&&['ArrowLeft','ArrowRight'].includes(event.key)){event.preventDefault();switchSessionTab(state.tab==='improve'?'mastered':'improve',true);}
    const row=event.target.closest('[data-evidence]');if(row&&['Enter',' '].includes(event.key)){event.preventDefault();showSkill(row.dataset.evidence);}
  });
  document.addEventListener('click',event=>{
    if(!event.target.closest('[data-metric]'))hideMetric();
    if(!event.target.closest('.growth-chart'))hideChart();
    const route=event.target.closest('[data-route]');if(route){event.preventDefault();navigate(route.dataset.route,{instant:event.detail===0});return;}
    const month=event.target.closest('[data-month]');if(month){state.month=month.dataset.month;document.querySelectorAll('[data-month]').forEach(b=>b.setAttribute('aria-pressed',b===month));document.querySelector('.history-results').innerHTML=historyCards();return;}
    const week=event.target.closest('[data-week]');if(week){state.week+=Number(week.dataset.week);document.querySelector('.calendar').innerHTML=calendar();return;}
    const date=event.target.closest('[data-date]');if(date){const found=D.sessions.find(s=>s.date===date.dataset.date);if(found)openSession(found.id);else if(date.dataset.date==='2025-06-25')upcoming();else openDialog(`${dialogHeader('Your weekly schedule')}<p class="dialog-intro">No tutoring session is scheduled for ${escape(date.getAttribute('aria-label'))}.</p><div class="dialog-section"><h3>Next session</h3><p>Wednesday, June 25 · 6:00 pm<br>Quadratic Functions with David Atlantic</p></div><div class="dialog-actions"><button class="primary-action" data-action="close-dialog">Got it</button></div>`);return;}
    const record=event.target.closest('[data-session]');if(record){openSession(record.dataset.session);return;}
    const choose=event.target.closest('[data-choose-session]');if(choose){closeDialog(true);openSession(choose.dataset.chooseSession,event.detail===0);return;}
    const tab=event.target.closest('[data-skill-tab]');if(tab){switchSessionTab(tab.dataset.skillTab,event.detail===0);return;}
    const skill=event.target.closest('[data-session-skill]');if(skill){chooseSessionSkill(skill.dataset.sessionSkill,{keyboard:event.detail===0});return;}
    const metric=event.target.closest('[data-metric]');if(metric&&matchMedia('(hover: none), (pointer: coarse)').matches){const show=metric.dataset.touchOpen!=='true';hideMetric();if(show){showMetric(metric);metric.dataset.touchOpen='true';}return;}
    const chart=event.target.closest('[data-chart]');if(chart){showChart(chart.dataset.chart);return;}
    const support=event.target.closest('[data-support]');if(support){showSupport(support.dataset.support);return;}
    const mastery=event.target.closest('[data-mastery]');if(mastery){state.band=state.band===mastery.dataset.mastery?'all':mastery.dataset.mastery;state.page=1;updateTable();return;}
    const sort=event.target.closest('[data-sort]');if(sort){if(state.sort===sort.dataset.sort)state.direction*=-1;else{state.sort=sort.dataset.sort;state.direction=state.sort==='name'?1:-1;}state.page=1;updateTable();return;}
    const evidence=event.target.closest('[data-evidence]');if(evidence){showSkill(evidence.dataset.evidence);return;}
    const pagination=event.target.closest('[data-page]');if(pagination){state.page+=Number(pagination.dataset.page);updateTable();return;}
    const pref=event.target.closest('[data-preference]');if(pref){pref.setAttribute('aria-checked',pref.getAttribute('aria-checked')!=='true');const prefs=Object.fromEntries([...document.querySelectorAll('[data-preference]')].map(b=>[b.dataset.preference,b.getAttribute('aria-checked')==='true']));try{localStorage.setItem('varsity-preferences',JSON.stringify(prefs));}catch{}return;}
    const action=event.target.closest('[data-action]');
    if(action){
      const act=action.dataset.action;
      if(act==='close-dialog')closeDialog();
      if(act==='latest-session')openSession(4);
      if(act==='open-skills')navigate('skills',{instant:event.detail===0});
      if(act==='choose-session')chooseSession();
      if(act==='upcoming')upcoming();
      if(act==='mastery-help')masteryHelp();
      if(act==='notifications')notifications();
      if(act==='settings')settings();
      if(act==='subject')openDialog(`${dialogHeader('Switch subject')}<p class="dialog-intro">Choose a subject for Alex’s dashboard.</p><button class="session-option" data-action="select-algebra" aria-pressed="true"><span><strong>Algebra II</strong><small>Active subject · David Atlantic</small></span><span class="option-check">✓</span></button>`);
      if(act==='select-algebra')closeDialog();
      if(act==='download-sheet')downloadSheet();
      if(act==='review-skill-session'){const s=D.skills.find(s=>s.id===action.dataset.skillId);closeDialog(true);openSession(s?.session||4);}
      if(act==='clear-filters'){Object.assign(state,{band:'all',domain:'all',query:'',page:1});document.querySelector('#domain-filter').value='all';document.querySelector('#skill-search').value='';updateTable();}
      if(act==='plan')openDialog(`${dialogHeader('Your tutoring plan')}<p class="dialog-intro">Weekly, one-to-one Algebra II tutoring for Alex.</p><div class="dialog-section"><h3>Keep building on the progress</h3><p>Review the skills Alex has practiced and the areas that could use more support before deciding on the next step.</p></div><div class="dialog-section"><h3>Upcoming session</h3><p>Wednesday, June 25 · 6:00 pm<br>Quadratic Functions with David Atlantic</p></div><div class="dialog-actions"><button class="secondary-action" data-action="close-dialog">Close</button><button class="primary-action" data-action="open-skills">Review skill progress</button></div>`);
      return;
    }
    if(!event.target.closest('#notifications'))closeNotifications();
  });
  document.addEventListener('change',event=>{if(event.target.id==='mastery-filter'){state.band=event.target.value;state.page=1;updateTable();}if(event.target.id==='domain-filter'){state.domain=event.target.value;state.page=1;updateTable();}});
  document.addEventListener('input',event=>{if(event.target.id==='skill-search'){state.query=event.target.value;state.page=1;updateTable();}});
  dialog.addEventListener('cancel',e=>{e.preventDefault();closeDialog();});
  dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog();});
  window.addEventListener('popstate',()=>navigate(location.hash.slice(1),{history:false,instant:true}));
  window.addEventListener('resize',()=>{hideChart();indicator();if(state.route==='session')drawChart();});
  window.addEventListener('scroll',()=>{hideMetric();hideChart();},{passive:true});
  document.fonts.ready.then(()=>{indicator();if(state.route==='session')drawChart();});
  window.varsity={whenSettled:()=>transition?.finished.catch(()=>{})||Promise.resolve(),state,navigate,openSession,chooseSessionSkill,switchSessionTab,filteredSkills,showSkill,showSupport,closeDialog,pressFeedback,showChart,hideChart,chartAtPoint,showMetric,hideMetric,metricAtPoint,reset(){Object.assign(state,{route:'home',session:4,tab:'improve',selected:0,month:'All',week:0,band:'all',domain:'all',query:'',sort:'default',direction:1,page:1,chart:null});navigate('home',{history:false,instant:true});}};
  navigate(location.hash.slice(1)||'home',{history:false,instant:true});
})();
