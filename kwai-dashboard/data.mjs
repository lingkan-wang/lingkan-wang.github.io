// Illustrative workspace data. Product scope comes from the archived 2024 case study.
export const creators = [
 {id:'lucas',name:'Lucas Silva',team:'Gaming',diamonds:16420000,hours:138,days:2,income:1240,change:-38.4,color:'#ece6dc'},
 {id:'marina',name:'Marina Costa',team:'Music',diamonds:13880000,hours:156,days:3,income:1060,change:-26.8,color:'#eadfdf'},
 {id:'sofia',name:'Sofia Lima',team:'Lifestyle',diamonds:11760000,hours:172,days:6,income:940,change:32.6,color:'#e2e9e2'},
 {id:'theo',name:'Theo Santos',team:'Gaming',diamonds:10420000,hours:142,days:4,income:820,change:21.4,color:'#e0e6ed'},
 {id:'ana',name:'Ana Ribeiro',team:'Music',diamonds:9600000,hours:162,days:6,income:740,change:18.2,color:'#ece2d9'},
 {id:'pedro',name:'Pedro Alves',team:'Lifestyle',diamonds:8200000,hours:116,days:3,income:650,change:-19.5,color:'#e4e0eb'},
 {id:'juliana',name:'Juliana Melo',team:'Music',diamonds:7600000,hours:148,days:5,income:610,change:12.8,color:'#e3e8df'},
 {id:'rafael',name:'Rafael Lopes',team:'Gaming',diamonds:6900000,hours:124,days:5,income:490,change:8.6,color:'#e5e8ed'},
 {id:'beatriz',name:'Beatriz Rocha',team:'Lifestyle',diamonds:5400000,hours:108,days:2,income:390,change:-31.2,color:'#e9dfdf'},
 {id:'diego',name:'Diego Moraes',team:'Gaming',diamonds:4200000,hours:112,days:4,income:280,change:6.3,color:'#e9e5d9'},
 {id:'clara',name:'Clara Dias',team:'Lifestyle',diamonds:2800000,hours:96,days:5,income:160,change:15.7,color:'#e0e8e6'},
 {id:'mateus',name:'Mateus Reis',team:'Music',diamonds:0,hours:0,days:0,income:0,change:-100,previous:1400000,color:'#e7e7e7'},
];
export const sum = values => values.reduce((a,b)=>a+b,0);
export const initials = name => name.split(' ').map(n=>n[0]).join('').slice(0,2);
export const compact = value => Math.abs(value)>=1e6?(value/1e6).toFixed(2)+'M':Math.abs(value)>=1e3?(value/1e3).toFixed(1)+'K':new Intl.NumberFormat('en-US',{maximumFractionDigits:1}).format(value);
export const risk = c => c.change<=-25&&c.days<=3?'high':c.change<=-15?'watch':'healthy';
export const riskLabel = c => ({high:'At risk',watch:'Watch',healthy:'Healthy'}[risk(c)]);
export function daily(total,days,seed=0){
 const weights=Array.from({length:days},(_,i)=>1+Math.sin(i*.82)*.2+Math.cos(i*.42)*.12+Math.sin(i*.71+seed)*.07);
 const denominator=sum(weights),result=weights.map(w=>Math.round(total*w/denominator));result[result.length-1]+=total-sum(result);return result;
}
export function rowsFor(days,team='All teams'){
 return creators.filter(c=>team==='All teams'||c.team===team).map((c,index)=>{
  const revenue=Math.round(c.diamonds*days/30),prior=Math.round((c.previous||c.diamonds/(1+c.change/100)||0)*days/30);
  const hours=Math.round(c.hours*days/30*10)/10,previousHours=Math.round((c.hours/(1+c.change/300)||64)*days/30*10)/10;
  return {...c,revenue,prior,hours,previousHours,broadcastDays:Math.min(days,Math.round(c.days*days/7)),currentSeries:daily(revenue,days,index),previousSeries:daily(prior,days,index+3)};
 });
}
export function chartSeries(rows,days,metric='revenue'){
 return {
  current:Array.from({length:days},(_,i)=>sum(rows.map((r,j)=>metric==='revenue'?r.currentSeries[i]:daily(Math.round(r.hours*10),days,j)[i]/10))),
  previous:Array.from({length:days},(_,i)=>sum(rows.map((r,j)=>metric==='revenue'?r.previousSeries[i]:daily(Math.round(r.previousHours*10),days,j+3)[i]/10)))
 };
}
export function periodLabel(days){return days===7?'Jul 24 – 30, 2024':'Jul 1 – 30, 2024';}
export function dateLabel(index,days){return 'Jul '+(31-days+index);}
