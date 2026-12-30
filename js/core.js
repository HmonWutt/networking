const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const LAP='00:00:5e:00:53:b1',RT='02:9f:33:00:00:01',WAN='02:9f:33:00:00:02',ISP='02:77:10:00:00:fe',ALL='ff:ff:ff:ff:ff:ff';
const ME='192.168.1.23',GW='192.168.1.1',PUB='203.0.113.45',DNS='198.51.100.53',WEB='104.20.23.154',VID='192.0.2.140',PAL='198.51.100.200',MAIL='192.0.2.25';
/* packet builders: each layer is [kind, title, fields] */
const L=(a,b,t='Wi-Fi frame')=>['link',t,[['From MAC',a],['To MAC',b]]];
const I=(a,b,ttl=64)=>['ip','IP packet',[['From IP',a],['To IP',b],['Hops left',ttl]]];
const T=(p,a,b,x=[])=>['tp',p+(p=='UDP'?' datagram':' segment'),[['From port',a],['To port',b],...x]];
const A=(t,...f)=>['app',t,f];
const out=(d,p,dp,sp,np,app,x)=>({home:[L(LAP,RT),I(ME,d,64),T(p,sp,dp,x),app].filter(Boolean),net:[L(WAN,ISP,'Link to the provider'),I(PUB,d,63),T(p,np,dp,x),app].filter(Boolean)});
const inn=(d,p,dp,sp,np,app,x)=>({net:[L(ISP,WAN,'Link from the provider'),I(d,PUB,58),T(p,dp,np,x),app].filter(Boolean),home:[L(RT,LAP),I(d,ME,57),T(p,dp,sp,x),app].filter(Boolean)});
const one=(...l)=>({only:l});
const GL={
'From MAC':'The hardware address of the device sending this. It only matters for this one short trip. Each router along the way puts its own here instead.',
'To MAC':'The hardware address of the next device to receive this, which is usually not the final one. ff:ff:ff:ff:ff:ff means “everyone on this network”.',
'From IP':'The return address, so the other side knows where to send its reply.',
'To IP':'The final destination. Every router on the way reads this to decide where to send the packet next.',
'Hops left':'A countdown, also called TTL (time to live). Each router takes one off. At zero the packet is thrown away, so a lost packet can’t go round in circles for ever.',
'From port':'A number that marks which program on the sending computer this came from, so the reply goes back to the right one.',
'To port':'A number that marks which program should receive this. Some are standard: 443 is for secure websites and 53 is for name lookups.',
'Flags':'Short signals. SYN means “can you hear me?”. ACK means “yes, I got that”.',
'Seq':'Short for sequence number. It says where this piece fits in the whole message, so the pieces can be put in order.',
'Ack':'Short for acknowledgement. It says how much has arrived safely so far.',
'Transaction ID':'A random number copied into the reply, so the laptop knows which question is being answered.',
'Message':'What this packet is saying, in plain English.',
'Your address':'The IP address the router is offering to the laptop.',
'Subnet mask':'Shows which part of an address is shared by everyone at home. Here, it’s the first three numbers.',
'Router':'The address of your router: where to send anything meant for the internet.',
'DNS server':'The computer to ask when you need to find the address behind a name.',
'Lease time':'How long the laptop may use the address before asking to keep it.',
'Name':'The name being looked up.',
'Record type':'What kind of answer is wanted. A means “the IP address”. MX means “where to deliver email”.',
'Reply':'The answer that comes back.','Address':'The IP address that belongs to the name.',
'Cache for':'How long this answer may be remembered before asking again.',
'Site name':'The website’s name. It is sent early so the server knows which site you want. It can usually be read by others on the way.',
'Key share':'The mixture this side sends. Each side adds its own secret to the other’s mixture, and both end up with the same key. Someone listening can’t work it out.',
'Certificate':'An ID card for a website. A trusted organisation has checked that this server really belongs to that name.',
'Encrypted':'Scrambled. Only the two ends can read it. Everyone in between sees nonsense.',
'Sequence':'The number of this slice of sound, so the slices play in the right order.'};
/* the chapters, in order. Each one's text, activity and pictures are in js/chapters/<id>.js, loaded when the chapter is opened. pics: picture files shared with another chapter */
const X=[
 {id:'lan',nav:'LAN'},
 {id:'wan',nav:'WAN'},
 {id:'boot',nav:'Going online'},
 {id:'dhcp',nav:'DHCP',pics:['home-box']},
 {id:'arp',nav:'ARP',pics:['home-box']},
 {id:'dns',nav:'DNS'},
 {id:'nat',nav:'NAT'},
 {id:'tcp',nav:'TCP and UDP'},
 {id:'stream',nav:'Streaming and calls'},
 {id:'https',nav:'HTTPS'},
 {id:'model',nav:'OSI and TCP/IP'},
 {id:'mail',nav:'Send an email'},
 {id:'fix',nav:'Fix it'},
];
/* a chapter file calls this to hand over its text */
const lesson=(id,nav,title,intro,steps,lab,quiz,real,words,x={})=>Object.assign(X.find(c=>c.id==id),{nav,title,intro,steps,lab,quiz,real,words,...x});
/* filled in by the chapter files: activities, pictures by name, and pictures that play once: length in seconds, and what to draw at each moment */
const LAB={},SCENE={},TL={};
/* also from the chapter files: EXTRA draws more pictures below the main one, by the main one's name, and EVERY runs on each step */
const EXTRA={},EVERY=[];
/* step: [title, text, path, tag, packet, facts, extraPath] */
/* a step with its own picture: title, text, picture name, facts */
const Q=(t,x,pic,f={})=>[t,x,'laptop','',null,f,undefined,pic];

/* ---------- experiments ---------- */
const log=(a)=>`<ul class="log">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const btn=(id,t,c='')=>`<button id="${id}" class="${c}">${t}</button>`;
/* ---------- state ---------- */
let sv={};try{sv=JSON.parse(localStorage.getItem('packet-journey'))||{}}catch{}
const S={l:0,s:Number.isInteger(sv.s)?sv.s:0},still=matchMedia('(prefers-reduced-motion:reduce)');
let view='home',gl='',prog=1;
/* the chapters whose last step has been reached */
const done=new Set(Array.isArray(sv.done)?sv.done:[]);
const save=()=>{try{localStorage.setItem('packet-journey',JSON.stringify({id:X[S.l].id,s:S.s,done:[...done]}))}catch{}};
const at=()=>{const m=/^#([a-z]+)(?:-(\d+))?$/.exec(location.hash)||[];return[X.findIndex(x=>x.id==m[1]),(m[2]||1)-1]};

/* ---------- map ---------- */
const NODE={laptop:['Your laptop',ME],phone:['Your phone','192.168.1.24'],router:['Home router',GW],isp:['Your provider','routers'],resolver:['DNS resolver',DNS],names:['Name servers','root to example.com'],server:['Web server',WEB]};
const WIDE={laptop:[.1,.68],phone:[.1,.24],router:[.31,.46],isp:[.52,.46],resolver:[.69,.22],names:[.9,.22],server:[.84,.72]},SLIM={laptop:[.17,.82],phone:[.17,.5],router:[.51,.66],isp:[.84,.46],resolver:[.84,.13],names:[.2,.13],server:[.84,.82]};
const LINKS=[['laptop','router'],['phone','router'],['router','isp'],['isp','resolver'],['resolver','names'],['isp','server']];
const ICON={laptop:'<rect x="-11" y="-10" width="22" height="14" rx="2"/><path d="M-15 9H15"/>',phone:'<rect x="-7" y="-13" width="14" height="26" rx="3"/><path d="M-2 8H2"/>',router:'<rect x="-13" y="1" width="26" height="10" rx="2"/><path d="M-8 1V-10M8 1V-10M-7 6H-2"/>',isp:'<path d="M0 -12V12M-7 12L0 -8L7 12M-9 -12Q-14 -7 -9 -2M9 -12Q14 -7 9 -2"/>',resolver:'<circle cx="-3" cy="-3" r="8"/><path d="M3 3L11 11"/>',names:'<path d="M0 -10V0M-9 9V0H9V9"/><circle cy="-10" r="3"/><circle cx="-9" cy="10" r="3"/><circle cx="9" cy="10" r="3"/>',server:'<rect x="-11" y="-12" width="22" height="10" rx="2"/><rect x="-11" y="2" width="22" height="10" rx="2"/><path d="M-6 -7H-5M-6 7H-5"/>'};
const map=$('map');
const bend=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],m=Math.min(Math.abs(dx),Math.abs(dy)),sx=Math.sign(dx),sy=Math.sign(dy);const h=(Math.abs(dx)-m)/2*sx,v=(Math.abs(dy)-m)/2*sy;return[a,[a[0]+h,a[1]+v],[a[0]+h+m*sx,a[1]+v+m*sy],b]};
const seg=(a,b,P)=>{if(!P.slim||!(a+b=='servernames'||a+b=='namesserver'))return bend(P[a],P[b]);
 const n=P.names,s=P.server,x=P.slim-7,y=n[1]+72,r=[s,[x,s[1]],[x,y],[n[0],y],n];return a=='server'?r:r.reverse()};
const pathOf=(s,P)=>{const n=s.split(' ');let r=[];for(let i=1;i<n.length;i++)r.push(...seg(n[i-1],n[i],P));return'M'+r.map(p=>p.map(v=>v.toFixed(1))).join('L')};
/* ---------- pictures: shared parts, all drawn on one canvas 400 wide (440 in dhcp) ---------- */
const INK='var(--ink)',PAPER='var(--bg)',BK='#001219',DK='#002d38',NAVY='#005f73',BLUE='#0a9396',RED='#ae2012',GOLD='#ee9b00',GREEN='#94d2bd',LRED='var(--red)',LBLUE='light-dark(#005f73,#94d2bd)',PALE='#f8f3e3',SH=BK+'" opacity=".25',CAP='stroke-linecap="round"';
Object.assign(ICON,{printer:'<path d="M-7 -4V-12H7V-4"/><rect x="-13" y="-4" width="26" height="11" rx="2"/><path d="M-7 3H7V12H-7Z"/>',pc:'<rect x="-13" y="-12" width="26" height="17" rx="2"/><path d="M0 5V11M-7 11H7"/>',tv:'<rect x="-14" y="-9" width="28" height="18" rx="2"/><path d="M-6 13H6"/>'});
/* THIN scales every outline, and every line drawn in ink; cables and radio waves keep their width */
const THIN=.5,each=(a,f)=>a.map(f).join(''),loop=(n,f)=>each([...Array(n).keys()],f),
 ln=(d,c=BK,w=3,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${c==INK?w*THIN:w}" ${x}/>`,
 fl=(d,f,c,w=3)=>`<path d="${d}" fill="${f}"${c?` stroke="${c}" stroke-width="${w*THIN}" stroke-linejoin="round"`:''}/>`,
 rc=(x,y,w,h,f=BK,r=0,c,k=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${c?` stroke="${c}" stroke-width="${k*THIN}"`:''}/>`,
 ci=(x,y,r,f,c,k=3)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${c?` stroke="${c}" stroke-width="${k*THIN}"`:''}/>`,
 gr=(x,y,g,m='')=>`<g transform="translate(${x},${y})${m}">${g}</g>`,
 tx=(x,y,q,z=16,f=INK,a='middle',w=800)=>`<text x="${x}" y="${y}" style="font-size:${z}px;font-weight:${w};fill:${f};text-anchor:${a}">${q}</text>`,
 lt=(x,y,q,z=17)=>tx(x,y,q,z,INK,'start'),
 /* text in the size its picture sets */
 tb=(x,y,q,f=INK,a='middle')=>`<text x="${x}" y="${y}" style="fill:${f};text-anchor:${a}">${q}</text>`,
 ground=(c,y=-2000)=>rc(-2000,y,5000,5000,`var(--${c})`),BG=ground('soft'),HOME=ground('home'),
 slab=(x,y,w,h,f,r=12,X=5,Y=7)=>rc(x+X,y+Y,w,h,SH,r)+rc(x,y,w,h,f,r,BK),
 box=(x,y,w,h,n,f=DK)=>slab(x-w/2,y-h/2,w,h,f,9,4,6)+tx(x,y+6,n,17,'#fff'),
 wire=(d,a=10,b=7)=>ln(d,NAVY,a,'stroke-linejoin="round"')+ln(d,BLUE,b,'stroke-linejoin="round"'),
 icon=(k,m=1)=>`<g transform="scale(${m})" fill="none" stroke="${INK}" stroke-width="1.8" ${CAP} stroke-linejoin="round">${ICON[k]}</g>`,
 dev=(k,n,x,y,m=1)=>gr(x,y,ci(0,0,28*m,PAPER,INK,4)+icon(k,m)+(n?tx(0,28*m+19,n):'')),
 globe=(x,y,q)=>gr(x,y,ci(0,0,q,PAPER,INK)+`<ellipse rx="${q*.45}" ry="${q}" fill="none" stroke="${INK}" stroke-width="1.5"/>`+ln(`M${-q} 0H${q}M${-q*.86} ${-q/2}H${q*.86}M${-q*.86} ${q/2}H${q*.86}`,INK)),
 waves=(x,y,a,n=4)=>gr(x,y,loop(n,i=>ln(`M${i*20} ${-12-i*9}Q${10+i*21} 0 ${i*20} ${12+i*9}`,LRED,5,`${CAP} class="wv" style="animation-delay:${i*.2}s;animation-iteration-count:2"`)),` rotate(${a})`),
 /* every envelope is yellow */
 letter=()=>rc(-17,-12,34,24,GOLD,3,BK)+ln('M-15 -10L0 3L15 -10',BK,1.5),
 env=(id='env')=>`<g id="${id}" opacity="0">${letter()}</g>`,
 /* an envelope that travels along a path: once, stopping just before the device, or round and round; it rests at [x,y] when motion is off */
 mail=(d,x,y,s=3.5,on)=>{const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',d);const z=on?1:1-46/e.getTotalLength();return still.matches?gr(x,y,letter()):`<g>${letter()}<animateMotion dur="${s}s" ${on?'repeatCount="indefinite"':'fill="freeze"'} path="${d}" calcMode="linear" keyPoints="0;0;${z};${z}" keyTimes="0;.08;.85;1"/></g>`},
 /* a speech bubble that appears at second `at`, with its point at [px,py] on the left */
 bub=(id,at,x,y,w,h,px,py,q)=>`<g id="${id}" data-at="${at}">`+fl(`M${x+10} ${y}h${w-20}a10 10 0 0 1 10 10v${h-20}a10 10 0 0 1 -10 10H${x+10}a10 10 0 0 1 -10 -10V${py+9}L${px} ${py}L${x} ${py-9}V${y+10}a10 10 0 0 1 10 -10Z`,PAPER,INK)+each(q,(l,i)=>tx(x+w/2,y+h/2+6+(i-(q.length-1)/2)*22,l,15))+'</g>',
 paint=(label,g,h=430,y=0,w=400)=>{map.setAttribute('viewBox',`0 ${y} ${w} ${h}`);map.setAttribute('aria-label',label);map.innerHTML=g};
/* the timed pictures: things fade in, each bubble (b) turns green while its owner speaks, and go moves an envelope from one point to another */
/* a bubble's colour: g is 0 when its owner is silent and 1 while they speak */
const tint=(e,g)=>{const mix=(a,b)=>`color-mix(in srgb,${a} ${100*g}%,var(${b}))`;e.querySelector('path').style.fill=mix('#94d2bd','--bg');e.querySelectorAll('text,tspan').forEach(e=>e.style.fill=mix(BK,'--ink'))};
function clock(T,warp=t=>t){const s=warp(prog*T),k=(a,b)=>{const q=Math.max(0,Math.min(1,(s-a)/(b-a)));return q*q*(3-2*q)},put=(x,y,o,e=$('env'))=>{e.setAttribute('transform',`translate(${x},${y})`);e.style.opacity=o};
 map.querySelectorAll('[data-at]').forEach(e=>e.style[e.tagName=='tspan'?'fillOpacity':'opacity']=k(+e.dataset.at,+e.dataset.at+.35));
 return{s,k,put,b:(id,on,off)=>tint($(id),s<off?k(on,on+.2):1-k(off,off+.4)),
 go:(on,off,x,y,X,Y,e)=>{const q=k(on,off);put(x+(X-x)*q,y+(Y-y)*q,Math.min(k(on-.3,on),1-k(off,off+.3)),e)}}}
const MAPLABEL=map.getAttribute('aria-label');
/* every picture is drawn on one 400 x 430 canvas and scaled, so things sit in the same place on every screen */
const LW=400,LH=430;
function draw(){
 if(!map.clientWidth)return;const W=LW,H=LH;const slim=W<640,F=slim?SLIM:WIDE,le=X[S.l],st=le.steps[S.s],P={};$('mesh').hidden=st[7]!='mesh';$('seen').hidden=st[7]!='switch';$('apk').hidden=st[7]!='ap';EXTRA[st[7]]?.();map.classList.toggle('tall',!!TL[st[7]]||st[7]=='inside'||st[7]=='cable');map.classList.toggle('over',st[7]=='gate');$('rp').style.paddingLeft='';map.classList.toggle('big',['cable','modem'].includes(st[7]));if(st[7])return SCENE[st[7]]();map.setAttribute('aria-label',MAPLABEL);
 for(const k in F)P[k]=[F[k][0]*W,F[k][1]*H];Object.defineProperty(P,'slim',{value:slim?W:0});
 const lk=le.extra?[...LINKS,le.extra]:LINKS,parts=st[2].split(' '),dh=X.findIndex(x=>x.id=='dhcp'),addr=S.l>dh||S.l==dh&&S.s>2;
 const z=slim?[0,H*.33,W*.69,H*.67]:[0,0,W*.42,H];
 map.setAttribute('viewBox',`0 0 ${W} ${H}`);
 map.innerHTML=`<rect x="-2000" y="-2000" width="5000" height="5000" fill="var(--soft)"/><rect x="-2000" y="${z[1]}" width="${2000+z[2]}" height="3000" fill="var(--home)"/>
 <text class="zone" x="16" y="${slim?z[1]+24:H-14}">Home network (LAN)</text><text class="zone" x="${slim?16:W-16}" y="${slim?20:H-14}" style="text-anchor:${slim?'start':'end'}">The internet (WAN)</text>
 <g fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round">${lk.map(l=>`<path d="${pathOf(l.join(' '),P)}"/>`).join('')}</g>
 <g fill="none" stroke="var(--redb)" stroke-width="4" stroke-linejoin="round">${parts[1]?`<path id="trk" d="${pathOf(st[2],P)}"/>`:''}${st[6]?`<path id="trk2" d="${pathOf(st[6],P)}"/>`:''}</g>
 ${Object.keys(P).map(k=>{const[n,ip]=le.names?.[k]||NODE[k],on=parts.includes(k),halo=(slim?!['isp','resolver','names','server'].includes(k):['laptop','phone','router'].includes(k))?'--home':'--soft',sub=k=='laptop'&&!addr?'no IP address':ip;
 return`<g transform="translate(${P[k]})"><circle r="25" fill="var(--bg)" stroke="var(${on?'--redb':'--ink'})" stroke-width="${on?3:2}"/><g fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</g>${slim?`<rect x="-50" y="31" width="100" height="36" fill="var(${halo})"/>`:''}<g style="paint-order:stroke" stroke="var(${halo})" stroke-width="5" stroke-linejoin="round"><text class="n" y="45">${n}</text><text y="61">${sub}</text></g></g>`}).join('')}<g id="env"></g><g id="env2"></g>`;
 place()}
function place(){
 const st=X[S.l].steps[S.s],W=LW,lost=st[3]=='Lost';
 const put=(t,g,p,lab)=>{if(!t||!g)return;const up=W<640&&st[2].endsWith('isp resolver'),n=t.getTotalLength(),off=up?Math.min(88,n/3):Math.min(st[2]=='server names'&&W<640?160:50,n/3),q=t.getPointAtLength(off+(n-2*off)*p*(lost?.5:1)),w=lab.length*7.6+20,x=Math.max(w/2+6,Math.min(W-w/2-6,up?q.x-w/2-24:q.x));
 g.innerHTML=`<g transform="translate(${q.x},${q.y})"${lost&&p==1?' opacity=".45"':''}><rect x="-17" y="-12" width="34" height="24" rx="3" fill="#ee9b00" stroke="#001219" stroke-width="1.5"/><path d="M-15 -10L0 3L15 -10" fill="none" stroke="#001219" stroke-width="1.5"/></g>${lab?`<g transform="translate(${x},${up?q.y:q.y-32})"><rect x="${-w/2}" y="-14" width="${w}" height="27" rx="13" fill="#001219" stroke="#fff"/><text y="4" style="fill:#fff;font-weight:600">${esc(lab)}</text></g>`:''}`};
 const e=prog<.5?2*prog*prog:1-2*(1-prog)*(1-prog);
 if(st[6]){put($('trk'),$('env'),Math.min(1,e*2),st[3]);if(e>.5)put($('trk2'),$('env2'),e*2-1,'')}else put($('trk'),$('env'),e,st[3])}
/* a picture starts playing once most of it is on screen, so it waits while the text above it is read */
let seen;
/* a clock with a Pause button b. wait() makes it ready, run(ms,f) calls f with 0 to 1 as time passes, and hold(true or false) is told about each pause */
function player(b,replay,hold=()=>{}){
 let id=0,ms=0,f=null,p=0,last=0,on=false,start=null;
 const icon=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="currentColor"/></svg>`,
 show=()=>{b.innerHTML=on?icon('M6 4h4v16H6zM14 4h4v16H14z')+'Pause':icon('M7 4L20 12L7 20Z')+'Continue'},
 tick=t=>{p=Math.min(1,p+Math.max(0,t-last)/ms);last=t;f(p);if(p<1)id=requestAnimationFrame(tick);else{if(document.activeElement==b)replay.focus({preventScroll:true});b.disabled=true}},
 go=()=>{last=performance.now();id=requestAnimationFrame(tick)},
 me={stop(){cancelAnimationFrame(id);f=start=null;b.disabled=true},
  wait(s){me.stop();start=s;p=0;on=true;b.disabled=false;hold(false);show()},
  run(m,g){start=null;ms=m;f=g;if(on)go()}};
 b.onclick=()=>{on=!on;hold(!on);show();if(!on)cancelAnimationFrame(id);else if(f)go();else start?.()};
 me.paused=()=>!on;return me}
const main=player($('pause'),$('again'),h=>{map.classList.toggle('held',h);h?map.pauseAnimations():map.unpauseAnimations()});
/* movement that never stops by itself */
const LOOPS='[repeatCount="indefinite"],.wv:not([style*="iteration-count"])';
function play(){main.stop();seen?.disconnect();const st=X[S.l].steps[S.s],sw=TL[st[7]],hops=sw?1:st[2].split(' ').length-1+(st[6]?1:0);if(still.matches||!hops){prog=1;draw();if(still.matches)return;
 /* these pictures move by themselves, so the clock only needs to know for how long */
 const once=[...map.querySelectorAll('animateMotion')].map(a=>parseFloat(a.getAttribute('dur'))*1000),ms=map.querySelector(LOOPS)?Infinity:Math.max(0,...once);if(ms){main.wait();main.run(ms,()=>{})}return}
 prog=0;draw();const go=()=>{seen.disconnect();main.run(sw?sw[0]*1000:500+hops*600,p=>{prog=p;(sw?sw[1]:place)()})};
 seen=new IntersectionObserver(q=>{if(q.some(e=>e.isIntersecting)&&!main.paused())go()},{threshold:.6});main.wait(go);seen.observe(map)}

/* ---------- panels ---------- */
const JOB={link:'Gets it to the next device',ip:'Gets it to the right computer',tp:'Gets it to the right program',app:'The message itself'};
function packet(){
 const p=X[S.l].steps[S.s][4],w=$('where');w.innerHTML='';$('pkt').parentNode.hidden=!!X[S.l].steps[S.s][7];
 if(!p){$('pkt').innerHTML='';return}
 let ls=p.only||p[view]||p.net;
 /* the packet grows as things are explained: ports from the second step of 'nat', hops from its fourth, and the TCP envelope's name and signals from 'tcp' */
 const at=id=>X.findIndex(x=>x.id==id),nat=at('nat'),upto=n=>S.l>nat||S.l==nat&&S.s>=n;
 if(!upto(1))ls=ls.filter(l=>l[0]!='tp');if(!upto(3))ls=ls.map(l=>[l[0],l[1],l[2].filter(f=>f[0]!='Hops left')]);
 /* encryption is explained in 'https' */if(S.l<at('https'))ls=ls.map(l=>[l[0],l[1],l[2].map(f=>f[0]=='Encrypted'?['Message',f[1]]:f)]);
 if(S.l<at('tcp'))ls=ls.map(l=>l[0]=='tp'?['tp','Port numbers',l[2].filter(f=>/port$/.test(f[0]))]:l);
 if(p.home&&p.net){w.innerHTML=`<button data-v="home" aria-pressed="${view=='home'}">At home</button><button data-v="net" aria-pressed="${view=='net'}">On the internet</button>`;w.querySelectorAll('button').forEach(b=>b.onclick=()=>{view=b.dataset.v;packet();w.querySelector(`[data-v=${view}]`).focus()})}
 const nest=i=>i<ls.length?`<div class="lay ${ls[i][0]}"><b>${ls[i][1]}<small>${JOB[ls[i][0]]}</small></b><div class="fs">${ls[i][2].map(f=>`<button data-g="${f[0]}" aria-pressed="${gl==f[0]}"${gl==f[0]?' aria-describedby="mean"':''}><small>${f[0]}</small>${esc(f[1])}</button>`).join('')}</div>${GL[gl]&&ls[i][2].some(f=>f[0]==gl)?`<p id="mean">${esc(GL[gl])}</p>`:''}${nest(i+1)}</div>`:'';
 $('pkt').innerHTML=nest(0);
 $('pkt').querySelectorAll('[data-g]').forEach(b=>{if(!GL[b.dataset.g]){b.disabled=true;b.style.opacity=1;b.firstChild.style.textDecoration='none'}else b.onclick=()=>{gl=gl==b.dataset.g?'':b.dataset.g;packet();$('pkt').querySelector(`[data-g="${b.dataset.g}"]`).focus()}})}
/* on the last step of a lesson: everything the laptop learnt in that lesson. The packet panel starts in 'dns', where packets are explained */
function know(){const x=X[S.l],k=Object.assign({},...x.steps.map(q=>q[5]||{})),off=S.l<=X.findIndex(x=>x.id=='boot')||S.s<x.steps.length-1||!Object.keys(k).length,np=!x.steps[S.s][4]||S.l<X.findIndex(x=>x.id=='dns');
 $('know').parentNode.hidden=off;$('pkt').parentNode.hidden=np;$('know').closest('.two').hidden=off&&np;
 $('know').innerHTML=Object.entries(k).map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}
/* the red line runs from the first dot to where you are, a little further with each step. A dot is red once its chapter is finished */
function marks(){const x=X[S.l],n=X.length;
 [...$('nav').children].forEach((a,i)=>{const d=done.has(X[i].id);a.classList.toggle('done',d);d?a.setAttribute('aria-label',X[i].nav+', finished'):a.removeAttribute('aria-label')});
 $('nav').style.setProperty('--n',n);
 $('nav').style.setProperty('--p',Math.min(100,(S.l+(x.steps?S.s/x.steps.length:0))/(n-1)*100)+'%')}
function nav(){$('nav').innerHTML=X.map((x,i)=>`<a href="#${x.id}" ${i==S.l?'aria-current="page"':''}>${x.nav}</a>`).join('');$('ch').innerHTML=X.map((x,i)=>`<option${i==S.l?' selected':''}>${i+1}. ${x.nav}</option>`).join('')}
/* a word is shown on the step given with it, or else on the first step that mentions it */
const firstUse=(x,w)=>{if(w[2]!==undefined)return w[2];const k=w[0].toLowerCase(),i=x.steps.findIndex((q,i)=>((i?'':x.intro)+q[0]+q[1]+q[3]+JSON.stringify(q[4])).toLowerCase().includes(k));return i};
function step(){const x=X[S.l],s=x.steps[S.s];gl='';view=s[2].startsWith('laptop')?'home':'net';/* the lesson heading shows on its first step only */$('title').hidden=$('intro').hidden=S.s>0;$('st').textContent=s[0];const[ta,tb,tc]=s[1].split('[list]');/* **word** is shown bold and highlighted */const hl=q=>esc(q).replace(/\*\*(.+?)\*\*/g,'<b class="hl">$1</b>');$('sx').innerHTML=hl(ta);$('sx2').innerHTML=hl(tb||'');$('sx2').hidden=!tb;$('sx3').innerHTML=hl(tc||'');$('sx3').hidden=!tc;$('flw').hidden=s[7]!='switch';EVERY.forEach(f=>f());$('swl').hidden=s[7]!='switch';$('ptt').hidden=x.id!='nat'||S.s!=1;$('ntt').hidden=x.id!='nat'||S.s!=2;$('swm').hidden=s[7]!='card';$('lns').toggleAttribute('hidden',s[7]!='line');/* phones: a menu instead of the numbers */$('stm').innerHTML=x.steps.map((q,i)=>`<option${i==S.s?' selected':''}>${i==S.s?`Step ${i+1} of ${x.steps.length}`:`${i+1}. ${esc(q[0])}`}</option>`).join('');$('count').textContent=`Step ${S.s+1} of ${x.steps.length}`;$('back').disabled=!S.s&&!S.l;$('next').classList.toggle('end',S.s==x.steps.length-1&&!X[S.l+1]);$('next').textContent=S.s==x.steps.length-1&&!X[S.l+1]?'Start again':'Next';
 if(S.s==x.steps.length-1)done.add(x.id);marks();save();packet();know();/* the activity, quiz and commands wait for the last step; the first lessons have none for now */document.querySelectorAll('.lab,.quiz,.real').forEach(e=>e.hidden=!x.lab||x.id=='boot'||S.s<x.steps.length-1);
 const ws=x.words.filter(w=>firstUse(x,w)==S.s);$('words').parentNode.hidden=!ws.length;$('words').innerHTML=ws.map(w=>`<div><dt>${w[0]}</dt><dd>${w[1]}</dd></div>`).join('');
 $('steps').innerHTML=x.steps.map((q,i)=>`<button data-s="${i}" aria-pressed="${i==S.s}" aria-label="Step ${i+1}: ${esc(q[0])}" title="${esc(q[0])}">${i+1}</button>`).join('');
 map.setCurrentTime(0);play();/* Replay shows on every step that moves */const once=s[7]!='pair'&&(s[2].includes(' ')||TL[s[7]]||map.querySelector('animateMotion'));$('again').hidden=!once;$('rp').hidden=still.matches||!once&&!map.querySelector(LOOPS);far()}
/* [ip] in an intro: the laptop's address as four tiles */
const IPV=`<span class="ipv" role="img" aria-label="${ME}. Each of the four numbers is 8 bits, also shown in binary.">${ME.split('.').map(n=>`<span><b>${n}<code>${(+n).toString(2).padStart(8,'0')}</code></b>8 bits</span>`).join('<i>.</i>')}</span>`;
/* offers a shortcut when a long introduction pushes the picture off the first screen */
function far(){const b=$('see');b.hidden=true;b.hidden=S.s>0||map.getBoundingClientRect().top+scrollY<innerHeight-160}
function open(i,s=0){S.l=i;const x=X[i];S.s=Math.max(0,Math.min(s,x.steps.length-1));$('title').textContent=x.title;$('intro').innerHTML=x.intro.split('[ip]').map(q=>`<span class="it">${esc(q)}</span>`).join(IPV);nav();
  if(x.lab){const b=LAB[x.lab];$('lt').textContent=b[0];$('lx').textContent=b[1];$('lo').hidden=x.lab=='dhcp';b[2]($('lc'),$('lo'));}
 $('quiz').innerHTML=x.quiz.map((q,j)=>`<div><h3>${q[0]}</h3>${q[1].map((t,k)=>`<button data-q="${j}" data-k="${k}">${t}</button>`).join('')}<p aria-live="polite"></p></div>`).join('');
 $('quiz').querySelectorAll('button').forEach(e=>e.onclick=()=>{const q=x.quiz[e.dataset.q],ok=+e.dataset.k==q[2],box=e.parentNode;e.classList.add(ok?'ok':'no');box.lastChild.textContent=ok?'Right. '+q[3]:'Not that one. Try again.';if(ok)box.querySelectorAll('button').forEach(z=>z.disabled=true);else e.disabled=true});
 $('real').innerHTML=x.real.map((r,j)=>`<div class="c"><div><code>${esc(r[0])}</code><br>${r[1]}</div><button data-r="${j}">Copy</button></div>`).join('');
 $('real').querySelectorAll('button').forEach(e=>e.onclick=()=>navigator.clipboard.writeText(x.real[e.dataset.r][0]).then(()=>e.textContent='Copied',()=>e.textContent='Select it by hand'));
 step()}
/* ---------- loading chapters ---------- */
const files={};
const script=src=>files[src]??=new Promise((ok,no)=>{const e=document.createElement('script');e.src=src;e.onload=ok;e.onerror=()=>{delete files[src];e.remove();no(Error(src))};document.head.append(e)});
const load=x=>Promise.all([`js/chapters/${x.id}.js`,...(x.pics||[]).map(p=>`js/pictures/${p}.js`)].map(script)).then(()=>{x.ready=true});
/* opens a chapter, loading it first if needed. Only the latest request counts. Then it loads the next chapter in the background, so Next feels instant */
let want=0;
function show(i,s,after){
 const n=++want,x=X[i],go=()=>{$('fail').hidden=true;open(i,s);after();document.title=x.nav+' – Journey of a packet';const y=X[i+1];if(y&&!y.ready)setTimeout(()=>load(y).catch(()=>{}),600)};
 if(x.ready)return go();
 load(x).then(()=>{if(n==want)go()},()=>{if(n==want){$('fail').hidden=false;$('retry').onclick=()=>show(i,s,after)}})}
const look=()=>{const y=map.getBoundingClientRect().top;if(y<0)scrollBy(0,y-8)};
/* every move goes through here; the address keeps the place, so the browser's back button works too */
const jump=(i,s)=>{const n=i!=S.l,after=()=>{location.hash=X[S.l].id+(S.s?'-'+(S.s+1):'');n||!S.s?scrollTo(0,0):look()};if(n)show(i,s,after);else{want++;S.s=Math.min(s,X[i].steps.length-1);step();after()}};
$('next').onclick=()=>S.s<X[S.l].steps.length-1?jump(S.l,S.s+1):jump((S.l+1)%X.length,0);
$('back').onclick=()=>S.s?jump(S.l,S.s-1):S.l&&jump(S.l-1,99);
$('ch').onchange=e=>jump(e.target.selectedIndex,0);
$('nav').onclick=e=>{const a=e.target.closest('a');if(a&&!e.ctrlKey&&!e.metaKey){e.preventDefault();jump([...$('nav').children].indexOf(a),0)}};
$('stm').onchange=e=>jump(S.l,e.target.selectedIndex);
$('see').onclick=()=>map.scrollIntoView({behavior:still.matches?'auto':'smooth',block:'center'});
$('steps').onclick=e=>{const b=e.target.closest('button');if(b){jump(S.l,+b.dataset.s);$('steps').querySelector(`[data-s="${S.s}"]`).focus({preventScroll:true})}};
$('flb').innerHTML=$('again').innerHTML;
$('again').onclick=()=>{draw();map.setCurrentTime(0);play();look()};
addEventListener('hashchange',()=>{const[i,s]=at();if(i<0||i==S.l&&s==S.s)return;show(i,s,()=>scrollTo(0,0))});
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;if(e.key=='ArrowRight'&&!$('next').disabled)$('next').click();if(e.key=='ArrowLeft'&&!$('back').disabled)$('back').click()});
const si=X.findIndex(x=>x.id==sv.id),[hi,hs]=at(),first=hi>=0?hi:Math.max(0,si);
/* the progress bar shows at once; the rest of the page appears with the chapter */
S.l=first;if(hi>=0)S.s=hs;else if(si<0)S.s=0;nav();marks();
const mapRO=new ResizeObserver(()=>{draw();far()});
show(first,S.s,()=>{document.body.classList.remove('wait');mapRO.observe(map)});
