lesson('model','OSI and TCP/IP','How it all fits together','You’ve now met a lot of pieces: cables, MAC addresses, IP addresses, ports, TCP and HTTP. This chapter shows how they fit together.\n\nPeople sort them into layers. There are two well-known ways to do it: the TCP/IP model, with four layers, and the OSI model, with seven. Both describe the same journey.',[
['Why layers?','You’ve seen layers as envelopes, one inside the other. Each layer does one job, and doesn’t need to know how the others do theirs.\n\nThat’s why a website opens the same way over Wi-Fi or a cable. Only the bottom layer changes. IP, TCP and HTTP don’t notice the difference.\n\nIt also means each layer can be improved on its own. When a faster kind of Wi-Fi comes out, nobody has to rebuild their website.','laptop router isp server','Same page',null,{}],
['The TCP/IP model: four layers','This is the model the internet is built on. It’s named after two of its most important protocols. A protocol is a set of rules for sending messages, and it’s what the P stands for in most of the names you’ve met.\n\nLink: gets the message to the next device, using MAC addresses.\n\nInternet: gets it to the right computer, using IP addresses.\n\nTransport: gets it to the right program, using port numbers.\n\nApplication: the message itself, such as a request for a web page.\n\nTLS, the lock in HTTPS, sits between Application and Transport. It’s usually counted as part of Application.','laptop','',null,{},undefined,'tcpip'],
['The OSI model: seven layers','OSI is short for Open Systems Interconnection. It splits the same work into seven layers, numbered from the bottom up.\n\nThe internet doesn’t follow it exactly, but people who work with networks use its numbers every day. A switch works at layer 2, because it reads MAC addresses. A router works at layer 3, because it reads IP addresses.\n\nTwo layers often confuse people. Session (5) starts and ends conversations. Presentation (6) puts data into the right form, for example by encrypting it. On the internet, no separate protocol does just one of these jobs, so the TCP/IP model puts layers 5, 6 and 7 together as Application.\n\nTo remember the order from the bottom up, use the first letters: Please Do Not Throw Sausage Pizza Away.','laptop','',null,{},undefined,'osi'],
['Down the layers and back up','When your laptop sends a message, it goes down the layers. It starts as just the message, at Application. Then Transport, Internet and Link each put it in an envelope of their own. This is called encapsulation.\n\nAt the server, it goes back up. Each layer opens its own envelope and passes the rest on, until only the message is left. This is called decapsulation.\n\nThe routers on the way don’t open everything. Each one takes off the outer envelope, reads the IP address on the next one, and puts on a new outer envelope for the next trip. Your home router also changes the IP address and port, because of NAT.','laptop','',null,{},undefined,'wrap']],
'model',[['Which OSI layer does a switch work at?',['Layer 2, Data link','Layer 3, Network','Layer 7, Application'],0,'It reads MAC addresses, and those belong to layer 2.'],
['You swap Wi-Fi for a cable. Which TCP/IP layer changes?',['Application','Internet','Link'],2,'The other layers work the same way as before.']],
[['ip -br link','Link layer: your MAC addresses'],['ip route','Internet layer: which router your packets go to'],['ss -tn','Transport layer: your open TCP connections and their ports']],
[['TCP/IP model','Four layers: Link, Internet, Transport and Application.',1],['Protocol','A set of rules for sending messages.',1],['OSI model','Open Systems Interconnection. Seven layers, numbered from the bottom up.',2],['Encapsulation','Putting the message in envelopes, one for each layer below Application.',3],['Decapsulation','Opening the envelopes again, in the opposite order.',3]]);

/* ---------- activity ---------- */
LAB.model=['Which layer is it?','Pick the TCP/IP layer that each one belongs to.',(c,o)=>{
 const N=['Application','Transport','Internet','Link'],Q=[['MAC address',3,'It gets a message to the next device.'],['Port 443',1,'Ports say which program a message is for.'],['HTTP',0,'It’s what the browser and the website say to each other.'],['192.168.1.23',2,'IP addresses belong to the Internet layer.'],['Ethernet cable',3,'It carries the message to the next device.'],['UDP',1,'It does the same job as TCP, without the checking.'],['DNS question',0,'It’s a message from one program to another.'],['Router choosing the next step',2,'It decides by reading the IP address.']];
 let i=0,m='';
 const d=()=>{const end=i==Q.length;c.innerHTML=end?btn('ag','Start again','go'):`<h3>${Q[i][0]}</h3><div class="row">${N.map((n,k)=>`<button data-n="${k}">${n}</button>`).join('')}</div>`;
  o.innerHTML=`<h3>${end?'All done':`${i+1} of ${Q.length}`}</h3><p>${m||'Choose a layer.'}</p>`;
  if(end)$('ag').onclick=()=>{i=0;m='';d()};
  c.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const k=+b.dataset.n,q=Q[i];if(k==q[1]){m=`<b>${q[0]}: ${N[k]}.</b> ${q[2]}`;i++}else m=`Not ${N[k]}. Try again.`;d();(c.querySelector(`[data-n="${k}"]`)||$('ag')).focus()})};d()}];

/* ---------- pictures ---------- */
/* the layers, in the same colours as the envelopes in the packet panel */
const LAY=[['Application',RED,'#fff','HTTP, DNS, DHCP','The message'],['Transport',BLUE,BK,'TCP, UDP: port numbers','Port numbers'],['Internet',NAVY,'#fff','IP: IP addresses','IP addresses'],['Link',GOLD,BK,'Wi-Fi, cables: MAC addresses','MAC addresses']];
function tcpip(){
 paint('The TCP/IP model. From top to bottom: '+each(LAY,l=>l[0]+', '+l[3]+'. '),
 BG+tx(200,40,'TCP/IP model',22)+each(LAY,([n,f,t,q],i)=>rc(30,62+i*86,340,76,f,6)+tx(200,96+i*86,n,21,t)+tx(200,121+i*86,q,16,t,'middle',600)))}
function osi(){
 const O=['Application','Presentation','Session','Transport','Network','Data link','Physical'],of=[0,0,0,1,2,3,3];
 paint('The OSI model next to the TCP/IP model. OSI layers 7 Application, 6 Presentation and 5 Session are Application in TCP/IP. 4 Transport is Transport. 3 Network is Internet. 2 Data link and 1 Physical are Link.',
 BG+tx(108,36,'OSI',22)+tx(298,36,'TCP/IP',22)+each(O,(n,i)=>rc(14,52+i*52,188,46,LAY[of[i]][1],6)+tx(34,81+i*52,7-i,18,LAY[of[i]][2])+tx(54,81+i*52,n,17,LAY[of[i]][2],'start'))
 +each([[0,3],[3,1],[4,1],[5,2]],([a,n],i)=>rc(212,52+a*52,174,n*52-6,LAY[i][1],6)+tx(299,52+a*52+n*26+3,LAY[i][0],18,LAY[i][2])))}
/* down the laptop's layers, each adding an envelope, across to the server, and up again, each opening its own */
const WRT=18.4,WRY=[78,158,238,318];
function wrap(){
 paint('A message goes down the four layers of the laptop. Transport, Internet and Link each put an envelope round it. It crosses to the web server and goes up the same layers. Link, Internet and Transport each open their own envelope, and the message arrives.',
 BG+tx(76,26,'Your laptop',17)+tx(324,26,'Web server',17)+each(LAY,([n,f,,,q],i)=>rc(6,WRY[i]-38,388,76,f+'" opacity=".22',6)+tx(200,WRY[i]-2,n,18)+tx(200,WRY[i]+18,q,14,INK,'middle',600))
 +ln('M76 356V412H324V356',INK,6)+tx(200,436,'Wi-Fi, cables and routers',15)
 +`<g id="wr">${rc(-46,-34,92,68,GOLD,5,BK).replace('<rect','<rect id="w3"')+rc(-37,-26,74,52,NAVY,4,BK).replace('<rect','<rect id="w2"')+rc(-28,-18,56,36,BLUE,4,BK).replace('<rect','<rect id="w1"')+rc(-19,-10,38,20,RED,3,BK)}</g>`
 +`<g id="wa">${tx(200,470,'Each layer adds an envelope',17)}</g><g id="wb">${tx(200,470,'Each layer opens its own envelope',17)}</g>`,485);wrapAt()}
function wrapAt(){
 const{s,k}=clock(WRT),o=(id,v)=>$(id).style.opacity=v,
 y=78+80*(k(1.2,2)+k(3.4,4.2)+k(5.6,6.4))+94*k(7.8,8.5)-94*k(10.4,11.1)-80*(k(12.5,13.3)+k(14.7,15.5)+k(16.9,17.7));
 $('wr').setAttribute('transform',`translate(${76+248*k(8.5,10.4)},${y})`);
 o('w1',k(2.1,2.7)*(1-k(15.7,16.3)));o('w2',k(4.3,4.9)*(1-k(13.5,14.1)));o('w3',k(6.5,7.1)*(1-k(11.3,11.9)));
 o('wa',1-k(8.5,9));o('wb',k(10.4,10.9))}

Object.assign(SCENE,{tcpip,osi,wrap});
Object.assign(TL,{wrap:[WRT,wrapAt]});
