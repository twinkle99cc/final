'use strict';
const gate=document.getElementById('hanaGate');
 const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
 const bouquet=(x,y,s,t)=>`<g transform="translate(${x} ${y}) scale(${s})">
 <g class="mfStems">${repeat(11,i=>{
 const a=(i*31%77)-38,h=70+(i*19+t*7)%39-Math.abs(a)*.36
 return `<g transform="rotate(${a} 0 -30)"><path d="M0 -26Q-5 -60 0 -${h}" stroke="#476449" stroke-width="2" fill="none"/>
 <path d="M-2 -45q-18 -5 -16 -21q15 4 16 21M-2 -55q7 -18 18 -18q-2 15 -18 18" fill="${['#708655','#405f4e','#96a474'][i%3]}"/>
 <use href="#mfBloom" transform="translate(0 -${h}) scale(${.55+(i*7%6)*.12})" color="${['#f7b099','#fff6da','#e47a70','#ffe3bb','#eca5b5','#f9cd70'][(i+t)%6]}"/></g>`
 })}</g>
 <path d="M-22 -35H22L16 0H-16Z" fill="${t%2?'#c57b58':'#f6e2bb'}"/><path d="M-22 -35H22L16 0H-16Z" fill="url(#mfShade)"/><path d="M-24 -35h48" stroke="${t%2?'#e49a72':'#fff0cf'}" stroke-width="7"/></g>`
 const display=x=>`<g transform="translate(${x} 214)">
 <rect width="291" height="209" fill="#1c4034"/><rect x="9" y="9" width="273" height="190" fill="url(#mfGlass)"/>
 ${[71,218].map((p,i)=>`<g transform="translate(${p} 9)"><path d="M0 0v${i?32:44}" stroke="#675638" stroke-width="2"/><g transform="translate(0 ${i?32:44})"><circle r="56" fill="url(#mfGlow)"/><circle cy="9" r="8" fill="#fff7ce"/><path d="M-20 8Q-11 -16 0 -10Q11 -16 20 8Z" fill="#be9153"/></g></g>`).join('')}
 <path d="M9 160H282M9 190H282" stroke="#926647" stroke-width="8"/>
 ${repeat(4,i=>bouquet(44+i*67,198,[1.06,.76,.94,.71][(i+x)%4],i+x))}
 <path d="M12 164L93 9H120L22 199H12ZM40 199L138 9H148L50 199ZM187 199L270 40V94L215 199Z" fill="#fff" opacity=".13"/>
 <path d="M145 6V202M6 78H285" stroke="#274c3d" stroke-width="7"/>
 <path d="M-5 211H296" stroke="#c7b28f" stroke-width="7"/></g>`
 document.getElementById('hanaGate').innerHTML=`<button type="button" class="mfShop" aria-label="推門進入花店" autofocus><span class="mfFace"><svg viewBox="0 0 880 506" aria-hidden="true">
 <defs>
 <linearGradient id="mfGlass" x2="0" y2="1"><stop stop-color="#426258"/><stop offset=".6" stop-color="#c1c9ac"/><stop offset="1" stop-color="#f4cf97"/></linearGradient>
 <linearGradient id="mfShade"><stop stop-color="#472319" stop-opacity=".26"/><stop offset=".36" stop-color="white" stop-opacity=".15"/><stop offset="1" stop-color="#422419" stop-opacity=".32"/></linearGradient>
 <linearGradient id="mfFold" x2="0" y2="1"><stop stop-opacity=".24"/><stop offset=".68" stop-color="white" stop-opacity=".06"/><stop offset="1" stop-opacity=".22"/></linearGradient>
 <radialGradient id="mfGlow"><stop stop-color="#fff5bd"/><stop offset="1" stop-color="#ffdc8e" stop-opacity="0"/></radialGradient>
 <g id="mfBloom">${repeat(7,i=>`<ellipse transform="rotate(${i*360/7})" cy="-6" rx="4.5" ry="6.6" fill="currentColor" stroke="#954932" stroke-opacity=".13"/>`)}<circle r="5" fill="#dc8d45"/><circle r="3" fill="#ffde85"/></g>
 </defs>
 <rect x="45" y="85" width="790" height="384" fill="#f1dfc2" stroke="#ceba99" stroke-width="3"/>
 ${display(64)}${display(525)}
 <rect x="368" y="196" width="144" height="266" fill="#17362a"/>
 <svg x="375" y="206" width="130" height="247" viewBox="0 0 130 247">
 <rect width="130" height="247" fill="#ffedc3"/><image href="images/room.png" width="130" height="247" preserveAspectRatio="xMidYMid slice" opacity=".75"/>
 <circle cx="65" cy="98" r="119" fill="url(#mfGlow)"/></svg>
 <path d="M45 172H835V229H45Z" fill="url(#mfFold)" opacity=".4"/>
 ${repeat(19,i=>{const x=13+i*45,w=36+i*42.6
 return `<path d="M${w} 97h43L${x+45.5} 178v7q-22.5 30 -45.5 0v-7Z" fill="${i%2?'#fff3d6':'#255343'}"/>`})}
 <path d="M36 97H846L868 178H13Z" fill="url(#mfFold)"/>
 <path d="M13 178H868" stroke="#e4c385" stroke-width="2"/>
 <rect x="24" y="4" width="832" height="96" rx="4" fill="#183e33"/>
 <rect x="33" y="12" width="814" height="79" stroke="#dab977" fill="none"/>
 <g text-anchor="middle" fill="#fff1cc" font-family="Georgia,Liberation Serif,serif"><text x="444" y="56" font-size="40" letter-spacing="7">MAISON FLEUR</text><text x="442" y="80" font-size="12" letter-spacing="5">ATELIER FLORAL</text></g>
 ${[1,-1].map(d=>`<g transform="translate(440 52) scale(${d} 1)" fill="#dfbf80"><path d="M246 0H360" stroke="#dfbf80"/><path d="M252 0q17 -19 30 0q-17 18 -30 0M300 0q12 -16 25 0q-13 16 -25 0"/><circle cx="367" r="3"/></g>`).join('')}
 <path d="M29 463H851V485H29Z" fill="#cab798"/><path d="M1 481H879V506H1Z" fill="#b6a487"/><path d="M1 481H879V495H1Z" fill="#efdfc6"/>
 ${bouquet(52,482,1.22,1)}${bouquet(824,482,1.12,3)}
 </svg><span class="mfPanel"><svg viewBox="0 0 130 245" aria-hidden="true">
 <rect width="130" height="245" fill="#255040"/><rect x="12" y="12" width="106" height="122" fill="url(#mfGlass)" stroke="#bb9f64"/>
 <path d="M12 106L65 13H86L16 133H12ZM30 133L100 13H108L38 133Z" fill="#fff" opacity=".21"/>
 <g class="mfSign"><path d="M35 63L65 28L95 63" fill="none" stroke="#604934"/><circle cx="65" cy="28" r="3" fill="#efcf84"/>
 <rect x="32" y="60" width="66" height="27" rx="3" fill="#fff4d9" stroke="#b18b52" stroke-width="2"/>
 <text x="66" y="79" fill="#193a2a" text-anchor="middle" font-family="Georgia,serif" font-size="15" letter-spacing="2">OPEN</text></g>
 <rect x="13" y="161" width="104" height="69" fill="#1d4032" stroke="#bb9f64"/><rect x="19" y="167" width="92" height="57" stroke="#54735c" fill="none"/>
 <circle cx="108" cy="148" r="10" fill="#132f28"/><circle cx="108" cy="147" r="8" fill="#daaa56"/><circle cx="106" cy="144" r="4" fill="#ffebae"/></svg></span><span aria-hidden="true" class="mfHit"></span></span><span class="mfText">推門進入花店　→</span></button>

`;
const doorZone=gate.querySelector('.mfHit');
const shop=gate.querySelector('button');
let opening=false;
doorZone.addEventListener('pointerenter',e=>{if(!opening && e.pointerType!=='touch')gate.classList.add('peek')});
doorZone.addEventListener('pointerleave',()=>gate.classList.remove('peek'));
doorZone.addEventListener('pointercancel',()=>gate.classList.remove('peek'));
gate.addEventListener('keydown',e=>{if(e.key==='Tab')gate.classList.add('keyboard')});
gate.addEventListener('pointerdown',()=>gate.classList.remove('keyboard'));
shop.addEventListener('click',()=>{
  if(opening)return;
  opening=true;
  gate.classList.add('enter');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  setTimeout(()=>location.assign('index.html'),reduced?0:1550);
});
window.addEventListener('pageshow',()=>{opening=false;gate.classList.remove('enter','peek','keyboard')});
