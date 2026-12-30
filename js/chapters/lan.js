lesson('lan','LAN','Your devices and your network','Before your device can use the internet, it has to join a network.',[
Q('The big picture','Getting on the internet has two parts.\n\nInside your home are your own devices, joined together. This is called a LAN, short for local area network.\n\nOutside is everything else. This is called the WAN, short for wide area network. The internet is the biggest one.\n\nWe’ll start inside, with the LAN. Don’t worry about the boxes in the picture yet. We’ll meet them one at a time.','house'),
Q('A LAN is just connected devices','Take two computers and join them with a cable. Now they can send messages to each other. That’s a network!\n\nA LAN is nothing more than that: devices in one place, like a home or a school, joined together so they can talk. It works even without the internet.','pair'),
Q('More devices, a lot more cables','Two devices need one cable. But what if every device needs its own cable to every other device? Three devices need three cables. Five need ten!\n\nMove the slider and watch what happens. Each device also needs a socket for every cable, so this quickly gets out of hand.','mesh'),
Q('Different ways to connect','The shape of a network is called its topology. Here are four common ones.\n\nMesh: a cable between every pair. If one breaks, there’s another way round, but it takes a lot of cables.\n\nBus: everyone shares one long cable. It’s cheap, but if that cable breaks, the network stops working.\n\nRing: each device is joined to the next, in a loop. One break can cause trouble for everyone.\n\nStar: every device has one cable to a box in the middle. If a cable breaks, only that device is cut off. Most homes and offices use this one.','topo'),
Q('The box in the middle: a switch','In a star, the box in the middle is called a switch. It has many sockets, called ports.\n\nEach device plugs into its own port. The switch learns which device is on which port and keeps a list.[list]When a message for the printer comes in, the switch looks up “Printer” in its list, finds port 4 and forwards the message there. To forward means to pass it on. Only the printer gets the message. The switch doesn’t send it to the desktop or the TV.\n\nIf the printer isn’t in the list yet, the switch sends the message out of every port except the one it came in on. Here, that’s port 1, because the laptop sent it. This is called flooding. Only the printer accepts it.\n\nWhen the printer replies, its message says who it’s from and comes in through port 4. So the switch learns that the printer is on port 4 and adds it to its list.[list]Notice what’s missing: there’s no **router** and no **internet**. Devices on the same LAN can send messages to each other without them.','switch'),
Q('Plugging in','The cable used in a LAN is called an Ethernet cable. One end clicks into a port on the switch, and the other into a port on the device. These are called Ethernet ports.','cable'),
Q('Joining without a cable','Phones don’t have an Ethernet port, and nobody wants a cable on their laptop all day. Wi-Fi uses radio waves instead.\n\nThe part that sends and receives those radio waves is called an access point, or AP. It’s joined to the switch, so devices on Wi-Fi and devices on cables are all part of the same LAN.\n\nYour phone can send a photo to the printer this way. It still doesn’t need a router.','ap'),
Q('The access point is a translator','You can think of the access point as one more device plugged into a port on the switch. Its job is to translate.\n\nWi-Fi and Ethernet each have their own format for messages, like two different kinds of envelope.\n\nYour phone sends its message to the access point using Wi-Fi. The access point translates it to Ethernet format and passes it to the switch. The switch finds the printer’s port and forwards the message, just like before.\n\nReplies go the other way, from Ethernet to Wi-Fi. The access point translates back and forth, so both sides understand each other.','xlate')],
'',[],[],
[['LAN','Local area network. A network in one place, such as a home or school.',0],['WAN','Wide area network. A network that covers long distances.',0],['Internet','A huge number of networks joined together, all over the world.',0],
['Network','A group of devices joined together so they can send each other messages.',1],
['Topology','The shape of a network: how its devices are joined.',3],
['Switch','A box that joins devices on the same LAN and passes messages between them.',4],['Port','A socket that a cable plugs into.',4],['Flooding','When a switch sends a message out of every port except the one it came in on.',4],
['Ethernet','The usual way to join a network with a cable.',5],['Ethernet port','The socket that an Ethernet cable plugs into.',5],
['Wi-Fi','Joining a network without a cable, using radio waves.',6],['Access point (AP)','The part that makes the Wi-Fi. It can be built into a router, or be a separate box.',6]]);

/* ---------- pictures ---------- */
/* the home network: Wi-Fi on the left, Ethernet on the right, the internet outside */
function lan(){
 const plug=(x,y,d)=>gr(x,y,rc(-7,-8,11,16,BK,2,GOLD,2)+rc(-1,-6,13,12,'#eaf2f8',1.5,BK,1.5)+ln('M1 -3H6M1 0H6M1 3H6','#ca6702',1.5),` scale(${d},1)`),
 wr=(y,Y)=>{const d=`M242 ${y}C276.2 ${y} 260.2 ${Y} 294.4 ${Y}`;return wire(d,9,6)+gr(0,-1.5,ln(d,'#94d2bd',1.5))};
 paint('A house with a router in the middle. A phone and a laptop are joined to it by Wi-Fi radio waves. A desktop and a printer are plugged into it with Ethernet cables. This is the LAN. The router is also joined to a modem, where the line from the internet, or WAN, enters the house.',
 HOME+rc(-2000,-2000,5000,2076,'var(--soft)')+fl('M12 420V158L200 88L388 158V420Z',PAPER,INK,5)+ln('M200 142V38',INK,6)+wire('M200 228V142',9,6)
 +rc(120,125,160,34,PALE,6,BK)+`<text x="200" y="147" style="font-weight:800;fill:${BK}">Modem (fibre or coax)</text>`+globe(200,38,25)+lt(234,43,'Internet (WAN)',14)
 +loop(4,i=>{const q=42+i*15,x=200-q*Math.cos(.42),y=q*Math.sin(.42);return ln(`M${x} ${270.9-y}A${q} ${q} 0 0 0 ${x} ${270.9+y}`,LRED,5,`${CAP} class="wv" style="animation-delay:${i*.18}s"`)})
 +wr(240.9,215)+wr(300.9,326.8)+each([['phone','Phone',64.6,215],['laptop','Laptop',64.6,326.8],['pc','Desktop',335.4,215],['printer','Printer',335.4,326.8]],([k,n,x,y])=>dev(k,'',x,y)+tx(x,y+48,n,14))
 +gr(200,270.9,ln('M-21 -40V-64M21 -40V-64',INK,5,CAP)+rc(-31,-43,62,86,DK,6,INK)+loop(3,i=>ci(i*9-20,0,2.5,'#94d2bd'))+tx(0,62,'Router',14)+each([-10,10],o=>rc(24,o-8,11,16,BK,2,GOLD,2)))
 +plug(231,240.9,1)+plug(231,300.9,1)+plug(306.4,215,-1)+plug(306.4,326.8,-1)
 +tx(113.5,173,'Wi-Fi',14,LRED)+tx(286.5,173,'Ethernet',14,'light-dark(#005f73,#94d2bd)')+tx(200,406,'Home network (LAN)',17))}
/* one cable, large: each plug sits inside a port, drawn as a cutaway */
function closeup(){
 const cols=['#ee9b00','#ca6702','#94d2bd','#005f73','#e9d8a6','#0a9396','#bb3e03','#9b2226'],y=i=>i*5-17.5,up=(x,y,q,f)=>`<text transform="translate(${x},${y}) rotate(-90)" style="fill:${f}">${q}</text>`,
 /* 0 opens to the right, 180 opens to the left */
 hole=(X,Y,a)=>gr(X,Y,rc(-10,-31,70,62,BK)+ln('M60 -31H-10V31H60','#c9ced4',4)+loop(8,i=>ln(`M-8 ${y(i)}H18`,GOLD)),` rotate(${a})`),
 plug=(X,Y,a)=>gr(X,Y,rc(86,-15,44,30,NAVY,8)+ln('M98 -15V15M108 -15V15M118 -15V15',BLUE)+rc(0,-24,92,48,'#eaf2f8',4,'#8b97a3',2)+rc(62,-14,30,28,BLUE,4)+each(cols,(k,i)=>ln(`M20 ${y(i)}H50L64 ${i*3-10.5}`,k,3.2)+ln(`M-8 ${y(i)}H22`,GOLD)),` rotate(${a})`),
 c='M246 170C400 170 400 490 246 490';
 paint('Close-up of an Ethernet cable. The switch has four ports. The plug at one end of the cable sits inside port 2, and the other three are empty. The plug at the other end sits inside a port on a desktop. Gold contacts and eight coloured wires show through the clear plugs.',
 BG+tb(200,32,'One cable, plugged in at both ends')+slab(14,57,170,296,DK)+slab(14,380,170,180,'#c3c8ce')+ln(c,NAVY,24,CAP)+ln(c,BLUE,18,CAP)+gr(0,-5,ln(c,'#94d2bd',3,CAP))
 +loop(4,i=>hole(124,100+i*70,0)+tb(101,107+i*70,i+1,'#fff'))+plug(124,170,0)+hole(124,490,0)+plug(124,490,0)+tb(56,86,'Switch','#fff')+up(72,222,'Ethernet ports','#fff')+tb(72,408,'Desktop',BK)+up(88,490,'Ethernet port',BK),576)}
/* two computers, one cable */
function pair(){const d='M70 190C161 250 239 250 330 190';
 paint('A desktop and a laptop joined by one cable. A message travels from one to the other.',BG+wire(d)+mail(d,200,235,3.5,1)+dev('pc','Desktop',70,190,1.5)+dev('laptop','Laptop',330,190,1.5)+tx(200,90,'“Hello!”',20)+tx(200,370,'Two devices and a cable: a LAN',18))}
/* every device joined to every other device */
let meshN=5;
function mesh(){
 const n=meshN,c=n*(n-1)/2,P=[...Array(n).keys()].map(i=>{const a=-Math.PI/2+i*2*Math.PI/n+(n==2?Math.PI/2:0);return[200+155*Math.cos(a),215+165*Math.sin(a)]});
 paint(`${n} devices, each joined to all the others, using ${c} cables.`,BG+each(P,(p,i)=>each(P.slice(i+1),q=>ln(`M${p}L${q}`,BLUE,5)))+each(P,(p,i)=>dev(['pc','laptop','printer','tv'][i%4],'',...p)));
 $('mn').value=n;$('mv').textContent=n;$('mt').innerHTML=`<b>${c} cable${c==1?'':'s'}</b>, and ${n-1} socket${n==2?'':'s'} on every device`}
/* four shapes in a square */
function topo(){
 const R=[0,1,2,3,4].map(i=>{const a=-Math.PI/2+i*Math.PI*.4;return[62*Math.cos(a),62*Math.sin(a)]}),B=[[-66,-34],[0,-34],[66,-34],[-33,34],[33,34]];
 paint('Four network shapes. Mesh: a cable between every pair. Bus: one shared cable. Ring: a loop. Star: one box in the middle.',
 BG+each([['Mesh','a cable for every pair',R,each(R,(p,i)=>each(R.slice(i+1),q=>`M${p}L${q}`))],['Bus','one shared cable',B,'M-88 0H88'+each(B,p=>`M${p}V0`)],['Ring','joined in a loop',R,`M${R.join('L')}Z`],['Star','one box in the middle',R,each(R,p=>`M0 0L${p}`)]],([n,q,P,d],i)=>gr(100+i%2*200,90+(i>>1)*210,(i==3?rc(-97,-84,194,204,'var(--home)',12):'')+ln(d,BLUE,5)+each(P,p=>ci(...p,12,PAPER,INK,4))+(i==3?rc(-17,-12,34,24,DK,4,BK):'')+tx(0,92,n,20)+tx(0,111,q,14))))}
/* a switch with real-looking ports. In seconds: the computer speaks, its message reaches port 1, the switch looks it up and forwards it, and the printer answers */
const SWT=10.8;
/* the switch and its four devices, also used by the flooding picture */
function swPic(){
 const px=[56,128,200,272,344],G='#7b838d',O='#5d646d',c=i=>`${px[i]} 102C${px[i]} 149 ${50+i*100} 150 ${50+i*100} 235`,leg=(i,d)=>`<path id="leg${i}" d="${d}" fill="none"/>`,say=d=>fl(d,PAPER,INK,2.5),
 /* a socket seen from the front: metal frame, two lights, notch for the clip, gold contacts */
 jack=(x,i)=>gr(x,74,rc(-26,-25,52,50,'#c3c8ce',3,G,2)+rc(-22,-22,9,5,i<4?'#94d2bd':O)+rc(13,-22,9,5,i<4?'#ee9b00':O)+fl('M-20 -14H20V12H10V20H-10V12H-20Z',BK)+loop(8,k=>ln(`M${k*4-14} -13V-4`,GOLD,2)))+tx(x,43,i+1,15,'#fff'),
 plug=x=>gr(x,74,rc(-15,-8,30,25,'#dfe9f1',2,G,1.5)+rc(-9,2,18,30,NAVY,4)+ln('M-9 12H9M-9 19H9M-9 26H9',BLUE,2.5));
 return{c,leg,say,ask:say('M18 267H42L50 258L58 267H252a8 8 0 0 1 8 8V287a8 8 0 0 1 -8 8H18a8 8 0 0 1 -8 -8V275a8 8 0 0 1 8 -8Z')+tx(135,287,'I wanna send message to printer',15),pic:BG+slab(8,0,384,122,DK,10,4)+tx(200,22,'Switch',16,'#fff')+each(px,jack)+loop(4,i=>wire('M'+c(i)))+loop(4,i=>plug(px[i]))+each([['laptop','Laptop'],['pc','Desktop'],['tv','TV'],['printer','Printer']],([k,n],i)=>dev(k,n,50+i*100,235))}}
function swtch(){
 const{c,leg,say,ask,pic}=swPic();
 paint('A switch with a row of five ports, like the back of a home router. The laptop is plugged into port 1, the desktop into port 2, the TV into port 3 and the printer into port 4. Port 5 is empty. The laptop says: I wanna send message to printer. The switch says: Printer is at port 4. I’ll forward message to port 4. Its message goes from port 1 to port 4. The printer says: Got the message.',
 pic
 +`<g id="says" data-at=".3" transform="translate(0,40)">${ask}</g><g id="ans" data-at="3.5" transform="translate(0,-14)">${say('M18 -62H382a8 8 0 0 1 8 8V-16a8 8 0 0 1 -8 8H212L200 8L188 -8H18a8 8 0 0 1 -8 -8V-54a8 8 0 0 1 8 -8Z')+tx(200,-40,'<tspan data-at="3.6">Printer is at port 4.</tspan>',15)+tx(200,-19,'<tspan data-at="5">I’ll forward message to port 4</tspan>',15)}</g><g id="gotb" data-at="8.3">${say('M266 347H340L350 298L360 347H384a8 8 0 0 1 8 8V367a8 8 0 0 1 -8 8H266a8 8 0 0 1 -8 -8V355a8 8 0 0 1 8 -8Z')+tx(325,367,'Got the message',15)}</g>`
 +leg(1,'M50 235C50 150 56 149 56 102V74')+leg(2,'M56 74H272V'+c(3).slice(4))+env(),485,-90);swAt()}
function swAt(){const{s,k,b,put}=clock(SWT);b('says',.3,3.1);b('gotb',8.3,10.2);b('ans',3.5,6.2);
 const two=s>=6.2,l=$(two?'leg2':'leg1'),n=l.getTotalLength(),q=l.getPointAtLength(two?k(6.2,8.2)*(n-46):34+k(1.8,3.4)*(n-34));put(q.x,q.y,k(1.3,1.6))}
/* flooding: the printer isn't in the list, so copies go to every other port. The printer's reply shows the switch where it is. This picture has its own clock, as it's the second one on its step */
const FLT=13.5;let fraf=0,fseen;
function flood(){
 cancelAnimationFrame(fraf);fseen?.disconnect();const e=$('fld');if($('flw').hidden){e.innerHTML='';return}
 const{say,ask,pic}=swPic(),two=(id,a,b)=>`<g id="${id}">${tx(200,-40,a,15)+tx(200,-19,b,15)}</g>`;
 e.setAttribute('aria-label','The laptop says: I wanna send message to printer. Its message goes to the switch, through port 1. The switch says: Printer isn’t in my list. I’ll send the message to every port except port 1. Copies go to the desktop, the TV and the printer. The desktop and the TV ignore it. The printer accepts it. An envelope goes back from the printer to port 4 as its reply. Port 4 flashes. The switch says: Printer is at port 4. I’ll add Printer to my list.');
 e.innerHTML=BG+pic+`<g id="fa" transform="translate(0,40)">${ask}</g><g id="fb" transform="translate(0,-14)">${say('M18 -62H382a8 8 0 0 1 8 8V-16a8 8 0 0 1 -8 8H212L200 8L188 -8H18a8 8 0 0 1 -8 -8V-54a8 8 0 0 1 8 -8Z')+two('fb1','Printer isn’t in my list.','I’ll send the message to every port except port 1')+two('fb2','Printer is at port 4.','I’ll add Printer to my list')}</g>`+rc(243,46,58,56,GREEN+'" fill-opacity=".35" id="fpt',6,GREEN,8)
 +loop(4,i=>`<path id="fp${i}" d="M56 74H${56+i*72}V102C${56+i*72} 149 ${50+i*100} 150 ${50+i*100} 235" fill="none"/>`)+each([1,2,3],i=>`<g class="fw">${tx(50+i*100,302,i<3?'ignores it':'accepts it',15)}</g>`)
 +loop(4,i=>env('fe'+i))+env('fr');
 $('flb').hidden=still.matches;if(still.matches){floodAt(FLT);return}
 floodAt(0);fseen=new IntersectionObserver(q=>{if(q.some(e=>e.isIntersecting)){fseen.disconnect();floodPlay()}},{threshold:.6});fseen.observe(e)}
function floodPlay(){cancelAnimationFrame(fraf);fseen?.disconnect();const t0=performance.now(),f=t=>{const s=Math.max(0,Math.min(FLT,(t-t0)/1000));floodAt(s);if(s<FLT)fraf=requestAnimationFrame(f)};fraf=requestAnimationFrame(f)}
function floodAt(s){
 const k=(a,b)=>{const q=Math.max(0,Math.min(1,(s-a)/(b-a)));return q*q*(3-2*q)},o=(e,v)=>e.style.opacity=v,
 /* puts an envelope at a distance along the line from port 1 to device i */
 at=(id,i,d,v)=>{const q=$('fp'+i).getPointAtLength(d);$(id).setAttribute('transform',`translate(${q.x},${q.y})`);o($(id),v)},n=[0,1,2,3].map(i=>$('fp'+i).getTotalLength());
 at('fe0',0,(n[0]-34)*(1-k(.9,2.4)),Math.min(k(.4,.7),1-k(5.4,5.5)));
 [1,2,3].forEach(i=>at('fe'+i,i,(n[i]-46)*k(5.4,7.8),Math.min(k(5.3,5.4),i<3?1-k(8.6,9):+(s<9.6))/* the printer's one turns round and goes back as the reply */));
 document.querySelectorAll('.fw').forEach(e=>o(e,k(8.1,8.5)));
 const p=216;/* port 4, measured from port 1 */
 at('fr',3,n[3]-46-(n[3]-46-p)*k(9.6,11),+(s>=9.6));
 /* three slow flashes as the reply reaches port 4 */o($('fpt'),s>10.8&&s<13?Math.sin((s-10.8)/2.2*3*Math.PI)**2:0);
 o($('fa'),Math.min(k(.1,.4),1-k(7.4,7.8)));o($('fb'),k(2.6,2.9));
 const sp=(on,off)=>k(on,on+.2)*(1-k(off,off+.4));tint($('fa'),sp(.1,2.2));tint($('fb'),Math.max(sp(2.6,5.4),sp(11.2,13)));
 o($('fb1'),1-k(11,11.2));o($('fb2'),k(11.2,11.5))}
/* a real router from behind. Photo: © Raimond Spekking / CC BY-SA 4.0 (via Wikimedia Commons), cropped */
const PHOTO='img/router.jpg';
const img=(u,w,x=0)=>`<image href="${u}" x="${x}" width="${w}" height="580"/>`,tag=(x,y,w,h,q,z,k)=>rc(x-w/2,y-h/2,w,h,'#fff',h*.22,BK,k*1.4)+tx(x,y+z*.35,q,z,BK);
function photo(){const e=$('photo');if(e.firstChild)return;e.setAttribute('viewBox','0 40 400 356');
 e.innerHTML=BG+`<svg y="110" width="400" height="209" viewBox="200 70 880 460" preserveAspectRatio="xMidYMid slice">${img(PHOTO,1280)}</svg>`+ln('M241 84V227',RED,4)+ln('M101 350V276',BK,4)+rc(90,227,53,48,'none',6,BK,7)+rc(145,227,194,48,'none',6,RED,7)+tag(241,66,270,36,'The switch: plug devices in here',16,3)+tag(136,368,232,36,'WAN: out to the internet',16,3)}
/* an access point inside a home router, and a separate one. Second photo: © ServerGuruBrisbane / CC BY-SA 4.0 (via Wikimedia Commons), cropped */
const APPHOTO='img/access-point.jpg';
function apPhotos(){if($('ap1').firstChild)return;const l=d=>ln(d,RED,8),g=(x,y,w,q)=>tag(x,y-6,w,64,q,37,5);
 $('ap1').innerHTML=img(PHOTO,1280,-26)+l('M130 90V368M690 90V333')+rc(491,331,428,97,'none',8,RED,12)+g(180,72,300,'Wi-Fi antenna')+g(690,72,180,'Switch');
 $('ap2').innerHTML=img(APPHOTO,928)+l('M200 110L345 170M230 455L450 500')+g(155,90,270,'Access point')+g(200,440,370,'Cable to the switch')}
/* the access point passes a Wi-Fi message on as an Ethernet one */
const XLT=11;
function xlate(){
 paint('A phone sends a message to an access point by Wi-Fi. The access point says: I’ll translate Wi-Fi to Ethernet. The message then goes through the switch to the printer. The printer gets the message.',
 BG+wire('M90 190V415')+waves(90,150,-90,3)+dev('phone','Phone',90,48)+box(90,190,150,46,'Access point',RED)+box(90,305,120,46,'Switch')+dev('printer','Printer',90,410)+tx(162,138,'Wi-Fi',17,LRED)+tx(145,255,'Ethernet',17,LBLUE)
 +bub('b1',.3,190,22,200,52,126,48,['Here’s a photo','for Printer'])+bub('b2',3,190,162,200,56,170,190,['I’ll translate','Wi-Fi to Ethernet'])+bub('b3',8.8,190,388,100,44,126,410,['Got it'])
 +env(),485);xlAt()}
function xlAt(){const{s,k,b,put}=clock(XLT);b('b1',.3,2.6);b('b2',3,6.2);b('b3',8.8,10.4);
 put(90,s>=6.4?190+185*k(6.4,8.6):85+105*k(1.6,2.9),k(1.1,1.4))}
/* cables and Wi-Fi on one LAN */
function ap(){
 paint('A phone and a laptop join an access point by Wi-Fi. The access point is plugged into a switch, together with a desktop and a printer. They are all on the same LAN.',
 BG+wire('M200 165V265')+wire('M200 265H100V360')+wire('M200 265H300V360')+waves(200,128,-90,3)+dev('phone','Phone',90,55)+dev('laptop','Laptop',310,55)+box(200,165,140,44,'Access point',RED)+box(200,265,120,44,'Switch')+dev('pc','Desktop',100,360)+dev('printer','Printer',300,360)+mail('M90 55L200 165V265H300V360',250,265))}

Object.assign(SCENE,{house:lan,cable:closeup,pair,mesh,topo,switch:swtch,xlate,ap});
Object.assign(EXTRA,{switch:photo,ap:apPhotos});
EVERY.push(flood);
Object.assign(TL,{switch:[SWT,swAt],xlate:[XLT,xlAt]});
$('mn').oninput=e=>{meshN=+e.target.value;draw()};
$('flb').onclick=floodPlay;
