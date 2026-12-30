lesson('wan','WAN','From your home to the internet','Your devices can now talk to each other. Next, they need a way out.',[
Q('The router: your gateway to the internet','A switch only joins devices on your own LAN. To reach the outside world, you need a router.\n\nA router joins networks together. Here, it joins your LAN to the WAN. When you open a website, your laptop’s message goes to the router, and the router sends it out to the internet.\n\nThat’s why the router is also called the gateway: everything going in or out of your LAN passes through it.','gate'),
Q('How do you get the internet?','So how do your messages get from your router to the internet? Think about how you pass on a message at home.\n\nTo tell something to a person in your house, you just go to their door. The door is like a port on the switch.\n\nTo reach someone outside your house, you write a letter and put it in a postbox. The postbox is like your router: it’s the gateway out of your LAN.\n\nA postbox only works if someone collects the letters. For the internet, that’s your internet service provider, or ISP. It’s the company you pay to connect you. Your ISP is joined to the rest of the internet, so it can send your messages on their way.\n\nTo connect you, the ISP uses a line that runs from the street into your home. Here are two common kinds. A fibre line has a thin strand of glass that carries light. A coaxial cable has a copper wire that carries electricity. Some homes use a copper phone line instead.[list]None of these is an Ethernet cable, so you can’t usually plug it straight into your router. It plugs into a box called a modem instead. That’s the next step.','line'),
Q('What the modem does','The fibre or coaxial cable from your ISP plugs into the modem. An Ethernet cable then joins the modem to your router. The modem’s job is to translate between the two.\n\nWhat does it translate? Everything you send or receive, such as a photo, a song or a web page, is made of bits. A bit is either a 1 or a 0.\n\nBits need something to carry them, called a signal. Fibre uses flashes of light. Coaxial cable uses electrical waves. Ethernet uses electricity too, but in a different pattern.\n\nIf they’re all bits, why translate them? Imagine you and a friend agree that one flash of a torch means yes and two mean no. You could also tap on a wall: one tap for yes, two for no. The message is the same, but if your friend is only listening for taps, they’ll miss the torch. Your router is like that friend: it only understands Ethernet signals.\n\nSo the modem reads the bits from the light or the waves, then sends the same bits on as Ethernet signals. When you send something, it does the reverse.','modem'),
Q('All in one box','You’ve now met the switch, the access point and the router. In most homes, all three are inside one box, and people just call it “the router”.\n\nThe parts still do separate jobs. The access point connects to the switch, so your Wi-Fi devices and your plugged-in devices are all on one connected network (LAN). The switch connects to the router, which is the way out to the internet.\n\nSometimes the modem is inside the same box too. In big places, like offices and schools, the switch, access points and router are often separate boxes.','inside')],
'',[],[],
[['Router','A box that joins networks together, such as your LAN and the internet.',0],['Gateway','The way in and out of your network. At home, it’s your router.',0],
['ISP','Internet service provider. The company that connects your home to the internet.',1],['Fibre','A thin strand of glass that carries data as light.',1],['Coaxial cable','A round cable with a copper wire in the middle. It’s also used for cable TV.',1],
['Bit','The smallest piece of data: a 1 or a 0.',2],['Signal','What carries bits from place to place, such as light, electricity or radio waves.',2],['Modem','The box that turns the signal on the fibre or coaxial cable into one your router understands.',2],
['“The router”','What people call the one box at home that holds a router, a switch and an access point, and sometimes a modem too.',3]]);

/* ---------- pictures ---------- */
/* where the line enters the house: fibre and coaxial */
function hubs(){
 const s=$('lns'),body=(f,x,n,c)=>slab(20,30,185,120,f)+loop(3,i=>ci(40+i*14,132,4,'#94d2bd'))+tb(x,82,n,c)+tb(x,104,'modem',c),G='#005f73',M='#59606a',Y='#ca6702';
 s.setAttribute('viewBox','0 0 490 385');
 s.setAttribute('aria-label','Two kinds of line from outside. A fibre modem has a teal plug on a thin amber line, with a strand of glass inside that carries light. A coaxial modem has a metal screw-on connector on a thick black cable, with a copper wire inside that carries electricity.');
 s.innerHTML=BG+tb(245,32,'Close-up: the line from outside')
 +gr(0,35,body(PALE,84,'Fibre',BK)+rc(150,70,56,40,BK)+ln('M206 70H150V110H206','#0a9396',4)+ln('M250 90H400','#ca6702',14)+ln('M250 90H400','#ee9b00',10)+rc(156,85,16,10,'#fff')+rc(170,75,62,30,'#0a9396',3,G,2)+ln('M182 80V100M190 80V100M198 80V100',G,2)+fl('M232 80L262 84V96L232 100Z',G)
 +ln('M400 90H462','#94d2bd',5,CAP)+ln('M400 90H462','#ae2012',2.5,'class="wv" stroke-dasharray="9 6"')+`<circle class="wv" cx="464" cy="90" r="7" fill="#ae2012"/>`+tb(300,62,'Fibre line')+tb(464,130,'Glass: carries light',INK,'end'))
 +gr(0,205,body(DK,100,'Coaxial','#fff')+ln('M280 90H380',BK,30)+ln('M280 82H380','#5a626d',4)+rc(203,78,30,24,'#ee9b00',0,Y,2)+ln('M209 78V102M215 78V102M221 78V102',Y,2)+rc(226,70,32,40,'#c9ced4',3,M,2)+ln('M226 83H258M226 97H258',M,2)+rc(258,74,30,32,'#9aa2ac',3,M,2)
 +rc(380,78,24,24,'#b9c0c8')+ln('M382 78L402 102M390 78L404 95M380 90L392 102M402 78L382 102M392 78L380 92M404 88L392 102','#6c747f',1.5)+rc(404,82,24,16,'#fff',0,'#8b97a3',1)+ln('M428 90H464','#ca6702',6,CAP)+tb(334,62,'Coaxial cable')+tb(464,130,'Copper: carries electricity',INK,'end'))}
/* light or electrical waves go into the modem, Ethernet comes out. Everything here loops: each part moves on by exactly one repeat of its pattern */
function modem(){
 const slide=(to,t)=>still.matches?'':`<animateTransform attributeName="transform" type="translate" from="0 0" to="${to}" dur="${t}s" repeatCount="indefinite"/>`,
 clip=(id,x,y,w,h,g)=>`<clipPath id="${id}">${rc(x,y,w,h)}</clipPath><g clip-path="url(#${id})">${g}</g>`,
 grad=(k,id,st,x='')=>`<${k}Gradient id="${id}"${x}>${each(st,([c,o,a=1])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`)}</${k}Gradient>`,el=(x,y,f)=>`<ellipse rx="${x}" ry="${y}" fill="${f}"/>`,
 /* a glassy fibre with glowing pulses of light: a bright head, a fading tail and a soft glow around it */
 pulse=(x,q)=>gr(x,0,el(q+5,13,'url(#lh)')+rc(-q*2.2,-2,q*2.2,4,'url(#lt)',2)+el(q,6,'url(#lg)')+el(q*.6,2.2,'#fff')),
 wave='M'+[...Array(79).keys()].map(i=>`${290+8*Math.sin((i*2-44)/7)} ${4+i*2}`).join('L'),two=(x,y,q,c)=>tb(x,y,q,c);
 paint('Flashes of light on a fibre line, or electrical waves on a coaxial cable, go into the modem. The modem turns them into Ethernet, which goes on to the router. The bits, a row of 1s and 0s, travel along the Ethernet cable from the modem to the router.',
 BG+`<defs>${grad('linear','lf',[['#5fb5ab',0],['#d3ede4',.3],['#94d2bd',.6],['#3fa39c',1]],' x2="0" y2="1"')+grad('linear','lt',[['#fff',0,0],['#fff',1]])+grad('radial','lg',[['#fff',0],['#fff',.45,.85],['#fff',1,0]])+grad('radial','lh',[['#c9f3e8',.35,.75],['#c9f3e8',1,0]])}</defs>`
 +gr(110,48,rc(0,-14,112,28,'url(#lf)')+clip('lc',0,-30,112,60,`<g>${each([-150,0,150,300],x=>pulse(x+20,20)+pulse(x+92,13))+slide('150 0',1.7)}</g>`),' rotate(90)')
 +ln('M290 48V160','#5a626d',30)+ln('M290 48V160',BK,26)+clip('cc',275,48,30,112,`<g>${ln(wave,'#ee9b00',4)+slide('0 '+14*Math.PI,.9)}</g>`)
 +wire('M200 250V340',36,30)+clip('ec',180,250,40,90,`<g>${each([...'0110100101101001'],(c,i)=>`<text x="200" y="${331-i*20}" style="fill:#fff;font-size:18px">${c}</text>`)+slide('0 160',3.6)}</g>`)
 +slab(40,160,320,90,PALE)+slab(90,340,220,70,DK)+tb(110,32,'Fibre: light')+tb(290,32,'Coax: electricity')+tb(200,200,'Modem',BK)+tb(200,226,'translates',BK)+tb(269,290,'Ethernet')+tb(300,316,'Bits: 1s and 0s')+tb(200,382,'Router','#fff'))}
/* a modern router opened up: access point, switch and router in one box */
function inside(){
 const pan=(x,n,a,b,c)=>rc(x,114,116,142,'#fff',8)+fl(`M${x} 146V122q0 -8 8 -8h100q8 0 8 8V146Z`,c)+tx(x+58,136,n,14,'#fff')+tx(x+58,226,a,14,BK,'middle',600)+tx(x+58,244,b,14,BK,'middle',600),
 dv=(k,n,x)=>gr(x,366,ci(0,0,22,PAPER,INK,4)+icon(k)+tx(0,40,n,14)),
 /* red box: devices on Wi-Fi; teal box: devices on Ethernet, matching the access point and the switch */
 group=(x,w,q,X,f,c,t)=>rc(x,334,w,106,`light-dark(${f})`,12,c)+tx(X,431,q,15,`light-dark(${t})`),ports=[158,186,214,242],R='stroke-linejoin="round" '+CAP;
 paint('A modern router opened up to show three parts. The access point makes the Wi-Fi for a phone and a laptop, shown in a red box. Devices on Ethernet are in a teal box. The access point is joined to the switch, and a desktop and a printer are plugged into the switch by cable. The switch is joined to the router part, which leads to the modem and the internet.',
 HOME+group(12,128,'Wi-Fi',76,'#f7e4e1,#3d1717',RED,'#ae2012,#f3b9b0')+group(156,178,'Ethernet',245,'#d4ede5,#00303b',BLUE,'#005f73,#94d2bd')+ln('M324 30H-3000',INK,6)+wire('M324 44V80')+slab(8,78,384,196,DK,16)+ln('M324 76V116',BLUE,7)+rc(274,13,100,34,PALE,6,BK)+tx(324,36,'Modem',16,BK)+tx(150,56,'To the internet',14)
 +ln('M134 182H142M258 182H266','#ee9b00',8)+pan(18,'Access point','makes','the Wi-Fi',RED)+pan(142,'Switch','joins your','devices',NAVY)+pan(266,'Router','joins home to','the internet',BK)
 +gr(76,192,ln('M-10 -8a14 14 0 0 1 20 0M-19 -17a27 27 0 0 1 38 0',RED,5,R)+ci(0,4,3,RED,RED,5))+gr(324,182,ln('M-24 -9H22M13 -18L22 -9L13 0M24 11H-22M-13 2L-22 11L-13 20',BK,5,R),' rotate(90) scale(.9)')+gr(200,182,ln('M-28 -14H28a4 4 0 0 1 4 4V10a4 4 0 0 1 -4 4H-28a4 4 0 0 1 -4 -4V-10a4 4 0 0 1 4 -4Z',BLUE,4)+each([-21,-7,7,21],x=>rc(x-4,-4,8,9,BLUE)))
 +tx(140,102,'One box: a modern router',15,'#fff')+loop(3,i=>ln(`M${56-i*8} ${290+i*13}Q76 ${302+i*15} ${96+i*8} ${290+i*13}`,LRED,5,`${CAP} class="wv" style="animation-delay:${i*.2}s"`))
 +wire('M186 276C186 310 200 310 200 345')+wire('M242 276C242 315 290 305 290 345')+ln(each(ports,x=>`M${x} 256V268`),BLUE,4)+each(ports,x=>rc(x-8,266,16,16,BK,2,GOLD,2.5))+dv('phone','Phone',44)+dv('laptop','Laptop',108)+dv('pc','Desktop',200)+dv('printer','Printer',290),450)}
/* the router as the gateway between LAN and WAN */
const GTT=8.8;
function gate(){
 const vh=585,cw=map.clientWidth,ch=map.clientHeight||vh,z=Math.min(cw/400,ch/vh),L=200-cw/z/2,T=(vh-ch/z)/2,M=vh/2,
 /* a name down the left side, as tall as its area */
 side=(q,a,b)=>rc(L-5,a,51,b-a,INK+'" opacity=".12')+each([...q],c=>`<text class="sd" data-y="${(a+b)/2}" style="font-size:40px;font-weight:800;text-anchor:start">${c}</text>`);
 $('rp').style.paddingLeft=46*z+'px';
 paint('A laptop in your LAN says: I want to see a website. Its message goes through the switch to the router. The router says: That’s outside our LAN. I’ll send it out. The message goes on to the internet, which is the WAN.',
 BG+rc(-2000,-2000,5000,2000+M,'var(--home)')+side('LAN',T,M)+side('WAN',M,vh-T)+ln('M122 292V446',INK,8)+wire('M122 56V292')+dev('laptop','',122,56)+rc(74,88,96,24,'var(--home)')+tx(122,106,'Laptop')+box(122,182,120,44,'Switch')+box(122,292,136,70,'')+tx(122,289,'Router',19,'#fff')+tx(122,310,'(gateway)',15,'#fff')+globe(122,446,42)+lt(176,452,'The internet')
 +bub('b1',.3,212,30,180,52,158,56,['I want to see','a website'])+bub('b2',3.8,210,264,184,56,194,292,['That’s outside our LAN.','I’ll send it out'])+env(),vh);
 /* both names the same height, with even gaps between the letters */
 const sd=[...map.querySelectorAll('.sd')];for(const g of[sd.slice(0,3),sd.slice(3)]){const w=g.map(e=>e.getComputedTextLength()),gap=(116-w[0]-w[1]-w[2])/2;let y=+g[0].dataset.y+58;g.forEach((e,n)=>{e.setAttribute('transform',`translate(${L+37},${y}) rotate(-90)`);y-=w[n]+gap})}
 gateAt()}
function gateAt(){const{s,k,b,put}=clock(GTT);b('b1',.3,3.4);b('b2',3.8,6.6);put(122,s>=6.8?292+98*k(6.8,8):108+184*k(1.7,3.5),k(1.2,1.5))}
/* home, the line in the street, the ISP and the internet */
function street(){
 const h='var(--home)';
 paint('Your home at the top, with a router inside. A line runs along the street to your internet service provider, or ISP. The ISP is joined to the rest of the internet. A message travels from the router, through the ISP, to the internet.',
 BG+ln('M110 98V340',INK,8)+fl('M50 66V134H170V66',h,INK,4)+fl('M32 70L110 14L188 70Z',h,INK,4)+box(110,102,100,38,'Router')+rc(50,200,120,86,DK,4,INK,4)+tx(110,232,'ISP',24,'#fff')+loop(4,i=>rc(66+i*24,252,16,16,'#ee9b00',2,BK,2))+globe(110,378,40)
 +lt(206,108,'Your home')+lt(142,174,'Line in the street',16)+lt(190,240,'Internet service',16)+lt(190,262,'provider',16)+lt(166,384,'The internet')+mail('M110 102V370',110,168,5))}

Object.assign(SCENE,{gate,line:street,modem,inside});
Object.assign(EXTRA,{line:hubs});
Object.assign(TL,{gate:[GTT,gateAt]});
