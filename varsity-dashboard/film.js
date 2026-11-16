/* Deterministic capture of the real controls. Used only by the local recorder. */
(() => {
  const moves=[
    [.5,1.9,'[data-action="latest-session"]'],[2.9,3.3,'[data-metric="accuracy"]'],[3.9,4.2,'[data-metric="time"]'],
    [5.9,6.6,'[data-session-skill="1"]'],[7.5,8.2,'[data-session-skill="4"]'],
    [9.1,9.6,'[data-skill-tab="mastered"]'],[11.8,12.15,'[data-chart="7"] .chart-bar'],[12.45,12.8,'[data-chart="9"] .chart-bar'],
    [14.15,14.45,'.support-card:nth-child(3)'],[15.1,15.45,'.support-card:nth-child(2)'],[16.4,16.8,'.support-card:nth-child(4)'],[18.5,19.1,'.main-nav [data-route="skills"]'],
    [20.0,20.6,'[data-mastery="support"]'],[21.2,21.6,'#skill-search'],
    [23.5,24.1,'.skill-row'],[25.8,26.2,'dialog [data-action="close-dialog"]'],
    [26.8,27.4,'.main-nav [data-route="home"]']
  ];
  const scrolls=[[4.7,5.9,'#session-highlights'],[10.5,11.8,'#learning-growth'],[13.1,14.1,'#home-support']];
  const clicks=[[2,'[data-action="latest-session"]'],[6.7,'[data-session-skill="1"]'],[8.3,'[data-session-skill="4"]'],[9.7,'[data-skill-tab="mastered"]'],[19.2,'.main-nav [data-route="skills"]'],[20.7,'[data-mastery="support"]'],[21.7,'#skill-search'],[24.2,'.skill-row'],[26.3,'dialog [data-action="close-dialog"]'],[27.5,'.main-nav [data-route="home"]']];
  const clamp=x=>Math.max(0,Math.min(1,x));
  const ease=x=>1-Math.pow(1-clamp(x),3);
  let time=0,eventIndex=0,x=1100,y=145,lastMove=-1,lastScroll=-1,moveFrom,scrollFrom,scrollTo,clickAt=-10,clickPoint,overlay,pageAt=-10,navFrom,navTo,dialogAt=-10,swapAt=-10,typed=-1,ring,tabAt=-10,swapKind='example',cardHover=[],metricHover=[];
  function center(selector){const node=document.querySelector(selector);if(!node)throw Error('Demo target missing: '+selector);const r=node.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2};}
  function start(){
    window.varsity.reset();document.body.classList.add('is-keyboard','is-filming');
    let style=document.querySelector('#film-styles');if(!style){style=document.createElement('style');style.id='film-styles';style.textContent='.is-filming *, .is-filming *::before,.is-filming *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important;caret-color:transparent!important}.is-filming *:focus-visible{outline:none!important}.is-filming{pointer-events:none}';document.head.append(style);}
    time=0;eventIndex=0;lastMove=-1;lastScroll=-1;x=1100;y=145;clickAt=-10;pageAt=-10;dialogAt=-10;swapAt=-10;tabAt=-10;swapKind='example';cardHover=[];metricHover=[];typed=-1;overlay?.remove();
    const cursor=document.querySelector('.demo-cursor');cursor.hidden=false;cursor.style.opacity=0;
    ring=document.querySelector('#film-ring');if(!ring){ring=document.createElement('span');ring.className='tap-feedback';ring.id='film-ring';document.body.append(ring);}ring.style.opacity=0;
    document.querySelectorAll('.tap-feedback:not(#film-ring)').forEach(n=>n.remove());
    return {duration:30,framesPerSecond:30};
  }
  function routeSnapshot(){
    const old=document.querySelector('#main').cloneNode(true);old.removeAttribute('id');old.style.cssText=`position:absolute;top:${-scrollY}px;left:0;width:${innerWidth}px;opacity:1;transform:none;`;
    overlay=document.createElement('div');overlay.setAttribute('aria-hidden','true');overlay.inert=true;overlay.style.cssText='position:fixed;inset:80px 0 0;overflow:hidden;pointer-events:none;z-index:15;background:#f5f5fd;';overlay.append(old);document.body.append(overlay);
  }
  function act(selector,t){
    const node=document.querySelector(selector);if(!node)throw Error('Demo control missing: '+selector);
    const point=center(selector),before=window.varsity.state.route,wasOpen=document.querySelector('dialog').open;
    const route=node.dataset.route||(node.dataset.action==='latest-session'?'session':null);
    const indicator=document.querySelector('.nav-indicator');
    if(route&&route!==before){routeSnapshot();navFrom={width:parseFloat(indicator.style.width),left:parseFloat(indicator.style.transform.replace(/[^\d.-]/g,''))||0};}
    if(node.dataset.action==='close-dialog')window.varsity.closeDialog(true);else{if(node.matches('input'))node.focus();node.click();}
    if(window.varsity.state.route!==before){pageAt=t;navTo={width:parseFloat(indicator.style.width),left:parseFloat(indicator.style.transform.replace(/[^\d.-]/g,''))||0};}
    if(!wasOpen&&document.querySelector('dialog').open)dialogAt=t;
    if(node.hasAttribute('data-session-skill')||node.hasAttribute('data-skill-tab')||node.hasAttribute('data-mastery')){swapAt=t;swapKind=node.hasAttribute('data-skill-tab')?'tab':'example';}
    if(node.hasAttribute('data-skill-tab'))tabAt=t;
    clickAt=t;clickPoint=point;
  }
  function seek(t){
    if(t<time)start();time=t;
    while(eventIndex<clicks.length&&clicks[eventIndex][0]<=t){act(clicks[eventIndex][1],clicks[eventIndex][0]);eventIndex++;}
    if(t>=21.9&&t<23.5){const count=Math.min(7,Math.floor((t-21.9)/.1)+1);if(count!==typed){typed=count;const input=document.querySelector('#skill-search');input.value='inverse'.slice(0,count);input.dispatchEvent(new Event('input',{bubbles:true}));}}
    const scrollIndex=scrolls.findIndex(s=>t>=s[0]&&t<=s[1]);
    if(scrollIndex>=0){const [a,b,selector]=scrolls[scrollIndex];if(lastScroll!==scrollIndex){lastScroll=scrollIndex;scrollFrom=scrollY;const r=document.querySelector(selector).getBoundingClientRect();scrollTo=Math.min(document.documentElement.scrollHeight-innerHeight,Math.max(0,r.top+scrollY-130));}window.scrollTo(0,scrollFrom+(scrollTo-scrollFrom)*ease((t-a)/(b-a)));}
    const moveIndex=moves.findIndex(m=>t>=m[0]&&t<=m[1]);
    if(moveIndex>=0){const [a,b,selector]=moves[moveIndex];if(lastMove!==moveIndex){lastMove=moveIndex;moveFrom={x,y};}const to=center(selector),p=ease((t-a)/(b-a));x=moveFrom.x+(to.x-moveFrom.x)*p;y=moveFrom.y+(to.y-moveFrom.y)*p;}
    if(window.varsity.state.route==='session'){
      window.varsity.metricAtPoint(x,y);
      document.querySelectorAll('.metric').forEach((card,i)=>{
        const to=card.classList.contains('is-revealed')?1:0;
        let h=metricHover[i]||(metricHover[i]={from:0,to:0,at:-10}),level=h.from+(h.to-h.from)*ease((t-h.at)/.16);
        if(h.to!==to)h=metricHover[i]={from:level,to,at:t};
        const summary=card.querySelector('.metric-summary'),details=card.querySelector('.metric-details');
        card.querySelector('.metric-art').style.opacity=1-level;summary.style.opacity=1-level;summary.style.transform=`translateY(${-3*level}px)`;
        details.style.opacity=level;details.style.transform=`translateY(${4*(1-level)}px)`;card.style.setProperty('--metric-reveal',String(level));
      });
      window.varsity.chartAtPoint(x,y);
      const tabs=document.querySelector('.skill-tabs'),p=ease((t-tabAt)/.18),mastered=window.varsity.state.tab==='mastered';
      tabs.querySelector('.improve-page').style.opacity=mastered?1-p:1;tabs.querySelector('.mastered-page').style.opacity=mastered?p:0;
      document.querySelectorAll('.support-card').forEach((card,i)=>{
        const r=card.getBoundingClientRect(),to=!document.querySelector('dialog').open&&x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom?1:0;
        let h=cardHover[i]||(cardHover[i]={from:0,to:0,at:-10});
        let level=h.from+(h.to-h.from)*ease((t-h.at)/.18);
        if(h.to!==to){h=cardHover[i]={from:level,to,at:t};}
        const mix=(a,b)=>'rgb('+a.map((v,j)=>Math.round(v+(b[j]-v)*level)).join(',')+')';
        card.style.backgroundColor=mix([255,255,255],[112,109,240]);card.style.color=mix([21,7,60],[255,255,255]);card.querySelector('p').style.color=mix([136,136,136],[241,239,255]);
      });
    }
    const cursor=document.querySelector('.demo-cursor');cursor.style.left=x+'px';cursor.style.top=y+'px';cursor.style.opacity=String(clamp(t/.5)*clamp((29.6-t)/.7));
    const since=t-clickAt;ring.style.opacity=since>=0&&since<.55?String(.75*(1-since/.55)):0;if(clickPoint){ring.style.left=clickPoint.x+'px';ring.style.top=clickPoint.y+'px';ring.style.transform=`scale(${.65+ease(since/.55)*.65})`;}
    const pageProgress=ease((t-pageAt)/.26),main=document.querySelector('#main');main.style.opacity=pageProgress;main.style.transform=`translateX(${(1-pageProgress)*7}px)`;
    if(overlay){overlay.style.opacity=1-pageProgress;overlay.style.transform=`translateX(${-pageProgress*5}px)`;if(pageProgress===1){overlay.remove();overlay=null;}}
    if(navFrom&&navTo){const p=ease((t-pageAt)/.26),indicator=document.querySelector('.nav-indicator');indicator.style.width=(navFrom.width+(navTo.width-navFrom.width)*p)+'px';indicator.style.transform=`translateX(${navFrom.left+(navTo.left-navFrom.left)*p}px)`;}
    const d=document.querySelector('dialog');if(d.open){const p=ease((t-dialogAt)/.24);d.classList.add('is-visible');d.style.opacity=p;d.style.transform=`translateY(${(1-p)*20}px) scale(${.985+p*.015})`;}
    const swap=document.querySelector(window.varsity.state.route==='session'?(swapKind==='tab'?'.skill-content':'.worked-example'):'.table-results');if(swap){const p=ease((t-swapAt)/.18);swap.style.opacity=.3+.7*p;swap.style.transform=`translateY(${(1-p)*4}px)`;}
    const toast=document.querySelector('.toast');toast.classList.remove('is-visible');
    return {time:t,page:window.varsity.state.route,scroll:scrollY,dialog:d.open};
  }
  window.varsityFilm={start,seek,duration:30};
})();
