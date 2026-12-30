/* used by two chapters: dhcp and arp */
/* the home box opened up, with the laptop below. One message per step: up = the laptop speaks, got = its label at the start (from GOT) and, if it changes, the second it moves on to the next one, say = what the router says when it has the message, stop = ends there, all = a broadcast, which the access point and the switch pass on to every device, the router included */
const DHT=7.4,DH=[{up:1,all:1,q:['Can anyone give','me an address?'],got:[0],say:'I can help',stop:1},{q:['You can have','192.168.1.23'],got:[0,3.1]},{up:1,all:1,q:['Yes please,','I’ll take it'],got:[1],say:'Got it',stop:1},{q:['It’s yours','for a day'],got:[1,3.1]},{up:1,q:['May I keep it','for longer?'],re:['Yes, you can','keep it'],has:1}],
/* finding the router uses the same picture, from its second step */
AR=[{up:1,all:1,q:['Who has','192.168.1.1?'],say:'That’s me!',stop:1,has:1},{q:['My MAC address:',RT],has:1,tab:1}],said=()=>X[S.l].id=='arp'?AR[S.s-1]:DH[S.s],
GOT=[['No IP address yet',DK],['Got an offer',GOLD],['Got IP address',GREEN]],
/* name, height, and where its line leaves the box: the switch, or the access point for the phone */
ALL4=[['pc','Desktop',70,146],['tv','TV',140,146],['printer','Printer',210,146],['phone','Phone',280,218]];
function dhcp(){
 const c=said(),pill=(w,q,f,at)=>`<g${at?` data-at="${at}"`:''}>${rc(100-w/2,438,w,32,f,16)+tx(100,460,q,15,f==DK?'#fff':BK)}</g>`,rb=(at,q)=>bub('b2',at,196,46,230,56,176,74,q),part=(y,n,f,z=16)=>rc(58,y,109,36,f,5)+tx(112.5,y+24,n,z,f==GREEN?BK:'#fff');
 paint(`Your home network, or LAN. One box holds the router, the switch and the access point. The ${c.up?'laptop':'router'} says: ${c.q.join(' ')}${c.all?' The access point and the switch pass the message to every device: the router, a phone, a desktop, a TV and a printer. '+'The router says: '+c.say+'.':''}${c.re?' The router says: '+c.re.join(' '):''}${c.tab?' The laptop saves this in its ARP table: '+GW+' goes with '+RT+'.':''}`,
 HOME+lt(14,28,'Home network (LAN)')+(c.all?each(ALL4,([k,n,y,Y],i)=>i<3?wire(`M170 ${Y}L340 ${y}`,8,5):ln(`M172 ${Y}L340 ${y}`,LRED,5,CAP+' stroke-dasharray="3 9"')):'')+slab(14,46,161,200,DK,9,4,6)+wire('M60 218H36V74H60M36 146H60',8,5)+part(56,'Router',BK)+part(128,'Switch',NAVY)+part(200,'Access point',RED)+waves(100,264,90,3)
 +dev('laptop','',100,365,1.25)+tx(100,424,'Laptop',17)+(c.all?each(ALL4,([k,n,y])=>dev(k,'',340,y,.85)+lt(371,y,n,15)+`<g data-at="4.7">${lt(371,y+17,'ignores it',13)}</g>`)+tx(313,416,'Broadcast: to everyone',15):'')
 +(c.tab?lt(216,316,'Laptop’s ARP table',16)+rc(216,326,216,70,PAPER,0,INK,2)+ln('M216 358H432M299 326V396',INK,1.5)+lt(223,347,'IP address',13)+lt(306,347,'MAC address',13)+`<g data-at="3.2">${rc(217,358.75,81.25,36.25,GREEN,0)+rc(299.75,358.75,131.25,36.25,GREEN,0)+tx(257.5,382,GW,14,BK)+tx(365.5,382,RT,14,BK)}</g>`:'')
 +(c.has?pill(136,ME,GREEN):pill(150,...GOT[c.got[0]])+(c.got[1]?pill(150,...GOT[c.got[0]+1],c.got[1]):''))+(c.up?bub('b1',.3,196,337,230,56,142,365,c.q)+(c.re?rb(3.5,c.re):''):rb(.3,c.q))+(c.say?bub('b3',4.7,192,38,114,40,172,59,[c.say]):'')+env()+(c.all?loop(5,i=>env('all'+i)):''),485,0,440);dhcpAt()}
function dhcpAt(){const c=said(),{s,k,b,go,put}=clock(DHT),
 /* between the laptop and the router: by Wi-Fi to the access point, then along the cable beside the parts */
 trip=(on,off,down)=>{const P=[[100,316],[100,262],[36,218],[36,74]],D=[54,78,144];if(down){P.reverse();D.reverse()}let n=276*k(on,off),i=0;while(i<2&&n>D[i])n-=D[i++];const[x,y]=P[i],[X,Y]=P[i+1],q=n/D[i];put(x+(X-x)*q,y+(Y-y)*q,Math.min(k(on-.3,on),1-k(off,off+.3)))};
 b(c.up?'b1':'b2',.3,3);if(c.re)b('b2',3.5,6);if(c.say)b('b3',4.7,6.8);
 if(!c.all)return c.re&&s>=3.4?trip(4.4,6,1):trip(1.4,3,!c.up);
 /* a broadcast: one message to the access point, a copy to every device, then the router's reply */
 s<3.1||c.stop?go(1.4,2.7,100,316,100,250):trip(5.4,7,1);go(3.1,4.6,36,218,36,74,$('all4'));
 ALL4.forEach(([,,y,Y],i)=>go(3.1,4.6,190,Y+(y-Y)*.11,300,Y+(y-Y)*.76,$('all'+i)))}

Object.assign(SCENE,{dhcp});
Object.assign(TL,{dhcp:[DHT,dhcpAt]});
