lesson('arp','ARP','Finding MAC from IP','Your laptop has an IP address, so it’s ready to go online. Say you want to open a website, and its IP address is 104.20.23.154. Where should the laptop send its message?\n\nFirst, it checks whether the website’s IP address is on your LAN. Every IP address on your LAN has the same network part, so the laptop compares the network part of the website’s IP address with its own.\n\nTo do that, it uses the subnet mask from DHCP, 255.255.255.0, which shows which part is the network. In binary, it’s 24 ones, then 8 zeros: the first 24 bits belong to the network, and the last 8 to the device. This is written /24 for short, as in 192.168.1.23/24.\n\nThe laptop lines up each IP address with the mask, bit by bit. Where the mask has a 1, the bit stays the same. Where the mask has a 0, the bit becomes 0. This is called bitwise AND.\n\n255 is eight ones, so that whole number stays the same. 0 is eight zeros, so that whole number becomes 0.\n\nSo 192.168.1.23 becomes 192.168.1.0. This is called the network address. It stands for the whole network, like a street name without a house number.\n\nWatch the laptop do this for the website, then for the printer on your LAN:',[
['Is it at home, or further away?','That gives the two network addresses: 192.168.1.0 for the laptop’s network and 104.20.23.0 for the website’s.\n\nThe two network addresses are different, like two different streets, so the website is outside your LAN. Anything outside goes to the gateway first, which is your router.\n\nThe printer’s IP address, 192.168.1.77, also gives 192.168.1.0. That’s the same network as the laptop, so the printer is on your LAN and the laptop can send straight to it. Messages inside the same LAN don’t go through the gateway. The router only gets involved when a message is going in or out of the LAN.\n\nThe first address, 192.168.1.0, is the network address, so it isn’t given to any device. The last one, 192.168.1.255, is for broadcasts. The router itself uses 192.168.1.1. That leaves 192.168.1.2 to 192.168.1.254 for the address pool.','laptop','',null,{'Subnet mask':'255.255.255.0, or /24','Send it to':GW+' (the router)'},undefined,'mask'],
['“Who has 192.168.1.1?”','Your laptop knows the gateway’s IP address, 192.168.1.1, because DHCP gave it that earlier. But that’s not enough to send the router a message.\n\nRemember the switch? Inside your LAN, messages are delivered by MAC address. So the laptop has to find out the router’s MAC address first.\n\nIt’s like knowing someone’s house number, but not their name. You call out: “Who lives at number 1?”\n\nThe laptop does the same. It broadcasts “Who has 192.168.1.1?” Every device gets it, but only the router replies, because that’s its IP address.\n\nThis is called ARP, short for Address Resolution Protocol. To resolve an address means to look it up: here, finding the MAC address that goes with an IP address.','laptop router','Who is .1?',one(L(LAP,ALL),['app','ARP request',[['Question','Who has '+GW+'?'],['Tell',ME]]]),{},'router phone','dhcp'],
['The router’s MAC address','The router replies with its MAC address. The laptop saves it in its ARP table, a list of IP addresses and the MAC address that goes with each one. It keeps the answer for a while, so it doesn’t have to ask every time. Now it can send things to the router.\n\nDon’t mix this up with the switch’s list, which shows which MAC address is on which port.','router laptop','That’s me',one(L(RT,LAP),['app','ARP reply',[['Answer',GW+' is at '+RT]]]),{'Remembered':GW+' is '+RT},undefined,'dhcp']],
'subnet',[['You open a website. Which device does your laptop hand the message to first?',['The website’s computer','Your router','Your phone'],1,'Anything for outside your home goes to the router first.'],
['Your laptop is 192.168.1.23. Which of these is also at home?',['192.168.2.23','104.20.23.154','192.168.1.77'],2,'It starts with the same three numbers: 192.168.1.']],
[['ip neigh','Lists the devices on your network that your laptop remembers'],['ip route get 1.1.1.1','Shows which way a message would go to reach that address']],
[['Network address','An IP address with the device’s own number changed to 0. It stands for the whole network, not one device.',0],['Bitwise AND','A way to combine two numbers, one bit at a time. Each result is 1 only if both bits are 1.',0],['ARP','Address Resolution Protocol. How a device finds the MAC address that goes with an IP address on the same network.'],['ARP table','A device’s own list of IP addresses and the MAC address that goes with each one.'],['IP address or MAC address?','The IP address says where the message is finally going. The MAC address says who carries it next.',1]]);

/* ---------- activity ---------- */
LAB.subnet=['At home or outside?','To a computer, an address is a row of ones and zeros, called bits. The highlighted ones are the network part, like a street name. If they match, both devices are on the same street. Move the slider to make the street part longer or shorter.',(c,o)=>{
 c.innerHTML=`<label for="dst">Where is it going?</label><div class="row"><input type="text" id="dst" value="192.168.1.77" inputmode="decimal" autocomplete="off"></div><label for="pf">Length of the network part: <b id="pfv">/24</b></label><input type="range" id="pf" min="8" max="30" value="24"><div class="row">${[['192.168.1.77','Printer'],['192.168.2.10','Office next door'],['104.20.23.154','example.com']].map(x=>`<button data-ip="${x[0]}">${x[1]}</button>`).join('')}</div>`;
 const bits=s=>s.split('.').map(x=>(+x).toString(2).padStart(8,'0')).join(''),show=(b,p)=>{let h='';for(let i=0;i<32;i++)h+=(i==0?'<b>':'')+b[i]+(i==p-1?'</b>':'')+(i%8==7&&i<31?(i<p-1?'.':'.<wbr>'):'');return h};
 const d=()=>{const s=$('dst').value.trim(),p=+$('pf').value;$('pfv').textContent='/'+p;
 if(!/^\d{1,3}(\.\d{1,3}){3}$/.test(s)||s.split('.').some(x=>+x>255)){o.innerHTML='<h3>Not an IPv4 address yet</h3><p>Use four numbers from 0 to 255, separated by dots.</p>';return}
 const a=bits(ME),b=bits(s),same=a.slice(0,p)==b.slice(0,p);
 o.innerHTML=`<h3>${same?'Same network: send it straight there':'Somewhere else: send it to the router'}</h3><p>Laptop, ${ME}</p><p class="bits">${show(a,p)}</p><p>Going to ${esc(s)}</p><p class="bits">${show(b,p)}</p><p>/${p} means the first ${p} bits are the network part. That leaves room for ${(2**(32-p)-2).toLocaleString('en-GB')} devices.</p>`};
 $('dst').oninput=$('pf').oninput=d;c.querySelectorAll('[data-ip]').forEach(b=>b.onclick=()=>{$('dst').value=b.dataset.ip;d()});d()}];

/* ---------- pictures ---------- */
/* the subnet mask is compared (AND) with the laptop's address, then with the website's, bit by bit */
const MKT=54.4,
 /* the three bit-by-bit parts, in maskAt's seconds, play at half speed */
 mkwarp=t=>{for(const[a,b]of[[5.4,10.4],[18.6,22.1],[33.8,37.3]]){if(t<a)return t;if(t<2*b-a)return a+(t-a)/2;t-=b-a}return t};
const mkx=i=>10+i*126,mkb=n=>mkx(n>>3)+56+(n%8-3.5)*13.6;/* left edge of tile i, middle of bit n */
function mask(){
 const bin=ip=>ip.split('.').map(n=>(+n).toString(2).padStart(8,'0')).join(''),
  /* the same four numbers in decimal and in bits */
  nums=(c,ip,y,f)=>`<g id="${c}t">${each(ip.split('.'),(n,i)=>`<text x="${mkx(i)+56}" y="${y}" style="font-size:28px;font-weight:800;fill:${f};text-anchor:middle">${n}</text>`)}</g><g id="${c}g">${each([...bin(ip)],(b,n)=>`<text class="${c}b" x="${mkb(n)}" style="font:700 16px ui-monospace,monospace;fill:${f};text-anchor:middle">${b}</text>`)}</g>`,
  dots=y=>loop(3,i=>ci(mkx(i)+119,y+33,3,INK)),
  /* the laptop is green and the website blue, from the IP to the network address */
  addr=(c,ip,y,f,who,t=BK)=>`<g id="${c}r">${lt(10,y-10,who+'’s IP',20)+loop(4,i=>rc(mkx(i),y,112,66,f,8,INK,2))+dots(y)+nums(c,ip,y+31,t)}</g>`,
  res=(c,ip,y,f,who,t=BK)=>`<g id="${c}r"><g id="${c}1">${lt(10,y-10,'AND operation result',20)}</g><g id="${c}2">${lt(10,y-10,who+'’s network',20)}</g>${loop(4,i=>rc(mkx(i),y,112,66,'var(--bg)',8,INK,2))+dots(y)}<clipPath id="${c}c"><rect y="${y}" height="66" width="0"/></clipPath><g clip-path="url(#${c}c)">${loop(4,i=>rc(mkx(i),y,112,66,f,8))}</g>${nums(c,ip,y+31,t)}</g>`;
 paint('The laptop’s address, 192.168.1.23, turns into binary, with the subnet mask, 255.255.255.0, under it. They are compared one bit at a time, and the result is written on a new line. Where the mask has a 1, the bit stays the same. Where it has a 0, the bit becomes 0. The result is the address of the laptop’s network, 192.168.1.0, which moves up to replace the laptop’s address. Then the same happens to the website’s address, 104.20.23.154, which gives 104.20.23.0. The mask disappears. The two network addresses are different, so a message for the website goes to the gateway. Next, the printer’s address, 192.168.1.77, gives 192.168.1.0. That’s the same network as the laptop, so a message for the printer goes straight to it.',
  BG+'<g id="mkv">'+addr('mka',ME,34,GREEN,'Your laptop')+addr('mkw',WEB,152,NAVY,'The website','#fff')+addr('mki','192.168.1.77',152,GREEN,'The printer')
  +`<g id="mk">${lt(10,-10,'Subnet mask',20)+slab(4,0,502,60,DK,10,4,6)+nums('mkm','255.255.255.0',30,'#fff')+loop(3,i=>ci(mkx(i)+119,30,3,'#fff'))}</g>`
  +res('mkp','192.168.1.0',228,GREEN,'Your laptop')+res('mkq','104.20.23.0',346,NAVY,'The website','#fff')+res('mkj','192.168.1.0',346,GREEN,'The printer')
  +`<rect id="mkh" width="13.6" height="258" rx="3" fill="${GOLD}" fill-opacity=".12" stroke="${GOLD}" stroke-width="1.5"/>`
  +`<g id="mky">${rc(10,240,490,64,RED,10)+tx(255,266,'They’re in different networks,',21,'#fff')+tx(255,291,'so it goes to the gateway',21,'#fff')}</g><g id="mkz">${rc(10,240,490,64,NAVY,10)+tx(255,266,'They’re in the same network,',21,'#fff')+tx(255,291,'so it goes straight to the printer',21,'#fff')}</g></g>`,424,0,510);maskAt()}
/* first the laptop, then the website, which is outside the LAN, then the printer, which is on it: the address turns into bits, the mask goes over them, the result fills in below, turns into decimal and moves up to take the address's place */
function maskAt(){
 const{s,k}=clock(MKT,mkwarp),o=(id,v)=>$(id).style.opacity=v,up=(id,y)=>$(id).setAttribute('transform',`translate(0,${y})`),h=$('mkh'),my=134+118*k(14.4,15.2),
 /* y is where the bits sit under the decimals; without the decimals they move to the middle, and so do the decimals without the bits */
 set=(c,y,bin,only)=>{o(c+'g',bin);up(c+'g',y-13*only);o(c+'t',1-only);up(c+'t',11*(1-bin))};
 /* keeps whatever is showing in the middle */
 up('mkv',157-47*k(1.1,1.8)-50*k(4.6,5.2)+50*k(13.2,14.2)-59*k(14.4,15.2)-50*k(17.9,18.5)+54*k(24.6,25.6)-4*k(30,30.8)-50*k(33,33.7)+54*k(39.8,40.8));
 up('mk',my);/* the mask fades while the result passes over it */o('mk',k(1.4,1.9)*(1-k(24.6,25.1)+k(30.8,31.3)-k(39.8,40.3))*(1-.88*(k(13,13.4)-k(14,14.4))));h.style.opacity=0;
 set('mka',89,k(2.9,3.5),k(4,4.6));o('mkar',1-k(13.2,13.7));
 set('mkw',207,k(16.4,17),k(17.2,17.8));o('mkwr',k(15.2,15.7)*(1-k(24.6,25.1)));
 set('mki',207,k(31.6,32.2),k(32.4,33));o('mkir',k(30,30.5)*(1-k(39.8,40.3)));
 o('mky',k(26.2,26.6)*(1-k(29.2,29.7)));o('mkz',k(41.2,41.6));
 set('mkm',50,k(2.9,3.5),k(4,4.6));/* the mask stays in binary */
 const res=(c,y,from,a,b,back,go,out=99)=>{
  const n=Math.max(0,Math.min(32,Math.floor((s-a)/(b-a)*32))),d=k(back,back+.6);
  o(c+'r',k(from,from+.5)*(1-k(out,out+.5)));up(c+'r',-194*k(go,go+1));set(c,y,1-k(back+1.4,back+1.9),1-d);o(c+1,1-d);o(c+2,d);
  map.querySelectorAll('.'+c+'b').forEach((e,i)=>e.style.opacity=+(i<n));
  $(c+'c').firstChild.setAttribute('width',n==32?510:n?mkb(n-1)+6.8:0);
  /* one tall box round the column, from the top of the address's boxes to the bottom of the result's */
  if(s>=a&&s<b){h.setAttribute('x',mkb(n)-6.8);h.setAttribute('y',y-248);h.style.opacity=1}};
 res('mkp',283,4.7,5.4,10.4,10.9,13.2);res('mkq',401,18,18.6,22.1,22.6,24.6,29.2);res('mkj',401,33.1,33.8,37.3,37.8,39.8)}

Object.assign(SCENE,{mask});
Object.assign(TL,{mask:[MKT,maskAt]});
