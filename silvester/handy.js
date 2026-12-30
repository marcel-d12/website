var iu=["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt"],ra=new TextEncoder,su=new TextDecoder,$s=(i=10)=>Array.from(crypto.getRandomValues(new Uint8Array(i)),e=>"abcdefghijkmnpqrstuvwxyz23456789"[e%32]).join("");var yl=class{constructor(e,t,n,s){Object.assign(this,{url:e,thema:t,an:n,status:s,offen:!1,warte:500,zu:!1}),this.verbinde()}verbinde(){if(this.zu)return;clearTimeout(this.neu),this.puffer=new Uint8Array(0);let e;try{e=new WebSocket(this.url,"mqtt")}catch{this.spaeter();return}this.w=e,e.binaryType="arraybuffer",this.wache=setTimeout(()=>{this.offen||e.close()},8e3),e.onopen=()=>{let t=this.text("ohs"+$s(14));e.send(this.paket(16,[...this.text("MQTT"),4,2,0,25,...t]))},e.onmessage=t=>{this.w===e&&this.lies(new Uint8Array(t.data))},e.onclose=()=>{this.w===e&&(this.w=null,this.aus(),this.spaeter())},e.onerror=()=>{}}spaeter(){this.zu||(clearTimeout(this.neu),this.neu=setTimeout(()=>this.verbinde(),this.warte),this.warte=Math.min(8e3,this.warte*1.7))}aus(){clearInterval(this.puls),clearTimeout(this.wache),this.offen&&(this.offen=!1,this.status())}text(e){let t=ra.encode(e);return[t.length>>8,t.length&255,...t]}paket(e,t){let n=[],s=t.length;do{let a=s%128;s=Math.floor(s/128),s&&(a|=128),n.push(a)}while(s);let r=new Uint8Array(1+n.length+t.length);return r[0]=e,r.set(n,1),r.set(t,1+n.length),r}lies(e){let t=new Uint8Array(this.puffer.length+e.length);t.set(this.puffer),t.set(e,this.puffer.length);let n=0;for(;!(t.length-n<2);){let s=0,r=1,a=n+1,o;do{if(a>=t.length){this.puffer=t.slice(n);return}o=t[a++],s+=(o&127)*r,r*=128}while(o&128);if(t.length<a+s)break;this.nimm(t[n]>>4,t.subarray(a,a+s)),n=a+s}this.puffer=t.slice(n)}nimm(e,t){if(this.zuletzt=Date.now(),e===2){if(t[1]!==0){this.w?.close();return}clearTimeout(this.wache),this.warte=500,this.offen=!0,this.w.send(this.paket(130,[0,1,...this.text(this.thema),0])),clearInterval(this.puls),this.puls=setInterval(()=>{Date.now()-this.zuletzt>24e3?this.w?.close():this.w?.send(new Uint8Array([192,0]))},9e3),this.status()}else if(e===3){let n=t[0]<<8|t[1];this.an(t.slice(2+n))}}sende(e,t){if(!this.offen||this.w?.readyState!==1)return!1;let n=this.text(e),s=new Uint8Array(n.length+t.length);return s.set(n),s.set(t,n.length),this.w.send(this.paket(48,s)),!0}schliess(){this.zu=!0,clearTimeout(this.neu),clearInterval(this.puls),clearTimeout(this.wache),this.w?.close()}};async function ru(i){let e=await crypto.subtle.importKey("raw",ra.encode("obsthof-"+i),"PBKDF2",!1,["deriveBits"]),t=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:ra.encode("silvester-2026"),iterations:6e4},e,384));return{key:await crypto.subtle.importKey("raw",t.slice(0,32),"AES-GCM",!1,["encrypt","decrypt"]),thema:"ohs26/"+Array.from(t.slice(32),n=>n.toString(16).padStart(2,"0")).join("")}}async function au(i,e,t,n){let{key:s,thema:r}=await ru(i),a=$s(8),o=new Map,l=0,c=[],h=async d=>{try{let u=JSON.parse(su.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:d.slice(0,12)},s,d.slice(12)))),g=o.get(u.v)||new Set;if(g.has(u.n))return;if(g.add(u.n),g.size>400){for(let v of g)if(g.delete(v),g.size<200)break}o.set(u.v,g),t(u.d,u.v)}catch{}},f=()=>n(c.some(d=>d.offen),c.filter(d=>d.offen).length);return c=iu.map(d=>new yl(d,r+e,h,f)),{async sende(d,u){let g=crypto.getRandomValues(new Uint8Array(12)),v=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:g},s,ra.encode(JSON.stringify({v:a,n:++l,d:u})))),m=new Uint8Array(12+v.length);return m.set(g),m.set(v,12),c.map(p=>p.sende(r+d,m)).some(Boolean)},wecke(){c.forEach(d=>{!d.offen&&!d.zu&&(d.warte=500,d.w||d.verbinde())})},schliess(){c.forEach(d=>d.schliess())}}}async function xh({code:i,pid:e,person:t,sicht:n,direkt:s,status:r}){let a=$s(8),o=new Map,l=0,c=0,h=0,f=!1,d=()=>r(f&&Date.now()-h<9e3),u=await au(i,"/h/"+e,p=>{if(h=Date.now(),d(),p.t==="ok")o.delete(p.n);else if(p.t==="direkt")s(p.d);else if(p.t==="sicht"&&p.rev>=c){if(p.rev===c)return;c=p.rev,n(p.d)}},p=>{f=p,p&&g(),d()}),g=()=>u.sende("/l",{t:"puls",pid:e,sitzung:a,rev:c,person:t()}),v=setInterval(()=>{g(),d()},3e3),m=setInterval(()=>{for(let[p,y]of o)Date.now()-y.zeit>1200&&(y.zeit=Date.now(),u.sende("/l",{t:"tun",pid:e,sitzung:a,n:p,d:y.d}))},400);return document.addEventListener("visibilitychange",()=>{document.hidden||(u.wecke(),g())}),{tun(p){let y=++l;o.set(y,{d:p,zeit:Date.now()}),u.sende("/l",{t:"tun",pid:e,sitzung:a,n:y,d:p})},fluechtig(p){u.sende("/l",{t:"fluechtig",pid:e,sitzung:a,d:p})},puls:g,schliess(){clearInterval(v),clearInterval(m),u.schliess()}}}var Ws={an:!0,ctx:null,aus:null,start(){let i=window.AudioContext||window.webkitAudioContext;if(i){if(!this.ctx){this.ctx=new i,this.aus=this.ctx.createGain();let e=this.ctx.createDynamicsCompressor();this.aus.connect(e).connect(this.ctx.destination)}this.aus.gain.value=this.an?.8:0,this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{})}},schalte(){return this.an=!this.an,this.start(),this.an},ton(i,e=.12,{typ:t="sine",laut:n=.2,wann:s=0,zu:r=i}={}){if(!this.ctx||!this.an)return;let a=this.ctx.currentTime+s,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type=t,o.frequency.setValueAtTime(i,a),o.frequency.exponentialRampToValueAtTime(Math.max(20,r),a+e),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(n,a+.012),l.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(l).connect(this.aus),o.start(a),o.stop(a+e+.02)},rausch(i,e,t,n=0){if(!this.ctx||!this.an)return;let s=this.ctx.currentTime+n,r=Math.floor(this.ctx.sampleRate*i),a=this.ctx.createBuffer(1,r,this.ctx.sampleRate),o=a.getChannelData(0);for(let f=0;f<r;f++)o[f]=(Math.random()*2-1)*(1-f/r)**2.5;let l=this.ctx.createBufferSource(),c=this.ctx.createBiquadFilter(),h=this.ctx.createGain();l.buffer=a,c.type="lowpass",c.frequency.value=t,h.gain.value=e,l.connect(c).connect(h).connect(this.aus),l.start(s)},klick(){this.ton(900,.04,{typ:"square",laut:.05,zu:500})},tick(i){this.ton(i?1500:1e3,.035,{typ:"triangle",laut:i?.16:.08})},gut(){[523,659,784,1047].forEach((i,e)=>this.ton(i,.18,{typ:"triangle",laut:.24,wann:e*.07}))},falsch(){this.ton(196,.5,{typ:"sawtooth",laut:.2,zu:80}),this.ton(147,.5,{typ:"sawtooth",laut:.16,zu:60})},buzz(){this.ton(330,.16,{typ:"square",laut:.18}),this.ton(660,.34,{typ:"square",laut:.14,wann:.09})},dazu(){this.ton(440,.1,{typ:"triangle"}),this.ton(660,.16,{typ:"triangle",wann:.08})},wusch(){this.rausch(.35,.18,2400)},trommel(i=1.6){for(let e=0;e<i;e+=.06)this.rausch(.05,.05+.18*e/i,900+900*e/i,e)},sieg(){[523,523,659,784,659,784,1047].forEach((i,e)=>{this.ton(i,e===6?.8:.18,{typ:"triangle",laut:.26,wann:e*.15}),this.ton(i/2,e===6?.8:.18,{typ:"sawtooth",laut:.07,wann:e*.15})})},peng(i=.35){this.rausch(.7,i,500+Math.random()*700),this.rausch(.5,i*.35,6e3,.12)}};var ji=(i,e,t=0,n=1)=>`<path transform="translate(${i} ${e}) rotate(${t}) scale(${n})" d="M0 0C6-22 34-32 58-22C48 2 22 12 0 0Z" fill="#3fae52" stroke="#1c6b34" stroke-width="4"/><path transform="translate(${i} ${e}) rotate(${t}) scale(${n})" d="M4-2Q26-14 46-18" fill="none" stroke="#1c6b34" stroke-width="3"/>`,Ml=i=>`<path d="${i}" fill="none" stroke="#6b4226" stroke-width="9" stroke-linecap="round"/>`,qs={apfel:{name:"Apfel",farbe:"#ff4254",dunkel:"#a80f2c",k:"M100 62C122 40 178 44 182 98C186 148 142 188 120 186C110 185 108 180 100 180C92 180 90 185 80 186C58 188 14 148 18 98C22 44 78 40 100 62Z",oben:Ml("M100 62Q98 38 110 22")+ji(104,44,0,.95),y:0},orange:{name:"Orange",farbe:"#ff9a2e",dunkel:"#c45a00",k:"M100 34A78 78 0 1 1 99.900 34Z",oben:ji(100,38,-8,1)+'<g fill="#c45a00" opacity=".45"><circle cx="46" cy="138" r="3.500"/><circle cx="60" cy="160" r="3.500"/><circle cx="150" cy="150" r="3.500"/><circle cx="160" cy="126" r="3.500"/><circle cx="138" cy="170" r="3.500"/><circle cx="38" cy="112" r="3"/></g>',y:2},zitrone:{name:"Zitrone",farbe:"#ffdc33",dunkel:"#c79a00",k:"M100 36C142 34 168 66 172 96C184 102 192 112 186 122C180 130 168 128 162 138C146 170 122 180 96 180C56 180 32 154 28 124C16 118 8 108 14 98C20 90 32 92 38 82C50 52 72 38 100 36Z",oben:ji(112,40,-14,.9),y:2},limette:{name:"Limette",farbe:"#45d16c",dunkel:"#128040",k:"M100 34A78 76 0 1 1 99.900 34Z",oben:'<path d="M88 36q12 12 24 0l-4-12h-16Z" fill="#6b4226"/>'+ji(106,30,12,.85)+'<g fill="none" stroke="#b7ffca" stroke-width="5" stroke-linecap="round" opacity=".55"><path d="M42 78Q28 108 40 138"/></g>',y:2},blaubeere:{name:"Blaubeere",farbe:"#4a93ff",dunkel:"#1746a8",k:"M100 38A76 74 0 1 1 99.900 38Z",oben:'<path d="M62 50L70 22L88 36L100 14L112 36L130 22L138 50Q100 72 62 50Z" fill="#1c4fb8" stroke="#12347d" stroke-width="5" stroke-linejoin="round"/>',y:6},pflaume:{name:"Pflaume",farbe:"#a767ff",dunkel:"#5a22ad",k:"M100 30C150 26 178 72 172 118C166 162 134 186 100 186C66 186 34 162 28 118C22 72 50 26 100 30Z",oben:Ml("M100 32Q96 20 104 8")+ji(102,26,10,.85)+'<path d="M100 34Q74 70 82 74" fill="none" stroke="#5a22ad" stroke-width="5" opacity=".6"/>',y:4},himbeere:{name:"Himbeere",farbe:"#ff64b4",dunkel:"#b01468",k:"M100 48C140 34 178 58 172 104C166 150 128 190 100 190C72 190 34 150 28 104C22 58 60 34 100 48Z",oben:'<path d="M100 52L58 58L74 38L52 20L88 26L100 6L112 26L148 20L126 38L142 58Z" fill="#3fae52" stroke="#1c6b34" stroke-width="5" stroke-linejoin="round"/><g fill="none" stroke="#b01468" stroke-width="4" opacity=".5"><path d="M40 92a16 16 0 0 1 24-8M34 128a16 16 0 0 1 20-14M58 160a16 16 0 0 1 18-14M136 84a16 16 0 0 1 24 8M146 114a16 16 0 0 1 20 12M124 148a16 16 0 0 1 20 10"/></g>',y:6},birne:{name:"Birne",farbe:"#c5e34f",dunkel:"#7a9a10",k:"M100 28C126 28 132 54 138 78C146 100 176 112 172 146C168 176 134 188 100 188C66 188 32 176 28 146C24 112 54 100 62 78C68 54 74 28 100 28Z",oben:Ml("M100 30Q98 16 108 6")+ji(104,20,14,.8),y:18}},aa=Object.entries(qs).map(([i,e])=>({id:i,name:e.name,farbe:e.farbe})),vh=i=>(qs[i]||qs.apfel).farbe,ou=0;function oa(i,e="normal"){let t=qs[i]||qs.apfel,n="o"+ ++ou,s=104+t.y,r=o=>({froh:`<path d="M${o-14} ${s+3}Q${o} ${s-17} ${o+14} ${s+3}" fill="none" stroke="#1a1330" stroke-width="8" stroke-linecap="round"/>`,traurig:`<ellipse cx="${o}" cy="${s}" rx="15" ry="16" fill="#fff"/><circle cx="${o}" cy="${s+6}" r="8" fill="#1a1330"/><path d="M${o-18} ${s-(o<100?12:22)}L${o+18} ${s-(o<100?22:12)}" stroke="#1a1330" stroke-width="7" stroke-linecap="round"/>`,buzz:`<circle cx="${o}" cy="${s-2}" r="20" fill="#fff"/><circle cx="${o}" cy="${s-2}" r="8" fill="#1a1330"/>`,denkt:`<ellipse cx="${o}" cy="${s}" rx="15" ry="17" fill="#fff"/><circle cx="${o+5}" cy="${s-8}" r="8" fill="#1a1330"/>`})[e]||`<ellipse cx="${o}" cy="${s}" rx="15" ry="17" fill="#fff"/><circle cx="${o+2}" cy="${s+1}" r="8.500" fill="#1a1330"/><circle cx="${o+5}" cy="${s-3}" r="3" fill="#fff"/>`,a={froh:`<path d="M74 ${s+22}Q100 ${s+30} 126 ${s+22}Q122 ${s+58} 100 ${s+58}Q78 ${s+58} 74 ${s+22}Z" fill="#5c0f2a" stroke="#1a1330" stroke-width="5" stroke-linejoin="round"/><path d="M86 ${s+51}Q100 ${s+38} 114 ${s+51}Q100 ${s+60} 86 ${s+51}Z" fill="#ff7b93"/>`,traurig:`<path d="M80 ${s+44}Q100 ${s+24} 120 ${s+44}" fill="none" stroke="#1a1330" stroke-width="7" stroke-linecap="round"/><path d="M54 ${s+18}q-8 14 0 18q8-4 0-18Z" fill="#7fd0ff"/>`,buzz:`<ellipse cx="100" cy="${s+40}" rx="14" ry="17" fill="#5c0f2a" stroke="#1a1330" stroke-width="5"/>`,denkt:`<path d="M88 ${s+38}Q102 ${s+32} 114 ${s+36}" fill="none" stroke="#1a1330" stroke-width="7" stroke-linecap="round"/>`}[e]||`<path d="M80 ${s+28}Q100 ${s+46} 120 ${s+28}" fill="none" stroke="#1a1330" stroke-width="7" stroke-linecap="round"/>`;return`<svg class="obst" viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="${n}" cx=".34" cy=".26" r=".95"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".25" stop-color="#fff" stop-opacity=".12"/><stop offset=".6" stop-color="${t.dunkel}" stop-opacity="0"/><stop offset="1" stop-color="${t.dunkel}" stop-opacity=".95"/></radialGradient></defs>
    <path d="${t.k}" fill="${t.farbe}"/><path d="${t.k}" fill="url(#${n})" stroke="${t.dunkel}" stroke-width="5"/>${t.oben}${r(74)}${r(126)}${a}</svg>`}var Ii='fill="var(--c)"',je="#141a2b",_t=`stroke="${je}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`,fi=(i,e="")=>`<path d="${i}" ${Ii} ${_t} ${e}/><path d="${i}" fill="url(#mg)"/>`,bh={eule:`${fi("M52 96Q46 48 84 54Q116 26 150 26T216 54Q254 48 248 96Q262 262 150 268Q38 262 52 96Z")}<path d="M54 160Q14 176 30 236Q62 232 74 206ZM246 160Q286 176 270 236Q238 232 226 206Z" ${Ii} ${_t}/><path d="M54 160Q14 176 30 236Q62 232 74 206ZM246 160Q286 176 270 236Q238 232 226 206Z" fill="#000" opacity=".12"/>
    <circle cx="106" cy="112" r="44" fill="#fff" ${_t}/><circle cx="194" cy="112" r="44" fill="#fff" ${_t}/><circle cx="118" cy="116" r="21" fill="${je}"/><circle cx="182" cy="116" r="21" fill="${je}"/><circle cx="125" cy="108" r="7" fill="#fff"/><circle cx="189" cy="108" r="7" fill="#fff"/><path d="M58 74L134 92M242 74L166 92" stroke="${je}" stroke-width="13" stroke-linecap="round"/><path d="M128 146Q150 128 172 146Q166 176 150 180Q134 176 128 146Z" fill="#ffb020" ${_t}/><path d="M112 206q12 14 24 0M164 206q12 14 24 0M138 228q12 14 24 0" fill="none" stroke="#000" opacity=".28" stroke-width="7" stroke-linecap="round"/><path d="M104 266v14h28v-12M168 268v12h28v-14" fill="#ffb020" ${_t}/>`,oger:`<path d="M70 100Q38 92 30 58Q22 46 36 40Q52 38 54 56Q74 62 92 84ZM230 100Q262 92 270 58Q278 46 264 40Q248 38 246 56Q226 62 208 84Z" ${Ii} ${_t}/><path d="M50 250Q60 212 110 214H190Q240 212 250 250V290H50Z" fill="#e8dfc4" ${_t}/><path d="M92 222L112 290M208 222L188 290" stroke="#6b4a2a" stroke-width="20"/>${fi("M66 124Q66 44 150 44T234 124Q252 180 226 210Q196 240 150 240T74 210Q48 180 66 124Z")}
    <path d="M86 112Q104 92 130 108M214 112Q196 92 170 108" fill="none" stroke="#4a3516" stroke-width="12" stroke-linecap="round"/><ellipse cx="110" cy="132" rx="19" ry="16" fill="#fff" stroke="${je}" stroke-width="5"/><ellipse cx="190" cy="132" rx="19" ry="16" fill="#fff" stroke="${je}" stroke-width="5"/><circle cx="114" cy="133" r="9" fill="#6b3e16"/><circle cx="186" cy="133" r="9" fill="#6b3e16"/><circle cx="114" cy="133" r="4" fill="#000"/><circle cx="186" cy="133" r="4" fill="#000"/><path d="M134 146Q118 178 138 178Q150 186 162 178Q182 178 166 146" fill="#000" fill-opacity=".09" stroke="${je}" stroke-width="5" stroke-linecap="round"/><path d="M96 196Q150 232 206 192Q176 208 150 206T96 196Z" fill="#5c1c22" stroke="${je}" stroke-width="5" stroke-linejoin="round"/><path d="M118 205l60-2-6 8q-26 6-50 0Z" fill="#fff6d8"/>`,kleid:`<path d="M106 26V62M194 26V62" stroke="${je}" stroke-width="9"/>${fi("M100 58Q150 76 200 58L228 92L204 122L200 154Q236 214 238 278Q150 298 62 278Q64 214 100 154L96 122L72 92Z")}<path d="M99 142Q150 158 201 142L204 166Q150 180 96 166ZM84 192Q150 212 216 192L223 214Q150 234 77 214ZM70 240Q150 262 230 240L236 262Q150 284 64 262ZM100 58Q150 76 200 58L208 78Q150 98 92 78Z" fill="#171310"/><path d="M99 152q8 8 16 2t16 4 18 2 18-2 16-4 16-2M82 202q12 8 22 4t22 6 24 2 24-2 22-6 22-4M68 251q14 8 26 4t26 6 30 2 30-2 26-6 26-4M98 68q12 8 24 6t28 5 28-5 24-6" fill="none" stroke="#8d7a55" stroke-width="3" opacity=".9"/><text x="34" y="60" font-family="Titel" font-size="54" font-weight="800" fill="${je}" opacity=".5">?</text><text x="244" y="180" font-family="Titel" font-size="54" font-weight="800" fill="${je}" opacity=".5">?</text>`,bohne:`${fi("M206 138h34q16 0 16 18v64q0 18-16 18h-34Z")}${fi("M70 118Q70 36 144 36T218 118V256Q218 274 200 274H176Q160 274 160 258V240H130V258Q130 274 114 274H88Q70 274 70 256Z")}<path d="M70 176V256Q70 274 88 274H114Q130 274 130 258V240H160V258Q160 274 176 274H200Q218 274 218 256V200Q150 236 70 176Z" fill="#000" opacity=".2"/><path d="M66 92Q66 68 92 68H156Q184 68 184 98T156 128H92Q66 128 66 104Z" fill="#7fc4dc" ${_t}/><path d="M88 82h62q18 0 18 14-40 10-86 0 0-10 6-14Z" fill="#e6fbff"/>`,holz:`<path d="M224 126L252 30Q262 14 276 26Q286 36 278 50L238 146Z" fill="#c3c8d2" ${_t}/>${fi("M88 46Q150 20 212 46L216 232Q150 256 84 232Z")}<ellipse cx="150" cy="44" rx="62" ry="20" fill="#ece6da" ${_t}/><ellipse cx="150" cy="44" rx="40" ry="11" fill="none" stroke="#a39c8e" stroke-width="3"/><ellipse cx="150" cy="44" rx="20" ry="5" fill="none" stroke="#a39c8e" stroke-width="3"/><path d="M102 76v130M198 72v60M196 160v58M114 218v-24" stroke="#000" stroke-width="4" opacity=".22" stroke-linecap="round"/>
    <circle cx="122" cy="106" r="26" fill="#fff" stroke="${je}" stroke-width="5"/><circle cx="178" cy="106" r="26" fill="#fff" stroke="${je}" stroke-width="5"/><circle cx="124" cy="108" r="12" fill="${je}"/><circle cx="176" cy="108" r="12" fill="${je}"/><circle cx="128" cy="103" r="4" fill="#fff"/><circle cx="180" cy="103" r="4" fill="#fff"/><path d="M146 122Q138 152 150 154T156 122" fill="#000" fill-opacity=".12" stroke="${je}" stroke-width="5" stroke-linecap="round"/><path d="M114 176Q150 200 186 176" fill="none" stroke="${je}" stroke-width="8" stroke-linecap="round"/><path d="M84 158Q44 172 40 214M216 156Q250 158 246 122" fill="none" stroke="${je}" stroke-width="24" stroke-linecap="round"/><path d="M84 158Q44 172 40 214M216 156Q250 158 246 122" fill="none" stroke="var(--c)" stroke-width="13" stroke-linecap="round"/><path d="M116 242v36h-22M184 242v36h22" fill="none" stroke="${je}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`,hecke:`<path d="M0 300V96q16-30 44-14 14-34 48-18 22-30 56-10 30-28 58 0 34-18 50 12 32-8 44 24V300Z" fill="#3f8f3a" ${_t}/>${fi("M104 168Q92 60 150 58T198 168L204 190Q206 226 176 232L172 262H122V234Q96 216 104 168Z")}<path d="M76 300Q78 262 122 256H174Q220 262 224 300Z" fill="#fff" ${_t}/><path d="M106 150q-20-4-20 16t22 16" ${Ii} ${_t}/><path d="M126 60q4-22 24-20M144 58q8-20 24-12" fill="none" stroke="${je}" stroke-width="5" stroke-linecap="round"/><path d="M110 118l-10 10 12 2-10 10 12 4" fill="none" stroke="${je}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M126 196Q132 172 168 174T204 194Q206 224 170 226T126 196Z" fill="#c9b183" ${_t}/><path d="M140 206q26 8 52-2" fill="none" stroke="${je}" stroke-width="5" stroke-linecap="round"/><circle cx="142" cy="130" r="22" fill="#fff" stroke="${je}" stroke-width="5"/><circle cx="184" cy="130" r="22" fill="#fff" stroke="${je}" stroke-width="5"/><circle cx="146" cy="130" r="5" fill="${je}"/><circle cx="184" cy="130" r="5" fill="${je}"/><ellipse cx="168" cy="156" rx="17" ry="12" ${Ii} stroke="${je}" stroke-width="5"/>
    <path d="M0 300V120q24-22 40 6 28-8 32 24 26 4 18 34 20 18 2 40 14 22-6 36 8 22-8 40ZM300 300V110q-24-18-36 10-28-4-30 26-26 6-16 34-18 18 0 38-12 24 6 38-6 24 8 44Z" fill="#56ad4a" ${_t}/><path d="M22 168l10 10M44 206l12-8M26 246l12 8M58 256l10-10M272 158l-10 10M254 200l-12-8M276 236l-12 8M240 254l-10-10" stroke="#2f6e2b" stroke-width="7" stroke-linecap="round"/>`,toertchen:`<path d="M0 128h70v14H0Z" fill="#ff4254"/><path d="M0 142h70v14H0Z" fill="#ff9d2e"/><path d="M0 156h70v14H0Z" fill="#ffe14a"/><path d="M0 170h70v14H0Z" fill="#45d16c"/><path d="M0 184h70v14H0Z" fill="#4a93ff"/><path d="M0 198h70v14H0Z" fill="#a767ff"/><path d="M60 186Q34 180 30 156" fill="none" stroke="${je}" stroke-width="24" stroke-linecap="round"/><path d="M60 186Q34 180 30 156" fill="none" stroke="#a9afba" stroke-width="13" stroke-linecap="round"/><path d="M82 226v26h22v-22M128 230v22h22v-22M186 230v22h22v-22M232 226v26h22v-26" fill="#a9afba" ${_t}/><rect x="58" y="86" width="176" height="150" rx="24" fill="#f2cf94" ${_t}/><rect x="74" y="102" width="144" height="118" rx="18" ${Ii} stroke="${je}" stroke-width="4"/><rect x="74" y="102" width="144" height="118" rx="18" fill="url(#mg)"/>
    <path d="M94 122l8 4M122 116l2 9M150 124l9-3M108 148l3 9M138 150l8 4M92 178l9-2M120 184l4 8M148 178l8-4M104 206l8-2M140 206l7 4M180 118l6 6" stroke="#d3164f" stroke-width="7" stroke-linecap="round"/><path d="M168 156L176 128 200 146H234L258 128 268 158Q282 190 262 212 240 230 200 226 164 218 162 190Z" fill="#a9afba" ${_t}/><circle cx="194" cy="178" r="9" fill="${je}"/><circle cx="240" cy="178" r="9" fill="${je}"/><circle cx="197" cy="175" r="3" fill="#fff"/><circle cx="243" cy="175" r="3" fill="#fff"/><path d="M200 200q8 10 17 0 9 10 17 0" fill="none" stroke="${je}" stroke-width="5" stroke-linecap="round"/><ellipse cx="180" cy="196" rx="9" ry="6" fill="#ff9db4"/><ellipse cx="254" cy="196" rx="9" ry="6" fill="#ff9db4"/><path d="M40 60l4 10 10 4-10 4-4 10-4-10-10-4 10-4ZM252 56l4 10 10 4-10 4-4 10-4-10-10-4 10-4ZM140 34l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#fff" stroke="${je}" stroke-width="3"/>`,feuerhund:`<path d="M0 0h300v300H0Z" fill="#8a4b2c"/><path d="M0 60Q60 30 120 56T240 48T300 60V0H0Z" fill="#4a4a55"/><path d="M0 300V130q20 30 26-20 26 40 30 90 14-20 16-50 30 60 10 150ZM300 300V110q-18 36-26-14-22 44-26 96-16-18-18-48-28 66-8 156Z" fill="#ff7a1c" ${_t}/><path d="M0 300V210q14 14 18-14 24 40 20 104ZM300 300V200q-14 16-20-14-20 44-16 114Z" fill="#ffd21a"/>
    <path d="M96 300V206Q96 178 150 178T204 206V300Z" ${Ii} ${_t}/>${fi("M96 96Q98 58 150 58T206 96L212 128Q246 132 244 156T206 176Q190 188 150 186T94 160Q86 122 96 96Z")}<path d="M98 84Q70 82 66 118 66 148 86 150 100 142 104 104ZM196 78Q222 74 230 100 232 118 216 122 204 114 200 96Z" fill="#5a3216" ${_t}/><path d="M118 62Q118 36 150 36T184 62Q150 74 118 62Z" fill="#5a4a34" ${_t}/><path d="M106 66Q150 84 196 64" fill="none" stroke="${je}" stroke-width="10" stroke-linecap="round"/><circle cx="142" cy="112" r="17" fill="#fff" stroke="${je}" stroke-width="5"/><circle cx="184" cy="112" r="17" fill="#fff" stroke="${je}" stroke-width="5"/><circle cx="144" cy="113" r="6" fill="${je}"/><circle cx="185" cy="113" r="6" fill="${je}"/><ellipse cx="236" cy="142" rx="13" ry="10" fill="${je}"/><path d="M160 162q30 14 58 2" fill="none" stroke="${je}" stroke-width="6" stroke-linecap="round"/><path d="M190 254H292V268H190Z" fill="#c98f4a" ${_t}/><path d="M236 218h36v36h-36Z" fill="#fff" ${_t}/><path d="M272 226q16 2 14 12t-14 10" fill="none" ${_t}/><path d="M246 208q-6-10 0-18M260 208q-6-10 0-18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M196 214Q214 236 236 238" fill="none" stroke="${je}" stroke-width="24" stroke-linecap="round"/><path d="M196 214Q214 236 236 238" fill="none" stroke="var(--c)" stroke-width="13" stroke-linecap="round"/>`};var es=i=>`<path d="${i}" fill="url(#mg)"/>`,lu='<defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs>',hn='fill="var(--c)"',Je="#141a2b",_h={briefkasten:`<path d="M118 250h64v40h-64Z" fill="#596175"/><path d="M60 70Q60 40 90 40H210Q240 40 240 70V252H60Z" ${hn} stroke="${Je}" stroke-width="6"/>${es("M60 70Q60 40 90 40H210Q240 40 240 70V252H60Z")}<path d="M84 74h132v26H84Z" fill="${Je}"/><path d="M78 66h144v14H78Z" ${hn} stroke="${Je}" stroke-width="4"/><path d="M96 132h108v72H96Z" fill="#fff" stroke="${Je}" stroke-width="4"/><path d="M108 148h84M108 164h84M108 180h52" stroke="#8a93a6" stroke-width="6"/><path d="M196 222h26" stroke="${Je}" stroke-width="6" stroke-linecap="round"/>`,musik:`<circle cx="150" cy="150" r="118" ${hn} stroke="${Je}" stroke-width="6"/><circle cx="150" cy="150" r="118" fill="url(#mg)"/><g fill="none" stroke="${Je}" stroke-linecap="round"><path d="M84 116Q156 92 222 130" stroke-width="22"/><path d="M92 156Q154 138 208 168" stroke-width="18"/><path d="M100 194Q152 180 196 204" stroke-width="15"/></g>`,magenta:`<path d="M30 46h240v164H30Z" fill="${Je}" stroke="#3a4664" stroke-width="8"/><path d="M44 60h212v136H44Z" ${hn}/><path d="M44 60h212v136H44Z" fill="url(#mg)"/><path d="M104 84h92v34h-14q0-18-18-18h-3v52q0 12 14 12v10h-50v-10q14 0 14-12v-52h-3q-18 0-18 18h-14Z" fill="#fff"/><path d="M108 210h84l12 34H96Z" fill="#3a4664"/><circle cx="238" cy="230" r="34" fill="#fff" stroke="${Je}" stroke-width="5"/><path d="M238 214l15 11-6 18h-18l-6-18Z" fill="${Je}"/><path d="M238 214v-16M253 225l16-6M247 243l10 14M229 243l-10 14M223 225l-16-6" stroke="${Je}" stroke-width="4"/>`,raumanzug:`<path d="M62 290Q58 196 104 178H196Q242 196 238 290Z" ${hn} stroke="${Je}" stroke-width="6"/>${es("M62 290Q58 196 104 178H196Q242 196 238 290Z")}<path d="M96 206L88 290M204 206L212 290" stroke="${Je}" stroke-width="4" opacity=".6"/><path d="M106 172h88v18h-88Z" fill="#9aa4b8" stroke="${Je}" stroke-width="5"/><circle cx="150" cy="106" r="76" ${hn} stroke="${Je}" stroke-width="6"/><circle cx="150" cy="106" r="76" fill="url(#mg)"/><path d="M90 104Q92 60 150 60T210 104Q208 154 150 154T90 104Z" fill="#101a3a" stroke="${Je}" stroke-width="5"/><path d="M108 84Q124 70 146 70" stroke="#9fd0ff" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="176" cy="122" r="16" fill="#dfe3ea"/><circle cx="170" cy="118" r="4" fill="#aab2c2"/><circle cx="181" cy="127" r="3" fill="#aab2c2"/><path d="M118 216h64v32h-64Z" fill="#dfe6f2" stroke="${Je}" stroke-width="4"/><circle cx="132" cy="232" r="6" fill="#d3164f"/><circle cx="150" cy="232" r="6" fill="#2f7fe0"/><circle cx="168" cy="232" r="6" fill="#35d07f"/>`,wolke:`<path d="M84 214Q34 214 34 168Q34 126 78 124Q84 66 144 66Q194 66 208 114Q266 112 266 166Q266 214 214 214Z" ${hn} stroke="${Je}" stroke-width="6"/>${es("M84 214Q34 214 34 168Q34 126 78 124Q84 66 144 66Q194 66 208 114Q266 112 266 166Q266 214 214 214Z")}<path d="M112 160q8-12 16 0M170 160q8-12 16 0" fill="none" stroke="${Je}" stroke-width="6" stroke-linecap="round"/><path d="M134 180q15 14 30 0" fill="none" stroke="${Je}" stroke-width="6" stroke-linecap="round"/><path d="M104 220l-18 44M196 220l20 42" stroke="${Je}" stroke-width="7" stroke-linecap="round"/><path d="M76 266q12-12 24-2M206 264q14-8 24 2" fill="none" stroke="#d3164f" stroke-width="10" stroke-linecap="round"/><path d="M252 60q14-14 14 6v26m0 0a9 7 0 1 1-1-2" fill="none" stroke="#9db4dc" stroke-width="6"/>`,bobbycar:`<path d="M34 188Q30 150 66 146L108 140Q120 96 160 98L176 138Q196 152 230 150Q268 152 270 190L262 212H44Z" ${hn} stroke="${Je}" stroke-width="6" stroke-linejoin="round"/>${es("M34 188Q30 150 66 146L108 140Q120 96 160 98L176 138Q196 152 230 150Q268 152 270 190L262 212H44Z")}<path d="M206 150L190 96" stroke="${Je}" stroke-width="9" stroke-linecap="round"/><path d="M170 100Q190 78 214 92" fill="none" stroke="${Je}" stroke-width="13" stroke-linecap="round"/><path d="M238 170h22v14h-24Z" fill="#ffe9a8" stroke="${Je}" stroke-width="4"/><circle cx="84" cy="214" r="34" fill="${Je}"/><circle cx="84" cy="214" r="15" fill="#fff"/><circle cx="222" cy="214" r="34" fill="${Je}"/><circle cx="222" cy="214" r="15" fill="#fff"/><path d="M8 122h36M2 150h24M12 94h44" stroke="#9db4dc" stroke-width="7" stroke-linecap="round"/>`,einkauf:`<path d="M66 104H234L250 280H50Z" ${hn} stroke="${Je}" stroke-width="6" stroke-linejoin="round"/>${es("M66 104H234L250 280H50Z")}<path d="M112 104V74Q112 44 150 44T188 74V104" fill="none" stroke="${Je}" stroke-width="9"/><g transform="translate(150 196)"><path d="M-54 6q-10-34 22-36q8-20 32-12q26-10 34 12q32 2 22 36q-4 26-32 24q-24 12-46 0q-28 2-32-24Z" fill="#f4f1ea" stroke="${Je}" stroke-width="5"/><path d="M-20-14q20-14 40 0q6 40-20 44q-26-4-20-44Z" fill="#3b3550"/><circle cx="-8" cy="0" r="5" fill="#fff"/><circle cx="8" cy="0" r="5" fill="#fff"/><circle cx="-8" cy="1" r="2.500" fill="${Je}"/><circle cx="8" cy="1" r="2.500" fill="${Je}"/><path d="M-22-10l-16-4M22-10l16-4" stroke="#3b3550" stroke-width="9" stroke-linecap="round"/><path d="M-20 30v16M20 30v16" stroke="#3b3550" stroke-width="8" stroke-linecap="round"/></g>`,schallplatte:`<circle cx="150" cy="150" r="120" ${hn} stroke="${Je}" stroke-width="6"/><g fill="none" stroke="${Je}" opacity=".35" stroke-width="3"><circle cx="150" cy="150" r="104"/><circle cx="150" cy="150" r="90"/><circle cx="150" cy="150" r="76"/><circle cx="150" cy="150" r="62"/></g><path d="M150 150L70 62A120 120 0 0 1 128 32ZM150 150l80 88a120 120 0 0 1-58 30Z" fill="#fff" opacity=".28"/><circle cx="150" cy="150" r="44" fill="#fff" opacity=".85" stroke="${Je}" stroke-width="4"/><circle cx="150" cy="150" r="7" fill="${Je}"/><path d="M150 118v18M122 134l15 8M178 134l-15 8M122 168l16-9M178 168l-16-9M150 182v-18" stroke="${Je}" stroke-width="4" stroke-linecap="round"/><path d="M262 40l6 16 16 6-16 6-6 16-6-16-16-6 16-6Z" fill="#fff"/>`,farbeimer:`<path d="M64 108Q60 20 150 20T236 108" fill="none" stroke="#9aa4b8" stroke-width="8"/><path d="M56 104H244L228 272Q150 292 72 272Z" fill="#c9d1de" stroke="${Je}" stroke-width="6"/><path d="M56 104H244L228 272Q150 292 72 272Z" fill="url(#mg)"/><ellipse cx="150" cy="104" rx="95" ry="26" ${hn} stroke="${Je}" stroke-width="6"/><path d="M60 112Q74 130 92 128V176Q100 190 108 176V131Q130 134 150 132V206Q160 224 170 206V130Q208 128 240 112L236 160Q214 170 210 150V128Z" ${hn}/><path d="M92 222h116v36H92Z" fill="#fff" stroke="${Je}" stroke-width="4"/><text x="150" y="250" text-anchor="middle" font-family="Titel" font-weight="800" font-size="30" fill="${Je}">2027</text>`,trikot:`<path d="M100 40L46 62L16 132L62 152L72 128V272H228V128L238 152L284 132L254 62L200 40Q150 80 100 40Z" ${hn} stroke="${Je}" stroke-width="6" stroke-linejoin="round"/>${es("M100 40L46 62L16 132L62 152L72 128V272H228V128L238 152L284 132L254 62L200 40Q150 80 100 40Z")}<path d="M100 40Q150 80 200 40" fill="none" stroke="#ffc53d" stroke-width="10"/><path d="M20 128L62 146M280 128L238 146" stroke="#ffc53d" stroke-width="9"/><text x="150" y="222" text-anchor="middle" font-family="Titel" font-weight="800" font-size="104" fill="#ffc53d">26</text>`};Object.assign(_h,bh);var ts=(i,e)=>`<svg class="motiv" viewBox="0 0 300 300" style="--c:${e}" aria-hidden="true">${lu}${_h[i]}</svg>`;var wl=(i,e,t)=>{let n=s=>{let r=(s+i/60)%6;return Math.round(255*(t-t*e*Math.max(0,Math.min(r,4-r,1))))};return"#"+[n(5),n(3),n(1)].map(s=>s.toString(16).padStart(2,"0")).join("")};var ue="#141a2b",j=`stroke="${ue}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`,he=`stroke="${ue}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`,yh=i=>`<path d="M52 34v244" stroke="#8a93a6" stroke-width="12" stroke-linecap="round"/><g ${j}>${i.map((e,t)=>`<path d="M58 ${50+t*52}q52-22 104 0t104 0v52q-52 22-104 0t-104 0Z" fill="${e}"/>`).join("")}</g>`,Mh=(i,e,t)=>`<g transform="translate(${i} ${e}) scale(${t/50})"><circle r="50" fill="#fff" ${j}/><path d="M0-20l19 14-7 22h-24l-7-22Z" fill="${ue}"/><path d="M0-20v-28M19-6l27-8M12 16l16 24M-12 16l-16 24M-19-6l-27-8" stroke="${ue}" stroke-width="5"/><path d="M-16-47q16 12 32 0l-16-3ZM46-20q-8 18 4 28ZM-46-20q8 18-4 28Z" fill="${ue}"/></g>`,Sl={schranke:`<path d="M0 252h300" stroke="#7b869c" stroke-width="10"/><path d="M20 268h260M20 284h260" stroke="#8b6b46" stroke-width="7" stroke-dasharray="22 14"/><g transform="translate(36 -8) scale(.96 1)"><path d="M96 90H286V210H96Q70 210 74 178Q80 96 96 90Z" fill="#d8232f" ${j}/><path d="M100 108h42v42H86Q92 116 100 108ZM160 108h50v42h-50ZM226 108h50v42h-50Z" fill="#bfe6ff" ${he}/><path d="M80 176H286v12H78Z" fill="#fff"/><circle cx="130" cy="216" r="18" fill="${ue}"/><circle cx="240" cy="216" r="18" fill="${ue}"/></g><path d="M28 196h18v58H28Z" fill="#c9d1de" ${he}/><path d="M36 202h58v12H36Z" fill="#fff" ${he}/><path d="M50 202h12v12H50ZM74 202h12v12H74Z" fill="#d8232f"/><path d="M36 182v-14M94 182v-14M36 175h58" stroke="${ue}" stroke-width="4"/><text x="52" y="152" text-anchor="middle" font-family="Titel" font-weight="800" font-size="26" fill="${ue}">? cm</text>`,tor:`<path d="M26 236V70H274V236" fill="none" stroke="#fff" stroke-width="14" stroke-linejoin="round"/><path d="M26 236V70H274V236" fill="none" stroke="${ue}" stroke-width="3" opacity=".5"/><path d="M50 70v160M80 70v160M110 70v160M140 70v160M170 70v160M200 70v160M230 70v160M256 70v160M30 100h240M30 130h240M30 160h240M30 190h240M30 218h240" stroke="#5a6a8a" stroke-width="2.500"/><path d="M0 238h300v62H0Z" fill="#3aa655"/><path d="M0 238h300" stroke="${ue}" stroke-width="4"/>${Mh(168,158,46)}<path d="M80 250l44-52M104 268l34-46" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`,mondflug:`<path d="M0 0h300v300H0Z" fill="#0b1434"/><g fill="#fff"><circle cx="40" cy="40" r="3"/><circle cx="110" cy="24" r="2"/><circle cx="170" cy="250" r="3"/><circle cx="270" cy="200" r="2.500"/><circle cx="130" cy="80" r="2"/><circle cx="256" cy="270" r="3"/></g><circle cx="74" cy="220" r="58" fill="#2f86e8" ${j}/><path d="M36 196q26-26 48-14t10 26-34 20-24-32ZM92 236q22-10 32 6-10 24-28 26-14-16-4-32Z" fill="#4cc36a"/><circle cx="226" cy="76" r="34" fill="#d9dee8" ${j}/><circle cx="216" cy="68" r="8" fill="#aeb6c6"/><circle cx="236" cy="86" r="6" fill="#aeb6c6"/><path d="M106 172Q150 20 246 30Q300 60 262 116Q200 170 132 214" fill="none" stroke="#ffc53d" stroke-width="5" stroke-dasharray="4 13" stroke-linecap="round"/><g transform="translate(160 86) rotate(38)"><path d="M-16 14L-9-16H9L16 14Z" fill="#fff" ${he}/><path d="M-13 14h26v16h-26Z" fill="#9aa4b8" ${he}/><path d="M-44 18h28v9h-28ZM16 18h28v9h-28Z" fill="#6fa8ff" ${he}/></g>`,schnitzel:`<ellipse cx="150" cy="170" rx="134" ry="92" fill="#fff" ${j}/><ellipse cx="150" cy="166" rx="106" ry="68" fill="#e6ebf4"/><path d="M58 160Q54 112 104 118Q130 92 170 108Q222 98 238 140Q254 188 206 200Q170 226 128 208Q66 214 58 160Z" fill="#d9913a" ${j}/><path d="M84 150q12-10 22 0M130 134q14-8 24 2M182 142q14-6 22 6M100 182q14 8 26-2M160 180q14 10 28-2" fill="none" stroke="#a8601c" stroke-width="6" stroke-linecap="round"/><circle cx="198" cy="116" r="28" fill="#ffe14a" ${j}/><circle cx="198" cy="116" r="19" fill="#fff6b8"/><path d="M198 98v36M182 107l32 18M182 125l32-18" stroke="#ffd21a" stroke-width="4"/><path d="M70 206q-14-20 6-28 0 16 14 18-4 12-20 10Z" fill="#4cc36a" ${he}/>`,socke:`<path d="M0 226Q80 196 150 212T300 204V300H0Z" fill="#e2c891" ${j}/><path d="M0 178q40-14 80 0t80 0 80 0 60-4v32q-70 12-140 6T0 226Z" fill="#4aa3df" opacity=".85"/><path d="M112 226Q104 130 150 126T190 226Z" fill="#9aa4b8" ${j}/><path d="M132 152h36M126 172h48" stroke="${ue}" stroke-width="5"/><g transform="translate(206 92) rotate(12)"><path d="M-22-62H22V6Q22 18 34 24Q56 36 44 56Q30 68 8 54L-14 38Q-22 30-22 14Z" fill="#ff5a6b" ${j}/><path d="M-22-62H22v18H-22ZM-22-26H22v14H-22Z" fill="#fff" ${he}/></g><circle cx="70" cy="244" r="16" fill="#b9c2d2" ${he}/><circle cx="98" cy="254" r="12" fill="#8a93a6" ${he}/><circle cx="214" cy="248" r="17" fill="#b9c2d2" ${he}/><path d="M0 280Q60 262 120 280T300 272" fill="none" stroke="${ue}" stroke-width="10"/><path d="M0 280Q60 262 120 280T300 272" fill="none" stroke="#ffc53d" stroke-width="4" stroke-dasharray="14 10"/>`,wolfshund:`<path d="M0 238h300v62H0Z" fill="#fff"/><path d="M0 238h300" ${he}/><path d="M0 262h300M0 278h300" stroke="#b9cdea" stroke-width="5"/><path d="M62 160Q30 150 22 112" fill="none" stroke="#6b7488" stroke-width="20" stroke-linecap="round"/><path d="M58 150Q60 130 96 132H178Q196 128 200 104L206 62L224 84Q262 92 282 118Q278 136 248 134Q236 138 232 160Q228 196 196 198L204 240H184L170 198H112L92 240H72L84 190Q58 184 58 150Z" fill="#8d97ab" ${j}/><path d="M110 196Q150 206 196 196Q224 188 230 160L210 150Q190 176 110 176Z" fill="#dfe5ef"/><circle cx="236" cy="106" r="6" fill="${ue}"/><circle cx="281" cy="117" r="7" fill="${ue}"/><path d="M250 132q2 20 14 18t4-20Z" fill="#ff7f9d" ${he}/><path d="M188 134h48v34h-48Z" fill="#fff" ${he} transform="rotate(-6 212 150)"/><text x="212" y="162" text-anchor="middle" font-family="Titel" font-weight="800" font-size="30" fill="${ue}">?</text>`,koffer:`<path d="M112 92V62q0-14 14-14h48q14 0 14 14v30" fill="none" stroke="${ue}" stroke-width="13"/><rect x="38" y="90" width="224" height="160" rx="20" fill="#a86a35" ${j}/><path d="M78 90v160M222 90v160" stroke="#6b3e16" stroke-width="16"/><g transform="rotate(-8 150 170)"><path d="M104 136h92v22h-92Z" fill="#111"/><path d="M104 158h92v22h-92Z" fill="#dd1c2a"/><path d="M104 180h92v22h-92Z" fill="#ffc53d"/><path d="M104 136h92v66h-92Z" fill="none" ${he}/></g><path d="M56 250v14M244 250v14" stroke="${ue}" stroke-width="14" stroke-linecap="round"/>${Mh(246,238,30)}<path d="M40 60q-8 14 0 20t10-4-10-16ZM262 40q-8 14 0 20t10-4-10-16Z" fill="#6fc0ff" ${he}/>`,paraguay:yh(["#d8232f","#fff","#1f4bb5"]).replace("</g>",'</g><circle cx="162" cy="128" r="18" fill="#fff" stroke="#2f9e52" stroke-width="6"/><path d="M162 118l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z" fill="#ffc53d"/>'),buehne:`<path d="M20 0L120 250H20ZM280 0L180 250H280Z" fill="#ffe28a" opacity=".55"/><path d="M0 236h300v64H0Z" fill="#7a1f6d" ${j}/><path d="M20 236l14 64M80 236l8 64M150 236v64M220 236l-8 64M280 236l-14 64" stroke="${ue}" stroke-width="3" opacity=".5"/><path d="M150 130v106M116 238h68" stroke="${ue}" stroke-width="10" stroke-linecap="round"/><g transform="rotate(20 150 96)"><path d="M134 96h32l-6 62h-20Z" fill="#3a4664" ${he}/><circle cx="150" cy="72" r="34" fill="#c9d1de" ${j}/><path d="M122 60l54 26M122 84l54-26M150 40v64" stroke="#7b869c" stroke-width="4"/></g><path d="M60 60l5 13 13 5-13 5-5 13-5-13-13-5 13-5ZM236 96l5 13 13 5-13 5-5 13-5-13-13-5 13-5Z" fill="#ff5fae" ${he}/>`,muppet:`<path d="M102 300Q110 214 150 210T198 300Z" fill="#74c043" ${j}/><path d="M92 226l22 22 14-26 22 28 22-28 14 26 22-22-14-20H106Z" fill="#a6dd5a" ${he}/><path d="M50 146Q56 78 150 78T250 146Q250 172 220 178L150 190L80 178Q50 172 50 146Z" fill="#74c043" ${j}/><path d="M56 144Q150 172 244 144Q242 196 150 214T56 144Z" fill="#d8232f" ${j}/><path d="M90 186Q150 172 210 186Q190 206 150 208T90 186Z" fill="#ff8fa3"/><circle cx="108" cy="76" r="31" fill="#fff" ${j}/><circle cx="192" cy="76" r="31" fill="#fff" ${j}/><path d="M94 80h28M108 68v24M178 80h28M192 68v24" stroke="${ue}" stroke-width="8" stroke-linecap="round"/><path d="M24 40l5 12 12 5-12 5-5 12-5-12-12-5 12-5ZM270 44l5 12 12 5-12 5-5 12-5-12-12-5 12-5Z" fill="#ffc53d"/>`,medaille:`<path d="M80 20h50l34 92-38 22ZM220 20h-50l-34 92 38 22Z" fill="#2f7fe0" ${j}/><path d="M96 20h16l38 100-10 8ZM204 20h-16l-38 100 10 8Z" fill="#fff"/><circle cx="150" cy="194" r="80" fill="#ffc53d" ${j}/><circle cx="150" cy="194" r="60" fill="#ffd977" stroke="#b77a12" stroke-width="4"/><g stroke="#fff" stroke-width="9" stroke-linecap="round"><path d="M150 150v88M112 172l76 44M112 216l76-44"/></g><g stroke="#fff" stroke-width="6" stroke-linecap="round"><path d="M138 160l12 10 12-10M138 228l12-10 12 10M112 188l14-4-2-14M188 188l-14-4 2-14M112 200l14 4-2 14M188 200l-14 4 2 14"/></g>`,skiberg:`<path d="M0 300L120 60L176 158L206 110L300 300Z" fill="#7f90b5" ${j}/><path d="M120 60L84 132l24-10 16 16 20-20 14 8ZM206 110l-20 32 18-4 12 12 12-6Z" fill="#fff" ${he}/><path d="M0 300L190 190L300 300Z" fill="#fff" ${j}/><g ${j}><path d="M96 262L226 186" stroke-width="10"/><path d="M150 214L136 168l28-22" stroke-width="16" fill="none"/><path d="M150 214l34-14-4-30" fill="none" stroke-width="14"/><path d="M128 158l16-40 34 4 8 42Z" fill="#ff7a1c"/><path d="M122 122l22-6 2 34-22 4Z" fill="#2f7fe0"/></g><circle cx="170" cy="100" r="19" fill="#ffd2b0" ${j}/><path d="M150 98q0-24 22-22t18 20Z" fill="#d8232f" ${he}/><path d="M176 130l32 14 10 48" fill="none" stroke="${ue}" stroke-width="7" stroke-linecap="round"/><path d="M210 140l22 60" stroke="#ffc53d" stroke-width="5"/>`,pferd:`<path d="M20 262h260M44 262V150M256 262V150" stroke="${ue}" stroke-width="10" stroke-linecap="round"/><g ${he}><path d="M44 196h212v16H44Z" fill="#fff"/><path d="M44 226h212v16H44Z" fill="#fff"/></g><path d="M72 197h34v14H72ZM140 197h34v14h-34ZM208 197h34v14h-34ZM60 227h34v14H60ZM128 227h34v14h-34ZM196 227h34v14h-34Z" fill="#d8232f"/><path d="M40 120Q18 124 12 160Q34 158 54 132Z" fill="#4a2a12" ${j}/><path d="M48 126Q60 92 106 98L158 96Q180 88 194 58L206 34L216 50Q244 60 258 88Q256 104 240 102L222 92Q216 122 200 136L228 146L248 176L236 184L212 162L176 154Q138 162 104 152L74 178L42 196L36 184L62 162Q44 148 48 126Z" fill="#a8622b" ${j}/><path d="M206 40Q186 50 178 84Q172 96 158 96" fill="none" stroke="#4a2a12" stroke-width="12" stroke-linecap="round"/><circle cx="226" cy="70" r="5" fill="${ue}"/>`,uni:`<path d="M30 280V178H270V280Z" fill="#efe2c0" ${j}/><path d="M18 182L62 142H238L282 182Z" fill="#c4553a" ${j}/><path d="M120 280V96h60V280Z" fill="#f7eccf" ${j}/><path d="M110 100L150 48L190 100Z" fill="#c4553a" ${j}/><circle cx="150" cy="130" r="16" fill="#fff" ${he}/><path d="M150 120v10l7 5" stroke="${ue}" stroke-width="4" fill="none"/><path d="M136 280v-44q14-18 28 0v44Z" fill="#6b3e16" ${he}/><g fill="#6fa8ff" ${he}><path d="M48 204h22v30H48ZM84 204h22v30H84ZM194 204h22v30h-22ZM230 204h22v30h-22Z"/></g><g transform="translate(208 62) rotate(12)"><path d="M-64 0L0-26L64 0L0 26Z" fill="${ue}"/><path d="M-34 14V38Q0 56 34 38V14L0 28Z" fill="#27355f" ${he}/><path d="M48 6v36" stroke="#ffc53d" stroke-width="6"/><circle cx="48" cy="48" r="8" fill="#ffc53d"/></g>`,steine:["#d8232f|40|180","#ffc53d|150|180","#2f7fe0|95|116","#4cc36a|205|116","#ff7a1c|150|52"].map(i=>{let[e,t,n]=i.split("|").map((s,r)=>r?+s:s);return`<g transform="translate(${t-20} ${n})"><path d="M12-16h28V4H12ZM62-16h28V4H62Z" fill="${e}" ${j}/><rect width="102" height="62" rx="5" fill="${e}" ${j}/><path d="M8 10h84" stroke="#fff" stroke-width="7" opacity=".45" stroke-linecap="round"/></g>`}).join("")+`<path d="M0 252h300" stroke="${ue}" stroke-width="6"/>`,bratwurst:`<path d="M34 170Q30 120 92 118H208Q270 120 266 170Q264 226 206 230H94Q36 226 34 170Z" fill="#e0a052" ${j}/><path d="M50 150Q60 130 96 130H204Q240 130 250 150Z" fill="#f6cd86"/><path d="M6 158Q0 130 30 130Q150 178 270 130Q300 130 294 158Q240 204 150 204T6 158Z" fill="#a8501f" ${j}/><path d="M56 160l18 18M96 170l16 20M138 176l12 22M182 174l8 20M224 164l4 18" stroke="#5c2408" stroke-width="7" stroke-linecap="round"/><path d="M40 146q22 24 44 10t44 14 46 0 44-8 42-18" fill="none" stroke="#ffd21a" stroke-width="11" stroke-linecap="round"/><g fill="#d8232f" ${he}><path d="M70 62h18v14H70ZM100 50h18v26h-18Z"/><rect x="60" y="74" width="68" height="28" rx="4"/></g><g fill="#2f7fe0" ${he}><path d="M182 60h16v14h-16ZM208 60h16v14h-16Z"/><rect x="172" y="72" width="62" height="28" rx="4"/></g>`,krokodil:`<path d="M0 190q38-16 75 0t75 0 75 0 75 0V300H0Z" fill="#4aa3df"/><path d="M20 196Q36 150 96 156Q110 128 132 130T158 156L268 164Q292 168 286 186Q250 206 160 208H60Q30 212 20 196Z" fill="#4c9a3c" ${j}/><path d="M50 160l10-18 12 16 12-18 12 16" fill="#3a7a2c" ${he}/><circle cx="136" cy="146" r="13" fill="#fff6a8" ${he}/><path d="M136 137v18" stroke="${ue}" stroke-width="6" stroke-linecap="round"/><path d="M170 180H284" stroke="${ue}" stroke-width="5"/><path d="M176 180l8 14 8-14 8 14 8-14 8 14 8-14 8 14 8-14 8 14 8-14" fill="#fff" ${he}/><circle cx="272" cy="168" r="4" fill="${ue}"/><path d="M0 212q38-16 75 0t75 0 75 0 75 0M0 250q38-16 75 0t75 0 75 0 75 0" fill="none" stroke="#fff" stroke-width="7" opacity=".7"/><path d="M40 190V96M54 190V70M262 150V88" stroke="#3a7a2c" stroke-width="7" stroke-linecap="round"/><path d="M54 70V44M40 96V74" stroke="#7a4a1c" stroke-width="14" stroke-linecap="round"/>`,zollstock:`<g ${j}><path d="M30 214L96 60l22 9L52 224Z" fill="#ffd21a"/><path d="M96 60l22-2 58 152-22 9Z" fill="#ffc53d"/><path d="M154 218l-1-20L222 52l22 9L176 212Z" fill="#ffd21a"/></g><path d="M50 196l10 4M60 172l16 7M70 148l10 4M80 124l16 7M90 100l10 4M116 92l-10 4M126 118l-16 6M136 144l-10 4M146 170l-16 6M178 172l-10-4M188 148l-16-7M200 124l-10-4M210 100l-16-7M220 76l-10-4" stroke="${ue}" stroke-width="4"/><circle cx="107" cy="68" r="6" fill="${ue}"/><circle cx="165" cy="206" r="6" fill="${ue}"/><path d="M196 262q0-28 30-28h20q16-20 28 0 18 6 12 28Z" fill="#4c9a3c" ${j}/><circle cx="248" cy="238" r="6" fill="#fff"/><path d="M212 252h60" stroke="${ue}" stroke-width="4"/>`,kuppel:`<path d="M0 0h300v300H0Z" fill="#0f1b45"/><g fill="#ffe9a8"><circle cx="50" cy="50" r="4"/><circle cx="110" cy="30" r="3"/><circle cx="200" cy="44" r="4"/><circle cx="260" cy="80" r="3"/><circle cx="24" cy="110" r="3"/></g><path d="M50 210A100 100 0 0 1 250 210Z" fill="#dfe6f2" ${j}/><path d="M150 110V210M96 126Q82 166 82 210M204 126Q218 166 218 210M62 162H238" stroke="#8a97b5" stroke-width="4" fill="none"/><path d="M34 210H266V262H34Z" fill="#c4b48e" ${j}/><path d="M56 224v38M82 224v38M108 224v38M192 224v38M218 224v38M244 224v38" stroke="#8a7a54" stroke-width="8"/><path d="M130 262v-34h40v34Z" fill="#ffcf6a" ${he}/><path d="M262 110q18 20 0 44M278 96q30 34 0 72M38 110q-18 20 0 44M22 96q-30 34 0 72" fill="none" stroke="#ff5fae" stroke-width="8" stroke-linecap="round"/><path d="M0 262h300v38H0Z" fill="#1f3a2c"/>`,butler:`<path d="M92 300V236Q92 206 150 206T208 236V300Z" fill="${ue}"/><path d="M126 208L150 262L174 208Z" fill="#fff" ${he}/><path d="M128 220l22 10 22-10v24l-22-8-22 8Z" fill="#111" stroke="#fff" stroke-width="2"/><path d="M102 116Q102 60 150 60T198 116Q198 194 150 198T102 116Z" fill="#ffd9bd" ${j}/><path d="M100 112Q96 70 122 60Q112 84 114 112ZM200 112Q204 70 178 60Q188 84 186 112Z" fill="#b9bfcc" ${he}/><circle cx="132" cy="122" r="6" fill="${ue}"/><circle cx="168" cy="122" r="6" fill="${ue}"/><path d="M122 104l18 4M178 104l-18 4" stroke="${ue}" stroke-width="6" stroke-linecap="round"/><path d="M150 126q-10 22 2 24" fill="none" ${he}/><path d="M130 160q20 10 40 0l-6 10h-28Z" fill="#b9bfcc" ${he}/><path d="M206 250Q250 240 246 180" fill="none" stroke="${ue}" stroke-width="26" stroke-linecap="round"/><path d="M196 168h96" stroke="#aab5c8" stroke-width="12" stroke-linecap="round"/><path d="M206 160Q208 112 244 112T282 160Z" fill="#dfe6f2" ${j}/><circle cx="244" cy="106" r="8" fill="#ffc53d" ${he}/>`,uhr:`<path d="M60 300V120L150 30L240 120V300Z" fill="#e9d9b0" ${j}/><path d="M40 128L150 18L260 128" fill="none" stroke="#c4553a" stroke-width="18" stroke-linejoin="round" stroke-linecap="round"/><circle cx="150" cy="168" r="66" fill="#fff" ${j}/><path d="M150 114v10M150 212v10M96 168h10M194 168h10M112 130l7 7M188 130l-7 7M112 206l7-7M188 206l-7-7" stroke="${ue}" stroke-width="7" stroke-linecap="round"/><path d="M146 168V136M154 168V122" stroke="#d3164f" stroke-width="8" stroke-linecap="round"/><circle cx="150" cy="168" r="9" fill="${ue}"/><path d="M118 300v-36q32-34 64 0v36Z" fill="#6b3e16" ${he}/><path d="M24 70l6 15 15 6-15 6-6 15-6-15-15-6 15-6ZM272 60l6 15 15 6-15 6-6 15-6-15-15-6 15-6Z" fill="#ffc53d"/>`,trauben:`<path d="M150 70Q146 40 168 22" fill="none" stroke="#7a4a1c" stroke-width="11" stroke-linecap="round"/><path d="M154 62Q196 22 244 52Q232 98 176 90Z" fill="#4cc36a" ${j}/>${[[96,104],[138,98],[180,106],[216,118],[112,144],[154,142],[196,152],[130,184],[172,186],[148,224],[186,226],[164,262]].map(([i,e])=>`<circle cx="${i-8}" cy="${e}" r="25" fill="#7bc142" ${j}/><circle cx="${i-16}" cy="${e-8}" r="6" fill="#fff" opacity=".8"/>`).join("")}`,torte:`<ellipse cx="150" cy="262" rx="126" ry="24" fill="#fff" ${j}/><path d="M50 170H250V250Q150 276 50 250Z" fill="#ff9dc0" ${j}/><path d="M50 170H250V196q-14 18-28 0-14 22-30 0-12 18-28 0-14 24-30 0-14 18-28 0-14 20-30 0-12 16-26 0Z" fill="#fff" ${he}/><path d="M84 112H216V170H84Z" fill="#ffc8dc" ${j}/><path d="M84 112H216v18q-14 16-26 0-14 18-28 0-12 16-24 0-14 18-28 0-12 14-26 0Z" fill="#fff" ${he}/><text x="150" y="104" text-anchor="middle" font-family="Titel" font-weight="800" font-size="78" fill="#d3164f" stroke="${ue}" stroke-width="7" paint-order="stroke">??</text><path d="M116 26q-9 12 0 18t9-6-9-12ZM186 26q-9 12 0 18t9-6-9-12Z" fill="#ffc53d" ${he}/>`,kalender:`<rect x="44" y="56" width="212" height="216" rx="18" fill="#fff" ${j}/><path d="M44 108V74q0-18 18-18H238q18 0 18 18v34Z" fill="#d3164f" ${j}/><path d="M96 34v40M204 34v40" stroke="${ue}" stroke-width="13" stroke-linecap="round"/><text x="150" y="98" text-anchor="middle" font-family="Titel" font-weight="800" font-size="34" fill="#fff">DEZ</text><text x="146" y="232" text-anchor="middle" font-family="Titel" font-weight="800" font-size="128" fill="${ue}">31</text><path d="M214 272l42-42v24q0 18-18 18Z" fill="#c9d1de" ${he}/>`,papst:`<path d="M86 300Q92 232 150 230T214 300Z" fill="#fff" ${j}/><path d="M102 150H198Q200 232 150 236T102 150Z" fill="#ffd9bd" ${j}/><path d="M104 184Q110 246 150 250T196 184Q176 206 150 204T104 184Z" fill="#e6ebf4" ${he}/><circle cx="130" cy="170" r="6" fill="${ue}"/><circle cx="170" cy="170" r="6" fill="${ue}"/><path d="M92 152Q84 72 150 18Q216 72 208 152Q150 168 92 152Z" fill="#fff" ${j}/><path d="M92 130Q150 146 208 130L208 152Q150 168 92 152ZM141 30h18V140h-18Z" fill="#ffc53d" ${he}/><path d="M126 76h48v14h-48Z" fill="#ffc53d" ${he}/><path d="M252 300V94" stroke="#b77a12" stroke-width="11"/><path d="M252 94q-34-10-20-44t44-10 0 48-24-18" fill="none" stroke="#ffc53d" stroke-width="12" stroke-linecap="round"/>`,herzmikro:`<path d="M150 270Q30 190 40 104Q48 48 100 52Q136 56 150 92Q164 56 200 52Q252 48 260 104Q270 190 150 270Z" fill="#ff3d74" ${j}/><path d="M66 104q4-24 28-24" stroke="#fff" stroke-width="11" stroke-linecap="round" fill="none" opacity=".8"/><g transform="rotate(28 160 160)"><path d="M144 146h32l-7 92h-18Z" fill="#27355f" ${j}/><circle cx="160" cy="118" r="36" fill="#dfe6f2" ${j}/><path d="M130 106l60 24M130 130l60-24M160 82v72" stroke="#7b869c" stroke-width="4"/></g><path d="M24 24l5 13 13 5-13 5-5 13-5-13-13-5 13-5ZM272 214l5 13 13 5-13 5-5 13-5-13-13-5 13-5Z" fill="#ffc53d" ${he}/>`,schuh:`<path d="M20 214Q16 128 44 104Q66 126 92 110L116 86Q152 140 214 154Q276 164 278 208Z" fill="#ff7a1c" ${j}/><path d="M14 208H282Q288 244 256 246H40Q10 244 14 208Z" fill="#fff" ${j}/><path d="M118 92l-26 24M136 116l-26 22M156 134l-24 20" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M52 180Q110 200 150 164Q172 176 200 178" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/><path d="M12 70h70M2 42h50M26 270h100M160 270h60" stroke="#5f77ad" stroke-width="8" stroke-linecap="round"/><g transform="translate(232 72)"><circle r="42" fill="#fff" ${j}/><path d="M-9-56h18v14H-9Z" fill="${ue}"/><path d="M0 0V-26M0 0l16 10" stroke="#d3164f" stroke-width="7" stroke-linecap="round"/></g>`,boxer:`<path d="M84 214Q34 168 52 104Q70 44 146 40Q232 40 246 108Q254 164 214 196L210 226H92Z" fill="#d8232f" ${j}/><path d="M78 62Q62 32 34 50Q8 84 44 132Q70 142 82 116" fill="#d8232f" ${j}/><path d="M100 76q22-18 56-16" stroke="#fff" stroke-width="13" stroke-linecap="round" fill="none" opacity=".7"/><path d="M84 224H216V276H84Z" fill="#fff" ${j}/><path d="M84 242H216" stroke="#d8232f" stroke-width="12"/><path d="M262 40l10 20M284 74l-18 6M242 18l0 18" stroke="#ffc53d" stroke-width="9" stroke-linecap="round"/>`,gamepad:`<path d="M84 96H216Q262 96 276 178Q286 246 250 250Q226 250 200 206H100Q74 250 50 250Q14 246 24 178Q38 96 84 96Z" fill="#27355f" ${j}/><path d="M150 96Q146 56 190 50" fill="none" stroke="${ue}" stroke-width="8"/><path d="M78 126h20v18h18v20H98v18H78v-18H60v-20h18Z" fill="#dfe6f2" ${he}/><circle cx="212" cy="128" r="12" fill="#ffc53d" ${he}/><circle cx="212" cy="176" r="12" fill="#4cc36a" ${he}/><circle cx="188" cy="152" r="12" fill="#ff5fae" ${he}/><circle cx="236" cy="152" r="12" fill="#6fa8ff" ${he}/><circle cx="122" cy="194" r="17" fill="#53659a" ${he}/><circle cx="178" cy="194" r="17" fill="#53659a" ${he}/><path d="M138 128h24" stroke="#dfe6f2" stroke-width="8" stroke-linecap="round"/>`,burger:`<path d="M30 138Q34 48 150 46T270 138Z" fill="#e0a052" ${j}/><path d="M92 82l12-6M136 68l14 0M184 76l12 6M116 106l12-4M170 104l14 2M220 110l8 6" stroke="#fff2cf" stroke-width="8" stroke-linecap="round"/><path d="M22 148q16 20 32 0t32 0 32 0 32 0 32 0 32 0 32 0 32 0v14H22Z" fill="#4cc36a" ${he}/><path d="M26 160H274Q280 200 262 204H38Q20 200 26 160Z" fill="#7a3a16" ${j}/><path d="M60 162q4 34 12 0M120 162q6 44 16 0M196 162q6 38 14 0" fill="#c22a12" stroke="#c22a12" stroke-width="8"/><path d="M96 158h40v-14H96ZM170 158h34v-14h-34Z" fill="#fff" ${he}/><path d="M32 208H268Q266 252 222 252H78Q34 252 32 208Z" fill="#e0a052" ${j}/>`,bueffel:`<path d="M52 300Q60 220 150 218T250 300Z" fill="#4a4452" ${j}/><path d="M96 128Q30 130 22 58Q58 92 112 90ZM204 128Q270 130 278 58Q242 92 188 90Z" fill="#cfc4a8" ${j}/><path d="M90 116Q90 78 150 78T210 116Q216 170 196 226Q180 256 150 256T104 226Q84 170 90 116Z" fill="#6a6274" ${j}/><path d="M108 212Q112 190 150 190T192 212Q192 250 150 250T108 212Z" fill="#8f8799" ${he}/><circle cx="134" cy="216" r="6" fill="${ue}"/><circle cx="166" cy="216" r="6" fill="${ue}"/><circle cx="122" cy="146" r="9" fill="#fff" ${he}/><circle cx="178" cy="146" r="9" fill="#fff" ${he}/><circle cx="123" cy="147" r="4" fill="${ue}"/><circle cx="177" cy="147" r="4" fill="${ue}"/><path d="M86 106Q80 52 140 46Q214 34 226 74Q236 88 216 112Q200 92 156 98Q116 100 86 106Z" fill="#ffd35c" ${j}/><path d="M100 92Q130 58 204 68M108 78Q140 54 190 56" fill="none" stroke="#c98f14" stroke-width="5" stroke-linecap="round"/>`,telefon:`<path d="M56 250Q50 162 104 146H196Q250 162 244 250Z" fill="#d3164f" ${j}/><circle cx="150" cy="202" r="38" fill="#fff" ${j}/><g fill="${ue}"><circle cx="150" cy="178" r="6"/><circle cx="171" cy="190" r="6"/><circle cx="171" cy="214" r="6"/><circle cx="150" cy="226" r="6"/><circle cx="129" cy="214" r="6"/><circle cx="129" cy="190" r="6"/></g><path d="M34 132Q30 88 150 86T266 132Q266 152 240 152T212 126Q150 114 88 126Q86 152 60 152T34 132Z" fill="#ff3d74" ${j}/><path d="M112 20h132q16 0 16 14v26q0 14-16 14h-86l-22 18 4-18h-28q-16 0-16-14V34q0-14 16-14Z" fill="#fff" ${he}/><text x="180" y="60" text-anchor="middle" font-family="Titel" font-weight="800" font-size="36" fill="${ue}">\xBFHello?</text>`,bonbon:`<path d="M92 120L30 74Q18 110 34 126Q12 138 20 176L92 176ZM208 176L270 222Q282 186 266 170Q288 158 280 120L208 120Z" fill="#ff9dc0" ${j}/><circle cx="150" cy="148" r="70" fill="#ff3d74" ${j}/><path d="M150 78Q196 112 166 148T190 206M104 96Q142 128 116 160T144 218" fill="none" stroke="#fff" stroke-width="17" stroke-linecap="round"/><path d="M104 126q8-20 26-28" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none" opacity=".7"/><circle cx="72" cy="258" r="18" fill="#ffc53d" ${he}/><circle cx="228" cy="50" r="18" fill="#6fa8ff" ${he}/><circle cx="232" cy="262" r="13" fill="#4cc36a" ${he}/>`,fragezeichen:`<path d="M44 92L150 40L256 92V214L150 270L44 214Z" fill="#8b3fd6" ${j}/><path d="M44 92L150 146L256 92M150 146V270" fill="none" ${j}/><path d="M44 92L150 146V270L44 214Z" fill="#000" opacity=".16"/><text x="98" y="216" text-anchor="middle" font-family="Titel" font-weight="800" font-size="92" fill="#ffc53d" transform="skewY(26) translate(0 -48)">?</text><text x="204" y="216" text-anchor="middle" font-family="Titel" font-weight="800" font-size="92" fill="#ffc53d" transform="skewY(-26) translate(0 98)">?</text><path d="M34 30l5 13 13 5-13 5-5 13-5-13-13-5 13-5ZM268 24l5 13 13 5-13 5-5 13-5-13-13-5 13-5Z" fill="#ffc53d"/>`,strand:`<defs><linearGradient id="ab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a2fb8"/><stop offset=".55" stop-color="#ff5f8f"/><stop offset="1" stop-color="#ffc36a"/></linearGradient></defs><path d="M0 0h300v220H0Z" fill="url(#ab)"/><circle cx="170" cy="150" r="58" fill="#ffe28a"/><path d="M0 196h300v104H0Z" fill="#2a1650"/><path d="M0 214h300M0 240h300" stroke="#ff5f8f" stroke-width="3" opacity=".6"/><g fill="${ue}"><path d="M60 300Q70 180 52 84l14-2Q90 180 82 300Z"/><path d="M58 88Q20 60-6 96Q30 84 58 92Q22 100 14 136Q40 108 60 94Q62 124 88 138Q82 104 64 90Q96 90 118 116Q112 76 64 84Q84 50 112 56Q82 32 58 80Q46 44 14 46Q48 58 58 88Z"/></g><path d="M118 268Q120 246 146 244L168 220H224L248 244Q284 246 286 268V278H118Z" fill="#ff5fae" ${j}/><path d="M160 244l14-16h18v16ZM200 244v-16h20l14 16Z" fill="#bfe6ff" ${he}/><circle cx="156" cy="278" r="16" fill="${ue}"/><circle cx="250" cy="278" r="16" fill="${ue}"/><circle cx="156" cy="278" r="7" fill="#fff"/><circle cx="250" cy="278" r="7" fill="#fff"/>`,bulgarien:yh(["#fff","#2f9e52","#d8232f"]),koeder:`<path d="M150 0V96" stroke="${ue}" stroke-width="6"/><circle cx="150" cy="104" r="12" fill="none" ${j}/><path d="M150 116V214Q150 262 192 262T232 214" fill="none" stroke="#7b869c" stroke-width="17" stroke-linecap="round"/><path d="M232 200l-24 24 34 8Z" fill="#7b869c" ${he}/><circle cx="118" cy="176" r="74" fill="#ff5a3c" ${j}/><path d="M72 142l36 18M164 142l-36 18" stroke="${ue}" stroke-width="12" stroke-linecap="round"/><circle cx="96" cy="172" r="9" fill="${ue}"/><circle cx="140" cy="172" r="9" fill="${ue}"/><path d="M84 216Q118 188 152 216Z" fill="#fff" ${j}/><path d="M34 84q-14-12 0-24t0-24M66 66q-14-12 0-24t0-24" fill="none" stroke="#9aa4b8" stroke-width="9" stroke-linecap="round"/>`,zelle:`<path d="M36 156Q26 60 124 44Q220 26 258 104Q286 186 226 242Q150 290 80 246Q42 220 36 156Z" fill="#7fe0c4" ${j}/><path d="M60 156Q54 78 130 66Q212 52 238 112Q256 178 210 222Q150 258 94 226Q64 206 60 156Z" fill="#c9fff0" opacity=".75"/><circle cx="156" cy="146" r="46" fill="#8b3fd6" ${j}/><path d="M138 124q36 10 0 24t36 20M174 124q-36 10 0 24t-36 20" fill="none" stroke="#ffc53d" stroke-width="6" stroke-linecap="round"/><path d="M82 176q14-20 34-8t-4 24-30-16ZM196 206q8-20 26-10t-8 24-18-14ZM98 104q12-14 24-4t-6 16-18-12Z" fill="#ff7a1c" ${he}/><circle cx="214" cy="112" r="9" fill="#2f7fe0"/><circle cx="110" cy="220" r="8" fill="#2f7fe0"/><circle cx="72" cy="142" r="7" fill="#2f7fe0"/>`,schlittschuh:`<path d="M84 30H164L176 124Q182 150 226 156Q262 164 260 208H80Z" fill="#fff" ${j}/><path d="M84 30H164l3 22H84Z" fill="#c9d1de" ${he}/><path d="M168 74l-26 6M172 98l-26 8M178 122l-26 14M196 140l-18 20" stroke="#2f7fe0" stroke-width="8" stroke-linecap="round"/><path d="M80 208H262v14H80Z" fill="#7a4a1c" ${he}/><path d="M106 222v22M230 222v22" stroke="#7b869c" stroke-width="14"/><path d="M60 248H258Q282 248 284 226" fill="none" stroke="#aab5c8" stroke-width="13" stroke-linecap="round"/><path d="M0 268h300v32H0Z" fill="#d9f1ff"/><path d="M24 286q80-22 150 0" fill="none" stroke="#7fb4e0" stroke-width="5" stroke-linecap="round"/><path d="M36 60l6 14 14 6-14 6-6 14-6-14-14-6 14-6ZM248 64l6 14 14 6-14 6-6 14-6-14-14-6 14-6Z" fill="#6fc0ff"/>`,handy:`<g transform="rotate(-10 150 150)"><rect x="92" y="28" width="116" height="236" rx="22" fill="${ue}"/><rect x="102" y="46" width="96" height="198" rx="10" fill="#1f55b8"/><circle cx="150" cy="96" r="26" fill="#ffd9bd" ${he}/><path d="M118 158Q120 126 150 126T182 158Z" fill="#53659a" ${he}/><text x="150" y="184" text-anchor="middle" font-family="Titel" font-weight="800" font-size="22" fill="#fff">KANZLER</text><circle cx="124" cy="216" r="17" fill="#ff4d5e"/><circle cx="178" cy="216" r="17" fill="#35d07f"/><path d="M116 219q8-8 16 0M170 219q8-8 16 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g><path d="M52 90q-20 40 0 84M30 74q-28 58 0 116M250 90q20 40 0 84M272 74q28 58 0 116" fill="none" stroke="#ffc53d" stroke-width="10" stroke-linecap="round"/>`,pinguinfrage:`<path d="M0 0h300v300H0Z" fill="#bfe0f5"/><path d="M0 192Q150 172 300 192V300H0Z" fill="#fff" ${he}/><path d="M36 268l12-6M62 252l12-6M44 246l12-5M88 238l10-5" stroke="#9db4dc" stroke-width="7" stroke-linecap="round"/><path d="M120 236Q104 172 126 142Q132 108 158 110T186 146Q202 184 184 236Q152 254 120 236Z" fill="${ue}"/><path d="M168 236Q150 180 168 146Q176 150 180 160Q190 200 178 234Z" fill="#fff"/><path d="M180 130l22 5-20 9Z" fill="#ff7a1c" ${he}/><circle cx="168" cy="130" r="8" fill="#fff"/><circle cx="170" cy="130" r="4" fill="${ue}"/><path d="M130 166Q104 190 110 218" fill="none" stroke="${ue}" stroke-width="14" stroke-linecap="round"/><path d="M130 244h20M160 244h22" stroke="#ff7a1c" stroke-width="10" stroke-linecap="round"/><text x="232" y="92" text-anchor="middle" font-family="Titel" font-weight="800" font-size="84" fill="#d3164f">?</text><text x="66" y="112" text-anchor="middle" font-family="Titel" font-weight="800" font-size="60" fill="#5f77ad">?</text>`,zahlen:`<g transform="translate(82 86)"><circle r="52" fill="#d3164f" ${j}/><text y="24" text-anchor="middle" font-family="Titel" font-weight="800" font-size="70" fill="#fff" stroke="${ue}" stroke-width="8" paint-order="stroke">1</text></g><g transform="translate(214 132)"><circle r="52" fill="#ff7a1c" ${j}/><text y="24" text-anchor="middle" font-family="Titel" font-weight="800" font-size="70" fill="#fff" stroke="${ue}" stroke-width="8" paint-order="stroke">2</text></g><g transform="translate(104 220)"><circle r="52" fill="#2f7fe0" ${j}/><text y="24" text-anchor="middle" font-family="Titel" font-weight="800" font-size="70" fill="#fff" stroke="${ue}" stroke-width="8" paint-order="stroke">3</text></g>`,pinguin:`<path d="M0 0h300v300H0Z" fill="#bfe0f5"/><path d="M96 190L190 74L240 134L268 104L330 200Z" fill="#8fa9cc" ${he}/><path d="M190 74l-26 34 18-4 12 14 14-14ZM268 104l-14 18 12 2 10 8Z" fill="#fff"/><path d="M0 192Q150 172 300 192V300H0Z" fill="#fff" ${he}/><path d="M36 268l12-6M62 252l12-6M44 246l12-5M88 238l10-5" stroke="#9db4dc" stroke-width="7" stroke-linecap="round"/><path d="M120 236Q104 172 126 142Q132 108 158 110T186 146Q202 184 184 236Q152 254 120 236Z" fill="${ue}"/><path d="M168 236Q150 180 168 146Q176 150 180 160Q190 200 178 234Z" fill="#fff"/><path d="M180 130l22 5-20 9Z" fill="#ff7a1c" ${he}/><circle cx="168" cy="130" r="8" fill="#fff"/><circle cx="170" cy="130" r="4" fill="${ue}"/><path d="M130 166Q104 190 110 218" fill="none" stroke="${ue}" stroke-width="14" stroke-linecap="round"/><path d="M130 244h20M160 244h22" stroke="#ff7a1c" stroke-width="10" stroke-linecap="round"/>`,kolben:`<path d="M122 30H178M130 32V116L56 238Q44 268 78 270H222Q256 268 244 238L170 116V32" fill="#eef5ff" ${j}/><path d="M98 172H202L240 238Q248 264 222 266H78Q52 264 60 238Z" fill="#8b3fd6"/><circle cx="118" cy="224" r="13" fill="#c99bff"/><circle cx="168" cy="204" r="9" fill="#c99bff"/><circle cx="190" cy="240" r="11" fill="#c99bff"/><circle cx="150" cy="142" r="8" fill="#c99bff"/><path d="M130 32V116L56 238Q44 268 78 270H222Q256 268 244 238L170 116V32" fill="none" ${j}/><path d="M226 40l7 18 18 7-18 7-7 18-7-18-18-7 18-7ZM64 70l6 15 15 6-15 6-6 15-6-15-15-6 15-6Z" fill="#ffc53d" ${he}/>`,laptop:`<rect x="50" y="56" width="200" height="140" rx="14" fill="#27355f" ${j}/><rect x="66" y="72" width="168" height="108" fill="#2f7fe0"/><path d="M118 146q32-26 64 0" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><circle cx="128" cy="108" r="8" fill="#fff"/><circle cx="172" cy="108" r="8" fill="#fff"/><path d="M26 204H274L262 232H38Z" fill="#c9d1de" ${j}/><path d="M236 24l44 78h-88Z" fill="#ffc53d" ${j}/><path d="M236 54v22" stroke="${ue}" stroke-width="9" stroke-linecap="round"/><circle cx="236" cy="90" r="5" fill="${ue}"/>`,einbrecher:`<path d="M70 300Q74 214 150 212T230 300Z" fill="#fff" ${j}/><path d="M80 252h142M72 280h156M96 228h110" stroke="${ue}" stroke-width="13"/><path d="M96 130Q96 70 150 70T204 130Q206 208 150 212T96 130Z" fill="#ffd9bd" ${j}/><path d="M88 104Q90 40 150 40T212 104Z" fill="#27355f" ${j}/><path d="M92 112H208V152Q186 160 168 144H132Q114 160 92 152Z" fill="${ue}"/><ellipse cx="124" cy="132" rx="13" ry="10" fill="#fff"/><ellipse cx="176" cy="132" rx="13" ry="10" fill="#fff"/><circle cx="128" cy="132" r="5" fill="${ue}"/><circle cx="180" cy="132" r="5" fill="${ue}"/><path d="M128 184q22 14 44 0" fill="none" ${j}/><path d="M236 60l10 24M264 96l-22 8" stroke="#ffc53d" stroke-width="9" stroke-linecap="round"/>`,pudding:`<ellipse cx="150" cy="240" rx="126" ry="28" fill="#fff" ${j}/><path d="M92 110H208L236 226Q150 254 64 226Z" fill="#ffd66b" ${j}/><path d="M88 108Q90 82 150 82T212 108Q216 138 202 140T184 128 168 150 148 130 130 156 112 130 92 136 88 108Z" fill="#8a4a1c" ${j}/><path d="M112 98q16-6 32-6" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/><circle cx="154" cy="66" r="18" fill="#d8232f" ${j}/><path d="M158 50q4-22 22-26" fill="none" stroke="#3a7a2c" stroke-width="7" stroke-linecap="round"/><path d="M262 60L226 160" stroke="#9aa4b8" stroke-width="13" stroke-linecap="round"/><ellipse cx="220" cy="172" rx="15" ry="23" fill="#c9d1de" ${he} transform="rotate(20 220 172)"/>`,gitarre:`<path d="M150 168L252 40l22 18-104 128Z" fill="#7a4a1c" ${j}/><path d="M244 34l28-20 26 22-20 28Z" fill="${ue}"/><path d="M60 178Q80 138 122 150 148 158 160 172 176 188 168 214 158 262 106 280 52 292 30 252 22 208 60 178Z" fill="#e0a052" ${j}/><circle cx="112" cy="212" r="25" fill="#3a2410" ${he}/><path d="M66 238l28 28M80 252L262 36" stroke="#fff" stroke-width="4"/><path d="M36 60Q32 22 70 22T108 60H36ZM22 62H122" fill="${ue}" stroke="${ue}" stroke-width="9" stroke-linecap="round"/>`,banane:`<path d="M64 52Q50 40 66 32L88 34 92 58Q100 154 178 192 224 212 258 200L272 214Q264 246 206 252 124 254 82 184 52 124 64 52Z" fill="#ffd21a" ${j}/><path d="M80 70Q84 170 172 214 218 232 254 220" fill="none" stroke="#c99a10" stroke-width="5" stroke-linecap="round"/><path d="M62 34l26 2 2 20-26-2ZM256 200l16 14-8 14-14-10Z" fill="#5a3a16"/><text x="214" y="120" text-anchor="middle" font-family="Titel" font-weight="800" font-size="92" fill="#d3164f">?</text>`,ubahn:`<path d="M0 0h300v300H0Z" fill="#53659a"/><path d="M54 270V96Q54 42 110 42H190Q246 42 246 96V270Z" fill="#c9d1de" ${j}/><path d="M78 100Q78 70 108 70H192Q222 70 222 100V158H78Z" fill="#bfe6ff" ${j}/><path d="M150 70v88" ${j}/><path d="M54 186H246V210H54Z" fill="#d8232f"/><circle cx="92" cy="236" r="14" fill="#ffe14a" ${he}/><circle cx="208" cy="236" r="14" fill="#ffe14a" ${he}/><g transform="translate(222 222)"><circle r="56" fill="#fff" stroke="#d8232f" stroke-width="13"/><text y="24" text-anchor="middle" font-family="Titel" font-weight="800" font-size="70" fill="${ue}">?</text><path d="M-38-38L38 38" stroke="#d8232f" stroke-width="13"/></g>`,durian:`<path d="M150 60Q146 34 164 16" fill="none" stroke="#7a4a1c" stroke-width="15" stroke-linecap="round"/><path d="${Array.from({length:44},(i,e)=>{let t=e/44*Math.PI*2,n=e%2?88:114;return`${e?"L":"M"}${(150+Math.cos(t)*n*.95).toFixed(0)} ${(164+Math.sin(t)*n).toFixed(0)}`}).join("")}Z" fill="#8fae3a" ${j}/>${[[110,110],[150,100],[92,150],[196,118],[100,200],[210,160],[204,208],[146,70]].map(([i,e])=>`<path d="M${i-10} ${e+8}l10-20 10 20Z" fill="#6f8c26" ${he}/>`).join("")}<path d="M122 146Q150 120 178 146T176 230Q150 254 124 230T122 146Z" fill="#fff2b8" ${j}/><ellipse cx="150" cy="168" rx="20" ry="24" fill="#ffd21a" ${he}/><ellipse cx="150" cy="212" rx="18" ry="19" fill="#ffd21a" ${he}/><path d="M34 60q-14-14 0-28t0-26M268 66q-14-14 0-28t0-26" fill="none" stroke="#6f8c26" stroke-width="9" stroke-linecap="round"/>`,apfel:`<path d="M0 176q38-16 75 0t75 0 75 0 75 0V300H0Z" fill="#4aa3df"/><path d="M150 96Q146 60 168 40" fill="none" stroke="#7a4a1c" stroke-width="11" stroke-linecap="round"/><path d="M158 66Q186 28 226 46 216 84 172 82Z" fill="#4cc36a" ${j}/><path d="M150 100Q116 78 84 100 54 126 70 180 88 236 122 238 138 238 150 230 162 238 178 238 212 236 230 180 246 126 216 100 184 78 150 100Z" fill="#ff4254" ${j}/><path d="M92 124q8-14 24-14" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none" opacity=".8"/><path d="M0 196q38-16 75 0t75 0 75 0 75 0V300H0Z" fill="#4aa3df" opacity=".72"/><path d="M0 196q38-16 75 0t75 0 75 0 75 0M0 244q38-16 75 0t75 0 75 0 75 0" fill="none" stroke="#fff" stroke-width="7" opacity=".8"/>`,kiwi:`<ellipse cx="116" cy="136" rx="92" ry="84" fill="#8a5a2c" ${j}/><path d="M50 104l8 6M70 80l6 8M96 66l3 9M54 160l9-3M84 196l5-8M46 132l9 1" stroke="#5a3a16" stroke-width="5" stroke-linecap="round"/><circle cx="184" cy="184" r="88" fill="#8a5a2c" ${j}/><circle cx="184" cy="184" r="76" fill="#8fd14a"/><circle cx="184" cy="184" r="52" fill="#b9e87a"/><ellipse cx="184" cy="184" rx="22" ry="20" fill="#f6fbd8"/>${Array.from({length:16},(i,e)=>{let t=e/16*Math.PI*2;return`<ellipse cx="${(184+Math.cos(t)*40).toFixed(0)}" cy="${(184+Math.sin(t)*40).toFixed(0)}" rx="8" ry="4" fill="${ue}" transform="rotate(${(t*57.3).toFixed(0)} ${(184+Math.cos(t)*40).toFixed(0)} ${(184+Math.sin(t)*40).toFixed(0)})"/>`}).join("")}`,roboter:`<path d="M150 62V34" ${j}/><circle cx="150" cy="28" r="13" fill="#ff4254" ${he}/><rect x="56" y="62" width="188" height="150" rx="34" fill="#c9d1de" ${j}/><path d="M36 116v44M264 116v44" stroke="${ue}" stroke-width="17" stroke-linecap="round"/><rect x="80" y="92" width="140" height="70" rx="28" fill="${ue}"/><circle cx="118" cy="127" r="17" fill="#5ff0ff"/><circle cx="182" cy="127" r="17" fill="#5ff0ff"/><path d="M112 186h76" stroke="${ue}" stroke-width="9" stroke-linecap="round" stroke-dasharray="12 12"/><path d="M92 300Q94 236 150 234T210 300Z" fill="#8d97ab" ${j}/><circle cx="150" cy="268" r="12" fill="#ffc53d" ${he}/>`,pixel:`${["#27355f","#4a93ff","#ffc53d","#4a93ff","#27355f","#4a93ff","#ffc53d","#ff7a1c","#ffc53d","#4a93ff","#ffc53d","#ff7a1c","#ff4254","#ff7a1c","#ffc53d","#45d16c","#ffc53d","#ff7a1c","#ffc53d","#45d16c","#2f9e52","#45d16c","#2f9e52","#45d16c","#2f9e52"].map((i,e)=>`<path d="M${30+e%5*48} ${30+Math.floor(e/5)*48}h49v49h-49Z" fill="${i}"/>`).join("")}<path d="M30 30h240v240H30Z" fill="none" ${j}/>`,klappe:`<path d="M40 122H262V256H40Z" fill="#27355f" ${j}/><path d="M40 118L34 80 250 30 260 68Z" fill="#fff" ${j}/><path d="M62 74l26 32M112 62l26 32M162 50l26 33M212 39l26 33" stroke="${ue}" stroke-width="17"/><path d="M40 122H262V152H40Z" fill="#fff" ${j}/><path d="M70 122l-18 30M120 122l-18 30M170 122l-18 30M220 122l-18 30" stroke="${ue}" stroke-width="15"/><path d="M128 176l54 30-54 30Z" fill="#ffc53d" ${he}/>`,palette:`<path d="M150 40Q272 40 274 142Q272 194 212 186Q176 182 182 216Q190 262 138 260Q28 250 28 148Q32 42 150 40Z" fill="#e8cfa0" ${j}/><circle cx="92" cy="112" r="22" fill="#d8232f" ${he}/><circle cx="150" cy="84" r="22" fill="#ffc53d" ${he}/><circle cx="212" cy="112" r="22" fill="#4cc36a" ${he}/><circle cx="76" cy="172" r="22" fill="#2f7fe0" ${he}/><circle cx="118" cy="216" r="20" fill="#8b3fd6" ${he}/>`,daumen:`<path d="M116 132L142 38Q176 34 174 76L166 118H238Q264 122 256 148Q262 170 246 178Q250 202 232 208Q232 238 204 238H124Z" fill="#ffd9bd" ${j}/><path d="M40 126H116V244H40Z" fill="#2f7fe0" ${j}/><path d="M246 178h-36M232 208h-26" ${he}/>`,lupe:`<path d="M186 186L266 266" stroke="${ue}" stroke-width="40" stroke-linecap="round"/><path d="M190 190L264 264" stroke="#ff7a1c" stroke-width="26" stroke-linecap="round"/><circle cx="126" cy="126" r="88" fill="#dff3ff" ${j} stroke-width="14"/><text x="124" y="172" text-anchor="middle" font-family="Titel" font-weight="800" font-size="136" fill="#d3164f">?</text>`},Tl={bobbycar:"#d8121f",einkauf:"#cd1719",eule:"#58cc02",briefkasten:"#ffcc00"},W2=[...Object.keys(Sl),...Object.keys(Tl)],El=i=>Sl[i]?`<svg class="bild" viewBox="0 0 300 300" aria-hidden="true">${Sl[i]}</svg>`:Tl[i]?ts(i,Tl[i]):"";var wh={2744:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#88C9F9" d="M19 27.586V8.415l4.828-4.829s.707-.707 0-1.415c-.707-.707-1.414 0-1.414 0L19 5.586V1s0-1-1-1-1 1-1 1v4.586l-3.414-3.415s-.707-.707-1.414 0c-.707.708 0 1.415 0 1.415L17 8.415v19.171l-4.828 4.828s-.707.707 0 1.414 1.414 0 1.414 0L17 30.414V35s0 1 1 1 1-1 1-1v-4.586l3.414 3.414s.707.707 1.414 0 0-1.414 0-1.414L19 27.586z"/><path fill="#88C9F9" d="M34.622 20.866c-.259-.966-1.225-.707-1.225-.707l-6.595 1.767-16.603-9.586-1.767-6.595s-.259-.966-1.225-.707C6.24 5.297 6.5 6.263 6.5 6.263l1.25 4.664-3.972-2.294s-.866-.5-1.366.366c-.5.866.366 1.366.366 1.366l3.971 2.293-4.664 1.249s-.967.259-.707 1.225c.259.967 1.225.708 1.225.708l6.596-1.767 16.603 9.586 1.767 6.596s.259.966 1.225.707c.966-.26.707-1.225.707-1.225l-1.25-4.664 3.972 2.293s.867.5 1.367-.365c.5-.867-.367-1.367-.367-1.367l-3.971-2.293 4.663-1.249c0-.001.966-.26.707-1.226z"/><path fill="#88C9F9" d="m33.915 13.907-4.664-1.25 3.972-2.293s.867-.501.367-1.367c-.501-.867-1.367-.366-1.367-.366l-3.971 2.292 1.249-4.663s.259-.966-.707-1.225c-.966-.259-1.225.707-1.225.707l-1.767 6.595-16.604 9.589-6.594-1.768s-.966-.259-1.225.707c-.26.967.707 1.225.707 1.225l4.663 1.249-3.971 2.293s-.865.501-.365 1.367c.5.865 1.365.365 1.365.365l3.972-2.293-1.25 4.663s-.259.967.707 1.225c.967.26 1.226-.706 1.226-.706l1.768-6.597 16.604-9.585 6.595 1.768s.966.259 1.225-.707c.255-.967-.71-1.225-.71-1.225z"/></svg>',"1f400":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#EA596E" d="M30 36H6a1 1 0 1 1 0-2h24c2.542 0 4-1.367 4-3.75 0-1.537-1.643-3.25-4-3.25h-7a1 1 0 1 1 0-2h7c3.589 0 6 2.715 6 5.25 0 3.493-2.355 5.75-6 5.75z"/><path fill="#66757F" d="M12 24.5c0-3.037 3.604-5.938 1-7.5-3.407-2.044-6.879 4.293-9 5-3 1-4 3.407-4 5 0 1.838 1.986 1.725 5 2 1.906.175 5.594.125 9 1 2.942.756-2-2.462-2-5.5z"/><path fill="#66757F" d="M33 23.5C33 15 29.247 11 24 11c-10 0-14 7-14 14 0 5.247 6.753 6 12 6s11-2.253 11-7.5z"/><path fill="#66757F" d="M9.781 17.844c0-2.594-2.375-3.219-1.188-5.031.706-1.078 2.588-.635 3.051-.582-.037 1.332 1.605 1.875 2.054 1.049.378.372.71.83.962 1.361.914 1.923-.461 4.49-1.958 5.201-1.494.711-2.921.132-2.921-1.998z"/><path fill="#E6AAAA" d="M13.633 16.14c.084 1.279-.481 2.67-1.396 2.915-.914.246-1.277-.728-1.608-1.961-.331-1.233-.95-2.686-.036-2.932.915-.246 2.931.317 3.04 1.978z"/><circle cx="8" cy="23" r="1" fill="#292F33"/><path fill="#66757F" d="M10.594 18.312c-1.26-1.717-2.834-1.977-4.49-1.979-.729 0-.687.479-.104.542 1.076.115 1.963.406 2.077.667.076.175-.702-.042-1.431-.042-1.167 0-1.042.298-.167.521 1.875.479 1.833 1.219 2.896 1.188 1.063-.033 1.219-.897 1.219-.897zm15.848-6.987c-1.65-.616-3.942-2.241-6.192-1.991-.751.083-.462.519 0 .625.609.141 1.438.704 1.731.933.281.219-2.314-.558-4.065.109-.872.332-.514.562.031.5.816-.094 1.609.172 2.641.797 1.031.624 6.932-.571 5.854-.973z"/></svg>',"1f468-200d-1f373":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#E1E8ED" d="M36 36v-2a6 6 0 0 0-6-6H14a6 6 0 0 0-6 6v2h28z"/><path fill="#269" d="m22 36 5-8H17z"/><path fill="#FFDC5D" d="M17.64 28.038c0 1.962 8.72 1.962 8.72 0v-3.749h-8.72v3.749z"/><path fill="#F9CA55" d="M17.632 25.973c1.216 1.374 2.724 1.746 4.364 1.746 1.639 0 3.146-.373 4.363-1.746v-3.491h-8.728v3.491z"/><path fill="#FFDC5D" d="M15.444 15.936c0 1.448-.734 2.622-1.639 2.622s-1.639-1.174-1.639-2.622.734-2.623 1.639-2.623c.905-.001 1.639 1.174 1.639 2.623m16.389 0c0 1.448-.733 2.622-1.639 2.622-.905 0-1.639-1.174-1.639-2.622s.733-2.623 1.639-2.623c.906-.001 1.639 1.174 1.639 2.623"/><path fill="#FFDC5D" d="M13.477 16.959c0-5.589 3.816-10.121 8.523-10.121s8.522 4.532 8.522 10.121S26.707 27.08 22 27.08c-4.706 0-8.523-4.531-8.523-10.121"/><path fill="#C1694F" d="M22 23.802c-2.754 0-3.6-.705-3.741-.848a.655.655 0 0 1 .902-.95c.052.037.721.487 2.839.487 2.2 0 2.836-.485 2.842-.49a.638.638 0 0 1 .913.015.669.669 0 0 1-.014.938c-.141.143-.987.848-3.741.848"/><path fill="#FFAC33" d="M22 3.48c5.648 0 9.178 4.168 9.178 7.641s-.706 4.863-1.412 3.473l-1.412-2.778s-4.235 0-5.647-1.39c0 0 2.118 4.168-2.118 0 0 0 .706 2.779-3.53-.694 0 0-2.118 1.389-2.824 4.862-.196.964-1.412 0-1.412-3.473C12.822 7.648 15.646 3.48 22 3.48"/><path fill="#662113" d="M18 17c-.55 0-1-.45-1-1v-1c0-.55.45-1 1-1s1 .45 1 1v1c0 .55-.45 1-1 1m8 0c-.55 0-1-.45-1-1v-1c0-.55.45-1 1-1s1 .45 1 1v1c0 .55-.45 1-1 1"/><path fill="#C1694F" d="M22.75 19.75h-1.5c-.413 0-.75-.337-.75-.75s.337-.75.75-.75h1.5c.413 0 .75.337.75.75s-.337.75-.75.75"/><path fill="#CCD6DD" d="M31.178 12S28.556 13 22 13s-9.178-1-9.178-1V6h18.355v6z"/><path fill="#99AAB5" d="M16 11.25a.5.5 0 0 1-1 0v-3a.5.5 0 0 1 1 0v3zm13 0a.5.5 0 0 1-1 0v-3a.5.5 0 0 1 1 0v3zm-10 .4a.5.5 0 0 1-1 0v-3a.5.5 0 0 1 1 0v3zm3.5.1a.5.5 0 0 1-1 0v-3a.5.5 0 0 1 1 0v3zm3.5-.1a.5.5 0 0 1-1 0v-3a.5.5 0 0 1 1 0v3z"/><path fill="#E1E8ED" d="M28.25 0c-1.157 0-2.237.32-3.167.869a6.207 6.207 0 0 0-6.25-.051A6.212 6.212 0 0 0 15.75 0C12.298 0 9.5 2.798 9.5 6.25S20.794 9.5 21.916 9.5c1.157 0 12.584.202 12.584-3.25S31.701 0 28.25 0z"/><path fill="#99AAB5" d="M10 24.75C10 28.202 7.985 30 5.5 30S1 28.202 1 24.75s2.015-7.25 4.5-7.25 4.5 3.798 4.5 7.25z"/><path fill="#99AAB5" d="M4.5 28h2v8h-2z"/><path fill="#C1694F" d="M10 24.75C10 28.202 7.985 30 5.5 30S1 28.202 1 24.75s2.015-7.25 4.5-7.25 4.5 3.798 4.5 7.25z"/><path fill="#C1694F" d="M4.5 28h2v8h-2z"/><path fill="#CCD6DD" d="M14.894 4.489a.499.499 0 0 0 .594-.383c.031-.145.334-1.441 1.319-2.212.76-.595 1.749-.987 2.007-1.084a6.234 6.234 0 0 0-1.268-.535c-.423.21-.914.486-1.355.832-1.236.967-1.617 2.492-1.681 2.788a.502.502 0 0 0 .384.594zm12.157-2.586c.986.772 1.289 2.066 1.319 2.211a.5.5 0 0 0 .978-.21c-.064-.296-.443-1.82-1.681-2.789a7.874 7.874 0 0 0-1.309-.809 6.22 6.22 0 0 0-1.237.542c.337.132 1.227.504 1.93 1.055z"/></svg>',"1f372":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#292F33" d="M13.037 34.816C.794 33.013 1 20.719 1 17h34c0 1.914.087 15.77-13.125 17.918-2.042.332-6.458.249-8.838-.102z"/><path fill="#66757F" d="M33.388 13.247c2.467-5.574-8.331-5.254-11.035-4.382A37.649 37.649 0 0 0 18 8.611c-9.389 0-17 3.228-17 8.444 0 1.009.291 1.979.818 2.891-4.327 5.712 4.246 6.786 9.184 5.71 2.136.537 4.5.844 6.998.844 9.389 0 17-4.229 17-9.444 0-1.43-.589-2.704-1.612-3.809z"/><ellipse cx="18" cy="18" fill="#FFCC4D" rx="15" ry="7"/><path fill="#77B255" d="M4 16c-.542-2.169 2-6 7-5 1-1 2.838-2 6-2 2 0 5.612 1.775 4 5-1 2-5 5-10 3-1 1-6 3-7-1z"/><path fill="#5C913B" d="M12 17c-.249.036-.471.073-.678.111C16.17 18.857 20.022 15.956 21 14c1.078-2.156-.181-3.66-1.731-4.423.394 1.822-1.128 6.546-7.269 7.423z"/><path fill="#D99E82" d="M5 16c.525-1.313 5-3 10 3 1 1 4.586 1.586 6 3 1 1 0 2-4 2S3 21 5 16z"/><path fill="#B27962" d="M6.041 20.018C8.589 22.561 14.231 24 17 24c4 0 5-1 4-2-.326-.326-.77-.607-1.268-.86-3.204 1.733-11.68-.144-13.691-1.122z"/><path fill="#FFE8B6" d="M27 19.001c-.209 0-.423-.034-.633-.104l-3-1a2 2 0 0 1 1.265-3.795l3 1A2 2 0 0 1 27 19.001zM26 22h-2a1 1 0 1 1 0-2h2a1 1 0 1 1 0 2z"/></svg>',"1f5fc":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#BE1931" d="M16.103 26h3v10h-3z"/><path fill="#DD2E44" d="m20.719 19.459-6.233.002c-.029.104-2.745 9.524-12.025 16.539h5.825c2.453-1.656 5.72-2.678 9.316-2.678 3.596 0 6.864 1.022 9.317 2.678h5.827c-9.245-6.998-11.998-16.437-12.027-16.541zm-3.116 10.863c-2.151 0-4.202.329-6.093.906a38.99 38.99 0 0 0 3.119-4.717h5.947a38.912 38.912 0 0 0 3.119 4.717 20.835 20.835 0 0 0-6.092-.906z"/><path fill="#DD2E44" d="M14.539 16.038a39.057 39.057 0 0 1-.785 3.5h7.755a38.714 38.714 0 0 1-.785-3.5h-6.185z"/><path fill="#CDD6DD" d="m23.42 19.586-.875-.642a.268.268 0 0 0-.158-.051H12.84a.268.268 0 0 0-.158.051l-.875.642a.25.25 0 0 0-.102.215s.204 3.441.265 3.552c.073.133.508.48.588.48h10.111c.08 0 .514-.346.588-.48.062-.112.265-3.552.265-3.552a.245.245 0 0 0-.102-.215zm-3.221-6.881h-5.136a77.449 77.449 0 0 1-.524 3.333h6.184a77.449 77.449 0 0 1-.524-3.333z"/><path fill="#DD2E44" d="M19.774 9.205h-4.286a124.974 124.974 0 0 1-.425 3.5h5.136a128.847 128.847 0 0 1-.425-3.5z"/><path fill="#CDD6DD" d="M19.657 8.089c-.025.004-4.021.002-4.051-.003-.034.334-.073.704-.118 1.119h4.286l-.117-1.116z"/><path fill="#AAB8C2" d="M19.657 8.089c-.059-.571-.135-1.281-.135-1.281h-3.781s-.076.709-.135 1.278c.03.005 4.026.007 4.051.003z"/><path fill="#E1E8ED" d="M15.175 5.901v1.318c0 .276.233.5.521.5h3.888a.511.511 0 0 0 .521-.5V5.901h-4.93z"/><path fill="#DD2E44" d="M19.583 4.083h-1.099L18.279.325a.179.179 0 0 0-.182-.175h-.848a.178.178 0 0 0-.182.175l-.205 3.758h-1.166a.511.511 0 0 0-.521.5v1.318h4.929V4.583a.51.51 0 0 0-.521-.5z"/></svg>',"26a1":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#FFAC33" d="M32.938 15.651A1.002 1.002 0 0 0 32 15H19.925L26.89 1.458A.999.999 0 0 0 26 0a1 1 0 0 0-.653.243L18 6.588 3.347 19.243A1 1 0 0 0 4 21h12.075L9.11 34.542A.999.999 0 0 0 10 36a1 1 0 0 0 .653-.243L18 29.412l14.653-12.655a1 1 0 0 0 .285-1.106z"/></svg>',"1f697":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#DD2E44" d="M13 32h20s3 0 3-4c0-2 0-6-1-7s-8-7-11-7h-6c-3 0-10 7-10 7l-4 1s-3 1-3 3v3s-1 .338-1 1.957C0 32 2 32 2 32h11z"/><path fill="#BBDDF5" d="M20 16h-2c-2 0-8 6-8 6s4.997-.263 10-.519V16zm10 3c-1-1-5-3-7-3h-1v5.379c4.011-.204 7.582-.379 8-.379 1 0 1-1 0-2z"/><circle cx="10" cy="31" r="4" fill="#292F33"/><circle cx="10" cy="31" r="2" fill="#CCD6DD"/><circle cx="27" cy="31" r="4" fill="#292F33"/><circle cx="27" cy="31" r="2" fill="#CCD6DD"/></svg>',"23f0":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#FFCC4D" d="M20 6.042c0 1.112-.903 2.014-2 2.014s-2-.902-2-2.014V2.014C16 .901 16.903 0 18 0s2 .901 2 2.014v4.028z"/><path fill="#FFAC33" d="M9.18 36c-.224 0-.452-.052-.666-.159a1.521 1.521 0 0 1-.667-2.027l8.94-18.127c.252-.512.768-.835 1.333-.835s1.081.323 1.333.835l8.941 18.127a1.52 1.52 0 0 1-.666 2.027 1.482 1.482 0 0 1-1.999-.676L18.121 19.74l-7.607 15.425A1.49 1.49 0 0 1 9.18 36z"/><path fill="#58595B" d="M18.121 20.392a.985.985 0 0 1-.702-.295L3.512 5.998c-.388-.394-.388-1.031 0-1.424s1.017-.393 1.404 0L18.121 17.96 31.324 4.573a.985.985 0 0 1 1.405 0 1.017 1.017 0 0 1 0 1.424l-13.905 14.1a.992.992 0 0 1-.703.295z"/><path fill="#DD2E44" d="M34.015 19.385c0 8.898-7.115 16.111-15.894 16.111-8.777 0-15.893-7.213-15.893-16.111 0-8.9 7.116-16.113 15.893-16.113 8.778-.001 15.894 7.213 15.894 16.113z"/><path fill="#E6E7E8" d="M30.041 19.385c0 6.674-5.335 12.084-11.92 12.084-6.583 0-11.919-5.41-11.919-12.084C6.202 12.71 11.538 7.3 18.121 7.3c6.585-.001 11.92 5.41 11.92 12.085z"/><path fill="#FFCC4D" d="M30.04 1.257a5.899 5.899 0 0 0-4.214 1.77l8.429 8.544A6.064 6.064 0 0 0 36 7.299c0-3.336-2.669-6.042-5.96-6.042zm-24.08 0a5.9 5.9 0 0 1 4.214 1.77l-8.429 8.544A6.064 6.064 0 0 1 0 7.299c0-3.336 2.668-6.042 5.96-6.042z"/><path fill="#414042" d="M23 20h-5a1 1 0 0 1-1-1v-9a1 1 0 0 1 2 0v8h4a1 1 0 1 1 0 2z"/></svg>',"1f468-200d-1f52c":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#CCD6DD" d="M36 36v-4a6 6 0 0 0-6-6H14a6 6 0 0 0-6 6v4h28z"/><path fill="#FFDC5D" d="m18 27 4 4 4-4v-5h-8z"/><path fill="#F9CA55" d="M18 24c1.216 1.374 2.355 1.719 3.996 1.719 1.639 0 2.787-.346 4.004-1.719v-4h-8v4z"/><path fill="#FFDC5D" d="M15.444 13.936c0 1.448-.734 2.622-1.639 2.622s-1.639-1.174-1.639-2.622.734-2.623 1.639-2.623c.905-.001 1.639 1.174 1.639 2.623m16.389 0c0 1.448-.733 2.622-1.639 2.622-.905 0-1.639-1.174-1.639-2.622s.733-2.623 1.639-2.623c.906-.001 1.639 1.174 1.639 2.623"/><path fill="#FFDC5D" d="M13.477 14.96c0-5.589 3.816-10.121 8.523-10.121s8.522 4.532 8.522 10.121S26.707 25.081 22 25.081c-4.706-.001-8.523-4.532-8.523-10.121"/><path fill="#C1694F" d="M22 21.802c-2.754 0-3.6-.705-3.741-.848a.655.655 0 0 1 .902-.95c.052.037.721.487 2.839.487 2.2 0 2.836-.485 2.842-.49a.638.638 0 0 1 .913.015.669.669 0 0 1-.014.938c-.141.143-.987.848-3.741.848"/><path fill="#FFAC33" d="M22 1.48c5.648 0 9.178 4.168 9.178 7.641s-.706 4.863-1.412 3.473l-1.412-2.778s-4.235 0-5.647-1.39c0 0 2.118 4.168-2.118 0 0 0 .706 2.779-3.53-.694 0 0-2.118 1.389-2.824 4.862-.196.964-1.412 0-1.412-3.473C12.822 5.648 15.646 1.48 22 1.48"/><path fill="#662113" d="M18 15c-.55 0-1-.45-1-1v-1c0-.55.45-1 1-1s1 .45 1 1v1c0 .55-.45 1-1 1m8 0c-.55 0-1-.45-1-1v-1c0-.55.45-1 1-1s1 .45 1 1v1c0 .55-.45 1-1 1"/><path fill="#C1694F" d="M22.75 17.75h-1.5c-.413 0-.75-.337-.75-.75s.337-.75.75-.75h1.5c.413 0 .75.337.75.75s-.337.75-.75.75"/><path fill="#66757F" d="M19.059 36 18 26.781s1.41 1.645 4 1.645 4.219-1.645 4.219-1.645L24.996 36h-5.937z"/><path fill="#F5F8FA" d="M18.081 25.25C18.647 25.816 21 36 21 36h-3.156l-1.704-2.562 1.704-2.835-2.017-.634.254-3.957s1.729-1.033 2-.762m7.838 0C25.353 25.816 23 36 23 36h3.156l1.704-2.562-1.704-2.835 2.017-.634-.254-3.957s-1.729-1.033-2-.762"/><path fill="#FFF" d="M14.753 10.75h14.5V16h-14.5z" opacity=".4"/><path fill="#F5F8FA" d="M29 10H15c-1 0-1 1-1 1v4c0 1.461 2.333 2 4 2s2.599-1 4-1 2.333 1 4 1 4-.539 4-2v-4c0-1-1-1-1-1zm0 4c0 1.325-.852 2-3 2-1.539 0-2.804-1-4-1s-2.461 1-4 1c-2.148 0-3-.675-3-2v-3h14v3z"/><circle cx="7" cy="11" r="1" fill="#9266CC"/><circle cx="9" cy="16" r="1" fill="#9266CC"/><circle cx="5.5" cy="14.5" r="1.5" fill="#9266CC"/><path fill="#A8BCCC" d="M10 18H5s-2 0-2 2 2 2 2 2v5l-4 5c-.883 1.104-1 1.821-1 2 0 2 2 2 2 2h11s2 0 2-2c0-.134.153-.559-1-2l-4-5v-5s2 0 2-2-2-2-2-2z"/><path fill="#E1E8ED" d="M9 27.351V21h1c.449-.012 1-.194 1-1 0-.803-.547-.987-1.008-1H5c-.45.012-1 .194-1 1s.55.988 1.012 1l.975.024L6 27.351l-1.894 2.368 3.394 3.5 3.394-3.5L9 27.351z"/><path fill="#9266CC" d="M.999 34.034c.001.772.551.954 1.013.966H13c.449-.012 1-.194 1-1v-.041l.006-.082c0-.003-.055-.337-.787-1.252l-2.325-2.906H4.106l-2.325 2.906c-.719.899-.782 1.404-.782 1.409z"/></svg>',"1f92b":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#FFCB4C" d="M35 17c0 9.389-7.611 17-17 17S1 26.389 1 17 8.611 0 18 0s17 7.611 17 17"/><ellipse cx="17.812" cy="23.125" fill="#65471B" rx="4.062" ry="1.93"/><path fill="#F19020" d="m25.35 25.981-.033-.02a1.795 1.795 0 0 0-2.462.589l-.151.245a3.97 3.97 0 0 0-2.068-1.141l-1.399-.286 1.272-6.224a1.795 1.795 0 0 0-1.395-2.112l-.038-.008a1.795 1.795 0 0 0-2.112 1.395l-1.673 8.183-.015.074-.313 1.531-.001.01-1.128 5.533c-.22 1.078.27 2.25 1.895 2.25H19c2.804 0 3.635-1.01 4.198-3.093l2.741-4.463a1.798 1.798 0 0 0-.589-2.463z"/><path fill="#65471B" d="M22.409 30.743a.337.337 0 0 1-.333-.403 1.028 1.028 0 0 0-.187-.839c-.59-.808-2.289-1.175-2.894-1.248a.339.339 0 0 1-.296-.377.333.333 0 0 1 .377-.296c.101.011 2.474.31 3.36 1.521.298.407.401.868.306 1.368a.34.34 0 0 1-.333.274zm-3.259 4.73c-.253 0-.53-.031-.833-.102-.61-.144-1.04-.499-1.18-.975a1.152 1.152 0 0 1 .289-1.135c.388-.402 1.003-.534 1.695-.358a.34.34 0 0 1-.168.658c-.445-.114-.825-.05-1.038.171a.482.482 0 0 0-.127.473c.069.236.319.421.685.506 1.18.277 1.833-.186 2.174-.625.508-.653.568-1.538.387-1.885-.422-.812-2.049-.992-2.64-.993a.34.34 0 0 1 0-.678c.103 0 2.542.015 3.242 1.359.305.585.218 1.751-.454 2.614-.308.394-.943.97-2.032.97zm-4.928-22.251c0 1.391-.846 2.519-1.889 2.519-1.043 0-1.889-1.127-1.889-2.519 0-1.391.845-2.519 1.889-2.519 1.043.001 1.889 1.128 1.889 2.519zm15.664-2.951a1.061 1.061 0 0 0 .849-1.7c-3.466-4.622-8.092-4.675-8.287-4.675a1.062 1.062 0 0 0-.004 2.125c.166.002 3.792.091 6.592 3.825.208.278.527.425.85.425zm-8.108 2.951c0 1.391.846 2.519 1.889 2.519 1.043 0 1.889-1.127 1.889-2.519 0-1.391-.845-2.519-1.889-2.519-1.044.001-1.889 1.128-1.889 2.519zM6.114 10.271a1.062 1.062 0 0 1-.849-1.7c3.466-4.622 8.092-4.675 8.287-4.675a1.062 1.062 0 0 1 .004 2.125c-.166.002-3.792.091-6.592 3.825a1.06 1.06 0 0 1-.85.425z"/></svg>',"1f411":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#FFAC33" d="M11.983 3.562c4.543-.262 7.824 1.597 8.089 6.826.215 4.19-5.184 6.79-8.046 6.879-2.462.077-1.353-1.852.61-2.334 1.576-.387 4.124-2.413 3.602-4.44-.597-2.32-4.315-2.684-6.351.292-.798 1.167-3.554.873-4.096-.434-.958-2.309 1.211-6.502 6.192-6.789z"/><path fill="#E1E8ED" d="M35.75 21.384c0-7.783-4.495-11.407-14.519-11.407-1.087 0-2.083.051-3.018.137-1.36-2.423-4.845-2.828-8.213-2.828-4.304 0-10 6.145-10 10.839 0 4.608 3.606 4.866 7.811 4.874.233 3.245 1.226 5.647 3.249 7.26C11.337 31.409 12.594 36 15 36c1.353 0 2.099-1.695 2.51-3.417a31.06 31.06 0 0 0 3.722.209c1.733 0 3.288-.116 4.695-.335C26.017 34.114 26.458 36 28 36c2.317 0 4.273-4.956 4.834-6.521 1.969-1.87 2.916-4.545 2.916-8.095z"/><circle cx="4.5" cy="15.786" r="1.5" fill="#292F33"/><path fill="#FFCC4D" d="M17.562 4.339c4.312 1.455 5.74 4.148 4.034 9.099-1.367 3.967-7.345 4.361-10.034 3.375C9.25 15.964 11 14.589 13 14.875c1.606.23 4.727-.698 5-2.773C18.312 9.727 15 8 12 10c-1.177.785-5.774.43-5.5-.958.638-3.226 6.335-6.298 11.062-4.703z"/></svg>',"1f501":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#3B88C3" d="M36 32a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4h28a4 4 0 0 1 4 4v28z"/><path fill="#FFF" d="M30.2 10 23 4v4h-8C9.477 8 5 12.477 5 18c0 1.414.297 2.758.827 3.978l3.3-2.75A6 6 0 0 1 15 12h8v4l7.2-6zm-.026 4.023-3.301 2.75A6 6 0 0 1 21 24h-8v-4l-7.2 6 7.2 6v-4h8c5.522 0 10-4.478 10-10a9.965 9.965 0 0 0-.826-3.977z"/></svg>',"1f9ab":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#C1694F" d="M2.262 12.452c-.238 1.726 0 3.214 1.131 3.036.532-.084 1.071-1.488.893-2.381-.179-.893-2.024-.655-2.024-.655z"/><path fill="#FFE9B7" d="M2.56 12.929c-.238 1.726.06 2.5.595 2.44.536-.06.833-1.31.655-2.202-.179-.893-1.25-.238-1.25-.238z"/><path fill="#C1694F" d="M1.37 9.544c.932-.673 2.495-1.916 4.322-2.406s4.144-.579 4.901-.757c.757-.178 2.584-.446 2.851.312s3.743 2.094 5.525 1.827 7.359-1.037 10.871 1.025c4.099 2.406 5.614 7.262 4.767 10.738-.847 3.475-2.896 6.059-5.525 6.371-2.629.312-5.748.178-8.332-2.495s-4.188-5.436-6.683-5.703-3.03-2.139-3.787-3.03c-.757-.891-3.208-.356-5.213-.802-1.532-.34-2.762-1.827-3.342-2.941s-1.157-1.56-.355-2.139z"/><path fill="#93493B" d="M12.144 14.035c-2.477 0-4.789-1.862-4.789-1.862s-4.033.944-5.629-.49c.579 1.114 1.809 2.6 3.342 2.941 2.005.446 4.455-.089 5.213.802.254.298.487.708.773 1.129.634-.829 1.35-2.082 1.09-2.52zm-.014-5.758s.725.275 1.239-.276c.35-.376.38-.729.319-.999-.126-.109-.211-.214-.244-.309l-.005-.007c-.028.352-.216 1.15-1.309 1.591zm5.131 7.874c-.449.766-1.39 2.016-1.904 2.686 1.321.647 2.452 2.002 3.776 3.531 1.4-.7 4.878-2.38 6.847-2.804-3.102-3.086-6.694-1.564-8.719-3.413zm10.571 4.495c-.438.189-.602 3.636-.664 6.123.656.003 1.299-.044 1.915-.117 2.629-.312 4.678-2.896 5.525-6.371.446-1.829.23-4.039-.665-6.075.481 4.745-4.255 6.69-6.111 6.44z"/><path fill="#292F33" d="M.493 10.45C.33 9.455 1.592 9.128 1.86 9.663c.267.535.876 2.525.356 2.51-.637-.019-1.505-.401-1.723-1.723z"/><path fill="#662113" d="M24.805 19.167c-1.565-.351-5.168-.535-6.015 1.47-.144.341-.178.745-.144 1.168.648.746 1.332 1.553 2.105 2.352 2.4 2.483 4.36 2.582 6.861 2.361.526-.943 1.412-2.252 1.203-3.386-.312-1.692-1.426-3.385-4.01-3.965z"/><path fill="#C1694F" d="M24.939 19.346c-2.673-.312-4.901.356-5.881 1.782s.401 3.921 3.03 4.812c0 0-3.475.178-3.921.757-.446.579-.446 1.649.178 1.693.624.045 7.218-.579 8.955-.802 1.738-.223 2.139-2.807 1.827-4.5s-1.615-3.442-4.188-3.742z"/><path fill="#662113" d="M14.409 14.023c-1.337-.312-2.688-.163-2.911 1.218-.088.542-.254 1.215-.327 1.634.575.876 1.142 1.392 2.896 1.58.602.065 1.152.277 1.677.596.437-.634.804-1.349.996-2.066.43-1.599-.994-2.65-2.331-2.962z"/><path fill="#C1694F" d="M11.172 14.979c-.215 1.336-.212 2.264-.847 2.941-.668.713-1.871 1.158-2.851 1.203-.98.045-1.782.936-1.782 1.916s.757 1.47 1.248 1.559c.766.139 1.559.178.847-.535-.713-.713-.09-1.435.713-1.47 1.025-.045 2.985-.045 4.054-.49 1.069-.446 3.23-1.77 4.188-3.119 2.406-3.386-.847-3.119-2.183-3.431-1.338-.311-3.165.045-3.387 1.426z"/><path fill="#662113" d="M10.905 7.152c.456-.684 2.629-.624 1.738.178s-2.54 1.025-1.738-.178z"/><circle cx="7" cy="9.001" r="1" fill="#292F33"/><path fill="#662113" d="M31.31 22.197c1.233-.231 3.965 2.228 3.52 5.391-.446 3.163-3.653 5.881-7.129 7.04s-12.609 1.604-16.173.312c-3.564-1.292-2.851-4.455 0-5.703s6.861-1.693 11.406-1.604c3.566.07 7.04-1.693 6.861-2.762-.178-1.07.089-2.407 1.515-2.674z"/><path fill="#C1694F" d="M31.845 24.202c1.025 1.871.422 4.916-3.832 6.371-3.386 1.158-6.793.825-9.401.891-1.96.05-3.698.223-4.634.401 0 0 1.66-.677 4.366-.847 2.274-.142 6.798-.136 8.465-.668 6.283-2.004 5.036-6.148 5.036-6.148z"/></svg>'};var cu=new URL("fotos/",import.meta.url).href,Al=i=>`<img src="${cu}${i}" alt="">`;var Sh=i=>`<div class="emojis">${i.map(e=>wh[e]).join("")}</div>`;var vt=i=>String(i??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),hu=i=>(i>0?"+":i<0?"\u2212":"")+Math.abs(i);function du(i,e){i.className="qh";let t=null,n="",s=0,r=1,a={},o=I=>i.querySelector(I),l=setInterval(()=>{let I=o(".zeit i");if(!I)return;let O=Math.max(0,s-Date.now());I.style.transform=`scaleX(${s?Math.min(1,O/r):0})`,I.classList.toggle("rot",O<6e3)},100),c=()=>t.ich?`<header style="--f:${t.ich.farbe}"><b>${vt(t.ich.name)}</b><span class="titel">${t.ich.punkte}</span></header>`:"",h='<div class="zeit"><i></i></div>',f='<svg viewBox="0 0 60 90"><path d="M36 2L6 50H26L18 88L54 34H33Z"/></svg>',d=(I,O="")=>`${c()}<div class="ruhe"><h2 class="titel">${I}</h2><p>${O}</p></div>`;function u(I){t=I,s=t.rest?Date.now()+t.rest:0,(t.rest>r||!t.rest)&&(r=t.rest||1);let O=t.frage,L=t.host?JSON.stringify([t.phase,O,t.fertig,t.gesamt,t.teams,t.dran,t.modus,t.brett,t.buzz,t.tafel,t.loesung]):JSON.stringify([t.phase,O?.id,O?.hinweis,O?.tipp,t.ich?.dran,t.ich?.gesperrt,t.ich?.punkte,t.ich?.farbe,t.ich?.name,t.dran?.id,t.tafel,t.buzz,t.phase==="loesung",t.platz]);if(L===n)return;let V=n&&JSON.parse(n)[0];if(n=L,r=t.rest||1,t.host){R();return}if(!t.ich){i.innerHTML='<div class="ruhe"><h2 class="titel">Gleich geht\u2019s los</h2></div>';return}({wahl:()=>{i.innerHTML=d("Bereit!","Gleich geht es auf der Leinwand los.")},brett:g,frage:m,buzzer:x,gebuzzt:M,loesung:z,pause:()=>{i.innerHTML=d(t.brett===0?"Runde 1 ist durch":"Gleich kommt das Finale","Schaut auf die Leinwand.")},einsatz:C,ende:()=>{i.innerHTML=d(t.platz===1?"Gewonnen!":`Platz ${t.platz}`,`${t.ich.punkte} Punkte. Danke f\xFCrs Mitspielen!`),t.platz===1&&e.brumm(300)}}[t.phase]||(()=>{}))(V)}function g(I){if(!t.tafel){i.innerHTML=d(`${vt(t.dran?.name)} w\xE4hlt`,"Schau auf die Leinwand.");return}I!=="brett"&&(e.brumm(120),e.ton.dazu()),i.innerHTML=`${c()}<h2 class="titel mitte">Du bist dran! Such dir ein Feld aus</h2><div class="felder">${t.tafel.map(O=>`<div><b>${vt(O.name)}</b><div>${O.felder.map(L=>`<button type="button" class="titel" data-feld="${L.id}" ${L.weg?"disabled":""}>${L.weg?"":L.p}</button>`).join("")}</div></div>`).join("")}</div>`}let v=()=>`<p class="kat">${vt(t.frage.kat)}</p><p class="ftext">${vt(t.frage.text)}</p>${t.frage.emoji?Sh(t.frage.emoji):""}`;function m(){let I=t.frage;if(!t.alleTippen){i.innerHTML=`${c()}${h}<div class="ruhe">${t.ich.dran?`<h2 class="titel">Sag deine Antwort laut!</h2>${v()}`:`<h2 class="titel">${vt(t.dran?.name)} antwortet</h2><p>Bei falscher Antwort wird der Buzzer frei. Halt dich bereit.</p>`}</div>`;return}p!==I.id&&(p=I.id,a={},e.brumm(60)),{farbe:S,schaetz:w,sort:A,wahr:T,wahl:T}[I.typ]()}let p=null,y=I=>{e.tun({a:"antwort",id:t.frage.id,v:I}),t.meine=I,e.brumm(40),e.ton.klick()};function T(){let I=t.frage;i.innerHTML=`${c()}${h}${I.foto?`<div class="foto echtfoto">${Al(I.foto)}</div>`:I.bild?`<div class="foto">${El(I.bild)}</div>`:""}${v()}<div class="wahl ${I.opt.length===2?"zwei":""}">${I.opt.map((O,L)=>`<button type="button" data-opt="${L}" class="${t.meine===L?"an":""}">${I.opt.length===2?"":`<b class="titel">${"ABCD"[L]}</b>`}${vt(O)}</button>`).join("")}</div><p class="fuss">${t.meine===void 0?"":"Eingeloggt. Umentscheiden geht, bis aufgel\xF6st wird."}</p>`}function w(){let I=t.frage;a.t??=t.meine!==void 0?String(t.meine).replace(".",","):"",i.innerHTML=`${c()}${h}${v()}<div class="anzeige"><output class="titel">${a.t||"\u2026"}</output><span>${vt(I.einheit)}</span></div><div class="tasten">${["1","2","3","4","5","6","7","8","9",",","0","\u232B"].map(O=>`<button type="button" class="titel" data-z="${O}" ${O==="\u232B"?'aria-label="L\xF6schen"':""}>${O}</button>`).join("")}</div><button type="button" class="haupt titel" data-los>${t.meine===void 0?"Abschicken":"\xC4ndern"}</button>`}function A(){let I=t.frage;a.r??=t.meine?t.meine.slice():[];let O=I.items.length;i.innerHTML=`${c()}${h}<p class="kat">${vt(I.kat)}</p><p class="ftext">${vt(I.text)} Tippe vom fr\xFChesten zum sp\xE4testen.</p><div class="reihen">${I.items.map((L,V)=>`<button type="button" data-item="${V}" class="${a.r.includes(V)?"an":""}"><b class="titel">${a.r.includes(V)?a.r.indexOf(V)+1:""}</b>${vt(L)}</button>`).join("")}</div><button type="button" class="haupt titel" data-los ${a.r.length===O?"":"disabled"}>${t.meine===void 0?"Abschicken":"\xC4ndern"}</button>`}function S(){let I=t.frage;a.h??=Math.floor(Math.random()*360),a.s??=.25,a.v??=.75,i.innerHTML=`${c()}${h}<p class="ftext klein">${vt(I.text)}</p><div class="farbbild">${ts(I.motiv,"#ccc")}</div><div class="flaeche"><i></i></div><div class="ton"><i></i></div><button type="button" class="haupt titel" data-los>${t.meine===void 0?"Fertig":"\xC4ndern"}</button>`;let O=o(".flaeche"),L=o(".ton"),V=o(".farbbild .motiv"),U=()=>{let te=wl(a.h,a.s,a.v),me=wl(a.h,1,1);a.c=te,V.style.setProperty("--c",te),O.style.background=`linear-gradient(transparent, #000), linear-gradient(90deg, #fff, ${me})`,O.firstChild.style.cssText=`left:${a.s*100}%;top:${(1-a.v)*100}%;background:${te}`,L.firstChild.style.cssText=`left:${a.h/3.6}%;background:${me}`},Q=(te,me)=>{let Oe=X=>{let de=te.getBoundingClientRect(),Ae=De=>Math.max(0,Math.min(1,De));me(Ae((X.clientX-de.left)/de.width),Ae((X.clientY-de.top)/de.height)),U()};te.addEventListener("pointerdown",X=>{te.setPointerCapture(X.pointerId),Oe(X)}),te.addEventListener("pointermove",X=>{te.hasPointerCapture(X.pointerId)&&Oe(X)})};Q(O,(te,me)=>{a.s=te,a.v=1-me}),Q(L,te=>{a.h=te*359.9}),U()}function x(){let I=t.frage,O=I.hinweise?`<ol>${I.hinweise.map(L=>`<li>${vt(L)}</li>`).join("")}</ol>`:`<p class="ftext klein">${vt(I.text)}</p>`;if(t.ich.gesperrt){i.innerHTML=d("Diesmal nicht mehr","Du hattest deinen Versuch. Die anderen d\xFCrfen noch.");return}e.brumm(80),i.innerHTML=`${c()}${h}<div class="hinw">${O}</div><button type="button" class="buzz titel" data-buzz>${f}Buzz</button>`}function M(){t.buzz.ich?(e.brumm(200),i.innerHTML=`${c()}${h}<div class="ruhe hell"><h2 class="titel">Du warst am schnellsten!</h2><p>Sag deine Antwort laut.</p></div>`):i.innerHTML=d(`${vt(t.buzz.name)} war schneller`,"Bei falscher Antwort geht der Buzzer wieder auf.")}function z(){let I=t.ich.plus,O=t.mein;I>0&&e.brumm(150),i.innerHTML=`${c()}<div class="ruhe"><h2 class="titel ${I>0?"gut":I<0?"schlecht":""}">${I?hu(I)+" Punkte":"Keine Punkte"}</h2>${t.echt?`<div class="paar"><div>${ts(t.frage.motiv,O?.farbe||"#8a93a6")}<span>Deine Farbe</span></div><div>${ts(t.frage.motiv,t.echt)}<span>Richtig</span></div></div>`:t.frage.foto?`<div class="foto echtfoto gross2">${Al(t.frage.foto)}</div>`:t.frage.bild?`<div class="foto gross2">${El(t.frage.bild)}</div>`:""}<p>${O?`Du: ${vt(O.zeige)}<br>`:""}${t.loesung?`L\xF6sung: <b>${vt(t.loesung)}</b>`:"Die Reihenfolge steht auf der Leinwand."}</p></div>`}function C(){let I=t.ich.grenze;a={},p=null;let O=t.einsatz??Math.round(I/2/10)*10;i.innerHTML=`${c()}${h}<div class="ruhe"><h2 class="titel">Finale: Wissenschaft</h2><p>Wie viel setzt du? Richtig gibt es das dazu, falsch ist es weg.</p><output class="titel gross">${O}</output><input type="range" min="0" max="${I}" step="10" value="${O}" aria-label="Einsatz"><div class="schnell">${[[0,"Nichts"],[Math.round(I/20)*10,"H\xE4lfte"],[I,"Alles"]].map(([U,Q])=>`<button type="button" data-e="${U}">${Q}</button>`).join("")}</div></div><button type="button" class="haupt titel" data-einsatz>Setzen</button>`;let L=o("input"),V=o("output");L.addEventListener("input",()=>{O=Number(L.value),V.textContent=O}),i.querySelectorAll("[data-e]").forEach(U=>U.addEventListener("click",()=>{O=Number(U.dataset.e),L.value=O,V.textContent=O})),o("[data-einsatz]").addEventListener("click",U=>{e.tun({a:"einsatz",v:O}),e.brumm(60),U.currentTarget.textContent="Gesetzt. \xC4ndern?"})}function R(){let I=t.frage,O=t.phase,L=(U,Q,te="")=>`<button type="button" class="${te}" data-h="${U}">${Q}</button>`,V="";if(O==="wahl"&&(V=`<h2 class="titel">Wie spielt ihr?</h2><div class="hk drei">${[["einzeln","Jeder f\xFCr sich"],["2","Zwei Teams"],["3","Drei Teams"]].map(([U,Q])=>`<button type="button" data-modus="${U}" class="${t.modus===U?"an":""}">${Q}</button>`).join("")}</div>${L("probe","Probefarbe")}${L("weiter","Los geht\u2019s","haupt titel")}`),O==="brett"&&(V=`<p class="kat">${t.runde}: ${vt(t.dran?.name)} w\xE4hlt am Handy, du kannst auch selbst antippen</p><div class="felder">${t.tafel.map(U=>`<div><b>${vt(U.name)}</b><div>${U.felder.map(Q=>`<button type="button" class="titel" data-feld="${Q.id}" ${Q.weg?"disabled":""}>${Q.weg?"":Q.p}</button>`).join("")}</div></div>`).join("")}</div>`),I){V=`${h}<p class="kat">${vt(I.kat)}${I.wert?`, ${I.wert} Punkte`:""}</p><p class="ftext klein">${vt(I.text)}</p>${I.hinweise?`<ol class="hhin">${I.hinweise.map((Q,te)=>`<li class="${te<=I.hinweis?"":"spaeter"}">${vt(Q)}</li>`).join("")}</ol>`:""}${I.typ==="offen"?`<p class="fuss">Zur Auswahl als Tipp: ${I.opt.map(vt).join(", ")}</p>`:""}
        <div class="loes"><small>L\xF6sung, nur f\xFCr dich</small><b>${vt(t.loesung)}</b><p>${vt(t.hintergrund)}</p></div>`;let U=O==="gebuzzt"?t.buzz.name:t.dran?.name;(O==="frage"&&I.typ==="offen"||O==="gebuzzt")&&(V+=`<p class="kat">Antwort von ${vt(U)}</p><div class="hk zwei">${L("richtig","Richtig","gruen titel")}${L("falsch","Falsch","rot titel")}</div>`),O==="frage"&&t.alleTippen&&(V+=`<p class="kat">${t.fertig} von ${t.gesamt} haben geantwortet</p>${L("aufloesen","Jetzt aufl\xF6sen","haupt titel")}`),O==="buzzer"&&(V+=I.hinweise&&I.hinweis<2?L("weiter","N\xE4chster Hinweis","haupt titel"):'<p class="kat">Buzzer ist frei</p>'),O==="loesung"&&(V+=L("weiter",I.id==="finale"?"Siegerehrung":"Weiter","haupt titel")),O!=="loesung"&&(V+=`<div class="hk drei klein">${I.typ==="offen"&&!I.tipp?L("tipp","Tipp zeigen"):""}${t.rest?L("zeit","+15 Sek."):""}${t.alleTippen?"":L("aufloesen","Aufl\xF6sen")}</div>`)}O==="pause"&&(V=`<h2 class="titel">Zwischenstand</h2>${L("weiter",t.brett===0?"Runde 2 starten":"Zum Finale","haupt titel")}`),O==="einsatz"&&(V=`${h}<h2 class="titel">Alle setzen</h2><p class="kat">${t.fertig} von ${t.gesamt} haben gesetzt</p>${L("weiter","Finalfrage zeigen","haupt titel")}`),O==="ende"&&(V=`<h2 class="titel">Geschafft!</h2>${L("neu","Neue Partie","haupt titel")}`),i.innerHTML=`<div class="hostkopf">Spielleitung</div>${V}<details><summary>Punkte, Runde, Zur\xFCck</summary><div class="pk">${t.teams.map(U=>`<div style="--f:${U.farbe}"><b>${vt(U.name)}</b><button type="button" data-p="${U.id}" data-d="-50" aria-label="50 abziehen">\u2212</button><span class="titel">${U.punkte}</span><button type="button" data-p="${U.id}" data-d="50" aria-label="50 dazu">+</button><button type="button" data-dran="${U.id}" class="${t.dran?.id===U.id?"an":""}">dran</button></div>`).join("")}</div>
      <div class="hk zwei klein">${L("undo","Letzten Schritt zur\xFCck")}${L("finale","Gleich zum Finale")}<button type="button" data-brett="0">Runde 1</button><button type="button" data-brett="1">Runde 2</button>${L("neu","Von vorn")}${L("ende","Spielauswahl")}</div></details>`,B&&(o("details").open=!0),o("details").addEventListener("toggle",U=>{B=U.target.open})}let B=!1,k=0;i.addEventListener("pointerdown",I=>{I.target.closest("[data-buzz]")&&(e.tun({a:"buzz"}),e.brumm(80),o(".buzz").classList.add("weg"))});let H=I=>{let O=I.target.closest("button");if(!O||O.disabled)return;e.ton.start();let L=O.dataset;if(L.feld)e.tun({a:"feld",id:L.feld}),O.classList.add("an");else if(L.opt!==void 0)y(Number(L.opt)),T();else if(L.z){let V=a.t;a.t=L.z==="\u232B"?V.slice(0,-1):L.z===","?V.includes(",")||!V?V:V+",":V.replace(",","").length<9?V+L.z:V,o(".anzeige output").textContent=a.t||"\u2026",e.ton.klick()}else if(L.item!==void 0){let V=Number(L.item);a.r=a.r.includes(V)?a.r.filter(U=>U!==V):[...a.r,V],e.ton.klick(),A()}else if("los"in L){let V=t.frage.typ;if(V==="farbe"&&(y(a.c),O.textContent="Abgeschickt. \xC4ndern?"),V==="schaetz"){let U=Number(a.t.replace(",","."));a.t&&Number.isFinite(U)&&(y(U),O.textContent="Abgeschickt. \xC4ndern?")}V==="sort"&&a.r.length===t.frage.items.length&&(y(a.r),o("[data-los]").textContent="Abgeschickt. \xC4ndern?")}else if(L.h){if(L.h==="neu"&&t.phase!=="ende"||L.h==="ende"||L.h==="finale"){if(k!==L.h){k=L.h,O.textContent="Sicher? Noch mal tippen",setTimeout(()=>{k=0},3e3);return}k=0}e.tun({a:L.h}),e.brumm(40)}else L.modus?e.tun({a:"modus",v:L.modus}):L.p?e.tun({a:"punkte",team:L.p,d:Number(L.d)}):L.dran?e.tun({a:"dran",team:L.dran}):L.brett&&e.tun({a:"brett",v:Number(L.brett)})};return i.addEventListener("click",H),{sicht:u,direkt(){},ende(){clearInterval(l),i.removeEventListener("click",H)}}}var Th={id:"quiz",start:du};var ct=(()=>{let i=ce=>()=>{ce=ce+1831565813|0;let W=Math.imul(ce^ce>>>15,1|ce);return W=W+Math.imul(W^W>>>7,61|W)^W,((W^W>>>14)>>>0)/4294967296},e=(ce,W)=>{ce=ce.slice();for(let ne=ce.length-1;ne>0;ne--){let ie=Math.floor(W()*(ne+1));[ce[ne],ce[ie]]=[ce[ie],ce[ne]]}return ce},t=i(20261231),n=[{id:"lunten",name:"Luntensalat",seite:2},{id:"krakel",name:"Krakelfeld",seite:3},{id:"hoer",name:"H\xF6rfehler",seite:4},{id:"flug",name:"Flugbahn",seite:5},{id:"frosch",name:"Wetterfrosch",seite:6},{id:"knopf",name:"Der Knopf",seite:7},{id:"heuler",name:"Heulerchor",seite:8}],s=[{id:"einstieg",name:"Wunderkerze",was:"\xDCben",module:2,zeit:420,pool:["lunten","krakel","heuler"]},{id:"leicht",name:"Knallfrosch",was:"Leicht",module:3,zeit:360,pool:null},{id:"mittel",name:"Rakete",was:"Mittel",module:5,zeit:450,pool:null},{id:"schwer",name:"Gro\xDFfeuerwerk",was:"Schwer",module:7,zeit:480,pool:null}],r=["HUI","OHA","PUH","ZACK"],a=["Katze","Donut","Krone"],o={farben:["rot","gelb","blau","gr\xFCn","wei\xDF","lila"],muster:["glatt","gestreift","gepunktet"],enden:["Knoten","Schleife","Quaste"],regeln:[{frage:"Ist die letzte Ziffer der Seriennummer gerade?",merkmal:"gerade",ja:{attr:"muster",werte:["gestreift"],text:"alle gestreiften"},nein:{attr:"muster",werte:["gepunktet"],text:"alle gepunkteten"}},{frage:"Hat das Pult 3 oder mehr Batterien?",merkmal:"batterien3",ja:{attr:"farbe",werte:["rot","gelb"],text:"alle roten und alle gelben"},nein:{attr:"farbe",werte:["blau","gr\xFCn"],text:"alle blauen und alle gr\xFCnen"}},{frage:"Leuchtet das Schild OHA?",merkmal:"OHA",ja:{attr:"ende",werte:["Schleife"],text:"alle mit Schleife"},nein:{attr:"ende",werte:["Knoten"],text:"alle mit Knoten"}},{frage:null,merkmal:null,ja:{attr:"muster",werte:["glatt"],text:"alle glatten"}},{frage:null,merkmal:null,ja:{attr:"ende",werte:["Quaste"],text:"alle mit Quaste"}}]},l=ce=>`<path d="${ce}"/>`,c=ce=>`<path d="${ce}" fill="currentColor"/>`,h=(ce,W,ne)=>`<circle cx="${ce}" cy="${W}" r="${ne}" fill="currentColor" stroke="none"/>`,f=(ce,W,ne)=>`<circle cx="${ce}" cy="${W}" r="${ne}"/>`,d=ce=>`<g transform="translate(100 0) scale(-1 1)">${ce}</g>`,u=l("M50 45a5 5 0 0 1 7 6a11 11 0 0 1-20 3a18 18 0 0 1 14-26a24 24 0 0 1 26 24a30 30 0 0 1-60 2q-1-9-7-12"),g=l("M50 12L90 84L10 84Z"),v=l("M27 56a16 16 0 0 1 1-31a22 22 0 0 1 42-3a17 17 0 0 1 5 34Z"),m=l("M30 18c20-13 48-2 54 22s-10 48-36 48S8 72 12 49S18 27 30 18Z")+h(37,42,5)+h(60,40,5),p=l("M14 50q28-36 56 0q-28 36-56 0Z")+l("M70 50L88 32V68Z")+h(30,46,4.5)+l("M46 40v20")+l("M55 43v14"),y=l("M22 42h46v24q0 20-23 20t-23-20Z")+l("M68 48q18-1 16 13t-18 12")+l("M37 32q-7-9 0-19")+l("M54 32q-7-9 0-19"),T=l("M50 28C40 44 14 50 16 70c2 18 26 20 34 4c8 16 32 14 34-4c2-20-24-26-34-42Z"),w=l("M22 14H78L22 86H78Z"),A=l("M12 52q4-38 38-38t38 38Z")+l("M39 52v26q0 10 11 10t11-10V52"),S=f(50,60,27)+h(50,53,6)+l("M36 68h28")+c("M46 68h12v6q0 6-6 6t-6-6Z"),x=l("M50 6v12M50 82v12M6 50h12M82 50h12M19 19l8 8M73 73l8 8M81 19l-8 8M27 73l-8 8")+f(50,50,25),M=[[u+l("M38 86v9M62 86v9"),u+l("M34 84v11M50 86v9M66 84v11")],[g+l("M30 62q20-22 40 0q-20 20-40 0Z")+h(50,61,6),g+l("M30 58q20 18 40 0M36 65l-4 6M50 68v7M64 65l4 6")],[v+l("M38 68v18M60 68v18"),v+l("M30 68v18M49 68v18M68 68v18")],[l("M26 12v20q0 18 24 18t24-18V12M50 12v66")+f(50,86,8),l("M20 12v20q0 18 30 18t30-18V12M40 12v37M60 12v37M50 50v28")+f(50,86,8)],[m+l("M34 60q14 16 28 0"),m+l("M34 70q14-16 28 0")],[p,d(p)],[y,d(y)],[T+l("M50 28V6M41 14h18"),T+l("M50 28V20")+f(50,13,7)],[w+c("M22 14H78L50 50Z"),w+c("M50 50L22 86H78Z")],[A+h(32,41,5)+h(50,28,5)+h(67,41,5),A+l("M33 50V24M50 50V17M67 50V24")],[S+l("M50 32V12M36 36L28 18M64 36L72 18"),S+l("M50 32V10M40 34L35 13M60 34L65 13M31 39L18 24M69 39L82 24")],[x+l("M40 40h20v20h-20Z"),x+l("M50 37L63 60H37Z")]],z=e(Array.from({length:98},(ce,W)=>W+1),t).slice(0,24),C={vokale:["A","E","U"],zeichen:e(M.flatMap((ce,W)=>ce.map((ne,ie)=>({id:`k${W}${"ab"[ie]}`,paar:W,svg:ne}))),t).map((ce,W)=>({...ce,wumms:z[W]}))},R=[["MEHR","MEER"],["SEID","SEIT"],["WAHR","WAR"],["LEHRE","LEERE"],["WIEDER","WIDER"],["VIEL","FIEL"],["ISST","IST"],["MAHLEN","MALEN"],["STADT","STATT"],["LIED","LID"]],B=["NOCHMAL","WARTE","WIE BITTE","MOMENT","NEIN","NICHTS","STOPP","DAS DA"],k=[...R.flat(),...B].sort((ce,W)=>ce.localeCompare(W,"de")),H={};R.forEach(([ce,W])=>{H[ce]=W,H[W]=ce});let I=ce=>{for(;;){let W=e(k,t);if(k.every((ne,ie)=>W[ie]!==ne&&W[ie]!==H[ne]&&(!ce||W[ie]!==ce[ie])))return W}},O=I(null),L=I(O),V={woerter:k,zwilling:H,tabelle:Object.fromEntries(k.map((ce,W)=>[ce,{an:O[W],aus:L[W]}])),runden:3},U=["PALME","KOMET","HEULER","VULKAN","KREISEL","FONT\xC4NE","PFAU","KUGEL","REGEN"],Q=(()=>{for(;;){let ce=e([...U,...U,...U,...U],t),W=Array.from({length:6},(ne,ie)=>ce.slice(ie*6,ie*6+6));if(W.every((ne,ie)=>ne.every((Ce,ve)=>Ce!==ne[ve+1]&&(ie===5||Ce!==W[ie+1][ve]))))return W}})(),te={effekte:U,karte:Q,spalten:["A","B","C","D","E","F"],farben:["rot","gelb","blau","gr\xFCn"],formen:{rot:"Dreieck",gelb:"Kreis",blau:"Quadrat",gr\u00FCn:"Raute"},richtung:{gerade:{rot:"hoch",gelb:"links",blau:"runter",gr\u00FCn:"rechts"},ungerade:{rot:"rechts",gelb:"runter",blau:"hoch",gr\u00FCn:"links"}},schritt:{hoch:[0,-1],runter:[0,1],links:[-1,0],rechts:[1,0]}},me={kompass:["N","NO","O","SO","S","SW","W","NW"],stufen:["A","B","C","D","E","F"],windzeilen:[{von:1,bis:3,name:"schwach (1 bis 3)"},{von:4,bis:6,name:"kr\xE4ftig (4 bis 6)"},{von:7,bis:9,name:"st\xFCrmisch (7 bis 9)"}],tempspalten:[{von:-9,bis:-1,name:"unter 0 Grad"},{von:0,bis:4,name:"0 bis 4 Grad"},{von:5,bis:12,name:"5 Grad und mehr"}],tabelle:[["D","A","F"],["B","E","C"],["F","C","A"]],drehungFrost:4,drehungSonst:2},Oe=[{text:"Die letzte Ziffer ist eine 3.",gilt:ce=>ce%10===3},{text:"Beide Ziffern sind gleich, also 00, 11, 22, 33, 44 oder 55.",gilt:ce=>ce%11===0},{text:"Die letzte Ziffer ist eine 8.",gilt:ce=>ce%10===8},{text:"Beide Ziffern ergeben zusammen 7, zum Beispiel 25.",gilt:ce=>Math.floor(ce/10)+ce%10===7},{text:"Die letzte Ziffer ist eine 0.",gilt:ce=>ce%10===0},{text:"Beide Ziffern ergeben zusammen 10, zum Beispiel 46.",gilt:ce=>Math.floor(ce/10)+ce%10===10},{text:"Die letzte Ziffer ist eine 5.",gilt:ce=>ce%10===5},{text:"Die letzte Ziffer ist um genau eins gr\xF6\xDFer als die erste, zum Beispiel 34.",gilt:ce=>ce%10===Math.floor(ce/10)+1}],X=["BLOSS NICHT","NA GUT","SP\xC4TER","JETZT ABER","WER, ICH?","KEKS"],de=["rot","gelb","blau","wei\xDF"],Ae=(()=>{for(;;){let ce=e([1,2,3,4,5,6,7,8,1,2,3,4,5,6,7,8,1,2,3,4,5,6,7,8],t),W=X.map((ne,ie)=>ce.slice(ie*4,ie*4+4));if(W.every(ne=>new Set(ne).size===4))return W}})(),De={aufschriften:X,farben:de,tabelle:Ae,zeitpunkte:Oe,schild:"HUI"},re=e([[1,2,3,4,5],[5,4,3,2,1],[1,5,1,5,1],[5,1,5,1,5],[2,2,2,2,5],[4,4,4,4,1],[1,3,5,3,1],[5,3,1,3,5],[1,3,3,5,5],[5,3,3,1,1],[2,5,3,1,4],[4,1,3,5,2]],t),se=["PIUUU","WIIIH","FUMP","KRSCH","D\xD6NG","HUIII"],We=(()=>{for(;;){let ce=a.map(()=>e([...se,...se],t)),W=re.map((ne,ie)=>ce.map(Ce=>Ce[ie]));if(W.every(ne=>new Set(ne).size===3))return{melodien:re,laute:se,tabelle:W}}})(),Le={module:n,stufen:s,schilder:r,aufkleber:a,lunten:o,krakel:C,hoer:V,flug:te,frosch:me,knopf:De,heuler:We},Ye=7;for(let ce of JSON.stringify(Le))Ye=Math.imul(Ye,31)+ce.charCodeAt(0)>>>0;return Le.ausgabe=Ye.toString(36).toUpperCase().slice(-4),Le.zufall=i,Le.mische=e,Le})();var hd=0,pc=1,dd=2;var $i=1,fd=2,Ps=3,wi=0,Gt=1,_n=2,Wi=0,ks=1,Ds=2,mc=3,gc=4,ud=5;var qi=100,pd=101,md=102,gd=103,xd=104,vd=200,bd=201,_d=202,yd=203,xc=204,vc=205,Md=206,wd=207,Sd=208,Td=209,Ed=210,Ad=211,Rd=212,Cd=213,Ld=214,Ba=0,Ha=1,Va=2,xs=3,Ga=4,$a=5,Wa=6,qa=7,_o=0,Id=1,Pd=2,qn=0,bc=1,_c=2,yc=3,Nr=4,Mc=5,wc=6,Sc=7;var Tc=300,li=301,Si=302,Ur=303,Fr=304,zi=1e3,zn=1001,Za=1002,Rt=1003,yo=1004;var Ec=1005;var jt=1006,kd=1007;var Zi=1008;var an=1009,Ac=1010,Rc=1011,Ns=1012,Mo=1013,In=1014,gn=1015,Pn=1016,wo=1017,So=1018,Xi=1020,Cc=35902,Lc=35899,Ic=1021,Pc=1022,kn=1023,On=1026,Zn=1027,To=1028,Eo=1029,Ti=1030,Ao=1031;var Ro=1033,zr=33776,Or=33777,Br=33778,Hr=33779,Co=35840,Lo=35841,Io=35842,Po=35843,ko=36196,Do=37492,No=37496,Uo=37488,Fo=37489,Vr=37490,zo=37491,Oo=37808,Bo=37809,Ho=37810,Vo=37811,Go=37812,$o=37813,Wo=37814,qo=37815,Zo=37816,Xo=37817,Qo=37818,Yo=37819,Jo=37820,Ko=37821,jo=36492,el=36494,tl=36495,nl=36283,il=36284,Gr=36285,sl=36286;var nr=2300,Xa=2301,za=2302,tc=2303,nc=2400,ic=2401,sc=2402;var Dd=3200;var $r=0,Nd=1,Dn="",Ht="srgb",ir="srgb-linear",sr="linear",ut="srgb";var Oa=7680;var Ud=519,Fd=512,zd=513,Od=514,kc=515,Bd=516,Hd=517,Dc=518,Nc=519,Vd=35044;var Uc="300 es",vn=2e3,vs=2001;function fu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var uu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(uu.Float16Array=Float16Array);function pu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gd(){let i=rr("canvas");return i.style.display="block",i}var Eh={},bs=null;function Fc(...i){let e="THREE."+i.shift();bs?bs("log",e,...i):console.log(e,...i)}function $d(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=$d(i);let e="THREE."+i.shift();if(bs)bs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function He(...i){i=$d(i);let e="THREE."+i.shift();if(bs)bs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function bn(...i){let e=i.join(" ");e in Eh||(Eh[e]=!0,Ge(...i))}function Wd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var qd={[Ba]:Ba,[Va]:Wa,[Ga]:Ga,[xs]:$a,[Ha]:Ha,[Wa]:Va,[qa]:qa,[$a]:xs},Bn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Rl=Math.PI/180,Qa=180/Math.PI;function Us(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function mu(i,e){return(i%e+e)%e}function Cl(i,e,t){return(1-t)*i+t*e}function rl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function zc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=zc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function xu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=zc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],g=r[a+2],v=r[a+3];if(f!==v||l!==d||c!==u||h!==g){let m=l*d+c*u+h*g+f*v;m<0&&(d=-d,u=-u,g=-g,v=-v,m=-m);let p=1-o;if(m<.9995){let y=Math.acos(m),T=Math.sin(y);p=Math.sin(p*y)/T,o=Math.sin(o*y)/T,l=l*p+d*o,c=c*p+u*o,h=h*p+g*o,f=f*p+v*o}else{l=l*p+d*o,c=c*p+u*o,h=h*p+g*o,f=f*p+v*o;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+h*f+l*u-c*d,e[t+1]=l*g+h*d+c*f-o*u,e[t+2]=c*g+h*u+o*d-l*f,e[t+3]=h*g-o*f-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"YZX":this._x=d*h*f+c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f-d*u*g;break;case"XZY":this._x=d*h*f-c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f+d*u*g;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ah.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ah.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ll.copy(this).projectOnVector(e),this.sub(Ll)}reflect(e){return this.sub(Ll.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ll=new F,Ah=new Hn,Xe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],g=n[8],v=s[0],m=s[3],p=s[6],y=s[1],T=s[4],w=s[7],A=s[2],S=s[5],x=s[8];return r[0]=a*v+o*y+l*A,r[3]=a*m+o*T+l*S,r[6]=a*p+o*w+l*x,r[1]=c*v+h*y+f*A,r[4]=c*m+h*T+f*S,r[7]=c*p+h*w+f*x,r[2]=d*v+u*y+g*A,r[5]=d*m+u*T+g*S,r[8]=d*p+u*w+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,g=t*f+n*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=u*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Il.makeScale(e,t)),this}rotate(e){return bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Il.makeRotation(-e)),this}translate(e,t){return bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Il.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Il=new Xe,Rh=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ch=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vu(){let i={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ut&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dn?sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ir]:{primaries:e,whitePoint:n,transfer:sr,toXYZ:Rh,fromXYZ:Ch,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:Rh,fromXYZ:Ch,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}var lt=vu();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ns,Ya=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ns===void 0&&(ns=rr("canvas")),ns.width=e.width,ns.height=e.height;let s=ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bu=0,_s=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=Us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pl(s[a].image)):r.push(Pl(s[a]))}else r=Pl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Pl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var _u=0,kl=new F,en=class i extends Bn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=zn,s=zn,r=jt,a=Zi,o=kn,l=an,c=i.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=Us(),this.name="",this.source=new _s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kl).x}get height(){return this.source.getSize(kl).y}get depth(){return this.source.getSize(kl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zi:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case Za:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zi:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case Za:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Tc;en.DEFAULT_ANISOTROPY=1;var Mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=nt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,w=(u+1)/2,A=(p+1)/2,S=(h+d)/4,x=(f+v)/4,M=(g+m)/4;return T>w&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=S/n,r=x/n):w>A?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=S/s,r=M/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=M/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends Bn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new _s(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ar=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var pt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,f,d,u,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,d,u,g,v,m)}set(e,t,n,s,r,a,o,l,c,h,f,d,u,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/is.setFromMatrixColumn(e,0).length(),r=1/is.setFromMatrixColumn(e,1).length(),a=1/is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*h,u=a*f,g=o*h,v=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=u+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+u*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,u=l*f,g=c*h,v=c*f;t[0]=d+v*o,t[4]=g*o-u,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=u*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,u=l*f,g=c*h,v=c*f;t[0]=d-v*o,t[4]=-a*f,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,u=a*f,g=o*h,v=o*f;t[0]=l*h,t[4]=g*c-u,t[8]=d*c+v,t[1]=l*f,t[5]=v*c+d,t[9]=u*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,u=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-d*f,t[8]=g*f+u,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*f+g,t[10]=d-v*f}else if(e.order==="XZY"){let d=a*l,u=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+v,t[5]=a*h,t[9]=u*f-g,t[2]=g*f-u,t[6]=o*h,t[10]=v*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yu,e,Mu)}lookAt(e,t,n){let s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ui.crossVectors(n,dn),ui.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ui.crossVectors(n,dn)),ui.normalize(),la.crossVectors(dn,ui),s[0]=ui.x,s[4]=la.x,s[8]=dn.x,s[1]=ui.y,s[5]=la.y,s[9]=dn.y,s[2]=ui.z,s[6]=la.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],T=n[7],w=n[11],A=n[15],S=s[0],x=s[4],M=s[8],z=s[12],C=s[1],R=s[5],B=s[9],k=s[13],H=s[2],I=s[6],O=s[10],L=s[14],V=s[3],U=s[7],Q=s[11],te=s[15];return r[0]=a*S+o*C+l*H+c*V,r[4]=a*x+o*R+l*I+c*U,r[8]=a*M+o*B+l*O+c*Q,r[12]=a*z+o*k+l*L+c*te,r[1]=h*S+f*C+d*H+u*V,r[5]=h*x+f*R+d*I+u*U,r[9]=h*M+f*B+d*O+u*Q,r[13]=h*z+f*k+d*L+u*te,r[2]=g*S+v*C+m*H+p*V,r[6]=g*x+v*R+m*I+p*U,r[10]=g*M+v*B+m*O+p*Q,r[14]=g*z+v*k+m*L+p*te,r[3]=y*S+T*C+w*H+A*V,r[7]=y*x+T*R+w*I+A*U,r[11]=y*M+T*B+w*O+A*Q,r[15]=y*z+T*k+w*L+A*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],u=e[14],g=e[3],v=e[7],m=e[11],p=e[15],y=l*u-c*d,T=o*u-c*f,w=o*d-l*f,A=a*u-c*h,S=a*d-l*h,x=a*f-o*h;return t*(v*y-m*T+p*w)-n*(g*y-m*A+p*S)+s*(g*T-v*A+p*x)-r*(g*w-v*S+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],u=e[11],g=e[12],v=e[13],m=e[14],p=e[15],y=t*o-n*a,T=t*l-s*a,w=t*c-r*a,A=n*l-s*o,S=n*c-r*o,x=s*c-r*l,M=h*v-f*g,z=h*m-d*g,C=h*p-u*g,R=f*m-d*v,B=f*p-u*v,k=d*p-u*m,H=y*k-T*B+w*R+A*C-S*z+x*M;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/H;return e[0]=(o*k-l*B+c*R)*I,e[1]=(s*B-n*k-r*R)*I,e[2]=(v*x-m*S+p*A)*I,e[3]=(d*S-f*x-u*A)*I,e[4]=(l*C-a*k-c*z)*I,e[5]=(t*k-s*C+r*z)*I,e[6]=(m*w-g*x-p*T)*I,e[7]=(h*x-d*w+u*T)*I,e[8]=(a*B-o*C+c*M)*I,e[9]=(n*C-t*B-r*M)*I,e[10]=(g*S-v*w+p*y)*I,e[11]=(f*w-h*S-u*y)*I,e[12]=(o*z-a*R-l*M)*I,e[13]=(t*R-n*z+s*M)*I,e[14]=(v*T-g*A-m*y)*I,e[15]=(h*A-f*T+d*y)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,g=r*f,v=a*h,m=a*f,p=o*f,y=l*c,T=l*h,w=l*f,A=n.x,S=n.y,x=n.z;return s[0]=(1-(v+p))*A,s[1]=(u+w)*A,s[2]=(g-T)*A,s[3]=0,s[4]=(u-w)*S,s[5]=(1-(d+p))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(g+T)*x,s[9]=(m-y)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=is.set(s[0],s[1],s[2]).length(),o=is.set(s[4],s[5],s[6]).length(),l=is.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Sn.copy(this);let c=1/a,h=1/o,f=1/l;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=f,Sn.elements[9]*=f,Sn.elements[10]*=f,t.setFromRotationMatrix(Sn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=vn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===vn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===vs)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=vn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===vn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===vs)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},is=new F,Sn=new pt,yu=new F(0,0,0),Mu=new F(1,1,1),ui=new F,la=new F,dn=new F,Lh=new pt,Ih=new Hn,Vn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Lh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ih.setFromEuler(this),this.setFromQuaternion(Ih,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wu=0,Ph=new F,ss=new Hn,ei=new pt,ca=new F,Zs=new F,Su=new F,Tu=new Hn,kh=new F(1,0,0),Dh=new F(0,1,0),Nh=new F(0,0,1),Uh={type:"added"},Eu={type:"removed"},rs={type:"childadded",child:null},Dl={type:"childremoved",child:null},Nl=!0,Ul=!0,Nt=class i extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Vn,n=new Hn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new Xe}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Nl,this.matrixWorldAutoUpdate=Ul,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(kh,e)}rotateY(e){return this.rotateOnAxis(Dh,e)}rotateZ(e){return this.rotateOnAxis(Nh,e)}translateOnAxis(e,t){return Ph.copy(e).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kh,e)}translateY(e){return this.translateOnAxis(Dh,e)}translateZ(e){return this.translateOnAxis(Nh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ca.copy(e):ca.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(Zs,ca,this.up):ei.lookAt(ca,Zs,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(ei),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uh),rs.child=e,this.dispatchEvent(rs),rs.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Eu),Dl.child=e,this.dispatchEvent(Dl),Dl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uh),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,e,Su),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,Tu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ul}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ul=e}};Nt.DEFAULT_UP=new F(0,1,0);var Ft=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Au={type:"move"},Ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&d>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Au)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},Pi={h:0,s:0,l:0};function Fl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=mu(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Fl(a,r,e+1/3),this.g=Fl(a,r,e),this.b=Fl(a,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=Zd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return lt.workingToColorSpace(Zt.copy(this),e),Math.round(nt(Zt.r*255,0,255))*65536+Math.round(nt(Zt.g*255,0,255))*256+Math.round(nt(Zt.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Zt.copy(this),t);let n=Zt.r,s=Zt.g,r=Zt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=Ht){lt.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,s=Zt.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Tn),this.setHSL(Tn.h+e,Tn.s+t,Tn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Tn),e.getHSL(Pi),Tn.s===0&&(Tn.h=Pi.h),Pi.s===0&&(Pi.h=Tn.h);let n=Cl(Tn.h,Pi.h,t),s=Cl(Tn.s,Pi.s,t),r=Cl(Tn.l,Pi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new Ze;Ze.NAMES=Zd;var Oi=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},En=new F,ti=new F,zl=new F,ni=new F,as=new F,os=new F,Fh=new F,Ol=new F,Bl=new F,Hl=new F,Vl=new Mt,Gl=new Mt,$l=new Mt,or=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),En.subVectors(e,t),s.cross(En);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){En.subVectors(s,t),ti.subVectors(n,t),zl.subVectors(e,t);let a=En.dot(En),o=En.dot(ti),l=En.dot(zl),c=ti.dot(ti),h=ti.dot(zl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(a,ni.y),l.addScaledVector(o,ni.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Vl.setScalar(0),Gl.setScalar(0),$l.setScalar(0),Vl.fromBufferAttribute(e,t),Gl.fromBufferAttribute(e,n),$l.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Vl,r.x),a.addScaledVector(Gl,r.y),a.addScaledVector($l,r.z),a}static isFrontFacing(e,t,n,s){return En.subVectors(n,t),ti.subVectors(e,t),En.cross(ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),En.cross(ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;as.subVectors(s,n),os.subVectors(r,n),Ol.subVectors(e,n);let l=as.dot(Ol),c=os.dot(Ol);if(l<=0&&c<=0)return t.copy(n);Bl.subVectors(e,s);let h=as.dot(Bl),f=os.dot(Bl);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(as,a);Hl.subVectors(e,r);let u=as.dot(Hl),g=os.dot(Hl);if(g>=0&&u<=g)return t.copy(r);let v=u*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(os,o);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return Fh.subVectors(r,s),o=(f-h)/(f-h+(u-g)),t.copy(s).addScaledVector(Fh,o);let p=1/(m+v+d);return a=v*p,o=d*p,t.copy(n).addScaledVector(as,a).addScaledVector(os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ha.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)),ha.applyMatrix4(e.matrixWorld),this.union(ha)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Xs),da.subVectors(this.max,Xs),ls.subVectors(e.a,Xs),cs.subVectors(e.b,Xs),hs.subVectors(e.c,Xs),!Wl(Ru,ls,cs,hs,da)))return!1;pi.subVectors(cs,ls),mi.subVectors(hs,cs),ki.subVectors(ls,hs);let t=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-ki.z,ki.y,pi.z,0,-pi.x,mi.z,0,-mi.x,ki.z,0,-ki.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-ki.y,ki.x,0];return Wl(t,ls,cs,hs,da)?(fa.crossVectors(pi,mi),t=[fa.x,fa.y,fa.z],Wl(t,ls,cs,hs,da)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ii=[new F,new F,new F,new F,new F,new F,new F,new F],An=new F,ha=new Gn,ls=new F,cs=new F,hs=new F,pi=new F,mi=new F,ki=new F,Xs=new F,da=new F,fa=new F,Di=new F,Ru=[1,0,0,0,1,0,0,0,1];function Wl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Di.fromArray(i,r);let o=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),l=e.dot(Di),c=t.dot(Di),h=n.dot(Di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Dt=new F,ua=new pe,Cu=0,sn=class extends Bn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vd,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=e!==void 0?zc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ua.fromBufferAttribute(this,t),ua.applyMatrix3(e),this.setXY(t,ua.x,ua.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xu(e,this.array)}};var lr=class extends sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var cr=class extends sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var yt=class extends sn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Lu=new Gn,Qs=new F,ql=new F,ai=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Lu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qs.subVectors(e,this.center);let t=Qs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qs.copy(e.center).add(ql)),this.expandByPoint(Qs.copy(e.center).sub(ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Iu=0,xn=new pt,Zl=new Nt,ds=new F,fn=new Gn,Ys=new Gn,Un=new F,pa=new F,ma=new F,Qt=class i extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fu(e)?cr:lr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return Zl.lookAt(e),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(pa.addVectors(this.boundingBox.min,fn.min),ma.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(pa),this.boundingBox.expandByPoint(ma)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ys.setFromBufferAttribute(o),this.morphTargetsRelative?(pa.addVectors(fn.min,Ys.min),ma.addVectors(fn.max,Ys.max),fn.expandByPoint(pa),fn.expandByPoint(ma)):(fn.expandByPoint(Ys.min),fn.expandByPoint(Ys.max))}fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Un));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Un.fromBufferAttribute(o,c),l&&(ds.fromBufferAttribute(e,c),Un.add(ds)),s=Math.max(s,n.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let z=0;z<n.count;z++)o[z]=new F,l[z]=new F;let h=new F,f=new F,d=new F,u=new pe,g=new pe,v=new pe,m=new F,p=new F;function y(z,C,R){c[z]=c[C]=c[R]=1,h.fromBufferAttribute(n,z),f.fromBufferAttribute(n,C),d.fromBufferAttribute(n,R),u.fromBufferAttribute(r,z),g.fromBufferAttribute(r,C),v.fromBufferAttribute(r,R),f.sub(h),d.sub(h),g.sub(u),v.sub(u);let B=1/(g.x*v.y-v.x*g.y);isFinite(B)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(B),p.copy(d).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(B),o[z].add(m),o[C].add(m),o[R].add(m),l[z].add(p),l[C].add(p),l[R].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let z=0,C=T.length;z<C;++z){let R=T[z],B=R.start,k=R.count;for(let H=B,I=Math.min(e.count,B+k);H<I;H+=3)y(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let w=new F,A=new F,S=new F,x=new F;function M(z){S.fromBufferAttribute(s,z),x.copy(S);let C=o[z];w.copy(C),w.sub(S.multiplyScalar(S.dot(C))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),A.crossVectors(x,C);let B=A.dot(l[z])<0?-1:1;a.setXYZW(z,w.x,w.y,w.z,B)}for(let z=0,C=n.count;z<C;++z)c[z]&&M(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,f=new F;if(e)for(let d=0,u=e.count;d<u;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Un.fromBufferAttribute(e,t),Un.normalize(),e.setXYZ(t,Un.x,Un.y,Un.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?u=l[v]*o.data.stride+o.offset:u=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[u++]}return new sn(d,h,f)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=e(d,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Xl=new F,Pu=new F,ku=new Xe,Rn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Xl.subVectors(n,t).cross(Pu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Xl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ku.getNormalMatrix(e),s=this.coplanarPoint(Xl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Du=0,$n=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=ks,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xc,this.blendDst=vc,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oa,this.stencilZFail=Oa,this.stencilZPass=Oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Rn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var si=new F,Ql=new F,ga=new F,xa=new F,ws=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ql.copy(e).add(t).multiplyScalar(.5),ga.copy(t).sub(e).normalize(),xa.copy(this.origin).sub(Ql);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ga),o=xa.dot(this.direction),l=-xa.dot(ga),c=xa.lengthSq(),h=Math.abs(1-a*a),f,d,u,g;if(h>0)if(f=a*l-o,d=a*o-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let v=1/h;f*=v,d*=v,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ql).addScaledVector(ga,d),u}intersectSphere(e,t){if(e.radius<0)return null;si.subVectors(e.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,d=e.y-a.y,u=e.z-a.z,g=t.x-a.x,v=t.y-a.y,m=t.z-a.z,p=n.x-a.x,y=n.y-a.y,T=n.z-a.z,w=Math.abs(l),A=Math.abs(c),S=Math.abs(h),x,M,z,C,R,B,k,H,I,O,L,V;if(w>=A&&w>=S?(z=l,B=f,I=g,V=p,l>=0?(x=c,M=h,C=d,R=u,k=v,H=m,O=y,L=T):(x=h,M=c,C=u,R=d,k=m,H=v,O=T,L=y)):A>=S?(z=c,B=d,I=v,V=y,c>=0?(x=h,M=l,C=u,R=f,k=m,H=g,O=T,L=p):(x=l,M=h,C=f,R=u,k=g,H=m,O=p,L=T)):(z=h,B=u,I=m,V=T,h>=0?(x=l,M=c,C=f,R=d,k=g,H=v,O=p,L=y):(x=c,M=l,C=d,R=f,k=v,H=g,O=y,L=p)),z===0)return null;let U=x/z,Q=M/z,te=1/z,me=C-U*B,Oe=R-Q*B,X=k-U*I,de=H-Q*I,Ae=O-U*V,De=L-Q*V,re=Ae*de-De*X,se=me*De-Oe*Ae,We=X*Oe-de*me;if(s){if(re<0||se<0||We<0)return null}else if((re<0||se<0||We<0)&&(re>0||se>0||We>0))return null;let Le=re+se+We;if(Le===0)return null;let Ye=te*(re*B+se*I+We*V);return(Le>0?Ye<0:Ye>0)?null:this.at(Ye/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cn=class extends $n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=_o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zh=new pt,Ni=new ws,va=new ai,Oh=new F,ba=new F,_a=new F,ya=new F,Bh=new F,Hh=new F,Vh=new F,Ma=new pe,wa=new pe,Sa=new pe,Yl=new Mt,Ta=new Mt,Gh=new F,Ea=new F,It=class extends Nt{constructor(e=new Qt,t=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ta.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Yl.fromBufferAttribute(a[c],t),o?Ta.addScaledVector(Yl,f):Ta.addScaledVector(Yl.sub(n),f))}n.add(Ta)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(r),Ni.copy(e.ray).recast(e.near),!(va.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(va,Oh)===null||Ni.origin.distanceToSquared(Oh)>(e.far-e.near)**2))&&(zh.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(zh),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,u.start),T=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let w=y,A=T;w<A;w+=3){let S=o.getX(w),x=o.getX(w+1),M=o.getX(w+2);s=Aa(this,p,e,n,c,h,f,S,x,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let m=g,p=v;m<p;m+=3){let y=o.getX(m),T=o.getX(m+1),w=o.getX(m+2);s=Aa(this,a,e,n,c,h,f,y,T,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,u.start),T=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let w=y,A=T;w<A;w+=3){let S=w,x=w+1,M=w+2;s=Aa(this,p,e,n,c,h,f,S,x,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let m=g,p=v;m<p;m+=3){let y=m,T=m+1,w=m+2;s=Aa(this,a,e,n,c,h,f,y,T,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Nu(i,e,t,n,s,r,a,o){let l;if(e.side===Gt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===wi,o),l===null)return null;Ea.copy(o),Ea.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ea);return c<t.near||c>t.far?null:{distance:c,point:Ea.clone(),object:i}}function Aa(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ba),i.getVertexAttribute("position",l,_a),i.getVertexAttribute("position",c,ya);let h=Nu(i,e,t,n,ba,_a,ya,Gh);if(h){let f=new F;or.getBarycoord(Gh,ba,_a,ya,f),s&&(i.getVertexAttribute("uv",o,Ma),i.getVertexAttribute("uv",l,wa),i.getVertexAttribute("uv",c,Sa),h.uv=new pe().addScaledVector(Ma,f.x).addScaledVector(wa,f.y).addScaledVector(Sa,f.z)),r&&(i.getVertexAttribute("uv1",o,Ma),i.getVertexAttribute("uv1",l,wa),i.getVertexAttribute("uv1",c,Sa),h.uv1=new pe().addScaledVector(Ma,f.x).addScaledVector(wa,f.y).addScaledVector(Sa,f.z)),a&&(i.getVertexAttribute("normal",o,Bh),i.getVertexAttribute("normal",l,Hh),i.getVertexAttribute("normal",c,Vh),h.normal=new F().addScaledVector(Bh,f.x).addScaledVector(Hh,f.y).addScaledVector(Vh,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};or.getNormal(ba,_a,ya,d.normal),h.face=d,h.barycoord=f}return h}var hr=class extends en{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Rt,h=Rt,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dr=class extends sn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fs=new pt,$h=new pt,Ra=[],Wh=new Gn,Uu=new pt,Js=new It,Ks=new ai,xi=class extends It{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Uu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fs),Wh.copy(e.boundingBox).applyMatrix4(fs),this.boundingBox.union(Wh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fs),Ks.copy(e.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(Ks)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),e.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fs),$h.multiplyMatrices(n,fs),Js.matrixWorld=$h,Js.raycast(e,Ra);for(let a=0,o=Ra.length;a<o;a++){let l=Ra[a];l.instanceId=r,l.object=this,t.push(l)}Ra.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hr(new Float32Array(s*this.count),s,this.count,To,gn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ui=new ai,Fu=new pe(.5,.5),Ca=new F,vi=class{constructor(e=new Rn,t=new Rn,n=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],g=r[8],v=r[9],m=r[10],p=r[11],y=r[12],T=r[13],w=r[14],A=r[15];if(s[0].setComponents(c-a,u-h,p-g,A-y).normalize(),s[1].setComponents(c+a,u+h,p+g,A+y).normalize(),s[2].setComponents(c+o,u+f,p+v,A+T).normalize(),s[3].setComponents(c-o,u-f,p-v,A-T).normalize(),n)s[4].setComponents(l,d,m,w).normalize(),s[5].setComponents(c-l,u-d,p-m,A-w).normalize();else if(s[4].setComponents(c-l,u-d,p-m,A-w).normalize(),t===vn)s[5].setComponents(c+l,u+d,p+m,A+w).normalize();else if(t===vs)s[5].setComponents(l,d,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){Ui.center.set(0,0,0);let t=Fu.distanceTo(e.center);return Ui.radius=.7071067811865476+t,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ca.x=s.normal.x>0?e.max.x:e.min.x,Ca.y=s.normal.y>0?e.max.y:e.min.y,Ca.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qh=new pt,ja=class i{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];qh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new vi),n[s].setFromProjectionMatrix(qh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new vi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ss=class extends $n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zh=new pt,rc=new ws,La=new ai,Ia=new F,fr=class extends Nt{constructor(e=new Qt,t=new Ss){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(s),La.radius+=r,e.ray.intersectsSphere(La)===!1)return;Zh.copy(s).invert(),rc.copy(e.ray).applyMatrix4(Zh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let g=d,v=u;g<v;g++){let m=c.getX(g);Ia.fromBufferAttribute(f,m),Xh(Ia,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let g=d,v=u;g<v;g++)Ia.fromBufferAttribute(f,g),Xh(Ia,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xh(i,e,t,n,s,r,a){let o=rc.distanceSqToPoint(i);if(o<t){let l=new F;rc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ur=class extends en{constructor(e=[],t=li,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Bi=class extends en{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var oi=class extends en{constructor(e,t,n=In,s,r,a,o=Rt,l=Rt,c,h=On,f=1){if(h!==On&&h!==Zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pr=class extends oi{constructor(e,t=In,n=li,s,r,a=Rt,o=Rt,l,c=On){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mr=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rn=class i extends Qt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(f,2));function g(v,m,p,y,T,w,A,S,x,M,z){let C=w/x,R=A/M,B=w/2,k=A/2,H=S/2,I=x+1,O=M+1,L=0,V=0,U=new F;for(let Q=0;Q<O;Q++){let te=Q*R-k;for(let me=0;me<I;me++){let Oe=me*C-B;U[v]=Oe*y,U[m]=te*T,U[p]=H,c.push(U.x,U.y,U.z),U[v]=0,U[m]=0,U[p]=S>0?1:-1,h.push(U.x,U.y,U.z),f.push(me/x),f.push(1-Q/M),L+=1}}for(let Q=0;Q<M;Q++)for(let te=0;te<x;te++){let me=d+te+I*Q,Oe=d+te+I*(Q+1),X=d+(te+1)+I*(Q+1),de=d+(te+1)+I*Q;l.push(me,Oe,de),l.push(Oe,X,de),V+=6}o.addGroup(u,V,z),u+=V,d+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Vt=class i extends Qt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],g=0,v=[],m=n/2,p=0;y(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new yt(f,3)),this.setAttribute("normal",new yt(d,3)),this.setAttribute("uv",new yt(u,2));function y(){let w=new F,A=new F,S=0,x=(t-e)/n;for(let M=0;M<=r;M++){let z=[],C=M/r,R=C*(t-e)+e;for(let B=0;B<=s;B++){let k=B/s,H=k*l+o,I=Math.sin(H),O=Math.cos(H);A.x=R*I,A.y=-C*n+m,A.z=R*O,f.push(A.x,A.y,A.z),w.set(I,x,O).normalize(),d.push(w.x,w.y,w.z),u.push(k,1-C),z.push(g++)}v.push(z)}for(let M=0;M<s;M++)for(let z=0;z<r;z++){let C=v[z][M],R=v[z+1][M],B=v[z+1][M+1],k=v[z][M+1];(e>0||z!==0)&&(h.push(C,R,k),S+=3),(t>0||z!==r-1)&&(h.push(R,B,k),S+=3)}c.addGroup(p,S,0),p+=S}function T(w){let A=g,S=new pe,x=new F,M=0,z=w===!0?e:t,C=w===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,m*C,0),d.push(0,C,0),u.push(.5,.5),g++;let R=g;for(let B=0;B<=s;B++){let H=B/s*l+o,I=Math.cos(H),O=Math.sin(H);x.x=z*O,x.y=m*C,x.z=z*I,f.push(x.x,x.y,x.z),d.push(0,C,0),S.x=I*.5+.5,S.y=O*.5*C+.5,u.push(S.x,S.y),g++}for(let B=0;B<s;B++){let k=A+B,H=R+B;w===!0?h.push(H,H+1,k):h.push(H+1,H,k),M+=3}c.addGroup(p,M,w===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gr=class i extends Vt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new pe:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new pt;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(nt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(nt(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ts=class extends pn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},eo=class extends Ts{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Oc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Qh=new F,Yh=new F,Jl=new Oc,Kl=new Oc,jl=new Oc,bi=class extends pn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Yh.subVectors(s[0],s[1]).add(s[0]),c=Yh);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Qh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qh),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Jl.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,g,v,m),Kl.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,g,v,m),jl.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Jl.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Kl.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),jl.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Jl.calc(l),Kl.calc(l),jl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Jh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function zu(i,e){let t=1-i;return t*t*e}function Ou(i,e){return 2*(1-i)*i*e}function Bu(i,e){return i*i*e}function er(i,e,t,n){return zu(i,e)+Ou(i,t)+Bu(i,n)}function Hu(i,e){let t=1-i;return t*t*t*e}function Vu(i,e){let t=1-i;return 3*t*t*i*e}function Gu(i,e){return 3*(1-i)*i*i*e}function $u(i,e){return i*i*i*e}function tr(i,e,t,n,s){return Hu(i,e)+Vu(i,t)+Gu(i,n)+$u(i,s)}var xr=class extends pn{constructor(e=new pe,t=new pe,n=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(tr(e,s.x,r.x,a.x,o.x),tr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},to=class extends pn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(tr(e,s.x,r.x,a.x,o.x),tr(e,s.y,r.y,a.y,o.y),tr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vr=class extends pn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends pn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},br=class extends pn{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(er(e,s.x,r.x,a.x),er(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_r=class extends pn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(er(e,s.x,r.x,a.x),er(e,s.y,r.y,a.y),er(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yr=class extends pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Jh(o,l.x,c.x,h.x,f.x),Jh(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},io=Object.freeze({__proto__:null,ArcCurve:eo,CatmullRomCurve3:bi,CubicBezierCurve:xr,CubicBezierCurve3:to,EllipseCurve:Ts,LineCurve:vr,LineCurve3:no,QuadraticBezierCurve:br,QuadraticBezierCurve3:_r,SplineCurve:yr}),so=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new io[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new io[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Hi=class extends so{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new vr(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new br(this.currentPoint.clone(),new pe(e,t),new pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new xr(this.currentPoint.clone(),new pe(e,t),new pe(n,s),new pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new yr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Ts(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Es=class extends Hi{constructor(e){super(e),this.uuid=Us(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Hi().fromJSON(s))}return this}};function Wu(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Xd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Yu(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let d=t;d<s;d+=t){let u=i[d],g=i[d+1];u<o&&(o=u),g<l&&(l=g),u>h&&(h=u),g>f&&(f=g)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Mr(r,a,t,o,l,c,0),a}function Xd(i,e,t,n,s){let r;if(s===op(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Kh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Kh(a/n|0,i[a],i[a+1],r);return r&&As(r,r.next)&&(Sr(r),r=r.next),r}function Vi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(As(t,t.next)||At(t.prev,t,t.next)===0)){if(Sr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Mr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&tp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Zu(i,n,s,r):qu(i)){e.push(l.i,i.i,c.i),Sr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Xu(Vi(i),e),Mr(i,e,t,n,s,r,2)):a===2&&Qu(i,e,t,n,s,r):Mr(Vi(i),e,t,n,s,r,1);break}}}function qu(i){let e=i.prev,t=i,n=i.next;if(At(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),u=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=u&&js(s,o,r,l,a,c,g.x,g.y)&&At(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Zu(i,e,t,n){let s=i.prev,r=i,a=i.next;if(At(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,d=a.y,u=Math.min(o,l,c),g=Math.min(h,f,d),v=Math.max(o,l,c),m=Math.max(h,f,d),p=ac(u,g,e,t,n),y=ac(v,m,e,t,n),T=i.prevZ,w=i.nextZ;for(;T&&T.z>=p&&w&&w.z<=y;){if(T.x>=u&&T.x<=v&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&js(o,h,l,f,c,d,T.x,T.y)&&At(T.prev,T,T.next)>=0||(T=T.prevZ,w.x>=u&&w.x<=v&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&js(o,h,l,f,c,d,w.x,w.y)&&At(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;T&&T.z>=p;){if(T.x>=u&&T.x<=v&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&js(o,h,l,f,c,d,T.x,T.y)&&At(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;w&&w.z<=y;){if(w.x>=u&&w.x<=v&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&js(o,h,l,f,c,d,w.x,w.y)&&At(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Xu(i,e){let t=i;do{let n=t.prev,s=t.next.next;!As(n,s)&&Yd(n,t,t.next,s)&&wr(n,s)&&wr(s,n)&&(e.push(n.i,t.i,s.i),Sr(t),Sr(t.next),t=i=s),t=t.next}while(t!==i);return Vi(t)}function Qu(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sp(a,o)){let l=Jd(a,o);a=Vi(a,a.next),l=Vi(l,l.next),Mr(a,e,t,n,s,r,0),Mr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Yu(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Xd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ip(c))}s.sort(Ju);for(let r=0;r<s.length;r++)t=Ku(s[r],t);return t}function Ju(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Ku(i,e){let t=ju(i,e);if(!t)return e;let n=Jd(t,i);return Vi(n,n.next),Vi(t,t.next)}function ju(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(As(i,t))return t;do{if(As(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Qd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);wr(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&ep(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function ep(i,e){return At(i.prev,i,e.prev)<0&&At(e.next,i,i.next)<0}function tp(i,e,t,n){let s=i;do s.z===0&&(s.z=ac(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,np(s)}function np(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function ac(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ip(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Qd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function js(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Qd(i,e,t,n,s,r,a,o)}function sp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!rp(i,e)&&(wr(i,e)&&wr(e,i)&&ap(i,e)&&(At(i.prev,i,e.prev)||At(i,e.prev,e))||As(i,e)&&At(i.prev,i,i.next)>0&&At(e.prev,e,e.next)>0)}function At(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function As(i,e){return i.x===e.x&&i.y===e.y}function Yd(i,e,t,n){let s=ka(At(i,e,t)),r=ka(At(i,e,n)),a=ka(At(t,n,i)),o=ka(At(t,n,e));return!!(s!==r&&a!==o||s===0&&Pa(i,t,e)||r===0&&Pa(i,n,e)||a===0&&Pa(t,i,n)||o===0&&Pa(t,e,n))}function Pa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ka(i){return i>0?1:i<0?-1:0}function rp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Yd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wr(i,e){return At(i.prev,i,i.next)<0?At(i,e,i.next)>=0&&At(i,i.prev,e)>=0:At(i,e,i.prev)<0||At(i,i.next,e)<0}function ap(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Jd(i,e){let t=oc(i.i,i.x,i.y),n=oc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Kh(i,e,t,n){let s=oc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Sr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function oc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function op(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var lc=class{static triangulate(e,t,n=2){return Wu(e,t,n)}},Fi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];jh(e),ed(n,e);let a=e.length;t.forEach(jh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,ed(n,t[l]);let o=lc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function jh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ed(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Tr=class i extends Qt{constructor(e=new Es([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new yt(s,3)),this.setAttribute("uv",new yt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:lp,T,w=!1,A,S,x,M;if(p){T=p.getSpacedPoints(h),w=!0,d=!1;let W=p.isCatmullRomCurve3?p.closed:!1;A=p.computeFrenetFrames(h,W),S=new F,x=new F,M=new F}d||(m=0,u=0,g=0,v=0);let z=o.extractPoints(c),C=z.shape,R=z.holes;!Fi.isClockWise(C)&&(C=C.reverse());for(let W=0,ne=R.length;W<ne;W++){let ie=R[W];Fi.isClockWise(ie)&&(R[W]=ie.reverse())}function k(W){let ie=10000000000000001e-36,Ce=W[0];for(let ve=1;ve<=W.length;ve++){let Qe=ve%W.length,Fe=W[Qe],it=Fe.x-Ce.x,at=Fe.y-Ce.y,dt=it*it+at*at,N=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(Ce.x),Math.abs(Ce.y)),Pt=ie*N*N;if(dt<=Pt){W.splice(Qe,1),ve--;continue}Ce=Fe}}k(C),R.forEach(k);let H=R.length,I=C;for(let W=0;W<H;W++){let ne=R[W];C=C.concat(ne)}function O(W,ne,ie){return ne||He("ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(ne,ie)}let L=C.length;function V(W,ne,ie){let Ce,ve,Qe,Fe=W.x-ne.x,it=W.y-ne.y,at=ie.x-W.x,dt=ie.y-W.y,N=Fe*Fe+it*it,Pt=Fe*dt-it*at;if(Math.abs(Pt)>Number.EPSILON){let st=Math.sqrt(N),gt=Math.sqrt(at*at+dt*dt),ge=ne.x-it/st,Ct=ne.y+Fe/st,Be=ie.x-dt/gt,qe=ie.y+at/gt,E=((Be-ge)*dt-(qe-Ct)*at)/(Fe*dt-it*at);Ce=ge+Fe*E-W.x,ve=Ct+it*E-W.y;let b=Ce*Ce+ve*ve;if(b<=2)return new pe(Ce,ve);Qe=Math.sqrt(b/2)}else{let st=!1;Fe>Number.EPSILON?at>Number.EPSILON&&(st=!0):Fe<-Number.EPSILON?at<-Number.EPSILON&&(st=!0):Math.sign(it)===Math.sign(dt)&&(st=!0),st?(Ce=-it,ve=Fe,Qe=Math.sqrt(N)):(Ce=Fe,ve=it,Qe=Math.sqrt(N/2))}return new pe(Ce/Qe,ve/Qe)}let U=[];for(let W=0,ne=I.length,ie=ne-1,Ce=W+1;W<ne;W++,ie++,Ce++)ie===ne&&(ie=0),Ce===ne&&(Ce=0),U[W]=V(I[W],I[ie],I[Ce]);let Q=[],te,me=U.concat();for(let W=0,ne=H;W<ne;W++){let ie=R[W];te=[];for(let Ce=0,ve=ie.length,Qe=ve-1,Fe=Ce+1;Ce<ve;Ce++,Qe++,Fe++)Qe===ve&&(Qe=0),Fe===ve&&(Fe=0),te[Ce]=V(ie[Ce],ie[Qe],ie[Fe]);Q.push(te),me=me.concat(te)}let Oe;if(m===0)Oe=Fi.triangulateShape(I,R);else{let W=[],ne=[];for(let ie=0;ie<m;ie++){let Ce=ie/m,ve=u*Math.cos(Ce*Math.PI/2),Qe=g*Math.sin(Ce*Math.PI/2)+v;for(let Fe=0,it=I.length;Fe<it;Fe++){let at=O(I[Fe],U[Fe],Qe);se(at.x,at.y,-ve),Ce===0&&W.push(at)}for(let Fe=0,it=H;Fe<it;Fe++){let at=R[Fe];te=Q[Fe];let dt=[];for(let N=0,Pt=at.length;N<Pt;N++){let st=O(at[N],te[N],Qe);se(st.x,st.y,-ve),Ce===0&&dt.push(st)}Ce===0&&ne.push(dt)}}Oe=Fi.triangulateShape(W,ne)}let X=Oe.length,de=g+v;for(let W=0;W<L;W++){let ne=d?O(C[W],me[W],de):C[W];w?(x.copy(A.normals[0]).multiplyScalar(ne.x),S.copy(A.binormals[0]).multiplyScalar(ne.y),M.copy(T[0]).add(x).add(S),se(M.x,M.y,M.z)):se(ne.x,ne.y,0)}for(let W=1;W<=h;W++)for(let ne=0;ne<L;ne++){let ie=d?O(C[ne],me[ne],de):C[ne];w?(x.copy(A.normals[W]).multiplyScalar(ie.x),S.copy(A.binormals[W]).multiplyScalar(ie.y),M.copy(T[W]).add(x).add(S),se(M.x,M.y,M.z)):se(ie.x,ie.y,f/h*W)}for(let W=m-1;W>=0;W--){let ne=W/m,ie=u*Math.cos(ne*Math.PI/2),Ce=g*Math.sin(ne*Math.PI/2)+v;for(let ve=0,Qe=I.length;ve<Qe;ve++){let Fe=O(I[ve],U[ve],Ce);se(Fe.x,Fe.y,f+ie)}for(let ve=0,Qe=R.length;ve<Qe;ve++){let Fe=R[ve];te=Q[ve];for(let it=0,at=Fe.length;it<at;it++){let dt=O(Fe[it],te[it],Ce);w?se(dt.x,dt.y+T[h-1].y,T[h-1].x+ie):se(dt.x,dt.y,f+ie)}}}Ae(),De();function Ae(){let W=s.length/3;if(d){let ne=0,ie=L*ne;for(let Ce=0;Ce<X;Ce++){let ve=Oe[Ce];We(ve[2]+ie,ve[1]+ie,ve[0]+ie)}ne=h+m*2,ie=L*ne;for(let Ce=0;Ce<X;Ce++){let ve=Oe[Ce];We(ve[0]+ie,ve[1]+ie,ve[2]+ie)}}else{for(let ne=0;ne<X;ne++){let ie=Oe[ne];We(ie[2],ie[1],ie[0])}for(let ne=0;ne<X;ne++){let ie=Oe[ne];We(ie[0]+L*h,ie[1]+L*h,ie[2]+L*h)}}n.addGroup(W,s.length/3-W,0)}function De(){let W=s.length/3,ne=0;re(I,ne),ne+=I.length;for(let ie=0,Ce=R.length;ie<Ce;ie++){let ve=R[ie];re(ve,ne),ne+=ve.length}n.addGroup(W,s.length/3-W,1)}function re(W,ne){let ie=W.length;for(;--ie>=0;){let Ce=ie,ve=ie-1;ve<0&&(ve=W.length-1);for(let Qe=0,Fe=h+m*2;Qe<Fe;Qe++){let it=L*Qe,at=L*(Qe+1),dt=ne+Ce+it,N=ne+ve+it,Pt=ne+ve+at,st=ne+Ce+at;Le(dt,N,Pt,st)}}}function se(W,ne,ie){l.push(W),l.push(ne),l.push(ie)}function We(W,ne,ie){Ye(W),Ye(ne),Ye(ie);let Ce=s.length/3,ve=y.generateTopUV(n,s,Ce-3,Ce-2,Ce-1);ce(ve[0]),ce(ve[1]),ce(ve[2])}function Le(W,ne,ie,Ce){Ye(W),Ye(ne),Ye(Ce),Ye(ne),Ye(ie),Ye(Ce);let ve=s.length/3,Qe=y.generateSideWallUV(n,s,ve-6,ve-3,ve-2,ve-1);ce(Qe[0]),ce(Qe[1]),ce(Qe[3]),ce(Qe[1]),ce(Qe[2]),ce(Qe[3])}function Ye(W){s.push(l[W*3+0]),s.push(l[W*3+1]),s.push(l[W*3+2])}function ce(W){r.push(W.x),r.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return cp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new io[s.type]().fromJSON(s)),new i(n,e.options)}},lp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new pe(r,a),new pe(o,l),new pe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[s*3],u=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new pe(a,1-l),new pe(c,1-f),new pe(d,1-g),new pe(v,1-p)]:[new pe(o,1-l),new pe(h,1-f),new pe(u,1-g),new pe(m,1-p)]}};function cp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var tn=class i extends Qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,d=t/l,u=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let y=p*d-a;for(let T=0;T<c;T++){let w=T*f-r;g.push(w,-y,0),v.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let T=y+c*p,w=y+c*(p+1),A=y+1+c*(p+1),S=y+1+c*p;u.push(T,w,S),u.push(w,A,S)}this.setIndex(u),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Rs=class i extends Qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new F,d=new F,u=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let y=[],T=p/n,w=a+T*o,A=e*Math.cos(w),S=Math.sqrt(e*e-A*A),x=0;p===0&&a===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let z=M/t,C=s+z*r;f.x=-S*Math.cos(C),f.y=A,f.z=S*Math.sin(C),g.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),m.push(z+x,1-T),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let T=h[p][y+1],w=h[p][y],A=h[p+1][y],S=h[p+1][y+1];(p!==0||a>0)&&u.push(T,w,S),(p!==n-1||l<Math.PI)&&u.push(w,A,S)}this.setIndex(u),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cs=class i extends Qt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new F,u=new F,g=new F;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let p=0;p<=s;p++){let y=p/s*r;u.x=(e+t*Math.cos(m))*Math.cos(y),u.y=(e+t*Math.cos(m))*Math.sin(y),u.z=t*Math.sin(m),c.push(u.x,u.y,u.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),g.subVectors(u,d).normalize(),h.push(g.x,g.y,g.z),f.push(p/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let p=(s+1)*v+m-1,y=(s+1)*(v-1)+m-1,T=(s+1)*(v-1)+m,w=(s+1)*v+m;l.push(p,y,w),l.push(y,T,w)}this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Gi=class i extends Qt{constructor(e=new _r(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new pe,h=new F,f=[],d=[],u=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new yt(f,3)),this.setAttribute("normal",new yt(d,3)),this.setAttribute("uv",new yt(u,2));function v(){for(let T=0;T<t;T++)m(T);m(r===!1?t:0),y(),p()}function m(T){h=e.getPointAt(T/t,h);let w=a.normals[T],A=a.binormals[T];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,M=Math.sin(x),z=-Math.cos(x);l.x=z*w.x+M*A.x,l.y=z*w.y+M*A.y,l.z=z*w.z+M*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function p(){for(let T=1;T<=t;T++)for(let w=1;w<=s;w++){let A=(s+1)*(T-1)+(w-1),S=(s+1)*T+(w-1),x=(s+1)*T+w,M=(s+1)*(T-1)+w;g.push(A,S,M),g.push(S,x,M)}}function y(){for(let T=0;T<=t;T++)for(let w=0;w<=s;w++)c.x=T/t,c.y=w/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new io[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Qi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(td(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(td(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Yt(i){let e={};for(let t=0;t<i.length;t++){let n=Qi(i[t]);for(let s in n)e[s]=n[s]}return e}function td(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Kd={clone:Qi,merge:Yt},dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wn=class extends $n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dp,this.fragmentShader=fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=hp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ro=class extends Wn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wt=class extends $n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$r,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Er=class extends wt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ar=class extends $n{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$r,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=_o,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ao=class extends $n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},oo=class extends $n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function us(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Da(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var _i=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},lo=class extends _i{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ic:r=e,o=2*t-n;break;case sc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ic:a=e,l=2*n-t;break;case sc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,T=(-1-u)*m+(1.5+u)*v+.5*g,w=u*m-u*v;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+y*a[c+A]+T*a[l+A]+w*a[f+A];return r}},co=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},ho=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fo=class extends _i{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),v=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*g;return r}let d=o*2,u=e-1;for(let g=0;g!==o;++g){let v=a[c+g],m=a[l+g],p=u*d+g*2,y=f[p],T=f[p+1],w=e*d+g*2,A=h[w],S=h[w+1],x=pp(n,t,y,A,s);r[g]=jd(x,v,T,S,m)}return r}};function jd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function up(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function pp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=jd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=up(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=us(t,this.TimeBufferType),this.values=us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:us(e.times,Array),values:us(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Da(e.settings)&&(n.settings={inTangents:us(e.settings.inTangents,Array),outTangents:us(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case nr:t=this.InterpolantFactoryMethodDiscrete;break;case Xa:t=this.InterpolantFactoryMethodLinear;break;case za:t=this.InterpolantFactoryMethodSmooth;break;case tc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nr;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return za;case this.InterpolantFactoryMethodBezier:return tc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Da(this.settings)&&(nd(this.settings.inTangents,e),nd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Da(this.settings)&&(id(this.settings.inTangents,e),id(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){He("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){He("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&pu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){He("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===za,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let g=0;g!==n;++g){let v=t[f+g];if(v!==t[d+g]||v!==t[u+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Da(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function nd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function id(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=Xa;var yi=class extends mn{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=nr;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};uo.prototype.ValueTypeName="color";var po=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};po.prototype.ValueTypeName="number";var mo=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Rr=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new mo(this.times,this.values,this.getValueSize(),e)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends mn{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=nr;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};go.prototype.ValueTypeName="vector";var xo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ef=new xo,vo=class{constructor(e){this.manager=e!==void 0?e:ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};vo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ls=class extends Nt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Cr=class extends Ls{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ec=new pt,sd=new F,rd=new F,Lr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vi,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;sd.setFromMatrixPosition(e.matrixWorld),t.position.copy(sd),rd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ec,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===vs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Na=new F,Ua=new Hn,Fn=new F,Ir=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Na,Ua,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,Fn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Na,Ua,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,Fn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},gi=new F,ad=new pe,od=new pe,Xt=class extends Ir{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qa*2*Math.atan(Math.tan(Rl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gi.x,gi.y).multiplyScalar(-e/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-e/gi.z)}getViewSize(e,t){return this.getViewBounds(e,ad,od),t.subVectors(od,ad)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var cc=class extends Lr{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0}},Ln=class extends Ls{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new cc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Pr=class extends Ir{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hc=class extends Lr{constructor(){super(new Pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kr=class extends Ls{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new hc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ps=-90,ms=1,Is=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(ps,ms,e,t);s.layers=this.layers,this.add(s);let r=new Xt(ps,ms,e,t);r.layers=this.layers,this.add(r);let a=new Xt(ps,ms,e,t);a.layers=this.layers,this.add(a);let o=new Xt(ps,ms,e,t);o.layers=this.layers,this.add(o);let l=new Xt(ps,ms,e,t);l.layers=this.layers,this.add(l);let c=new Xt(ps,ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},bo=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Hc="\\[\\]\\.:\\/",mp=new RegExp("["+Hc+"]","g"),Vc="[^"+Hc+"]",gp="[^"+Hc.replace("\\.","")+"]",xp=/((?:WC+[\/:])*)/.source.replace("WC",Vc),vp=/(WCOD+)?/.source.replace("WCOD",gp),bp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vc),_p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vc),yp=new RegExp("^"+xp+vp+bp+_p+"$"),Mp=["material","materials","bones","map"],Fa=["__proto__","constructor","prototype"],dc=class{constructor(e,t,n){let s=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mp,"")}static parseTrackName(e){let t=yp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Mp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fa.includes(n)||Fa.includes(t.objectIndex)||Fa.includes(s)||Fa.includes(r)){He("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;He("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){He("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=dc;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tx=new Float32Array(1);var ld=new pt,Dr=class{constructor(e,t,n=0,s=1/0){this.ray=new ws(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):He("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ld.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ld),this}intersectObject(e,t=!0,n=[]){return fc(e,this,n,t),n.sort(cd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)fc(e[s],this,n,t);return n.sort(cd),n}};function cd(i,e){return i.distance-e.distance}function fc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)fc(r[a],e,t,!0)}}var uc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Gc(i,e,t,n){let s=wp(n);switch(t){case Ic:return i*e;case To:return i*e/s.components*s.byteLength;case Eo:return i*e/s.components*s.byteLength;case Ti:return i*e*2/s.components*s.byteLength;case Ao:return i*e*2/s.components*s.byteLength;case Pc:return i*e*3/s.components*s.byteLength;case kn:return i*e*4/s.components*s.byteLength;case Ro:return i*e*4/s.components*s.byteLength;case zr:case Or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Br:case Hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lo:case Po:return Math.max(i,16)*Math.max(e,8)/4;case Co:case Io:return Math.max(i,8)*Math.max(e,8)/2;case ko:case Do:case Uo:case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case No:case Vr:case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $o:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case qo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Jo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case jo:case el:case tl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case nl:case il:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Gr:case sl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wp(i){switch(i){case an:case Ac:return{byteLength:1,components:1};case Ns:case Rc:case Pn:return{byteLength:2,components:1};case wo:case So:return{byteLength:2,components:4};case In:case Mo:case gn:return{byteLength:4,components:1};case Cc:case Lc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function wf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Tp(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,d=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,f),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let f=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let u=0;for(let g=1;g<d.length;g++){let v=d[u],m=d[g];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++u,d[u]=m)}d.length=u+1;for(let g=0,v=d.length;g<v;g++){let m=d[g];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Ep=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ap=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Op=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Bp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Qp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Yp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t0="gl_FragColor = linearToOutputTexel( gl_FragColor );",n0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,l0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,u0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,x0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,v0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,w0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,S0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,T0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,E0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,N0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,O0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,B0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,V0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,X0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,em=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,am=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,cm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,hm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,bm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_m=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Sm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Em=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Im=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Pm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,km=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Dm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Om=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Bm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,$m=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,qm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Zm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ym=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Km=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,e1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,t1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,i1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,s1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,tt={alphahash_fragment:Ep,alphahash_pars_fragment:Ap,alphamap_fragment:Rp,alphamap_pars_fragment:Cp,alphatest_fragment:Lp,alphatest_pars_fragment:Ip,aomap_fragment:Pp,aomap_pars_fragment:kp,batching_pars_vertex:Dp,batching_vertex:Np,begin_vertex:Up,beginnormal_vertex:Fp,bsdfs:zp,iridescence_fragment:Op,bumpmap_pars_fragment:Bp,clipping_planes_fragment:Hp,clipping_planes_pars_fragment:Vp,clipping_planes_pars_vertex:Gp,clipping_planes_vertex:$p,color_fragment:Wp,color_pars_fragment:qp,color_pars_vertex:Zp,color_vertex:Xp,common:Qp,defaultnormal_vertex:Yp,displacementmap_pars_vertex:Jp,displacementmap_vertex:Kp,emissivemap_fragment:jp,emissivemap_pars_fragment:e0,colorspace_fragment:t0,colorspace_pars_fragment:n0,envmap_fragment:i0,envmap_common_pars_fragment:s0,envmap_pars_fragment:r0,envmap_pars_vertex:a0,envmap_physical_pars_fragment:x0,envmap_vertex:o0,fog_vertex:l0,fog_pars_vertex:c0,fog_fragment:h0,fog_pars_fragment:d0,gradientmap_pars_fragment:f0,lightmap_pars_fragment:u0,lights_lambert_fragment:p0,lights_lambert_pars_fragment:m0,lights_pars_begin:g0,lights_toon_fragment:v0,lights_toon_pars_fragment:b0,lights_phong_fragment:_0,lights_phong_pars_fragment:y0,lights_physical_fragment:M0,lights_physical_pars_fragment:w0,lights_fragment_begin:S0,lights_fragment_maps:T0,lights_fragment_end:E0,lightprobes_pars_fragment:A0,logdepthbuf_fragment:R0,logdepthbuf_pars_fragment:C0,logdepthbuf_pars_vertex:L0,logdepthbuf_vertex:I0,map_fragment:P0,map_pars_fragment:k0,map_particle_fragment:D0,map_particle_pars_fragment:N0,metalnessmap_fragment:U0,metalnessmap_pars_fragment:F0,morphinstance_vertex:z0,morphcolor_vertex:O0,morphnormal_vertex:B0,morphtarget_pars_vertex:H0,morphtarget_vertex:V0,normal_fragment_begin:G0,normal_fragment_maps:$0,normal_pars_fragment:W0,normal_pars_vertex:q0,normal_vertex:Z0,normalmap_pars_fragment:X0,clearcoat_normal_fragment_begin:Q0,clearcoat_normal_fragment_maps:Y0,clearcoat_pars_fragment:J0,iridescence_pars_fragment:K0,opaque_fragment:j0,packing:em,premultiplied_alpha_fragment:tm,project_vertex:nm,dithering_fragment:im,dithering_pars_fragment:sm,roughnessmap_fragment:rm,roughnessmap_pars_fragment:am,shadowmap_pars_fragment:om,shadowmap_pars_vertex:lm,shadowmap_vertex:cm,shadowmask_pars_fragment:hm,skinbase_vertex:dm,skinning_pars_vertex:fm,skinning_vertex:um,skinnormal_vertex:pm,specularmap_fragment:mm,specularmap_pars_fragment:gm,tonemapping_fragment:xm,tonemapping_pars_fragment:vm,transmission_fragment:bm,transmission_pars_fragment:_m,uv_pars_fragment:ym,uv_pars_vertex:Mm,uv_vertex:wm,worldpos_vertex:Sm,background_vert:Tm,background_frag:Em,backgroundCube_vert:Am,backgroundCube_frag:Rm,cube_vert:Cm,cube_frag:Lm,depth_vert:Im,depth_frag:Pm,distance_vert:km,distance_frag:Dm,equirect_vert:Nm,equirect_frag:Um,linedashed_vert:Fm,linedashed_frag:zm,meshbasic_vert:Om,meshbasic_frag:Bm,meshlambert_vert:Hm,meshlambert_frag:Vm,meshmatcap_vert:Gm,meshmatcap_frag:$m,meshnormal_vert:Wm,meshnormal_frag:qm,meshphong_vert:Zm,meshphong_frag:Xm,meshphysical_vert:Qm,meshphysical_frag:Ym,meshtoon_vert:Jm,meshtoon_frag:Km,points_vert:jm,points_frag:e1,shadow_vert:t1,shadow_frag:n1,sprite_vert:i1,sprite_frag:s1},Zr=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ur(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new rn(5,5,5),r=new Wn({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Wi});r.uniforms.tEquirect.value=t;let a=new It(s,r),o=t.minFilter;return t.minFilter===Zi&&(t.minFilter=jt),new Is(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ll=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Is(1,10,null),this._boxMesh=new It(new rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===li||e.mapping===Si?(this._cubemapMaterial===null&&(this._cubemapMaterial=nf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function cl(i,e,t){return new Zr(i,{minFilter:Zi,generateMipmaps:e,type:Pn,colorSpace:ir,depthBuffer:t})}function Os(i,e,t){return new Wn({name:i,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:Gt,blending:Wi,depthTest:!1,depthWrite:!1})}function tf(i){return Os(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function nf(i){return Os(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var r1=256,sf=256,a1=512,qc=class{constructor(e){this._cubeMapGenerator=new ll(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(rl(6/r),16),r1),o=Math.min(2*a,sf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=cl(a,!1,!1),n.texture.minFilter=jt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=o1());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===li||e.mapping===Si?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(rl(s),sf),a1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=cl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function o1(){return Os("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ee={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Qn={basic:{uniforms:Yt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Yt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Yt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Yt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Yt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ze(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Yt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Yt([Ee.points,Ee.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Yt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Yt([Ee.common,Ee.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Yt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Yt([Ee.sprite,Ee.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:Yt([Ee.common,Ee.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:Yt([Ee.lights,Ee.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Qn.physical={uniforms:Yt([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var al={r:0,b:0,g:0},l1=new pt,Sf=new Xe;Sf.set(-1,0,0,0,1,0,0,0,1);function c1(i,e,t,n,s,r){let a=new Ze(0),o=s===!0?0:1,l,c,h=null,f=0,d=null,u=new WeakMap,g=null;function v(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let x=S.mapping;(x===li||x===Si||x===Ur||x===Fr)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(A):S=e.get(S)}return S}function m(A){let S=A.background,x=u.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},u.set(A,x));let M=A.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==M){let z=S.image;if(!(z&&(S.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;g===null&&(g=new qc(i)),x.renderTarget=g.fromTexture(S,M,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function p(A){let S=!1,x=v(A);x===null?T(a,o):x&&x.isColor&&(T(x,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new It(new rn(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:Qi(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,z,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(l1.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sf),c.material.toneMapped=lt.getTransfer(x.colorSpace)!==ut,(h!==x||f!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new It(new tn(2,2),new Wn({name:"BackgroundMaterial",uniforms:Qi(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=lt.getTransfer(x.colorSpace)!==ut,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function T(A,S){A.getRGB(al,Bc(i)),t.buffers.color.setClear(al.r,al.g,al.b,S,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(a,o)},render:p,addToRenderList:y,dispose:w}}function h1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(R,B,k,H,I){let O=!1,L=f(R,H,k,B);r!==L&&(r=L,c(r.object)),O=u(R,H,k,I),O&&g(R,H,k,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,w(R,B,k,H),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function f(R,B,k,H){let I=H.wireframe===!0,O=n[B.id];O===void 0&&(O={},n[B.id]=O);let L=R.isInstancedMesh===!0?R.id:0,V=O[L];V===void 0&&(V={},O[L]=V);let U=V[k.id];U===void 0&&(U={},V[k.id]=U);let Q=U[I];return Q===void 0&&(Q=d(l()),U[I]=Q),Q}function d(R){let B=[],k=[],H=[];for(let I=0;I<t;I++)B[I]=0,k[I]=0,H[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:k,attributeDivisors:H,object:R,attributes:{},index:null}}function u(R,B,k,H){let I=r.attributes,O=B.attributes,L=0,V=k.getAttributes();for(let U in V)if(V[U].location>=0){let te=I[U],me=O[U];if(me===void 0&&(U==="instanceMatrix"&&R.instanceMatrix&&(me=R.instanceMatrix),U==="instanceColor"&&R.instanceColor&&(me=R.instanceColor)),te===void 0||te.attribute!==me||me&&te.data!==me.data)return!0;L++}return r.attributesNum!==L||r.index!==H}function g(R,B,k,H){let I={},O=B.attributes,L=0,V=k.getAttributes();for(let U in V)if(V[U].location>=0){let te=O[U];te===void 0&&(U==="instanceMatrix"&&R.instanceMatrix&&(te=R.instanceMatrix),U==="instanceColor"&&R.instanceColor&&(te=R.instanceColor));let me={};me.attribute=te,te&&te.data&&(me.data=te.data),I[U]=me,L++}r.attributes=I,r.attributesNum=L,r.index=H}function v(){let R=r.newAttributes;for(let B=0,k=R.length;B<k;B++)R[B]=0}function m(R){p(R,0)}function p(R,B){let k=r.newAttributes,H=r.enabledAttributes,I=r.attributeDivisors;k[R]=1,H[R]===0&&(i.enableVertexAttribArray(R),H[R]=1),I[R]!==B&&(i.vertexAttribDivisor(R,B),I[R]=B)}function y(){let R=r.newAttributes,B=r.enabledAttributes;for(let k=0,H=B.length;k<H;k++)B[k]!==R[k]&&(i.disableVertexAttribArray(k),B[k]=0)}function T(R,B,k,H,I,O,L){L===!0?i.vertexAttribIPointer(R,B,k,I,O):i.vertexAttribPointer(R,B,k,H,I,O)}function w(R,B,k,H){v();let I=H.attributes,O=k.getAttributes(),L=B.defaultAttributeValues;for(let V in O){let U=O[V];if(U.location>=0){let Q=I[V];if(Q===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor)),Q!==void 0){let te=Q.normalized,me=Q.itemSize,Oe=e.get(Q);if(Oe===void 0)continue;let X=Oe.buffer,de=Oe.type,Ae=Oe.bytesPerElement,De=de===i.INT||de===i.UNSIGNED_INT||Q.gpuType===Mo;if(Q.isInterleavedBufferAttribute){let re=Q.data,se=re.isInterleavedBuffer===!0?re.stride:re.itemSize,We=Q.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let Le=0;Le<U.locationSize;Le++)p(U.location+Le,re.meshPerAttribute);R.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Le=0;Le<U.locationSize;Le++)m(U.location+Le);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Le=0;Le<U.locationSize;Le++)T(U.location+Le,me/U.locationSize,de,te,se*Ae,(We+me/U.locationSize*Le)*Ae,De)}else{if(Q.isInstancedBufferAttribute){for(let re=0;re<U.locationSize;re++)p(U.location+re,Q.meshPerAttribute);R.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let re=0;re<U.locationSize;re++)m(U.location+re);i.bindBuffer(i.ARRAY_BUFFER,X);for(let re=0;re<U.locationSize;re++)T(U.location+re,me/U.locationSize,de,te,me*Ae,me/U.locationSize*re*Ae,De)}}else if(L!==void 0){let te=L[V];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(U.location,te);break;case 3:i.vertexAttrib3fv(U.location,te);break;case 4:i.vertexAttrib4fv(U.location,te);break;default:i.vertexAttrib1fv(U.location,te)}}}}y()}function A(){z();for(let R in n){let B=n[R];for(let k in B){let H=B[k];for(let I in H){let O=H[I];for(let L in O)h(O[L].object),delete O[L];delete H[I]}}delete n[R]}}function S(R){if(n[R.id]===void 0)return;let B=n[R.id];for(let k in B){let H=B[k];for(let I in H){let O=H[I];for(let L in O)h(O[L].object),delete O[L];delete H[I]}}delete n[R.id]}function x(R){for(let B in n){let k=n[B];for(let H in k){let I=k[H];if(I[R.id]===void 0)continue;let O=I[R.id];for(let L in O)h(O[L].object),delete O[L];delete I[R.id]}}}function M(R){for(let B in n){let k=n[B],H=R.isInstancedMesh===!0?R.id:0,I=k[H];if(I!==void 0){for(let O in I){let L=I[O];for(let V in L)h(L[V].object),delete L[V];delete I[O]}delete k[H],Object.keys(k).length===0&&delete n[B]}}}function z(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function d1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function f1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==kn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==an&&x!==gn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ge("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:w,maxSamples:A,samples:S}}function u1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Rn,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,T=y*4,w=p.clippingState||null;l.value=w,w=h(g,d,T,u);for(let A=0;A!==T;++A)w[A]=t[A];p.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,u,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=u+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,w=u;T!==v;++T,w+=4)a.copy(f[T]).applyMatrix4(y,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var rf=256,p1=3,m1=20,Tf=256,Ef=16,g1=3,x1=new F,v1=new Ze,zs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ll(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=x1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(v1));let m=new Is(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rf,rl(e))}_fromTexture(e,t){e.mapping===li||e.mapping===Si?this._setSize(e.image.length===0?rf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=cl(e,!1,!1),n=Math.log2(e)-p1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=b1(),this._integrationMaterial=_1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ef);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-g1)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Tf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=y1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function b1(){return Os("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _1(){return Os("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ef}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function y1(){return Os("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${m1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function M1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Ur||u===Fr)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new Zr(g.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,g=u===Ur||u===Fr,v=u===li||u===Si;if(g||v){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new zs(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return g&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new zs(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,u){return u===Ur?d.mapping=li:u===Fr&&(d.mapping=Si),d}function l(d){let u=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&u++;return u===g}function c(d){let u=d.target;u.removeEventListener("dispose",c);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function w1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&bn("WebGLRenderer: "+n+" extension not supported."),s}}}function S1(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function f(g){let v=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,T=m.count>=65535?cr:lr,w=new T(Math.ceil(y/3)*6,1),A=w.array;if(v!==null){let x=v.array;p=v.version;for(let M=0,z=0;M<y;M+=3){let C=x[M+0],R=x[M+1],B=x[M+2];A[z++]=C,A[z++]=R,A[z++]=R,A[z++]=B,A[z++]=B,A[z++]=C}}else{p=m.version;for(let x=0,M=0;x<y;x+=3){let z=x+0,C=x+1,R=x+2;A[M++]=z,A[M++]=C,A[M++]=C,A[M++]=R,A[M++]=R,A[M++]=z}}w.version=p;let S=r.get(g);S&&e.remove(S),r.set(g,w)}function d(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&f(g)}else f(g);return r.get(g)}function u(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function T1(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*a,u),t.update(d,n,u))}function h(f,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let v=0;for(let m=0;m<u;m++)v+=d[m];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function E1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:He("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function A1(i,e,t){let n=new WeakMap,s=new Mt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let z=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",z)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],T=0;u===!0&&(T=1),g===!0&&(T=2),v===!0&&(T=3);let w=o.attributes.position.count*T,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let S=new Float32Array(w*A*4*f),x=new ar(S,w,A,f);x.type=gn,x.needsUpdate=!0;let M=T*4;for(let C=0;C<f;C++){let R=m[C],B=p[C],k=y[C],H=w*A*4*C;for(let I=0;I<R.count;I++){let O=I*M;u===!0&&(s.fromBufferAttribute(R,I),S[H+O+0]=s.x,S[H+O+1]=s.y,S[H+O+2]=s.z,S[H+O+3]=0),g===!0&&(s.fromBufferAttribute(B,I),S[H+O+4]=s.x,S[H+O+5]=s.y,S[H+O+6]=s.z,S[H+O+7]=0),v===!0&&(s.fromBufferAttribute(k,I),S[H+O+8]=s.x,S[H+O+9]=s.y,S[H+O+10]=s.z,S[H+O+11]=k.itemSize===4?s.w:1)}}d={count:f,texture:x,size:new pe(w,A)},n.set(o,d),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function R1(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var C1={[bc]:"LINEAR_TONE_MAPPING",[_c]:"REINHARD_TONE_MAPPING",[yc]:"CINEON_TONE_MAPPING",[Nr]:"ACES_FILMIC_TONE_MAPPING",[wc]:"AGX_TONE_MAPPING",[Sc]:"NEUTRAL_TONE_MAPPING",[Mc]:"CUSTOM_TONE_MAPPING"};function L1(i,e,t,n,s,r){let a=new un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Qt;h.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new yt([0,2,0,0,2,0],2));let f=new ro({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new It(h,f),u=new Pr(-1,1,1,-1,0,1),g=null,v=null,m=!1,p,y=null,T=[],w=!1,A=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let M=0;M<T.length;M++){let z=T[M];z.setSize&&z.setSize(S,x)}},this.setEffects=function(S){T=S,w=T.length>0&&T[0].isRenderPass===!0;let x=a.width,M=a.height;T.length>0&&o===null&&(o=new un(x,M,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new un(x,M,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));let z=s===!0&&T.some(C=>C.needsDepthTexture===!0);z!==(a.depthTexture!==null)&&(z===!0&&c===null&&(c=new oi(x,M),r===!0&&(c.format=Zn,c.type=Xi)),a.dispose(),a.depthTexture=z?c:null,a.resolveDepthBuffer=z,a.storeMultisampledDepthBuffer=z);for(let C=0;C<T.length;C++){let R=T[C];R.setSize&&R.setSize(x,M),z&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===qn&&T.length===0)return!1;if(y=x,x!==null){let M=x.width,z=x.height;(a.width!==M||a.height!==z)&&this.setSize(M,z)}return w===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=qn,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=p,m=!0;let x=performance.now(),M=(x-A)/1e3;A=x;let z=a,C=o;for(let R=0;R<T.length;R++){let B=T[R];B.enabled!==!1&&(B.render(S,C,z,M),B.needsSwap!==!1&&(z=C,C=C===o?l:o))}if(g!==S.outputColorSpace||v!==S.toneMapping){g=S.outputColorSpace,v=S.toneMapping,f.defines={},lt.getTransfer(g)===ut&&(f.defines.SRGB_TRANSFER="");let R=C1[v];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=z.texture,S.setRenderTarget(y),S.render(d,u),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Af=new en,Rf=new oi(1,1),Cf=new pr(1),Lf=new ar,If=new Ka,Pf=new ur,af=[],of=[],lf=new Float32Array(16),cf=new Float32Array(9),hf=new Float32Array(4);function Bs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=af[s];if(r===void 0&&(r=new Float32Array(s),af[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ot(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function dl(i,e){let t=of[e];t===void 0&&(t=new Int32Array(e),of[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function I1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function P1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),Ot(t,e)}}function k1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),Ot(t,e)}}function D1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),Ot(t,e)}}function N1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(zt(t,n))return;hf.set(n),i.uniformMatrix2fv(this.addr,!1,hf),Ot(t,n)}}function U1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(zt(t,n))return;cf.set(n),i.uniformMatrix3fv(this.addr,!1,cf),Ot(t,n)}}function F1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(zt(t,n))return;lf.set(n),i.uniformMatrix4fv(this.addr,!1,lf),Ot(t,n)}}function z1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function O1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),Ot(t,e)}}function B1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),Ot(t,e)}}function H1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),Ot(t,e)}}function V1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function G1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),Ot(t,e)}}function $1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),Ot(t,e)}}function W1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),Ot(t,e)}}function fl(i){return i.version===0&&(i.compareFunction=Nc,i.needsUpdate=!0),i}function q1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=fl(Rf):r=Af,t.setTexture2D(e||r,s)}function Z1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||If,s)}function X1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=fl(Cf):r=Pf,t.setTextureCube(e||r,s)}function Q1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Lf,s)}function Y1(i){switch(i){case 5126:return I1;case 35664:return P1;case 35665:return k1;case 35666:return D1;case 35674:return N1;case 35675:return U1;case 35676:return F1;case 5124:case 35670:return z1;case 35667:case 35671:return O1;case 35668:case 35672:return B1;case 35669:case 35673:return H1;case 5125:return V1;case 36294:return G1;case 36295:return $1;case 36296:return W1;case 35678:case 36198:case 36298:case 36306:case 35682:return q1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return Q1}}function J1(i,e){i.uniform1fv(this.addr,e)}function K1(i,e){let t=Bs(e,this.size,2);i.uniform2fv(this.addr,t)}function j1(i,e){let t=Bs(e,this.size,3);i.uniform3fv(this.addr,t)}function eg(i,e){let t=Bs(e,this.size,4);i.uniform4fv(this.addr,t)}function tg(i,e){let t=Bs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ng(i,e){let t=Bs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ig(i,e){let t=Bs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function sg(i,e){i.uniform1iv(this.addr,e)}function rg(i,e){i.uniform2iv(this.addr,e)}function ag(i,e){i.uniform3iv(this.addr,e)}function og(i,e){i.uniform4iv(this.addr,e)}function lg(i,e){i.uniform1uiv(this.addr,e)}function cg(i,e){i.uniform2uiv(this.addr,e)}function hg(i,e){i.uniform3uiv(this.addr,e)}function dg(i,e){i.uniform4uiv(this.addr,e)}function fg(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=fl(Rf):a=Af;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ug(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||If,r[a])}function pg(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=fl(Cf):a=Pf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function mg(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Lf,r[a])}function gg(i){switch(i){case 5126:return J1;case 35664:return K1;case 35665:return j1;case 35666:return eg;case 35674:return tg;case 35675:return ng;case 35676:return ig;case 5124:case 35670:return sg;case 35667:case 35671:return rg;case 35668:case 35672:return ag;case 35669:case 35673:return og;case 5125:return lg;case 36294:return cg;case 36295:return hg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}var Zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Y1(t.type)}},Xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gg(t.type)}},Qc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},$c=/(\w+)(\])?(\[|\.)?/g;function df(i,e){i.seq.push(e),i.map[e.id]=e}function xg(i,e,t){let n=i.name,s=n.length;for($c.lastIndex=0;;){let r=$c.exec(n),a=$c.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){df(t,c===void 0?new Zc(o,i,e):new Xc(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Qc(o),df(t,f)),t=f}}}var Fs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);xg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function ff(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var vg=37297,bg=0;function _g(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var uf=new Xe;function yg(i){lt._getMatrix(uf,lt.workingColorSpace,i);let e=`mat3( ${uf.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case sr:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function pf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+_g(i.getShaderSource(e),o)}else return r}function Mg(i,e){let t=yg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wg={[bc]:"Linear",[_c]:"Reinhard",[yc]:"Cineon",[Nr]:"ACESFilmic",[wc]:"AgX",[Sc]:"Neutral",[Mc]:"Custom"};function Sg(i,e){let t=wg[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ol=new F;function Tg(){lt.getLuminanceCoefficients(ol);let i=ol.x.toFixed(4),e=ol.y.toFixed(4),t=ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Eg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function Ag(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function qr(i){return i!==""}function mf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Cg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(i){return i.replace(Cg,Lg)}function Lg(i,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yc(t)}var Ig=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xf(i){return i.replace(Ig,Pg)}function Pg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var kg={[$i]:"SHADOWMAP_TYPE_PCF",[Ps]:"SHADOWMAP_TYPE_VSM"};function Dg(i){return kg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ng={[Si]:"ENVMAP_MODE_REFRACTION"};function Ug(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ng[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Fg={[_o]:"ENVMAP_BLENDING_MULTIPLY",[Id]:"ENVMAP_BLENDING_MIX",[Pd]:"ENVMAP_BLENDING_ADD"};function zg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Fg[i.combine]||"ENVMAP_BLENDING_NONE"}function Og(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Dg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ug(t),f=zg(t),d=Eg(t),u=Ag(r),g=s.createProgram(),v,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(qr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(qr).join(`
`),m.length>0&&(m+=`
`)):(v=[vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),m=[vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?tt.tonemapping_pars_fragment:"",t.toneMapping!==qn?Sg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Mg("linearToOutputTexel",t.outputColorSpace),Tg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qr).join(`
`)),a=Yc(a),a=mf(a,t),a=gf(a,t),o=Yc(o),o=mf(o,t),o=gf(o,t),a=xf(a),o=xf(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=p+v+a,T=p+m+o,w=ff(s,s.VERTEX_SHADER,y),A=ff(s,s.FRAGMENT_SHADER,T);s.attachShader(g,w),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(C){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(w)||"",k=s.getShaderInfoLog(A)||"",H=R.trim(),I=B.trim(),O=k.trim(),L=!0,V=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,A);else{let U=pf(s,w,"vertex"),Q=pf(s,A,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+U+`
`+Q)}else H!==""?Ge("WebGLProgram: Program Info Log:",H):(I===""||O==="")&&(V=!1);V&&(C.diagnostics={runnable:L,programLog:H,vertexShader:{log:I,prefix:v},fragmentShader:{log:O,prefix:m}})}s.deleteShader(w),s.deleteShader(A),x=new Fs(s,g),M=Rg(s,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(g,vg)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=A,this}var Bg=0,Jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Kc(e),t.set(e,n)),n}},Kc=class{constructor(e){this.id=Bg++,this.code=e,this.usedTimes=0}};function Hg(i){return i===Ti||i===Vr||i===Gr}function Vg(i,e,t,n,s,r){let a=new ys,o=new Jc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,M,z,C,R,B){let k=C.fog,H=R.geometry,I=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,L=e.get(x.envMap||I,O),V=d[x.type],U=n.precision;x.precision!==null&&(U=n.getMaxPrecision(x.precision),U!==x.precision&&Ge("WebGLProgram.getParameters:",x.precision,"not supported, using",U,"instead."));let Q=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,te=Q!==void 0?Q.length:0,me=0;H.morphAttributes.position!==void 0&&(me=1),H.morphAttributes.normal!==void 0&&(me=2),H.morphAttributes.color!==void 0&&(me=3);let Oe,X,de,Ae;if(V){let Te=Qn[V];Oe=Te.vertexShader,X=Te.fragmentShader}else{Oe=x.vertexShader,X=x.fragmentShader;let Te=o.getVertexShaderStage(x),et=o.getFragmentShaderStage(x);o.update(x,Te,et),de=Te.id,Ae=et.id}let De=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),se=R.isInstancedMesh===!0,We=R.isBatchedMesh===!0,Le=!!x.map,Ye=!!x.matcap,ce=!!L,W=ce&&L.isPMREMTexture===!0,ne=!!x.aoMap,ie=!!x.lightMap,Ce=!!x.bumpMap&&x.wireframe===!1,ve=!!x.normalMap,Qe=!!x.displacementMap,Fe=!!x.emissiveMap,it=!!x.metalnessMap,at=!!x.roughnessMap,dt=x.anisotropy>0,N=x.clearcoat>0,Pt=x.diffuseRoughness>0,st=x.dispersion>0,gt=x.retroreflectivity>0,ge=x.iridescence>0,Ct=x.sheen>0,Be=x.transmission>0,qe=dt&&!!x.anisotropyMap,E=N&&!!x.clearcoatMap,b=N&&!!x.clearcoatNormalMap,G=N&&!!x.clearcoatRoughnessMap,ae=Pt&&!!x.diffuseRoughnessMap,ee=ge&&!!x.iridescenceMap,xe=ge&&!!x.iridescenceThicknessMap,_e=Ct&&!!x.sheenColorMap,J=Ct&&!!x.sheenRoughnessMap,K=!!x.specularMap,be=!!x.specularColorMap,Ie=!!x.specularIntensityMap,P=Be&&!!x.transmissionMap,Y=Be&&!!x.thicknessMap,oe=!!x.gradientMap,fe=!!x.alphaMap,we=x.alphaTest>0,Se=!!x.alphaHash,Ve=!!x.extensions,le=qn;x.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(le=i.toneMapping);let Ke=W?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Ue={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:Oe,fragmentShader:X,defines:x.defines,customVertexShaderID:de,customFragmentShaderID:Ae,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:U,batching:We,batchingColor:We&&R._colorsTexture!==null,instancing:se,instancingColor:se&&R.instanceColor!==null,instancingMorph:se&&R.morphTexture!==null,outputColorSpace:De===null?i.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Le,matcap:Ye,envMap:ce,envMapMode:ce&&L.mapping,envMapPMREM:W,envMapMaxLod:W?Ke.length-1:null,envMapSize:W?Ke[0].width:null,aoMap:ne,lightMap:ie,bumpMap:Ce,normalMap:ve,displacementMap:Qe,emissiveMap:Fe,normalMapObjectSpace:ve&&x.normalMapType===Nd,normalMapTangentSpace:ve&&x.normalMapType===$r,packedNormalMap:ve&&x.normalMapType===$r&&Hg(x.normalMap.format),metalnessMap:it,roughnessMap:at,anisotropy:dt,anisotropyMap:qe,clearcoat:N,clearcoatMap:E,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:Pt,diffuseRoughnessMap:ae,dispersion:st,retroreflection:gt,iridescence:ge,iridescenceMap:ee,iridescenceThicknessMap:xe,sheen:Ct,sheenColorMap:_e,sheenRoughnessMap:J,specularMap:K,specularColorMap:be,specularIntensityMap:Ie,transmission:Be,transmissionMap:P,thicknessMap:Y,gradientMap:oe,opaque:x.transparent===!1&&x.blending===ks&&x.alphaToCoverage===!1,alphaMap:fe,alphaTest:we,alphaHash:Se,combine:x.combine,mapUv:Le&&u(x.map.channel),aoMapUv:ne&&u(x.aoMap.channel),lightMapUv:ie&&u(x.lightMap.channel),bumpMapUv:Ce&&u(x.bumpMap.channel),normalMapUv:ve&&u(x.normalMap.channel),displacementMapUv:Qe&&u(x.displacementMap.channel),emissiveMapUv:Fe&&u(x.emissiveMap.channel),metalnessMapUv:it&&u(x.metalnessMap.channel),roughnessMapUv:at&&u(x.roughnessMap.channel),anisotropyMapUv:qe&&u(x.anisotropyMap.channel),clearcoatMapUv:E&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&u(x.sheenRoughnessMap.channel),specularMapUv:K&&u(x.specularMap.channel),specularColorMapUv:be&&u(x.specularColorMap.channel),specularIntensityMapUv:Ie&&u(x.specularIntensityMap.channel),transmissionMapUv:P&&u(x.transmissionMap.channel),thicknessMapUv:Y&&u(x.thicknessMap.channel),alphaMapUv:fe&&u(x.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ve||dt),vertexNormals:!!H.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!H.attributes.uv&&(Le||fe),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||H.attributes.normal===void 0&&ve===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:re,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:me,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Le&&x.map.isVideoTexture===!0&&lt.getTransfer(x.map.colorSpace)===ut,decodeVideoTextureEmissive:Fe&&x.emissiveMap.isVideoTexture===!0&&lt.getTransfer(x.emissiveMap.colorSpace)===ut,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_n,flipSided:x.side===Gt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ve&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&x.extensions.multiDraw===!0||We)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let z in x.defines)M.push(z),M.push(x.defines[z]);return x.isRawShaderMaterial===!1&&(m(M,x),p(M,x)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function p(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let M=d[x.type],z;if(M){let C=Qn[M];z=Kd.clone(C.uniforms)}else z=x.uniforms;return z}function T(x,M){let z=h.get(M);return z!==void 0?++z.usedTimes:(z=new Og(i,M,x,s),c.push(z),h.set(M,z)),z}function w(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:y,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:S}}function Gg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function $g(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function bf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _f(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,g,v,m,p){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:u,material:g,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:p},i[e]=y):(y.id=d.id,y.object=d,y.geometry=u,y.material=g,y.materialVariant=a(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=m,y.group=p),e++,y}function l(d,u,g,v,m,p,y){y.reversedDepth===!0&&(m=-m);let T=o(d,u,g,v,m,p);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(d,u,g,v,m,p){let y=o(d,u,g,v,m,p);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,u){t.length>1&&t.sort(d||$g),n.length>1&&n.sort(u||bf),s.length>1&&s.sort(u||bf)}function f(){for(let d=e,u=i.length;d<u;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Wg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new _f,i.set(n,[a])):s>=r.length?(a=new _f,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function qg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Ze};break;case"SpotLight":t={position:new F,direction:new F,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Zg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Xg=0;function Qg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Yg(i){let e=new qg,t=Zg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new pt,a=new pt;function o(c){let h=0,f=0,d=0,u=0,g=0,v=0,m=0,p=0,y=0,T=0,w=0,A=0,S=0,x=0,M=0,z=0;c.sort(Qg);for(let R=0,B=c.length;R<B;R++){let k=c[R],H=k.color,I=k.intensity,O=k.distance,L=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Ti?L=k.shadow.map.texture:L=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=H.r*I,f+=H.g*I,d+=H.b*I;else if(k.isSunLight){let V=e.get(k);if(V.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let U=k.shadow,Q=t.get(k);Q.shadowIntensity=U.intensity,Q.shadowBias=U.bias,Q.shadowNormalBias=U.normalBias,Q.shadowRadius=U.radius,Q.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=L;let te=U.getViewportCount();for(let me=0;me<te;me++)n.sunShadowMatrix[v+me]=U.getMatrix(me),n.sunShadowCascade[v+me]=U._cascadeData[me];v+=te,g++}n.sun[u]=V,u++}else if(k.isDirectionalLight){let V=e.get(k);if(V.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let U=k.shadow,Q=t.get(k);Q.shadowIntensity=U.intensity,Q.shadowBias=U.bias,Q.shadowNormalBias=U.normalBias,Q.shadowRadius=U.radius,Q.shadowMapSize=U.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=L,n.directionalShadowMatrix[m]=k.shadow.matrix,A++}n.directional[m]=V,m++}else if(k.isSpotLight){let V=e.get(k);V.position.setFromMatrixPosition(k.matrixWorld),V.color.copy(H).multiplyScalar(I),V.distance=O,V.coneCos=Math.cos(k.angle),V.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),V.decay=k.decay,n.spot[y]=V;let U=k.shadow;if(k.map&&(n.spotLightMap[M]=k.map,M++,U.updateMatrices(k),k.castShadow&&z++),n.spotLightMatrix[y]=U.matrix,k.castShadow){let Q=t.get(k);Q.shadowIntensity=U.intensity,Q.shadowBias=U.bias,Q.shadowNormalBias=U.normalBias,Q.shadowRadius=U.radius,Q.shadowMapSize=U.mapSize,n.spotShadow[y]=Q,n.spotShadowMap[y]=L,x++}y++}else if(k.isRectAreaLight){let V=e.get(k);V.color.copy(H).multiplyScalar(I),V.halfWidth.set(k.width*.5,0,0),V.halfHeight.set(0,k.height*.5,0),n.rectArea[T]=V,T++}else if(k.isPointLight){let V=e.get(k);if(V.color.copy(k.color).multiplyScalar(k.intensity),V.distance=k.distance,V.decay=k.decay,k.castShadow){let U=k.shadow,Q=t.get(k);Q.shadowIntensity=U.intensity,Q.shadowBias=U.bias,Q.shadowNormalBias=U.normalBias,Q.shadowRadius=U.radius,Q.shadowMapSize=U.mapSize,Q.shadowCameraNear=U.camera.near,Q.shadowCameraFar=U.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=L,n.pointShadowMatrix[p]=k.shadow.matrix,S++}n.point[p]=V,p++}else if(k.isHemisphereLight){let V=e.get(k);V.skyColor.copy(k.color).multiplyScalar(I),V.groundColor.copy(k.groundColor).multiplyScalar(I),n.hemi[w]=V,w++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let C=n.hash;(C.sunLength!==u||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==y||C.rectAreaLength!==T||C.hemiLength!==w||C.numSunShadows!==g||C.numDirectionalShadows!==A||C.numPointShadows!==S||C.numSpotShadows!==x||C.numSpotMaps!==M)&&(n.sun.length=u,n.directional.length=m,n.spot.length=y,n.rectArea.length=T,n.point.length=p,n.hemi.length=w,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-z,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=z,C.sunLength=u,C.directionalLength=m,C.pointLength=p,C.spotLength=y,C.rectAreaLength=T,C.hemiLength=w,C.numSunShadows=g,C.numDirectionalShadows=A,C.numPointShadows=S,C.numSpotShadows=x,C.numSpotMaps=M,n.version=Xg++)}function l(c,h){let f=0,d=0,u=0,g=0,v=0,m=0,p=h.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let w=c[y];if(w.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(p),f++}else if(w.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),d++}else if(w.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(w.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(w.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(w.isPointLight){let A=n.point[u];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),u++}else if(w.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function yf(i){let e=new Yg(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Jg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new yf(i),e.set(s,[o])):r>=a.length?(o=new yf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Kg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,e2=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],t2=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Mf=new pt,Wr=new F,Wc=new F;function n2(i,e,t){let n=new vi,s=new pe,r=new pe,a=new Mt,o=new ao,l=new oo,c={},h=t.maxTextureSize,f={[wi]:Gt,[Gt]:wi,[_n]:_n},d=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:Kg,fragmentShader:jg}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new Qt;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new It(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$i;let p=this.type;this.render=function(S,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===fd&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$i);let z=i.getRenderTarget(),C=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Wi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let k=p!==this.type;k&&x.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(I=>I.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,I=S.length;H<I;H++){let O=S[H],L=O.shadow;if(L===void 0){Ge("WebGLShadowMap:",O,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let V=L.getFrameExtents();s.multiply(V),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,L.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=U,L.map===null||k===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Ps){if(O.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new un(s.x,s.y,{format:Ti,type:Pn,minFilter:jt,magFilter:jt,generateMipmaps:!1}),L.map.texture.name=O.name+".shadowMap",L.map.depthTexture=new oi(s.x,s.y,gn),L.map.depthTexture.name=O.name+".shadowMapDepth",L.map.depthTexture.format=On,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Rt,L.map.depthTexture.magFilter=Rt}else O.isPointLight?(L.map=new Zr(s.x),L.map.depthTexture=new pr(s.x,In)):(L.map=new un(s.x,s.y),L.map.depthTexture=new oi(s.x,s.y,In)),L.map.depthTexture.name=O.name+".shadowMap",L.map.depthTexture.format=On,this.type===$i?(L.map.depthTexture.compareFunction=U?Dc:kc,L.map.depthTexture.minFilter=jt,L.map.depthTexture.magFilter=jt):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Rt,L.map.depthTexture.magFilter=Rt);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let Q=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();O.isPointLight!==!0&&L.updateMatrices(O,M);let te=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:M.layers;for(let me=0;me<Q;me++){let Oe=L.getCamera(me);if(O.isPointLight){let X=L.camera,de=L.matrix,Ae=O.distance||X.far;Ae!==X.far&&(X.far=Ae,X.updateProjectionMatrix()),Wr.setFromMatrixPosition(O.matrixWorld),X.position.copy(Wr),Wc.copy(X.position),Wc.add(e2[me]),X.up.copy(t2[me]),X.lookAt(Wc),X.updateMatrixWorld(),de.makeTranslation(-Wr.x,-Wr.y,-Wr.z),Mf.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Mf,X.coordinateSystem,X.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,me),i.clear();else{me===0&&(i.setRenderTarget(L.map),i.clear());let X=L.getViewport(me);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),B.viewport(a)}n=L.getFrustum(me),w(x,M,Oe,O,te,this.type)}L.isPointLightShadow!==!0&&this.type===Ps&&y(L,M),L.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(z,C,R)};function y(S,x){let M=e.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null?S.mapPass=new un(s.x,s.y,{format:Ti,type:Pn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,M,d,v,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,M,u,v,null)}function T(S,x,M,z){let C=null,R=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)C=R;else if(C=M.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=C.uuid,k=x.uuid,H=c[B];H===void 0&&(H={},c[B]=H);let I=H[k];I===void 0&&(I=C.clone(),H[k]=I,x.addEventListener("dispose",A)),C=I}if(C.visible=x.visible,C.wireframe=x.wireframe,z===Ps?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:f[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let B=i.properties.get(C);B.light=M}return C}function w(S,x,M,z,C,R){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===Ps)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let H=e.update(S),I=S.material;if(Array.isArray(I)){let O=H.groups;for(let L=0,V=O.length;L<V;L++){let U=O[L],Q=I[U.materialIndex];if(Q&&Q.visible){let te=T(S,Q,z,R);S.onBeforeShadow(i,S,x,M,H,te,U),i.renderBufferDirect(M,null,H,te,S,U),S.onAfterShadow(i,S,x,M,H,te,U)}}}else if(I.visible){let O=T(S,I,z,R);S.onBeforeShadow(i,S,x,M,H,O,null),i.renderBufferDirect(M,null,H,O,S,null),S.onAfterShadow(i,S,x,M,H,O,null)}}let k=S.children;for(let H=0,I=k.length;H<I;H++)w(k[H],x,M,z,C,R)}function A(S){S.target.removeEventListener("dispose",A);for(let M in c){let z=c[M],C=S.target.uuid;C in z&&(z[C].dispose(),delete z[C])}}}function i2(i,e){function t(){let P=!1,Y=new Mt,oe=null,fe=new Mt(0,0,0,0);return{setMask:function(we){oe!==we&&!P&&(i.colorMask(we,we,we,we),oe=we)},setLocked:function(we){P=we},setClear:function(we,Se,Ve,le,Ke){Ke===!0&&(we*=le,Se*=le,Ve*=le),Y.set(we,Se,Ve,le),fe.equals(Y)===!1&&(i.clearColor(we,Se,Ve,le),fe.copy(Y))},reset:function(){P=!1,oe=null,fe.set(-1,0,0,0)}}}function n(){let P=!1,Y=!1,oe=null,fe=null,we=null;return{setReversed:function(Se){if(Y!==Se){let Ve=e.get("EXT_clip_control");Se?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),Y=Se;let le=we;we=null,this.setClear(le)}},getReversed:function(){return Y},setTest:function(Se){Se?re(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(Se){oe!==Se&&!P&&(i.depthMask(Se),oe=Se)},setFunc:function(Se){if(Y&&(Se=qd[Se]),fe!==Se){switch(Se){case Ba:i.depthFunc(i.NEVER);break;case Ha:i.depthFunc(i.ALWAYS);break;case Va:i.depthFunc(i.LESS);break;case xs:i.depthFunc(i.LEQUAL);break;case Ga:i.depthFunc(i.EQUAL);break;case $a:i.depthFunc(i.GEQUAL);break;case Wa:i.depthFunc(i.GREATER);break;case qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=Se}},setLocked:function(Se){P=Se},setClear:function(Se){we!==Se&&(we=Se,Y&&(Se=1-Se),i.clearDepth(Se))},reset:function(){P=!1,oe=null,fe=null,we=null,Y=!1}}}function s(){let P=!1,Y=null,oe=null,fe=null,we=null,Se=null,Ve=null,le=null,Ke=null;return{setTest:function(Ue){P||(Ue?re(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function(Ue){Y!==Ue&&!P&&(i.stencilMask(Ue),Y=Ue)},setFunc:function(Ue,Te,et){(oe!==Ue||fe!==Te||we!==et)&&(i.stencilFunc(Ue,Te,et),oe=Ue,fe=Te,we=et)},setOp:function(Ue,Te,et){(Se!==Ue||Ve!==Te||le!==et)&&(i.stencilOp(Ue,Te,et),Se=Ue,Ve=Te,le=et)},setLocked:function(Ue){P=Ue},setClear:function(Ue){Ke!==Ue&&(i.clearStencil(Ue),Ke=Ue)},reset:function(){P=!1,Y=null,oe=null,fe=null,we=null,Se=null,Ve=null,le=null,Ke=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,g=[],v=null,m=!1,p=null,y=null,T=null,w=null,A=null,S=null,x=null,M=new Ze(0,0,0),z=0,C=!1,R=null,B=null,k=null,H=null,I=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,V=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(U)[1]),L=V>=1):U.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),L=V>=2);let Q=null,te={},me=i.getParameter(i.SCISSOR_BOX),Oe=i.getParameter(i.VIEWPORT),X=new Mt().fromArray(me),de=new Mt().fromArray(Oe);function Ae(P,Y,oe,fe){let we=new Uint8Array(4),Se=i.createTexture();i.bindTexture(P,Se),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<oe;Ve++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(Y+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Se}let De={};De[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),De[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),De[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(i.DEPTH_TEST),a.setFunc(xs),ve(!1),Qe(pc),re(i.CULL_FACE),ie(Wi);function re(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function se(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function We(P,Y){return P===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Y&&d[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),d[i.DRAW_FRAMEBUFFER]=Y,d[i.READ_FRAMEBUFFER]=Y,!0):d[P]===Y?!1:(i.bindFramebuffer(P,Y),d[P]=Y,!0)}function Le(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),d[P]||null}function Ye(P,Y){let oe=g,fe=!1;if(P){oe=u.get(Y),oe===void 0&&(oe=[],u.set(Y,oe));let we=P.textures;if(oe.length!==we.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,Ve=we.length;Se<Ve;Se++)oe[Se]=i.COLOR_ATTACHMENT0+Se;oe.length=we.length,fe=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,fe=!0);fe&&i.drawBuffers(oe)}function ce(P){return v!==P?(i.useProgram(P),v=P,!0):!1}let W={[qi]:i.FUNC_ADD,[pd]:i.FUNC_SUBTRACT,[md]:i.FUNC_REVERSE_SUBTRACT};W[gd]=i.MIN,W[xd]=i.MAX;let ne={[vd]:i.ZERO,[bd]:i.ONE,[_d]:i.SRC_COLOR,[xc]:i.SRC_ALPHA,[Ed]:i.SRC_ALPHA_SATURATE,[Sd]:i.DST_COLOR,[Md]:i.DST_ALPHA,[yd]:i.ONE_MINUS_SRC_COLOR,[vc]:i.ONE_MINUS_SRC_ALPHA,[Td]:i.ONE_MINUS_DST_COLOR,[wd]:i.ONE_MINUS_DST_ALPHA,[Ad]:i.CONSTANT_COLOR,[Rd]:i.ONE_MINUS_CONSTANT_COLOR,[Cd]:i.CONSTANT_ALPHA,[Ld]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(P,Y,oe,fe,we,Se,Ve,le,Ke,Ue){if(P===Wi){m===!0&&(se(i.BLEND),m=!1);return}if(m===!1&&(re(i.BLEND),m=!0),P!==ud){if(P!==p||Ue!==C){if((y!==qi||A!==qi)&&(i.blendEquation(i.FUNC_ADD),y=qi,A=qi),Ue)switch(P){case ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ds:i.blendFunc(i.ONE,i.ONE);break;case mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:He("WebGLState: Invalid blending: ",P);break}else switch(P){case ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mc:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gc:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",P);break}T=null,w=null,S=null,x=null,M.set(0,0,0),z=0,p=P,C=Ue}return}we=we||Y,Se=Se||oe,Ve=Ve||fe,(Y!==y||we!==A)&&(i.blendEquationSeparate(W[Y],W[we]),y=Y,A=we),(oe!==T||fe!==w||Se!==S||Ve!==x)&&(i.blendFuncSeparate(ne[oe],ne[fe],ne[Se],ne[Ve]),T=oe,w=fe,S=Se,x=Ve),(le.equals(M)===!1||Ke!==z)&&(i.blendColor(le.r,le.g,le.b,Ke),M.copy(le),z=Ke),p=P,C=!1}function Ce(P,Y){P.side===_n?se(i.CULL_FACE):re(i.CULL_FACE);let oe=P.side===Gt;Y&&(oe=!oe),ve(oe),P.blending===ks&&P.transparent===!1?ie(Wi):ie(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let fe=P.stencilWrite;o.setTest(fe),fe&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),it(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(P){R!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),R=P)}function Qe(P){P!==hd?(re(i.CULL_FACE),P!==B&&(P===pc?i.cullFace(i.BACK):P===dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),B=P}function Fe(P){P!==k&&(L&&i.lineWidth(P),k=P)}function it(P,Y,oe){P?(re(i.POLYGON_OFFSET_FILL),(H!==Y||I!==oe)&&(H=Y,I=oe,a.getReversed()&&(Y=-Y,oe=-oe),i.polygonOffset(Y,oe))):se(i.POLYGON_OFFSET_FILL)}function at(P){P?re(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function dt(P){P===void 0&&(P=i.TEXTURE0+O-1),Q!==P&&(i.activeTexture(P),Q=P)}function N(P,Y,oe){oe===void 0&&(Q===null?oe=i.TEXTURE0+O-1:oe=Q);let fe=te[oe];fe===void 0&&(fe={type:void 0,texture:void 0},te[oe]=fe),(fe.type!==P||fe.texture!==Y)&&(Q!==oe&&(i.activeTexture(oe),Q=oe),i.bindTexture(P,Y||De[P]),fe.type=P,fe.texture=Y)}function Pt(){let P=te[Q];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function st(){try{i.compressedTexImage2D(...arguments)}catch(P){He("WebGLState:",P)}}function gt(){try{i.compressedTexImage3D(...arguments)}catch(P){He("WebGLState:",P)}}function ge(){try{i.texSubImage2D(...arguments)}catch(P){He("WebGLState:",P)}}function Ct(){try{i.texSubImage3D(...arguments)}catch(P){He("WebGLState:",P)}}function Be(){try{i.compressedTexSubImage2D(...arguments)}catch(P){He("WebGLState:",P)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(P){He("WebGLState:",P)}}function E(){try{i.texStorage2D(...arguments)}catch(P){He("WebGLState:",P)}}function b(){try{i.texStorage3D(...arguments)}catch(P){He("WebGLState:",P)}}function G(){try{i.texImage2D(...arguments)}catch(P){He("WebGLState:",P)}}function ae(){try{i.texImage3D(...arguments)}catch(P){He("WebGLState:",P)}}function ee(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function xe(P,Y){f[P]!==Y&&(i.pixelStorei(P,Y),f[P]=Y)}function _e(P){X.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),X.copy(P))}function J(P){de.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),de.copy(P))}function K(P,Y){let oe=c.get(Y);oe===void 0&&(oe=new WeakMap,c.set(Y,oe));let fe=oe.get(P);fe===void 0&&(fe=i.getUniformBlockIndex(Y,P.name),i.uniformBlockBinding(Y,fe,fe),oe.set(P,fe))}function be(P,Y,oe){let we=c.get(Y).get(P);l[we]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,oe),l[we]=oe)}function Ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,te={},d={},l={},u=new WeakMap,g=[],v=null,m=!1,p=null,y=null,T=null,w=null,A=null,S=null,x=null,M=new Ze(0,0,0),z=0,C=!1,R=null,B=null,k=null,H=null,I=null,X.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:se,bindFramebuffer:We,getBoundFramebuffer:Le,drawBuffers:Ye,useProgram:ce,setBlending:ie,setMaterial:Ce,setFlipSided:ve,setCullFace:Qe,setLineWidth:Fe,setPolygonOffset:it,setScissorTest:at,activeTexture:dt,bindTexture:N,unbindTexture:Pt,compressedTexImage2D:st,compressedTexImage3D:gt,texImage2D:G,texImage3D:ae,pixelStorei:xe,getParameter:ee,updateUBOMapping:K,uniformBlockBinding:be,texStorage2D:E,texStorage3D:b,texSubImage2D:ge,texSubImage3D:Ct,compressedTexSubImage2D:Be,compressedTexSubImage3D:qe,scissor:_e,viewport:J,reset:Ie}}function s2(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,f=new Set,d,u=new WeakMap,g=new Set,v=new FinalizationRegistry(E=>g.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,b){return m?new OffscreenCanvas(E,b):rr("canvas")}function y(E,b,G){let ae=1,ee=qe(E);if((ee.width>G||ee.height>G)&&(ae=G/Math.max(ee.width,ee.height)),ae<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let xe=Math.floor(ae*ee.width),_e=Math.floor(ae*ee.height);d===void 0&&(d=p(xe,_e));let J=b?p(xe,_e):d;return J.width=xe,J.height=_e,J.getContext("2d").drawImage(E,0,0,xe,_e),Ge("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+xe+"x"+_e+")."),J}else return"data"in E&&Ge("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),E;return E}function T(E){return E.type===gn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function w(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,b,G,ae,ee,xe=!1){if(E!==null){if(i[E]!==void 0)return i[E];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let _e;ae&&(_e=e.get("EXT_texture_norm16"),_e||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=b;if(b===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8),G===i.UNSIGNED_SHORT&&_e&&(J=_e.R16_EXT),G===i.SHORT&&_e&&(J=_e.R16_SNORM_EXT)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),b===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8),G===i.UNSIGNED_SHORT&&_e&&(J=_e.RG16_EXT),G===i.SHORT&&_e&&(J=_e.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),b===i.RGB&&(G===i.UNSIGNED_SHORT&&_e&&(J=_e.RGB16_EXT),G===i.SHORT&&_e&&(J=_e.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),b===i.RGBA){let K=xe?sr:lt.getTransfer(ee);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=K===ut?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&_e&&(J=_e.RGBA16_EXT),G===i.SHORT&&_e&&(J=_e.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(E,b){let G;return E?b===null||b===In||b===Xi?G=i.DEPTH24_STENCIL8:b===gn?G=i.DEPTH32F_STENCIL8:b===Ns&&(G=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===In||b===Xi?G=i.DEPTH_COMPONENT24:b===gn?G=i.DEPTH_COMPONENT32F:b===Ns&&(G=i.DEPTH_COMPONENT16),G}function M(E,b){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==Rt&&E.minFilter!==jt?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function z(E){let b=new WeakRef(E);n.get(E).__ref=b,g.add(b),v.register(E,b,b)}function C(E){let b=n.get(E).__ref;b!==void 0&&(g.delete(b),v.unregister(b))}function R(E){k(E.target)}function B(E){H(E.target)}function k(E){E.removeEventListener("dispose",R),C(E),O(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&f.delete(E)}function H(E){E.removeEventListener("dispose",B),C(E),V(E)}function I(){for(let E of g){let b=E.deref();b!==void 0&&(b.isRenderTarget===!0?H(b):k(b))}g.clear(),f.clear()}function O(E){let b=n.get(E);if(b.__webglInit===void 0)return;let G=E.source,ae=u.get(G);if(ae){let ee=ae[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&L(E),Object.keys(ae).length===0&&u.delete(G)}n.remove(E)}function L(E){let b=n.get(E);i.deleteTexture(b.__webglTexture);let G=E.source,ae=u.get(G);delete ae[b.__cacheKey],a.memory.textures--}function V(E){let b=n.get(E);b.__depthDisposeCallback&&b.__depthDisposeCallback();let G=E.depthTexture;if(G&&G.renderTarget===E&&k(G),E.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(b.__webglFramebuffer[ee]))for(let xe=0;xe<b.__webglFramebuffer[ee].length;xe++)i.deleteFramebuffer(b.__webglFramebuffer[ee][xe]);else i.deleteFramebuffer(b.__webglFramebuffer[ee]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ee])}else{if(Array.isArray(b.__webglFramebuffer))for(let ee=0;ee<b.__webglFramebuffer.length;ee++)i.deleteFramebuffer(b.__webglFramebuffer[ee]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ee=0;ee<b.__webglColorRenderbuffer.length;ee++)b.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ee]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ae=E.textures;for(let ee=0,xe=ae.length;ee<xe;ee++){let _e=n.get(ae[ee]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),a.memory.textures--),n.remove(ae[ee])}n.remove(E)}let U=0;function Q(){U=0}function te(){return U}function me(E){U=E}function Oe(){let E=U;return E>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,E}function X(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.mipmapsAutoUpdate),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function de(E,b){let G=n.get(E);if(E.isVideoTexture&&Ct(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&G.__version!==E.version){let ae=E.image;if(ae===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(G,E,b);return}}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function Ae(E,b){let G=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){ie(G,E,b);return}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function De(E,b){let G=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){ie(G,E,b);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function re(E,b){let G=n.get(E);if(E.version>0&&G.__version!==E.version){Ce(G,E,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}let se={[zi]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[Za]:i.MIRRORED_REPEAT},We={[Rt]:i.NEAREST,[yo]:i.NEAREST_MIPMAP_NEAREST,[Ec]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[kd]:i.LINEAR_MIPMAP_NEAREST,[Zi]:i.LINEAR_MIPMAP_LINEAR},Le={[Fd]:i.NEVER,[Nc]:i.ALWAYS,[zd]:i.LESS,[kc]:i.LEQUAL,[Od]:i.EQUAL,[Dc]:i.GEQUAL,[Bd]:i.GREATER,[Hd]:i.NOTEQUAL};function Ye(E,b){let G=b.magFilter,ae=b.minFilter;if(b.type===gn&&b.format!==On&&b.format!==Zn&&e.has("OES_texture_float_linear")===!1&&((G!==Rt||ae!==Rt&&ae!==yo)&&bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Rt,ae=ae!==Rt&&ae!==jt&&b.mipmaps.length>0?yo:Rt),i.texParameteri(E,i.TEXTURE_WRAP_S,se[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,se[b.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,se[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,We[G]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,We[ae]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Le[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Rt||b.minFilter!==Ec&&b.minFilter!==Zi||b.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ce(E,b){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",R),z(b));let ae=b.source,ee=u.get(ae);ee===void 0&&(ee={},u.set(ae,ee));let xe=X(b);if(xe!==E.__cacheKey){ee[xe]===void 0&&(ee[xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ee[xe].usedTimes++;let _e=ee[E.__cacheKey];_e!==void 0&&(ee[E.__cacheKey].usedTimes--,_e.usedTimes===0&&L(b)),E.__cacheKey=xe,E.__webglTexture=ee[xe].texture}return G}function W(E,b,G){return Math.floor(Math.floor(E/G)/b)}function ne(E,b,G,ae){let xe=E.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,G,ae,b.data);else{xe.sort((Ie,P)=>Ie.start-P.start);let _e=0;for(let Ie=1;Ie<xe.length;Ie++){let P=xe[_e],Y=xe[Ie],oe=P.start+P.count,fe=W(Y.start,b.width,4),we=W(P.start,b.width,4);Y.start<=oe+1&&fe===we&&W(Y.start+Y.count-1,b.width,4)===fe?P.count=Math.max(P.count,Y.start+Y.count-P.start):(++_e,xe[_e]=Y)}xe.length=_e+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Ie=0,P=xe.length;Ie<P;Ie++){let Y=xe[Ie],oe=Math.floor(Y.start/4),fe=Math.ceil(Y.count/4),we=oe%b.width,Se=Math.floor(oe/b.width),Ve=fe,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(i.TEXTURE_2D,0,we,Se,Ve,le,G,ae,b.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function ie(E,b,G){let ae=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ae=i.TEXTURE_3D);let ee=ce(E,b),xe=b.source;t.bindTexture(ae,E.__webglTexture,i.TEXTURE0+G);let _e=n.get(xe);if(xe.version!==_e.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let le=lt.getPrimaries(lt.workingColorSpace),Ke=b.colorSpace===Dn?null:lt.getPrimaries(b.colorSpace),Ue=b.colorSpace===Dn||le===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let K=y(b.image,!1,s.maxTextureSize);K=Be(b,K);let be=r.convert(b.format,b.colorSpace),Ie=r.convert(b.type),P=S(b.internalFormat,be,Ie,b.normalized,b.colorSpace,b.isVideoTexture);Ye(ae,b);let Y,oe=b.mipmaps,fe=b.isVideoTexture!==!0,we=_e.__version===void 0||ee===!0,Se=xe.dataReady,Ve=M(b,K);if(b.isDepthTexture)P=x(b.format===Zn,b.type),we&&(fe?t.texStorage2D(i.TEXTURE_2D,1,P,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,be,Ie,null));else if(b.isDataTexture)if(oe.length>0){fe&&we&&t.texStorage2D(i.TEXTURE_2D,Ve,P,oe[0].width,oe[0].height);for(let le=0,Ke=oe.length;le<Ke;le++)Y=oe[le],fe?Se&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Y.width,Y.height,be,Ie,Y.data):t.texImage2D(i.TEXTURE_2D,le,P,Y.width,Y.height,0,be,Ie,Y.data);b.generateMipmaps=!1}else fe?(we&&t.texStorage2D(i.TEXTURE_2D,Ve,P,K.width,K.height),Se&&ne(b,K,be,Ie)):t.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,be,Ie,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){fe&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,P,oe[0].width,oe[0].height,K.depth);for(let le=0,Ke=oe.length;le<Ke;le++)if(Y=oe[le],b.format!==kn)if(be!==null)if(fe){if(Se)if(b.layerUpdates.size>0){let Ue=Gc(Y.width,Y.height,b.format,b.type);for(let Te of b.layerUpdates){let et=Y.data.subarray(Te*Ue/Y.data.BYTES_PER_ELEMENT,(Te+1)*Ue/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Te,Y.width,Y.height,1,be,et)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Y.width,Y.height,K.depth,be,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,P,Y.width,Y.height,K.depth,0,Y.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Y.width,Y.height,K.depth,be,Ie,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,P,Y.width,Y.height,K.depth,0,be,Ie,Y.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{fe&&we&&t.texStorage2D(i.TEXTURE_2D,Ve,P,oe[0].width,oe[0].height);for(let le=0,Ke=oe.length;le<Ke;le++)Y=oe[le],b.format!==kn?be!==null?fe?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Y.width,Y.height,be,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,le,P,Y.width,Y.height,0,Y.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Se&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Y.width,Y.height,be,Ie,Y.data):t.texImage2D(i.TEXTURE_2D,le,P,Y.width,Y.height,0,be,Ie,Y.data)}else if(b.isDataArrayTexture)if(fe){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,P,K.width,K.height,K.depth),Se)if(b.layerUpdates.size>0){let le=Gc(K.width,K.height,b.format,b.type);for(let Ke of b.layerUpdates){let Ue=K.data.subarray(Ke*le/K.data.BYTES_PER_ELEMENT,(Ke+1)*le/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,K.width,K.height,1,be,Ie,Ue)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,be,Ie,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,K.width,K.height,K.depth,0,be,Ie,K.data);else if(b.isData3DTexture)fe?(we&&t.texStorage3D(i.TEXTURE_3D,Ve,P,K.width,K.height,K.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,be,Ie,K.data)):t.texImage3D(i.TEXTURE_3D,0,P,K.width,K.height,K.depth,0,be,Ie,K.data);else if(b.isFramebufferTexture){if(we)if(fe)t.texStorage2D(i.TEXTURE_2D,Ve,P,K.width,K.height);else{let le=K.width,Ke=K.height;for(let Ue=0;Ue<Ve;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,P,le,Ke,0,be,Ie,null),le>>=1,Ke>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let le=i.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==le){le.appendChild(K),f.add(b),le.onpaint=et=>{let kt=et.changedElements;for(let Mn of f)kt.includes(Mn.image)&&(Mn.needsUpdate=!0)},le.requestPaint();return}let Ke;try{Ke=le.getElementImageDefaultSize(K)}catch(et){if(et.name!=="InvalidStateError")throw et;le.requestPaint();return}let Ue=Math.ceil(Ke.width),Te=Math.ceil(Ke.height);if(Ue===0||Te===0)return;(we||E.__width!==Ue||E.__height!==Te)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ue,Te,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Ue,E.__height=Te),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Ue,height:Te}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(fe&&we){let le=qe(oe[0]);t.texStorage2D(i.TEXTURE_2D,Ve,P,le.width,le.height)}for(let le=0,Ke=oe.length;le<Ke;le++)Y=oe[le],fe?Se&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,be,Ie,Y):t.texImage2D(i.TEXTURE_2D,le,P,be,Ie,Y);b.generateMipmaps=!1}else if(fe){if(we){let le=qe(K);t.texStorage2D(i.TEXTURE_2D,Ve,P,le.width,le.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Ie,K)}else t.texImage2D(i.TEXTURE_2D,0,P,be,Ie,K);T(b)&&b.mipmapsAutoUpdate===!0&&w(ae),_e.__version=xe.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Ce(E,b,G){if(b.image.length!==6)return;let ae=ce(E,b),ee=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+G);let xe=n.get(ee);if(ee.version!==xe.__version||ae===!0){t.activeTexture(i.TEXTURE0+G);let _e=lt.getPrimaries(lt.workingColorSpace),J=b.colorSpace===Dn?null:lt.getPrimaries(b.colorSpace),K=b.colorSpace===Dn||_e===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let be=b.isCompressedTexture||b.image[0].isCompressedTexture,Ie=b.image[0]&&b.image[0].isDataTexture,P=[];for(let Te=0;Te<6;Te++)!be&&!Ie?P[Te]=y(b.image[Te],!0,s.maxCubemapSize):P[Te]=Ie?b.image[Te].image:b.image[Te],P[Te]=Be(b,P[Te]);let Y=P[0],oe=r.convert(b.format,b.colorSpace),fe=r.convert(b.type),we=S(b.internalFormat,oe,fe,b.normalized,b.colorSpace),Se=b.isVideoTexture!==!0,Ve=xe.__version===void 0||ae===!0,le=ee.dataReady,Ke=M(b,Y);Ye(i.TEXTURE_CUBE_MAP,b);let Ue;if(b.isDepthTexture){if(we=x(b.format===Zn,b.type),Ve)if(Se)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,Y.width,Y.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,we,Y.width,Y.height,0,oe,fe,null)}else if(be){Se&&Ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,we,Y.width,Y.height);for(let Te=0;Te<6;Te++){Ue=P[Te].mipmaps;for(let et=0;et<Ue.length;et++){let kt=Ue[et];b.format!==kn?oe!==null?Se?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et,0,0,kt.width,kt.height,oe,kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et,we,kt.width,kt.height,0,kt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et,0,0,kt.width,kt.height,oe,fe,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et,we,kt.width,kt.height,0,oe,fe,kt.data)}}}else{if(Ue=b.mipmaps,Se&&Ve){Ue.length>0&&Ke++;let Te=qe(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,we,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Ie){Se?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,P[Te].width,P[Te].height,oe,fe,P[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,we,P[Te].width,P[Te].height,0,oe,fe,P[Te].data);for(let et=0;et<Ue.length;et++){let Mn=Ue[et].image[Te].image;Se?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et+1,0,0,Mn.width,Mn.height,oe,fe,Mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et+1,we,Mn.width,Mn.height,0,oe,fe,Mn.data)}}else{Se?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,oe,fe,P[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,we,oe,fe,P[Te]);for(let et=0;et<Ue.length;et++){let kt=Ue[et];Se?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et+1,0,0,oe,fe,kt.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et+1,we,oe,fe,kt.image[Te])}}}T(b)&&b.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),xe.__version=ee.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function ve(E,b,G,ae,ee,xe){let _e=r.convert(G.format,G.colorSpace),J=r.convert(G.type),K=S(G.internalFormat,_e,J,G.normalized,G.colorSpace),be=n.get(b),Ie=n.get(G);if(Ie.__renderTarget=b,!be.__hasExternalTextures){let P=Math.max(1,b.width>>xe),Y=Math.max(1,b.height>>xe);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,xe,K,P,Y,b.depth,0,_e,J,null):t.texImage2D(ee,xe,K,P,Y,0,_e,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),ge(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ee,Ie.__webglTexture,0,gt(b)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,ee,Ie.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(E,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){let ae=b.depthTexture,ee=ae&&ae.isDepthTexture?ae.type:null,xe=x(b.stencilBuffer,ee),_e=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(b),xe,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(b),xe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,xe,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,E)}else{let ae=b.textures;for(let ee=0;ee<ae.length;ee++){let xe=ae[ee],_e=r.convert(xe.format,xe.colorSpace),J=r.convert(xe.type),K=S(xe.internalFormat,_e,J,xe.normalized,xe.colorSpace);ge(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(b),K,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(b),K,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,K,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(E,b,G){let ae=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(b.depthTexture);ee.__renderTarget=b;let xe=ae?b.depthTexture.image[0]:b.depthTexture.image;(!ee.__webglTexture||xe.width!==b.width||xe.height!==b.height)&&(xe.width=b.width,xe.height=b.height,b.depthTexture.needsUpdate=!0),ae?re(b.depthTexture,0):de(b.depthTexture,0);let _e=ee.__webglTexture,J=gt(b),K=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,be=b.depthTexture.format===Zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===On)ge(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,K,_e,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,be,K,_e,0);else if(b.depthTexture.format===Zn)ge(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,K,_e,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,be,K,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(E){let b=n.get(E),G=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let ae=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ae){let ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ae.removeEventListener("dispose",ee)};ae.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=ae}if(E.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let ae=0;ae<6;ae++)Fe(b.__webglFramebuffer[ae],E,ae);else E.texture.mipmaps.length>0?Fe(b.__webglFramebuffer[0],E,0):Fe(b.__webglFramebuffer,E,0);else if(G){b.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ae]),b.__webglDepthbuffer[ae]===void 0)b.__webglDepthbuffer[ae]=i.createRenderbuffer(),Qe(b.__webglDepthbuffer[ae],E,!1);else{let ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,xe)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Qe(b.__webglDepthbuffer,E,!1);else{let ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(E,b,G){let ae=n.get(E);b!==void 0&&ve(ae.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&it(E)}function dt(E){let b=E.texture,G=n.get(E),ae=n.get(b);E.addEventListener("dispose",B),z(E);let ee=E.textures,xe=E.isWebGLCubeRenderTarget===!0,_e=ee.length>1;if(_e||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=b.version,a.memory.textures++),xe){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(b.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let K=0;K<b.mipmaps.length;K++)G.__webglFramebuffer[J][K]=i.createFramebuffer()}else G.__webglFramebuffer[J]=i.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<b.mipmaps.length;J++)G.__webglFramebuffer[J]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(_e)for(let J=0,K=ee.length;J<K;J++){let be=n.get(ee[J]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ge(E)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){let K=ee[J];G.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let be=r.convert(K.format,K.colorSpace),Ie=r.convert(K.type),P=S(K.internalFormat,be,Ie,K.normalized,K.colorSpace,E.isXRRenderTarget===!0),Y=gt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,P,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,G.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Qe(G.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,b);for(let J=0;J<6;J++)if(b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)ve(G.__webglFramebuffer[J][K],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else ve(G.__webglFramebuffer[J],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(b)?w(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let J=0,K=ee.length;J<K;J++){let be=ee[J],Ie=n.get(be),P=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(P=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,Ie.__webglTexture),Ye(P,be),ve(G.__webglFramebuffer,E,be,i.COLOR_ATTACHMENT0+J,P,0),T(be)&&w(P)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(J=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,ae.__webglTexture),Ye(J,b),b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)ve(G.__webglFramebuffer[K],E,b,i.COLOR_ATTACHMENT0,J,K);else ve(G.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,J,0);T(b)?w(J):b.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&it(E)}function N(E){let b=E.textures;for(let G=0,ae=b.length;G<ae;G++){let ee=b[G];if(T(ee)&&ee.mipmapsAutoUpdate===!0){let xe=A(E),_e=n.get(ee).__webglTexture;t.bindTexture(xe,_e),w(xe),t.unbindTexture()}}}let Pt=[];function st(E){if(E.samples>0){if(ge(E)===!1){let b=E.textures,G=E.width,ae=E.height,ee=i.COLOR_BUFFER_BIT,xe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(E),J=b.length>1;if(J)for(let be=0;be<b.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let be=0;be<b.length;be++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[be]);let Ie=n.get(b[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,G,ae,0,0,G,ae,ee,i.NEAREST),l===!0&&(Pt.length=0,Pt.push(i.COLOR_ATTACHMENT0+be),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Pt.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let be=0;be<b.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,_e.__webglColorRenderbuffer[be]);let Ie=n.get(b[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function gt(E){return Math.min(s.maxSamples,E.samples)}function ge(E){let b=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ct(E){let b=a.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function Be(E,b){let G=E.colorSpace,ae=E.format,ee=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==ir&&G!==Dn&&(lt.getTransfer(G)===ut?(ae!==kn||ee!==an)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",G)),b}function qe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Oe,this.resetTextureUnits=Q,this.getTextureUnits=te,this.setTextureUnits=me,this.setTexture2D=de,this.setTexture2DArray=Ae,this.setTexture3D=De,this.setTextureCube=re,this.rebindTextures=at,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ge,this.dispose=I}function r2(i,e){function t(n,s=Dn){let r,a=lt.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===wo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===So)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ac)return i.BYTE;if(n===Rc)return i.SHORT;if(n===Ns)return i.UNSIGNED_SHORT;if(n===Mo)return i.INT;if(n===In)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===Ic)return i.ALPHA;if(n===Pc)return i.RGB;if(n===kn)return i.RGBA;if(n===On)return i.DEPTH_COMPONENT;if(n===Zn)return i.DEPTH_STENCIL;if(n===To)return i.RED;if(n===Eo)return i.RED_INTEGER;if(n===Ti)return i.RG;if(n===Ao)return i.RG_INTEGER;if(n===Ro)return i.RGBA_INTEGER;if(n===zr||n===Or||n===Br||n===Hr)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Co||n===Lo||n===Io||n===Po)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ko||n===Do||n===No||n===Uo||n===Fo||n===Vr||n===zo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ko||n===Do)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===No)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Uo)return r.COMPRESSED_R11_EAC;if(n===Fo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vr)return r.COMPRESSED_RG11_EAC;if(n===zo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Oo||n===Bo||n===Ho||n===Vo||n===Go||n===$o||n===Wo||n===qo||n===Zo||n===Xo||n===Qo||n===Yo||n===Jo||n===Ko)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ho)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Go)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$o)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ko)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jo||n===el||n===tl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===jo)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nl||n===il||n===Gr||n===sl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var a2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wn({vertexShader:a2,fragmentShader:o2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eh=class extends Bn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,g=null,v=typeof XRWebGLBinding<"u",m=new jc,p={},y=t.getContextAttributes(),T=null,w=null,A=[],S=[],x=new pe,M=null,z=null,C=new Xt;C.viewport=new Mt;let R=new Xt;R.viewport=new Mt;let B=[C,R],k=new bo,H=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let de=A[X];return de===void 0&&(de=new Ms,A[X]=de),de.getTargetRaySpace()},this.getControllerGrip=function(X){let de=A[X];return de===void 0&&(de=new Ms,A[X]=de),de.getGripSpace()},this.getHand=function(X){let de=A[X];return de===void 0&&(de=new Ms,A[X]=de),de.getHandSpace()};function O(X){let de=S.indexOf(X.inputSource);if(de===-1)return;let Ae=A[de];Ae!==void 0&&(Ae.update(X.inputSource,X.frame,c||a),Ae.dispatchEvent({type:X.type,data:X.inputSource}))}function L(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",V);for(let X=0;X<A.length;X++){let de=S[X];de!==null&&(S[X]=null,A[X].disconnect(de))}H=null,I=null,m.reset();for(let X in p)delete p[X];if(e.setRenderTarget(T),u=null,d=null,f=null,s=null,w=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),z!==null){let X=z.camera;X.fov=z.fov,X.zoom=z.zoom,X.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",L),s.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,De=null,re=null;y.depth&&(re=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=y.stencil?Zn:On,De=y.stencil?Xi:In);let se={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(se),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new un(d.textureWidth,d.textureHeight,{format:kn,type:an,depthTexture:new oi(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),w=new un(u.framebufferWidth,u.framebufferHeight,{format:kn,type:an,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Oe.setContext(s),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(X){for(let de=0;de<X.removed.length;de++){let Ae=X.removed[de],De=S.indexOf(Ae);De>=0&&(S[De]=null,A[De].disconnect(Ae))}for(let de=0;de<X.added.length;de++){let Ae=X.added[de],De=S.indexOf(Ae);if(De===-1){for(let se=0;se<A.length;se++)if(se>=S.length){S.push(Ae),De=se;break}else if(S[se]===null){S[se]=Ae,De=se;break}if(De===-1)break}let re=A[De];re&&re.connect(Ae)}}function U(X,de){de===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(de.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let de=X.near,Ae=X.far;m.texture!==null&&(m.depthNear>0&&(de=m.depthNear),m.depthFar>0&&(Ae=m.depthFar)),k.near=R.near=C.near=de,k.far=R.far=C.far=Ae,(H!==k.near||I!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),H=k.near,I=k.far),k.layers.mask=X.layers.mask|6,C.layers.mask=k.layers.mask&-5,R.layers.mask=k.layers.mask&-3;let De=X.parent,re=k.cameras;U(k,De);for(let se=0;se<re.length;se++)U(re[se],De);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),z===null&&X.isPerspectiveCamera&&(z={camera:X,fov:X.fov,zoom:X.zoom}),Q(X,k,De)};function Q(X,de,Ae){Ae===null?X.matrix.copy(de.matrixWorld):(X.matrix.copy(Ae.matrixWorld),X.matrix.invert(),X.matrix.multiply(de.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(de.projectionMatrix),X.projectionMatrixInverse.copy(de.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Qa*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(X){return p[X]};let te=null;function me(X,de){if(h=de.getViewerPose(c||a),g=de,h!==null){let Ae=h.views;u!==null&&(e.setRenderTargetFramebuffer(w,u.framebuffer),e.setRenderTarget(w));let De=!1;Ae.length!==k.cameras.length&&(k.cameras.length=0,De=!0);for(let Le=0;Le<Ae.length;Le++){let Ye=Ae[Le],ce=null;if(u!==null)ce=u.getViewport(Ye);else{let ne=f.getViewSubImage(d,Ye);ce=ne.viewport,Le===0&&(e.setRenderTargetTextures(w,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(w))}let W=B[Le];W===void 0&&(W=new Xt,W.layers.enable(Le),W.viewport=new Mt,B[Le]=W),W.matrix.fromArray(Ye.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(Ye.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(ce.x,ce.y,ce.width,ce.height),Le===0&&(k.matrix.copy(W.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),De===!0&&k.cameras.push(W)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Le=f.getDepthInformation(Ae[0]);Le&&Le.isValid&&Le.texture&&m.init(Le,s.renderState)}if(re&&re.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let Le=0;Le<Ae.length;Le++){let Ye=Ae[Le].camera;if(Ye){let ce=p[Ye];ce||(ce=new mr,p[Ye]=ce);let W=f.getCameraImage(Ye);ce.sourceTexture=W}}}}for(let Ae=0;Ae<A.length;Ae++){let De=S[Ae],re=A[Ae];De!==null&&re!==void 0&&re.update(De,de,c||a)}te&&te(X,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),g=null}let Oe=new wf;Oe.setAnimationLoop(me),this.setAnimationLoop=function(X){te=X},this.dispose=function(){}}},l2=new pt,kf=new Xe;kf.set(-1,0,0,0,1,0,0,0,1);function c2(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Bc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,T,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,w)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Gt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Gt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),T=y.envMap,w=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(l2.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(kf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function h2(i,e,t,n){let s={},r={};function a(y,T){let w=T.program;n.uniformBlockBinding(y,w,s[y.id])}function o(y,T){let w=s[y.id];w===void 0&&(g(y),w=l(y),s[y.id]=w,y.addEventListener("dispose",m));let A=T.program;n.updateUBOMapping(y,A);let S=e.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let T=i.createBuffer(),w=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],w=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let S=0,x=w.length;S<x;S++){let M=w[S];if(Array.isArray(M))for(let z=0,C=M.length;z<C;z++)h(M[z],S,z,A);else h(M,S,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,T,w,A){if(d(y,T,w,A)===!0){let S=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let z=0;z<x.length;z++){let C=x[z],R=v(C,!0);f(C,y.__data,M),M+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function f(y,T,w){typeof y=="number"||typeof y=="boolean"?T[w]=y:y.isMatrix3?(T[w]=y.elements[0],T[w+1]=y.elements[1],T[w+2]=y.elements[2],T[w+3]=0,T[w+4]=y.elements[3],T[w+5]=y.elements[4],T[w+6]=y.elements[5],T[w+7]=0,T[w+8]=y.elements[6],T[w+9]=y.elements[7],T[w+10]=y.elements[8],T[w+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-w),w):y.toArray(T,w)}function d(y,T,w,A){let S=y.value,x=T+"_"+w;if(Array.isArray(S)){A[x]===void 0&&(A[x]=[]);let M=A[x],z=!1;for(let C=0;C<S.length;C++)u(S[C],M,C)===!0&&(z=!0);return z}return u(S,A,x)}function u(y,T,w){if(T[w]===void 0)return typeof y=="number"||typeof y=="boolean"?T[w]=y:ArrayBuffer.isView(y)?T[w]=y.slice():T[w]=y.clone(),!0;{let A=T[w];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return T[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function g(y){let T=y.uniforms,w=0,A=16;for(let x=0,M=T.length;x<M;x++){let z=Array.isArray(T[x])?T[x]:[T[x]];for(let C=0,R=z.length;C<R;C++){let B=z[C],k=Array.isArray(B.value)?B.value:[B.value],H=Array.isArray(T[x])||Array.isArray(B.value),I=w;for(let L=0,V=k.length;L<V;L++){let U=k[L],Q=v(U,H),te=w%A,me=te%Q.boundary,Oe=te+me;w+=me,Oe!==0&&A-Oe<Q.storage&&(w+=A-Oe),L===0&&(I=w),w+=Q.storage}let O=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new O((w-I)/Float32Array.BYTES_PER_ELEMENT),B.__offset=I}}let S=w%A;return S>0&&(w+=A-S),y.__size=w,y.__cache={},this}function v(y,T){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(y){let T=y.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var d2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xn=null;function f2(){return Xn===null&&(Xn=new hr(d2,16,16,Ti,Pn),Xn.name="DFG_LUT",Xn.minFilter=jt,Xn.magFilter=jt,Xn.wrapS=zn,Xn.wrapT=zn,Xn.generateMipmaps=!1,Xn.needsUpdate=!0),Xn}var hl=class{constructor(e={}){let{canvas:t=Gd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=an}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=u,m=new Set([Ro,Ao,Eo]),p=new Set([an,In,Ns,Xi,wo,So]),y=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,x=[],M=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,R=!1,B=null,k=null,H=null,I=null;this._outputColorSpace=Ht;let O=0,L=0,V=null,U=-1,Q=null,te=new Mt,me=new Mt,Oe=null,X=new Ze(0),de=0,Ae=t.width,De=t.height,re=1,se=null,We=null,Le=new Mt(0,0,Ae,De),Ye=new Mt(0,0,Ae,De),ce=!1,W=new vi,ne=new ja,ie=!1,Ce=!1,ve=new pt,Qe=new F,Fe=new Mt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function dt(){return V===null?re:1}let N=n;function Pt(_,D){return t.getContext(_,D)}let st,gt,ge,Ct,Be,qe,E,b,G,ae,ee,xe,_e,J,K,be,Ie,P,Y,oe,fe,we,Se;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Te,!1),N===null){let D="webgl2";if(N=Pt(D,_),N===null)throw Pt(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(_){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),He("WebGLRenderer: "+_.message),_}function Ve(){st=new w1(N),st.init(),fe=new r2(N,st),gt=new f1(N,st,e,fe),ge=new i2(N,st),gt.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),k=N.createFramebuffer(),H=N.createFramebuffer(),I=N.createFramebuffer(),Ct=new E1(N),Be=new Gg,qe=new s2(N,st,ge,Be,gt,fe,Ct),E=new M1(C),b=new Tp(N),we=new h1(N,b),G=new S1(N,b,Ct,we),ae=new R1(N,G,b,we,Ct),P=new A1(N,gt,qe),K=new u1(Be),ee=new Vg(C,E,st,gt,we,K),xe=new c2(C,Be),_e=new Wg,J=new Jg(st),Ie=new c1(C,E,ge,ae,g,l),be=new n2(C,ae,gt),Se=new h2(N,Ct,gt,ge),Y=new d1(N,st,Ct),oe=new T1(N,st,Ct),Ct.programs=ee.programs,C.capabilities=gt,C.extensions=st,C.properties=Be,C.renderLists=_e,C.shadowMap=be,C.state=ge,C.info=Ct}v!==an&&(z=new L1(v,t.width,t.height,o,s,r));let le=new eh(C,N);this.xr=le,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let _=st.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=st.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(_){_===void 0||_===re||(re=_,this.setSize(Ae,De,!1))},this.getSize=function(_){return _.set(Ae,De)},this.setSize=function(_,D,Z=!0){if(le.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=_,De=D,t.width=Math.floor(_*re),t.height=Math.floor(D*re),Z===!0&&(t.style.width=_+"px",t.style.height=D+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,_,D)},this.getDrawingBufferSize=function(_){return _.set(Ae*re,De*re).floor()},this.setDrawingBufferSize=function(_,D,Z){Ae=_,De=D,re=Z,t.width=Math.floor(_*Z),t.height=Math.floor(D*Z),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,_,D)},this.setEffects=function(_){if(v===an){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let D=0;D<_.length;D++)if(_[D].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(te)},this.getViewport=function(_){return _.copy(Le)},this.setViewport=function(_,D,Z,$){_.isVector4?Le.set(_.x,_.y,_.z,_.w):Le.set(_,D,Z,$),ge.viewport(te.copy(Le).multiplyScalar(dt()).round())},this.getScissor=function(_){return _.copy(Ye)},this.setScissor=function(_,D,Z,$){_.isVector4?Ye.set(_.x,_.y,_.z,_.w):Ye.set(_,D,Z,$),ge.scissor(me.copy(Ye).multiplyScalar(dt()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(_){ge.setScissorTest(ce=_)},this.setOpaqueSort=function(_){se=_},this.setTransparentSort=function(_){We=_},this.getClearColor=function(_){return _.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(_=!0,D=!0,Z=!0){let $=0;if(_){let q=!1;if(V!==null){let ye=V.texture.format;q=m.has(ye)}if(q){let ye=V.texture.type,Pe=p.has(ye),Me=Ie.getClearColor(),Re=Ie.getClearAlpha(),ze=Me.r,$e=Me.g,ot=Me.b;Pe?(y[0]=ze,y[1]=$e,y[2]=ot,y[3]=Re,N.clearBufferuiv(N.COLOR,0,y)):(T[0]=ze,T[1]=$e,T[2]=ot,T[3]=Re,N.clearBufferiv(N.COLOR,0,T))}else $|=N.COLOR_BUFFER_BIT}D&&($|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&($|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&N.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),B=_},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),z!==null&&z.dispose(),Ie.dispose(),_e.dispose(),J.dispose(),qe.dispose(),Be.dispose(),E.dispose(),ae.dispose(),G.dispose(),we.dispose(),Se.dispose(),ee.dispose(),le.dispose(),le.removeEventListener("sessionstart",oh),le.removeEventListener("sessionend",lh),Ri.stop()};function Ke(_){_.preventDefault(),Fc("WebGLRenderer: Context Lost."),R=!0}function Ue(){Fc("WebGLRenderer: Context Restored."),R=!1;let _=Ct.autoReset,D=be.enabled,Z=be.autoUpdate,$=be.needsUpdate,q=be.type;Ve(),Ct.autoReset=_,be.enabled=D,be.autoUpdate=Z,be.needsUpdate=$,be.type=q}function Te(_){He("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function et(_){let D=_.target;D.removeEventListener("dispose",et),kt(D)}function kt(_){Mn(_),Be.remove(_)}function Mn(_){let D=Be.get(_).programs;D!==void 0&&(D.forEach(function(Z){ee.releaseProgram(Z)}),(_.isShaderMaterial||_.isNodeMaterial)&&ee.releaseShaderCache(_))}this.renderBufferDirect=function(_,D,Z,$,q,ye){D===null&&(D=it);let Pe=q.isMesh&&q.matrixWorld.determinantAffine()<0,Me=eu(_,D,Z,$,q);ge.setMaterial($,Pe);let Re=Z.index,ze=1;if($.wireframe===!0){if(Re=G.getWireframeAttribute(Z),Re===void 0)return;ze=2}let $e=Z.drawRange,ot=Z.attributes.position,Ne=$e.start*ze,rt=($e.start+$e.count)*ze;ye!==null&&(Ne=Math.max(Ne,ye.start*ze),rt=Math.min(rt,(ye.start+ye.count)*ze)),Re!==null?(Ne=Math.max(Ne,0),rt=Math.min(rt,Re.count)):ot!=null&&(Ne=Math.max(Ne,0),rt=Math.min(rt,ot.count));let Lt=rt-Ne;if(Lt<0||Lt===1/0)return;we.setup(q,$,Me,Z,Re);let bt,xt=Y;if(Re!==null&&(bt=b.get(Re),xt=oe,xt.setIndex(bt)),q.isMesh)$.wireframe===!0?(ge.setLineWidth($.wireframeLinewidth*dt()),xt.setMode(N.LINES)):xt.setMode(N.TRIANGLES);else if(q.isLine){let $t=$.linewidth;$t===void 0&&($t=1),ge.setLineWidth($t*dt()),q.isLineSegments?xt.setMode(N.LINES):q.isLineLoop?xt.setMode(N.LINE_LOOP):xt.setMode(N.LINE_STRIP)}else q.isPoints?xt.setMode(N.POINTS):q.isSprite&&xt.setMode(N.TRIANGLES);if(q.isBatchedMesh)if(st.get("WEBGL_multi_draw"))xt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let $t=q._multiDrawStarts,ke=q._multiDrawCounts,Kt=q._multiDrawCount,ft=Re?b.get(Re).bytesPerElement:1,Ci=Be.get($).currentProgram.getUniforms();for(let Wt=0;Wt<Kt;Wt++)Ci.setValue(N,"_gl_DrawID",Wt),xt.render($t[Wt]/ft,ke[Wt])}else if(q.isInstancedMesh)xt.renderInstances(Ne,Lt,q.count);else if(Z.isInstancedBufferGeometry){let $t=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,ke=Math.min(Z.instanceCount,$t);xt.renderInstances(Ne,Lt,ke)}else xt.render(Ne,Lt)};function ah(_,D,Z,$){B!==null&&_.isNodeMaterial&&B.setObject($,_),ie===!0&&K.setState(_,Z,!1),_.transparent===!0&&_.side===_n&&_.forceSinglePass===!1?(_.side=Gt,_.needsUpdate=!0,Gs(_,D,$),_.side=wi,_.needsUpdate=!0,Gs(_,D,$),_.side=_n):Gs(_,D,$)}this.compile=function(_,D,Z=null){Z===null&&(Z=_),B!==null&&B.renderStart(_,D,Z),S=J.get(Z),S.init(D),M.push(S),Z.traverseVisible(function(q){q.isLight&&q.layers.test(D.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),_!==Z&&_.traverseVisible(function(q){q.isLight&&q.layers.test(D.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),B!==null&&B.updateLights(S.state.lightsArray),Ce=this.localClippingEnabled,ie=K.init(this.clippingPlanes,Ce),ie===!0&&K.setGlobalState(this.clippingPlanes,D),B!==null&&be.render(S.state.shadowsArray,Z,D);let $=new Set;return _.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ye=q.material;if(ye)if(Array.isArray(ye))for(let Pe=0;Pe<ye.length;Pe++){let Me=ye[Pe];ah(Me,Z,D,q),$.add(Me)}else ah(ye,Z,D,q),$.add(ye)}),S=M.pop(),B!==null&&B.renderEnd(),$},this.compileAsync=function(_,D,Z=null){let $=this.compile(_,D,Z);return new Promise(q=>{function ye(){if($.forEach(function(Pe){let Re=Be.get(Pe).currentProgram;(Re===void 0||Re.isReady())&&$.delete(Pe)}),$.size===0){q(_);return}setTimeout(ye,10)}st.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let bl=null;function Kf(_){bl&&bl(_)}function oh(){Ri.stop()}function lh(){Ri.start()}let Ri=new wf;Ri.setAnimationLoop(Kf),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(_){bl=_,le.setAnimationLoop(_),_===null?Ri.stop():Ri.start()},le.addEventListener("sessionstart",oh),le.addEventListener("sessionend",lh),this.render=function(_,D){if(D!==void 0&&D.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;B!==null&&B.renderStart(_,D);let Z=le.enabled===!0&&le.isPresenting===!0,$=z!==null&&(V===null||Z)&&z.begin(C,V);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(D),D=le.getCamera()),_.isScene===!0&&_.onBeforeRender(C,_,D,V),S=J.get(_,M.length),S.init(D),S.state.textureUnits=qe.getTextureUnits(),M.push(S),ve.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?ne.setFromArrayCamera(D):W.setFromProjectionMatrix(ve,vn,D.reversedDepth),Ce=this.localClippingEnabled,ie=K.init(this.clippingPlanes,Ce),A=_e.get(_,x.length),A.init(),x.push(A),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Pe=C.xr.getDepthSensingMesh();Pe!==null&&_l(Pe,D,-1/0,C.sortObjects)}_l(_,D,0,C.sortObjects),A.finish(),B!==null&&B.updateLights(S.state.lightsArray),C.sortObjects===!0&&A.sort(se,We),at=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,at&&Ie.addToRenderList(A,_),this.info.autoReset===!0&&this.info.reset(),ie===!0&&K.beginShadows();let q=S.state.shadowsArray;if(be.render(q,_,D),ie===!0&&K.endShadows(),($&&z.hasRenderPass())===!1){let Pe=A.opaque,Me=A.transmissive;if(S.setupLights(),D.isArrayCamera){let Re=D.cameras;if(Me.length>0)for(let ze=0,$e=Re.length;ze<$e;ze++){let ot=Re[ze];hh(Pe,Me,_,ot)}at&&Ie.render(_);for(let ze=0,$e=Re.length;ze<$e;ze++){let ot=Re[ze];ch(A,_,ot,ot.viewport)}}else Me.length>0&&hh(Pe,Me,_,D),at&&Ie.render(_),ch(A,_,D)}V!==null&&L===0&&(qe.updateMultisampleRenderTarget(V),qe.updateRenderTargetMipmap(V)),$&&z.end(C),_.isScene===!0&&_.onAfterRender(C,_,D),we.resetDefaultState(),U=-1,Q=null,M.pop(),M.length>0?(S=M[M.length-1],qe.setTextureUnits(S.state.textureUnits),ie===!0&&K.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,B!==null&&B.renderEnd()};function _l(_,D,Z,$){if(_.visible===!1)return;if(_.layers.test(D.layers)){if(_.isGroup)Z=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(D);else if(_.isLight)S.pushLight(_),_.castShadow&&S.pushShadow(_);else if(_.isSprite){let Pe=D.isArrayCamera?ne:W;if(!_.frustumCulled||_.intersectsFrustum(Pe)){$&&Fe.setFromMatrixPosition(_.matrixWorld).applyMatrix4(ve);let Me=ae.update(_),Re=_.material;Re.visible&&A.push(_,Me,Re,Z,Fe.z,null,D)}}else if(_.isMesh||_.isLine||_.isPoints){let Pe=D.isArrayCamera?ne:W;if(!_.frustumCulled||_.intersectsFrustum(Pe)){let Me=ae.update(_),Re=_.material;if($&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Fe.copy(_.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Fe.copy(Me.boundingSphere.center)),Fe.applyMatrix4(_.matrixWorld).applyMatrix4(ve)),Array.isArray(Re)){let ze=Me.groups;for(let $e=0,ot=ze.length;$e<ot;$e++){let Ne=ze[$e],rt=Re[Ne.materialIndex];rt&&rt.visible&&A.push(_,Me,rt,Z,Fe.z,Ne,D)}}else Re.visible&&A.push(_,Me,Re,Z,Fe.z,null,D)}}}let ye=_.children;for(let Pe=0,Me=ye.length;Pe<Me;Pe++)_l(ye[Pe],D,Z,$)}function ch(_,D,Z,$){let{opaque:q,transmissive:ye,transparent:Pe}=_;S.setupLightsView(Z),ie===!0&&K.setGlobalState(C.clippingPlanes,Z),$&&ge.viewport(te.copy($)),q.length>0&&ia(q,D,Z),ye.length>0&&ia(ye,D,Z),Pe.length>0&&ia(Pe,D,Z),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function hh(_,D,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[$.id]===void 0){let Ne=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[$.id]=new un(1,1,{generateMipmaps:!0,type:Ne?Pn:an,minFilter:Zi,samples:Math.max(4,gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let ye=S.state.transmissionRenderTarget[$.id],Pe=$.viewport||te;ye.setSize(Pe.z*C.transmissionResolutionScale,Pe.w*C.transmissionResolutionScale);let Me=C.getRenderTarget(),Re=C.getActiveCubeFace(),ze=C.getActiveMipmapLevel();C.setRenderTarget(ye),C.getClearColor(X),de=C.getClearAlpha(),de<1&&C.setClearColor(16777215,.5),C.clear(),at&&Ie.render(Z);let $e=C.toneMapping;C.toneMapping=qn;let ot=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),ie===!0&&K.setGlobalState(C.clippingPlanes,$),ia(_,Z,$),qe.updateMultisampleRenderTarget(ye),qe.updateRenderTargetMipmap(ye),st.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let rt=0,Lt=D.length;rt<Lt;rt++){let bt=D[rt],{object:xt,geometry:$t,material:ke,group:Kt}=bt;if(ke.side===_n&&xt.layers.test($.layers)){let ft=ke.side;ke.side=Gt,ke.needsUpdate=!0,dh(xt,Z,$,$t,ke,Kt),ke.side=ft,ke.needsUpdate=!0,Ne=!0}}Ne===!0&&(qe.updateMultisampleRenderTarget(ye),qe.updateRenderTargetMipmap(ye))}C.setRenderTarget(Me,Re,ze),C.setClearColor(X,de),ot!==void 0&&($.viewport=ot),C.toneMapping=$e}function ia(_,D,Z){let $=D.isScene===!0?D.overrideMaterial:null;for(let q=0,ye=_.length;q<ye;q++){let Pe=_[q],{object:Me,geometry:Re,group:ze}=Pe,$e=Pe.material;$e.allowOverride===!0&&$!==null&&($e=$),Me.layers.test(Z.layers)&&dh(Me,D,Z,Re,$e,ze)}}function dh(_,D,Z,$,q,ye){B!==null&&q.isNodeMaterial&&B.setObject(_,q),_.onBeforeRender(C,D,Z,$,q,ye),_.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),q.onBeforeRender(C,D,Z,$,_,ye),q.transparent===!0&&q.side===_n&&q.forceSinglePass===!1?(q.side=Gt,q.needsUpdate=!0,C.renderBufferDirect(Z,D,$,q,_,ye),q.side=wi,q.needsUpdate=!0,C.renderBufferDirect(Z,D,$,q,_,ye),q.side=_n):C.renderBufferDirect(Z,D,$,q,_,ye),_.onAfterRender(C,D,Z,$,q,ye)}function fh(_){let D=0;for(let Z of _)Z.texture!==null&&D++;return D}function Gs(_,D,Z){D.isScene!==!0&&(D=it);let $=Be.get(_),q=S.state.lights,ye=S.state.shadowsArray,Pe=q.state.version,Me=ee.getParameters(_,q.state,ye,D,Z,S.state.lightProbeGridArray),Re=ee.getProgramCacheKey(Me),ze=$.programs;$.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,$.fog=D.fog;let $e=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;$.envMap=E.get(_.envMap||$.environment,$e),$.envMapRotation=$.environment!==null&&_.envMap===null?D.environmentRotation:_.envMapRotation,ze===void 0&&(_.addEventListener("dispose",et),ze=new Map,$.programs=ze,$.programVariants=new Map);let ot=ze.get(Re);if(ot!==void 0){if($.currentProgram===ot&&$.lightsStateVersion===Pe)return ph(_,Me),ot}else Me.uniforms=ee.getUniforms(_),B!==null&&_.isNodeMaterial&&B.build(_,Z,Me),_.onBeforeCompile(Me,C),ot=ee.acquireProgram(Me,Re),ze.set(Re,ot),$.uniforms=Me.uniforms;let Ne=$.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ne.clippingPlanes=K.uniform),ph(_,Me),$.needsLights=nu(_),$.lightsStateVersion=Pe,$.needsLights&&(Ne.ambientLightColor.value=q.state.ambient,Ne.sunLights.value=q.state.sun,Ne.sunLightShadows.value=q.state.sunShadow,Ne.directionalLights.value=q.state.directional,Ne.directionalLightShadows.value=q.state.directionalShadow,Ne.spotLights.value=q.state.spot,Ne.spotLightShadows.value=q.state.spotShadow,Ne.rectAreaLights.value=q.state.rectArea,Ne.ltc_1.value=q.state.rectAreaLTC1,Ne.ltc_2.value=q.state.rectAreaLTC2,Ne.pointLights.value=q.state.point,Ne.pointLightShadows.value=q.state.pointShadow,Ne.hemisphereLights.value=q.state.hemi,Ne.sunShadowMatrix.value=q.state.sunShadowMatrix,Ne.sunShadowCascade.value=q.state.sunShadowCascade,Ne.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ne.spotLightMatrix.value=q.state.spotLightMatrix,Ne.spotLightMap.value=q.state.spotLightMap,Ne.pointShadowMatrix.value=q.state.pointShadowMatrix),$.numLightProbeGrids=fh(S.state.lightProbeGridArray),$.currentProgram=ot,$.uniformsList=null,ot}function jf(_,D,Z,$,q){let ye=Be.get(_),Pe=ye.currentProgram.id+","+$+","+q,Me=ye.programVariants.get(Pe);return Me===void 0?(Me=Gs(_,D,Z),ye.programVariants.set(Pe,Me)):(ye.currentProgram=Me,ye.uniformsList=null,ye.outputColorSpace=$,ye.toneMapping=q),Me}function uh(_){if(_.uniformsList===null){let D=_.currentProgram.getUniforms();_.uniformsList=Fs.seqWithValue(D.seq,_.uniforms)}return _.uniformsList}function ph(_,D){let Z=Be.get(_);Z.outputColorSpace=D.outputColorSpace,Z.batching=D.batching,Z.batchingColor=D.batchingColor,Z.instancing=D.instancing,Z.instancingColor=D.instancingColor,Z.instancingMorph=D.instancingMorph,Z.skinning=D.skinning,Z.morphTargets=D.morphTargets,Z.morphNormals=D.morphNormals,Z.morphColors=D.morphColors,Z.morphTargetsCount=D.morphTargetsCount,Z.numClippingPlanes=D.numClippingPlanes,Z.numIntersection=D.numClipIntersection,Z.vertexAlphas=D.vertexAlphas,Z.vertexTangents=D.vertexTangents,Z.toneMapping=D.toneMapping}function eu(_,D,Z,$,q){D.isScene!==!0&&(D=it),qe.resetTextureUnits();let ye=D.fog,Pe=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?D.environment:null,Me=V===null?C.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:lt.workingColorSpace,Re=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,ze=E.get($.envMap||Pe,Re),$e=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ot=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ne=!!Z.morphAttributes.position,rt=!!Z.morphAttributes.normal,Lt=!!Z.morphAttributes.color,bt=qn;$.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(bt=C.toneMapping);let xt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,$t=xt!==void 0?xt.length:0,ke=Be.get($),Kt=S.state.lights;if(ie===!0&&(Ce===!0||_!==Q)){let St=_===Q&&$.id===U;K.setState($,_,St)}let ft=!1,Ci=!1;$.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==Kt.state.version||q.isBatchedMesh&&ke.batching===!1||!q.isBatchedMesh&&ke.batching===!0||q.isBatchedMesh&&ke.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&ke.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&ke.instancing===!1||!q.isInstancedMesh&&ke.instancing===!0||q.isSkinnedMesh&&ke.skinning===!1||!q.isSkinnedMesh&&ke.skinning===!0||q.isInstancedMesh&&ke.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ke.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ke.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ke.instancingMorph===!1&&q.morphTexture!==null||ke.envMap!==ze||$.fog===!0&&ke.fog!==ye||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==K.numPlanes||ke.numIntersection!==K.numIntersection)||ke.vertexAlphas!==$e||ke.vertexTangents!==ot||ke.morphTargets!==Ne||ke.morphNormals!==rt||ke.morphColors!==Lt||ke.morphTargetsCount!==$t||ke.numLightProbeGrids!==fh(S.state.lightProbeGridArray)?ft=!0:(ke.outputColorSpace!==Me||ke.toneMapping!==bt)&&(Ci=!0):(ft=!0,ke.__version=$.version);let Wt=ke.currentProgram;(ft===!0||Ci===!0)&&(Wt=Ci===!0?jf($,D,q,Me,bt):Gs($,D,q),B&&$.isNodeMaterial&&B.onUpdateProgram($,Wt,ke));let sa=!1,di=!1,Li=!1,ht=Wt.getUniforms(),Bt=ke.uniforms;if(ge.useProgram(Wt.program)&&(sa=!0,di=!0,Li=!0),$.id!==U&&(U=$.id,di=!0),sa||Q!==_){ge.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),ht.setValue(N,"projectionMatrix",_.projectionMatrix),ht.setValue(N,"viewMatrix",_.matrixWorldInverse);let Ut=ht.map.cameraPosition;Ut!==void 0&&Ut.setValue(N,Qe.setFromMatrixPosition(_.matrixWorld)),gt.logarithmicDepthBuffer&&ht.setValue(N,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ht.setValue(N,"isOrthographic",_.isOrthographicCamera===!0),Q!==_&&(Q=_,di=!0,Li=!0)}if(ke.needsLights&&(Kt.state.sunShadowMap.length>0&&ht.setValue(N,"sunShadowMap",Kt.state.sunShadowMap,qe),Kt.state.directionalShadowMap.length>0&&ht.setValue(N,"directionalShadowMap",Kt.state.directionalShadowMap,qe),Kt.state.spotShadowMap.length>0&&ht.setValue(N,"spotShadowMap",Kt.state.spotShadowMap,qe),Kt.state.pointShadowMap.length>0&&ht.setValue(N,"pointShadowMap",Kt.state.pointShadowMap,qe)),q.isSkinnedMesh){ht.setOptional(N,q,"bindMatrix"),ht.setOptional(N,q,"bindMatrixInverse");let St=q.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),ht.setValue(N,"boneTexture",St.boneTexture,qe))}q.isBatchedMesh&&(ht.setOptional(N,q,"batchingTexture"),ht.setValue(N,"batchingTexture",q._matricesTexture,qe),ht.setOptional(N,q,"batchingIdTexture"),ht.setValue(N,"batchingIdTexture",q._indirectTexture,qe),ht.setOptional(N,q,"batchingColorTexture"),q._colorsTexture!==null&&ht.setValue(N,"batchingColorTexture",q._colorsTexture,qe));let wn=Z.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&P.update(q,Z,Wt),(di||ke.receiveShadow!==q.receiveShadow)&&(ke.receiveShadow=q.receiveShadow,ht.setValue(N,"receiveShadow",q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&D.environment!==null&&(Bt.envMapIntensity.value=D.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=f2()),di){if(ht.setValue(N,"toneMappingExposure",C.toneMappingExposure),ke.needsLights&&tu(Bt,Li),ye&&$.fog===!0&&xe.refreshFogUniforms(Bt,ye),xe.refreshMaterialUniforms(Bt,$,re,De,S.state.transmissionRenderTarget[_.id]),ke.needsLights&&ke.numLightProbeGrids>0){let St=w,Ut=0;for(let Nn of S.state.lightProbeGridArray)Nn.texture!==null&&(St.textures[Ut]=Nn.texture,St.min[Ut]=Nn.boundingBox.min,St.max[Ut]=Nn.boundingBox.max,St.resolution[Ut]=Nn.resolution,St.intensity[Ut]=Nn.intensity,Ut++);for(let Nn in St)St[Nn].length=Ut;Bt.probesSH.value=St.textures,Bt.probesMin.value=St.min,Bt.probesMax.value=St.max,Bt.probesResolution.value=St.resolution,Bt.probesIntensity.value=St.intensity}Fs.upload(N,uh(ke),Bt,qe)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Fs.upload(N,uh(ke),Bt,qe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ht.setValue(N,"center",q.center),ht.setValue(N,"modelViewMatrix",q.modelViewMatrix),ht.setValue(N,"normalMatrix",q.normalMatrix),ht.setValue(N,"modelMatrix",q.matrixWorld),$.uniformsGroups!==void 0){let St=$.uniformsGroups;for(let Ut=0,Nn=St.length;Ut<Nn;Ut++){let gh=St[Ut];Se.update(gh,Wt),Se.bind(gh,Wt)}}return Wt}function tu(_,D){_.ambientLightColor.needsUpdate=D,_.sunLights.needsUpdate=D,_.sunLightShadows.needsUpdate=D,_.directionalLights.needsUpdate=D,_.directionalLightShadows.needsUpdate=D,_.pointLights.needsUpdate=D,_.pointLightShadows.needsUpdate=D,_.spotLights.needsUpdate=D,_.spotLightShadows.needsUpdate=D,_.rectAreaLights.needsUpdate=D,_.hemisphereLights.needsUpdate=D}function nu(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(_,D,Z){let $=Be.get(_);$.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Be.get(_.texture).__webglTexture=D,Be.get(_.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Z,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,D){let Z=Be.get(_);Z.__webglFramebuffer=D,Z.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(_,D=0,Z=0){V=_,O=D,L=Z;let $=null,q=!1,ye=!1;if(_){let Me=Be.get(_);if(Me.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(N.FRAMEBUFFER,Me.__webglFramebuffer),te.copy(_.viewport),me.copy(_.scissor),Oe=_.scissorTest,ge.viewport(te),ge.scissor(me),ge.setScissorTest(Oe),U=-1;return}else if(Me.__webglFramebuffer===void 0)qe.setupRenderTarget(_);else if(Me.__hasExternalTextures)qe.rebindTextures(_,Be.get(_.texture).__webglTexture,Be.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let $e=_.depthTexture;if(Me.__boundDepthTexture!==$e){if($e!==null&&Be.has($e)&&(_.width!==$e.image.width||_.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(_)}}let Re=_.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(ye=!0);let ze=Be.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(ze[D])?$=ze[D][Z]:$=ze[D],q=!0):_.samples>0&&qe.useMultisampledRTT(_)===!1?$=Be.get(_).__webglMultisampledFramebuffer:Array.isArray(ze)?$=ze[Z]:$=ze,te.copy(_.viewport),me.copy(_.scissor),Oe=_.scissorTest}else te.copy(Le).multiplyScalar(re).round(),me.copy(Ye).multiplyScalar(re).round(),Oe=ce;if(Z!==0&&($=k),ge.bindFramebuffer(N.FRAMEBUFFER,$)&&ge.drawBuffers(_,$),ge.viewport(te),ge.scissor(me),ge.setScissorTest(Oe),q){let Me=Be.get(_.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,Me.__webglTexture,Z)}else if(ye){let Me=D;for(let Re=0;Re<_.textures.length;Re++){let ze=Be.get(_.textures[Re]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Re,ze.__webglTexture,Z,Me)}}else if(_!==null&&Z!==0){let Me=Be.get(_.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Me.__webglTexture,Z)}U=-1};function mh(_){let D=Be.get(_);return(D.__readFormat!==_.format||D.__readType!==_.type)&&(D.__readFormat=_.format,D.__readType=_.type,D.__formatReadable=gt.textureFormatReadable(_.format),D.__typeReadable=gt.textureTypeReadable(_.type)),D}this.readRenderTargetPixels=function(_,D,Z,$,q,ye,Pe,Me=0){if(!(_&&_.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Be.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Pe!==void 0&&(Re=Re[Pe]),Array.isArray(Re)&&(Re=Re[0]),Re){let ze=ge.getBoundFramebuffer(N.READ_FRAMEBUFFER);ge.bindFramebuffer(N.READ_FRAMEBUFFER,Re);try{let $e=_.textures[Me],ot=$e.format,Ne=$e.type;_.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Me);let rt=mh($e);if(rt.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=_.width-$&&Z>=0&&Z<=_.height-q&&N.readPixels(D,Z,$,q,fe.convert(ot),fe.convert(Ne),ye)}finally{ge.bindFramebuffer(N.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(_,D,Z,$,q,ye,Pe,Me=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Be.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Pe!==void 0&&(Re=Re[Pe]),Array.isArray(Re)&&(Re=Re[0]),Re)if(D>=0&&D<=_.width-$&&Z>=0&&Z<=_.height-q){let ze=ge.getBoundFramebuffer(N.READ_FRAMEBUFFER);ge.bindFramebuffer(N.READ_FRAMEBUFFER,Re);let $e=_.textures[Me],ot=$e.format,Ne=$e.type;_.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Me);let rt=mh($e);if(rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Lt),N.bufferData(N.PIXEL_PACK_BUFFER,ye.byteLength,N.STREAM_READ),N.readPixels(D,Z,$,q,fe.convert(ot),fe.convert(Ne),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(N.READ_FRAMEBUFFER,ze);let bt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Wd(N,bt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Lt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ye),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Lt),N.deleteSync(bt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,D=null,Z=0){let $=Math.pow(2,-Z),q=Math.floor(_.image.width*$),ye=Math.floor(_.image.height*$),Pe=D!==null?D.x:0,Me=D!==null?D.y:0;qe.setTexture2D(_,0),ge.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,Z,0,0,Pe,Me,q,ye),ge.unbindTexture()},this.copyTextureToTexture=function(_,D,Z=null,$=null,q=0,ye=0){let Pe,Me,Re,ze,$e,ot,Ne,rt,Lt,bt=_.isCompressedTexture?_.mipmaps[ye]:_.image;if(Z!==null)Pe=Z.max.x-Z.min.x,Me=Z.max.y-Z.min.y,Re=Z.isBox3?Z.max.z-Z.min.z:1,ze=Z.min.x,$e=Z.min.y,ot=Z.isBox3?Z.min.z:0;else{let ht=Math.pow(2,-q);Pe=Math.floor(_.width*ht),Me=Math.floor(_.height*ht),_.isDataArrayTexture?Re=bt.depth:_.isData3DTexture?Re=Math.floor(bt.depth*ht):Re=1,ze=0,$e=0,ot=0}$!==null?(Ne=$.x,rt=$.y,Lt=$.z):(Ne=0,rt=0,Lt=0);let xt=fe.convert(D.format),$t=fe.convert(D.type),ke;D.isData3DTexture?(qe.setTexture3D(D,0),ke=N.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(qe.setTexture2DArray(D,0),ke=N.TEXTURE_2D_ARRAY):(qe.setTexture2D(D,0),ke=N.TEXTURE_2D),ge.activeTexture(N.TEXTURE0),ge.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),ge.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ge.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let Kt=ge.getParameter(N.UNPACK_ROW_LENGTH),ft=ge.getParameter(N.UNPACK_IMAGE_HEIGHT),Ci=ge.getParameter(N.UNPACK_SKIP_PIXELS),Wt=ge.getParameter(N.UNPACK_SKIP_ROWS),sa=ge.getParameter(N.UNPACK_SKIP_IMAGES);ge.pixelStorei(N.UNPACK_ROW_LENGTH,bt.width),ge.pixelStorei(N.UNPACK_IMAGE_HEIGHT,bt.height),ge.pixelStorei(N.UNPACK_SKIP_PIXELS,ze),ge.pixelStorei(N.UNPACK_SKIP_ROWS,$e),ge.pixelStorei(N.UNPACK_SKIP_IMAGES,ot);let di=_.isDataArrayTexture||_.isData3DTexture,Li=D.isDataArrayTexture||D.isData3DTexture;if(_.isDepthTexture){let ht=Be.get(_),Bt=Be.get(D),wn=Be.get(ht.__renderTarget),St=Be.get(Bt.__renderTarget);ge.bindFramebuffer(N.READ_FRAMEBUFFER,wn.__webglFramebuffer),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Ut=0;Ut<Re;Ut++)di&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Be.get(_).__webglTexture,q,ot+Ut),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Be.get(D).__webglTexture,ye,Lt+Ut)),N.blitFramebuffer(ze,$e,ze+Pe,$e+Me,Ne,rt,Ne+Pe,rt+Me,N.DEPTH_BUFFER_BIT,N.NEAREST);ge.bindFramebuffer(N.READ_FRAMEBUFFER,null),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(q!==0||_.isRenderTargetTexture||Be.has(_)){let ht=Be.get(_),Bt=Be.get(D);ge.bindFramebuffer(N.READ_FRAMEBUFFER,H),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,I);for(let wn=0;wn<Re;wn++)di?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ht.__webglTexture,q,ot+wn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ht.__webglTexture,q),Li?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Bt.__webglTexture,ye,Lt+wn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Bt.__webglTexture,ye),q!==0?N.blitFramebuffer(ze,$e,ze+Pe,$e+Me,Ne,rt,Ne+Pe,rt+Me,N.COLOR_BUFFER_BIT,N.NEAREST):Li?N.copyTexSubImage3D(ke,ye,Ne,rt,Lt+wn,ze,$e,Pe,Me):N.copyTexSubImage2D(ke,ye,Ne,rt,ze,$e,Pe,Me);ge.bindFramebuffer(N.READ_FRAMEBUFFER,null),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Li?_.isDataTexture||_.isData3DTexture?N.texSubImage3D(ke,ye,Ne,rt,Lt,Pe,Me,Re,xt,$t,bt.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(ke,ye,Ne,rt,Lt,bt.width,bt.height,Re,xt,bt.data):N.texSubImage3D(ke,ye,Ne,rt,Lt,Pe,Me,Re,xt,$t,bt):_.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ye,Ne,rt,Pe,Me,xt,$t,bt.data):_.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ye,Ne,rt,bt.width,bt.height,xt,bt.data):N.texSubImage2D(N.TEXTURE_2D,ye,Ne,rt,Pe,Me,xt,$t,bt);ge.pixelStorei(N.UNPACK_ROW_LENGTH,Kt),ge.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ft),ge.pixelStorei(N.UNPACK_SKIP_PIXELS,Ci),ge.pixelStorei(N.UNPACK_SKIP_ROWS,Wt),ge.pixelStorei(N.UNPACK_SKIP_IMAGES,sa),ye===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&N.generateMipmap(ke),ge.unbindTexture()},this.initRenderTarget=function(_){Be.get(_).__webglFramebuffer===void 0&&qe.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?qe.setTextureCube(_,0):_.isData3DTexture?qe.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?qe.setTexture2DArray(_,0):qe.setTexture2D(_,0),ge.unbindTexture()},this.resetState=function(){O=0,L=0,V=null,ge.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var Xr=new F;function yn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Xr.copy(e),Xr[n]=0,Xr.normalize();let c=.5*a/(a+o),h=1-Xr.angleTo(i)/l;return Math.sign(Xr[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Jt=class i extends rn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,c=new F,h=new F(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,v=new F,m=.5/a;for(let p=0,y=0;p<f.length;p+=3,y+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[p+0]=h.x*Math.sign(l.x)+c.x*r,f[p+1]=h.y*Math.sign(l.y)+c.y*r,f[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:v.set(1,0,0),u[y+0]=yn(v,c,"z","y",r,n),u[y+1]=1-yn(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),u[y+0]=1-yn(v,c,"z","y",r,n),u[y+1]=1-yn(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),u[y+0]=1-yn(v,c,"x","z",r,e),u[y+1]=yn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),u[y+0]=1-yn(v,c,"x","z",r,e),u[y+1]=1-yn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),u[y+0]=1-yn(v,c,"x","y",r,e),u[y+1]=1-yn(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),u[y+0]=yn(v,c,"x","y",r,e),u[y+1]=1-yn(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var ul=class extends Oi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new rn;e.deleteAttribute("uv");let t=new wt({side:Gt}),n=new wt,s=new Ln(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new It(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new xi(e,n,6),o=new Nt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new It(e,Hs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new It(e,Hs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new It(e,Hs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new It(e,Hs(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new It(e,Hs(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let u=new It(e,Hs(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Hs(i){return new Ar({color:0,emissive:16777215,emissiveIntensity:i})}var Yn={rot:"#e5402c",gelb:"#ffc12e",blau:"#2f86ea",gr\u00FCn:"#2fae5c",wei\u00DF:"#f7f3e6",lila:"#9a5cd0"},pl={rot:'<path d="M20 5L36 34H4Z"/>',gelb:'<circle cx="20" cy="20" r="16"/>',blau:'<path d="M6 6h28v28H6Z"/>',gr\u00FCn:'<path d="M20 2l18 18-18 18L2 20Z"/>'},Df={Katze:'<path fill="#f0a143" d="M14 22L18 6 30 15H42L54 6 58 22Q64 50 36 56Q8 50 14 22Z"/><path d="M28 40q4 5 8 0q4 5 8 0M36 36v4M8 34l12 2M8 44l12-3M64 34l-12 2M64 44l-12-3"/><circle cx="26" cy="29" r="3" fill="#14181f"/><circle cx="46" cy="29" r="3" fill="#14181f"/>',Donut:'<circle cx="36" cy="32" r="25" fill="#e8b57a"/><path fill="#ef7fa7" d="M36 10c14 0 22 9 22 21s-5 10-8 15-7 3-14 6-10-3-16-5-6-8-6-16 8-21 22-21Z"/><circle cx="36" cy="32" r="8" fill="#fff"/><path d="M22 22l5 3M46 18l-3 5M52 34l-5 1M20 38l5-1M40 48l1-5M30 47l-1-4" stroke="#fff"/>',Krone:'<path fill="#f2c14b" d="M8 50L6 18 22 32 36 10 50 32 66 18 64 50Z"/><path d="M9 43h54"/><circle cx="36" cy="36" r="4" fill="#d2402b"/><circle cx="20" cy="38" r="3" fill="#3f7fd0"/><circle cx="52" cy="38" r="3" fill="#3f7fd0"/>'},th={lunten:'<path d="M8 28q21-16 42 0t42 0M8 50q21 16 42 0t42 0M8 72q21-16 42 0t42 0"/>',krakel:'<path d="M52 47a6 6 0 0 1 8 7a13 13 0 0 1-24 3a21 21 0 0 1 17-30a28 28 0 0 1 30 28a34 34 0 0 1-68 2q-1-10-8-14M38 90v8M64 90v8"/>',hoer:'<path d="M12 18h56v36H40L26 68V54H12Z"/><path d="M78 36h12v32H78v12L64 68H50"/>',flug:'<path d="M10 88Q24 22 66 24" stroke-dasharray="9 9"/><path d="M76 6l5 15 15 5-15 5-5 15-5-15-15-5 15-5Z" fill="currentColor"/>',frosch:'<path d="M16 74Q4 48 24 42Q18 18 36 20Q48 22 46 36h8Q52 22 64 20Q82 18 76 42Q96 48 84 74Q50 92 16 74Z"/><circle cx="35" cy="32" r="3" fill="currentColor"/><circle cx="65" cy="32" r="3" fill="currentColor"/><path d="M32 58q18 14 36 0"/>',knopf:'<ellipse cx="50" cy="66" rx="42" ry="16"/><path d="M20 60V42q0-16 30-16t30 16v18q0 14-30 14T20 60Z"/><ellipse cx="50" cy="41" rx="30" ry="12"/>',heuler:'<path d="M10 38h16L54 16v68L26 62H10Z"/><path d="M66 36q10 14 0 28M78 26q18 24 0 48"/>'},Qr=(i,e="")=>`<svg class="zeichen ${e}" viewBox="0 0 100 100" aria-hidden="true">${th[i]}</svg>`,Yr=i=>`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`,Jr=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),mt=i=>{let e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstElementChild};var Yi=3.7,ci=2.56,Jn=1.6,nn=1.1,gl=.08,p2=i=>(i-1)*(nn+gl),m2=i=>(.5-i)*(nn+gl),Nf={2:[3,5],3:[3,5,7],4:[0,5,6,10],5:[0,3,5,6,10],6:[0,3,4,5,6,10],7:[0,2,3,5,6,8,10]},Ji=Math.PI*2;function ih(i,e,t){let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d"),i,e),n}function on(i,e,t){let n=new Bi(ih(i,e,t));return n.colorSpace=Ht,n.anisotropy=4,n}var nh=(i,e,t,n,s,r)=>{i.beginPath(),i.roundRect(e,t,n,s,r)};function ln(i,e,t,n,s,r,a="Titel",o){i.font=`${a==="Titel"?800:600} ${s}px ${a}, "Arial Narrow", sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillStyle=r,i.fillText(e,t,n,o)}function Uf(i,e,t,n,s,r,a=5){let o=document.createElementNS("http://www.w3.org/2000/svg","svg");o.innerHTML=th[e],i.save(),i.translate(t-s/2,n-s/2),i.scale(s/100,s/100),i.strokeStyle=i.fillStyle=r,i.lineWidth=a,i.lineCap=i.lineJoin="round";for(let l of o.children){let c=f=>Number(l.getAttribute(f)),h;l.tagName==="path"?h=new Path2D(l.getAttribute("d")):(h=new Path2D,h.ellipse(c("cx"),c("cy"),c("r")||c("rx"),c("r")||c("ry"),0,0,Ji)),i.setLineDash((l.getAttribute("stroke-dasharray")||"").split(" ").filter(Boolean).map(Number)),l.getAttribute("fill")==="currentColor"&&i.fill(h),i.stroke(h)}i.restore()}function Ff(i,e,t,n=40,s="#f3b51d",r="#17191f"){i.fillStyle=s,i.fillRect(0,0,e,t),i.fillStyle=r;for(let a=-t;a<e+t;a+=n*2)i.beginPath(),i.moveTo(a,t),i.lineTo(a+t,0),i.lineTo(a+t+n,0),i.lineTo(a+n,t),i.fill()}function ml(i,e,t,n,s){let r=ct.zufall(n*7);for(let a=0;a<n;a++){i.strokeStyle=r()<.5?`rgba(255,255,255,${s*r()})`:`rgba(0,0,0,${s*r()})`,i.lineWidth=.6+r();let o=r()*e,l=r()*t,c=r()*.5-.25,h=10+r()*e*.25;i.beginPath(),i.moveTo(o,l),i.lineTo(o+Math.cos(c)*h,l+Math.sin(c)*h),i.stroke()}}var g2=["abcdef","bc","abged","abgcd","fgbc","afgcd","afgedc","abc","abcdefg","abcdfg"],x2={a:[0,0,1,0],b:[1,0,1,1],c:[1,1,1,2],d:[0,2,1,2],e:[0,1,0,2],f:[0,0,0,1],g:[0,1,1,1]};function v2(i,e,t,n,s){i.fillStyle="#080405",i.fillRect(0,0,e,t);let r=`${Math.floor(n/60)}${String(n%60).padStart(2,"0")}`.padStart(4," "),a=s?"#ff3a22":"#ff7a1c",o=e*.15,l=t*.33,c=t*.17,h=[.07,.29,.56,.78];i.lineCap="round",i.lineWidth=e*.028;let f=(d,u,g)=>{let[v,m,p,y]=x2[u],T=(x,M)=>d+x*o+(2-M)*l*.06,w=e*.02,A=Math.sign(p-v)*w,S=Math.sign(y-m)*w;i.strokeStyle=g?a:"rgba(255,110,40,.07)",i.shadowColor=a,i.shadowBlur=g?e*.035:0,i.beginPath(),i.moveTo(T(v,m)+A,c+m*l+S),i.lineTo(T(p,y)-A,c+y*l-S),i.stroke()};[...r].forEach((d,u)=>{for(let g of"abcdefg")f(e*h[u],g,d!==" "&&g2[d].includes(g))}),i.shadowBlur=e*.03,i.fillStyle=a;for(let d of[.38,.64])i.beginPath(),i.arc(e*.51,t*d,e*.017,0,Ji),i.fill();i.shadowBlur=0}var xl=class{constructor(e,{leinwand:t=!1}={}){this.leinwand=t,this.flaeche=e,this.uhren=[],this.anim=new Set,this.zeit=0,this.lebt=!0,this.yaw=this.zielYaw=-.5,this.pitch=this.zielPitch=.22,this.schwung=0,this.selbst=0,this.lage={x:0,y:0,s:1},this.zielLage={x:0,y:0,s:1},this.nah=0,this.zielNah=0,this.nahPlatz=0,this.wackel=0,this.rest=1;let n=this.r=new hl({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.toneMapping=Nr,n.toneMappingExposure=1.02,t&&(n.shadowMap.enabled=!0,n.shadowMap.type=$i);let s=this.szene=new Oi,r=new zs(n);this.umgebung=r.fromScene(new ul,.04),s.environment=this.umgebung.texture,s.environmentIntensity=.4,r.dispose(),this.kam=new Xt(30,1,.1,60),s.add(new Cr("#a9c4ff","#2a1a14",.45));let a=new kr("#fff0d8",2.5);a.position.set(3.5,5.5,6),s.add(a),t&&(a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:2,far:16}),a.shadow.bias=-6e-4,a.shadow.normalBias=.02,a.shadow.radius=3);let o=new Ln("#4f8dff",26,14);o.position.set(-5,1.5,1.5),s.add(o);let l=new Ln("#ff3f8a",5,6);l.position.set(4.5,-1.5,-2.5),s.add(l),this.traeger=new Ft,this.kipp=new Ft,this.bombe=new Ft,this.traeger.add(this.kipp),this.kipp.add(this.bombe),s.add(this.traeger),this.stoffe(),this.koerper(),this.aufsatz(),this.funken(),t&&this.podest(),this.groesse(),this.beob=new ResizeObserver(()=>this.groesse()),this.beob.observe(e.parentElement),this.letzte=performance.now();let c=h=>{this.lebt&&(this.raf=requestAnimationFrame(c),this.bild(h))};this.raf=requestAnimationFrame(c)}stoffe(){let e=on(256,256,(n,s,r)=>{n.fillStyle="#8d8d8d",n.fillRect(0,0,s,r);let a=ct.zufall(3);for(let o=0;o<2600;o++){let l=90+a()*110|0;n.fillStyle=`rgba(${l},${l},${l},.35)`,n.beginPath(),n.arc(a()*s,a()*r,1+a()*3.2,0,Ji),n.fill()}});e.colorSpace=Dn,e.wrapS=e.wrapT=zi,e.repeat.set(2,2);let t=n=>new wt(n);this.m={lack:t({color:"#7c1f22",metalness:.55,roughness:.62,roughnessMap:e,bumpMap:e,bumpScale:.7}),stahl:t({color:"#aab4c2",metalness:.95,roughness:.34,roughnessMap:e}),dunkel:t({color:"#1b2030",metalness:.75,roughness:.5}),messing:t({color:"#e0a83c",metalness:1,roughness:.27}),schwarz:t({color:"#0b0d13",metalness:.2,roughness:.75}),gummi:t({color:"#15171d",metalness:0,roughness:.55}),glas:new Er({color:"#dff0ff",metalness:0,roughness:.06,transparent:!0,opacity:.22,clearcoat:1,depthWrite:!1})}}netz(e,t,n=0,s=0,r=0,a=this.bombe){let o=new It(e,t);return o.position.set(n,s,r),this.leinwand&&(o.castShadow=!0,o.receiveShadow=!0),a.add(o),o}koerper(){let e=this.m;this.netz(new Jt(Yi,ci,Jn,4,.13),e.lack);let t=new Jt(Yi-.3,.1,.1,2,.03),n=new Jt(.1,ci-.3,.1,2,.03),s=new Jt(.1,.1,Jn-.3,2,.03),r=new Jt(.3,.3,.3,4,.07);for(let f of[-1,1])for(let d of[-1,1]){this.netz(t,e.stahl,0,f*(ci/2-.03),d*(Jn/2-.03)),this.netz(n,e.stahl,f*(Yi/2-.03),0,d*(Jn/2-.03)),this.netz(s,e.stahl,f*(Yi/2-.03),d*(ci/2-.03),0);for(let u of[-1,1])this.netz(r,e.messing,f*(Yi/2-.09),d*(ci/2-.09),u*(Jn/2-.09))}let a=[];for(let f of[-1,1])for(let d=0;d<4;d++)for(let u=0;u<3;u++)a.push([(d-1.5)*(nn+gl),(u-1)*(nn+gl),f*(Jn/2+.012),"z"]);for(let f of[-1,1])for(let d of[-1,1])for(let u of[-1,1])a.push([f*(Yi/2+.012),d*(ci/2-.3),u*(Jn/2-.2),"x"]);let o=new Vt(.036,.042,.03,10),l=new xi(o,e.stahl,a.length),c=new Nt;a.forEach(([f,d,u,g],v)=>{c.position.set(f,d,u),c.rotation.set(g==="z"?Math.PI/2:0,0,g==="x"?Math.PI/2:0),c.updateMatrix(),l.setMatrixAt(v,c.matrix)}),this.bombe.add(l);for(let f of[-1,1])for(let d of[-1,1])this.netz(new Vt(.15,.18,.12,20),e.gummi,f*1.45,-ci/2-.05,d*.5);let h=this.netz(new tn(1.9,.66),new wt({map:on(768,256,(f,d,u)=>{f.fillStyle="#e9dfc4",f.fillRect(0,0,d,u),ln(f,"Bitte nicht umdrehen",d/2,u*.36,78,"#1a1d26"),ln(f,"Sie haben sie umgedreht, oder?",d/2,u*.7,44,"#8f2420","Eng")}),roughness:.8}),0,-ci/2-.006,0);h.rotation.x=Math.PI/2,this.wechsel=new Ft,this.bombe.add(this.wechsel)}aufsatz(){let e=this.m,t=ci/2,n=(f,d,u)=>new wt({roughness:.6,map:on(512,256,(g,v,m)=>{g.fillStyle=f,g.fillRect(0,0,v,m),g.fillStyle=d,g.fillRect(0,0,v,18),g.fillRect(0,m-18,v,18);for(let p of[v*.25,v*.75])g.save(),g.translate(p,m/2),g.rotate(Math.PI/2),ln(g,u,0,0,74,d,"Titel",m*.8),g.restore()})}),s=n("#c3202b","#ffd36a","WUMMS"),r=new wt({color:"#e9d9b0",roughness:.85}),a=new Vt(.17,.17,1.5,24),o=new Ft;o.position.set(-.72,t+.2,0),this.bombe.add(o);for(let[f,d]of[[0,-.36],[0,0],[0,.36],[.31,-.18],[.31,.18]]){let u=this.netz(a,[s,r,r],0,f,d,o);u.rotation.z=Math.PI/2,u.rotation.x=f*9+d*5}for(let f of[-.42,.42]){let d=new bi([[0,-.18,-.55],[0,.12,-.56],[0,.47,-.3],[0,.51,0],[0,.47,.3],[0,.12,.56],[0,-.18,.55]].map(u=>new F(...u)));this.netz(new Gi(d,30,.035,8),e.gummi,f,0,0,o)}this.raketen=[],[["#2f86ea","#f4f0e2","JENA",.55,-.2,.95],["#f4f0e2","#d8262f","2027",1,.22,1.15],["#2fae5c","#ffe08a","ZISCH",1.42,-.18,.85]].forEach(([f,d,u,g,v,m])=>{this.netz(new Vt(.2,.22,.36,24),e.dunkel,g,t+.18,v),this.netz(new Cs(.2,.025,8,28),e.messing,g,t+.36,v).rotation.x=Math.PI/2;let p=new Ft;p.position.set(g,t+.24,v),this.bombe.add(p),this.netz(new Vt(.15,.15,m,24),[n(f,d,u),r,r],0,m/2,0,p),this.netz(new gr(.2,.36,24),new wt({color:d,roughness:.45,metalness:.1}),0,m+.18,0,p),this.raketen.push(p),p.userData.heim=p.position.clone()});let l=(f,d)=>this.netz(new Gi(new bi(d.map(u=>new F(...u))),40,.032,8),new wt({color:f,roughness:.38})),c=Jn/2;l("#ffc12e",[[.02,t+.2,.3],[.2,t+.42,.5],[.32,t+.2,c+.04],[.3,t-.02,c+.09],[.3,t-.16,c+.02]]),l("#2f86ea",[[.02,t+.18,.05],[.24,t+.5,.35],[.16,t+.22,c+.05],[.14,t,c+.1],[.16,t-.16,c+.02]]),l("#2fae5c",[[1.42,t+.06,-.3],[1.5,t+.2,-.62],[1.5,t+.06,-c-.06],[1.2,t-.02,-c-.09],[.9,t-.12,-c-.02]]),l("#e5402c",[[-1.46,t+.2,-.2],[-1.68,t+.34,-.36],[-1.76,t+.1,-c+.1],[-1.6,t,-c-.08],[-1.2,t-.12,-c-.02]]),l("#f7f3e6",[[-1.46,t+.2,.2],[-1.75,t+.36,.36],[-1.92,t+.05,.3],[-1.92,t-.12,.24],[-1.86,t-.24,.24]]),this.schnur=new bi([[-.72,t+.62,0],[-.78,t+.95,.05],[-.45,t+1.2,.12],[-.05,t+.98,.2],[-.2,t+.72,.34],[-.62,t+.86,.46],[-1,t+1.18,.36],[-1.42,t+1.3,.1],[-1.7,t+1.05,-.05]].map(f=>new F(...f)));let h=on(64,64,f=>{f.fillStyle="#d9c39a",f.fillRect(0,0,64,64),f.strokeStyle="#6b5433",f.lineWidth=9;for(let d=-64;d<128;d+=26)f.beginPath(),f.moveTo(d,64),f.lineTo(d+64,0),f.stroke()});h.wrapS=h.wrapT=zi,h.repeat.set(30,1),this.schnurN=160,this.lunte=this.netz(new Gi(this.schnur,this.schnurN,.042,8),new wt({map:h,roughness:.95})),this.glut=this.netz(new Rs(.06,12,8),new Cn({color:"#fff2b0"})),this.glut.castShadow=!1,this.glutLicht=new Ln("#ff9a2e",0,5),this.bombe.add(this.glutLicht)}schein(){return this._schein??=on(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"#fff"),t.addColorStop(.25,"rgba(255,255,255,.8)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64)})}punkte(e,t,n){let s=new Qt;s.setAttribute("position",new sn(new Float32Array(e*3).fill(999),3)),s.setAttribute("color",new sn(new Float32Array(e*3),3));let r=new fr(s,new Ss({size:t,map:this.schein(),vertexColors:!0,transparent:!0,blending:Ds,depthWrite:!1}));return r.frustumCulled=!1,n.add(r),{p:r,t:Array.from({length:e},()=>({l:0})),i:0}}funken(){this.fk=this.punkte(this.leinwand?90:40,.09,this.bombe),this.brennt=!1}podest(){let e=new Ft;e.position.y=-2.35,this.szene.add(e),this.podestG=e;let t=this.netz(new Vt(2.7,2.9,.22,72),new wt({color:"#0c1228",metalness:.55,roughness:.5,envMapIntensity:.25}),0,0,0,e);t.castShadow=!1,this.ring=this.netz(new Cs(2.62,.035,10,96),new Cn({color:"#ffc53d"}),0,.12,0,e),this.ring.rotation.x=Math.PI/2,this.ring.castShadow=!1;let n=this.netz(new Vt(1.5,2.4,1.5,48,1,!0),new Cn({transparent:!0,opacity:.16,side:_n,depthWrite:!1,blending:Ds,map:on(8,128,(s,r,a)=>{let o=s.createLinearGradient(0,0,0,a);o.addColorStop(0,"#000"),o.addColorStop(1,"#ffb43b"),s.fillStyle=o,s.fillRect(0,0,r,a)})}),0,.85,0,e);n.castShadow=n.receiveShadow=!1}runde(e){this.leere(),this.typen=e.typen;let t=this.m;this.module=[],this.ziele=[];let n=Nf[e.typen.length]||Nf[7],s=new Set([1,...n]),r=(()=>{let l=nn/2,c=nn/2-.09,h=new Es,f=new Hi;return h.moveTo(-l,-l),h.lineTo(l,-l),h.lineTo(l,l),h.lineTo(-l,l),h.closePath(),f.moveTo(-c,-c),f.lineTo(-c,c),f.lineTo(c,c),f.lineTo(c,-c),f.closePath(),h.holes.push(f),new Tr(h,{depth:.09,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2})})();this.platzGruppe=l=>{let c=new Ft,h=l>5,f=l%6;return c.position.set((h?-1:1)*p2(f%3),m2(Math.floor(f/3)),(h?-1:1)*(Jn/2)),c.rotation.y=h?Math.PI:0,this.wechsel.add(c),c},this.bauUhr(this.platzGruppe(1),r,e.fehler||0),e.typen.forEach((l,c)=>{let h=this.platzGruppe(n[c]),f=ct.module.find(g=>g.id===l),d={i:c,typ:l,platz:n[c],g:h,fertig:!1,klappen:[]};this.netz(r,t.stahl,0,0,0,h),d.led=this.netz(new Rs(.042,14,10),new wt({color:"#3a0d0a",emissive:"#ff3a22",emissiveIntensity:1.4,roughness:.3}),nn/2-.045,nn/2-.045,.1,h),d.led.castShadow=!1;let u=nn-.18;if(this.leinwand){d.innen=this.netz(new tn(u,u),new wt({color:"#0b120e",emissive:"#ffffff",emissiveIntensity:0,emissiveMap:this.gutTextur(),roughness:.6}),0,0,.012,h);let g=ih(512,512,(v,m,p)=>this.maleKlappe(v,m,p,l,f));for(let v of[-1,1]){let m=new Ft;m.position.set(v*u/2,0,.07),h.add(m);let p=new Bi(g);p.colorSpace=Ht,p.anisotropy=4,p.repeat.set(.5,1),p.offset.set(v<0?0:.5,0);let y=new wt({map:p,metalness:.7,roughness:.42,bumpMap:p,bumpScale:.8});this.netz(new rn(u/2-.006,u,.035),[t.stahl,t.stahl,t.stahl,t.stahl,y,t.stahl],-v*u/4,0,0,m),d.klappen.push({angel:m,s:v})}}else{d.tafel=new wt({map:on(384,384,(v,m,p)=>this.maleTafel(v,m,p,l,f,!1)),roughness:.42,metalness:.25,emissive:"#ffffff",emissiveIntensity:.22}),d.tafel.emissiveMap=d.tafel.map;let g=this.netz(new rn(u,u,.05),[t.dunkel,t.dunkel,t.dunkel,t.dunkel,d.tafel,t.dunkel],0,0,.035,h);g.userData.i=c,this.ziele.push(g)}this.module.push(d)});let a=[this.dekoGitter,this.dekoSchild,this.dekoStreifen],o=0;for(let l=0;l<12;l++)if(!s.has(l)){let c=this.platzGruppe(l);a[(o+++l)%3].call(this,c)}this.merkmale(e.M),e.fertig?.forEach((l,c)=>{l&&this.fertig(c,!0)})}leere(){this.wechsel.traverse(e=>{e.isMesh&&(e.geometry.dispose(),(Array.isArray(e.material)?e.material:[e.material]).forEach(t=>{Object.values(this.m).includes(t)||(t.map?.dispose(),t.dispose())}))}),this.wechsel.clear()}gutTextur(){return this._gut??=on(256,256,(e,t,n)=>{let s=e.createRadialGradient(t/2,n/2,10,t/2,n/2,t*.7);s.addColorStop(0,"#2fe07a"),s.addColorStop(1,"#06361c"),e.fillStyle=s,e.fillRect(0,0,t,n),e.strokeStyle="#f2fff6",e.lineWidth=30,e.lineCap=e.lineJoin="round",e.beginPath(),e.moveTo(66,134),e.lineTo(112,180),e.lineTo(194,78),e.stroke()})}maleKlappe(e,t,n,s,r){let a=e.createLinearGradient(0,0,t,n);a.addColorStop(0,"#9aa5b5"),a.addColorStop(.5,"#c6ced9"),a.addColorStop(1,"#818c9d"),e.fillStyle=a,e.fillRect(0,0,t,n),ml(e,t,n,90,.22),e.save(),e.beginPath(),e.rect(0,0,t,58),e.rect(0,n-58,t,58),e.clip(),Ff(e,t,n,34),e.restore(),Uf(e,s,t/2,n*.43,210,"#1b2233",6.5),ln(e,r.name,t/2,n*.755,74,"#1b2233","Titel",t*.9),e.fillStyle="rgba(0,0,0,.55)",e.fillRect(t/2-3,0,6,n)}maleTafel(e,t,n,s,r,a){let o=e.createLinearGradient(0,0,0,n);o.addColorStop(0,a?"#1c7a44":"#f8ecca"),o.addColorStop(1,a?"#0c3f22":"#dcc792"),e.fillStyle=o,e.fillRect(0,0,t,n);let l=a?"#dfffe9":"#1d2436";e.fillStyle=a?"#0a2f1a":"#1d2436",e.fillRect(0,0,t,84),ln(e,r.name,t/2,45,62,a?"#8ff0b2":"#ffc53d","Titel",t*.92),a?(e.strokeStyle=l,e.lineWidth=34,e.lineCap=e.lineJoin="round",e.beginPath(),e.moveTo(t*.27,n*.62),e.lineTo(t*.44,n*.77),e.lineTo(t*.74,n*.42),e.stroke()):Uf(e,s,t/2,n*.61,210,l,6)}bauUhr(e,t,n){let s=this.m;this.netz(t,s.messing,0,0,0,e),this.netz(new tn(nn-.16,nn-.16),s.schwarz,0,0,.01,e),this.uhrC=ih(384,224,()=>{}),this.uhrT=new Bi(this.uhrC),this.uhrT.colorSpace=Ht;let r=this.netz(new Jt(.88,.52,.06,3,.03),s.dunkel,0,.17,.04,e);r.castShadow=!1;let a=this.netz(new tn(.8,.46),new Cn({map:this.uhrT,toneMapped:!1}),0,.17,.0725,e);a.castShadow=!1,this.uhrLicht=new Ln("#ff6a1c",1.6,2.2),this.uhrLicht.position.set(0,.17,.5),e.add(this.uhrLicht),this.uhrS=-1,this.uhr(this.uhrWert??300),this.sicher=[0,1,2].map(o=>{let l=(o-1)*.29,c=new Ft;c.position.set(l,-.29,.08),e.add(c);for(let f of[-.13,.13])this.netz(new Vt(.072,.072,.08,18),s.messing,0,f,0,c);this.netz(new Vt(.06,.06,.2,18,1,!0),s.glas,0,0,0,c).castShadow=!1;let h=this.netz(new Vt(.014,.014,.2,8),new Cn({color:"#ffd98a"}),0,0,0,c);return h.castShadow=!1,{q:c,draht:h}}),this.fehler(n,!0)}dekoGitter(e){let t=this.m;this.netz(new Jt(nn-.05,nn-.05,.05,2,.02),t.dunkel,0,0,.02,e);let n=new Jt(.8,.055,.05,2,.02);for(let s=0;s<6;s++)this.netz(n,t.stahl,0,-.33+s*.132,.055,e).rotation.x=.5}dekoTafel(e,t){this.netz(new Jt(nn-.05,nn-.05,.05,2,.02),this.m.stahl,0,0,.02,e),this.netz(new tn(.9,.9),new wt({map:on(384,384,t),roughness:.55,metalness:.25}),0,0,.047,e).castShadow=!1}dekoSchild(e){this.dekoTafel(e,(t,n,s)=>{t.fillStyle="#f3b51d",t.fillRect(0,0,n,s),t.strokeStyle="#17191f",t.lineWidth=14,nh(t,14,14,n-28,s-28,26),t.stroke(),ln(t,"WUMMS",n/2,132,118,"#17191f","Titel",n*.82),ln(t,"3000",n/2,232,118,"#17191f"),ln(t,"nicht im Wohnzimmer",n/2,318,38,"#17191f","Eng"),ml(t,n,s,40,.3)})}dekoStreifen(e){this.dekoTafel(e,(t,n,s)=>{Ff(t,n,s,44),t.fillStyle="#e9dfc4",nh(t,40,120,n-80,144,10),t.fill(),ln(t,"Hier ist nichts",n/2,172,54,"#17191f"),ln(t,"Ehrlich.",n/2,226,38,"#8f2420","Eng"),ml(t,n,s,40,.3)})}merkmale(e){let t=this.m,n=h=>{let f=new Ft;return f.position.x=h*Yi/2,f.rotation.y=h*Math.PI/2,this.wechsel.add(f),f},s=n(1),r=n(-1);this.netz(new Jt(1.24,.6,.05,2,.02),t.messing,0,.64,.02,s),this.netz(new tn(1.16,.52),new wt({metalness:.35,roughness:.45,map:on(640,288,(h,f,d)=>{let u=h.createLinearGradient(0,0,f,d);u.addColorStop(0,"#dfe4ea"),u.addColorStop(.5,"#ffffff"),u.addColorStop(1,"#c9d0d8"),h.fillStyle=u,h.fillRect(0,0,f,d),ml(h,f,d,50,.16),ln(h,"SERIENNUMMER",f/2,52,46,"#8f2420","Eng"),ln(h,e.serie,f/2,176,176,"#11151f","Titel",f*.94)})}),0,.64,.05,s).castShadow=!1,ct.schilder.forEach((h,f)=>{let d=e.schilder[h],u=(f%2?1:-1)*.32,g=-.16-Math.floor(f/2)*.5;this.netz(new Jt(.6,.42,.09,3,.03),t.dunkel,u,g,.035,s);let v=on(256,170,(m,p,y)=>{if(m.fillStyle=d?"#ffcf4a":"#20242e",m.fillRect(0,0,p,y),d){let T=m.createRadialGradient(p/2,y/2,10,p/2,y/2,p*.6);T.addColorStop(0,"#fff6cf"),T.addColorStop(1,"rgba(255,190,40,0)"),m.fillStyle=T,m.fillRect(0,0,p,y)}ln(m,h,p/2,y/2+6,118,d?"#3a1d00":"#59606f","Titel",p*.88)});this.netz(new tn(.52,.345),d?new Cn({map:v,toneMapped:!1}):new wt({map:v,roughness:.3}),u,g,.083,s).castShadow=!1}),this.netz(new Jt(1.28,1.02,.06,3,.03),t.dunkel,0,.5,.01,r),this.netz(new tn(1.18,.92),t.schwarz,0,.5,.045,r).castShadow=!1;let a=new wt({roughness:.38,metalness:.45,map:on(256,256,(h,f,d)=>{h.fillStyle="#1b1d24",h.fillRect(0,0,f,d),h.fillStyle="#d98b22",h.fillRect(0,0,f,d*.3);for(let u of[.25,.75])h.save(),h.translate(f*u,d*.65),h.rotate(-Math.PI/2),ln(h,"ZAPP",0,0,54,"#ffc53d"),h.restore()})});for(let h=0;h<4;h++){let f=(h-1.5)*.28;for(let d of[.07,.93])this.netz(new Jt(.2,.05,.12,2,.015),t.stahl,f,d,.08,r);h>=e.batterien||(this.netz(new Vt(.115,.115,.7,24),[a,t.stahl,t.messing],f,.48,.13,r).rotation.y=-Math.PI/4,this.netz(new Vt(.045,.045,.07,16),t.stahl,f,.86,.13,r))}let o=new wt({transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}),l=this.netz(new tn(1.06,.92),o,0,-.62,.02,r);l.rotation.z=.09,l.castShadow=!1,l.visible=!1;let c=new Image;c.onload=()=>{this.lebt&&(o.map=on(720,620,(h,f,d)=>{h.lineJoin="round",h.fillStyle="#fff",nh(h,12,12,f-24,d-24,90),h.fill(),h.drawImage(c,60,40,f-120,(f-120)*62/72)}),o.needsUpdate=!0,l.visible=!0)},c.src="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="620" viewBox="0 0 72 62" fill="none" stroke="#14181f" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round">${Df[e.aufkleber]}</svg>`)}spiele(e,t,n){let s={t:0,dauer:e,f:t,fertig:n};return this.anim.add(s),t(0),s}uhr(e,t=e<=30){this.uhrWert=e,!(!this.uhrC||e===this.uhrS&&t===this.uhrE)&&(this.uhrS=e,this.uhrE=t,v2(this.uhrC.getContext("2d"),384,224,e,t),this.uhrT.needsUpdate=!0,this.uhrLicht&&(this.uhrLicht.color.set(t?"#ff2a12":"#ff6a1c"),this.uhrLicht.intensity=t?4:1.6))}fertig(e,t){let n=this.module?.[e];if(!(!n||n.fertig))if(n.fertig=!0,n.led.material.color.set("#0c3a1e"),n.led.material.emissive.set("#3dff8a"),n.led.material.emissiveIntensity=2.2,this.leinwand){let s=r=>{let a=t?1:r<.7?1.12*Math.sin(r/.7*Math.PI/2):1.12-.12*Math.sin((r-.7)/.3*Math.PI/2);n.klappen.forEach(({angel:o,s:l})=>{o.rotation.y=l*1.95*a}),n.innen.material.emissiveIntensity=1.25*Math.min(1,a)};t?s(1):this.spiele(.55,s)}else{let s=ct.module.find(r=>r.id===n.typ);n.tafel.map.dispose(),n.tafel.map=n.tafel.emissiveMap=on(384,384,(r,a,o)=>this.maleTafel(r,a,o,n.typ,s,!0)),n.tafel.needsUpdate=!0}}fehler(e,t){this.sicher?.forEach((n,s)=>{let r=s<e;r&&n.draht.visible&&!t&&(this.wackel=1,this.spritz()),n.draht.visible=!r})}spritz(){for(let e=0;e<24;e++)this.funke(this.fk,new F((e%3-1)*.29,.3,Jn/2+.15),2.6,.7,"#ffcf6a")}zuend(e,t=1){this.brennt=e,this.rest=Math.max(.02,Math.min(1,t));let n=Math.max(1,Math.round(this.rest*this.schnurN));this.lunte.geometry.setDrawRange(0,n*8*6),this.glut.visible=e,this.glutLicht.visible=e;let s=this.schnur.getPoint(n/this.schnurN);this.glut.position.copy(s),this.glutLicht.position.copy(s)}funke(e,t,n,s,r){let a=e.t[e.i=(e.i+1)%e.t.length],o=Math.random()*Ji,l=Math.random()*2-1,c=Math.sqrt(1-l*l),h=n*(.4+Math.random()*.6);Object.assign(a,{x:t.x,y:t.y,z:t.z,vx:Math.cos(o)*c*h,vy:l*h+n*.25,vz:Math.sin(o)*c*h,l:s,a:s,f:(this._f??=new Map).get(r)||(this._f.set(r,new Ze(r)),this._f.get(r))})}rechne(e,t,n,s=1){let r=e.p.geometry.attributes.position,a=e.p.geometry.attributes.color;e.t.forEach((o,l)=>{if(o.l<=0){o.l>-1&&(r.setXYZ(l,999,999,999),o.l=-1);return}o.l-=t,o.vy-=n*t;let c=Math.pow(s,t*60);o.vx*=c,o.vy*=c,o.vz*=c,o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t;let h=Math.max(0,o.l/o.a);r.setXYZ(l,o.x,o.y,o.z),a.setXYZ(l,o.f.r*h,o.f.g*h,o.f.b*h*h)}),r.needsUpdate=a.needsUpdate=!0}knall(){this.zuend(!1),this.traeger.visible=!1;let e=260,t=this.m,n=this.traeger.position.clone(),s=new xi(new rn(.24,.17,.025),new wt({color:"#fff",metalness:.6,roughness:.5}),e),r=new Nt,a=["#7c1f22","#aab4c2","#e0a83c","#c3202b","#1b2030","#f3b51d"],o=Array.from({length:e},(u,g)=>{s.setColorAt(g,new Ze(a[g%6]));let v=Math.random()*Ji,m=Math.random()*2-.8,p=3+Math.random()*9;return{p:new F((Math.random()-.5)*3,(Math.random()-.5)*2,(Math.random()-.5)*1.4).add(n),v:new F(Math.cos(v)*p*.8,m*p*.6+1.5,Math.sin(v)*p*.45-1),d:new F(Math.random()*9,Math.random()*9,Math.random()*9),s:.3+Math.random()**3*1.7}});s.frustumCulled=!1,this.szene.add(s);let l=this.punkte(700,1.7,this.szene),c=this.punkte(260,.16,this.szene),h=new Ln("#ffb04a",900,40);h.position.copy(n).z+=2,this.szene.add(h);for(let u=0;u<700;u++)this.funke(l,n,9,.6+Math.random()*1.3,["#ffb03a","#ff5a1a","#c92a0c","#ffe9a8"][u%4]);for(let u=0;u<260;u++)this.funke(c,n,13,1+Math.random()*2,"#ffc766");this.wackel=3;let f=0,d=5;this.knallTeile=[s,l.p,c.p,h],this.spiele(d,u=>{let g=Math.min(.05,(u-f)*d);f=u,g&&(h.intensity*=Math.pow(.9,g*60),this.rechne(l,g,-.6,.94),this.rechne(c,g,4,.985),o.forEach((v,m)=>{v.v.y-=6.5*g,v.p.addScaledVector(v.v,g),v.p.y<-2.15&&(v.p.y=-2.15,v.v.y*=-.35,v.v.x*=.7,v.v.z*=.7,v.d.multiplyScalar(.6)),r.position.copy(v.p),r.rotation.set(v.d.x*u*2,v.d.y*u*2,v.d.z*u*2),r.scale.setScalar(v.s),r.updateMatrix(),s.setMatrixAt(m,r.matrix)}),s.instanceMatrix.needsUpdate=!0)})}sieg(){this.zuend(!1),this.schweif=this.punkte(160,.22,this.bombe),this.raketen.forEach((e,t)=>setTimeout(()=>{if(!this.lebt||!this.schweif)return;let n=0;this.spiele(2.2,s=>{e.position.y=e.userData.heim.y+14*s*s;let r=e.position.clone();if(s>n&&s<.95)for(let a=0;a<3;a++)this.funke(this.schweif,r,.7,.8,"#ffd27a");n=s},()=>{e.visible=!1})},250+t*420))}ganz(){this.anim.clear(),this.traeger.visible=!0,this.knallTeile?.forEach(e=>this.szene.remove(e)),this.knallTeile=null,this.schweif&&(this.bombe.remove(this.schweif.p),this.schweif=null),this.raketen.forEach(e=>{e.position.copy(e.userData.heim),e.visible=!0}),this.wackel=0,this.nah=this.zielNah=0,this.zuend(!1,1)}dreh(e,t,n){this.zielYaw=e,this.zielPitch=Math.max(-1.25,Math.min(1.25,t)),n&&(this.yaw=this.zielYaw,this.pitch=this.zielPitch)}schieb(e,t){this.zielYaw+=e,this.dreh(this.zielYaw,this.zielPitch+t)}platz(e){return this.module[e].platz}schau(e,t){let n=this.platz(e)>5?Math.PI:0,s=Math.round((this.zielYaw-n)/Ji)*Ji+n;this.dreh(s,0),this.zielNah=t?1:0;let r=this.module[e].g.position;this.nahOrt=new F((n?-1:1)*r.x,r.y,0)}weg(){this.zielNah=0}treffer(e,t){let n=this.flaeche.getBoundingClientRect(),s=new Dr;s.setFromCamera(new pe((e-n.left)/n.width*2-1,1-(t-n.top)/n.height*2),this.kam);let r=s.intersectObject(this.bombe,!0).find(a=>a.object.isMesh);return r&&r.object.userData.i!==void 0?r.object.userData.i:-1}groesse(){let e=this.flaeche.parentElement,t=Math.max(1,e.clientWidth),n=Math.max(1,e.clientHeight),s=Math.min(devicePixelRatio||1,this.leinwand?1.5:2,Math.sqrt((this.leinwand?32e5:16e5)/(t*n)))*[1,.85,.72,.6,.5][this.stufe||0];this.r.setPixelRatio(s),this.r.setSize(t,n,!1),this.kam.aspect=t/n;let r=this.kam.fov*Math.PI/360,a=Math.atan(Math.tan(r)*this.kam.aspect);this.abstand=this.leinwand?9.6:Math.max(2.35/Math.tan(a),2.9/Math.tan(r)),this.kam.updateProjectionMatrix()}sparen(e){if(this.stufe>=2&&this.leinwand&&(this.r.shadowMap.needsUpdate=(this.takt=(this.takt||0)+1)%3===0),this.fest||e>250||e<1)return;let t=this.probe??={n:0,s:0};if(t.s+=e,++t.n<70)return;let n=t.s/t.n;if(this.probe=null,n<21){this.zuletzt=n;return}let s=this.stufe||0;if(s===0&&(this.vorher=n),s>=2&&n>this.vorher*.9){this.stufe=0,this.fest=!0,this.r.shadowMap.autoUpdate=!0,this.groesse();return}if(s>=(this.leinwand?4:2)){this.fest=!0;return}this.stufe=s+1,this.stufe>=2&&(this.r.shadowMap.autoUpdate=!1),this.groesse()}bild(e){let t=e-this.letzte,n=Math.max(0,Math.min(.05,t/1e3));this.letzte=e,this.sparen(t),this.zeit+=n;let s=1-Math.pow(6e-4,n),r=1-Math.pow(.02,n);this.selbst&&(this.zielYaw+=this.selbst*n),this.yaw+=(this.zielYaw-this.yaw)*s,this.pitch+=(this.zielPitch-this.pitch)*s,this.nah+=(this.zielNah-this.nah)*s;for(let u of["x","y","s"])this.lage[u]+=(this.zielLage[u]-this.lage[u])*r;let a=this.leinwand?Math.sin(this.zeit*1.3)*.04:0;this.traeger.position.set(this.lage.x,this.lage.y+a-(this.leinwand?0:.32)*(1-this.nah),0),this.traeger.scale.setScalar(this.lage.s),this.kipp.rotation.x=this.pitch,this.bombe.rotation.y=this.yaw,this.podestG&&(this.podestG.position.x=this.lage.x,this.podestG.position.y=-2.4*this.lage.s+this.lage.y,this.podestG.scale.setScalar(this.lage.s));for(let u of this.anim)u.t=Math.min(1,u.t+n/u.dauer),u.f(u.t),u.t>=1&&(this.anim.delete(u),u.fertig?.());if(this.brennt){let u=this.glut.position;for(let g=0;g<(this.leinwand?2:1);g++)this.funke(this.fk,u,1.5,.45,Math.random()<.5?"#ffd27a":"#ff8a2a");this.glutLicht.intensity=5+Math.random()*5,this.glut.scale.setScalar(.8+Math.random()*.6)}this.rechne(this.fk,n,3.2),this.schweif&&this.rechne(this.schweif,n,1);let o=.5+.5*Math.sin(this.zeit*5);this.module?.forEach(u=>{u.fertig||(u.led.material.emissiveIntensity=.5+1.8*o)}),this.wackel=Math.max(0,this.wackel-n*1.9);let l=this.wackel*this.wackel*.06,c=()=>(Math.random()-.5)*l,h=this.nahOrt,f=this.nah,d=this.abstand*(1-f)+3.1*f;this.kam.position.set((h?h.x*f:0)+c(),(this.leinwand?.75:.1)*(1-f)+(h?h.y*f:0)+c(),d+(f?.8*f:0)),this.kam.lookAt((h?h.x*f:0)+c(),(h?h.y*f:0)+(this.leinwand?.12:0)*(1-f),0),this.r.render(this.szene,this.kam)}ende(){this.lebt=!1,cancelAnimationFrame(this.raf),this.beob.disconnect(),this.leere(),this.szene.traverse(e=>{e.geometry?.dispose?.()}),this.umgebung.dispose(),this.r.dispose(),this.r.forceContextLoss()}};var Kn=(i,e)=>e.querySelector(i),Kr=(i,e="")=>mt(`<button type="button" class="taste ${e}">${i}</button>`),zf=[0,294,392,523,740,1047],b2={lunten(i,e,t){let n=i.a.kabel.length,s=300/n,r={Knoten:'<circle cx="0" cy="0" r="9"/><path d="M-5-6q8 4 9 12M4-7q-8 6-8 13" class="tinte"/>',Schleife:'<path d="M0 0Q8-16 19-11T0 0Q8 16 19 11T0 0Z"/><circle cx="0" cy="0" r="4.500"/><path d="M0 0L11-6M0 0l11 6" class="tinte"/>',Quaste:'<path d="M-4-5h9l15-7v24L5 5h-9Z"/><path d="M6-3l13-4M6 0h13M6 3l13 4M4-5V5" class="tinte"/>'},a=mt(`<svg viewBox="0 0 300 304" class="lunten"><defs><linearGradient id="klemmung" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0f4f8"/><stop offset=".5" stop-color="#8f9bab"/><stop offset="1" stop-color="#4d5868"/></linearGradient></defs>${i.a.kabel.map((l,c)=>{let h=s*(c+.5)+2,f=Math.min(9,s/5),d=c%2?1:-1,u=[`M20 ${h}Q62 ${h-f*d} 108 ${h+9}`,`M172 ${h+11}Q214 ${h+f*d} 254 ${h}`],g=`M20 ${h}Q75 ${h-f*d*1.5} 140 ${h}T254 ${h}`,v=m=>`<path d="${m}" stroke="#0007" stroke-width="15" transform="translate(0 5)"/><path d="${m}" stroke="#0d1017" stroke-width="18"/><path d="${m}" stroke="${Yn[l.farbe]}" stroke-width="14.500"/>${l.muster==="gestreift"?`<path d="${m}" stroke="#0d1017" stroke-width="14.500" stroke-dasharray="7 12"/>`:l.muster==="gepunktet"?`<path d="${m}" stroke="#0d1017" stroke-width="7.500" stroke-linecap="round" stroke-dasharray="0.1 17"/>`:""}<path d="${m}" stroke="#fff8" stroke-width="2.400" transform="translate(0 -4.200)"/>`;return`<g class="lunte" role="button" tabindex="0" data-i="${c}" aria-label="Lunte ${c+1} von oben durchschneiden"><rect x="0" y="${s*c+2}" width="300" height="${s}" fill="transparent"/><g class="ganz">${v(g)}</g><g class="halb">${u.map(v).join("")}</g>
        <rect x="3" y="${h-14}" width="24" height="28" rx="5" fill="url(#klemmung)" stroke="#0d1017" stroke-width="2"/><path d="M9 ${h-5}l12 10" class="tinte"/><rect x="248" y="${h-13}" width="12" height="26" rx="3" fill="url(#klemmung)" stroke="#0d1017" stroke-width="2"/><g transform="translate(270 ${h}) scale(1.250)" fill="${Yn[l.farbe]}" class="ende">${r[l.ende]}</g></g>`}).join("")}</svg>`),o=l=>{let c=l.target.closest(".lunte");!c||i.fertig||!t.laeuft()||l.key&&l.key!=="Enter"&&l.key!==" "||(l.preventDefault(),Number(c.dataset.i)===i.loesung?(c.classList.add("durch"),i.gut()):i.schlecht("Falsche Lunte, sie glimmt beleidigt."))};a.addEventListener("click",o),a.addEventListener("keydown",o),e.append(a)},krakel(i,e,t){let n=0,s=mt('<div class="vier"></div>');i.a.tasten.forEach(r=>{let a=Kr(`<svg viewBox="0 0 100 100">${ct.krakel.zeichen.find(o=>o.id===r).svg}</svg><i class="glimm"></i>`,"krakel");a.dataset.id=r,a.setAttribute("aria-label","Krakeltaste"),a.addEventListener("click",()=>{a.classList.contains("gedrueckt")||!t.laeuft()||(t.ton.klick(),i.loesung[n]===r?(a.classList.add("gedrueckt"),++n===4&&i.gut()):(n=0,s.querySelectorAll(".gedrueckt").forEach(o=>o.classList.remove("gedrueckt")),i.schlecht("Falscher Krakel, alles von vorn.")))}),s.append(a)}),e.append(s)},hoer(i,e,t){let n=0,s=mt('<div class="wort glas"><i class="lampe"></i><b></b><span class="perlen"><i></i><i></i><i></i></span></div>'),r=mt('<p class="lampentext"></p>'),a=mt('<div class="sechs"></div>');e.append(s,r,a);let o=()=>{let l=i.a.runden[n];Kn("b",s).textContent=l.wort,Kn(".lampe",s).className="lampe "+l.lampe,r.textContent=`Lampe ist ${l.lampe}, Wort ${n+1} von 3`,s.querySelectorAll(".perlen i").forEach((c,h)=>c.classList.toggle("an",h<n)),a.replaceChildren(...l.tasten.map(c=>{let h=Kr(c);return h.dataset.id=c,h.addEventListener("click",()=>{if(t.laeuft()){if(t.ton.klick(),c!==i.loesung[n]){i.schlecht("Verh\xF6rt.");return}++n===3?(s.querySelectorAll(".perlen i").forEach(f=>f.classList.add("an")),i.gut()):(t.ton.ton(700,.12,{typ:"triangle"}),o())}}),h}))};o()},flug(i,e,t){let n=mt(`<div class="lichter glas"><div class="feld"><small>Startfeld</small><b>${i.a.start}</b></div><div class="farbreihe">${ct.flug.farben.map(f=>`<svg viewBox="0 0 40 40" data-f="${f}" style="--f:${Yn[f]}" role="img" aria-label="${f}">${pl[f]}</svg>`).join("")}</div><i class="los"></i></div>`),s=mt('<div class="neun"></div>');i.a.tasten.forEach(f=>{let d=Kr(f);d.dataset.id=f,d.addEventListener("click",()=>{t.laeuft()&&(t.ton.klick(),f===i.loesung?i.gut():i.schlecht("Falsches Ziel."))}),s.append(d)}),e.append(n,mt('<p class="lampentext">F\xFCnfmal blinken, dann Pause. Das wei\xDFe Licht zeigt den Anfang.</p>'),s);let r=Object.fromEntries([...n.querySelectorAll("svg")].map(f=>[f.dataset.f,f])),a=Kn(".los",n),o=-1,l=!1,c=0,h=()=>{if(t.laeuft()){if(Object.values(r).forEach(f=>f.classList.remove("an")),a.classList.remove("an"),l){l=!1,++o===5&&(o=-2),c=setTimeout(h,o===-2?1700:330);return}o===-2&&(o=-1),(o===-1?a:r[i.a.folge[o]]).classList.add("an"),l=!0,c=setTimeout(h,720);return}c=setTimeout(h,200)};return c=setTimeout(h,500),()=>clearTimeout(c)},frosch(i,e,t){let n=ct.frosch,s=n.kompass.indexOf(i.a.pfeil)*45,r=3*Math.sin(s*Math.PI/180),a=-3*Math.cos(s*Math.PI/180),o=mt(`<div class="wetter glas"><svg class="tier" viewBox="0 0 100 80"><path class="koerper" d="M12 62Q2 40 18 34Q14 12 32 14Q42 16 41 28h18Q58 16 68 14Q86 12 82 34Q98 40 88 62Q50 78 12 62Z"/><circle cx="30" cy="25" r="8" class="auge"/><circle cx="70" cy="25" r="8" class="auge"/><circle cx="${30+r}" cy="${25+a}" r="4" class="pup"/><circle cx="${70+r}" cy="${25+a}" r="4" class="pup"/><path class="mund" d="${i.a.grad<0?"M28 56l7-5 7 5 7-5 7 5 7-5 7 5":"M26 48Q50 66 74 48"}"/></svg>
      <div class="werte"><div><small>Wind</small><b>${i.a.wind}</b></div><div><small>Temperatur</small><b>${i.a.grad<0?"\u2212"+-i.a.grad:i.a.grad}\xB0</b></div></div>
      <svg class="rose" viewBox="0 0 100 100" role="img" aria-label="Pfeil zeigt nach ${i.a.pfeil}"><circle cx="50" cy="50" r="33"/>${["N","O","S","W"].map((d,u)=>`<text x="${50+[0,42,0,-42][u]}" y="${55+[-41,0,41,0][u]}">${d}</text>`).join("")}<path transform="rotate(${s} 50 50)" d="M50 21L63 42H54.500V77H45.500V42H37Z"/></svg></div>`),l=[["neigung","Neigung",[..."0123456789"]],["richtung","Richtung",n.kompass],["wumms","Wumms",n.stufen]],c={},h=mt('<div class="regler"></div>');l.forEach(([d,u,g])=>{let v=d==="richtung",m=x=>v?x*45:-140+x*280/(g.length-1),p=0,y=m(0);c[d]=g[0];let T=mt(`<div class="r" data-r="${d}"><small>${u}</small><svg viewBox="0 0 100 100" role="img" aria-label="${u}"><defs><radialGradient id="rg-${d}" cx=".35" cy=".3"><stop offset="0" stop-color="#6d7a90"/><stop offset="1" stop-color="#161b28"/></radialGradient></defs>${g.map((x,M)=>{let z=m(M)*Math.PI/180;return`<text x="${50+42*Math.sin(z)}" y="${54-42*Math.cos(z)}">${x}</text>`}).join("")}<g class="dreher"><circle cx="50" cy="50" r="29" fill="url(#rg-${d})"/><path d="M50 25v15"/></g></svg><output>${g[0]}</output><div class="pm"><button type="button" class="taste" aria-label="${u} zur\xFCck">\u2212</button><button type="button" class="taste" aria-label="${u} weiter">+</button></div></div>`),w=x=>{if(i.fertig||!t.laeuft())return;let M=v?(p+x+8)%8:Math.max(0,Math.min(g.length-1,p+x));M!==p&&(y=v?y+x*45:m(M),p=M,c[d]=g[p],Kn("output",T).textContent=g[p],Kn(".dreher",T).style.transform=`rotate(${y}deg)`,t.ton.klick())};Kn(".dreher",T).style.transform=`rotate(${y}deg)`;let[A,S]=T.querySelectorAll("button");A.addEventListener("click",()=>w(-1)),S.addEventListener("click",()=>w(1)),Kn("svg",T).addEventListener("click",x=>{let M=x.currentTarget.getBoundingClientRect();w(x.clientX-M.left<M.width/2?-1:1)}),h.append(T)});let f=Kr("Einrasten","rot breit");f.dataset.id="ok",f.addEventListener("click",()=>{t.laeuft()&&(t.ton.klick(),Object.keys(i.loesung).every(d=>String(i.loesung[d])===c[d])?i.gut():i.schlecht("Der Frosch sch\xFCttelt den Kopf."))}),e.append(o,h,f)},knopf(i,e,t){let n=mt(`<button type="button" class="buzzer" style="--f:${Yn[i.a.farbe]}" data-farbe="${i.a.farbe}"><span>${i.a.text}</span></button>`);n.addEventListener("click",()=>{if(!t.laeuft())return;t.ton.klick(),t.brumm(40);let s=t.restMs(),r=Math.ceil(s/1e3),a=r*1e3-s<250;i.loesung.includes(r%60)||a&&i.loesung.includes((r+1)%60)?i.gut():i.schlecht(`Bei ${String(r%60).padStart(2,"0")} war es der falsche Moment.`)}),e.append(n,mt(`<p class="lampentext">Der Knopf ist ${i.a.farbe}. Achte auf die Uhr oben.</p>`))},heuler(i,e,t){let n=mt(`<div class="horn"><button type="button" class="taste abspielen"><svg viewBox="0 0 30 30"><path d="M8 4l18 11L8 26Z"/></svg><span>Vorspielen</span></button><svg class="noten glas" viewBox="0 0 120 60" role="img" aria-label="F\xFCnf T\xF6ne">${i.a.melodie.map((h,f)=>`<circle cx="${12+f*24}" cy="30" r="7"/>`).join("")}</svg><button type="button" class="taste sicht">Ich h\xF6re nichts</button></div>`),s=mt('<div class="sechs"></div>'),r=n.querySelectorAll("circle"),a=!1,o=!1,l=[],c=()=>{if(a||!t.laeuft())return;a=!0,t.ton.start();let h=430;i.a.melodie.forEach((f,d)=>{t.ton.ton(zf[f],.36,{typ:"triangle",laut:.42,wann:d*h/1e3}),t.ton.ton(zf[f]*2,.3,{typ:"sine",laut:.1,wann:d*h/1e3}),l.push(setTimeout(()=>r.forEach((u,g)=>u.classList.toggle("an",d===g)),d*h))}),l.push(setTimeout(()=>{r.forEach(f=>f.classList.remove("an")),a=!1},i.a.melodie.length*h))};return Kn(".abspielen",n).addEventListener("click",c),Kn(".sicht",n).addEventListener("click",h=>{o=!o,r.forEach((f,d)=>f.setAttribute("cy",o?58-i.a.melodie[d]*10:30)),h.currentTarget.textContent=o?"H\xF6hen verstecken":"Ich h\xF6re nichts"}),i.a.tasten.forEach(h=>{let f=Kr(h);f.dataset.id=h,f.addEventListener("click",()=>{t.laeuft()&&(t.ton.klick(),h===i.loesung?i.gut():i.schlecht("Schief gesungen."))}),s.append(f)}),e.append(n,mt('<p class="lampentext">Sing die f\xFCnf T\xF6ne vor. Ja, wirklich.</p>'),s),()=>l.forEach(clearTimeout)}};function Of(i,e){let t=ct.module.find(s=>s.id===i.typ),n=mt(`<section class="modul m-${i.typ}" data-typ="${i.typ}" aria-label="${t.name}"><i class="s1"></i><i class="s2"></i><i class="s3"></i><i class="s4"></i><header><h3>${t.name}</h3><i class="led"></i></header><div class="inhalt"></div></section>`);return n.stopp=b2[i.typ](i,Kn(".inhalt",n),e)||(()=>{}),n}var Ei=(...i)=>`<ol class="schritte">${i.map(e=>`<li><span>${e}</span></li>`).join("")}</ol>`,Ki=i=>`<p class="tipp">${i}</p>`,_2=i=>i.replace("das Pult","die Bombe"),y2=i=>`<svg class="form" viewBox="0 0 40 40" style="--f:${Yn[i]}" aria-hidden="true">${pl[i]}</svg>`,M2={hoch:0,rechts:90,runter:180,links:270},w2=i=>`<svg class="pfeil" viewBox="0 0 20 20" aria-hidden="true"><path transform="rotate(${M2[i]} 10 10)" d="M10 2L17 10H12.500V18H7.500V10H3Z"/></svg>`,S2=i=>{let e=i.map((t,n)=>[12+n*24,58-t*10]);return`<svg class="kurve" viewBox="0 0 120 60" role="img" aria-label="T\xF6ne ${i.join(" ")}"><polyline points="${e.map(t=>t.join(",")).join(" ")}"/>${e.map(([t,n])=>`<circle cx="${t}" cy="${n}" r="5"/>`).join("")}</svg>`},T2="Seriennummer und Schilder sitzen an der rechten Seite der Bombe, Batterien und Aufkleber an der linken. Auf der Leinwand seht ihr sie auch.",jr=ct.frosch,ea=ct.knopf,E2={lunten:()=>'<p class="erkennen">Vier bis sechs Lunten liegen quer \xFCbereinander. Jede hat eine Farbe, ein Muster und ein Ende. Genau eine wird durchgeschnitten.</p>'+Ei("Lass dir alle Lunten von oben nach unten ansagen und tipp sie unten in die Liste.","Geh die Regeln der Reihe nach durch und streiche Lunten: einfach antippen.","<b>Nur noch eine \xFCbrig?</b> Sofort aufh\xF6ren. Diese Lunte wird geschnitten.","Sind nach Regel 5 noch mehrere \xFCbrig, wird die <b>unterste</b> davon geschnitten.")+`<div class="regeln">${ct.lunten.regeln.map((i,e)=>`<div class="regel"><b class="nr">${e+1}</b><div>${i.frage?`<p>${_2(i.frage)}</p><p class="ja"><i>Ja</i> streiche ${i.ja.text}</p><p class="nein"><i>Nein</i> streiche ${i.nein.text}</p>`:`<p>Gilt immer: streiche ${i.ja.text}.</p>`}</div></div>`).join("")}</div>
    <p class="kasten"><b>Notbremse:</b> W\xFCrde eine Regel alle Lunten streichen, die noch \xFCbrig sind, \xFCberspring sie. Weiter mit der n\xE4chsten.</p><div class="liste"></div>`,krakel:()=>'<p class="erkennen">Vier Tasten, auf jeder ein Krakel. Alle vier m\xFCssen in der richtigen Reihenfolge gedr\xFCckt werden.</p>'+Ei("Lass dir die vier Krakel beschreiben und tipp sie hier an. Die Zahl sagt, wie laut der Krakel wummst.","Steht in der Seriennummer ein <b>A, E oder U</b>? Dann von der <b>gr\xF6\xDFten zur kleinsten</b> Zahl dr\xFCcken.","Sonst von der <b>kleinsten zur gr\xF6\xDFten</b> Zahl.")+`<div class="krakelfeld">${ct.krakel.zeichen.map(i=>`<button type="button" class="wahl"><svg viewBox="0 0 100 100" aria-hidden="true">${i.svg}</svg><b>${i.wumms}</b></button>`).join("")}</div>`+Ki("Jeder Krakel hat einen Zwilling, der fast gleich aussieht. Frag nach: Wie viele? Welche Richtung? Was ist ausgemalt? Nach einem Fehler geht es wieder mit der ersten Taste los."),hoer:()=>'<p class="erkennen">Oben ein Wort und eine Lampe, darunter sechs Tasten. Dreimal hintereinander muss die richtige gedr\xFCckt werden.</p>'+Ei("Welches Wort steht auf der Anzeige? Lampe an oder aus?","Such das Wort links. In der Spalte deiner Lampe steht die Taste.")+`<table class="hoertab"><thead><tr><th>Anzeige</th><th>Lampe an</th><th>Lampe aus</th></tr></thead><tbody>${ct.hoer.woerter.map(i=>`<tr class="wahl eine"><th>${i}</th><td>${ct.hoer.tabelle[i].an}</td><td>${ct.hoer.tabelle[i].aus}</td></tr>`).join("")}</tbody></table>`+Ki("Viele W\xF6rter klingen gleich. Buchstabieren hilft."),flug:()=>'<p class="erkennen">Ein Startfeld wie C4, vier farbige Lampen und neun Tasten mit Feuerwerk. Die Lampen blinken f\xFCnfmal, dann kommt eine Pause, dann alles von vorn.</p>'+Ei("Frag nach dem <b>Startfeld</b> und nach der Zahl der <b>Batterien</b>.","Lass dir die f\xFCnf Farben der Reihe nach ansagen. Das wei\xDFe Licht zeigt den Anfang.","Geh auf der Karte f\xFCr jede Farbe ein Feld weiter. Auf dem letzten Feld steht die Taste.")+`<div class="richtungen">${[["gerade","2 oder 4 Batterien"],["ungerade","1 oder 3 Batterien"]].map(([i,e])=>`<div><h4>${e}</h4>${ct.flug.farben.map(t=>`<p>${y2(t)}<span>${t}</span>${w2(ct.flug.richtung[i][t])}<b>${ct.flug.richtung[i][t]}</b></p>`).join("")}</div>`).join("")}</div>
    <table class="karte"><thead><tr><th></th>${ct.flug.spalten.map(i=>`<th>${i}</th>`).join("")}</tr></thead><tbody>${ct.flug.karte.map((i,e)=>`<tr><th>${e+1}</th>${i.map(t=>`<td class="wahl eine">${t}</td>`).join("")}</tr>`).join("")}</tbody></table>`+Ki("Tipp ein Feld an, um dir die Stelle zu merken. Die Rakete bleibt immer auf der Karte: Landest du daneben, hat sich jemand verh\xF6rt."),frosch:()=>'<p class="erkennen">Der Frosch meldet Wind und Temperatur. Drei Regler m\xFCssen dazu passen. Erst alle drei einstellen, dann einrasten.</p>'+Ei("Frag nach Windst\xE4rke, Temperatur, Pfeilrichtung und nach der Zahl der <b>Batterien</b>.","<b>Neigung:</b> Windst\xE4rke plus Zahl der Batterien. Ab 10 z\xE4hlt nur die letzte Ziffer.","<b>Richtung:</b> Unter 0 Grad genau <b>entgegengesetzt</b> zum Pfeil. Ab 0 Grad eine <b>Vierteldrehung im Uhrzeigersinn</b> weiter, also von N auf O.","<b>Wumms:</b> Den Buchstaben findest du in der Tabelle.")+`<table class="wumms"><thead><tr><th>Wind</th>${jr.tempspalten.map(i=>`<th>${i.name}</th>`).join("")}</tr></thead><tbody>${jr.windzeilen.map((i,e)=>`<tr><th>${i.name}</th>${jr.tabelle[e].map(t=>`<td class="gross wahl eine">${t}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <svg class="kompass" viewBox="0 0 120 120" role="img" aria-label="Kompass"><circle cx="60" cy="60" r="38"/>${jr.kompass.map((i,e)=>{let t=e*Math.PI/4,n=Math.sin(t),s=-Math.cos(t);return`<path d="M${60+32*n} ${60+32*s}L${60+38*n} ${60+38*s}"/><text x="${60+49*n}" y="${64+49*s}">${i}</text>`}).join("")}<path d="M60 42a18 18 0 0 1 18 18M72 55l6 6 6-6"/></svg>`+Ki(`Beispiel: Windst\xE4rke 8, minus 2 Grad, Pfeil nach NO, 3 Batterien. Neigung ${11%10}, Richtung SW, Wumms ${jr.tabelle[2][0]}. Woher der Wind kommt, ist dem Frosch egal.`),knopf:()=>'<p class="erkennen">Ein gro\xDFer Knopf mit einer Aufschrift. Er wird genau einmal gedr\xFCckt, aber nur im richtigen Augenblick.</p>'+Ei("Frag nach Farbe und Aufschrift. Die Tabelle nennt dir die Nummer des Zeitpunkts.",`Leuchtet das Schild <b>${ea.schild}</b>? Dann gilt die <b>n\xE4chste</b> Nummer. Nach 8 kommt wieder 1.`,"Sag den Zeitpunkt an. Gemeint sind die <b>zwei Ziffern rechts vom Doppelpunkt</b> der Uhr.")+`<table class="knopftab"><thead><tr><th>Aufschrift</th>${ea.farben.map(i=>`<th><i class="punkt" style="--f:${Yn[i]}"></i>${i}</th>`).join("")}</tr></thead><tbody>${ea.aufschriften.map((i,e)=>`<tr><th>${i}</th>${ea.tabelle[e].map(t=>`<td class="gross wahl eine">${t}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <h4>Jetzt dr\xFCcken, wenn f\xFCr die Sekunden gilt</h4><div class="regeln">${ea.zeitpunkte.map((i,e)=>`<div class="regel wahl eine"><b class="nr">${e+1}</b><div><p>${i.text}</p></div></div>`).join("")}</div>`+Ki("Kein Stress: Jeder Zeitpunkt kommt mehrmals. Zwischendurch k\xF6nnt ihr ein anderes Modul machen."),heuler:()=>'<p class="erkennen">Die Bombe pfeift eine Melodie aus f\xFCnf T\xF6nen. Wer entsch\xE4rft, singt sie vor. Ja, wirklich.</p>'+Ei("Lass vorsingen, so oft du willst. Welche Kurve passt? H\xF6her hei\xDFt h\xF6her.","Frag nach dem <b>Aufkleber</b> auf der Bombe.","In der Spalte des Aufklebers steht die Taste.")+`<table class="heultab"><thead><tr><th>Melodie</th>${ct.aufkleber.map(i=>`<th>${i}</th>`).join("")}</tr></thead><tbody>${ct.heuler.melodien.map((i,e)=>`<tr class="wahl eine"><th>${S2(i)}</th>${ct.heuler.tabelle[e].map(t=>`<td>${t}</td>`).join("")}</tr>`).join("")}</tbody></table>`+Ki("Kein Gesangstalent? \u201EHoch, tief, hoch\u201C sagen gilt auch.")};function A2(i){let e=ct.lunten,t=[],n={},s=()=>{i.innerHTML=`<h4>Deine Liste, von oben nach unten</h4>${t.length?`<ol>${t.map((r,a)=>`<li><button type="button" data-r="${a}" class="${r.weg?"weg":""}"><i class="punkt" style="--f:${Yn[r.farbe]}"></i>${r.farbe}, ${r.muster}, ${r.ende}</button></li>`).join("")}</ol>`:'<p class="leer">Noch leer. Farbe, Muster und Ende antippen, dann steht die Lunte hier.</p>'}
      ${t.length<6?[["farbe",e.farben],["muster",e.muster],["ende",e.enden]].map(([r,a])=>`<div class="chips c-${r}">${a.map(o=>`<button type="button" data-a="${r}" data-w="${o}" class="${n[r]===o?"an":""}">${r==="farbe"?`<i class="punkt" style="--f:${Yn[o]}"></i>`:""}${o}</button>`).join("")}</div>`).join(""):""}
      ${t.length?'<div class="chips zwei"><button type="button" data-t="zurueck">Letzte l\xF6schen</button><button type="button" data-t="leer">Liste leeren</button></div>':""}`};i.addEventListener("click",r=>{let a=r.target.closest("button");if(!a)return;let o=a.dataset;o.r?t[o.r].weg=!t[o.r].weg:o.t==="zurueck"?t.pop():o.t==="leer"?(t.length=0,n={}):(n[o.a]=o.w,n.farbe&&n.muster&&n.ende&&(t.push(n),n={})),s()}),s()}function Bf(i){let e=ct.module.find(s=>s.id===i),t=mt(`<article class="seite" data-seite="${i}"><header>${Qr(i)}<h2>${e.name}</h2></header>${E2[i]()}</article>`);t.addEventListener("click",s=>{let r=s.target.closest(".wahl");r&&(r.classList.contains("eine")&&t.querySelectorAll(".wahl.an").forEach(a=>{a!==r&&a.tagName===r.tagName&&a.classList.remove("an")}),r.classList.toggle("an"))});let n=t.querySelector(".liste");return n&&A2(n),t}function Hf(){return mt(`<article class="seite" data-seite="regeln"><header>${Qr("hoer")}<h2>So geht\u2019s</h2></header>
    <p class="erkennen">Eine Person bedient die Bombe, wei\xDF aber nichts. Ihr habt die Seiten, seht die Module aber nicht. Redet miteinander.</p>
    ${Ei("Sagt sofort, welche Seiten ihr habt. Der Name steht auch auf den Klappen der Bombe.","Alle Module m\xFCssen fertig sein, bevor die Uhr auf 0:00 steht. Die Reihenfolge ist egal.","Jeder Fehler kostet eine Sicherung. Bei der dritten knallt es.")}
    <h4>Danach wird st\xE4ndig gefragt</h4><ul class="fragen"><li><b>Seriennummer:</b> Letzte Ziffer gerade? Kommt ein A, E oder U vor?</li><li><b>Batterien:</b> eine bis vier.</li><li><b>Schilder:</b> ${ct.schilder.join(", ")}. Welche leuchten?</li><li><b>Aufkleber:</b> ${ct.aufkleber.join(", ").replace(/, ([^,]*)$/," oder $1")}.</li></ul>${Ki(T2)}</article>`)}var Vf=i=>ct.module.find(e=>e.id===i).name;function R2(i,e){let t=mt('<div class="bombe handy"><div class="flaeche"></div><div class="meldung" role="status"></div></div>');i.append(t);let n=t.querySelector(".flaeche"),{ton:s}=e,r=null,a="",o=0,l=0,c=null,h=null,f=null,d=0,u=()=>Math.max(0,l-(r?.laeuft?performance.now()-o:0)),g=R=>{s.start(),s.klick(),e.tun({t:"tu",was:R})},v=(R,B)=>{let k=t.querySelector(".meldung");k.textContent=R,k.className="meldung da"+(B?" rot":""),clearTimeout(d),d=setTimeout(()=>{k.className="meldung"},2400)},m=setInterval(()=>{let R=t.querySelector(".uhr");if(!R||!r)return;let B=Math.ceil(u()/1e3),k=Yr(B);R.textContent!==k&&(R.textContent=k,c?.uhr(B)),t.classList.toggle("eng",B<=30&&r.laeuft)},60),p=R=>`<span class="sicherungen" role="img" aria-label="${3-R} von 3 Sicherungen \xFCbrig">${[0,1,2].map(B=>`<i class="${B<R?"durch":""}"></i>`).join("")}</span>`,y=()=>`<header class="kopf">${p(r.fehler)}<b class="uhr">${Yr(Math.ceil(u()/1e3))}</b><button type="button" class="klein" data-tu="pause">Pause</button></header>`,T=()=>{let R=t.querySelector(".kopf .sicherungen");R&&(R.outerHTML=p(r.fehler))},w=()=>{h?.weg(),h=null,c?.ende(),c=null,f=null,n.replaceChildren()};t.addEventListener("click",R=>{let B=R.target.closest("[data-tu],[data-stufe]");B&&(B.dataset.stufe?(s.start(),s.klick(),e.tun({t:"stufe",id:B.dataset.stufe})):g(B.dataset.tu))});function A(){n.innerHTML=`<div class="blatt"><h1 class="titel">F\xFCnf vor <em>Wumms</em></h1><p>${r.dran?r.am?"Als N\xE4chstes entsch\xE4rfst <b>du</b>.":`Als N\xE4chstes entsch\xE4rft <b>${Jr(r.dran.name)}</b>.`:""}</p>${r.darf?`<div class="stufen">${r.stufen.map(R=>`<button type="button" data-stufe="${R.id}"><b class="titel">${R.name}</b><span>${R.was}, ${R.module} Module, ${Yr(R.zeit+(r.extra?120:0))}</span></button>`).join("")}</div><button type="button" class="schalter" data-tu="extra" aria-pressed="${r.extra}"><i class="haken"></i>2 Minuten mehr Zeit</button><button type="button" class="leise" data-tu="zurueck">Andere Spiele</button>`:"<p>Gleich geht es los. Schaut auf die Leinwand.</p>"}${r.zuWenig?'<p class="hinweis">Ihr braucht mindestens zwei Handys.</p>':""}</div>`}function S(){n.innerHTML=`<div class="blatt mitte"><p class="marke">Runde ${r.runde}</p><h1 class="titel">Du <em>entsch\xE4rfst</em></h1><p>Gleich hast du die Bombe auf dem Handy. Wischen dreht sie, Tippen \xF6ffnet ein Modul. Sag laut, was du siehst: Die anderen haben die Anleitung.</p><button type="button" class="haupt" data-tu="los">Countdown starten</button>${r.darf?'<button type="button" class="leise" data-tu="ersatz">Jemand anderes</button><button type="button" class="leise" data-tu="wahl">Zur\xFCck</button>':""}</div>`}function x(){n.innerHTML=`<div class="blatt mitte ${r.sieg?"gut":"schlecht"}"><h1 class="titel">${r.sieg?"Gerettet!":"Wumms!"}</h1><p>${r.sieg?`Noch ${Yr(Math.ceil(r.rest/1e3))} \xFCbrig.`:Jr(r.warum||"")}</p><p>${r.dran?r.am?"Jetzt bist <b>du</b> dran.":`Als N\xE4chstes entsch\xE4rft <b>${Jr(r.dran.name)}</b>.`:""}</p>${r.darf||r.am?'<button type="button" class="haupt" data-tu="nochmal">N\xE4chste Runde</button>':""}${r.darf?'<button type="button" class="leise" data-tu="wahl">Andere Stufe</button>':""}</div>`}function M(){if(t.querySelector(".pausendecke")?.remove(),!(r.phase!=="pause"&&r.phase!=="zaehl")){if(r.phase==="zaehl"){r.am&&n.append(mt('<div class="pausendecke"><h2 class="titel">Achtung</h2><p>Gleich l\xE4uft die Uhr.</p></div>'));return}n.append(mt(`<div class="pausendecke"><h2 class="titel">Pause</h2><p>${Jr(r.grund||"Die Uhr steht.")}</p>${r.darf||r.am?'<button type="button" class="haupt" data-tu="los">Weiter</button>':""}${r.darf?'<button type="button" class="leise" data-tu="ersatz">Jemand anderes \xFCbernimmt</button><button type="button" class="leise" data-tu="wahl">Runde abbrechen</button>':""}</div>`))}}function z(){n.innerHTML=`${y()}<nav class="reiter"></nav><div class="buch"></div>`;let R=n.querySelector("nav"),B=n.querySelector(".buch"),k=new Map([["regeln",Hf()]]),H={},I=null;B.append(k.get("regeln"));let O=L=>{I&&(H[I]=B.scrollTop),I=L,k.forEach((V,U)=>{V.hidden=U!==L}),R.querySelectorAll("button").forEach(V=>{let U=V.dataset.s===L;V.setAttribute("aria-pressed",U),U&&V.scrollIntoView({block:"nearest",inline:"center"})}),B.scrollTop=H[L]||0};R.addEventListener("click",L=>{let V=L.target.closest("button");V&&(s.start(),O(V.dataset.s))}),f={neu(L){let V=L.filter(U=>!k.has(U));V.forEach(U=>{let Q=Bf(U);k.set(U,Q),B.append(Q)});for(let U of[...k.keys()])U!=="regeln"&&!L.includes(U)&&(k.get(U).remove(),k.delete(U));R.innerHTML=[...L,"regeln"].map(U=>`<button type="button" data-s="${U}">${U==="regeln"?"":Qr(U)}${U==="regeln"?"Regeln":Vf(U)}</button>`).join(""),O(I&&k.has(I)&&!(I==="regeln"&&V.length)?I:L[0]||"regeln")}}}function C(){n.innerHTML=`${y()}<div class="szene"><canvas></canvas></div><div class="leiste"><p></p><button type="button" class="klein" data-d="um">Umdrehen</button></div><div class="tisch" hidden><div class="platz"></div><button type="button" class="zurueck">Zur\xFCck zur Bombe</button></div>`;let R=n.querySelector(".szene"),B=n.querySelector("canvas"),k=n.querySelector(".tisch"),H=r.module.map((re,se)=>({...re,fertig:r.fertig[se]})),I=r.M,O=r.rn,L=-1,V=null,U=0;try{c=new xl(B,{leinwand:!1});let re=()=>{c.uhrWert=Math.ceil(u()/1e3),c.runde({typen:H.map(Le=>Le.typ),M:I,fertig:H.map(Le=>Le.fertig),fehler:r.fehler}),c.zuend(!0,.9)};re();let[se,We]=r.dreh||[-.5,.22];c.dreh(se,We,!0),document.fonts.load("800 40px Titel").then(()=>document.fonts.load("600 40px Eng")).then(()=>{c&&h?.rn===O&&re()}).catch(()=>{})}catch(re){console.error(re),c=null,R.replaceChildren(mt(`<div class="ohne3d"><p>Seriennummer <b>${I.serie}</b>, Batterien <b>${I.batterien}</b>, Aufkleber <b>${I.aufkleber}</b></p><p>Schilder an: <b>${ct.schilder.filter(se=>I.schilder[se]).join(", ")||"keins"}</b></p>${H.map((se,We)=>`<button type="button" class="haupt" data-m="${We}">${Vf(se.typ)}</button>`).join("")}</div>`)),R.addEventListener("click",se=>{let We=se.target.closest("[data-m]");We&&Ae(+We.dataset.m)}),n.querySelector("[data-d]").hidden=!0}let Q=()=>{let re=H.filter(se=>se.fertig).length;n.querySelector(".leiste p").innerHTML=`<b>${re} von ${H.length}</b> gel\xF6st`},te=null,me=!1,Oe=0,X=0,de=()=>{clearTimeout(X);let re=performance.now();re-Oe>75?(Oe=re,e.fluechtig({t:"dreh",y:+c.zielYaw.toFixed(3),p:+c.zielPitch.toFixed(3)})):X=setTimeout(de,80)};if(c){B.addEventListener("pointerdown",se=>{if(!te){te={id:se.pointerId,x:se.clientX,y:se.clientY,x0:se.clientX,y0:se.clientY,z:performance.now(),v:0};try{B.setPointerCapture(se.pointerId)}catch{}}}),B.addEventListener("pointermove",se=>{if(!te||se.pointerId!==te.id)return;let We=se.clientX-te.x,Le=se.clientY-te.y;te.x=se.clientX,te.y=se.clientY,te.v=We,c.schieb(We*.0095,Le*.008),de()});let re=se=>{if(!te||se.pointerId!==te.id)return;let We=te;te=null,me=Math.hypot(se.clientX-We.x0,se.clientY-We.y0)<12&&performance.now()-We.z<700,me||(c.schieb(Math.max(-.7,Math.min(.7,We.v*.035)),0),de())};B.addEventListener("pointerup",re),B.addEventListener("pointercancel",()=>{te=null,me=!1}),B.addEventListener("click",se=>{if(!me)return;me=!1;let We=c.treffer(se.clientX,se.clientY);We>=0&&Ae(We)}),n.querySelector("[data-d]").addEventListener("click",()=>{s.klick();let se=Math.round(c.zielYaw/Math.PI)*Math.PI;c.dreh(se+Math.PI,.12),de()})}function Ae(re){let se=H[re];if(se.fertig||!r.laeuft)return;s.start(),s.klick(),L=re,e.tun({t:"blick",i:re}),c?.schau(re,!0),clearTimeout(U);let We={laeuft:()=>!!r?.laeuft&&!se.fertig,restMs:u,ton:s,brumm:e.brumm};se.gut=()=>{se.fertig||!r.laeuft||(se.fertig=!0,t.querySelector(".meldung").className="meldung",e.tun({t:"gut",i:re,rn:O}),s.gut(),e.brumm(60),V.classList.add("fertig"),V.stopp(),V.querySelectorAll("button").forEach(Le=>{Le.disabled=!0}),V.append(mt('<div class="stempel">Geb\xE4ndigt</div>')),c?.fertig(re),Q(),U=setTimeout(De,1e3))},se.schlecht=Le=>{se.fertig||!r.laeuft||(e.tun({t:"fehler",i:re,rn:O,warum:Le}),V.classList.remove("autsch"),V.offsetWidth,V.classList.add("autsch"),v(Le,!0))},V?.stopp(),V=Of(se,We),k.querySelector(".platz").replaceChildren(V),k.hidden=!1}function De(){clearTimeout(U),!(L<0)&&(V?.stopp(),V=null,L=-1,k.hidden=!0,k.querySelector(".platz").replaceChildren(),c?.weg(),e.tun({t:"blick",i:-1}))}k.querySelector(".zurueck").addEventListener("click",()=>{s.klick(),De()}),h={rn:O,weg(){clearTimeout(U),clearTimeout(X),V?.stopp()},neu(){r.fertig.forEach((re,se)=>{re&&!H[se].fertig&&(H[se].fertig=!0,c?.fertig(se),L===se&&De())}),c?.fehler(r.fehler),Q()}},Q()}return{sicht(R){r=R,R.rest!==void 0&&(l=R.rest,o=performance.now());let B=["bereit","zaehl","spiel","pause"].includes(R.phase),k=B?R.am?R.phase==="bereit"?"bereit"+R.rn:"werk"+R.rn:"buch"+R.rn:R.phase;if(k!==a&&(w(),a=k,k.startsWith("buch")?z():k.startsWith("werk")&&C()),t.dataset.phase=R.phase,t.classList.toggle("eng",!1),R.phase==="wahl")A();else if(R.phase==="ende")x();else if(k.startsWith("bereit"))S();else{T(),f?.neu(R.seiten),h?.neu();let H=t.querySelector(".kopf [data-tu]");H&&(H.hidden=R.phase==="pause",H.textContent=R.phase==="bereit"?"Start":"Pause",H.dataset.tu=R.phase==="bereit"?"los":"pause",H.disabled=R.phase==="zaehl",R.phase==="bereit"&&!R.darf&&(H.hidden=!0)),M()}},direkt(R){if(R.t==="uhr"&&r&&R.rn===r.rn){let B=u();Math.abs(B-R.rest)>120&&(l=R.rest,o=performance.now())}else R.t==="fehler"?(e.brumm(220),t.classList.remove("blitzt"),t.offsetWidth,t.classList.add("blitzt")):R.t==="ende"&&e.brumm(R.sieg?[80,60,80,60,200]:700)},ende(){clearInterval(m),clearTimeout(d),w(),t.remove()}}}var Gf={id:"bombe",start:R2};var $f={quiz:Th,bombe:Gf},hi=i=>document.querySelector(i),Wf="silvester-ich",sh=i=>String(i??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Et;try{Et=JSON.parse(localStorage.getItem(Wf))}catch{}Et=Et||{pid:$s(10),name:"",obst:null,host:!1,stand:0};var ta=new URLSearchParams(location.search).get("ich");ta&&(Et={pid:"probe"+ta,name:ta,obst:null,host:new URLSearchParams(location.search).has("host"),stand:1});var qf=()=>{if(!ta)try{localStorage.setItem(Wf,JSON.stringify(Et))}catch{}},Vs=location.hash.slice(1).toUpperCase().replace(/[^A-Z2-9]/g,""),Ai=null,na=null,jn=null,Zf=!1,Xf=i=>{try{navigator.vibrate?.(i)}catch{}},cn=hi("#haupt");function Qf(i){vl();let e=na?.belegt||[],t=Et.obst||aa[Math.floor(Math.random()*aa.length)].id,n=Et.host;cn.innerHTML=`<form class="anmeldung"><h1 class="titel">Silvester <em>Show</em></h1>${Vs.length===6?"":'<label>Code von der Leinwand<input id="code" maxlength="6" autocapitalize="characters" autocomplete="off" placeholder="ABC234"></label>'}<label>Dein Name<input id="name" maxlength="14" autocomplete="given-name" enterkeyhint="done" value="${sh(Et.name)}"></label><p>Such dir dein Obst aus</p><div class="obstwahl">${aa.map(r=>`<button type="button" data-obst="${r.id}" aria-label="${r.name}" ${e.includes(r.id)?"disabled":""}>${oa(r.id)}</button>`).join("")}</div><label class="leiten"><input type="checkbox" id="host" ${n?"checked":""}><span><b>Ich moderiere</b><small>Beim Quiz liest du vor und siehst die L\xF6sungen. Nur eine Person.</small></span></label><button class="haupt titel">${i?"Speichern":"Mitspielen"}</button></form>`;let s=()=>cn.querySelectorAll("[data-obst]").forEach(r=>r.classList.toggle("an",r.dataset.obst===t));s(),cn.querySelector(".obstwahl").addEventListener("click",r=>{let a=r.target.closest("button");a&&!a.disabled&&(t=a.dataset.obst,Xf(20),s())}),cn.querySelector("form").addEventListener("submit",r=>{r.preventDefault(),Ws.start();let a=hi("#name").value.trim(),o=hi("#code");if(o){if(Vs=o.value.toUpperCase().replace(/[^A-Z2-9]/g,""),Vs.length!==6){o.focus();return}history.replaceState(null,"","#"+Vs)}if(!a){hi("#name").focus();return}Et.name=a,Et.obst=t,Et.host=hi("#host").checked,Et.stand=Date.now(),qf(),rh(),cn.innerHTML='<div class="warte"><h2 class="titel">Verbinde \u2026</h2></div>',document.activeElement?.blur?.(),Ai?(Ai.puls(),na&&setTimeout(()=>Yf(na),0)):Jf()})}function vl(){if(jn){try{jn.ende()}catch(i){console.error(i)}jn=null}cn.innerHTML="",cn.className=""}function Yf(i){if(na=i,i.raus){(Et.stand>1||ta)&&(vl(),cn.innerHTML='<div class="warte"><h2 class="titel">Du bist raus</h2><p>Die Leinwand hat dich entfernt.</p><button type="button" class="haupt titel" id="wieder">Wieder mitspielen</button></div>',hi("#wieder").onclick=()=>{Et.stand=Date.now(),Ai.puls()});return}if(Et.host&&!i.ich.host&&(Et.host=!1),i.ich.obst!==Et.obst&&(Et.obst=i.ich.obst,qf()),document.body.style.setProperty("--ich",vh(i.ich.obst)),!cn.querySelector(".anmeldung")){if(i.spiel&&$f[i.spiel]){if(jn?.id!==i.spiel){vl();let e=document.createElement("div");e.className="spielflaeche",cn.append(e);let t=i.spiel,n=document.createElement("div");n.style.minHeight="100%",e.append(n),jn=$f[t].start(n,{ich:Et.pid,ton:Ws,brumm:Xf,tun:s=>Ai.tun({spiel:t,d:s}),fluechtig:s=>Ai.fluechtig({spiel:t,d:s})}),jn.id=t}i.d&&jn.sicht(i.d);return}vl(),cn.innerHTML=`<div class="warte">${oa(i.ich.obst,"froh")}<h2 class="titel">Hallo ${sh(i.ich.name)}!</h2>${i.ich.host?'<p>Du leitest. Was spielt ihr?</p><button type="button" class="haupt titel" data-start="quiz">Obsthof Duell</button><button type="button" class="haupt titel" data-start="bombe">F\xFCnf vor Wumms</button>':`<p>Gleich geht es auf der Leinwand los.${i.leiter?` ${sh(i.leiter)} leitet.`:""}</p>`}<div class="mini">${i.leute.map(e=>oa(e.obst,e.online?"froh":"denkt")).join("")}</div><button type="button" class="leise" id="aendern">Name oder Obst \xE4ndern</button></div>`,hi("#aendern").onclick=()=>Qf(!0)}}cn.addEventListener("click",i=>{let e=i.target.closest("[data-start]");e&&(Ws.start(),Ai.tun({rahmen:"spiel",id:e.dataset.start}),e.textContent="Startet \u2026")});addEventListener("pointerdown",()=>Ws.start());var C2=i=>{Zf=i,hi("#netz").hidden=i||!Ai};async function Jf(){Ai=await xh({code:Vs,pid:Et.pid,person:()=>({name:Et.name,obst:Et.obst,host:Et.host,stand:Et.stand}),sicht:Yf,direkt:i=>{jn&&i.spiel===jn.id&&jn.direkt?.(i.d)},status:C2}),setTimeout(()=>{!na&&!Zf&&(cn.innerHTML='<div class="warte"><h2 class="titel">Leinwand nicht gefunden</h2><p>Stimmt der Code? L\xE4uft die Seite auf dem Laptop? Ich probiere es weiter.</p><button type="button" class="leise" id="nochmal">Code neu eingeben</button></div>',hi("#nochmal").onclick=()=>{location.hash="",location.reload()})},9e3)}async function rh(){try{document.visibilityState==="visible"&&await navigator.wakeLock?.request("screen")}catch{}}document.addEventListener("visibilitychange",rh);addEventListener("hashchange",()=>location.reload());Vs.length===6&&Et.name?(cn.innerHTML='<div class="warte"><h2 class="titel">Verbinde \u2026</h2></div>',Jf(),rh()):Qf();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
