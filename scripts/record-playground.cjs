const {chromium}=require('/Users/lingkanwang/.claude/skills/gstack/node_modules/playwright');
const {startSmoothRecorder}=require('../../ecovacs-frontend/scripts/smooth-recorder.cjs');
const fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),captures=path.join(root,'../playground-recordings'),media=path.join(root,'assets/playground');
const origin='http://127.0.0.1:4317',hold=ms=>new Promise(r=>setTimeout(r,ms));
const flows={transfer:'photo-transfer',signature:'masii-sign',journey:'journey-globe',toast:'toast_component'};
const requested=process.argv.find(a=>a.startsWith('--flows='))?.slice(8).split(',')||Object.keys(flows);
async function record(browser,key){
 const dir=path.join(captures,key);await fs.mkdir(dir,{recursive:true});await fs.mkdir(media,{recursive:true});
 const context=await browser.newContext({viewport:{width:1280,height:960},deviceScaleFactor:1}),page=await context.newPage(),errors=[],shots=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(`${origin}/${flows[key]}/`,{waitUntil:'domcontentloaded'});
 await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));});
 if(key==='transfer'){await page.mouse.move(5,5);await hold(2600);}
 if(key==='signature'){await page.addStyleTag({content:'body{overflow:hidden}.stage{transform:scale(1.6);transform-origin:center}'});await hold(600);}
 if(key==='journey'){
  await page.addStyleTag({content:'#ui{top:88px}'});
  await page.waitForFunction(()=>typeof field!=='undefined'&&!!field,{},{timeout:45000});
  await page.getByRole('button',{name:'Map',exact:true}).click();await hold(1800);await page.mouse.move(640,480);
 }
 if(key==='toast'){
  await page.addStyleTag({content:'.panel{display:none}:root{--sonner-width:640px}.toast{padding:24px;font-size:18px;gap:16px;border-radius:18px}.toast__title{font-size:18px}.toast__description{font-size:15px}.toast .i3d{width:25px;height:25px}.toast__btn{font-size:15px}'});
  await page.evaluate(()=>{toast.configure({position:'bottom-center',offset:310,duration:Infinity});});
 }
 await page.evaluate(()=>{window.__frameAudit=[];window.__auditTimer=setInterval(()=>{
  const selector=document.querySelector('.stage')?'.stage':document.querySelector('.endpoint')?'.endpoint,.item':document.querySelector('.toaster')?'.toast:not([data-removed=true])':'#ui,#card.show';
  for(const node of document.querySelectorAll(selector)){const s=getComputedStyle(node),r=node.getBoundingClientRect();if(s.visibility==='hidden'||Number(s.opacity)<.05||!r.width||!r.height)continue;
   window.__frameAudit.push({left:r.left,top:r.top,right:r.right,bottom:r.bottom});}
 },100);});
 const recorder=await startSmoothRecorder(page,dir),began=Date.now();
 async function shot(label){shots.push({label,time:(Date.now()-began)/1000});await page.screenshot({path:path.join(dir,label+'.png')});}
 if(key==='transfer'){
  await shot('01-transfer');await hold(2000);await shot('02-flight');await hold(6000);
 }else if(key==='signature'){
  await hold(650);await page.getByRole('button',{name:'Add signature',exact:true}).click();await hold(650);await shot('01-pad');
  const box=await page.locator('.pad canvas').boundingBox();
  const strokes=await page.evaluate(()=>{
   const paths=['M14 83 C25 23 38 5 44 31 C45 59 24 103 15 77 C18 63 47 59 65 55','M52 78 C66 51 65 18 58 28 C49 47 51 90 75 65 C85 51 87 53 91 68 C97 86 111 82 120 60 C128 37 99 43 105 63 C110 84 136 71 147 55 C155 43 149 75 164 76 C179 77 186 51 201 53','M128 92 C152 84 195 85 219 75'];
   return paths.map(d=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);const length=p.getTotalLength(),samples=Math.ceil(length/4);return Array.from({length:samples},(_,i)=>{const v=p.getPointAtLength(length*i/(samples-1));return{x:v.x,y:v.y};});});
  });
  for(const points of strokes){const x=v=>box.x+40+v.x/230*(box.width-80),y=v=>box.y+10+v.y/105*(box.height-20);await page.mouse.move(x(points[0]),y(points[0]));await page.mouse.down();for(const p of points){await page.mouse.move(x(p),y(p));await hold(12);}await page.mouse.up();}
  await shot('02-signature');await hold(650);await page.getByRole('button',{name:'Confirm',exact:true}).click();await hold(900);await shot('03-verifying');await page.waitForSelector('#badge[data-state=completed]');await hold(1000);await shot('04-complete');await page.getByRole('button',{name:'Sign another',exact:true}).click();await hold(1100);
 }else if(key==='journey'){
  await shot('01-map');await hold(900);
  const pin=await page.evaluate(()=>projectToScreen(pins.find(p=>p.loc.id==='pittsburgh').mesh.position));
  await page.mouse.move(pin.x,pin.y);await hold(900);await shot('02-location');await page.mouse.move(640,880);await hold(400);
  await page.getByRole('button',{name:'Globe',exact:true}).click();await hold(2500);await shot('03-globe');await page.mouse.move(640,880);await hold(3000);
  await page.getByRole('button',{name:'Map',exact:true}).click();await page.mouse.move(640,480);await hold(1900);await shot('04-map-restored');await hold(700);
 }else if(key==='toast'){
  await hold(450);
  await page.evaluate(()=>toast('Draft saved',{icon:toast.icons.note}));await hold(750);
  await page.evaluate(()=>toast.success('Photos uploaded',{description:'Your collection is ready to share.'}));await hold(750);
  await page.evaluate(()=>toast.info('Three new messages',{description:'You are all caught up.'}));await hold(1000);await shot('01-stack');
  await page.locator('.toast[data-front=true]').hover();await hold(850);await shot('02-expanded');
  const b=await page.locator('.toast[data-front=true]').boundingBox();await page.mouse.move(b.x+b.width*.5,b.y+b.height*.5);await page.mouse.down();for(let i=1;i<=30;i++){await page.mouse.move(b.x+b.width*.5+120*i/30,b.y+b.height*.5);await hold(14);}await page.mouse.up();await hold(850);await shot('03-dismissed');
  await page.mouse.move(100,100);await hold(650);await page.evaluate(()=>toast.dismiss());await hold(700);
  await page.evaluate(()=>toast.promise(new Promise(resolve=>setTimeout(resolve,1200)),{loading:'Saving changes…',success:'Changes saved'}));await hold(1700);await shot('04-saved');await hold(650);await page.evaluate(()=>toast.dismiss());await hold(1000);
 }
 const duration=(Date.now()-began)/1000,compositor=await recorder.stop(duration);
 const audit=await page.evaluate(()=>{clearInterval(window.__auditTimer);return window.__frameAudit;});
 assert.deepEqual(errors,[]);
 const clipping=audit.filter(r=>r.left<0||r.top<0||r.right>1280.5||r.bottom>960.5);
 assert.deepEqual(clipping,[],`${key}: content clips the recording frame`);
 const video=path.join(media,key+'-loop.mp4'),poster=path.join(media,key+'-poster.jpg');
 const loopDuration=key==='transfer'?8:duration;
 execFileSync('ffmpeg',['-v','error','-y','-f','concat','-safe','0','-i',compositor.source,'-t',String(loopDuration),'-an','-vf','scale=in_range=pc:out_range=tv,fps=60,format=yuv420p','-c:v','libx264','-crf','19','-preset','fast','-colorspace','bt470bg','-color_range','tv','-movflags','+faststart',video]);
 const posterTime=key==='toast'?3:key==='signature'?shots.find(s=>s.label==='02-signature').time:2;
 execFileSync('ffmpeg',['-v','error','-y','-ss',String(posterTime),'-i',video,'-frames:v','1','-q:v','2',poster]);
 await fs.writeFile(path.join(dir,'recording.json'),JSON.stringify({key,duration,video,poster,shots,compositor,errors,boundsChecked:audit.length,clipping},null,2));
 await context.close();console.log(JSON.stringify({key,duration,boundsChecked:audit.length,errors,clipping}));
}
(async()=>{const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--disable-background-networking','--enable-webgl','--enable-unsafe-swiftshader','--no-first-run']});try{for(const flow of requested)await record(browser,flow);}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
