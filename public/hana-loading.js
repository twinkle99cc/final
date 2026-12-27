(() => {
const overlay=document.createElement('section');
overlay.className='hana-loading';overlay.hidden=true;overlay.setAttribute('aria-label','正在生成花束');
overlay.innerHTML='<div class="hana-loading-content"><h2>MAISON FLEUR</h2>'+"<svg viewBox=\"0 -42 500 396\" aria-label=\"五朵花逐漸聚攏，包上牛皮紙並繫好蝴蝶結\" role=\"img\">\n<defs>\n<linearGradient id=\"paper\" x2=\"1\" y2=\"1\"><stop stop-color=\"#ffe2ac\"/><stop offset=\"1\" stop-color=\"#d29b58\"/></linearGradient>\n<path id=\"leaf\" d=\"M0 0Q-30 -3 -39 -32Q-8 -31 0 0\"/>\n<path id=\"star\" fill=\"#daac52\" d=\"M0 -14Q1 -1 12 0Q1 1 0 14Q-1 1 -12 0Q-1 -1 0 -14\"/>\n</defs>\n<g id=\"bundle\">\n<g id=\"flowers\"></g>\n<g id=\"wrap\">\n<path id=\"left\" fill=\"url(#paper)\" d=\"M224 286L131 134Q214 145 270 215L277 286Z\"/>\n<path id=\"right\" fill=\"url(#paper)\" d=\"M222 286Q249 169 369 130Q326 217 222 286\"/>\n<path id=\"fold\" fill=\"#bf8444\" opacity=\".4\" d=\"M222 286L297 226L277 286Z\"/>\n</g>\n<g transform=\"translate(250 220)\"><g id=\"ribbon\">\n<path fill=\"#154335\" d=\"M0 0Q-41 10 -65 64L-44 59L-37 77Q-23 26 0 8Q29 39 35 77L46 59L65 64Q44 14 0 0\"/>\n<path fill=\"#206049\" d=\"M0 0C-94 -67 -91 54 0 5C95 55 92 -67 0 0\"/>\n<path fill=\"#143f30\" d=\"M-6 2Q-54 -10 -56 8Q-56 23 -6 2M6 2Q54 -10 56 8Q56 23 6 2\"/>\n<rect x=\"-10\" y=\"-9\" width=\"20\" height=\"23\" rx=\"8\" fill=\"#347456\"/>\n</g></g></g>\n<g id=\"spark\"><use href=\"#star\" x=\"111\" y=\"104\"/><use href=\"#star\" x=\"386\" y=\"178\"/><use href=\"#star\" transform=\"translate(379 22) scale(.65)\"/><use href=\"#star\" transform=\"translate(151 226) scale(.6)\"/></g>\n<path d=\"M115 332H385\" stroke=\"#bf9242\" stroke-width=\"1.6\"/>\n<g id=\"marks\"></g></svg>"+'<p role="status" id="caption"></p></div>';
document.body.append(overlay);
let activeRun=0;

const el=id=>overlay.querySelector('#'+id)
const bloom=color=>Array.from({length:5},(_,i)=>'<ellipse cy="-16" rx="13" ry="16" transform="rotate('+72*i+')" fill="'+color+'"/>').join('')+'<circle r="9" fill="#e5ac40" stroke="#cd8931" stroke-width="2"/>'
const stems=[[-27,183,'#ffa38a',1],[-12,144,'#ffedc0',.97],[2,213,'#fa95a6',1.12],[25,185,'#ffcd61',1],[12,130,'#f87d73',.92]]
el('flowers').innerHTML=stems.map(([a,h,c,s],i)=>'<g><path d="M0 42Q-4 -44 0 -'+h+'" stroke="#527b50" stroke-width="5" stroke-linecap="round" fill="none"/><use href="#leaf" y="-64" fill="#557d50"/><use href="#leaf" transform="translate(0 -91) scale(-1 1)" fill="#799564"/><g transform="translate(0 -'+h+') scale('+s+')">'+bloom(c)+'</g></g>').join('')
el('marks').innerHTML=[115,205,295,385].map(x=>'<g transform="translate('+x+' 332)"><circle r="16" fill="#fff9ef" stroke="#bc8d3a" stroke-width="1.6"/><g><circle r="17" fill="#194b39"/><g transform="scale(.37)">'+bloom('#fff1cc')+'</g></g></g>').join('')
const transform=(node,v)=>node.setAttribute('transform',v)
const ease=x=>x<=0?0:x>=1?1:x*x*(3-2*x)
function start(){
 if(overlay.hidden)return
 const run=++activeRun,begin=performance.now(),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
 function draw(now){
 if(overlay.hidden || run !== activeRun)return
 // Map the six choreography units to eight seconds.
 const elapsed=reduce?8000:now-begin
 const t=elapsed*6/8000
 const end=elapsed>=8000?1:ease((t-5.6)/.4)
 const gather=ease((t-1.5)/1.5)
 stems.forEach(([a,h],i)=>{
 const show=ease((t-.17*i)/.73), x=250+(i-2)*87*(1-gather)
 const y=220+(h-159)*(1-gather)+55*(1-show)
 const node=el('flowers').children[i]
 node.style.opacity=show
 transform(node,'translate('+x+' '+y+') rotate('+(a*(.16+.84*gather))+')')
 })
 const l=ease((t-3)/1.15),r=ease((t-3.75)/1.25)
 el('left').style.opacity=l;el('right').style.opacity=r;el('fold').style.opacity=r
 transform(el('left'),'translate('+(-64*(1-l))+' '+(30*(1-l))+') rotate('+(-26*(1-l))+' 224 286)')
 transform(el('right'),'translate('+(64*(1-r))+' '+(30*(1-r))+') rotate('+(26*(1-r))+' 222 286)')
 const bow=ease((t-5)/.73)
 transform(el('ribbon'),'scale('+(bow+.12*Math.sin(bow*Math.PI))+' '+bow+')')
 transform(el('bundle'),'rotate('+(reduce?0:1.7*Math.sin((t-6)*2)*ease(t-6)*(1-end))+' 250 260)')
 el('spark').style.opacity=end
 const stamps=[ease((t-.6)/.34),ease((t-2.65)/.35),ease((t-4.65)/.35),end]
 stamps.forEach((v,i)=>transform(el('marks').children[i].lastElementChild,'scale('+(v+.25*Math.sin(v*Math.PI))+')'))
 const label=end===1?'正在完成花束，請稍候…':t<1.5?'正在挑選花材…':t<3?'將花朵聚成一束…':t<5?'摺好包裝紙…':'繫上緞帶…'
 if(el('caption').textContent!==label)el('caption').textContent=label
 if(end<1 && !reduce)requestAnimationFrame(draw)
 else if(!reduce)setTimeout(()=>{if(!overlay.hidden && run===activeRun)start()},900)
 }
 draw(begin)
}
window.HanaLoading={show(){overlay.hidden=false;start()},hide(){activeRun++;overlay.hidden=true}};
})();
