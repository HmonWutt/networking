lesson('boot','Going online','Your device joins the network','Now you know broadly how your device connects to the internet. Let’s get into the details, using a laptop as our example.',[
['Inside your laptop: the network card','Let’s turn on your laptop. Inside it, there’s a small part called a network card. It lets your laptop talk to other devices.\n\nRemember that bits need a signal to carry them? Making that signal is the network card’s job. When your laptop sends something, the card turns the bits into a signal. When a signal arrives, the card turns it back into bits.\n\nFibre uses light and Ethernet uses electricity. Wi-Fi has no cable, so its signal is radio waves.\n\nEach network card has its own MAC address. It’s like a serial number, set at the factory. The first half is a code for the company that made it. The second half is a number that company gives to this one card, so no two cards should have the same one.\n\nWhat is it for? It’s like a name. Devices on the same network use it to tell each other apart. Every message carries two MAC addresses, like the two names on an envelope: the sender and the receiver.\n\nRemember the switch’s list? We used names to keep it simple. A switch really lists MAC addresses.[list]Say the laptop sends a message to the printer. The switch finds the printer’s MAC address in its list, sees port 4 and forwards the message there.\n\nThe sender’s address matters too. It tells the printer who sent the message. It’s also how the switch builds its list: the message came in through port 1 with the laptop’s MAC address as the sender, so the switch lists that MAC address at port 1.','laptop','',null,{'MAC address':LAP,'IP address':'none yet'},undefined,'card'],
['Joining your Wi-Fi','You’ve probably done this many times: choose your Wi-Fi, type the password and you’re in.\n\nYou can see your Wi-Fi’s name because the access point broadcasts it to every device within range.\n\nJoining is the wireless version of plugging in a cable: your laptop is now on your LAN.','laptop','',null,{'Wi-Fi':'connected'},undefined,'join'],
['Connected, but no IP address yet','Your laptop is on your LAN, but it can’t use the internet yet. It has a MAC address, but it also needs an IP address.\n\nWhy does it need both? Think of posting a letter. A name isn’t enough. You also need an address, so the post knows where to take it.\n\nRemember, the MAC address is like a name. It normally stays the same wherever your laptop goes. The IP address is like an address. It says where your laptop is, so it changes when you move to a different network, just like your address changes when you move house.\n\nIn the next lesson, your laptop asks your router for an IP address.','laptop','',null,{},undefined,'noip']],
'wrap',[['What does the network card do?',['Stores your files','Lets the laptop talk to other devices','Makes the screen brighter'],1,'Everything you send or receive goes through it.'],
['You’ve just joined the Wi-Fi. What is still missing?',['A MAC address','The Wi-Fi password','An IP address'],2,'The laptop is connected to the router, but has no address for the internet yet.']],
[['ip -br link','Lists your network cards and their MAC addresses'],['nmcli device','Shows what is connected, if your system uses NetworkManager']],
[['Network card','The part of a computer that sends and receives data.',0],['MAC address','A hardware address for a network card, used between devices on the same network.',0],
['Broadcast','To send something to everyone at once.',1],['IP address','A number a device gets from the network it joins. It says where the device is.',2]]);

/* ---------- activity ---------- */
LAB.wrap=['Wrap a message','Your message travels inside three envelopes, and each adds a little extra. Type something and see how much of what you send is really yours. Sizes are in bytes: one byte is about one letter.',(c,o)=>{
 c.innerHTML='<label for="msg">Your message</label><div class="row"><input type="text" id="msg" maxlength="1400" value="hello" autocomplete="off"></div><div class="row">'+btn('big','Try a long message')+'</div>';
 const d=()=>{const n=new TextEncoder().encode($('msg').value).length,tot=n+58,p=x=>x/tot*100;
 o.innerHTML=`<h3>${tot.toLocaleString('en-GB')} bytes sent, ${Math.round(p(n))}% yours</h3><div class="bar">${[['amber',18],['blue',20],['green',20],['redb',n]].map(x=>`<i style="width:${p(x[1])}%;background:var(--${x[0]})"></i>`).join('')}</div><table><tr><td>Frame, to the next device (amber)</td><td>18 bytes</td></tr><tr><td>IP, to the right computer (dark teal)</td><td>20 bytes</td></tr><tr><td>TCP, to the right program (light teal)</td><td>20 bytes</td></tr><tr><td>Your message (red)</td><td>${n} bytes</td></tr></table><p style="margin-top:12px">A short message is mostly envelope. A long one is mostly yours. One packet holds about 1,460 letters, so anything longer is split up. These are the smallest envelope sizes; Wi-Fi adds a bit more.</p>`};
 $('msg').oninput=d;$('big').onclick=()=>{$('msg').value='x'.repeat(1400);d()};d()}];

/* ---------- pictures ---------- */
/* the laptop on the LAN, with the internet outside */
function noip(){
 const q=['I have a MAC address,','but no IP address yet'];
 paint('Your laptop is on your home network, or LAN, connected to the router by Wi-Fi. The router is connected to the internet, or WAN. The laptop says: '+q.join(' '),
 BG+ground('home',140)+ln('M100 82V206',INK,8)+globe(100,82,38)+lt(196,88,'The internet (WAN)')+lt(196,170,'Home network (LAN)')+box(100,206,150,56,'')+tx(100,213,'Router',21,'#fff')+waves(100,246,90,3)+lt(146,284,'Wi-Fi')+dev('laptop','',100,345,1.25)+tx(100,406,'Laptop',17)+bub('b1','',192,315,200,58,142,345,q))}
/* the laptop joins the Wi-Fi: name, password, welcome */
const JNT=10.4;
function join(){
 paint('Your home network, or LAN. The router, which has the access point inside, says: This is Home Wi-Fi. The laptop says: Can I join? I know the password. The router says: That’s right. Come in! The laptop is now connected.',
 HOME+lt(14,28,'Home network (LAN)')+box(100,122,150,136,'')+tx(100,119,'Router',21,'#fff')+tx(100,143,'(access point)',15,'#fff')+waves(100,212,90,4)+lt(146,262,'Wi-Fi')+dev('laptop','',100,345,1.25)+tx(100,404,'Laptop',17)+`<g data-at="9">${rc(38,418,124,32,GREEN,16)+tx(100,440,'Connected',16,BK)}</g>`
 +bub('b1',.3,196,58,194,56,180,86,['This is','“Home Wi-Fi”'])+bub('b2',3.4,196,317,194,56,142,345,['Can I join?','I know the password'])+bub('b3',6.9,196,130,194,56,180,158,['That’s right.','Come in!'])+env(),485);joinAt()}
/* down with the name, up with the password, down with the welcome */
function joinAt(){const{s,b,go}=clock(JNT);b('b1',.3,3);b('b2',3.4,6.5);b('b3',6.9,9.4);const[on,off,a,z]=s<3.3?[1.4,2.8,205,296]:s<6.8?[4.8,6.2,296,205]:[7.8,9,205,296];go(on,off,100,a,100,z)}
/* the laptop opened up, with its network card enlarged */
function hardware(){
 const s=(x,y,q,c,z=13,w=600)=>tx(x,y,q,z,c,'start',w),mac=LAP.toUpperCase(),mono=(x,q,c)=>`<text x="${x}" y="112" textLength="${q.length*12}" style="fill:${c};font:700 20px ui-monospace,monospace;text-anchor:start">${q}</text>`,PCB='#003a47',M='#59606a',lead='M297 40Q330 30 326 -30M297 180Q356 170 346 -30';
 paint(`A laptop with its base removed, and its Wi-Fi card enlarged. The label on the card reads MAC address ${mac}. The first half is the maker’s code and the second half is the card’s own number.`,
 HOME+gr(96,14,rc(6,8,380,250,SH,16)+rc(0,0,380,250,'#aeb3ba',16)+rc(10,10,360,230,DK,9)+fl('M20 18H360V128H232V142H20Z','#005f73')+ln('M92 74H176V56','#ca6702',10)
 +ci(62,74,38,'#001219',M)+loop(9,i=>ln('M62 74q12 -14 6 -32','#6c747f',4,`transform="rotate(${i*40} 62 74)"`))+ci(62,74,9,M)+rc(152,32,50,50,'#c9ced4',3)+rc(118,98,98,30,PCB,0,'#94d2bd',1)+loop(5,i=>rc(124+i*18,104,13,18,'#001219'))+rc(240,88,108,28,'#001219')+rc(246,93,70,18,'#e8e8e4')
 +loop(3,i=>rc(20+i*115,152,110,80,'#001219',6,'#4a515b',1))+ln('M302 34Q328 30 326 0M302 54Q342 50 340 0',BK,4)+rc(250,24,60,40,PCB,0,'#fff',4)+rc(257,31,40,26,'#fff'),' scale(.55)')
 +'<path d="M233.5 49.2H266.5L361.4 196H38Z" fill="#fff" opacity=".35"/>'
 +gr(38,196,rc(5,7,330,220,BK+'" opacity=".3',5)+fl('M0 0H325Q330 0 330 5V92A18 18 0 0 0 330 128V215Q330 220 325 220H0V66H14V48H0Z','#004a5a')+loop(20,i=>i>3&&i<7?'':rc(0,5+i*10.6,16,7,GOLD))+rc(26,14,246,192,'#c3c8ce',3)+rc(34,22,230,176,'#fff',2)
 +s(46,48,'Wi-Fi network card',BK,17,800)+s(46,84,'MAC address','#55585e')+mono(47,mac.slice(0,8),NAVY)+mono(143,':',BK)+mono(155,mac.slice(9),RED)+ln('M47 120H143',BLUE,4)+ln('M155 120H251',RED,4)+s(47,138,'the maker',NAVY)+s(155,138,'its own number',RED)
 +loop(38,i=>rc(47+i*5.4,152,[1.5,3,2,3.6][(i*7+(i>>2))%4],34,BK))+each([40,180],y=>ci(297,y,13,GOLD,'#ca6702',2)+ci(297,y,5,BK))+ln(lead,BK,8,CAP)+ln(lead,'#4d535c'),' scale(.98)'))}

Object.assign(SCENE,{card:hardware,noip,join});
Object.assign(TL,{join:[JNT,joinAt]});
