var is=function(i,e){let s=i,r=Qs[e],o=null,a=0,l=null,c=[],h={},d=function(p,v){a=s*4+17,o=(function(T){let E=new Array(T);for(let C=0;C<T;C+=1){E[C]=new Array(T);for(let L=0;L<T;L+=1)E[C][L]=null}return E})(a),f(0,0),f(a-7,0),f(0,a-7),b(),g(),x(p,v),s>=7&&m(p),l==null&&(l=S(s,r,c)),_(l,v)},f=function(p,v){for(let T=-1;T<=7;T+=1)if(!(p+T<=-1||a<=p+T))for(let E=-1;E<=7;E+=1)v+E<=-1||a<=v+E||(0<=T&&T<=6&&(E==0||E==6)||0<=E&&E<=6&&(T==0||T==6)||2<=T&&T<=4&&2<=E&&E<=4?o[p+T][v+E]=!0:o[p+T][v+E]=!1)},u=function(){let p=0,v=0;for(let T=0;T<8;T+=1){d(!0,T);let E=pi.getLostPoint(h);(T==0||p>E)&&(p=E,v=T)}return v},g=function(){for(let p=8;p<a-8;p+=1)o[p][6]==null&&(o[p][6]=p%2==0);for(let p=8;p<a-8;p+=1)o[6][p]==null&&(o[6][p]=p%2==0)},b=function(){let p=pi.getPatternPosition(s);for(let v=0;v<p.length;v+=1)for(let T=0;T<p.length;T+=1){let E=p[v],C=p[T];if(o[E][C]==null)for(let L=-2;L<=2;L+=1)for(let k=-2;k<=2;k+=1)L==-2||L==2||k==-2||k==2||L==0&&k==0?o[E+L][C+k]=!0:o[E+L][C+k]=!1}},m=function(p){let v=pi.getBCHTypeNumber(s);for(let T=0;T<18;T+=1){let E=!p&&(v>>T&1)==1;o[Math.floor(T/3)][T%3+a-8-3]=E}for(let T=0;T<18;T+=1){let E=!p&&(v>>T&1)==1;o[T%3+a-8-3][Math.floor(T/3)]=E}},x=function(p,v){let T=r<<3|v,E=pi.getBCHTypeInfo(T);for(let C=0;C<15;C+=1){let L=!p&&(E>>C&1)==1;C<6?o[C][8]=L:C<8?o[C+1][8]=L:o[a-15+C][8]=L}for(let C=0;C<15;C+=1){let L=!p&&(E>>C&1)==1;C<8?o[8][a-C-1]=L:C<9?o[8][15-C-1+1]=L:o[8][15-C-1]=L}o[a-8][8]=!p},_=function(p,v){let T=-1,E=a-1,C=7,L=0,k=pi.getMaskFunction(v);for(let O=a-1;O>0;O-=2)for(O==6&&(O-=1);;){for(let B=0;B<2;B+=1)if(o[E][O-B]==null){let Z=!1;L<p.length&&(Z=(p[L]>>>C&1)==1),k(E,O-B)&&(Z=!Z),o[E][O-B]=Z,C-=1,C==-1&&(L+=1,C=7)}if(E+=T,E<0||a<=E){E-=T,T=-T;break}}},A=function(p,v){let T=0,E=0,C=0,L=new Array(v.length),k=new Array(v.length);for(let z=0;z<v.length;z+=1){let Q=v[z].dataCount,$=v[z].totalCount-Q;E=Math.max(E,Q),C=Math.max(C,$),L[z]=new Array(Q);for(let Be=0;Be<L[z].length;Be+=1)L[z][Be]=255&p.getBuffer()[Be+T];T+=Q;let se=pi.getErrorCorrectPolynomial($),Re=Ys(L[z],se.getLength()-1).mod(se);k[z]=new Array(se.getLength()-1);for(let Be=0;Be<k[z].length;Be+=1){let J=Be+Re.getLength()-k[z].length;k[z][Be]=J>=0?Re.getAt(J):0}}let O=0;for(let z=0;z<v.length;z+=1)O+=v[z].totalCount;let B=new Array(O),Z=0;for(let z=0;z<E;z+=1)for(let Q=0;Q<v.length;Q+=1)z<L[Q].length&&(B[Z]=L[Q][z],Z+=1);for(let z=0;z<C;z+=1)for(let Q=0;Q<v.length;Q+=1)z<k[Q].length&&(B[Z]=k[Q][z],Z+=1);return B},S=function(p,v,T){let E=Ah.getRSBlocks(p,v),C=Rh();for(let k=0;k<T.length;k+=1){let O=T[k];C.put(O.getMode(),4),C.put(O.getLength(),pi.getLengthInBits(O.getMode(),p)),O.write(C)}let L=0;for(let k=0;k<E.length;k+=1)L+=E[k].dataCount;if(C.getLengthInBits()>L*8)throw"code length overflow. ("+C.getLengthInBits()+">"+L*8+")";for(C.getLengthInBits()+4<=L*8&&C.put(0,4);C.getLengthInBits()%8!=0;)C.putBit(!1);for(;!(C.getLengthInBits()>=L*8||(C.put(236,8),C.getLengthInBits()>=L*8));)C.put(17,8);return A(C,E)};h.addData=function(p,v){v=v||"Byte";let T=null;switch(v){case"Numeric":T=Iu(p);break;case"Alphanumeric":T=Pu(p);break;case"Byte":T=ku(p);break;case"Kanji":T=Lu(p);break;default:throw"mode:"+v}c.push(T),l=null},h.isDark=function(p,v){if(p<0||a<=p||v<0||a<=v)throw p+","+v;return o[p][v]},h.getModuleCount=function(){return a},h.make=function(){if(s<1){let p=1;for(;p<40;p++){let v=Ah.getRSBlocks(p,r),T=Rh();for(let C=0;C<c.length;C++){let L=c[C];T.put(L.getMode(),4),T.put(L.getLength(),pi.getLengthInBits(L.getMode(),p)),L.write(T)}let E=0;for(let C=0;C<v.length;C++)E+=v[C].dataCount;if(T.getLengthInBits()<=E*8)break}s=p}d(!1,u())},h.createTableTag=function(p,v){p=p||2,v=typeof v>"u"?p*4:v;let T="";T+='<table style="',T+=" border-width: 0px; border-style: none;",T+=" border-collapse: collapse;",T+=" padding: 0px; margin: "+v+"px;",T+='">',T+="<tbody>";for(let E=0;E<h.getModuleCount();E+=1){T+="<tr>";for(let C=0;C<h.getModuleCount();C+=1)T+='<td style="',T+=" border-width: 0px; border-style: none;",T+=" border-collapse: collapse;",T+=" padding: 0px; margin: 0px;",T+=" width: "+p+"px;",T+=" height: "+p+"px;",T+=" background-color: ",T+=h.isDark(E,C)?"#000000":"#ffffff",T+=";",T+='"/>';T+="</tr>"}return T+="</tbody>",T+="</table>",T},h.createSvgTag=function(p,v,T,E){let C={};typeof arguments[0]=="object"&&(C=arguments[0],p=C.cellSize,v=C.margin,T=C.alt,E=C.title),p=p||2,v=typeof v>"u"?p*4:v,T=typeof T=="string"?{text:T}:T||{},T.text=T.text||null,T.id=T.text?T.id||"qrcode-description":null,E=typeof E=="string"?{text:E}:E||{},E.text=E.text||null,E.id=E.text?E.id||"qrcode-title":null;let L=h.getModuleCount()*p+v*2,k,O,B,Z,z="",Q;for(Q="l"+p+",0 0,"+p+" -"+p+",0 0,-"+p+"z ",z+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',z+=C.scalable?"":' width="'+L+'px" height="'+L+'px"',z+=' viewBox="0 0 '+L+" "+L+'" ',z+=' preserveAspectRatio="xMinYMin meet"',z+=E.text||T.text?' role="img" aria-labelledby="'+P([E.id,T.id].join(" ").trim())+'"':"",z+=">",z+=E.text?'<title id="'+P(E.id)+'">'+P(E.text)+"</title>":"",z+=T.text?'<description id="'+P(T.id)+'">'+P(T.text)+"</description>":"",z+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',z+='<path d="',B=0;B<h.getModuleCount();B+=1)for(Z=B*p+v,k=0;k<h.getModuleCount();k+=1)h.isDark(B,k)&&(O=k*p+v,z+="M"+O+","+Z+Q);return z+='" stroke="transparent" fill="black"/>',z+="</svg>",z},h.createDataURL=function(p,v){p=p||2,v=typeof v>"u"?p*4:v;let T=h.getModuleCount()*p+v*2,E=v,C=T-v;return Fu(T,T,function(L,k){if(E<=L&&L<C&&E<=k&&k<C){let O=Math.floor((L-E)/p),B=Math.floor((k-E)/p);return h.isDark(B,O)?0:1}else return 1})},h.createImgTag=function(p,v,T){p=p||2,v=typeof v>"u"?p*4:v;let E=h.getModuleCount()*p+v*2,C="";return C+="<img",C+=' src="',C+=h.createDataURL(p,v),C+='"',C+=' width="',C+=E,C+='"',C+=' height="',C+=E,C+='"',T&&(C+=' alt="',C+=P(T),C+='"'),C+="/>",C};let P=function(p){let v="";for(let T=0;T<p.length;T+=1){let E=p.charAt(T);switch(E){case"<":v+="&lt;";break;case">":v+="&gt;";break;case"&":v+="&amp;";break;case'"':v+="&quot;";break;default:v+=E;break}}return v},w=function(p){p=typeof p>"u"?2:p;let T=h.getModuleCount()*1+p*2,E=p,C=T-p,L,k,O,B,Z,z={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},Q={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},$="";for(L=0;L<T;L+=2){for(O=Math.floor((L-E)/1),B=Math.floor((L+1-E)/1),k=0;k<T;k+=1)Z="\u2588",E<=k&&k<C&&E<=L&&L<C&&h.isDark(O,Math.floor((k-E)/1))&&(Z=" "),E<=k&&k<C&&E<=L+1&&L+1<C&&h.isDark(B,Math.floor((k-E)/1))?Z+=" ":Z+="\u2588",$+=p<1&&L+1>=C?Q[Z]:z[Z];$+=`
`}return T%2&&p>0?$.substring(0,$.length-T-1)+Array(T+1).join("\u2580"):$.substring(0,$.length-1)};return h.createASCII=function(p,v){if(p=p||1,p<2)return w(v);p-=1,v=typeof v>"u"?p*2:v;let T=h.getModuleCount()*p+v*2,E=v,C=T-v,L,k,O,B,Z=Array(p+1).join("\u2588\u2588"),z=Array(p+1).join("  "),Q="",$="";for(L=0;L<T;L+=1){for(O=Math.floor((L-E)/p),$="",k=0;k<T;k+=1)B=1,E<=k&&k<C&&E<=L&&L<C&&h.isDark(O,Math.floor((k-E)/p))&&(B=0),$+=B?Z:z;for(O=0;O<p;O+=1)Q+=$+`
`}return Q.substring(0,Q.length-1)},h.renderTo2dContext=function(p,v){v=v||2;let T=h.getModuleCount();for(let E=0;E<T;E++)for(let C=0;C<T;C++)p.fillStyle=h.isDark(E,C)?"black":"white",p.fillRect(C*v,E*v,v,v)},h};is.stringToBytes=function(i){let e=[];for(let t=0;t<i.length;t+=1){let n=i.charCodeAt(t);e.push(n&255)}return e};is.createStringToBytes=function(i,e){let t=(function(){let s=Nu(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},o=0,a={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),d=r(),f=String.fromCharCode(l<<8|c),u=h<<8|d;a[f]=u,o+=1}if(o!=e)throw o+" != "+e;return a})(),n=63;return function(s){let r=[];for(let o=0;o<s.length;o+=1){let a=s.charCodeAt(o);if(a<128)r.push(a);else{let l=t[s.charAt(o)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var $t={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Qs={L:1,M:0,Q:3,H:2},ui={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},pi=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,t=7973,n=21522,s={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return s.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return(o<<10|a)^n},s.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return o<<12|a},s.getPatternPosition=function(o){return i[o-1]},s.getMaskFunction=function(o){switch(o){case ui.PATTERN000:return function(a,l){return(a+l)%2==0};case ui.PATTERN001:return function(a,l){return a%2==0};case ui.PATTERN010:return function(a,l){return l%3==0};case ui.PATTERN011:return function(a,l){return(a+l)%3==0};case ui.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case ui.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case ui.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case ui.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+o}},s.getErrorCorrectPolynomial=function(o){let a=Ys([1],0);for(let l=0;l<o;l+=1)a=a.multiply(Ys([1,mi.gexp(l)],0));return a},s.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case $t.MODE_NUMBER:return 10;case $t.MODE_ALPHA_NUM:return 9;case $t.MODE_8BIT_BYTE:return 8;case $t.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case $t.MODE_NUMBER:return 12;case $t.MODE_ALPHA_NUM:return 11;case $t.MODE_8BIT_BYTE:return 16;case $t.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case $t.MODE_NUMBER:return 14;case $t.MODE_ALPHA_NUM:return 13;case $t.MODE_8BIT_BYTE:return 16;case $t.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},s.getLostPoint=function(o){let a=o.getModuleCount(),l=0;for(let d=0;d<a;d+=1)for(let f=0;f<a;f+=1){let u=0,g=o.isDark(d,f);for(let b=-1;b<=1;b+=1)if(!(d+b<0||a<=d+b))for(let m=-1;m<=1;m+=1)f+m<0||a<=f+m||b==0&&m==0||g==o.isDark(d+b,f+m)&&(u+=1);u>5&&(l+=3+u-5)}for(let d=0;d<a-1;d+=1)for(let f=0;f<a-1;f+=1){let u=0;o.isDark(d,f)&&(u+=1),o.isDark(d+1,f)&&(u+=1),o.isDark(d,f+1)&&(u+=1),o.isDark(d+1,f+1)&&(u+=1),(u==0||u==4)&&(l+=3)}for(let d=0;d<a;d+=1)for(let f=0;f<a-6;f+=1)o.isDark(d,f)&&!o.isDark(d,f+1)&&o.isDark(d,f+2)&&o.isDark(d,f+3)&&o.isDark(d,f+4)&&!o.isDark(d,f+5)&&o.isDark(d,f+6)&&(l+=40);for(let d=0;d<a;d+=1)for(let f=0;f<a-6;f+=1)o.isDark(f,d)&&!o.isDark(f+1,d)&&o.isDark(f+2,d)&&o.isDark(f+3,d)&&o.isDark(f+4,d)&&!o.isDark(f+5,d)&&o.isDark(f+6,d)&&(l+=40);let c=0;for(let d=0;d<a;d+=1)for(let f=0;f<a;f+=1)o.isDark(f,d)&&(c+=1);let h=Math.abs(100*c/a/a-50)/5;return l+=h*10,l},s})(),mi=(function(){let i=new Array(256),e=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)e[i[n]]=n;let t={};return t.glog=function(n){if(n<1)throw"glog("+n+")";return e[n]},t.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},t})(),Ys=function(i,e){if(typeof i.length>"u")throw i.length+"/"+e;let t=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+e);for(let o=0;o<i.length-s;o+=1)r[o]=i[o+s];return r})(),n={};return n.getAt=function(s){return t[s]},n.getLength=function(){return t.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let o=0;o<n.getLength();o+=1)for(let a=0;a<s.getLength();a+=1)r[o+a]^=mi.gexp(mi.glog(n.getAt(o))+mi.glog(s.getAt(a)));return Ys(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=mi.glog(n.getAt(0))-mi.glog(s.getAt(0)),o=new Array(n.getLength());for(let a=0;a<n.getLength();a+=1)o[a]=n.getAt(a);for(let a=0;a<s.getLength();a+=1)o[a]^=mi.gexp(mi.glog(s.getAt(a))+r);return Ys(o,0).mod(s)},n},Ah=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],e=function(s,r){let o={};return o.totalCount=s,o.dataCount=r,o},t={},n=function(s,r){switch(r){case Qs.L:return i[(s-1)*4+0];case Qs.M:return i[(s-1)*4+1];case Qs.Q:return i[(s-1)*4+2];case Qs.H:return i[(s-1)*4+3];default:return}};return t.getRSBlocks=function(s,r){let o=n(s,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let a=o.length/3,l=[];for(let c=0;c<a;c+=1){let h=o[c*3+0],d=o[c*3+1],f=o[c*3+2];for(let u=0;u<h;u+=1)l.push(e(d,f))}return l},t})(),Rh=function(){let i=[],e=0,t={};return t.getBuffer=function(){return i},t.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},t.put=function(n,s){for(let r=0;r<s;r+=1)t.putBit((n>>>s-r-1&1)==1)},t.getLengthInBits=function(){return e},t.putBit=function(n){let s=Math.floor(e/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>e%8),e+=1},t},Iu=function(i){let e=$t.MODE_NUMBER,t=i,n={};n.getMode=function(){return e},n.getLength=function(o){return t.length},n.write=function(o){let a=t,l=0;for(;l+2<a.length;)o.put(s(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?o.put(s(a.substring(l,l+1)),4):a.length-l==2&&o.put(s(a.substring(l,l+2)),7))};let s=function(o){let a=0;for(let l=0;l<o.length;l+=1)a=a*10+r(o.charAt(l));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return n},Pu=function(i){let e=$t.MODE_ALPHA_NUM,t=i,n={};n.getMode=function(){return e},n.getLength=function(r){return t.length},n.write=function(r){let o=t,a=0;for(;a+1<o.length;)r.put(s(o.charAt(a))*45+s(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(s(o.charAt(a)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},ku=function(i){let e=$t.MODE_8BIT_BYTE,t=i,n=is.stringToBytes(i),s={};return s.getMode=function(){return e},s.getLength=function(r){return n.length},s.write=function(r){for(let o=0;o<n.length;o+=1)r.put(n[o],8)},s},Lu=function(i){let e=$t.MODE_KANJI,t=i,n=is.stringToBytes;(function(o,a){let l=n(o);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return e},r.getLength=function(o){return~~(s.length/2)},r.write=function(o){let a=s,l=0;for(;l+1<a.length;){let c=(255&a[l])<<8|255&a[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),o.put(c,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},r},Ch=function(){let i=[],e={};return e.writeByte=function(t){i.push(t&255)},e.writeShort=function(t){e.writeByte(t),e.writeByte(t>>>8)},e.writeBytes=function(t,n,s){n=n||0,s=s||t.length;for(let r=0;r<s;r+=1)e.writeByte(t[r+n])},e.writeString=function(t){for(let n=0;n<t.length;n+=1)e.writeByte(t.charCodeAt(n))},e.toByteArray=function(){return i},e.toString=function(){let t="";t+="[";for(let n=0;n<i.length;n+=1)n>0&&(t+=","),t+=i[n];return t+="]",t},e},Du=function(){let i=0,e=0,t=0,n="",s={},r=function(a){n+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return s.writeByte=function(a){for(i=i<<8|a&255,e+=8,t+=1;e>=6;)r(i>>>e-6),e-=6},s.flush=function(){if(e>0&&(r(i<<6-e),i=0,e=0),t%3!=0){let a=3-t%3;for(let l=0;l<a;l+=1)n+="="}},s.toString=function(){return n},s},Nu=function(i){let e=i,t=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(t>=e.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=e.charAt(t);if(t+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|o(l.charCodeAt(0)),s+=6}let a=n>>>s-8&255;return s-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},zu=function(i,e){let t=i,n=e,s=new Array(i*e),r={};r.setPixel=function(c,h,d){s[h*t+c]=d},r.write=function(c){c.writeString("GIF87a"),c.writeShort(t),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(t),c.writeShort(n),c.writeByte(0);let h=2,d=a(h);c.writeByte(h);let f=0;for(;d.length-f>255;)c.writeByte(255),c.writeBytes(d,f,255),f+=255;c.writeByte(d.length-f),c.writeBytes(d,f,d.length-f),c.writeByte(0),c.writeString(";")};let o=function(c){let h=c,d=0,f=0,u={};return u.write=function(g,b){if(g>>>b)throw"length over";for(;d+b>=8;)h.writeByte(255&(g<<d|f)),b-=8-d,g>>>=8-d,f=0,d=0;f=g<<d|f,d=d+b},u.flush=function(){d>0&&h.writeByte(f)},u},a=function(c){let h=1<<c,d=(1<<c)+1,f=c+1,u=l();for(let _=0;_<h;_+=1)u.add(String.fromCharCode(_));u.add(String.fromCharCode(h)),u.add(String.fromCharCode(d));let g=Ch(),b=o(g);b.write(h,f);let m=0,x=String.fromCharCode(s[m]);for(m+=1;m<s.length;){let _=String.fromCharCode(s[m]);m+=1,u.contains(x+_)?x=x+_:(b.write(u.indexOf(x),f),u.size()<4095&&(u.size()==1<<f&&(f+=1),u.add(x+_)),x=_)}return b.write(u.indexOf(x),f),b.write(d,f),b.flush(),g.toByteArray()},l=function(){let c={},h=0,d={};return d.add=function(f){if(d.contains(f))throw"dup key:"+f;c[f]=h,h+=1},d.size=function(){return h},d.indexOf=function(f){return c[f]},d.contains=function(f){return typeof c[f]<"u"},d};return r},Fu=function(i,e,t){let n=zu(i,e);for(let a=0;a<e;a+=1)for(let l=0;l<i;l+=1)n.setPixel(l,a,t(l,a));let s=Ch();n.write(s);let r=Du(),o=s.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r},Ih=is,yx=is.stringToBytes;var Uu=["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt"],ra=new TextEncoder,Ou=new TextDecoder,Ph=(i=10)=>Array.from(crypto.getRandomValues(new Uint8Array(i)),e=>"abcdefghijkmnpqrstuvwxyz23456789"[e%32]).join(""),kh=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),i=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[i%32]).join(""),_l=class{constructor(e,t,n,s){Object.assign(this,{url:e,thema:t,an:n,status:s,offen:!1,warte:500,zu:!1}),this.verbinde()}verbinde(){if(this.zu)return;clearTimeout(this.neu),this.puffer=new Uint8Array(0);let e;try{e=new WebSocket(this.url,"mqtt")}catch{this.spaeter();return}this.w=e,e.binaryType="arraybuffer",this.wache=setTimeout(()=>{this.offen||e.close()},8e3),e.onopen=()=>{let t=this.text("ohs"+Ph(14));e.send(this.paket(16,[...this.text("MQTT"),4,2,0,25,...t]))},e.onmessage=t=>{this.w===e&&this.lies(new Uint8Array(t.data))},e.onclose=()=>{this.w===e&&(this.w=null,this.aus(),this.spaeter())},e.onerror=()=>{}}spaeter(){this.zu||(clearTimeout(this.neu),this.neu=setTimeout(()=>this.verbinde(),this.warte),this.warte=Math.min(8e3,this.warte*1.7))}aus(){clearInterval(this.puls),clearTimeout(this.wache),this.offen&&(this.offen=!1,this.status())}text(e){let t=ra.encode(e);return[t.length>>8,t.length&255,...t]}paket(e,t){let n=[],s=t.length;do{let o=s%128;s=Math.floor(s/128),s&&(o|=128),n.push(o)}while(s);let r=new Uint8Array(1+n.length+t.length);return r[0]=e,r.set(n,1),r.set(t,1+n.length),r}lies(e){let t=new Uint8Array(this.puffer.length+e.length);t.set(this.puffer),t.set(e,this.puffer.length);let n=0;for(;!(t.length-n<2);){let s=0,r=1,o=n+1,a;do{if(o>=t.length){this.puffer=t.slice(n);return}a=t[o++],s+=(a&127)*r,r*=128}while(a&128);if(t.length<o+s)break;this.nimm(t[n]>>4,t.subarray(o,o+s)),n=o+s}this.puffer=t.slice(n)}nimm(e,t){if(this.zuletzt=Date.now(),e===2){if(t[1]!==0){this.w?.close();return}clearTimeout(this.wache),this.warte=500,this.offen=!0,this.w.send(this.paket(130,[0,1,...this.text(this.thema),0])),clearInterval(this.puls),this.puls=setInterval(()=>{Date.now()-this.zuletzt>24e3?this.w?.close():this.w?.send(new Uint8Array([192,0]))},9e3),this.status()}else if(e===3){let n=t[0]<<8|t[1];this.an(t.slice(2+n))}}sende(e,t){if(!this.offen||this.w?.readyState!==1)return!1;let n=this.text(e),s=new Uint8Array(n.length+t.length);return s.set(n),s.set(t,n.length),this.w.send(this.paket(48,s)),!0}schliess(){this.zu=!0,clearTimeout(this.neu),clearInterval(this.puls),clearTimeout(this.wache),this.w?.close()}};async function Bu(i){let e=await crypto.subtle.importKey("raw",ra.encode("obsthof-"+i),"PBKDF2",!1,["deriveBits"]),t=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:ra.encode("silvester-2026"),iterations:6e4},e,384));return{key:await crypto.subtle.importKey("raw",t.slice(0,32),"AES-GCM",!1,["encrypt","decrypt"]),thema:"ohs26/"+Array.from(t.slice(32),n=>n.toString(16).padStart(2,"0")).join("")}}async function Hu(i,e,t,n){let{key:s,thema:r}=await Bu(i),o=Ph(8),a=new Map,l=0,c=[],h=async f=>{try{let u=JSON.parse(Ou.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:f.slice(0,12)},s,f.slice(12)))),g=a.get(u.v)||new Set;if(g.has(u.n))return;if(g.add(u.n),g.size>400){for(let b of g)if(g.delete(b),g.size<200)break}a.set(u.v,g),t(u.d,u.v)}catch{}},d=()=>n(c.some(f=>f.offen),c.filter(f=>f.offen).length);return c=Uu.map(f=>new _l(f,r+e,h,d)),{async sende(f,u){let g=crypto.getRandomValues(new Uint8Array(12)),b=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:g},s,ra.encode(JSON.stringify({v:o,n:++l,d:u})))),m=new Uint8Array(12+b.length);return m.set(g),m.set(b,12),c.map(x=>x.sende(r+f,m)).some(Boolean)},wecke(){c.forEach(f=>{!f.offen&&!f.zu&&(f.warte=500,f.w||f.verbinde())})},schliess(){c.forEach(f=>f.schliess())}}}async function Lh({code:i,sicht:e,nachricht:t,puls:n,status:s}){let r=Date.now(),o=new Map,a=await Hu(i,"/l",h=>{if(!h||!h.pid)return;let d=o.get(h.pid);if((!d||d.sitzung!==h.sitzung)&&o.set(h.pid,{sitzung:h.sitzung,n:new Set}),n(h.pid,h),h.t==="puls"){h.rev!==r?l(h.pid):a.sende("/h/"+h.pid,{t:"da"});return}if(h.t==="fluechtig"){t(h.pid,h.d,!0);return}if(h.t==="tun"){a.sende("/h/"+h.pid,{t:"ok",n:h.n});let f=o.get(h.pid).n;if(f.has(h.n))return;f.add(h.n),t(h.pid,h.d,!1)}},s),l=h=>a.sende("/h/"+h,{t:"sicht",rev:r,d:e(h)}),c=!1;return{neu(h){r=Math.max(r+1,Date.now()),!c&&(c=!0,queueMicrotask(()=>{c=!1,(typeof h=="function"?h():h).forEach(l)}))},direkt(h,d){a.sende("/h/"+h,{t:"direkt",d})},schliess:a.schliess}}var gi={an:!0,ctx:null,aus:null,start(){let i=window.AudioContext||window.webkitAudioContext;if(i){if(!this.ctx){this.ctx=new i,this.aus=this.ctx.createGain();let e=this.ctx.createDynamicsCompressor();this.aus.connect(e).connect(this.ctx.destination)}this.aus.gain.value=this.an?.8:0,this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{})}},schalte(){return this.an=!this.an,this.start(),this.an},ton(i,e=.12,{typ:t="sine",laut:n=.2,wann:s=0,zu:r=i}={}){if(!this.ctx||!this.an)return;let o=this.ctx.currentTime+s,a=this.ctx.createOscillator(),l=this.ctx.createGain();a.type=t,a.frequency.setValueAtTime(i,o),a.frequency.exponentialRampToValueAtTime(Math.max(20,r),o+e),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(n,o+.012),l.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(l).connect(this.aus),a.start(o),a.stop(o+e+.02)},rausch(i,e,t,n=0){if(!this.ctx||!this.an)return;let s=this.ctx.currentTime+n,r=Math.floor(this.ctx.sampleRate*i),o=this.ctx.createBuffer(1,r,this.ctx.sampleRate),a=o.getChannelData(0);for(let d=0;d<r;d++)a[d]=(Math.random()*2-1)*(1-d/r)**2.5;let l=this.ctx.createBufferSource(),c=this.ctx.createBiquadFilter(),h=this.ctx.createGain();l.buffer=o,c.type="lowpass",c.frequency.value=t,h.gain.value=e,l.connect(c).connect(h).connect(this.aus),l.start(s)},klick(){this.ton(900,.04,{typ:"square",laut:.05,zu:500})},tick(i){this.ton(i?1500:1e3,.035,{typ:"triangle",laut:i?.16:.08})},gut(){[523,659,784,1047].forEach((i,e)=>this.ton(i,.18,{typ:"triangle",laut:.24,wann:e*.07}))},falsch(){this.ton(196,.5,{typ:"sawtooth",laut:.2,zu:80}),this.ton(147,.5,{typ:"sawtooth",laut:.16,zu:60})},buzz(){this.ton(330,.16,{typ:"square",laut:.18}),this.ton(660,.34,{typ:"square",laut:.14,wann:.09})},dazu(){this.ton(440,.1,{typ:"triangle"}),this.ton(660,.16,{typ:"triangle",wann:.08})},wusch(){this.rausch(.35,.18,2400)},trommel(i=1.6){for(let e=0;e<i;e+=.06)this.rausch(.05,.05+.18*e/i,900+900*e/i,e)},sieg(){[523,523,659,784,659,784,1047].forEach((i,e)=>{this.ton(i,e===6?.8:.18,{typ:"triangle",laut:.26,wann:e*.15}),this.ton(i/2,e===6?.8:.18,{typ:"sawtooth",laut:.07,wann:e*.15})})},peng(i=.35){this.rausch(.7,i,500+Math.random()*700),this.rausch(.5,i*.35,6e3,.12)}};var ss=(i,e,t=0,n=1)=>`<path transform="translate(${i} ${e}) rotate(${t}) scale(${n})" d="M0 0C6-22 34-32 58-22C48 2 22 12 0 0Z" fill="#3fae52" stroke="#1c6b34" stroke-width="4"/><path transform="translate(${i} ${e}) rotate(${t}) scale(${n})" d="M4-2Q26-14 46-18" fill="none" stroke="#1c6b34" stroke-width="3"/>`,Ml=i=>`<path d="${i}" fill="none" stroke="#6b4226" stroke-width="9" stroke-linecap="round"/>`,Js={apfel:{name:"Apfel",farbe:"#ff4254",dunkel:"#a80f2c",k:"M100 62C122 40 178 44 182 98C186 148 142 188 120 186C110 185 108 180 100 180C92 180 90 185 80 186C58 188 14 148 18 98C22 44 78 40 100 62Z",oben:Ml("M100 62Q98 38 110 22")+ss(104,44,0,.95),y:0},orange:{name:"Orange",farbe:"#ff9a2e",dunkel:"#c45a00",k:"M100 34A78 78 0 1 1 99.900 34Z",oben:ss(100,38,-8,1)+'<g fill="#c45a00" opacity=".45"><circle cx="46" cy="138" r="3.500"/><circle cx="60" cy="160" r="3.500"/><circle cx="150" cy="150" r="3.500"/><circle cx="160" cy="126" r="3.500"/><circle cx="138" cy="170" r="3.500"/><circle cx="38" cy="112" r="3"/></g>',y:2},zitrone:{name:"Zitrone",farbe:"#ffdc33",dunkel:"#c79a00",k:"M100 36C142 34 168 66 172 96C184 102 192 112 186 122C180 130 168 128 162 138C146 170 122 180 96 180C56 180 32 154 28 124C16 118 8 108 14 98C20 90 32 92 38 82C50 52 72 38 100 36Z",oben:ss(112,40,-14,.9),y:2},limette:{name:"Limette",farbe:"#45d16c",dunkel:"#128040",k:"M100 34A78 76 0 1 1 99.900 34Z",oben:'<path d="M88 36q12 12 24 0l-4-12h-16Z" fill="#6b4226"/>'+ss(106,30,12,.85)+'<g fill="none" stroke="#b7ffca" stroke-width="5" stroke-linecap="round" opacity=".55"><path d="M42 78Q28 108 40 138"/></g>',y:2},blaubeere:{name:"Blaubeere",farbe:"#4a93ff",dunkel:"#1746a8",k:"M100 38A76 74 0 1 1 99.900 38Z",oben:'<path d="M62 50L70 22L88 36L100 14L112 36L130 22L138 50Q100 72 62 50Z" fill="#1c4fb8" stroke="#12347d" stroke-width="5" stroke-linejoin="round"/>',y:6},pflaume:{name:"Pflaume",farbe:"#a767ff",dunkel:"#5a22ad",k:"M100 30C150 26 178 72 172 118C166 162 134 186 100 186C66 186 34 162 28 118C22 72 50 26 100 30Z",oben:Ml("M100 32Q96 20 104 8")+ss(102,26,10,.85)+'<path d="M100 34Q74 70 82 74" fill="none" stroke="#5a22ad" stroke-width="5" opacity=".6"/>',y:4},himbeere:{name:"Himbeere",farbe:"#ff64b4",dunkel:"#b01468",k:"M100 48C140 34 178 58 172 104C166 150 128 190 100 190C72 190 34 150 28 104C22 58 60 34 100 48Z",oben:'<path d="M100 52L58 58L74 38L52 20L88 26L100 6L112 26L148 20L126 38L142 58Z" fill="#3fae52" stroke="#1c6b34" stroke-width="5" stroke-linejoin="round"/><g fill="none" stroke="#b01468" stroke-width="4" opacity=".5"><path d="M40 92a16 16 0 0 1 24-8M34 128a16 16 0 0 1 20-14M58 160a16 16 0 0 1 18-14M136 84a16 16 0 0 1 24 8M146 114a16 16 0 0 1 20 12M124 148a16 16 0 0 1 20 10"/></g>',y:6},birne:{name:"Birne",farbe:"#c5e34f",dunkel:"#7a9a10",k:"M100 28C126 28 132 54 138 78C146 100 176 112 172 146C168 176 134 188 100 188C66 188 32 176 28 146C24 112 54 100 62 78C68 54 74 28 100 28Z",oben:Ml("M100 30Q98 16 108 6")+ss(104,20,14,.8),y:18}},aa=Object.entries(Js).map(([i,e])=>({id:i,name:e.name,farbe:e.farbe})),Jn=i=>(Js[i]||Js.apfel).farbe,Vu=0;function Kn(i,e="normal"){let t=Js[i]||Js.apfel,n="o"+ ++Vu,s=104+t.y,r=a=>({froh:`<path d="M${a-14} ${s+3}Q${a} ${s-17} ${a+14} ${s+3}" fill="none" stroke="#1a1330" stroke-width="8" stroke-linecap="round"/>`,traurig:`<ellipse cx="${a}" cy="${s}" rx="15" ry="16" fill="#fff"/><circle cx="${a}" cy="${s+6}" r="8" fill="#1a1330"/><path d="M${a-18} ${s-(a<100?12:22)}L${a+18} ${s-(a<100?22:12)}" stroke="#1a1330" stroke-width="7" stroke-linecap="round"/>`,buzz:`<circle cx="${a}" cy="${s-2}" r="20" fill="#fff"/><circle cx="${a}" cy="${s-2}" r="8" fill="#1a1330"/>`,denkt:`<ellipse cx="${a}" cy="${s}" rx="15" ry="17" fill="#fff"/><circle cx="${a+5}" cy="${s-8}" r="8" fill="#1a1330"/>`})[e]||`<ellipse cx="${a}" cy="${s}" rx="15" ry="17" fill="#fff"/><circle cx="${a+2}" cy="${s+1}" r="8.500" fill="#1a1330"/><circle cx="${a+5}" cy="${s-3}" r="3" fill="#fff"/>`,o={froh:`<path d="M74 ${s+22}Q100 ${s+30} 126 ${s+22}Q122 ${s+58} 100 ${s+58}Q78 ${s+58} 74 ${s+22}Z" fill="#5c0f2a" stroke="#1a1330" stroke-width="5" stroke-linejoin="round"/><path d="M86 ${s+51}Q100 ${s+38} 114 ${s+51}Q100 ${s+60} 86 ${s+51}Z" fill="#ff7b93"/>`,traurig:`<path d="M80 ${s+44}Q100 ${s+24} 120 ${s+44}" fill="none" stroke="#1a1330" stroke-width="7" stroke-linecap="round"/><path d="M54 ${s+18}q-8 14 0 18q8-4 0-18Z" fill="#7fd0ff"/>`,buzz:`<ellipse cx="100" cy="${s+40}" rx="14" ry="17" fill="#5c0f2a" stroke="#1a1330" stroke-width="5"/>`,denkt:`<path d="M88 ${s+38}Q102 ${s+32} 114 ${s+36}" fill="none" stroke="#1a1330" stroke-width="7" stroke-linecap="round"/>`}[e]||`<path d="M80 ${s+28}Q100 ${s+46} 120 ${s+28}" fill="none" stroke="#1a1330" stroke-width="7" stroke-linecap="round"/>`;return`<svg class="obst" viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="${n}" cx=".34" cy=".26" r=".95"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".25" stop-color="#fff" stop-opacity=".12"/><stop offset=".6" stop-color="${t.dunkel}" stop-opacity="0"/><stop offset="1" stop-color="${t.dunkel}" stop-opacity=".95"/></radialGradient></defs>
    <path d="${t.k}" fill="${t.farbe}"/><path d="${t.k}" fill="url(#${n})" stroke="${t.dunkel}" stroke-width="5"/>${t.oben}${r(74)}${r(126)}${o}</svg>`}var xi=[{name:"Runde 1",kategorien:[{name:"Farbenblind",icon:"eule",fragen:[{typ:"farbe",motiv:"eule",frage:"Sie wei\xDF genau, dass du heute noch nicht ge\xFCbt hast. Welche Farbe hat die Duolingo-Eule?",wert:"#58cc02",antwort:"Duolingo-Gr\xFCn",text:"Duolingo nennt den Ton \u201EFeather Green\u201C. Und jetzt weiter mit der Spanisch-Lektion.",punkte:100},{typ:"farbe",motiv:"oger",frage:"\u201ERaus aus meinem Sumpf!\u201C Welche Farbe hat Shrek?",wert:"#a9b83a",antwort:"Shrek-Gr\xFCn, eher Olive",text:"Oger sind wie Zwiebeln: Sie haben Schichten. Farbwert nach Bildern gesch\xE4tzt.",punkte:200},{typ:"farbe",motiv:"kleid",frage:"2015 stritt das ganze Internet \xFCber dieses Kleid. Welche Farbe hat der Stoff in echt?",wert:"#2a3a9a",antwort:"K\xF6nigsblau",text:"Blau und schwarz, nicht wei\xDF und gold. Verkauft hat es die britische Marke Roman Originals. Farbwert gesch\xE4tzt.",punkte:300},{typ:"farbe",motiv:"hecke",frage:"Wenn es peinlich wird, verschwindet er r\xFCckw\xE4rts in der Hecke. Welche Farbe hat Homer Simpson?",wert:"#ffd90f",antwort:"Simpsons-Gelb",text:"Neinnn! Farbwert nach Bildern gesch\xE4tzt.",punkte:500}]},{name:"Das war 2026",icon:"kalender",fragen:[{typ:"offen",frage:"Ein weltweiter Ausfall legte 2026 Microsoft 365 lahm. Wie tauften es die Sp\xF6tter im Netz?",opt:["Microsoft 364","Microsoft 404","Microsoft 0815","Macrohard"],ok:0,antwort:"Microsoft 364",text:"Ein Tag im Jahr fehlte ja.",bild:"laptop",punkte:100},{typ:"offen",frage:"Ein Wirt in Bielefeld erwischt einen Einbrecher in der K\xFCche seines Restaurants. Was macht der da?",opt:["Er schl\xE4ft auf dem Tisch","Er sp\xFClt das Geschirr","Er kocht und isst Pudding","Er w\xE4rmt sich im Backofen die F\xFC\xDFe"],ok:2,antwort:"Er kocht und isst Pudding",text:"Der Mann behauptete, er arbeite dort. Der Wirt schloss von au\xDFen ab und rief die Polizei.",bild:"einbrecher",bildAuf:"pudding",punkte:200},{typ:"offen",frage:"Im November traf Bob Dylan im Vatikan den Papst. Was schenkte er ihm?",opt:["Eine Mundharmonika","Seine Autobiografie","Seinen Regenschirm","Ein Paar Cowboystiefel"],ok:1,antwort:"Seine Autobiografie",text:"Dylan ist 85 und kam mit schwarzer Kapuze und Regenschirm. Vom Papst gab es einen Rosenkranz zur\xFCck.",bild:"papst",punkte:300},{typ:"sort",frage:"F\xFCr Fortgeschrittene: Was kam zuerst?",items:[{t:"Voyager 1 ist einen Lichttag entfernt",d:"2026-11-18"},{t:"Das Finale des ESC steigt in Wien",d:"2026-05-16"},{t:"Die Ig-Nobelpreise werden in Z\xFCrich verliehen",d:"2026-09-03"},{t:"Ein Meteorit schl\xE4gt in Koblenz ein Dach durch",d:"2026-03-08"},{t:"Das Planetarium Jena wird 100",d:"2026-07-18"}],antwort:"Reihenfolge siehe Leinwand",text:"Der Meteorit hinterlie\xDF ein fu\xDFballgro\xDFes Loch und landete in einem Schlafzimmer, verletzt wurde niemand. Die Ig-Nobelpreise wurden zum ersten Mal au\xDFerhalb der USA verliehen.",punkte:500}]},{name:"KI oder echt?",icon:"roboter",fragen:[{typ:"wahr",foto:"k2",frage:"Ein frisch geschl\xFCpftes Pfauenk\xFCken. Echtes Foto oder KI?",opt:["KI","Echt"],ok:0,antwort:"KI",text:"Das Bild ging um die Welt, ist aber erfunden. Echte Pfauenk\xFCken sind braun und unscheinbar.",punkte:100},{typ:"wahr",foto:"k1",frage:"Ein bunter Geysir in der W\xFCste von Nevada. Echtes Foto oder KI?",opt:["KI","Echt"],ok:1,antwort:"Echt",text:"Der Fly Geyser. Entstanden ist er durch eine Bohrung von 1964, die nie richtig dicht wurde. Die Farben kommen von Algen, die Hitze m\xF6gen.",punkte:200},{typ:"wahr",foto:"k3",frage:"Ein \u201EBlauer Drache\u201C, angesp\xFClt an einem Strand in Australien. Echtes Foto oder KI?",opt:["KI","Echt"],ok:1,antwort:"Echt",text:"Glaucus atlanticus, eine Meeresschnecke von etwa drei Zentimetern. Sie treibt kopf\xFCber im Meer und frisst giftige Quallen.",punkte:300},{typ:"wahr",foto:"k4",frage:"Ein Berggrat in der Morgensonne, fotografiert mit der Drohne. Echtes Foto oder KI?",opt:["KI","Echt"],ok:0,antwort:"KI",text:"Den Berg gibt es nicht. Der Auftrag an die KI war eine \u201Eparadiesische, aber glaubw\xFCrdige Berglandschaft\u201C.",punkte:500}]},{name:"Obstsalat",icon:"apfel",fragen:[{typ:"wahr",frage:"Botanisch gesehen ist die Banane eine Beere, die Erdbeere aber nicht.",opt:["Wahr","Erfunden"],ok:0,antwort:"Wahr",text:"Die Erdbeere ist eine Sammelnussfrucht: Die N\xFCsschen sind die kleinen gelben Punkte au\xDFen.",bild:"banane",punkte:100},{typ:"offen",frage:"Welche Frucht darf man in Singapurs Metro nicht mitnehmen?",opt:["Die Drachenfrucht","Die Papaya","Die Durian","Die Mango"],ok:2,antwort:"Die Durian",text:"Sie hei\xDFt auch Stinkfrucht, und das aus gutem Grund.",bild:"ubahn",bildAuf:"durian",punkte:200},{typ:"schaetz",frage:"Ein Apfel schwimmt, weil so viel Luft in ihm steckt. Wie viel Prozent seines Volumens sind das ungef\xE4hr?",ziel:25,einheit:"Prozent",antwort:"Rund 25 Prozent",text:"Birnen haben deutlich weniger Luft und gehen deshalb oft unter.",bild:"apfel",punkte:300},{typ:"offen",frage:"Die Kiwi hie\xDF fr\xFCher ganz anders. Wie?",opt:["Chinesische Stachelbeere","Neuseel\xE4ndische Feige","Haarige Pflaume","Maori-Apfel"],ok:0,antwort:"Chinesische Stachelbeere",text:"Sie stammt aus China. Neuseeland taufte sie um 1959 f\xFCr den Verkauf um, nach dem Vogel.",bild:"kiwi",punkte:500}]},{name:"Jena & Umgebung",icon:"kuppel",fragen:[{typ:"offen",frage:"Welchen Titel bekam die Uni Jena im Oktober, zum ersten Mal \xFCberhaupt eine Hochschule in Th\xFCringen?",opt:["UNESCO-Universit\xE4t","Bundesuniversit\xE4t","Exzellenzuniversit\xE4t","Europ\xE4ische Reformuniversit\xE4t"],ok:2,antwort:"Exzellenzuniversit\xE4t",text:"Ab 2027 geh\xF6rt Jena damit zu 15 gef\xF6rderten Standorten in Deutschland. Neu dabei sind auch K\xF6ln und Freiburg.",bild:"uni",punkte:100},{typ:"offen",frage:"Guinness meldete einen Rekord aus Th\xFCringen: Was hat Tommy Schmidt aus rund 65.000 Legosteinen gebaut?",opt:["Den JenTower","Eine Bratwurst im Br\xF6tchen","Einen Wartburg 353","Einen Klo\xDF mit So\xDFe"],ok:1,antwort:"Eine Bratwurst im Br\xF6tchen",text:"Zwei Meter lang, mit einem Streifen Senf obendrauf. Der Bau dauerte sechs Monate, und Schmidt musste so planen, dass die Wurst durch seine Terrassent\xFCr passt.",bild:"steine",bildAuf:"bratwurst",punkte:200},{typ:"offen",frage:"Freitag, der 13., in Rudolstadt: Eine Frau meldet ein Krokodil im Bach. Womit pr\xFCft der Polizist, ob es lebt?",opt:["Mit einer Th\xFCringer Bratwurst","Mit einem Zollstock","Mit der Hupe des Streifenwagens","Mit einem Blasrohr"],ok:1,antwort:"Mit einem Zollstock",text:"Er stupste es an, und es war eine t\xE4uschend echte Attrappe. W\xE4hrend des Einsatzes l\xF6ste sie sich vom Ufer, schwamm davon und wurde ein paar Stunden sp\xE4ter prompt noch einmal gemeldet.",bild:"krokodil",bildAuf:"zollstock",punkte:300},{typ:"offen",frage:"Zum 100. Geburtstag bekam das Planetarium Jena eine neue Soundanlage. Wo steckt die gleiche Technik drin?",opt:["In der Elbphilharmonie","Im Berghain","Im Bayreuther Festspielhaus","In der Sphere in Las Vegas"],ok:3,antwort:"In der Sphere in Las Vegas",text:"Mehr als 1.000 Lautsprecher sitzen jetzt rund um die Kuppel. Die Idee hinter der Technik kommt nach Angaben des Hauses sogar aus der Nachbarschaft, von dem Erfurter Helmut Oellers.",bild:"kuppel",punkte:500}]},{name:"Silvester",icon:"uhr",fragen:[{typ:"offen",frage:"Wie hei\xDFt der Butler in \u201EDinner for One\u201C?",opt:["Jeeves","James","Alfred","Winterbottom"],ok:1,antwort:"James",text:"Mr. Winterbottom ist einer der vier G\xE4ste, die gar nicht da sind.",bild:"butler",punkte:100},{typ:"offen",frage:"In Spanien isst man um Mitternacht zu jedem Glockenschlag etwas. Was?",opt:["Eine Olive","Eine Weintraube","Eine Mandel","Einen Churro"],ok:1,antwort:"Eine Weintraube",text:"Zw\xF6lf Schl\xE4ge, zw\xF6lf Trauben. Wer mitkommt, hat Gl\xFCck im neuen Jahr.",bild:"uhr",bildAuf:"trauben",punkte:200},{typ:"offen",frage:"Den wievielten Geburtstag feiert Miss Sophie?",opt:["Den 80.","Den 85.","Den 90.","Den 99."],ok:2,antwort:"Den 90.",text:"The same procedure as every year. Ihre vier Freunde sind da l\xE4ngst tot.",bild:"torte",punkte:300},{typ:"offen",frage:"Warum hei\xDFt Silvester eigentlich Silvester?",opt:["Nach einem Papst","Nach dem lateinischen Wort f\xFCr Wald","Nach einem Feuerwerker","Nach einem r\xF6mischen Gott"],ok:0,antwort:"Nach einem Papst",text:"Papst Silvester I. starb am 31. Dezember 335. Sein Name kommt vom lateinischen Wort f\xFCr Wald, wer das sagt, war also nah dran.",bild:"kalender",bildAuf:"papst",punkte:500}]}]},{name:"Runde 2",kategorien:[{name:"Meme-Palette",icon:"bohne",fragen:[{typ:"farbe",motiv:"bohne",frage:"Ganz sch\xF6n \u201Esus\u201C. Welche Farbe hat der verd\xE4chtigste Mitspieler aus \u201EAmong Us\u201C?",wert:"#c51111",antwort:"Among-Us-Rot",text:"Red sus. Das ist die Farbe aus dem Spiel.",punkte:100},{typ:"farbe",motiv:"holz",frage:"Tung Tung Tung Sahur: der Holzklotz mit Schl\xE4ger aus der \u201EItalian Brainrot\u201C-Welle. Welche Farbe hat er?",wert:"#b98146",antwort:"Holzbraun",text:"Sein Name ahmt die Trommel nach, die in Indonesien im Ramadan zum Essen vor Sonnenaufgang weckt. Farbwert gesch\xE4tzt.",punkte:200},{typ:"farbe",motiv:"toertchen",frage:"Seit 2011 fliegt Nyan Cat mit Regenbogen durchs All. Welche Farbe hat ihr Zuckerguss?",wert:"#ff99ff",antwort:"Zuckerguss-Rosa",text:"Halb Katze, halb Toastgeb\xE4ck, komplett Ohrwurm. Farbwert nach Bildern gesch\xE4tzt.",punkte:300},{typ:"farbe",motiv:"feuerhund",frage:"\u201EThis is fine.\u201C Alles brennt, er trinkt Kaffee. Welche Farbe hat sein Fell?",wert:"#e0a33a",antwort:"Ockergelb",text:"Der Hund stammt aus einem Comic von KC Green von 2013. Farbwert nach Bildern gesch\xE4tzt.",punkte:500}]},{name:"Verpixelt",icon:"pixel",fragen:[{typ:"hinweise",pixel:"p1",frage:"Was ist das?",hinweise:["Stufe 1: ganz grob","Stufe 2: schon besser","Stufe 3: fast scharf"],antwort:"Das Brandenburger Tor",text:"Oben drauf f\xE4hrt die Quadriga, ein Wagen mit vier Pferden.",punkte:100},{typ:"hinweise",pixel:"p2",frage:"Was gibt es hier?",hinweise:["Stufe 1: ganz grob","Stufe 2: schon besser","Stufe 3: fast scharf"],antwort:"D\xF6ner",text:"Fotografiert an einem Stand in Istanbul.",punkte:200},{typ:"hinweise",pixel:"p3",frage:"Welches Tier ist das?",hinweise:["Stufe 1: ganz grob","Stufe 2: schon besser","Stufe 3: fast scharf"],antwort:"Ein Capybara",text:"Auch Wasserschwein genannt, das gr\xF6\xDFte Nagetier der Welt.",punkte:300},{typ:"hinweise",pixel:"p4",frage:"Was ist das?",hinweise:["Stufe 1: ganz grob","Stufe 2: schon besser","Stufe 3: fast scharf"],antwort:"Der JenTower",text:"Den habt ihr hoffentlich erkannt.",punkte:500}]},{name:"Emoji-Kino",icon:"klappe",fragen:[{typ:"offen",frage:"Welcher Film ist das?",opt:["Ratatouille","Findet Nemo","Kochen ist Chefsache","Stuart Little"],ok:0,antwort:"Ratatouille",text:"Ratte Remy kocht in Paris, der Film ist von 2007.",emoji:["1f400","1f468-200d-1f373","1f372","1f5fc"],punkte:100},{typ:"offen",frage:"Welcher Film ist das?",opt:["Fast & Furious","Zur\xFCck in die Zukunft","Cars","Frankenstein"],ok:1,antwort:"Zur\xFCck in die Zukunft",text:"Ein Blitz, ein DeLorean, eine Turmuhr und Doc Brown.",emoji:["26a1","1f697","23f0","1f468-200d-1f52c"],punkte:200},{typ:"offen",frage:"Welcher Film ist das?",opt:["Shaun das Schaf","A Quiet Place","Das Schweigen der L\xE4mmer","Schlaflos in Seattle"],ok:2,antwort:"Das Schweigen der L\xE4mmer",text:"F\xFCnf Oscars, darunter der f\xFCr Anthony Hopkins als Hannibal Lecter.",emoji:["1f92b","1f411","1f411","1f411"],punkte:300},{typ:"offen",frage:"Welcher Film ist das?",opt:["Ice Age","Edge of Tomorrow","Die Eisk\xF6nigin","Und t\xE4glich gr\xFC\xDFt das Murmeltier"],ok:3,antwort:"Und t\xE4glich gr\xFC\xDFt das Murmeltier",text:"The same procedure as every day. Der Biber musste einspringen, ein Murmeltier-Emoji gibt es nicht.",emoji:["23f0","1f501","2744","1f9ab"],punkte:500}]},{name:"\xDCber den Daumen",icon:"daumen",fragen:[{typ:"schaetz",frage:"In K\xF6ln-Weidenpesch steht eine Bahnschranke, \xFCber die das halbe Internet gelacht hat. Wie viele Zentimeter misst sie?",ziel:46,einheit:"Zentimeter",antwort:"46 Zentimeter",text:"Die Schranke hebt und senkt sich mehrmals am Tag an einem Gleis\xFCbergang. Laut den K\xF6lner Verkehrs-Betrieben ist sie keine Panne, sondern ein Platzhalter: Sie soll wachsen, sobald dort ein Radweg kommt.",bild:"schranke",punkte:100},{typ:"schaetz",frage:"Marcel Paul aus Hessen fuhr in Tirol mit einem umgebauten Bobby-Car ohne Motor einen Berg hinunter. Wie schnell wurde er, in Kilometern pro Stunde?",ziel:149.875,einheit:"km/h",antwort:"149,875 km/h",text:"Sein alter Rekord ohne Motor lag bei gut 130 km/h. Diesmal schlug er sogar seine eigene Bestmarke mit Elektromotor. Gebremst wird mit gew\xF6hnlichen Hallenturnschuhen.",bild:"bobbycar",punkte:200},{typ:"schaetz",frage:"50 Jahre nach dem Film \u201ERocky\u201C trafen sich in Philadelphia Menschen im grauen Jogginganzug zum Weltrekord. Wie viele Rockys z\xE4hlte Guinness?",ziel:570,einheit:"Rockys",antwort:"570 Rockys",text:"N\xF6tig waren nur 250. Ein paar Leute flogen vor der Z\xE4hlung raus, weil ihr Kost\xFCm nicht stimmte. Danach rannten alle zusammen die ber\xFChmten Museumsstufen hoch.",bild:"boxer",punkte:300},{typ:"schaetz",frage:"In Peking liefen Roboter einen Halbmarathon. Der Weltrekord der Menschen lag bei 57:20 Minuten. Wie viele Minuten brauchte der Siegerroboter?",ziel:50.43,einheit:"Minuten",antwort:"50:26 Minuten",text:"Ein Jahr vorher brauchte der beste Roboter noch 2:40 Stunden. Ein ferngesteuerter war mit 48:19 noch schneller, gewonnen hat nach den Regeln aber der selbstst\xE4ndige.",bild:"roboter",punkte:500}]},{name:"Wahr oder erfunden",icon:"lupe",fragen:[{typ:"wahr",frage:"Das \xF6sterreichische Wort des Jahres 2026 lautet \u201ESchnitzelgate\u201C.",opt:["Wahr","Erfunden"],ok:1,antwort:"Erfunden",text:"Gewonnen hat \u201ESchlapfenradius\u201C: eine Strecke, die so kurz ist, dass man sie in Hausschuhen schafft. Jugendwort wurde \u201EOaschbude\u201C, Spruch des Jahres \u201EBist du deppat!\u201C.",bild:"schnitzel",punkte:100},{typ:"wahr",frage:"Rund 50 Schafe laufen in Unterfranken in einen Penny-Markt und bleiben 20 Minuten an der Kasse. Penny verzichtet auf eine Rechnung und \xFCbernimmt eine Patenschaft f\xFCr die Herde.",opt:["Wahr","Erfunden"],ok:0,antwort:"Wahr",text:"Passiert in Burgsinn. Die Schafe hatten sich beim Weiterziehen von der Herde getrennt. Penny versprach Unterst\xFCtzung f\xFCr ein Jahr, unter anderem mit Futter, und warb danach mit \u201EErstm\xE4\xE4\xE4h zu Penny\u201C.",bild:"einkauf",punkte:200},{typ:"wahr",frage:"Eine Beh\xF6rden-Hotline im US-Bundesstaat Washington bot Spanisch an. Wer die Taste dr\xFCckte, bekam eine KI-Stimme, die Englisch mit spanischem Akzent sprach.",opt:["Wahr","Erfunden"],ok:0,antwort:"Wahr",text:"Nur die Zahlen kamen auf Spanisch. Das lief monatelang so, bis ein TikTok-Video dar\xFCber fast zwei Millionen Mal angesehen wurde. Die Beh\xF6rde entschuldigte sich.",bild:"telefon",punkte:300},{typ:"wahr",frage:"Bei Olympia lief ein Wolfshund mit den Langl\xE4uferinnen ins Ziel. Der Lauf musste danach wiederholt werden.",opt:["Wahr","Erfunden"],ok:1,antwort:"Erfunden",text:"Den Hund gab es wirklich, nur wiederholt wurde nichts. Nazgul, zwei Jahre alt, hatte zu Hause selbst zwei T\xFCren ge\xF6ffnet und spurtete dann in Tesero die Zielgerade hinunter.",bild:"wolfshund",punkte:500}]},{name:"Drei Hinweise",icon:"zahlen",fragen:[{typ:"hinweise",frage:"Welches Spiel?",hinweise:["Sein Vorg\xE4nger kam 2013 heraus. Danach wurde das Warten selbst zum Witz.","Am ersten Tag brachte es laut Hersteller 3,79 Milliarden Dollar ein, mehr als jedes andere Spiel zuvor.","Rockstar Games, Florida-Kulisse, und der Titel endet auf eine r\xF6mische Sechs."],antwort:"GTA 6 (Grand Theft Auto VI)",text:"32,5 Millionen Exemplare waren schon vor dem Start vorbestellt. Bei den Kritiken steht es auf Metacritic bei 99 von 100, gleichauf mit dem Rekord.",bild:"fragezeichen",bildAuf:"strand",punkte:100},{typ:"hinweise",frage:"Welches Land?",hinweise:["Beim Eurovision Song Contest 2026 trat dieses Land zum ersten Mal seit 2022 wieder an.","Seit dem 1. Januar 2026 zahlt man dort mit dem Euro, als 21. Land.","Dara gewann f\xFCr dieses Land den ESC in Wien mit \u201EBangaranga\u201C."],antwort:"Bulgarien",text:"516 Punkte, der erste ESC-Sieg f\xFCr Bulgarien \xFCberhaupt. Deutschland landete mit Sarah Engels auf Platz 23 von 25, direkt vor Gastgeber \xD6sterreich.",bild:"fragezeichen",bildAuf:"bulgarien",punkte:200},{typ:"hinweise",frage:"Welches Wort?",hinweise:["36,5 Prozent stimmten bei einer Wahl daf\xFCr. \u201EPeak\u201C kam knapp dahinter auf Platz zwei.","W\xF6rtlich \xFCbersetzt hei\xDFt es Wut-K\xF6der.","Es ist das Jugendwort des Jahres und meint Beitr\xE4ge, die euch absichtlich auf die Palme bringen."],antwort:"Ragebait",text:"Rund eine Million Jugendliche stimmten laut Verlag ab. Dritter wurde \u201ECrashout\u201C, also v\xF6llig die Fassung verlieren. Das passt gut zusammen.",bild:"fragezeichen",bildAuf:"koeder",punkte:300},{typ:"hinweise",frage:"Welche Erfindung aus dem Labor?",hinweise:["Ihr Spitzname hei\xDFt \xFCbersetzt Kartoffel.","Ein Team aus Minnesota stellte sie vor. Sie w\xE4chst, kopiert ihr Erbgut und teilt sich, gilt aber selbst bei ihren Erbauern nicht als lebendig.","Sie besteht aus lauter unbelebten Bausteinen und ahmt den kleinsten Baustein des Lebens nach."],antwort:"K\xFCnstliche Zelle (\u201ESpudCell\u201C)",text:"Spud ist ein englisches Wort f\xFCr Kartoffel; Teamleiterin Kate Adamala spielt damit auf ihre polnischen Wurzeln an. F\xFCttern muss man die Zelle noch, und die Studie war im Sommer noch nicht von Fachkollegen begutachtet.",bild:"fragezeichen",bildAuf:"zelle",punkte:500}]}]}],Dh={typ:"wahl",frage:"Was w\xE4hlte das Fachmagazin \u201EScience\u201C zum Durchbruch des Jahres 2026?",opt:["Den bemannten Flug um den Mond","Die k\xFCnstliche Zelle","KI in der Mathematik","Roboter, die schneller laufen als Menschen"],ok:2,antwort:"KI in der Mathematik",text:"KI-Systeme lieferten Hunderte Mathe-Arbeiten und sogar einen angeblichen Beweis der 167 Jahre alten Riemannschen Vermutung. Ob der stimmt, ist noch nicht unabh\xE4ngig gepr\xFCft.",thema:"Wissenschaft",bild:"kolben"};var Nh={typ:"farbe",motiv:"briefkasten",frage:"Probe: Welche Farbe hat ein deutscher Briefkasten?",wert:"#ffcc00",antwort:"Postgelb",text:"Jetzt wisst ihr, wie es geht."};var Ni='fill="var(--c)"',at="#141a2b",yt=`stroke="${at}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`,bi=(i,e="")=>`<path d="${i}" ${Ni} ${yt} ${e}/><path d="${i}" fill="url(#mg)"/>`,zh={eule:`${bi("M52 96Q46 48 84 54Q116 26 150 26T216 54Q254 48 248 96Q262 262 150 268Q38 262 52 96Z")}<path d="M54 160Q14 176 30 236Q62 232 74 206ZM246 160Q286 176 270 236Q238 232 226 206Z" ${Ni} ${yt}/><path d="M54 160Q14 176 30 236Q62 232 74 206ZM246 160Q286 176 270 236Q238 232 226 206Z" fill="#000" opacity=".12"/>
    <circle cx="106" cy="112" r="44" fill="#fff" ${yt}/><circle cx="194" cy="112" r="44" fill="#fff" ${yt}/><circle cx="118" cy="116" r="21" fill="${at}"/><circle cx="182" cy="116" r="21" fill="${at}"/><circle cx="125" cy="108" r="7" fill="#fff"/><circle cx="189" cy="108" r="7" fill="#fff"/><path d="M58 74L134 92M242 74L166 92" stroke="${at}" stroke-width="13" stroke-linecap="round"/><path d="M128 146Q150 128 172 146Q166 176 150 180Q134 176 128 146Z" fill="#ffb020" ${yt}/><path d="M112 206q12 14 24 0M164 206q12 14 24 0M138 228q12 14 24 0" fill="none" stroke="#000" opacity=".28" stroke-width="7" stroke-linecap="round"/><path d="M104 266v14h28v-12M168 268v12h28v-14" fill="#ffb020" ${yt}/>`,oger:`<path d="M70 100Q38 92 30 58Q22 46 36 40Q52 38 54 56Q74 62 92 84ZM230 100Q262 92 270 58Q278 46 264 40Q248 38 246 56Q226 62 208 84Z" ${Ni} ${yt}/><path d="M50 250Q60 212 110 214H190Q240 212 250 250V290H50Z" fill="#e8dfc4" ${yt}/><path d="M92 222L112 290M208 222L188 290" stroke="#6b4a2a" stroke-width="20"/>${bi("M66 124Q66 44 150 44T234 124Q252 180 226 210Q196 240 150 240T74 210Q48 180 66 124Z")}
    <path d="M86 112Q104 92 130 108M214 112Q196 92 170 108" fill="none" stroke="#4a3516" stroke-width="12" stroke-linecap="round"/><ellipse cx="110" cy="132" rx="19" ry="16" fill="#fff" stroke="${at}" stroke-width="5"/><ellipse cx="190" cy="132" rx="19" ry="16" fill="#fff" stroke="${at}" stroke-width="5"/><circle cx="114" cy="133" r="9" fill="#6b3e16"/><circle cx="186" cy="133" r="9" fill="#6b3e16"/><circle cx="114" cy="133" r="4" fill="#000"/><circle cx="186" cy="133" r="4" fill="#000"/><path d="M134 146Q118 178 138 178Q150 186 162 178Q182 178 166 146" fill="#000" fill-opacity=".09" stroke="${at}" stroke-width="5" stroke-linecap="round"/><path d="M96 196Q150 232 206 192Q176 208 150 206T96 196Z" fill="#5c1c22" stroke="${at}" stroke-width="5" stroke-linejoin="round"/><path d="M118 205l60-2-6 8q-26 6-50 0Z" fill="#fff6d8"/>`,kleid:`<path d="M106 26V62M194 26V62" stroke="${at}" stroke-width="9"/>${bi("M100 58Q150 76 200 58L228 92L204 122L200 154Q236 214 238 278Q150 298 62 278Q64 214 100 154L96 122L72 92Z")}<path d="M99 142Q150 158 201 142L204 166Q150 180 96 166ZM84 192Q150 212 216 192L223 214Q150 234 77 214ZM70 240Q150 262 230 240L236 262Q150 284 64 262ZM100 58Q150 76 200 58L208 78Q150 98 92 78Z" fill="#171310"/><path d="M99 152q8 8 16 2t16 4 18 2 18-2 16-4 16-2M82 202q12 8 22 4t22 6 24 2 24-2 22-6 22-4M68 251q14 8 26 4t26 6 30 2 30-2 26-6 26-4M98 68q12 8 24 6t28 5 28-5 24-6" fill="none" stroke="#8d7a55" stroke-width="3" opacity=".9"/><text x="34" y="60" font-family="Titel" font-size="54" font-weight="800" fill="${at}" opacity=".5">?</text><text x="244" y="180" font-family="Titel" font-size="54" font-weight="800" fill="${at}" opacity=".5">?</text>`,bohne:`${bi("M206 138h34q16 0 16 18v64q0 18-16 18h-34Z")}${bi("M70 118Q70 36 144 36T218 118V256Q218 274 200 274H176Q160 274 160 258V240H130V258Q130 274 114 274H88Q70 274 70 256Z")}<path d="M70 176V256Q70 274 88 274H114Q130 274 130 258V240H160V258Q160 274 176 274H200Q218 274 218 256V200Q150 236 70 176Z" fill="#000" opacity=".2"/><path d="M66 92Q66 68 92 68H156Q184 68 184 98T156 128H92Q66 128 66 104Z" fill="#7fc4dc" ${yt}/><path d="M88 82h62q18 0 18 14-40 10-86 0 0-10 6-14Z" fill="#e6fbff"/>`,holz:`<path d="M224 126L252 30Q262 14 276 26Q286 36 278 50L238 146Z" fill="#c3c8d2" ${yt}/>${bi("M88 46Q150 20 212 46L216 232Q150 256 84 232Z")}<ellipse cx="150" cy="44" rx="62" ry="20" fill="#ece6da" ${yt}/><ellipse cx="150" cy="44" rx="40" ry="11" fill="none" stroke="#a39c8e" stroke-width="3"/><ellipse cx="150" cy="44" rx="20" ry="5" fill="none" stroke="#a39c8e" stroke-width="3"/><path d="M102 76v130M198 72v60M196 160v58M114 218v-24" stroke="#000" stroke-width="4" opacity=".22" stroke-linecap="round"/>
    <circle cx="122" cy="106" r="26" fill="#fff" stroke="${at}" stroke-width="5"/><circle cx="178" cy="106" r="26" fill="#fff" stroke="${at}" stroke-width="5"/><circle cx="124" cy="108" r="12" fill="${at}"/><circle cx="176" cy="108" r="12" fill="${at}"/><circle cx="128" cy="103" r="4" fill="#fff"/><circle cx="180" cy="103" r="4" fill="#fff"/><path d="M146 122Q138 152 150 154T156 122" fill="#000" fill-opacity=".12" stroke="${at}" stroke-width="5" stroke-linecap="round"/><path d="M114 176Q150 200 186 176" fill="none" stroke="${at}" stroke-width="8" stroke-linecap="round"/><path d="M84 158Q44 172 40 214M216 156Q250 158 246 122" fill="none" stroke="${at}" stroke-width="24" stroke-linecap="round"/><path d="M84 158Q44 172 40 214M216 156Q250 158 246 122" fill="none" stroke="var(--c)" stroke-width="13" stroke-linecap="round"/><path d="M116 242v36h-22M184 242v36h22" fill="none" stroke="${at}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`,hecke:`<path d="M0 300V96q16-30 44-14 14-34 48-18 22-30 56-10 30-28 58 0 34-18 50 12 32-8 44 24V300Z" fill="#3f8f3a" ${yt}/>${bi("M104 168Q92 60 150 58T198 168L204 190Q206 226 176 232L172 262H122V234Q96 216 104 168Z")}<path d="M76 300Q78 262 122 256H174Q220 262 224 300Z" fill="#fff" ${yt}/><path d="M106 150q-20-4-20 16t22 16" ${Ni} ${yt}/><path d="M126 60q4-22 24-20M144 58q8-20 24-12" fill="none" stroke="${at}" stroke-width="5" stroke-linecap="round"/><path d="M110 118l-10 10 12 2-10 10 12 4" fill="none" stroke="${at}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M126 196Q132 172 168 174T204 194Q206 224 170 226T126 196Z" fill="#c9b183" ${yt}/><path d="M140 206q26 8 52-2" fill="none" stroke="${at}" stroke-width="5" stroke-linecap="round"/><circle cx="142" cy="130" r="22" fill="#fff" stroke="${at}" stroke-width="5"/><circle cx="184" cy="130" r="22" fill="#fff" stroke="${at}" stroke-width="5"/><circle cx="146" cy="130" r="5" fill="${at}"/><circle cx="184" cy="130" r="5" fill="${at}"/><ellipse cx="168" cy="156" rx="17" ry="12" ${Ni} stroke="${at}" stroke-width="5"/>
    <path d="M0 300V120q24-22 40 6 28-8 32 24 26 4 18 34 20 18 2 40 14 22-6 36 8 22-8 40ZM300 300V110q-24-18-36 10-28-4-30 26-26 6-16 34-18 18 0 38-12 24 6 38-6 24 8 44Z" fill="#56ad4a" ${yt}/><path d="M22 168l10 10M44 206l12-8M26 246l12 8M58 256l10-10M272 158l-10 10M254 200l-12-8M276 236l-12 8M240 254l-10-10" stroke="#2f6e2b" stroke-width="7" stroke-linecap="round"/>`,toertchen:`<path d="M0 128h70v14H0Z" fill="#ff4254"/><path d="M0 142h70v14H0Z" fill="#ff9d2e"/><path d="M0 156h70v14H0Z" fill="#ffe14a"/><path d="M0 170h70v14H0Z" fill="#45d16c"/><path d="M0 184h70v14H0Z" fill="#4a93ff"/><path d="M0 198h70v14H0Z" fill="#a767ff"/><path d="M60 186Q34 180 30 156" fill="none" stroke="${at}" stroke-width="24" stroke-linecap="round"/><path d="M60 186Q34 180 30 156" fill="none" stroke="#a9afba" stroke-width="13" stroke-linecap="round"/><path d="M82 226v26h22v-22M128 230v22h22v-22M186 230v22h22v-22M232 226v26h22v-26" fill="#a9afba" ${yt}/><rect x="58" y="86" width="176" height="150" rx="24" fill="#f2cf94" ${yt}/><rect x="74" y="102" width="144" height="118" rx="18" ${Ni} stroke="${at}" stroke-width="4"/><rect x="74" y="102" width="144" height="118" rx="18" fill="url(#mg)"/>
    <path d="M94 122l8 4M122 116l2 9M150 124l9-3M108 148l3 9M138 150l8 4M92 178l9-2M120 184l4 8M148 178l8-4M104 206l8-2M140 206l7 4M180 118l6 6" stroke="#d3164f" stroke-width="7" stroke-linecap="round"/><path d="M168 156L176 128 200 146H234L258 128 268 158Q282 190 262 212 240 230 200 226 164 218 162 190Z" fill="#a9afba" ${yt}/><circle cx="194" cy="178" r="9" fill="${at}"/><circle cx="240" cy="178" r="9" fill="${at}"/><circle cx="197" cy="175" r="3" fill="#fff"/><circle cx="243" cy="175" r="3" fill="#fff"/><path d="M200 200q8 10 17 0 9 10 17 0" fill="none" stroke="${at}" stroke-width="5" stroke-linecap="round"/><ellipse cx="180" cy="196" rx="9" ry="6" fill="#ff9db4"/><ellipse cx="254" cy="196" rx="9" ry="6" fill="#ff9db4"/><path d="M40 60l4 10 10 4-10 4-4 10-4-10-10-4 10-4ZM252 56l4 10 10 4-10 4-4 10-4-10-10-4 10-4ZM140 34l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#fff" stroke="${at}" stroke-width="3"/>`,feuerhund:`<path d="M0 0h300v300H0Z" fill="#8a4b2c"/><path d="M0 60Q60 30 120 56T240 48T300 60V0H0Z" fill="#4a4a55"/><path d="M0 300V130q20 30 26-20 26 40 30 90 14-20 16-50 30 60 10 150ZM300 300V110q-18 36-26-14-22 44-26 96-16-18-18-48-28 66-8 156Z" fill="#ff7a1c" ${yt}/><path d="M0 300V210q14 14 18-14 24 40 20 104ZM300 300V200q-14 16-20-14-20 44-16 114Z" fill="#ffd21a"/>
    <path d="M96 300V206Q96 178 150 178T204 206V300Z" ${Ni} ${yt}/>${bi("M96 96Q98 58 150 58T206 96L212 128Q246 132 244 156T206 176Q190 188 150 186T94 160Q86 122 96 96Z")}<path d="M98 84Q70 82 66 118 66 148 86 150 100 142 104 104ZM196 78Q222 74 230 100 232 118 216 122 204 114 200 96Z" fill="#5a3216" ${yt}/><path d="M118 62Q118 36 150 36T184 62Q150 74 118 62Z" fill="#5a4a34" ${yt}/><path d="M106 66Q150 84 196 64" fill="none" stroke="${at}" stroke-width="10" stroke-linecap="round"/><circle cx="142" cy="112" r="17" fill="#fff" stroke="${at}" stroke-width="5"/><circle cx="184" cy="112" r="17" fill="#fff" stroke="${at}" stroke-width="5"/><circle cx="144" cy="113" r="6" fill="${at}"/><circle cx="185" cy="113" r="6" fill="${at}"/><ellipse cx="236" cy="142" rx="13" ry="10" fill="${at}"/><path d="M160 162q30 14 58 2" fill="none" stroke="${at}" stroke-width="6" stroke-linecap="round"/><path d="M190 254H292V268H190Z" fill="#c98f4a" ${yt}/><path d="M236 218h36v36h-36Z" fill="#fff" ${yt}/><path d="M272 226q16 2 14 12t-14 10" fill="none" ${yt}/><path d="M246 208q-6-10 0-18M260 208q-6-10 0-18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M196 214Q214 236 236 238" fill="none" stroke="${at}" stroke-width="24" stroke-linecap="round"/><path d="M196 214Q214 236 236 238" fill="none" stroke="var(--c)" stroke-width="13" stroke-linecap="round"/>`};var rs=i=>`<path d="${i}" fill="url(#mg)"/>`,Gu='<defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs>',hn='fill="var(--c)"',st="#141a2b",Uh={briefkasten:`<path d="M118 250h64v40h-64Z" fill="#596175"/><path d="M60 70Q60 40 90 40H210Q240 40 240 70V252H60Z" ${hn} stroke="${st}" stroke-width="6"/>${rs("M60 70Q60 40 90 40H210Q240 40 240 70V252H60Z")}<path d="M84 74h132v26H84Z" fill="${st}"/><path d="M78 66h144v14H78Z" ${hn} stroke="${st}" stroke-width="4"/><path d="M96 132h108v72H96Z" fill="#fff" stroke="${st}" stroke-width="4"/><path d="M108 148h84M108 164h84M108 180h52" stroke="#8a93a6" stroke-width="6"/><path d="M196 222h26" stroke="${st}" stroke-width="6" stroke-linecap="round"/>`,musik:`<circle cx="150" cy="150" r="118" ${hn} stroke="${st}" stroke-width="6"/><circle cx="150" cy="150" r="118" fill="url(#mg)"/><g fill="none" stroke="${st}" stroke-linecap="round"><path d="M84 116Q156 92 222 130" stroke-width="22"/><path d="M92 156Q154 138 208 168" stroke-width="18"/><path d="M100 194Q152 180 196 204" stroke-width="15"/></g>`,magenta:`<path d="M30 46h240v164H30Z" fill="${st}" stroke="#3a4664" stroke-width="8"/><path d="M44 60h212v136H44Z" ${hn}/><path d="M44 60h212v136H44Z" fill="url(#mg)"/><path d="M104 84h92v34h-14q0-18-18-18h-3v52q0 12 14 12v10h-50v-10q14 0 14-12v-52h-3q-18 0-18 18h-14Z" fill="#fff"/><path d="M108 210h84l12 34H96Z" fill="#3a4664"/><circle cx="238" cy="230" r="34" fill="#fff" stroke="${st}" stroke-width="5"/><path d="M238 214l15 11-6 18h-18l-6-18Z" fill="${st}"/><path d="M238 214v-16M253 225l16-6M247 243l10 14M229 243l-10 14M223 225l-16-6" stroke="${st}" stroke-width="4"/>`,raumanzug:`<path d="M62 290Q58 196 104 178H196Q242 196 238 290Z" ${hn} stroke="${st}" stroke-width="6"/>${rs("M62 290Q58 196 104 178H196Q242 196 238 290Z")}<path d="M96 206L88 290M204 206L212 290" stroke="${st}" stroke-width="4" opacity=".6"/><path d="M106 172h88v18h-88Z" fill="#9aa4b8" stroke="${st}" stroke-width="5"/><circle cx="150" cy="106" r="76" ${hn} stroke="${st}" stroke-width="6"/><circle cx="150" cy="106" r="76" fill="url(#mg)"/><path d="M90 104Q92 60 150 60T210 104Q208 154 150 154T90 104Z" fill="#101a3a" stroke="${st}" stroke-width="5"/><path d="M108 84Q124 70 146 70" stroke="#9fd0ff" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="176" cy="122" r="16" fill="#dfe3ea"/><circle cx="170" cy="118" r="4" fill="#aab2c2"/><circle cx="181" cy="127" r="3" fill="#aab2c2"/><path d="M118 216h64v32h-64Z" fill="#dfe6f2" stroke="${st}" stroke-width="4"/><circle cx="132" cy="232" r="6" fill="#d3164f"/><circle cx="150" cy="232" r="6" fill="#2f7fe0"/><circle cx="168" cy="232" r="6" fill="#35d07f"/>`,wolke:`<path d="M84 214Q34 214 34 168Q34 126 78 124Q84 66 144 66Q194 66 208 114Q266 112 266 166Q266 214 214 214Z" ${hn} stroke="${st}" stroke-width="6"/>${rs("M84 214Q34 214 34 168Q34 126 78 124Q84 66 144 66Q194 66 208 114Q266 112 266 166Q266 214 214 214Z")}<path d="M112 160q8-12 16 0M170 160q8-12 16 0" fill="none" stroke="${st}" stroke-width="6" stroke-linecap="round"/><path d="M134 180q15 14 30 0" fill="none" stroke="${st}" stroke-width="6" stroke-linecap="round"/><path d="M104 220l-18 44M196 220l20 42" stroke="${st}" stroke-width="7" stroke-linecap="round"/><path d="M76 266q12-12 24-2M206 264q14-8 24 2" fill="none" stroke="#d3164f" stroke-width="10" stroke-linecap="round"/><path d="M252 60q14-14 14 6v26m0 0a9 7 0 1 1-1-2" fill="none" stroke="#9db4dc" stroke-width="6"/>`,bobbycar:`<path d="M34 188Q30 150 66 146L108 140Q120 96 160 98L176 138Q196 152 230 150Q268 152 270 190L262 212H44Z" ${hn} stroke="${st}" stroke-width="6" stroke-linejoin="round"/>${rs("M34 188Q30 150 66 146L108 140Q120 96 160 98L176 138Q196 152 230 150Q268 152 270 190L262 212H44Z")}<path d="M206 150L190 96" stroke="${st}" stroke-width="9" stroke-linecap="round"/><path d="M170 100Q190 78 214 92" fill="none" stroke="${st}" stroke-width="13" stroke-linecap="round"/><path d="M238 170h22v14h-24Z" fill="#ffe9a8" stroke="${st}" stroke-width="4"/><circle cx="84" cy="214" r="34" fill="${st}"/><circle cx="84" cy="214" r="15" fill="#fff"/><circle cx="222" cy="214" r="34" fill="${st}"/><circle cx="222" cy="214" r="15" fill="#fff"/><path d="M8 122h36M2 150h24M12 94h44" stroke="#9db4dc" stroke-width="7" stroke-linecap="round"/>`,einkauf:`<path d="M66 104H234L250 280H50Z" ${hn} stroke="${st}" stroke-width="6" stroke-linejoin="round"/>${rs("M66 104H234L250 280H50Z")}<path d="M112 104V74Q112 44 150 44T188 74V104" fill="none" stroke="${st}" stroke-width="9"/><g transform="translate(150 196)"><path d="M-54 6q-10-34 22-36q8-20 32-12q26-10 34 12q32 2 22 36q-4 26-32 24q-24 12-46 0q-28 2-32-24Z" fill="#f4f1ea" stroke="${st}" stroke-width="5"/><path d="M-20-14q20-14 40 0q6 40-20 44q-26-4-20-44Z" fill="#3b3550"/><circle cx="-8" cy="0" r="5" fill="#fff"/><circle cx="8" cy="0" r="5" fill="#fff"/><circle cx="-8" cy="1" r="2.500" fill="${st}"/><circle cx="8" cy="1" r="2.500" fill="${st}"/><path d="M-22-10l-16-4M22-10l16-4" stroke="#3b3550" stroke-width="9" stroke-linecap="round"/><path d="M-20 30v16M20 30v16" stroke="#3b3550" stroke-width="8" stroke-linecap="round"/></g>`,schallplatte:`<circle cx="150" cy="150" r="120" ${hn} stroke="${st}" stroke-width="6"/><g fill="none" stroke="${st}" opacity=".35" stroke-width="3"><circle cx="150" cy="150" r="104"/><circle cx="150" cy="150" r="90"/><circle cx="150" cy="150" r="76"/><circle cx="150" cy="150" r="62"/></g><path d="M150 150L70 62A120 120 0 0 1 128 32ZM150 150l80 88a120 120 0 0 1-58 30Z" fill="#fff" opacity=".28"/><circle cx="150" cy="150" r="44" fill="#fff" opacity=".85" stroke="${st}" stroke-width="4"/><circle cx="150" cy="150" r="7" fill="${st}"/><path d="M150 118v18M122 134l15 8M178 134l-15 8M122 168l16-9M178 168l-16-9M150 182v-18" stroke="${st}" stroke-width="4" stroke-linecap="round"/><path d="M262 40l6 16 16 6-16 6-6 16-6-16-16-6 16-6Z" fill="#fff"/>`,farbeimer:`<path d="M64 108Q60 20 150 20T236 108" fill="none" stroke="#9aa4b8" stroke-width="8"/><path d="M56 104H244L228 272Q150 292 72 272Z" fill="#c9d1de" stroke="${st}" stroke-width="6"/><path d="M56 104H244L228 272Q150 292 72 272Z" fill="url(#mg)"/><ellipse cx="150" cy="104" rx="95" ry="26" ${hn} stroke="${st}" stroke-width="6"/><path d="M60 112Q74 130 92 128V176Q100 190 108 176V131Q130 134 150 132V206Q160 224 170 206V130Q208 128 240 112L236 160Q214 170 210 150V128Z" ${hn}/><path d="M92 222h116v36H92Z" fill="#fff" stroke="${st}" stroke-width="4"/><text x="150" y="250" text-anchor="middle" font-family="Titel" font-weight="800" font-size="30" fill="${st}">2027</text>`,trikot:`<path d="M100 40L46 62L16 132L62 152L72 128V272H228V128L238 152L284 132L254 62L200 40Q150 80 100 40Z" ${hn} stroke="${st}" stroke-width="6" stroke-linejoin="round"/>${rs("M100 40L46 62L16 132L62 152L72 128V272H228V128L238 152L284 132L254 62L200 40Q150 80 100 40Z")}<path d="M100 40Q150 80 200 40" fill="none" stroke="#ffc53d" stroke-width="10"/><path d="M20 128L62 146M280 128L238 146" stroke="#ffc53d" stroke-width="9"/><text x="150" y="222" text-anchor="middle" font-family="Titel" font-weight="800" font-size="104" fill="#ffc53d">26</text>`};Object.assign(Uh,zh);var zi=(i,e)=>`<svg class="motiv" viewBox="0 0 300 300" style="--c:${e}" aria-hidden="true">${Gu}${Uh[i]}</svg>`,Wu=i=>(i/=255,i<=.04045?i/12.92:((i+.055)/1.055)**2.4),$u=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16));function Fh(i){let[e,t,n]=$u(i).map(Wu),s=Math.cbrt(.4122214708*e+.5363325363*t+.0514459929*n),r=Math.cbrt(.2119034982*e+.6806995451*t+.1073969566*n),o=Math.cbrt(.0883024619*e+.2817188376*t+.6299787005*n);return[.2104542553*s+.793617785*r-.0040720468*o,1.9779984951*s-2.428592205*r+.4505937099*o,.0259040371*s+.7827717662*r-.808675766*o]}function Oh(i,e){let t=Fh(i),n=Fh(e),s=Math.hypot((t[0]-n[0])*.9,(t[1]-n[1])*1.6,(t[2]-n[2])*1.6);return Math.max(0,Math.round(1e3*Math.exp(-((s/.24)**1.15)))/10)}var be="#141a2b",oe=`stroke="${be}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`,ue=`stroke="${be}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`,Bh=i=>`<path d="M52 34v244" stroke="#8a93a6" stroke-width="12" stroke-linecap="round"/><g ${oe}>${i.map((e,t)=>`<path d="M58 ${50+t*52}q52-22 104 0t104 0v52q-52 22-104 0t-104 0Z" fill="${e}"/>`).join("")}</g>`,Hh=(i,e,t)=>`<g transform="translate(${i} ${e}) scale(${t/50})"><circle r="50" fill="#fff" ${oe}/><path d="M0-20l19 14-7 22h-24l-7-22Z" fill="${be}"/><path d="M0-20v-28M19-6l27-8M12 16l16 24M-12 16l-16 24M-19-6l-27-8" stroke="${be}" stroke-width="5"/><path d="M-16-47q16 12 32 0l-16-3ZM46-20q-8 18 4 28ZM-46-20q8 18-4 28Z" fill="${be}"/></g>`,wl={schranke:`<path d="M0 252h300" stroke="#7b869c" stroke-width="10"/><path d="M20 268h260M20 284h260" stroke="#8b6b46" stroke-width="7" stroke-dasharray="22 14"/><g transform="translate(36 -8) scale(.96 1)"><path d="M96 90H286V210H96Q70 210 74 178Q80 96 96 90Z" fill="#d8232f" ${oe}/><path d="M100 108h42v42H86Q92 116 100 108ZM160 108h50v42h-50ZM226 108h50v42h-50Z" fill="#bfe6ff" ${ue}/><path d="M80 176H286v12H78Z" fill="#fff"/><circle cx="130" cy="216" r="18" fill="${be}"/><circle cx="240" cy="216" r="18" fill="${be}"/></g><path d="M28 196h18v58H28Z" fill="#c9d1de" ${ue}/><path d="M36 202h58v12H36Z" fill="#fff" ${ue}/><path d="M50 202h12v12H50ZM74 202h12v12H74Z" fill="#d8232f"/><path d="M36 182v-14M94 182v-14M36 175h58" stroke="${be}" stroke-width="4"/><text x="52" y="152" text-anchor="middle" font-family="Titel" font-weight="800" font-size="26" fill="${be}">? cm</text>`,tor:`<path d="M26 236V70H274V236" fill="none" stroke="#fff" stroke-width="14" stroke-linejoin="round"/><path d="M26 236V70H274V236" fill="none" stroke="${be}" stroke-width="3" opacity=".5"/><path d="M50 70v160M80 70v160M110 70v160M140 70v160M170 70v160M200 70v160M230 70v160M256 70v160M30 100h240M30 130h240M30 160h240M30 190h240M30 218h240" stroke="#5a6a8a" stroke-width="2.500"/><path d="M0 238h300v62H0Z" fill="#3aa655"/><path d="M0 238h300" stroke="${be}" stroke-width="4"/>${Hh(168,158,46)}<path d="M80 250l44-52M104 268l34-46" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`,mondflug:`<path d="M0 0h300v300H0Z" fill="#0b1434"/><g fill="#fff"><circle cx="40" cy="40" r="3"/><circle cx="110" cy="24" r="2"/><circle cx="170" cy="250" r="3"/><circle cx="270" cy="200" r="2.500"/><circle cx="130" cy="80" r="2"/><circle cx="256" cy="270" r="3"/></g><circle cx="74" cy="220" r="58" fill="#2f86e8" ${oe}/><path d="M36 196q26-26 48-14t10 26-34 20-24-32ZM92 236q22-10 32 6-10 24-28 26-14-16-4-32Z" fill="#4cc36a"/><circle cx="226" cy="76" r="34" fill="#d9dee8" ${oe}/><circle cx="216" cy="68" r="8" fill="#aeb6c6"/><circle cx="236" cy="86" r="6" fill="#aeb6c6"/><path d="M106 172Q150 20 246 30Q300 60 262 116Q200 170 132 214" fill="none" stroke="#ffc53d" stroke-width="5" stroke-dasharray="4 13" stroke-linecap="round"/><g transform="translate(160 86) rotate(38)"><path d="M-16 14L-9-16H9L16 14Z" fill="#fff" ${ue}/><path d="M-13 14h26v16h-26Z" fill="#9aa4b8" ${ue}/><path d="M-44 18h28v9h-28ZM16 18h28v9h-28Z" fill="#6fa8ff" ${ue}/></g>`,schnitzel:`<ellipse cx="150" cy="170" rx="134" ry="92" fill="#fff" ${oe}/><ellipse cx="150" cy="166" rx="106" ry="68" fill="#e6ebf4"/><path d="M58 160Q54 112 104 118Q130 92 170 108Q222 98 238 140Q254 188 206 200Q170 226 128 208Q66 214 58 160Z" fill="#d9913a" ${oe}/><path d="M84 150q12-10 22 0M130 134q14-8 24 2M182 142q14-6 22 6M100 182q14 8 26-2M160 180q14 10 28-2" fill="none" stroke="#a8601c" stroke-width="6" stroke-linecap="round"/><circle cx="198" cy="116" r="28" fill="#ffe14a" ${oe}/><circle cx="198" cy="116" r="19" fill="#fff6b8"/><path d="M198 98v36M182 107l32 18M182 125l32-18" stroke="#ffd21a" stroke-width="4"/><path d="M70 206q-14-20 6-28 0 16 14 18-4 12-20 10Z" fill="#4cc36a" ${ue}/>`,socke:`<path d="M0 226Q80 196 150 212T300 204V300H0Z" fill="#e2c891" ${oe}/><path d="M0 178q40-14 80 0t80 0 80 0 60-4v32q-70 12-140 6T0 226Z" fill="#4aa3df" opacity=".85"/><path d="M112 226Q104 130 150 126T190 226Z" fill="#9aa4b8" ${oe}/><path d="M132 152h36M126 172h48" stroke="${be}" stroke-width="5"/><g transform="translate(206 92) rotate(12)"><path d="M-22-62H22V6Q22 18 34 24Q56 36 44 56Q30 68 8 54L-14 38Q-22 30-22 14Z" fill="#ff5a6b" ${oe}/><path d="M-22-62H22v18H-22ZM-22-26H22v14H-22Z" fill="#fff" ${ue}/></g><circle cx="70" cy="244" r="16" fill="#b9c2d2" ${ue}/><circle cx="98" cy="254" r="12" fill="#8a93a6" ${ue}/><circle cx="214" cy="248" r="17" fill="#b9c2d2" ${ue}/><path d="M0 280Q60 262 120 280T300 272" fill="none" stroke="${be}" stroke-width="10"/><path d="M0 280Q60 262 120 280T300 272" fill="none" stroke="#ffc53d" stroke-width="4" stroke-dasharray="14 10"/>`,wolfshund:`<path d="M0 238h300v62H0Z" fill="#fff"/><path d="M0 238h300" ${ue}/><path d="M0 262h300M0 278h300" stroke="#b9cdea" stroke-width="5"/><path d="M62 160Q30 150 22 112" fill="none" stroke="#6b7488" stroke-width="20" stroke-linecap="round"/><path d="M58 150Q60 130 96 132H178Q196 128 200 104L206 62L224 84Q262 92 282 118Q278 136 248 134Q236 138 232 160Q228 196 196 198L204 240H184L170 198H112L92 240H72L84 190Q58 184 58 150Z" fill="#8d97ab" ${oe}/><path d="M110 196Q150 206 196 196Q224 188 230 160L210 150Q190 176 110 176Z" fill="#dfe5ef"/><circle cx="236" cy="106" r="6" fill="${be}"/><circle cx="281" cy="117" r="7" fill="${be}"/><path d="M250 132q2 20 14 18t4-20Z" fill="#ff7f9d" ${ue}/><path d="M188 134h48v34h-48Z" fill="#fff" ${ue} transform="rotate(-6 212 150)"/><text x="212" y="162" text-anchor="middle" font-family="Titel" font-weight="800" font-size="30" fill="${be}">?</text>`,koffer:`<path d="M112 92V62q0-14 14-14h48q14 0 14 14v30" fill="none" stroke="${be}" stroke-width="13"/><rect x="38" y="90" width="224" height="160" rx="20" fill="#a86a35" ${oe}/><path d="M78 90v160M222 90v160" stroke="#6b3e16" stroke-width="16"/><g transform="rotate(-8 150 170)"><path d="M104 136h92v22h-92Z" fill="#111"/><path d="M104 158h92v22h-92Z" fill="#dd1c2a"/><path d="M104 180h92v22h-92Z" fill="#ffc53d"/><path d="M104 136h92v66h-92Z" fill="none" ${ue}/></g><path d="M56 250v14M244 250v14" stroke="${be}" stroke-width="14" stroke-linecap="round"/>${Hh(246,238,30)}<path d="M40 60q-8 14 0 20t10-4-10-16ZM262 40q-8 14 0 20t10-4-10-16Z" fill="#6fc0ff" ${ue}/>`,paraguay:Bh(["#d8232f","#fff","#1f4bb5"]).replace("</g>",'</g><circle cx="162" cy="128" r="18" fill="#fff" stroke="#2f9e52" stroke-width="6"/><path d="M162 118l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z" fill="#ffc53d"/>'),buehne:`<path d="M20 0L120 250H20ZM280 0L180 250H280Z" fill="#ffe28a" opacity=".55"/><path d="M0 236h300v64H0Z" fill="#7a1f6d" ${oe}/><path d="M20 236l14 64M80 236l8 64M150 236v64M220 236l-8 64M280 236l-14 64" stroke="${be}" stroke-width="3" opacity=".5"/><path d="M150 130v106M116 238h68" stroke="${be}" stroke-width="10" stroke-linecap="round"/><g transform="rotate(20 150 96)"><path d="M134 96h32l-6 62h-20Z" fill="#3a4664" ${ue}/><circle cx="150" cy="72" r="34" fill="#c9d1de" ${oe}/><path d="M122 60l54 26M122 84l54-26M150 40v64" stroke="#7b869c" stroke-width="4"/></g><path d="M60 60l5 13 13 5-13 5-5 13-5-13-13-5 13-5ZM236 96l5 13 13 5-13 5-5 13-5-13-13-5 13-5Z" fill="#ff5fae" ${ue}/>`,muppet:`<path d="M102 300Q110 214 150 210T198 300Z" fill="#74c043" ${oe}/><path d="M92 226l22 22 14-26 22 28 22-28 14 26 22-22-14-20H106Z" fill="#a6dd5a" ${ue}/><path d="M50 146Q56 78 150 78T250 146Q250 172 220 178L150 190L80 178Q50 172 50 146Z" fill="#74c043" ${oe}/><path d="M56 144Q150 172 244 144Q242 196 150 214T56 144Z" fill="#d8232f" ${oe}/><path d="M90 186Q150 172 210 186Q190 206 150 208T90 186Z" fill="#ff8fa3"/><circle cx="108" cy="76" r="31" fill="#fff" ${oe}/><circle cx="192" cy="76" r="31" fill="#fff" ${oe}/><path d="M94 80h28M108 68v24M178 80h28M192 68v24" stroke="${be}" stroke-width="8" stroke-linecap="round"/><path d="M24 40l5 12 12 5-12 5-5 12-5-12-12-5 12-5ZM270 44l5 12 12 5-12 5-5 12-5-12-12-5 12-5Z" fill="#ffc53d"/>`,medaille:`<path d="M80 20h50l34 92-38 22ZM220 20h-50l-34 92 38 22Z" fill="#2f7fe0" ${oe}/><path d="M96 20h16l38 100-10 8ZM204 20h-16l-38 100 10 8Z" fill="#fff"/><circle cx="150" cy="194" r="80" fill="#ffc53d" ${oe}/><circle cx="150" cy="194" r="60" fill="#ffd977" stroke="#b77a12" stroke-width="4"/><g stroke="#fff" stroke-width="9" stroke-linecap="round"><path d="M150 150v88M112 172l76 44M112 216l76-44"/></g><g stroke="#fff" stroke-width="6" stroke-linecap="round"><path d="M138 160l12 10 12-10M138 228l12-10 12 10M112 188l14-4-2-14M188 188l-14-4 2-14M112 200l14 4-2 14M188 200l-14 4 2 14"/></g>`,skiberg:`<path d="M0 300L120 60L176 158L206 110L300 300Z" fill="#7f90b5" ${oe}/><path d="M120 60L84 132l24-10 16 16 20-20 14 8ZM206 110l-20 32 18-4 12 12 12-6Z" fill="#fff" ${ue}/><path d="M0 300L190 190L300 300Z" fill="#fff" ${oe}/><g ${oe}><path d="M96 262L226 186" stroke-width="10"/><path d="M150 214L136 168l28-22" stroke-width="16" fill="none"/><path d="M150 214l34-14-4-30" fill="none" stroke-width="14"/><path d="M128 158l16-40 34 4 8 42Z" fill="#ff7a1c"/><path d="M122 122l22-6 2 34-22 4Z" fill="#2f7fe0"/></g><circle cx="170" cy="100" r="19" fill="#ffd2b0" ${oe}/><path d="M150 98q0-24 22-22t18 20Z" fill="#d8232f" ${ue}/><path d="M176 130l32 14 10 48" fill="none" stroke="${be}" stroke-width="7" stroke-linecap="round"/><path d="M210 140l22 60" stroke="#ffc53d" stroke-width="5"/>`,pferd:`<path d="M20 262h260M44 262V150M256 262V150" stroke="${be}" stroke-width="10" stroke-linecap="round"/><g ${ue}><path d="M44 196h212v16H44Z" fill="#fff"/><path d="M44 226h212v16H44Z" fill="#fff"/></g><path d="M72 197h34v14H72ZM140 197h34v14h-34ZM208 197h34v14h-34ZM60 227h34v14H60ZM128 227h34v14h-34ZM196 227h34v14h-34Z" fill="#d8232f"/><path d="M40 120Q18 124 12 160Q34 158 54 132Z" fill="#4a2a12" ${oe}/><path d="M48 126Q60 92 106 98L158 96Q180 88 194 58L206 34L216 50Q244 60 258 88Q256 104 240 102L222 92Q216 122 200 136L228 146L248 176L236 184L212 162L176 154Q138 162 104 152L74 178L42 196L36 184L62 162Q44 148 48 126Z" fill="#a8622b" ${oe}/><path d="M206 40Q186 50 178 84Q172 96 158 96" fill="none" stroke="#4a2a12" stroke-width="12" stroke-linecap="round"/><circle cx="226" cy="70" r="5" fill="${be}"/>`,uni:`<path d="M30 280V178H270V280Z" fill="#efe2c0" ${oe}/><path d="M18 182L62 142H238L282 182Z" fill="#c4553a" ${oe}/><path d="M120 280V96h60V280Z" fill="#f7eccf" ${oe}/><path d="M110 100L150 48L190 100Z" fill="#c4553a" ${oe}/><circle cx="150" cy="130" r="16" fill="#fff" ${ue}/><path d="M150 120v10l7 5" stroke="${be}" stroke-width="4" fill="none"/><path d="M136 280v-44q14-18 28 0v44Z" fill="#6b3e16" ${ue}/><g fill="#6fa8ff" ${ue}><path d="M48 204h22v30H48ZM84 204h22v30H84ZM194 204h22v30h-22ZM230 204h22v30h-22Z"/></g><g transform="translate(208 62) rotate(12)"><path d="M-64 0L0-26L64 0L0 26Z" fill="${be}"/><path d="M-34 14V38Q0 56 34 38V14L0 28Z" fill="#27355f" ${ue}/><path d="M48 6v36" stroke="#ffc53d" stroke-width="6"/><circle cx="48" cy="48" r="8" fill="#ffc53d"/></g>`,steine:["#d8232f|40|180","#ffc53d|150|180","#2f7fe0|95|116","#4cc36a|205|116","#ff7a1c|150|52"].map(i=>{let[e,t,n]=i.split("|").map((s,r)=>r?+s:s);return`<g transform="translate(${t-20} ${n})"><path d="M12-16h28V4H12ZM62-16h28V4H62Z" fill="${e}" ${oe}/><rect width="102" height="62" rx="5" fill="${e}" ${oe}/><path d="M8 10h84" stroke="#fff" stroke-width="7" opacity=".45" stroke-linecap="round"/></g>`}).join("")+`<path d="M0 252h300" stroke="${be}" stroke-width="6"/>`,bratwurst:`<path d="M34 170Q30 120 92 118H208Q270 120 266 170Q264 226 206 230H94Q36 226 34 170Z" fill="#e0a052" ${oe}/><path d="M50 150Q60 130 96 130H204Q240 130 250 150Z" fill="#f6cd86"/><path d="M6 158Q0 130 30 130Q150 178 270 130Q300 130 294 158Q240 204 150 204T6 158Z" fill="#a8501f" ${oe}/><path d="M56 160l18 18M96 170l16 20M138 176l12 22M182 174l8 20M224 164l4 18" stroke="#5c2408" stroke-width="7" stroke-linecap="round"/><path d="M40 146q22 24 44 10t44 14 46 0 44-8 42-18" fill="none" stroke="#ffd21a" stroke-width="11" stroke-linecap="round"/><g fill="#d8232f" ${ue}><path d="M70 62h18v14H70ZM100 50h18v26h-18Z"/><rect x="60" y="74" width="68" height="28" rx="4"/></g><g fill="#2f7fe0" ${ue}><path d="M182 60h16v14h-16ZM208 60h16v14h-16Z"/><rect x="172" y="72" width="62" height="28" rx="4"/></g>`,krokodil:`<path d="M0 190q38-16 75 0t75 0 75 0 75 0V300H0Z" fill="#4aa3df"/><path d="M20 196Q36 150 96 156Q110 128 132 130T158 156L268 164Q292 168 286 186Q250 206 160 208H60Q30 212 20 196Z" fill="#4c9a3c" ${oe}/><path d="M50 160l10-18 12 16 12-18 12 16" fill="#3a7a2c" ${ue}/><circle cx="136" cy="146" r="13" fill="#fff6a8" ${ue}/><path d="M136 137v18" stroke="${be}" stroke-width="6" stroke-linecap="round"/><path d="M170 180H284" stroke="${be}" stroke-width="5"/><path d="M176 180l8 14 8-14 8 14 8-14 8 14 8-14 8 14 8-14 8 14 8-14" fill="#fff" ${ue}/><circle cx="272" cy="168" r="4" fill="${be}"/><path d="M0 212q38-16 75 0t75 0 75 0 75 0M0 250q38-16 75 0t75 0 75 0 75 0" fill="none" stroke="#fff" stroke-width="7" opacity=".7"/><path d="M40 190V96M54 190V70M262 150V88" stroke="#3a7a2c" stroke-width="7" stroke-linecap="round"/><path d="M54 70V44M40 96V74" stroke="#7a4a1c" stroke-width="14" stroke-linecap="round"/>`,zollstock:`<g ${oe}><path d="M30 214L96 60l22 9L52 224Z" fill="#ffd21a"/><path d="M96 60l22-2 58 152-22 9Z" fill="#ffc53d"/><path d="M154 218l-1-20L222 52l22 9L176 212Z" fill="#ffd21a"/></g><path d="M50 196l10 4M60 172l16 7M70 148l10 4M80 124l16 7M90 100l10 4M116 92l-10 4M126 118l-16 6M136 144l-10 4M146 170l-16 6M178 172l-10-4M188 148l-16-7M200 124l-10-4M210 100l-16-7M220 76l-10-4" stroke="${be}" stroke-width="4"/><circle cx="107" cy="68" r="6" fill="${be}"/><circle cx="165" cy="206" r="6" fill="${be}"/><path d="M196 262q0-28 30-28h20q16-20 28 0 18 6 12 28Z" fill="#4c9a3c" ${oe}/><circle cx="248" cy="238" r="6" fill="#fff"/><path d="M212 252h60" stroke="${be}" stroke-width="4"/>`,kuppel:`<path d="M0 0h300v300H0Z" fill="#0f1b45"/><g fill="#ffe9a8"><circle cx="50" cy="50" r="4"/><circle cx="110" cy="30" r="3"/><circle cx="200" cy="44" r="4"/><circle cx="260" cy="80" r="3"/><circle cx="24" cy="110" r="3"/></g><path d="M50 210A100 100 0 0 1 250 210Z" fill="#dfe6f2" ${oe}/><path d="M150 110V210M96 126Q82 166 82 210M204 126Q218 166 218 210M62 162H238" stroke="#8a97b5" stroke-width="4" fill="none"/><path d="M34 210H266V262H34Z" fill="#c4b48e" ${oe}/><path d="M56 224v38M82 224v38M108 224v38M192 224v38M218 224v38M244 224v38" stroke="#8a7a54" stroke-width="8"/><path d="M130 262v-34h40v34Z" fill="#ffcf6a" ${ue}/><path d="M262 110q18 20 0 44M278 96q30 34 0 72M38 110q-18 20 0 44M22 96q-30 34 0 72" fill="none" stroke="#ff5fae" stroke-width="8" stroke-linecap="round"/><path d="M0 262h300v38H0Z" fill="#1f3a2c"/>`,butler:`<path d="M92 300V236Q92 206 150 206T208 236V300Z" fill="${be}"/><path d="M126 208L150 262L174 208Z" fill="#fff" ${ue}/><path d="M128 220l22 10 22-10v24l-22-8-22 8Z" fill="#111" stroke="#fff" stroke-width="2"/><path d="M102 116Q102 60 150 60T198 116Q198 194 150 198T102 116Z" fill="#ffd9bd" ${oe}/><path d="M100 112Q96 70 122 60Q112 84 114 112ZM200 112Q204 70 178 60Q188 84 186 112Z" fill="#b9bfcc" ${ue}/><circle cx="132" cy="122" r="6" fill="${be}"/><circle cx="168" cy="122" r="6" fill="${be}"/><path d="M122 104l18 4M178 104l-18 4" stroke="${be}" stroke-width="6" stroke-linecap="round"/><path d="M150 126q-10 22 2 24" fill="none" ${ue}/><path d="M130 160q20 10 40 0l-6 10h-28Z" fill="#b9bfcc" ${ue}/><path d="M206 250Q250 240 246 180" fill="none" stroke="${be}" stroke-width="26" stroke-linecap="round"/><path d="M196 168h96" stroke="#aab5c8" stroke-width="12" stroke-linecap="round"/><path d="M206 160Q208 112 244 112T282 160Z" fill="#dfe6f2" ${oe}/><circle cx="244" cy="106" r="8" fill="#ffc53d" ${ue}/>`,uhr:`<path d="M60 300V120L150 30L240 120V300Z" fill="#e9d9b0" ${oe}/><path d="M40 128L150 18L260 128" fill="none" stroke="#c4553a" stroke-width="18" stroke-linejoin="round" stroke-linecap="round"/><circle cx="150" cy="168" r="66" fill="#fff" ${oe}/><path d="M150 114v10M150 212v10M96 168h10M194 168h10M112 130l7 7M188 130l-7 7M112 206l7-7M188 206l-7-7" stroke="${be}" stroke-width="7" stroke-linecap="round"/><path d="M146 168V136M154 168V122" stroke="#d3164f" stroke-width="8" stroke-linecap="round"/><circle cx="150" cy="168" r="9" fill="${be}"/><path d="M118 300v-36q32-34 64 0v36Z" fill="#6b3e16" ${ue}/><path d="M24 70l6 15 15 6-15 6-6 15-6-15-15-6 15-6ZM272 60l6 15 15 6-15 6-6 15-6-15-15-6 15-6Z" fill="#ffc53d"/>`,trauben:`<path d="M150 70Q146 40 168 22" fill="none" stroke="#7a4a1c" stroke-width="11" stroke-linecap="round"/><path d="M154 62Q196 22 244 52Q232 98 176 90Z" fill="#4cc36a" ${oe}/>${[[96,104],[138,98],[180,106],[216,118],[112,144],[154,142],[196,152],[130,184],[172,186],[148,224],[186,226],[164,262]].map(([i,e])=>`<circle cx="${i-8}" cy="${e}" r="25" fill="#7bc142" ${oe}/><circle cx="${i-16}" cy="${e-8}" r="6" fill="#fff" opacity=".8"/>`).join("")}`,torte:`<ellipse cx="150" cy="262" rx="126" ry="24" fill="#fff" ${oe}/><path d="M50 170H250V250Q150 276 50 250Z" fill="#ff9dc0" ${oe}/><path d="M50 170H250V196q-14 18-28 0-14 22-30 0-12 18-28 0-14 24-30 0-14 18-28 0-14 20-30 0-12 16-26 0Z" fill="#fff" ${ue}/><path d="M84 112H216V170H84Z" fill="#ffc8dc" ${oe}/><path d="M84 112H216v18q-14 16-26 0-14 18-28 0-12 16-24 0-14 18-28 0-12 14-26 0Z" fill="#fff" ${ue}/><text x="150" y="104" text-anchor="middle" font-family="Titel" font-weight="800" font-size="78" fill="#d3164f" stroke="${be}" stroke-width="7" paint-order="stroke">??</text><path d="M116 26q-9 12 0 18t9-6-9-12ZM186 26q-9 12 0 18t9-6-9-12Z" fill="#ffc53d" ${ue}/>`,kalender:`<rect x="44" y="56" width="212" height="216" rx="18" fill="#fff" ${oe}/><path d="M44 108V74q0-18 18-18H238q18 0 18 18v34Z" fill="#d3164f" ${oe}/><path d="M96 34v40M204 34v40" stroke="${be}" stroke-width="13" stroke-linecap="round"/><text x="150" y="98" text-anchor="middle" font-family="Titel" font-weight="800" font-size="34" fill="#fff">DEZ</text><text x="146" y="232" text-anchor="middle" font-family="Titel" font-weight="800" font-size="128" fill="${be}">31</text><path d="M214 272l42-42v24q0 18-18 18Z" fill="#c9d1de" ${ue}/>`,papst:`<path d="M86 300Q92 232 150 230T214 300Z" fill="#fff" ${oe}/><path d="M102 150H198Q200 232 150 236T102 150Z" fill="#ffd9bd" ${oe}/><path d="M104 184Q110 246 150 250T196 184Q176 206 150 204T104 184Z" fill="#e6ebf4" ${ue}/><circle cx="130" cy="170" r="6" fill="${be}"/><circle cx="170" cy="170" r="6" fill="${be}"/><path d="M92 152Q84 72 150 18Q216 72 208 152Q150 168 92 152Z" fill="#fff" ${oe}/><path d="M92 130Q150 146 208 130L208 152Q150 168 92 152ZM141 30h18V140h-18Z" fill="#ffc53d" ${ue}/><path d="M126 76h48v14h-48Z" fill="#ffc53d" ${ue}/><path d="M252 300V94" stroke="#b77a12" stroke-width="11"/><path d="M252 94q-34-10-20-44t44-10 0 48-24-18" fill="none" stroke="#ffc53d" stroke-width="12" stroke-linecap="round"/>`,herzmikro:`<path d="M150 270Q30 190 40 104Q48 48 100 52Q136 56 150 92Q164 56 200 52Q252 48 260 104Q270 190 150 270Z" fill="#ff3d74" ${oe}/><path d="M66 104q4-24 28-24" stroke="#fff" stroke-width="11" stroke-linecap="round" fill="none" opacity=".8"/><g transform="rotate(28 160 160)"><path d="M144 146h32l-7 92h-18Z" fill="#27355f" ${oe}/><circle cx="160" cy="118" r="36" fill="#dfe6f2" ${oe}/><path d="M130 106l60 24M130 130l60-24M160 82v72" stroke="#7b869c" stroke-width="4"/></g><path d="M24 24l5 13 13 5-13 5-5 13-5-13-13-5 13-5ZM272 214l5 13 13 5-13 5-5 13-5-13-13-5 13-5Z" fill="#ffc53d" ${ue}/>`,schuh:`<path d="M20 214Q16 128 44 104Q66 126 92 110L116 86Q152 140 214 154Q276 164 278 208Z" fill="#ff7a1c" ${oe}/><path d="M14 208H282Q288 244 256 246H40Q10 244 14 208Z" fill="#fff" ${oe}/><path d="M118 92l-26 24M136 116l-26 22M156 134l-24 20" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M52 180Q110 200 150 164Q172 176 200 178" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/><path d="M12 70h70M2 42h50M26 270h100M160 270h60" stroke="#5f77ad" stroke-width="8" stroke-linecap="round"/><g transform="translate(232 72)"><circle r="42" fill="#fff" ${oe}/><path d="M-9-56h18v14H-9Z" fill="${be}"/><path d="M0 0V-26M0 0l16 10" stroke="#d3164f" stroke-width="7" stroke-linecap="round"/></g>`,boxer:`<path d="M84 214Q34 168 52 104Q70 44 146 40Q232 40 246 108Q254 164 214 196L210 226H92Z" fill="#d8232f" ${oe}/><path d="M78 62Q62 32 34 50Q8 84 44 132Q70 142 82 116" fill="#d8232f" ${oe}/><path d="M100 76q22-18 56-16" stroke="#fff" stroke-width="13" stroke-linecap="round" fill="none" opacity=".7"/><path d="M84 224H216V276H84Z" fill="#fff" ${oe}/><path d="M84 242H216" stroke="#d8232f" stroke-width="12"/><path d="M262 40l10 20M284 74l-18 6M242 18l0 18" stroke="#ffc53d" stroke-width="9" stroke-linecap="round"/>`,gamepad:`<path d="M84 96H216Q262 96 276 178Q286 246 250 250Q226 250 200 206H100Q74 250 50 250Q14 246 24 178Q38 96 84 96Z" fill="#27355f" ${oe}/><path d="M150 96Q146 56 190 50" fill="none" stroke="${be}" stroke-width="8"/><path d="M78 126h20v18h18v20H98v18H78v-18H60v-20h18Z" fill="#dfe6f2" ${ue}/><circle cx="212" cy="128" r="12" fill="#ffc53d" ${ue}/><circle cx="212" cy="176" r="12" fill="#4cc36a" ${ue}/><circle cx="188" cy="152" r="12" fill="#ff5fae" ${ue}/><circle cx="236" cy="152" r="12" fill="#6fa8ff" ${ue}/><circle cx="122" cy="194" r="17" fill="#53659a" ${ue}/><circle cx="178" cy="194" r="17" fill="#53659a" ${ue}/><path d="M138 128h24" stroke="#dfe6f2" stroke-width="8" stroke-linecap="round"/>`,burger:`<path d="M30 138Q34 48 150 46T270 138Z" fill="#e0a052" ${oe}/><path d="M92 82l12-6M136 68l14 0M184 76l12 6M116 106l12-4M170 104l14 2M220 110l8 6" stroke="#fff2cf" stroke-width="8" stroke-linecap="round"/><path d="M22 148q16 20 32 0t32 0 32 0 32 0 32 0 32 0 32 0 32 0v14H22Z" fill="#4cc36a" ${ue}/><path d="M26 160H274Q280 200 262 204H38Q20 200 26 160Z" fill="#7a3a16" ${oe}/><path d="M60 162q4 34 12 0M120 162q6 44 16 0M196 162q6 38 14 0" fill="#c22a12" stroke="#c22a12" stroke-width="8"/><path d="M96 158h40v-14H96ZM170 158h34v-14h-34Z" fill="#fff" ${ue}/><path d="M32 208H268Q266 252 222 252H78Q34 252 32 208Z" fill="#e0a052" ${oe}/>`,bueffel:`<path d="M52 300Q60 220 150 218T250 300Z" fill="#4a4452" ${oe}/><path d="M96 128Q30 130 22 58Q58 92 112 90ZM204 128Q270 130 278 58Q242 92 188 90Z" fill="#cfc4a8" ${oe}/><path d="M90 116Q90 78 150 78T210 116Q216 170 196 226Q180 256 150 256T104 226Q84 170 90 116Z" fill="#6a6274" ${oe}/><path d="M108 212Q112 190 150 190T192 212Q192 250 150 250T108 212Z" fill="#8f8799" ${ue}/><circle cx="134" cy="216" r="6" fill="${be}"/><circle cx="166" cy="216" r="6" fill="${be}"/><circle cx="122" cy="146" r="9" fill="#fff" ${ue}/><circle cx="178" cy="146" r="9" fill="#fff" ${ue}/><circle cx="123" cy="147" r="4" fill="${be}"/><circle cx="177" cy="147" r="4" fill="${be}"/><path d="M86 106Q80 52 140 46Q214 34 226 74Q236 88 216 112Q200 92 156 98Q116 100 86 106Z" fill="#ffd35c" ${oe}/><path d="M100 92Q130 58 204 68M108 78Q140 54 190 56" fill="none" stroke="#c98f14" stroke-width="5" stroke-linecap="round"/>`,telefon:`<path d="M56 250Q50 162 104 146H196Q250 162 244 250Z" fill="#d3164f" ${oe}/><circle cx="150" cy="202" r="38" fill="#fff" ${oe}/><g fill="${be}"><circle cx="150" cy="178" r="6"/><circle cx="171" cy="190" r="6"/><circle cx="171" cy="214" r="6"/><circle cx="150" cy="226" r="6"/><circle cx="129" cy="214" r="6"/><circle cx="129" cy="190" r="6"/></g><path d="M34 132Q30 88 150 86T266 132Q266 152 240 152T212 126Q150 114 88 126Q86 152 60 152T34 132Z" fill="#ff3d74" ${oe}/><path d="M112 20h132q16 0 16 14v26q0 14-16 14h-86l-22 18 4-18h-28q-16 0-16-14V34q0-14 16-14Z" fill="#fff" ${ue}/><text x="180" y="60" text-anchor="middle" font-family="Titel" font-weight="800" font-size="36" fill="${be}">\xBFHello?</text>`,bonbon:`<path d="M92 120L30 74Q18 110 34 126Q12 138 20 176L92 176ZM208 176L270 222Q282 186 266 170Q288 158 280 120L208 120Z" fill="#ff9dc0" ${oe}/><circle cx="150" cy="148" r="70" fill="#ff3d74" ${oe}/><path d="M150 78Q196 112 166 148T190 206M104 96Q142 128 116 160T144 218" fill="none" stroke="#fff" stroke-width="17" stroke-linecap="round"/><path d="M104 126q8-20 26-28" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none" opacity=".7"/><circle cx="72" cy="258" r="18" fill="#ffc53d" ${ue}/><circle cx="228" cy="50" r="18" fill="#6fa8ff" ${ue}/><circle cx="232" cy="262" r="13" fill="#4cc36a" ${ue}/>`,fragezeichen:`<path d="M44 92L150 40L256 92V214L150 270L44 214Z" fill="#8b3fd6" ${oe}/><path d="M44 92L150 146L256 92M150 146V270" fill="none" ${oe}/><path d="M44 92L150 146V270L44 214Z" fill="#000" opacity=".16"/><text x="98" y="216" text-anchor="middle" font-family="Titel" font-weight="800" font-size="92" fill="#ffc53d" transform="skewY(26) translate(0 -48)">?</text><text x="204" y="216" text-anchor="middle" font-family="Titel" font-weight="800" font-size="92" fill="#ffc53d" transform="skewY(-26) translate(0 98)">?</text><path d="M34 30l5 13 13 5-13 5-5 13-5-13-13-5 13-5ZM268 24l5 13 13 5-13 5-5 13-5-13-13-5 13-5Z" fill="#ffc53d"/>`,strand:`<defs><linearGradient id="ab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a2fb8"/><stop offset=".55" stop-color="#ff5f8f"/><stop offset="1" stop-color="#ffc36a"/></linearGradient></defs><path d="M0 0h300v220H0Z" fill="url(#ab)"/><circle cx="170" cy="150" r="58" fill="#ffe28a"/><path d="M0 196h300v104H0Z" fill="#2a1650"/><path d="M0 214h300M0 240h300" stroke="#ff5f8f" stroke-width="3" opacity=".6"/><g fill="${be}"><path d="M60 300Q70 180 52 84l14-2Q90 180 82 300Z"/><path d="M58 88Q20 60-6 96Q30 84 58 92Q22 100 14 136Q40 108 60 94Q62 124 88 138Q82 104 64 90Q96 90 118 116Q112 76 64 84Q84 50 112 56Q82 32 58 80Q46 44 14 46Q48 58 58 88Z"/></g><path d="M118 268Q120 246 146 244L168 220H224L248 244Q284 246 286 268V278H118Z" fill="#ff5fae" ${oe}/><path d="M160 244l14-16h18v16ZM200 244v-16h20l14 16Z" fill="#bfe6ff" ${ue}/><circle cx="156" cy="278" r="16" fill="${be}"/><circle cx="250" cy="278" r="16" fill="${be}"/><circle cx="156" cy="278" r="7" fill="#fff"/><circle cx="250" cy="278" r="7" fill="#fff"/>`,bulgarien:Bh(["#fff","#2f9e52","#d8232f"]),koeder:`<path d="M150 0V96" stroke="${be}" stroke-width="6"/><circle cx="150" cy="104" r="12" fill="none" ${oe}/><path d="M150 116V214Q150 262 192 262T232 214" fill="none" stroke="#7b869c" stroke-width="17" stroke-linecap="round"/><path d="M232 200l-24 24 34 8Z" fill="#7b869c" ${ue}/><circle cx="118" cy="176" r="74" fill="#ff5a3c" ${oe}/><path d="M72 142l36 18M164 142l-36 18" stroke="${be}" stroke-width="12" stroke-linecap="round"/><circle cx="96" cy="172" r="9" fill="${be}"/><circle cx="140" cy="172" r="9" fill="${be}"/><path d="M84 216Q118 188 152 216Z" fill="#fff" ${oe}/><path d="M34 84q-14-12 0-24t0-24M66 66q-14-12 0-24t0-24" fill="none" stroke="#9aa4b8" stroke-width="9" stroke-linecap="round"/>`,zelle:`<path d="M36 156Q26 60 124 44Q220 26 258 104Q286 186 226 242Q150 290 80 246Q42 220 36 156Z" fill="#7fe0c4" ${oe}/><path d="M60 156Q54 78 130 66Q212 52 238 112Q256 178 210 222Q150 258 94 226Q64 206 60 156Z" fill="#c9fff0" opacity=".75"/><circle cx="156" cy="146" r="46" fill="#8b3fd6" ${oe}/><path d="M138 124q36 10 0 24t36 20M174 124q-36 10 0 24t-36 20" fill="none" stroke="#ffc53d" stroke-width="6" stroke-linecap="round"/><path d="M82 176q14-20 34-8t-4 24-30-16ZM196 206q8-20 26-10t-8 24-18-14ZM98 104q12-14 24-4t-6 16-18-12Z" fill="#ff7a1c" ${ue}/><circle cx="214" cy="112" r="9" fill="#2f7fe0"/><circle cx="110" cy="220" r="8" fill="#2f7fe0"/><circle cx="72" cy="142" r="7" fill="#2f7fe0"/>`,schlittschuh:`<path d="M84 30H164L176 124Q182 150 226 156Q262 164 260 208H80Z" fill="#fff" ${oe}/><path d="M84 30H164l3 22H84Z" fill="#c9d1de" ${ue}/><path d="M168 74l-26 6M172 98l-26 8M178 122l-26 14M196 140l-18 20" stroke="#2f7fe0" stroke-width="8" stroke-linecap="round"/><path d="M80 208H262v14H80Z" fill="#7a4a1c" ${ue}/><path d="M106 222v22M230 222v22" stroke="#7b869c" stroke-width="14"/><path d="M60 248H258Q282 248 284 226" fill="none" stroke="#aab5c8" stroke-width="13" stroke-linecap="round"/><path d="M0 268h300v32H0Z" fill="#d9f1ff"/><path d="M24 286q80-22 150 0" fill="none" stroke="#7fb4e0" stroke-width="5" stroke-linecap="round"/><path d="M36 60l6 14 14 6-14 6-6 14-6-14-14-6 14-6ZM248 64l6 14 14 6-14 6-6 14-6-14-14-6 14-6Z" fill="#6fc0ff"/>`,handy:`<g transform="rotate(-10 150 150)"><rect x="92" y="28" width="116" height="236" rx="22" fill="${be}"/><rect x="102" y="46" width="96" height="198" rx="10" fill="#1f55b8"/><circle cx="150" cy="96" r="26" fill="#ffd9bd" ${ue}/><path d="M118 158Q120 126 150 126T182 158Z" fill="#53659a" ${ue}/><text x="150" y="184" text-anchor="middle" font-family="Titel" font-weight="800" font-size="22" fill="#fff">KANZLER</text><circle cx="124" cy="216" r="17" fill="#ff4d5e"/><circle cx="178" cy="216" r="17" fill="#35d07f"/><path d="M116 219q8-8 16 0M170 219q8-8 16 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g><path d="M52 90q-20 40 0 84M30 74q-28 58 0 116M250 90q20 40 0 84M272 74q28 58 0 116" fill="none" stroke="#ffc53d" stroke-width="10" stroke-linecap="round"/>`,pinguinfrage:`<path d="M0 0h300v300H0Z" fill="#bfe0f5"/><path d="M0 192Q150 172 300 192V300H0Z" fill="#fff" ${ue}/><path d="M36 268l12-6M62 252l12-6M44 246l12-5M88 238l10-5" stroke="#9db4dc" stroke-width="7" stroke-linecap="round"/><path d="M120 236Q104 172 126 142Q132 108 158 110T186 146Q202 184 184 236Q152 254 120 236Z" fill="${be}"/><path d="M168 236Q150 180 168 146Q176 150 180 160Q190 200 178 234Z" fill="#fff"/><path d="M180 130l22 5-20 9Z" fill="#ff7a1c" ${ue}/><circle cx="168" cy="130" r="8" fill="#fff"/><circle cx="170" cy="130" r="4" fill="${be}"/><path d="M130 166Q104 190 110 218" fill="none" stroke="${be}" stroke-width="14" stroke-linecap="round"/><path d="M130 244h20M160 244h22" stroke="#ff7a1c" stroke-width="10" stroke-linecap="round"/><text x="232" y="92" text-anchor="middle" font-family="Titel" font-weight="800" font-size="84" fill="#d3164f">?</text><text x="66" y="112" text-anchor="middle" font-family="Titel" font-weight="800" font-size="60" fill="#5f77ad">?</text>`,zahlen:`<g transform="translate(82 86)"><circle r="52" fill="#d3164f" ${oe}/><text y="24" text-anchor="middle" font-family="Titel" font-weight="800" font-size="70" fill="#fff" stroke="${be}" stroke-width="8" paint-order="stroke">1</text></g><g transform="translate(214 132)"><circle r="52" fill="#ff7a1c" ${oe}/><text y="24" text-anchor="middle" font-family="Titel" font-weight="800" font-size="70" fill="#fff" stroke="${be}" stroke-width="8" paint-order="stroke">2</text></g><g transform="translate(104 220)"><circle r="52" fill="#2f7fe0" ${oe}/><text y="24" text-anchor="middle" font-family="Titel" font-weight="800" font-size="70" fill="#fff" stroke="${be}" stroke-width="8" paint-order="stroke">3</text></g>`,pinguin:`<path d="M0 0h300v300H0Z" fill="#bfe0f5"/><path d="M96 190L190 74L240 134L268 104L330 200Z" fill="#8fa9cc" ${ue}/><path d="M190 74l-26 34 18-4 12 14 14-14ZM268 104l-14 18 12 2 10 8Z" fill="#fff"/><path d="M0 192Q150 172 300 192V300H0Z" fill="#fff" ${ue}/><path d="M36 268l12-6M62 252l12-6M44 246l12-5M88 238l10-5" stroke="#9db4dc" stroke-width="7" stroke-linecap="round"/><path d="M120 236Q104 172 126 142Q132 108 158 110T186 146Q202 184 184 236Q152 254 120 236Z" fill="${be}"/><path d="M168 236Q150 180 168 146Q176 150 180 160Q190 200 178 234Z" fill="#fff"/><path d="M180 130l22 5-20 9Z" fill="#ff7a1c" ${ue}/><circle cx="168" cy="130" r="8" fill="#fff"/><circle cx="170" cy="130" r="4" fill="${be}"/><path d="M130 166Q104 190 110 218" fill="none" stroke="${be}" stroke-width="14" stroke-linecap="round"/><path d="M130 244h20M160 244h22" stroke="#ff7a1c" stroke-width="10" stroke-linecap="round"/>`,kolben:`<path d="M122 30H178M130 32V116L56 238Q44 268 78 270H222Q256 268 244 238L170 116V32" fill="#eef5ff" ${oe}/><path d="M98 172H202L240 238Q248 264 222 266H78Q52 264 60 238Z" fill="#8b3fd6"/><circle cx="118" cy="224" r="13" fill="#c99bff"/><circle cx="168" cy="204" r="9" fill="#c99bff"/><circle cx="190" cy="240" r="11" fill="#c99bff"/><circle cx="150" cy="142" r="8" fill="#c99bff"/><path d="M130 32V116L56 238Q44 268 78 270H222Q256 268 244 238L170 116V32" fill="none" ${oe}/><path d="M226 40l7 18 18 7-18 7-7 18-7-18-18-7 18-7ZM64 70l6 15 15 6-15 6-6 15-6-15-15-6 15-6Z" fill="#ffc53d" ${ue}/>`,laptop:`<rect x="50" y="56" width="200" height="140" rx="14" fill="#27355f" ${oe}/><rect x="66" y="72" width="168" height="108" fill="#2f7fe0"/><path d="M118 146q32-26 64 0" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><circle cx="128" cy="108" r="8" fill="#fff"/><circle cx="172" cy="108" r="8" fill="#fff"/><path d="M26 204H274L262 232H38Z" fill="#c9d1de" ${oe}/><path d="M236 24l44 78h-88Z" fill="#ffc53d" ${oe}/><path d="M236 54v22" stroke="${be}" stroke-width="9" stroke-linecap="round"/><circle cx="236" cy="90" r="5" fill="${be}"/>`,einbrecher:`<path d="M70 300Q74 214 150 212T230 300Z" fill="#fff" ${oe}/><path d="M80 252h142M72 280h156M96 228h110" stroke="${be}" stroke-width="13"/><path d="M96 130Q96 70 150 70T204 130Q206 208 150 212T96 130Z" fill="#ffd9bd" ${oe}/><path d="M88 104Q90 40 150 40T212 104Z" fill="#27355f" ${oe}/><path d="M92 112H208V152Q186 160 168 144H132Q114 160 92 152Z" fill="${be}"/><ellipse cx="124" cy="132" rx="13" ry="10" fill="#fff"/><ellipse cx="176" cy="132" rx="13" ry="10" fill="#fff"/><circle cx="128" cy="132" r="5" fill="${be}"/><circle cx="180" cy="132" r="5" fill="${be}"/><path d="M128 184q22 14 44 0" fill="none" ${oe}/><path d="M236 60l10 24M264 96l-22 8" stroke="#ffc53d" stroke-width="9" stroke-linecap="round"/>`,pudding:`<ellipse cx="150" cy="240" rx="126" ry="28" fill="#fff" ${oe}/><path d="M92 110H208L236 226Q150 254 64 226Z" fill="#ffd66b" ${oe}/><path d="M88 108Q90 82 150 82T212 108Q216 138 202 140T184 128 168 150 148 130 130 156 112 130 92 136 88 108Z" fill="#8a4a1c" ${oe}/><path d="M112 98q16-6 32-6" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/><circle cx="154" cy="66" r="18" fill="#d8232f" ${oe}/><path d="M158 50q4-22 22-26" fill="none" stroke="#3a7a2c" stroke-width="7" stroke-linecap="round"/><path d="M262 60L226 160" stroke="#9aa4b8" stroke-width="13" stroke-linecap="round"/><ellipse cx="220" cy="172" rx="15" ry="23" fill="#c9d1de" ${ue} transform="rotate(20 220 172)"/>`,gitarre:`<path d="M150 168L252 40l22 18-104 128Z" fill="#7a4a1c" ${oe}/><path d="M244 34l28-20 26 22-20 28Z" fill="${be}"/><path d="M60 178Q80 138 122 150 148 158 160 172 176 188 168 214 158 262 106 280 52 292 30 252 22 208 60 178Z" fill="#e0a052" ${oe}/><circle cx="112" cy="212" r="25" fill="#3a2410" ${ue}/><path d="M66 238l28 28M80 252L262 36" stroke="#fff" stroke-width="4"/><path d="M36 60Q32 22 70 22T108 60H36ZM22 62H122" fill="${be}" stroke="${be}" stroke-width="9" stroke-linecap="round"/>`,banane:`<path d="M64 52Q50 40 66 32L88 34 92 58Q100 154 178 192 224 212 258 200L272 214Q264 246 206 252 124 254 82 184 52 124 64 52Z" fill="#ffd21a" ${oe}/><path d="M80 70Q84 170 172 214 218 232 254 220" fill="none" stroke="#c99a10" stroke-width="5" stroke-linecap="round"/><path d="M62 34l26 2 2 20-26-2ZM256 200l16 14-8 14-14-10Z" fill="#5a3a16"/><text x="214" y="120" text-anchor="middle" font-family="Titel" font-weight="800" font-size="92" fill="#d3164f">?</text>`,ubahn:`<path d="M0 0h300v300H0Z" fill="#53659a"/><path d="M54 270V96Q54 42 110 42H190Q246 42 246 96V270Z" fill="#c9d1de" ${oe}/><path d="M78 100Q78 70 108 70H192Q222 70 222 100V158H78Z" fill="#bfe6ff" ${oe}/><path d="M150 70v88" ${oe}/><path d="M54 186H246V210H54Z" fill="#d8232f"/><circle cx="92" cy="236" r="14" fill="#ffe14a" ${ue}/><circle cx="208" cy="236" r="14" fill="#ffe14a" ${ue}/><g transform="translate(222 222)"><circle r="56" fill="#fff" stroke="#d8232f" stroke-width="13"/><text y="24" text-anchor="middle" font-family="Titel" font-weight="800" font-size="70" fill="${be}">?</text><path d="M-38-38L38 38" stroke="#d8232f" stroke-width="13"/></g>`,durian:`<path d="M150 60Q146 34 164 16" fill="none" stroke="#7a4a1c" stroke-width="15" stroke-linecap="round"/><path d="${Array.from({length:44},(i,e)=>{let t=e/44*Math.PI*2,n=e%2?88:114;return`${e?"L":"M"}${(150+Math.cos(t)*n*.95).toFixed(0)} ${(164+Math.sin(t)*n).toFixed(0)}`}).join("")}Z" fill="#8fae3a" ${oe}/>${[[110,110],[150,100],[92,150],[196,118],[100,200],[210,160],[204,208],[146,70]].map(([i,e])=>`<path d="M${i-10} ${e+8}l10-20 10 20Z" fill="#6f8c26" ${ue}/>`).join("")}<path d="M122 146Q150 120 178 146T176 230Q150 254 124 230T122 146Z" fill="#fff2b8" ${oe}/><ellipse cx="150" cy="168" rx="20" ry="24" fill="#ffd21a" ${ue}/><ellipse cx="150" cy="212" rx="18" ry="19" fill="#ffd21a" ${ue}/><path d="M34 60q-14-14 0-28t0-26M268 66q-14-14 0-28t0-26" fill="none" stroke="#6f8c26" stroke-width="9" stroke-linecap="round"/>`,apfel:`<path d="M0 176q38-16 75 0t75 0 75 0 75 0V300H0Z" fill="#4aa3df"/><path d="M150 96Q146 60 168 40" fill="none" stroke="#7a4a1c" stroke-width="11" stroke-linecap="round"/><path d="M158 66Q186 28 226 46 216 84 172 82Z" fill="#4cc36a" ${oe}/><path d="M150 100Q116 78 84 100 54 126 70 180 88 236 122 238 138 238 150 230 162 238 178 238 212 236 230 180 246 126 216 100 184 78 150 100Z" fill="#ff4254" ${oe}/><path d="M92 124q8-14 24-14" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none" opacity=".8"/><path d="M0 196q38-16 75 0t75 0 75 0 75 0V300H0Z" fill="#4aa3df" opacity=".72"/><path d="M0 196q38-16 75 0t75 0 75 0 75 0M0 244q38-16 75 0t75 0 75 0 75 0" fill="none" stroke="#fff" stroke-width="7" opacity=".8"/>`,kiwi:`<ellipse cx="116" cy="136" rx="92" ry="84" fill="#8a5a2c" ${oe}/><path d="M50 104l8 6M70 80l6 8M96 66l3 9M54 160l9-3M84 196l5-8M46 132l9 1" stroke="#5a3a16" stroke-width="5" stroke-linecap="round"/><circle cx="184" cy="184" r="88" fill="#8a5a2c" ${oe}/><circle cx="184" cy="184" r="76" fill="#8fd14a"/><circle cx="184" cy="184" r="52" fill="#b9e87a"/><ellipse cx="184" cy="184" rx="22" ry="20" fill="#f6fbd8"/>${Array.from({length:16},(i,e)=>{let t=e/16*Math.PI*2;return`<ellipse cx="${(184+Math.cos(t)*40).toFixed(0)}" cy="${(184+Math.sin(t)*40).toFixed(0)}" rx="8" ry="4" fill="${be}" transform="rotate(${(t*57.3).toFixed(0)} ${(184+Math.cos(t)*40).toFixed(0)} ${(184+Math.sin(t)*40).toFixed(0)})"/>`}).join("")}`,roboter:`<path d="M150 62V34" ${oe}/><circle cx="150" cy="28" r="13" fill="#ff4254" ${ue}/><rect x="56" y="62" width="188" height="150" rx="34" fill="#c9d1de" ${oe}/><path d="M36 116v44M264 116v44" stroke="${be}" stroke-width="17" stroke-linecap="round"/><rect x="80" y="92" width="140" height="70" rx="28" fill="${be}"/><circle cx="118" cy="127" r="17" fill="#5ff0ff"/><circle cx="182" cy="127" r="17" fill="#5ff0ff"/><path d="M112 186h76" stroke="${be}" stroke-width="9" stroke-linecap="round" stroke-dasharray="12 12"/><path d="M92 300Q94 236 150 234T210 300Z" fill="#8d97ab" ${oe}/><circle cx="150" cy="268" r="12" fill="#ffc53d" ${ue}/>`,pixel:`${["#27355f","#4a93ff","#ffc53d","#4a93ff","#27355f","#4a93ff","#ffc53d","#ff7a1c","#ffc53d","#4a93ff","#ffc53d","#ff7a1c","#ff4254","#ff7a1c","#ffc53d","#45d16c","#ffc53d","#ff7a1c","#ffc53d","#45d16c","#2f9e52","#45d16c","#2f9e52","#45d16c","#2f9e52"].map((i,e)=>`<path d="M${30+e%5*48} ${30+Math.floor(e/5)*48}h49v49h-49Z" fill="${i}"/>`).join("")}<path d="M30 30h240v240H30Z" fill="none" ${oe}/>`,klappe:`<path d="M40 122H262V256H40Z" fill="#27355f" ${oe}/><path d="M40 118L34 80 250 30 260 68Z" fill="#fff" ${oe}/><path d="M62 74l26 32M112 62l26 32M162 50l26 33M212 39l26 33" stroke="${be}" stroke-width="17"/><path d="M40 122H262V152H40Z" fill="#fff" ${oe}/><path d="M70 122l-18 30M120 122l-18 30M170 122l-18 30M220 122l-18 30" stroke="${be}" stroke-width="15"/><path d="M128 176l54 30-54 30Z" fill="#ffc53d" ${ue}/>`,palette:`<path d="M150 40Q272 40 274 142Q272 194 212 186Q176 182 182 216Q190 262 138 260Q28 250 28 148Q32 42 150 40Z" fill="#e8cfa0" ${oe}/><circle cx="92" cy="112" r="22" fill="#d8232f" ${ue}/><circle cx="150" cy="84" r="22" fill="#ffc53d" ${ue}/><circle cx="212" cy="112" r="22" fill="#4cc36a" ${ue}/><circle cx="76" cy="172" r="22" fill="#2f7fe0" ${ue}/><circle cx="118" cy="216" r="20" fill="#8b3fd6" ${ue}/>`,daumen:`<path d="M116 132L142 38Q176 34 174 76L166 118H238Q264 122 256 148Q262 170 246 178Q250 202 232 208Q232 238 204 238H124Z" fill="#ffd9bd" ${oe}/><path d="M40 126H116V244H40Z" fill="#2f7fe0" ${oe}/><path d="M246 178h-36M232 208h-26" ${ue}/>`,lupe:`<path d="M186 186L266 266" stroke="${be}" stroke-width="40" stroke-linecap="round"/><path d="M190 190L264 264" stroke="#ff7a1c" stroke-width="26" stroke-linecap="round"/><circle cx="126" cy="126" r="88" fill="#dff3ff" ${oe} stroke-width="14"/><text x="124" y="172" text-anchor="middle" font-family="Titel" font-weight="800" font-size="136" fill="#d3164f">?</text>`},Sl={bobbycar:"#d8121f",einkauf:"#cd1719",eule:"#58cc02",briefkasten:"#ffcc00"},Ix=[...Object.keys(wl),...Object.keys(Sl)],El=i=>wl[i]?`<svg class="bild" viewBox="0 0 300 300" aria-hidden="true">${wl[i]}</svg>`:Sl[i]?zi(i,Sl[i]):"";var Vh={2744:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#88C9F9" d="M19 27.586V8.415l4.828-4.829s.707-.707 0-1.415c-.707-.707-1.414 0-1.414 0L19 5.586V1s0-1-1-1-1 1-1 1v4.586l-3.414-3.415s-.707-.707-1.414 0c-.707.708 0 1.415 0 1.415L17 8.415v19.171l-4.828 4.828s-.707.707 0 1.414 1.414 0 1.414 0L17 30.414V35s0 1 1 1 1-1 1-1v-4.586l3.414 3.414s.707.707 1.414 0 0-1.414 0-1.414L19 27.586z"/><path fill="#88C9F9" d="M34.622 20.866c-.259-.966-1.225-.707-1.225-.707l-6.595 1.767-16.603-9.586-1.767-6.595s-.259-.966-1.225-.707C6.24 5.297 6.5 6.263 6.5 6.263l1.25 4.664-3.972-2.294s-.866-.5-1.366.366c-.5.866.366 1.366.366 1.366l3.971 2.293-4.664 1.249s-.967.259-.707 1.225c.259.967 1.225.708 1.225.708l6.596-1.767 16.603 9.586 1.767 6.596s.259.966 1.225.707c.966-.26.707-1.225.707-1.225l-1.25-4.664 3.972 2.293s.867.5 1.367-.365c.5-.867-.367-1.367-.367-1.367l-3.971-2.293 4.663-1.249c0-.001.966-.26.707-1.226z"/><path fill="#88C9F9" d="m33.915 13.907-4.664-1.25 3.972-2.293s.867-.501.367-1.367c-.501-.867-1.367-.366-1.367-.366l-3.971 2.292 1.249-4.663s.259-.966-.707-1.225c-.966-.259-1.225.707-1.225.707l-1.767 6.595-16.604 9.589-6.594-1.768s-.966-.259-1.225.707c-.26.967.707 1.225.707 1.225l4.663 1.249-3.971 2.293s-.865.501-.365 1.367c.5.865 1.365.365 1.365.365l3.972-2.293-1.25 4.663s-.259.967.707 1.225c.967.26 1.226-.706 1.226-.706l1.768-6.597 16.604-9.585 6.595 1.768s.966.259 1.225-.707c.255-.967-.71-1.225-.71-1.225z"/></svg>',"1f400":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#EA596E" d="M30 36H6a1 1 0 1 1 0-2h24c2.542 0 4-1.367 4-3.75 0-1.537-1.643-3.25-4-3.25h-7a1 1 0 1 1 0-2h7c3.589 0 6 2.715 6 5.25 0 3.493-2.355 5.75-6 5.75z"/><path fill="#66757F" d="M12 24.5c0-3.037 3.604-5.938 1-7.5-3.407-2.044-6.879 4.293-9 5-3 1-4 3.407-4 5 0 1.838 1.986 1.725 5 2 1.906.175 5.594.125 9 1 2.942.756-2-2.462-2-5.5z"/><path fill="#66757F" d="M33 23.5C33 15 29.247 11 24 11c-10 0-14 7-14 14 0 5.247 6.753 6 12 6s11-2.253 11-7.5z"/><path fill="#66757F" d="M9.781 17.844c0-2.594-2.375-3.219-1.188-5.031.706-1.078 2.588-.635 3.051-.582-.037 1.332 1.605 1.875 2.054 1.049.378.372.71.83.962 1.361.914 1.923-.461 4.49-1.958 5.201-1.494.711-2.921.132-2.921-1.998z"/><path fill="#E6AAAA" d="M13.633 16.14c.084 1.279-.481 2.67-1.396 2.915-.914.246-1.277-.728-1.608-1.961-.331-1.233-.95-2.686-.036-2.932.915-.246 2.931.317 3.04 1.978z"/><circle cx="8" cy="23" r="1" fill="#292F33"/><path fill="#66757F" d="M10.594 18.312c-1.26-1.717-2.834-1.977-4.49-1.979-.729 0-.687.479-.104.542 1.076.115 1.963.406 2.077.667.076.175-.702-.042-1.431-.042-1.167 0-1.042.298-.167.521 1.875.479 1.833 1.219 2.896 1.188 1.063-.033 1.219-.897 1.219-.897zm15.848-6.987c-1.65-.616-3.942-2.241-6.192-1.991-.751.083-.462.519 0 .625.609.141 1.438.704 1.731.933.281.219-2.314-.558-4.065.109-.872.332-.514.562.031.5.816-.094 1.609.172 2.641.797 1.031.624 6.932-.571 5.854-.973z"/></svg>',"1f468-200d-1f373":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#E1E8ED" d="M36 36v-2a6 6 0 0 0-6-6H14a6 6 0 0 0-6 6v2h28z"/><path fill="#269" d="m22 36 5-8H17z"/><path fill="#FFDC5D" d="M17.64 28.038c0 1.962 8.72 1.962 8.72 0v-3.749h-8.72v3.749z"/><path fill="#F9CA55" d="M17.632 25.973c1.216 1.374 2.724 1.746 4.364 1.746 1.639 0 3.146-.373 4.363-1.746v-3.491h-8.728v3.491z"/><path fill="#FFDC5D" d="M15.444 15.936c0 1.448-.734 2.622-1.639 2.622s-1.639-1.174-1.639-2.622.734-2.623 1.639-2.623c.905-.001 1.639 1.174 1.639 2.623m16.389 0c0 1.448-.733 2.622-1.639 2.622-.905 0-1.639-1.174-1.639-2.622s.733-2.623 1.639-2.623c.906-.001 1.639 1.174 1.639 2.623"/><path fill="#FFDC5D" d="M13.477 16.959c0-5.589 3.816-10.121 8.523-10.121s8.522 4.532 8.522 10.121S26.707 27.08 22 27.08c-4.706 0-8.523-4.531-8.523-10.121"/><path fill="#C1694F" d="M22 23.802c-2.754 0-3.6-.705-3.741-.848a.655.655 0 0 1 .902-.95c.052.037.721.487 2.839.487 2.2 0 2.836-.485 2.842-.49a.638.638 0 0 1 .913.015.669.669 0 0 1-.014.938c-.141.143-.987.848-3.741.848"/><path fill="#FFAC33" d="M22 3.48c5.648 0 9.178 4.168 9.178 7.641s-.706 4.863-1.412 3.473l-1.412-2.778s-4.235 0-5.647-1.39c0 0 2.118 4.168-2.118 0 0 0 .706 2.779-3.53-.694 0 0-2.118 1.389-2.824 4.862-.196.964-1.412 0-1.412-3.473C12.822 7.648 15.646 3.48 22 3.48"/><path fill="#662113" d="M18 17c-.55 0-1-.45-1-1v-1c0-.55.45-1 1-1s1 .45 1 1v1c0 .55-.45 1-1 1m8 0c-.55 0-1-.45-1-1v-1c0-.55.45-1 1-1s1 .45 1 1v1c0 .55-.45 1-1 1"/><path fill="#C1694F" d="M22.75 19.75h-1.5c-.413 0-.75-.337-.75-.75s.337-.75.75-.75h1.5c.413 0 .75.337.75.75s-.337.75-.75.75"/><path fill="#CCD6DD" d="M31.178 12S28.556 13 22 13s-9.178-1-9.178-1V6h18.355v6z"/><path fill="#99AAB5" d="M16 11.25a.5.5 0 0 1-1 0v-3a.5.5 0 0 1 1 0v3zm13 0a.5.5 0 0 1-1 0v-3a.5.5 0 0 1 1 0v3zm-10 .4a.5.5 0 0 1-1 0v-3a.5.5 0 0 1 1 0v3zm3.5.1a.5.5 0 0 1-1 0v-3a.5.5 0 0 1 1 0v3zm3.5-.1a.5.5 0 0 1-1 0v-3a.5.5 0 0 1 1 0v3z"/><path fill="#E1E8ED" d="M28.25 0c-1.157 0-2.237.32-3.167.869a6.207 6.207 0 0 0-6.25-.051A6.212 6.212 0 0 0 15.75 0C12.298 0 9.5 2.798 9.5 6.25S20.794 9.5 21.916 9.5c1.157 0 12.584.202 12.584-3.25S31.701 0 28.25 0z"/><path fill="#99AAB5" d="M10 24.75C10 28.202 7.985 30 5.5 30S1 28.202 1 24.75s2.015-7.25 4.5-7.25 4.5 3.798 4.5 7.25z"/><path fill="#99AAB5" d="M4.5 28h2v8h-2z"/><path fill="#C1694F" d="M10 24.75C10 28.202 7.985 30 5.5 30S1 28.202 1 24.75s2.015-7.25 4.5-7.25 4.5 3.798 4.5 7.25z"/><path fill="#C1694F" d="M4.5 28h2v8h-2z"/><path fill="#CCD6DD" d="M14.894 4.489a.499.499 0 0 0 .594-.383c.031-.145.334-1.441 1.319-2.212.76-.595 1.749-.987 2.007-1.084a6.234 6.234 0 0 0-1.268-.535c-.423.21-.914.486-1.355.832-1.236.967-1.617 2.492-1.681 2.788a.502.502 0 0 0 .384.594zm12.157-2.586c.986.772 1.289 2.066 1.319 2.211a.5.5 0 0 0 .978-.21c-.064-.296-.443-1.82-1.681-2.789a7.874 7.874 0 0 0-1.309-.809 6.22 6.22 0 0 0-1.237.542c.337.132 1.227.504 1.93 1.055z"/></svg>',"1f372":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#292F33" d="M13.037 34.816C.794 33.013 1 20.719 1 17h34c0 1.914.087 15.77-13.125 17.918-2.042.332-6.458.249-8.838-.102z"/><path fill="#66757F" d="M33.388 13.247c2.467-5.574-8.331-5.254-11.035-4.382A37.649 37.649 0 0 0 18 8.611c-9.389 0-17 3.228-17 8.444 0 1.009.291 1.979.818 2.891-4.327 5.712 4.246 6.786 9.184 5.71 2.136.537 4.5.844 6.998.844 9.389 0 17-4.229 17-9.444 0-1.43-.589-2.704-1.612-3.809z"/><ellipse cx="18" cy="18" fill="#FFCC4D" rx="15" ry="7"/><path fill="#77B255" d="M4 16c-.542-2.169 2-6 7-5 1-1 2.838-2 6-2 2 0 5.612 1.775 4 5-1 2-5 5-10 3-1 1-6 3-7-1z"/><path fill="#5C913B" d="M12 17c-.249.036-.471.073-.678.111C16.17 18.857 20.022 15.956 21 14c1.078-2.156-.181-3.66-1.731-4.423.394 1.822-1.128 6.546-7.269 7.423z"/><path fill="#D99E82" d="M5 16c.525-1.313 5-3 10 3 1 1 4.586 1.586 6 3 1 1 0 2-4 2S3 21 5 16z"/><path fill="#B27962" d="M6.041 20.018C8.589 22.561 14.231 24 17 24c4 0 5-1 4-2-.326-.326-.77-.607-1.268-.86-3.204 1.733-11.68-.144-13.691-1.122z"/><path fill="#FFE8B6" d="M27 19.001c-.209 0-.423-.034-.633-.104l-3-1a2 2 0 0 1 1.265-3.795l3 1A2 2 0 0 1 27 19.001zM26 22h-2a1 1 0 1 1 0-2h2a1 1 0 1 1 0 2z"/></svg>',"1f5fc":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#BE1931" d="M16.103 26h3v10h-3z"/><path fill="#DD2E44" d="m20.719 19.459-6.233.002c-.029.104-2.745 9.524-12.025 16.539h5.825c2.453-1.656 5.72-2.678 9.316-2.678 3.596 0 6.864 1.022 9.317 2.678h5.827c-9.245-6.998-11.998-16.437-12.027-16.541zm-3.116 10.863c-2.151 0-4.202.329-6.093.906a38.99 38.99 0 0 0 3.119-4.717h5.947a38.912 38.912 0 0 0 3.119 4.717 20.835 20.835 0 0 0-6.092-.906z"/><path fill="#DD2E44" d="M14.539 16.038a39.057 39.057 0 0 1-.785 3.5h7.755a38.714 38.714 0 0 1-.785-3.5h-6.185z"/><path fill="#CDD6DD" d="m23.42 19.586-.875-.642a.268.268 0 0 0-.158-.051H12.84a.268.268 0 0 0-.158.051l-.875.642a.25.25 0 0 0-.102.215s.204 3.441.265 3.552c.073.133.508.48.588.48h10.111c.08 0 .514-.346.588-.48.062-.112.265-3.552.265-3.552a.245.245 0 0 0-.102-.215zm-3.221-6.881h-5.136a77.449 77.449 0 0 1-.524 3.333h6.184a77.449 77.449 0 0 1-.524-3.333z"/><path fill="#DD2E44" d="M19.774 9.205h-4.286a124.974 124.974 0 0 1-.425 3.5h5.136a128.847 128.847 0 0 1-.425-3.5z"/><path fill="#CDD6DD" d="M19.657 8.089c-.025.004-4.021.002-4.051-.003-.034.334-.073.704-.118 1.119h4.286l-.117-1.116z"/><path fill="#AAB8C2" d="M19.657 8.089c-.059-.571-.135-1.281-.135-1.281h-3.781s-.076.709-.135 1.278c.03.005 4.026.007 4.051.003z"/><path fill="#E1E8ED" d="M15.175 5.901v1.318c0 .276.233.5.521.5h3.888a.511.511 0 0 0 .521-.5V5.901h-4.93z"/><path fill="#DD2E44" d="M19.583 4.083h-1.099L18.279.325a.179.179 0 0 0-.182-.175h-.848a.178.178 0 0 0-.182.175l-.205 3.758h-1.166a.511.511 0 0 0-.521.5v1.318h4.929V4.583a.51.51 0 0 0-.521-.5z"/></svg>',"26a1":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#FFAC33" d="M32.938 15.651A1.002 1.002 0 0 0 32 15H19.925L26.89 1.458A.999.999 0 0 0 26 0a1 1 0 0 0-.653.243L18 6.588 3.347 19.243A1 1 0 0 0 4 21h12.075L9.11 34.542A.999.999 0 0 0 10 36a1 1 0 0 0 .653-.243L18 29.412l14.653-12.655a1 1 0 0 0 .285-1.106z"/></svg>',"1f697":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#DD2E44" d="M13 32h20s3 0 3-4c0-2 0-6-1-7s-8-7-11-7h-6c-3 0-10 7-10 7l-4 1s-3 1-3 3v3s-1 .338-1 1.957C0 32 2 32 2 32h11z"/><path fill="#BBDDF5" d="M20 16h-2c-2 0-8 6-8 6s4.997-.263 10-.519V16zm10 3c-1-1-5-3-7-3h-1v5.379c4.011-.204 7.582-.379 8-.379 1 0 1-1 0-2z"/><circle cx="10" cy="31" r="4" fill="#292F33"/><circle cx="10" cy="31" r="2" fill="#CCD6DD"/><circle cx="27" cy="31" r="4" fill="#292F33"/><circle cx="27" cy="31" r="2" fill="#CCD6DD"/></svg>',"23f0":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#FFCC4D" d="M20 6.042c0 1.112-.903 2.014-2 2.014s-2-.902-2-2.014V2.014C16 .901 16.903 0 18 0s2 .901 2 2.014v4.028z"/><path fill="#FFAC33" d="M9.18 36c-.224 0-.452-.052-.666-.159a1.521 1.521 0 0 1-.667-2.027l8.94-18.127c.252-.512.768-.835 1.333-.835s1.081.323 1.333.835l8.941 18.127a1.52 1.52 0 0 1-.666 2.027 1.482 1.482 0 0 1-1.999-.676L18.121 19.74l-7.607 15.425A1.49 1.49 0 0 1 9.18 36z"/><path fill="#58595B" d="M18.121 20.392a.985.985 0 0 1-.702-.295L3.512 5.998c-.388-.394-.388-1.031 0-1.424s1.017-.393 1.404 0L18.121 17.96 31.324 4.573a.985.985 0 0 1 1.405 0 1.017 1.017 0 0 1 0 1.424l-13.905 14.1a.992.992 0 0 1-.703.295z"/><path fill="#DD2E44" d="M34.015 19.385c0 8.898-7.115 16.111-15.894 16.111-8.777 0-15.893-7.213-15.893-16.111 0-8.9 7.116-16.113 15.893-16.113 8.778-.001 15.894 7.213 15.894 16.113z"/><path fill="#E6E7E8" d="M30.041 19.385c0 6.674-5.335 12.084-11.92 12.084-6.583 0-11.919-5.41-11.919-12.084C6.202 12.71 11.538 7.3 18.121 7.3c6.585-.001 11.92 5.41 11.92 12.085z"/><path fill="#FFCC4D" d="M30.04 1.257a5.899 5.899 0 0 0-4.214 1.77l8.429 8.544A6.064 6.064 0 0 0 36 7.299c0-3.336-2.669-6.042-5.96-6.042zm-24.08 0a5.9 5.9 0 0 1 4.214 1.77l-8.429 8.544A6.064 6.064 0 0 1 0 7.299c0-3.336 2.668-6.042 5.96-6.042z"/><path fill="#414042" d="M23 20h-5a1 1 0 0 1-1-1v-9a1 1 0 0 1 2 0v8h4a1 1 0 1 1 0 2z"/></svg>',"1f468-200d-1f52c":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#CCD6DD" d="M36 36v-4a6 6 0 0 0-6-6H14a6 6 0 0 0-6 6v4h28z"/><path fill="#FFDC5D" d="m18 27 4 4 4-4v-5h-8z"/><path fill="#F9CA55" d="M18 24c1.216 1.374 2.355 1.719 3.996 1.719 1.639 0 2.787-.346 4.004-1.719v-4h-8v4z"/><path fill="#FFDC5D" d="M15.444 13.936c0 1.448-.734 2.622-1.639 2.622s-1.639-1.174-1.639-2.622.734-2.623 1.639-2.623c.905-.001 1.639 1.174 1.639 2.623m16.389 0c0 1.448-.733 2.622-1.639 2.622-.905 0-1.639-1.174-1.639-2.622s.733-2.623 1.639-2.623c.906-.001 1.639 1.174 1.639 2.623"/><path fill="#FFDC5D" d="M13.477 14.96c0-5.589 3.816-10.121 8.523-10.121s8.522 4.532 8.522 10.121S26.707 25.081 22 25.081c-4.706-.001-8.523-4.532-8.523-10.121"/><path fill="#C1694F" d="M22 21.802c-2.754 0-3.6-.705-3.741-.848a.655.655 0 0 1 .902-.95c.052.037.721.487 2.839.487 2.2 0 2.836-.485 2.842-.49a.638.638 0 0 1 .913.015.669.669 0 0 1-.014.938c-.141.143-.987.848-3.741.848"/><path fill="#FFAC33" d="M22 1.48c5.648 0 9.178 4.168 9.178 7.641s-.706 4.863-1.412 3.473l-1.412-2.778s-4.235 0-5.647-1.39c0 0 2.118 4.168-2.118 0 0 0 .706 2.779-3.53-.694 0 0-2.118 1.389-2.824 4.862-.196.964-1.412 0-1.412-3.473C12.822 5.648 15.646 1.48 22 1.48"/><path fill="#662113" d="M18 15c-.55 0-1-.45-1-1v-1c0-.55.45-1 1-1s1 .45 1 1v1c0 .55-.45 1-1 1m8 0c-.55 0-1-.45-1-1v-1c0-.55.45-1 1-1s1 .45 1 1v1c0 .55-.45 1-1 1"/><path fill="#C1694F" d="M22.75 17.75h-1.5c-.413 0-.75-.337-.75-.75s.337-.75.75-.75h1.5c.413 0 .75.337.75.75s-.337.75-.75.75"/><path fill="#66757F" d="M19.059 36 18 26.781s1.41 1.645 4 1.645 4.219-1.645 4.219-1.645L24.996 36h-5.937z"/><path fill="#F5F8FA" d="M18.081 25.25C18.647 25.816 21 36 21 36h-3.156l-1.704-2.562 1.704-2.835-2.017-.634.254-3.957s1.729-1.033 2-.762m7.838 0C25.353 25.816 23 36 23 36h3.156l1.704-2.562-1.704-2.835 2.017-.634-.254-3.957s-1.729-1.033-2-.762"/><path fill="#FFF" d="M14.753 10.75h14.5V16h-14.5z" opacity=".4"/><path fill="#F5F8FA" d="M29 10H15c-1 0-1 1-1 1v4c0 1.461 2.333 2 4 2s2.599-1 4-1 2.333 1 4 1 4-.539 4-2v-4c0-1-1-1-1-1zm0 4c0 1.325-.852 2-3 2-1.539 0-2.804-1-4-1s-2.461 1-4 1c-2.148 0-3-.675-3-2v-3h14v3z"/><circle cx="7" cy="11" r="1" fill="#9266CC"/><circle cx="9" cy="16" r="1" fill="#9266CC"/><circle cx="5.5" cy="14.5" r="1.5" fill="#9266CC"/><path fill="#A8BCCC" d="M10 18H5s-2 0-2 2 2 2 2 2v5l-4 5c-.883 1.104-1 1.821-1 2 0 2 2 2 2 2h11s2 0 2-2c0-.134.153-.559-1-2l-4-5v-5s2 0 2-2-2-2-2-2z"/><path fill="#E1E8ED" d="M9 27.351V21h1c.449-.012 1-.194 1-1 0-.803-.547-.987-1.008-1H5c-.45.012-1 .194-1 1s.55.988 1.012 1l.975.024L6 27.351l-1.894 2.368 3.394 3.5 3.394-3.5L9 27.351z"/><path fill="#9266CC" d="M.999 34.034c.001.772.551.954 1.013.966H13c.449-.012 1-.194 1-1v-.041l.006-.082c0-.003-.055-.337-.787-1.252l-2.325-2.906H4.106l-2.325 2.906c-.719.899-.782 1.404-.782 1.409z"/></svg>',"1f92b":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#FFCB4C" d="M35 17c0 9.389-7.611 17-17 17S1 26.389 1 17 8.611 0 18 0s17 7.611 17 17"/><ellipse cx="17.812" cy="23.125" fill="#65471B" rx="4.062" ry="1.93"/><path fill="#F19020" d="m25.35 25.981-.033-.02a1.795 1.795 0 0 0-2.462.589l-.151.245a3.97 3.97 0 0 0-2.068-1.141l-1.399-.286 1.272-6.224a1.795 1.795 0 0 0-1.395-2.112l-.038-.008a1.795 1.795 0 0 0-2.112 1.395l-1.673 8.183-.015.074-.313 1.531-.001.01-1.128 5.533c-.22 1.078.27 2.25 1.895 2.25H19c2.804 0 3.635-1.01 4.198-3.093l2.741-4.463a1.798 1.798 0 0 0-.589-2.463z"/><path fill="#65471B" d="M22.409 30.743a.337.337 0 0 1-.333-.403 1.028 1.028 0 0 0-.187-.839c-.59-.808-2.289-1.175-2.894-1.248a.339.339 0 0 1-.296-.377.333.333 0 0 1 .377-.296c.101.011 2.474.31 3.36 1.521.298.407.401.868.306 1.368a.34.34 0 0 1-.333.274zm-3.259 4.73c-.253 0-.53-.031-.833-.102-.61-.144-1.04-.499-1.18-.975a1.152 1.152 0 0 1 .289-1.135c.388-.402 1.003-.534 1.695-.358a.34.34 0 0 1-.168.658c-.445-.114-.825-.05-1.038.171a.482.482 0 0 0-.127.473c.069.236.319.421.685.506 1.18.277 1.833-.186 2.174-.625.508-.653.568-1.538.387-1.885-.422-.812-2.049-.992-2.64-.993a.34.34 0 0 1 0-.678c.103 0 2.542.015 3.242 1.359.305.585.218 1.751-.454 2.614-.308.394-.943.97-2.032.97zm-4.928-22.251c0 1.391-.846 2.519-1.889 2.519-1.043 0-1.889-1.127-1.889-2.519 0-1.391.845-2.519 1.889-2.519 1.043.001 1.889 1.128 1.889 2.519zm15.664-2.951a1.061 1.061 0 0 0 .849-1.7c-3.466-4.622-8.092-4.675-8.287-4.675a1.062 1.062 0 0 0-.004 2.125c.166.002 3.792.091 6.592 3.825.208.278.527.425.85.425zm-8.108 2.951c0 1.391.846 2.519 1.889 2.519 1.043 0 1.889-1.127 1.889-2.519 0-1.391-.845-2.519-1.889-2.519-1.044.001-1.889 1.128-1.889 2.519zM6.114 10.271a1.062 1.062 0 0 1-.849-1.7c3.466-4.622 8.092-4.675 8.287-4.675a1.062 1.062 0 0 1 .004 2.125c-.166.002-3.792.091-6.592 3.825a1.06 1.06 0 0 1-.85.425z"/></svg>',"1f411":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#FFAC33" d="M11.983 3.562c4.543-.262 7.824 1.597 8.089 6.826.215 4.19-5.184 6.79-8.046 6.879-2.462.077-1.353-1.852.61-2.334 1.576-.387 4.124-2.413 3.602-4.44-.597-2.32-4.315-2.684-6.351.292-.798 1.167-3.554.873-4.096-.434-.958-2.309 1.211-6.502 6.192-6.789z"/><path fill="#E1E8ED" d="M35.75 21.384c0-7.783-4.495-11.407-14.519-11.407-1.087 0-2.083.051-3.018.137-1.36-2.423-4.845-2.828-8.213-2.828-4.304 0-10 6.145-10 10.839 0 4.608 3.606 4.866 7.811 4.874.233 3.245 1.226 5.647 3.249 7.26C11.337 31.409 12.594 36 15 36c1.353 0 2.099-1.695 2.51-3.417a31.06 31.06 0 0 0 3.722.209c1.733 0 3.288-.116 4.695-.335C26.017 34.114 26.458 36 28 36c2.317 0 4.273-4.956 4.834-6.521 1.969-1.87 2.916-4.545 2.916-8.095z"/><circle cx="4.5" cy="15.786" r="1.5" fill="#292F33"/><path fill="#FFCC4D" d="M17.562 4.339c4.312 1.455 5.74 4.148 4.034 9.099-1.367 3.967-7.345 4.361-10.034 3.375C9.25 15.964 11 14.589 13 14.875c1.606.23 4.727-.698 5-2.773C18.312 9.727 15 8 12 10c-1.177.785-5.774.43-5.5-.958.638-3.226 6.335-6.298 11.062-4.703z"/></svg>',"1f501":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#3B88C3" d="M36 32a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4h28a4 4 0 0 1 4 4v28z"/><path fill="#FFF" d="M30.2 10 23 4v4h-8C9.477 8 5 12.477 5 18c0 1.414.297 2.758.827 3.978l3.3-2.75A6 6 0 0 1 15 12h8v4l7.2-6zm-.026 4.023-3.301 2.75A6 6 0 0 1 21 24h-8v-4l-7.2 6 7.2 6v-4h8c5.522 0 10-4.478 10-10a9.965 9.965 0 0 0-.826-3.977z"/></svg>',"1f9ab":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#C1694F" d="M2.262 12.452c-.238 1.726 0 3.214 1.131 3.036.532-.084 1.071-1.488.893-2.381-.179-.893-2.024-.655-2.024-.655z"/><path fill="#FFE9B7" d="M2.56 12.929c-.238 1.726.06 2.5.595 2.44.536-.06.833-1.31.655-2.202-.179-.893-1.25-.238-1.25-.238z"/><path fill="#C1694F" d="M1.37 9.544c.932-.673 2.495-1.916 4.322-2.406s4.144-.579 4.901-.757c.757-.178 2.584-.446 2.851.312s3.743 2.094 5.525 1.827 7.359-1.037 10.871 1.025c4.099 2.406 5.614 7.262 4.767 10.738-.847 3.475-2.896 6.059-5.525 6.371-2.629.312-5.748.178-8.332-2.495s-4.188-5.436-6.683-5.703-3.03-2.139-3.787-3.03c-.757-.891-3.208-.356-5.213-.802-1.532-.34-2.762-1.827-3.342-2.941s-1.157-1.56-.355-2.139z"/><path fill="#93493B" d="M12.144 14.035c-2.477 0-4.789-1.862-4.789-1.862s-4.033.944-5.629-.49c.579 1.114 1.809 2.6 3.342 2.941 2.005.446 4.455-.089 5.213.802.254.298.487.708.773 1.129.634-.829 1.35-2.082 1.09-2.52zm-.014-5.758s.725.275 1.239-.276c.35-.376.38-.729.319-.999-.126-.109-.211-.214-.244-.309l-.005-.007c-.028.352-.216 1.15-1.309 1.591zm5.131 7.874c-.449.766-1.39 2.016-1.904 2.686 1.321.647 2.452 2.002 3.776 3.531 1.4-.7 4.878-2.38 6.847-2.804-3.102-3.086-6.694-1.564-8.719-3.413zm10.571 4.495c-.438.189-.602 3.636-.664 6.123.656.003 1.299-.044 1.915-.117 2.629-.312 4.678-2.896 5.525-6.371.446-1.829.23-4.039-.665-6.075.481 4.745-4.255 6.69-6.111 6.44z"/><path fill="#292F33" d="M.493 10.45C.33 9.455 1.592 9.128 1.86 9.663c.267.535.876 2.525.356 2.51-.637-.019-1.505-.401-1.723-1.723z"/><path fill="#662113" d="M24.805 19.167c-1.565-.351-5.168-.535-6.015 1.47-.144.341-.178.745-.144 1.168.648.746 1.332 1.553 2.105 2.352 2.4 2.483 4.36 2.582 6.861 2.361.526-.943 1.412-2.252 1.203-3.386-.312-1.692-1.426-3.385-4.01-3.965z"/><path fill="#C1694F" d="M24.939 19.346c-2.673-.312-4.901.356-5.881 1.782s.401 3.921 3.03 4.812c0 0-3.475.178-3.921.757-.446.579-.446 1.649.178 1.693.624.045 7.218-.579 8.955-.802 1.738-.223 2.139-2.807 1.827-4.5s-1.615-3.442-4.188-3.742z"/><path fill="#662113" d="M14.409 14.023c-1.337-.312-2.688-.163-2.911 1.218-.088.542-.254 1.215-.327 1.634.575.876 1.142 1.392 2.896 1.58.602.065 1.152.277 1.677.596.437-.634.804-1.349.996-2.066.43-1.599-.994-2.65-2.331-2.962z"/><path fill="#C1694F" d="M11.172 14.979c-.215 1.336-.212 2.264-.847 2.941-.668.713-1.871 1.158-2.851 1.203-.98.045-1.782.936-1.782 1.916s.757 1.47 1.248 1.559c.766.139 1.559.178.847-.535-.713-.713-.09-1.435.713-1.47 1.025-.045 2.985-.045 4.054-.49 1.069-.446 3.23-1.77 4.188-3.119 2.406-3.386-.847-3.119-2.183-3.431-1.338-.311-3.165.045-3.387 1.426z"/><path fill="#662113" d="M10.905 7.152c.456-.684 2.629-.624 1.738.178s-2.54 1.025-1.738-.178z"/><circle cx="7" cy="9.001" r="1" fill="#292F33"/><path fill="#662113" d="M31.31 22.197c1.233-.231 3.965 2.228 3.52 5.391-.446 3.163-3.653 5.881-7.129 7.04s-12.609 1.604-16.173.312c-3.564-1.292-2.851-4.455 0-5.703s6.861-1.693 11.406-1.604c3.566.07 7.04-1.693 6.861-2.762-.178-1.07.089-2.407 1.515-2.674z"/><path fill="#C1694F" d="M31.845 24.202c1.025 1.871.422 4.916-3.832 6.371-3.386 1.158-6.793.825-9.401.891-1.96.05-3.698.223-4.634.401 0 0 1.66-.677 4.366-.847 2.274-.142 6.798-.136 8.465-.668 6.283-2.004 5.036-6.148 5.036-6.148z"/></svg>'};var Gh=new URL("fotos/",import.meta.url).href,Wh=i=>`<img src="${Gh}${i}" alt="">`,Tl=(i,e,t)=>i.foto?i.foto+".jpg":i.pixel?t?i.pixel+".jpg":`${i.pixel}-${Math.min(e,2)}.png`:null,$h=i=>`<div class="emojis">${i.map(e=>Vh[e]).join("")}</div>`,qh=i=>i.flatMap(e=>e.foto?[e.foto+".jpg"]:e.pixel?[`${e.pixel}-0.png`,`${e.pixel}-1.png`,`${e.pixel}-2.png`,`${e.pixel}.jpg`]:[]).map(e=>{let t=new Image;return t.src=Gh+e,t});var jn={offen:30,wahr:25,wahl:25,schaetz:40,farbe:45,sort:45,hinweise:60,buzz:12,einsatz:40},ei=["wahr","wahl","schaetz","farbe","sort"],Zh=i=>Math.round(i/10)*10,as=i=>Math.round(i/2),Xh=i=>{if(i==="finale")return Dh;if(i==="probe")return{...Nh,punkte:0};let[e,t,n]=i.split(".").map(Number);return xi[e].kategorien[t].fragen[n]},Al=i=>i==="finale"?"Finale":i==="probe"?"Probelauf":xi[i.split(".")[0]].kategorien[i.split(".")[1]].name;function Rl(i,e,t,n){let s={},r=Object.fromEntries(t.map(c=>[c.id,0])),o=c=>c.leute.filter(h=>e[h]!==void 0),a=c=>c.reduce((h,d)=>h+d,0)/c.length;for(let[c,h]of Object.entries(e)){if((i.typ==="wahr"||i.typ==="wahl")&&(s[c]={zeige:i.opt[h],gut:h===i.ok,q:h===i.ok?1:0}),i.typ==="farbe"){let d=Oh(h,i.wert);s[c]={zeige:`${String(d).replace(".",",")} %`,farbe:h,q:d,gut:d>=80}}if(i.typ==="schaetz"&&(s[c]={zeige:Number(h).toLocaleString("de-DE",{maximumFractionDigits:3}),q:Math.abs(h-i.ziel)}),i.typ==="sort"){let d=i.items.map((u,g)=>[u.d,g]).sort((u,g)=>u[0]<g[0]?-1:1).map(u=>u[1]),f=h.filter((u,g)=>u===d[g]).length;s[c]={zeige:`${f} von ${d.length} richtig`,q:f===d.length?1:f*2>=d.length?.5:0,gut:f===d.length}}}if(i.typ==="wahr"||i.typ==="wahl"||i.typ==="sort")for(let c of t){let h=o(c);h.length&&(r[c.id]=Zh(n*a(h.map(d=>s[d].q))))}if(i.typ==="farbe"||i.typ==="schaetz"){let c=i.typ==="schaetz"?1:-1,h=t.filter(u=>o(u).length).map(u=>({id:u.id,q:a(o(u).map(g=>s[g].q))})).sort((u,g)=>c*(u.q-g.q)),d=(u,g)=>Math.abs(u-g)<1e-9,f=0;h.forEach((u,g)=>{g&&!d(u.q,h[g-1].q)&&(f=g),u.platz=f}),h.forEach(u=>{r[u.id]=u.platz===0?n:u.platz===1&&h.length>=3?as(n):0}),i.typ==="farbe"&&h.length>=3&&h.forEach(u=>{d(u.q,h[h.length-1].q)&&u.platz>=2&&(r[u.id]=-as(n))}),i.typ==="schaetz"&&t.forEach(u=>u.leute.forEach(g=>{s[g]&&(s[g].gut=r[u.id]===n&&n>0)})),r.schnitt=Object.fromEntries(h.map(u=>[u.id,u.q]))}let l=r.schnitt||{};return delete r.schnitt,{plus:r,spieler:s,schnitt:l}}var Qh=(i,e)=>Zh(i*[1,.6,.3][Math.min(e,2)]);var Ut=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Yh=[["Team Rot","#ff3d55"],["Team Blau","#2f8bff"],["Team Gr\xFCn","#2fd06c"]],qu=["Januar","Februar","M\xE4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],Jh=i=>`${Number(i.slice(8))}. ${qu[Number(i.slice(5,7))-1]}`,Zu=i=>(i>0?"+":i<0?"\u2212":"")+Math.abs(i);function Xu(i){let e=i.root;e.className="quiz",e.innerHTML='<div class="buehne"><div class="grund"></div><div class="oben"></div><div class="mitte"></div><div class="karte"></div><div class="unten"></div><div class="konfetti"></div></div>';let t=N=>e.querySelector(N),n=t(".buehne"),s=()=>{let N=Math.min(e.clientWidth/1920,e.clientHeight/1080);n.style.transform=`translate(-50%,-50%) scale(${N})`};addEventListener("resize",s),s();let r=()=>i.spieler().filter(N=>!N.host),o={phase:"wahl",modus:"einzeln",teams:[],brett:0,weg:[],dran:0,frage:null,antworten:{},bis:0,tipp:!1,hinweis:0,buzz:null,gesperrt:[],ergebnis:null,einsatz:{},zurueck:null},a={...o,...i.gemerkt()||{}};a.rest&&(a.bis=Date.now()+a.rest);let l=qh(xi.flatMap(N=>N.kategorien.flatMap(W=>W.fragen))),c=0,h=0,d={},f={},u=0,g=N=>a.teams.find(W=>W.id===N),b=N=>a.teams.find(W=>W.leute.includes(N)),m=()=>a.frage?Xh(a.frage):null,x=()=>{let N=m();return N?N.typ==="hinweise"?Qh(N.punkte,a.hinweis):a.tipp?as(N.punkte):N.punkte:0},_=()=>a.bis?Math.max(0,a.bis-Date.now()):0,A=N=>{a.bis=N?Date.now()+N*1e3:0},S=()=>{a.zurueck=JSON.stringify({...a,zurueck:null})},P=(N,W)=>{let te=g(N);te&&W&&(te.punkte+=W)},w=()=>{i.merk({...a,zurueck:null,rest:_()}),Ie(),i.neu()};function p(){let N=r(),W=new Map(a.teams.flatMap(te=>te.leute.map(I=>[I,te.punkte])));if(a.modus==="einzeln")a.teams=N.map(te=>({id:"t"+te.id,name:te.name,farbe:Jn(te.obst),leute:[te.id],punkte:a.phase==="wahl"?0:W.get(te.id)||0}));else{let te=Number(a.modus),I=N.map($e=>$e.id).sort(()=>Math.random()-.5);a.teams=Array.from({length:te},($e,Fe)=>({id:"g"+Fe,name:Yh[Fe][0],farbe:Yh[Fe][1],leute:I.filter((Pe,re)=>re%te===Fe),punkte:0}))}}function v(){let N=r();if(a.phase==="wahl"&&a.modus==="einzeln")p();else{for(let te of N)b(te.id)||(a.modus==="einzeln"?a.teams.push({id:"t"+te.id,name:te.name,farbe:Jn(te.obst),leute:[te.id],punkte:0}):a.teams.slice().sort((I,$e)=>I.leute.length-$e.leute.length)[0].leute.push(te.id));let W=new Set(N.map(te=>te.id));if(a.teams.forEach(te=>{te.leute=te.leute.filter(I=>W.has(I))}),a.modus==="einzeln"){let te=a.teams[a.dran]?.id;a.teams=a.teams.filter(I=>I.leute.length),a.dran=Math.max(0,a.teams.findIndex(I=>I.id===te))}}for(let W of a.teams)if(a.modus==="einzeln"){let te=N.find(I=>I.id===W.leute[0]);te&&(W.name=te.name,W.farbe=Jn(te.obst))}Ie(),i.neu(),Q()}function T(N){S(),Object.assign(a,{frage:N,antworten:{},tipp:!1,hinweis:0,buzz:null,gesperrt:[],ergebnis:null});let W=m();a.phase=W.typ==="hinweise"?"buzzer":"frage",A(jn[W.typ]),i.ton.wusch(),i.ton.dazu(),w()}let E=()=>{a.teams.length&&(a.dran=(a.dran+1)%a.teams.length)};function C(){let N=m();if(!(!N||a.ergebnis)){if(clearTimeout(u),u=0,a.bis=0,a.frage==="finale"){let W=Rl(N,a.antworten,a.teams,0);W.plus={};for(let te of a.teams){let I=te.leute.filter(Fe=>a.antworten[Fe]!==void 0),$e=I.length?I.filter(Fe=>W.spieler[Fe].gut).length/I.length:0;W.plus[te.id]=Math.round(L(te)*(2*$e-1)/10)*10}a.ergebnis=W}else a.ergebnis=Rl(N,a.antworten,a.teams,N.punkte);for(let[W,te]of Object.entries(a.ergebnis.plus))P(W,te);a.phase="loesung",N.typ==="farbe"?(i.ton.trommel(1.1),setTimeout(()=>i.ton.gut(),1150)):i.ton.gut(),w()}}let L=N=>{let W=N.leute.map(te=>a.einsatz[te]).filter(te=>te!==void 0);return W.length?Math.round(W.reduce((te,I)=>te+I,0)/W.length/10)*10:0},k=N=>Math.max(500,N?.punkte||0),O=Date.now(),B=9e3,Z=setTimeout(()=>Q(),B+100);function z(){let N=a.phase==="einsatz"?a.einsatz:a.phase==="frage"&&!a.ergebnis&&ei.includes(m()?.typ)?a.antworten:null;if(!N)return!1;let W=r().filter(te=>te.online||Date.now()-O<B);return W.length>0&&W.every(te=>N[te.id]!==void 0)}function Q(){!u&&z()&&(u=setTimeout(()=>{u=0,z()&&(a.phase==="einsatz"?$():C())},900))}function $(){clearTimeout(u),u=0,Object.assign(a,{frage:"finale",antworten:{},ergebnis:null,phase:"frage"}),A(30),i.ton.wusch(),w()}function se(N,W){S();let te=x(),I=m(),$e=a.phase==="frage";if(W){let Fe=$e||I.typ==="hinweise"?te:as(te);P(N,Fe),a.ergebnis={plus:{...a.ergebnis?.plus||{},[N]:(a.ergebnis?.plus?.[N]||0)+Fe},spieler:{},wer:N},a.phase="loesung",a.bis=0,i.ton.gut()}else{let Fe=-as(te);P(N,Fe),a.ergebnis={plus:{...a.ergebnis?.plus||{},[N]:(a.ergebnis?.plus?.[N]||0)+Fe},spieler:{}},a.gesperrt.push(N),a.buzz=null,i.ton.falsch(),a.teams.filter(Pe=>Pe.leute.length).every(Pe=>a.gesperrt.includes(Pe.id))?(a.phase="loesung",a.bis=0):(a.phase="buzzer",A(I.typ==="hinweise"?40:jn.buzz))}w()}function pe(){let N=a.phase,W=m();if(N==="wahl"){a.teams.length&&(a.phase="brett",a.dran=Math.floor(Math.random()*a.teams.length),i.ton.sieg(),w());return}if(N==="frage"){ei.includes(W.typ)&&C();return}if(N==="buzzer"){W.typ==="hinweise"&&a.hinweis<2?(a.hinweis++,A(jn.hinweise),i.ton.wusch()):(a.phase="loesung",a.bis=0,a.ergebnis=a.ergebnis||{plus:{},spieler:{}}),w();return}if(N==="loesung"){if(a.frage==="finale"){a.phase="ende",a.frage=null,i.ton.trommel(1.6),setTimeout(()=>{i.ton.sieg(),me()},1700),w();return}a.frage!=="probe"&&(a.weg.push(a.frage),E()),a.frage=null,a.ergebnis=null,a.phase="brett",a.phase==="brett"&&a.weg.filter(te=>te.startsWith(a.brett+".")).length>=24&&(a.phase="pause"),w();return}if(N==="pause"){a.brett===0?(a.brett=1,a.phase="brett",i.ton.sieg()):Re(),w();return}N==="einsatz"&&$()}function Re(){S(),a.einsatz={},a.phase="einsatz",a.frage=null,a.ergebnis=null,A(jn.einsatz),i.ton.trommel(1)}function Be(N){switch(N.a){case"modus":a.phase==="wahl"&&(a.modus=N.v,p(),w());break;case"feld":a.phase==="brett"&&!a.weg.includes(N.id)&&T(N.id);break;case"probe":(a.phase==="wahl"||a.phase==="brett")&&(a.phase==="wahl"&&(a.teams.length||p(),a.phase="brett"),T("probe"));break;case"weiter":pe();break;case"aufloesen":a.phase==="frage"&&ei.includes(m().typ)?C():["frage","buzzer","gebuzzt"].includes(a.phase)&&(S(),a.phase="loesung",a.bis=0,a.buzz=null,a.ergebnis=a.ergebnis||{plus:{},spieler:{}},w());break;case"richtig":case"falsch":{let W=N.a==="richtig";a.phase==="frage"&&m().typ==="offen"?se(a.teams[a.dran].id,W):a.phase==="gebuzzt"&&se(b(a.buzz)?.id,W);break}case"tipp":m()?.typ==="offen"&&!a.tipp&&a.phase!=="loesung"&&(a.tipp=!0,a.bis&&A(20),i.ton.wusch(),w());break;case"punkte":S(),P(N.team,N.d),w();break;case"dran":a.dran=Math.max(0,a.teams.findIndex(W=>W.id===N.team)),w();break;case"brett":(a.phase==="brett"||a.phase==="pause")&&(S(),a.brett=N.v,a.phase="brett",w());break;case"finale":(a.phase==="brett"||a.phase==="pause")&&(Re(),w());break;case"zeit":a.bis&&(a.bis+=15e3,w());break;case"undo":a.zurueck&&(clearTimeout(u),u=0,a={...JSON.parse(a.zurueck),zurueck:null},a.bis=0,w());break;case"neu":a={...o,weg:[],antworten:{},gesperrt:[],einsatz:{}},p(),w();break;case"ende":i.zurueck();break;default:}}let J=(N,W)=>N.typ==="farbe"?/^#[0-9a-f]{6}$/i.test(W):N.typ==="schaetz"?Number.isFinite(W):N.typ==="sort"?Array.isArray(W)&&W.length===N.items.length:Number.isInteger(W)&&W>=0&&W<N.opt.length;function ve(N,W){let te=i.spieler().find($e=>$e.id===N);if(!te||!W)return;if(te.host){Be(W);return}let I=b(N);if(I){if(W.a==="feld"&&a.phase==="brett"&&a.teams[a.dran]===I&&!a.weg.includes(W.id)&&/^\d\.\d\.\d$/.test(W.id)&&W.id.startsWith(a.brett+".")&&T(W.id),W.a==="buzz"&&a.phase==="buzzer"&&!a.gesperrt.includes(I.id)&&(a.buzz=N,a.phase="gebuzzt",A(jn.buzz),i.ton.buzz(),w()),W.a==="antwort"&&a.phase==="frage"&&W.id===a.frage&&ei.includes(m().typ)&&J(m(),W.v)){let $e=a.antworten[N]===void 0;a.antworten[N]=W.v,$e&&i.ton.tick(!0),w(),Q()}W.a==="einsatz"&&a.phase==="einsatz"&&Number.isFinite(W.v)&&(a.einsatz[N]=Math.max(0,Math.min(k(I),Math.round(W.v/10)*10)),i.ton.tick(!0),w(),Q())}}function ze(N){let W=i.spieler().find(re=>re.id===N),te=b(N),I=m(),$e=!!W?.host,Fe=a.phase==="loesung",Pe={phase:a.phase,host:$e,rest:_(),dran:a.teams[a.dran]?{id:a.teams[a.dran].id,name:a.teams[a.dran].name}:null,modus:a.modus,brett:a.brett,runde:xi[a.brett].name,teams:a.teams.map(re=>({id:re.id,name:re.name,farbe:re.farbe,punkte:re.punkte})),ich:te?{team:te.id,name:te.name,farbe:te.farbe,punkte:te.punkte,dran:a.teams[a.dran]===te,gesperrt:a.gesperrt.includes(te.id),plus:a.ergebnis?.plus?.[te.id]||0,grenze:k(te)}:null};if(a.phase==="brett"&&($e||Pe.ich?.dran)&&(Pe.tafel=xi[a.brett].kategorien.map((re,it)=>({name:re.name,felder:re.fragen.map((qe,Ue)=>({id:`${a.brett}.${it}.${Ue}`,p:qe.punkte,weg:a.weg.includes(`${a.brett}.${it}.${Ue}`)}))}))),I&&(Pe.frage={id:a.frage,typ:I.typ,kat:Al(a.frage),wert:a.frage==="finale"?0:x(),text:I.frage,motiv:I.motiv,bild:a.phase==="loesung"&&I.bildAuf||I.bild,foto:Tl(I,a.hinweis,a.phase==="loesung"),emoji:I.emoji,einheit:I.einheit,opt:I.typ==="offen"&&!a.tipp&&!$e?null:I.opt,items:I.items?.map(re=>re.t),tipp:a.tipp,hinweise:I.hinweise?.slice(0,$e?3:a.hinweis+1),hinweis:a.hinweis},Pe.meine=a.antworten[N],Pe.alleTippen=ei.includes(I.typ),$e&&(Pe.loesung=I.typ==="sort"?I.items.slice().sort((re,it)=>re.d<it.d?-1:1).map(re=>`${Jh(re.d)}: ${re.t}`).join(" \u2192 "):I.antwort,Pe.hintergrund=I.text,Pe.fertig=Object.keys(a.antworten).length,Pe.gesamt=r().filter(re=>re.online).length),Fe&&(Pe.loesung=I.typ==="sort"?null:I.antwort,Pe.mein=a.ergebnis?.spieler?.[N],I.typ==="farbe"&&(Pe.echt=I.wert))),a.phase==="gebuzzt"){let re=i.spieler().find(it=>it.id===a.buzz);Pe.buzz={ich:a.buzz===N,name:re?.name||"?"}}return a.phase==="einsatz"&&(Pe.einsatz=a.einsatz[N],$e&&(Pe.fertig=Object.keys(a.einsatz).length,Pe.gesamt=r().filter(re=>re.online).length)),a.phase==="ende"&&te&&(Pe.platz=1+a.teams.filter(re=>re.punkte>te.punkte).length),Pe}let Oe=(N,W,te=W)=>{d[N]!==te&&(d[N]=te,t(N).innerHTML=W)},V='<svg viewBox="0 0 60 90"><path d="M36 2L6 50H26L18 88L54 34H33Z"/></svg>',K=`<div class="logo"><span class="titel a">Obsthof</span><i>${V}</i><span class="titel b">Duell</span></div>`;function Ie(){let N=i.spieler().find(it=>it.host),W=m(),te=a.teams[a.dran],I=a.phase==="loesung",$e=I&&W?.typ==="farbe";n.dataset.phase=a.phase,n.classList.toggle("frageoffen",!!W||a.phase==="einsatz"||a.phase==="wahl"||a.phase==="ende"),n.classList.toggle("farbeauf",$e);let Fe=a.buzz?b(a.buzz):null,Pe=a.phase==="gebuzzt"?"da":a.phase==="buzzer"?"frei":"",re=a.phase==="wahl"||a.phase==="ende"||a.phase==="einsatz"||a.phase==="pause"||a.phase==="loesung"?"":a.phase==="gebuzzt"?`<div class="pille" style="--f:${Fe?.farbe}">${Ut(i.spieler().find(it=>it.id===a.buzz)?.name||"")} hat gebuzzert</div>`:a.phase==="buzzer"?'<div class="pille" style="--f:#ffc53d">Buzzer frei!</div>':W&&ei.includes(W.typ)?'<div class="pille" style="--f:#ffc53d">Alle am Handy</div>':te?`<div class="pille" style="--f:${te.farbe}">${Ut(te.name)} ist dran</div>`:"";Oe(".oben",`<div class="host" ${N?`style="--f:${Jn(N.obst)}"`:""}>${N?`<div class="figur">${Kn(N.obst,a.phase==="ende"?"froh":"normal")}</div><b>${Ut(N.name)}</b><small>Spielleitung</small>`:"<small>Noch keine Spielleitung.<br>Am Handy \u201EIch moderiere\u201C antippen.</small>"}</div>
      ${$e?`<div class="echt"><span class="titel">Richtige Farbe</span>${zi(W.motiv,W.wert)}</div>`:K}
      <div class="rechts"><div class="lampe ${Pe}">${V}<b class="titel">Buzz</b></div>${re}</div>`),a.phase!=="wahl"&&a.phase!=="ende"?Oe(".mitte",`<div class="tafel ${a.phase==="brett"?"":"still"}">${xi[a.brett].kategorien.map((it,qe)=>`<div class="spalte" style="--i:${qe}"><div class="kopf">${it.icon?`<i>${!["eule","bohne"].includes(it.icon)&&El(it.icon)||zi(it.icon,"#aab3c4")}</i>`:""}<span>${Ut(it.name)}</span></div>${it.fragen.map((Ue,R)=>{let y=`${a.brett}.${qe}.${R}`;return`<button type="button" class="feld titel ${a.weg.includes(y)?"weg":""}" data-id="${y}">${a.weg.includes(y)?"":Ue.punkte}</button>`}).join("")}</div>`).join("")}</div>`,`b${a.brett}|${a.weg.join()}|${a.phase==="brett"}`):Oe(".mitte",""),xe(W,I,$e),j(W,I,$e)}function xe(N,W,te){let I="";if(a.phase==="wahl"){let $e=(Fe,Pe,re)=>`<button type="button" class="modus ${a.modus===Fe?"an":""}" data-modus="${Fe}"><b class="titel">${Pe}</b><span>${re}</span></button>`;I=`<div class="fenster breit"><h2 class="titel">Wie wollt ihr spielen?</h2><div class="modi">${$e("einzeln","Jeder f\xFCr sich","F\xFCnf Leute, f\xFCnf Konten")}${$e("2","Zwei Teams","Ausgelost, Schnitt z\xE4hlt")}${$e("3","Drei Teams","Ausgelost, Schnitt z\xE4hlt")}</div>
      <p>Zwei Runden mit je 24 Feldern, danach das Finale. Ihr tippt, sch\xE4tzt, f\xE4rbt und buzzert am Handy.</p><div class="knoepfe"><button type="button" class="knopf" data-a="weiter">Los geht\u2019s</button><button type="button" class="knopf leise" data-a="probe">Erst eine Probefarbe</button></div></div>`}else if(a.phase==="pause")I=`<div class="fenster pause ${a.teams.length>5?"viele":""}"><h2 class="titel">${a.brett===0?"Runde 1 ist durch":"Alle Felder weg"}</h2>${H()}<div class="knoepfe"><button type="button" class="knopf" data-a="weiter">${a.brett===0?"Weiter mit Runde 2":"Zum Finale"}</button></div></div>`;else if(a.phase==="einsatz")I='<div class="fenster"><div class="zeile"><span class="marke">Finale</span><span class="marke gold">Alles oder nichts</span></div><h2 class="titel">Thema: Wissenschaft</h2><p class="gross">Setzt am Handy, bevor ihr die Frage seht. Richtig: Einsatz dazu. Falsch: Einsatz weg.</p><div class="balken"><i></i></div></div>';else if(a.phase==="ende")I=`<div class="fenster ende ${a.teams.length>6?"viele":""}"><h2 class="titel">${le()}</h2>${H()}<div class="knoepfe"><button type="button" class="knopf" data-a="neu">Neue Partie</button><button type="button" class="knopf leise" data-a="ende">Zur Spielauswahl</button></div></div>`;else if(N&&!te){let $e=N.frage.length,Fe=$e>170?38:$e>110?44:$e>70?50:58,Pe=W?N.ok:-1,re=N.opt&&(N.typ!=="offen"||a.tipp)?`<div class="optionen ${N.opt.length===2?"zwei":""}">${N.opt.map((Ue,R)=>`<div class="${W?R===Pe?"ok":"nein":""}"><b class="titel">${N.opt.length===2?"":"ABCD"[R]}</b>${Ut(Ue)}</div>`).join("")}</div>`:"",it=N.typ==="sort"?`<ol class="sort ${W?"auf":""}">${(W?N.items.slice().sort((Ue,R)=>Ue.d<R.d?-1:1):N.items).map(Ue=>`<li>${W?`<b>${Jh(Ue.d)}</b>`:""}${Ut(Ue.t)}</li>`).join("")}</ol>`:"",qe=N.pixel?W?"":`<p class="stufe">Stufe ${a.hinweis+1} von 3. Wer es erkennt, buzzert!</p>`:N.hinweise?`<ol class="hinweise">${N.hinweise.slice(0,W?3:a.hinweis+1).map((Ue,R)=>`<li class="${R===a.hinweis&&!W?"neu":""}">${Ut(Ue)}</li>`).join("")}</ol>`:"";I=`<div class="fenster ${N.typ} ${N.bild?"mitbild":""} ${N.foto||N.pixel?"mitfoto":""} ${N.pixel?"pixel":""} ${N.opt?.length>2&&(a.tipp||N.typ==="wahl")?"mittipp":""}"><div class="zeile"><span class="marke">${Ut(Al(a.frage))}</span><span class="marke gold">${a.frage==="finale"?"Euer Einsatz":a.frage==="probe"?"Ohne Punkte":`${W?N.punkte:x()} Punkte`}</span></div>
        <div class="inhalt">${N.typ==="farbe"?`<div class="grau">${zi(N.motiv,"#aab3c4")}</div>`:N.foto||N.pixel?`<div class="grau foto" data-b="${W&&N.pixel?"neu":""}">${Wh(Tl(N,a.hinweis,W))}</div>`:N.bild?`<div class="grau foto" data-b="${W&&N.bildAuf?"neu":""}">${El(W&&N.bildAuf||N.bild)}</div>`:""}<div><p class="frage" style="font-size:${Fe}px">${Ut(N.frage)}</p>${N.emoji?$h(N.emoji):""}${qe}${re}${it}</div></div>
        ${W?`<div class="antwort">${N.typ==="sort"?"":`<span class="titel">${Ut(N.antwort)}</span>`}<p>${Ut(N.text)}</p></div>`:'<div class="balken"><i></i></div>'}</div>`}else te&&(I=`<div class="farbtext"><b class="titel">${Ut(N.antwort)}</b><p>${Ut(N.text)}</p></div>`);Oe(".karte",I),d.balken=t(".balken i")}let Te=()=>a.teams.slice().sort((N,W)=>W.punkte-N.punkte),le=()=>{let N=Te();return N.filter(te=>te.punkte===N[0]?.punkte).length>1?"Unentschieden!":`${Ut(N[0]?.name||"")} gewinnt!`},H=()=>`<ol class="rang">${Te().map((N,W,te)=>`<li style="--f:${N.farbe}"><b class="titel">${te.findIndex(I=>I.punkte===N.punkte)+1}</b><span class="leute">${N.leute.map(I=>Kn(i.spieler().find($e=>$e.id===I)?.obst,W===0?"froh":"normal")).join("")}</span><span>${Ut(N.name)}</span><b class="titel">${N.punkte}</b></li>`).join("")}</ol>`;function j(N,W,te){if(a.phase==="ende"){Oe(".unten","");return}let I=ei.includes(N?.typ),$e=Math.max(1,r().length),Fe=a.teams.filter(Pe=>Pe.leute.length).map(Pe=>{let re=a.ergebnis?.plus?.[Pe.id],it=a.phase==="brett"||a.phase==="frage"&&N?.typ==="offen"?a.teams[a.dran]===Pe:!1,qe=a.ergebnis&&(re||W&&I);return`<div class="team" style="--f:${Pe.farbe};--n:${Pe.leute.length}">${qe?`<div class="plus"><b class="titel ${re>0?"gut":re<0?"schlecht":""}">${Zu(re||0)}</b>${te&&Pe.leute.length>1&&a.ergebnis.schnitt?.[Pe.id]!==void 0?`<span>Schnitt ${a.ergebnis.schnitt[Pe.id].toFixed(1).replace(".",",")} %</span>`:""}</div>`:""}<div class="karten">${Pe.leute.map(Ue=>{let R=i.spieler().find(ce=>ce.id===Ue);if(!R)return"";let y=a.ergebnis?.spieler?.[Ue],G=a.phase==="einsatz"?a.einsatz[Ue]!==void 0:a.antworten[Ue]!==void 0,he=a.buzz===Ue&&!W?"buzz":W?re>0?"froh":re<0?"traurig":"normal":(I||a.phase==="einsatz")&&!G||it?"denkt":"normal";return`<div class="spieler ${it?"aktiv":""} ${a.buzz===Ue&&!W?"buzzt":""} ${R.online?"":"weg"} ${a.gesperrt.includes(Pe.id)&&!W?"gesperrt":""}" style="--p:${Jn(R.obst)}">${te?`<div class="versuch">${y?zi(N.motiv,y.farbe):"<i>keine Farbe</i>"}<b>${y?y.zeige+" Treffer":""}</b></div>`:W&&y?`<div class="tipp ${y.gut?"gut":""}">${Ut(y.zeige)}</div>`:""}
          <span class="punkte titel" data-t="${Pe.id}">${f[Pe.id]??Pe.punkte}</span>${(I||a.phase==="einsatz")&&!W?`<span class="haken ${G?"an":""}">${G?"\u2713":""}</span>`:""}<div class="figur">${Kn(R.obst,he)}</div><b class="name">${Ut(R.name)}</b>${R.online?"":"<small>Handy weg</small>"}</div>`}).join("")}</div></div>`}).join("");Oe(".unten",Fe||'<p class="leer">Noch niemand da. QR-Code scannen, Namen eingeben, fertig.</p>'),t(".unten").style.setProperty("--n",$e),Ae(W&&te?1300:150)}let ne=0;function Ae(N){clearInterval(ne);let W=performance.now()+N;ne=setInterval(()=>{if(performance.now()<W)return;let te=!1;for(let I of a.teams){let $e=f[I.id]??I.punkte,Fe=I.punkte-$e,Pe=Math.abs(Fe)<8?I.punkte:$e+Math.sign(Fe)*Math.max(8,Math.round(Math.abs(Fe)/6));f[I.id]=Pe,Pe!==I.punkte&&(te=!0),e.querySelectorAll(`.punkte[data-t="${I.id}"]`).forEach(re=>{re.textContent=Pe})}te||clearInterval(ne)},40)}function me(){t(".konfetti").innerHTML=Array.from({length:130},(N,W)=>`<i style="left:${Math.random()*100}%;background:${["#ff4254","#ffc53d","#45d16c","#4a93ff","#ff64b4","#a767ff"][W%6]};animation-delay:${Math.random()*1.6}s;animation-duration:${2.6+Math.random()*2.4}s"></i>`).join(""),setTimeout(()=>{let N=t(".konfetti");N&&(N.innerHTML="")},8e3)}c=setInterval(()=>{if(!a.bis){document.body.classList.remove("knapp");return}let N=_(),W=(a.phase==="einsatz"?jn.einsatz:a.phase==="gebuzzt"||a.phase==="buzzer"&&m()?.typ!=="hinweise"?jn.buzz:jn[m()?.typ]||30)*1e3,te=d.balken;te&&(te.style.transform=`scaleX(${Math.min(1,N/W)})`,te.classList.toggle("rot",N<6e3));let I=Math.ceil(N/1e3);I!==h&&(h=I,I<=5&&I>0&&i.ton.tick(!0)),N<=0&&(a.bis=0,a.phase==="frage"&&ei.includes(m().typ)?C():a.phase==="einsatz"?$():(i.ton.ton(220,.5,{typ:"square",laut:.12}),w()))},100);let Je=N=>{let W=N.target.closest("[data-id],[data-a],[data-modus]");W&&(i.ton.start(),W.dataset.id?Be({a:"feld",id:W.dataset.id}):W.dataset.modus?Be({a:"modus",v:W.dataset.modus}):Be({a:W.dataset.a}))},We=N=>{if(N.target.closest?.("input")||N.ctrlKey||N.metaKey||N.repeat)return;let W={" ":"weiter",ArrowRight:"weiter",r:"richtig",f:"falsch",t:"tipp",a:"aufloesen",z:"undo"}[N.key.length===1?N.key.toLowerCase():N.key];W&&(N.preventDefault(),i.ton.start(),Be({a:W}))};return e.addEventListener("click",Je),addEventListener("keydown",We),v(),{nachricht:ve,sicht:ze,leute:v,ende(){clearInterval(c),clearInterval(ne),clearTimeout(u),clearTimeout(Z),removeEventListener("resize",s),removeEventListener("keydown",We),e.removeEventListener("click",Je)},get stand(){return a}}}var Kh={id:"quiz",name:"Obsthof Duell",was:"Quizshow \xFCber 2026: raten, sch\xE4tzen, einf\xE4rben, buzzern",start:Xu};var Ot=(()=>{let i=le=>()=>{le=le+1831565813|0;let H=Math.imul(le^le>>>15,1|le);return H=H+Math.imul(H^H>>>7,61|H)^H,((H^H>>>14)>>>0)/4294967296},e=(le,H)=>{le=le.slice();for(let j=le.length-1;j>0;j--){let ne=Math.floor(H()*(j+1));[le[j],le[ne]]=[le[ne],le[j]]}return le},t=i(20261231),n=[{id:"lunten",name:"Luntensalat",seite:2},{id:"krakel",name:"Krakelfeld",seite:3},{id:"hoer",name:"H\xF6rfehler",seite:4},{id:"flug",name:"Flugbahn",seite:5},{id:"frosch",name:"Wetterfrosch",seite:6},{id:"knopf",name:"Der Knopf",seite:7},{id:"heuler",name:"Heulerchor",seite:8}],s=[{id:"einstieg",name:"Wunderkerze",was:"\xDCben",module:2,zeit:420,pool:["lunten","krakel","heuler"]},{id:"leicht",name:"Knallfrosch",was:"Leicht",module:3,zeit:360,pool:null},{id:"mittel",name:"Rakete",was:"Mittel",module:5,zeit:450,pool:null},{id:"schwer",name:"Gro\xDFfeuerwerk",was:"Schwer",module:7,zeit:480,pool:null}],r=["HUI","OHA","PUH","ZACK"],o=["Katze","Donut","Krone"],a={farben:["rot","gelb","blau","gr\xFCn","wei\xDF","lila"],muster:["glatt","gestreift","gepunktet"],enden:["Knoten","Schleife","Quaste"],regeln:[{frage:"Ist die letzte Ziffer der Seriennummer gerade?",merkmal:"gerade",ja:{attr:"muster",werte:["gestreift"],text:"alle gestreiften"},nein:{attr:"muster",werte:["gepunktet"],text:"alle gepunkteten"}},{frage:"Hat das Pult 3 oder mehr Batterien?",merkmal:"batterien3",ja:{attr:"farbe",werte:["rot","gelb"],text:"alle roten und alle gelben"},nein:{attr:"farbe",werte:["blau","gr\xFCn"],text:"alle blauen und alle gr\xFCnen"}},{frage:"Leuchtet das Schild OHA?",merkmal:"OHA",ja:{attr:"ende",werte:["Schleife"],text:"alle mit Schleife"},nein:{attr:"ende",werte:["Knoten"],text:"alle mit Knoten"}},{frage:null,merkmal:null,ja:{attr:"muster",werte:["glatt"],text:"alle glatten"}},{frage:null,merkmal:null,ja:{attr:"ende",werte:["Quaste"],text:"alle mit Quaste"}}]},l=le=>`<path d="${le}"/>`,c=le=>`<path d="${le}" fill="currentColor"/>`,h=(le,H,j)=>`<circle cx="${le}" cy="${H}" r="${j}" fill="currentColor" stroke="none"/>`,d=(le,H,j)=>`<circle cx="${le}" cy="${H}" r="${j}"/>`,f=le=>`<g transform="translate(100 0) scale(-1 1)">${le}</g>`,u=l("M50 45a5 5 0 0 1 7 6a11 11 0 0 1-20 3a18 18 0 0 1 14-26a24 24 0 0 1 26 24a30 30 0 0 1-60 2q-1-9-7-12"),g=l("M50 12L90 84L10 84Z"),b=l("M27 56a16 16 0 0 1 1-31a22 22 0 0 1 42-3a17 17 0 0 1 5 34Z"),m=l("M30 18c20-13 48-2 54 22s-10 48-36 48S8 72 12 49S18 27 30 18Z")+h(37,42,5)+h(60,40,5),x=l("M14 50q28-36 56 0q-28 36-56 0Z")+l("M70 50L88 32V68Z")+h(30,46,4.5)+l("M46 40v20")+l("M55 43v14"),_=l("M22 42h46v24q0 20-23 20t-23-20Z")+l("M68 48q18-1 16 13t-18 12")+l("M37 32q-7-9 0-19")+l("M54 32q-7-9 0-19"),A=l("M50 28C40 44 14 50 16 70c2 18 26 20 34 4c8 16 32 14 34-4c2-20-24-26-34-42Z"),S=l("M22 14H78L22 86H78Z"),P=l("M12 52q4-38 38-38t38 38Z")+l("M39 52v26q0 10 11 10t11-10V52"),w=d(50,60,27)+h(50,53,6)+l("M36 68h28")+c("M46 68h12v6q0 6-6 6t-6-6Z"),p=l("M50 6v12M50 82v12M6 50h12M82 50h12M19 19l8 8M73 73l8 8M81 19l-8 8M27 73l-8 8")+d(50,50,25),v=[[u+l("M38 86v9M62 86v9"),u+l("M34 84v11M50 86v9M66 84v11")],[g+l("M30 62q20-22 40 0q-20 20-40 0Z")+h(50,61,6),g+l("M30 58q20 18 40 0M36 65l-4 6M50 68v7M64 65l4 6")],[b+l("M38 68v18M60 68v18"),b+l("M30 68v18M49 68v18M68 68v18")],[l("M26 12v20q0 18 24 18t24-18V12M50 12v66")+d(50,86,8),l("M20 12v20q0 18 30 18t30-18V12M40 12v37M60 12v37M50 50v28")+d(50,86,8)],[m+l("M34 60q14 16 28 0"),m+l("M34 70q14-16 28 0")],[x,f(x)],[_,f(_)],[A+l("M50 28V6M41 14h18"),A+l("M50 28V20")+d(50,13,7)],[S+c("M22 14H78L50 50Z"),S+c("M50 50L22 86H78Z")],[P+h(32,41,5)+h(50,28,5)+h(67,41,5),P+l("M33 50V24M50 50V17M67 50V24")],[w+l("M50 32V12M36 36L28 18M64 36L72 18"),w+l("M50 32V10M40 34L35 13M60 34L65 13M31 39L18 24M69 39L82 24")],[p+l("M40 40h20v20h-20Z"),p+l("M50 37L63 60H37Z")]],T=e(Array.from({length:98},(le,H)=>H+1),t).slice(0,24),E={vokale:["A","E","U"],zeichen:e(v.flatMap((le,H)=>le.map((j,ne)=>({id:`k${H}${"ab"[ne]}`,paar:H,svg:j}))),t).map((le,H)=>({...le,wumms:T[H]}))},C=[["MEHR","MEER"],["SEID","SEIT"],["WAHR","WAR"],["LEHRE","LEERE"],["WIEDER","WIDER"],["VIEL","FIEL"],["ISST","IST"],["MAHLEN","MALEN"],["STADT","STATT"],["LIED","LID"]],L=["NOCHMAL","WARTE","WIE BITTE","MOMENT","NEIN","NICHTS","STOPP","DAS DA"],k=[...C.flat(),...L].sort((le,H)=>le.localeCompare(H,"de")),O={};C.forEach(([le,H])=>{O[le]=H,O[H]=le});let B=le=>{for(;;){let H=e(k,t);if(k.every((j,ne)=>H[ne]!==j&&H[ne]!==O[j]&&(!le||H[ne]!==le[ne])))return H}},Z=B(null),z=B(Z),Q={woerter:k,zwilling:O,tabelle:Object.fromEntries(k.map((le,H)=>[le,{an:Z[H],aus:z[H]}])),runden:3},$=["PALME","KOMET","HEULER","VULKAN","KREISEL","FONT\xC4NE","PFAU","KUGEL","REGEN"],se=(()=>{for(;;){let le=e([...$,...$,...$,...$],t),H=Array.from({length:6},(j,ne)=>le.slice(ne*6,ne*6+6));if(H.every((j,ne)=>j.every((Ae,me)=>Ae!==j[me+1]&&(ne===5||Ae!==H[ne+1][me]))))return H}})(),pe={effekte:$,karte:se,spalten:["A","B","C","D","E","F"],farben:["rot","gelb","blau","gr\xFCn"],formen:{rot:"Dreieck",gelb:"Kreis",blau:"Quadrat",gr\u00FCn:"Raute"},richtung:{gerade:{rot:"hoch",gelb:"links",blau:"runter",gr\u00FCn:"rechts"},ungerade:{rot:"rechts",gelb:"runter",blau:"hoch",gr\u00FCn:"links"}},schritt:{hoch:[0,-1],runter:[0,1],links:[-1,0],rechts:[1,0]}},Re={kompass:["N","NO","O","SO","S","SW","W","NW"],stufen:["A","B","C","D","E","F"],windzeilen:[{von:1,bis:3,name:"schwach (1 bis 3)"},{von:4,bis:6,name:"kr\xE4ftig (4 bis 6)"},{von:7,bis:9,name:"st\xFCrmisch (7 bis 9)"}],tempspalten:[{von:-9,bis:-1,name:"unter 0 Grad"},{von:0,bis:4,name:"0 bis 4 Grad"},{von:5,bis:12,name:"5 Grad und mehr"}],tabelle:[["D","A","F"],["B","E","C"],["F","C","A"]],drehungFrost:4,drehungSonst:2},Be=[{text:"Die letzte Ziffer ist eine 3.",gilt:le=>le%10===3},{text:"Beide Ziffern sind gleich, also 00, 11, 22, 33, 44 oder 55.",gilt:le=>le%11===0},{text:"Die letzte Ziffer ist eine 8.",gilt:le=>le%10===8},{text:"Beide Ziffern ergeben zusammen 7, zum Beispiel 25.",gilt:le=>Math.floor(le/10)+le%10===7},{text:"Die letzte Ziffer ist eine 0.",gilt:le=>le%10===0},{text:"Beide Ziffern ergeben zusammen 10, zum Beispiel 46.",gilt:le=>Math.floor(le/10)+le%10===10},{text:"Die letzte Ziffer ist eine 5.",gilt:le=>le%10===5},{text:"Die letzte Ziffer ist um genau eins gr\xF6\xDFer als die erste, zum Beispiel 34.",gilt:le=>le%10===Math.floor(le/10)+1}],J=["BLOSS NICHT","NA GUT","SP\xC4TER","JETZT ABER","WER, ICH?","KEKS"],ve=["rot","gelb","blau","wei\xDF"],ze=(()=>{for(;;){let le=e([1,2,3,4,5,6,7,8,1,2,3,4,5,6,7,8,1,2,3,4,5,6,7,8],t),H=J.map((j,ne)=>le.slice(ne*4,ne*4+4));if(H.every(j=>new Set(j).size===4))return H}})(),Oe={aufschriften:J,farben:ve,tabelle:ze,zeitpunkte:Be,schild:"HUI"},V=e([[1,2,3,4,5],[5,4,3,2,1],[1,5,1,5,1],[5,1,5,1,5],[2,2,2,2,5],[4,4,4,4,1],[1,3,5,3,1],[5,3,1,3,5],[1,3,3,5,5],[5,3,3,1,1],[2,5,3,1,4],[4,1,3,5,2]],t),K=["PIUUU","WIIIH","FUMP","KRSCH","D\xD6NG","HUIII"],Ie=(()=>{for(;;){let le=o.map(()=>e([...K,...K],t)),H=V.map((j,ne)=>le.map(Ae=>Ae[ne]));if(H.every(j=>new Set(j).size===3))return{melodien:V,laute:K,tabelle:H}}})(),xe={module:n,stufen:s,schilder:r,aufkleber:o,lunten:a,krakel:E,hoer:Q,flug:pe,frosch:Re,knopf:Oe,heuler:Ie},Te=7;for(let le of JSON.stringify(xe))Te=Math.imul(Te,31)+le.charCodeAt(0)>>>0;return xe.ausgabe=Te.toString(36).toUpperCase().slice(-4),xe.zufall=i,xe.mische=e,xe})();var jh=(i=>{let e=(l,c,h)=>c+Math.floor(l()*(h-c+1)),t=(l,c)=>c[Math.floor(l()*c.length)];function n(l){let c="BCDFGHKLMPRSTVWXZ".split(""),h=i.krakel.vokale,d=[t(l,c),t(l,c),t(l,c),t(l,c)];return l()<.5&&(d[e(l,0,3)]=t(l,h)),{serie:`${d[0]}${d[1]}${e(l,1,9)}-${d[2]}${d[3]}${e(l,0,9)}`,batterien:e(l,1,4),schilder:Object.fromEntries(i.schilder.map(f=>[f,l()<.5])),aufkleber:t(l,i.aufkleber)}}let r={gerade:l=>Number(l.serie.slice(-1))%2===0,batterien3:l=>l.batterien>=3,OHA:l=>l.schilder.OHA},o={lunten:{neu(l,c,h){let d=i.lunten,f=h?4:e(l,5,6),u=[];for(;u.length<f;){let g={farbe:t(l,d.farben),muster:t(l,d.muster),ende:t(l,d.enden)};u.some(b=>b.farbe===g.farbe&&b.muster===g.muster&&b.ende===g.ende)||u.push(g)}return{kabel:u}},loese(l,c){let h=l.kabel.map((d,f)=>({...d,i:f}));for(let d of i.lunten.regeln){let f=!d.merkmal||r[d.merkmal](c)?d.ja:d.nein,u=h.filter(g=>!f.werte.includes(g[f.attr]));if(u.length&&(h=u),h.length===1)break}return h[h.length-1].i}},krakel:{neu(l){let c=i.krakel.zeichen,h=[];if(l()<.6){let d=e(l,0,11);h.push(...c.filter(f=>f.paar===d))}for(;h.length<4;){let d=t(l,c);h.includes(d)||h.push(d)}return{tasten:i.mische(h,l).map(d=>d.id)}},loese(l,c){let h=f=>i.krakel.zeichen.find(u=>u.id===f).wumms,d=l.tasten.slice().sort((f,u)=>h(f)-h(u));return i.krakel.vokale.some(f=>c.serie.includes(f))?d.reverse():d}},hoer:{neu(l){let c=i.hoer;return{runden:i.mische(c.woerter,l).slice(0,c.runden).map(d=>{let f=l()<.5?"an":"aus",u=c.tabelle[d][f],g=new Set([u,c.tabelle[d][f==="an"?"aus":"an"]]);for(c.zwilling[u]&&g.add(c.zwilling[u]),c.zwilling[d]&&l()<.6&&g.add(c.zwilling[d]);g.size<6;)g.add(t(l,c.woerter));return{wort:d,lampe:f,tasten:i.mische([...g],l)}})}},loese:l=>l.runden.map(c=>i.hoer.tabelle[c.wort][c.lampe])},flug:{fliege(l,c,h){let[d,f]=l;for(let u of c){let[g,b]=i.flug.schritt[i.flug.richtung[h][u]];if(d+=g,f+=b,d<0||f<0||d>5||f>5)return null}return i.flug.karte[f][d]},neu(l,c){let h=c.batterien%2?"ungerade":"gerade",d=c.batterien%2?"gerade":"ungerade";for(;;){let f=[e(l,0,5),e(l,0,5)],u=Array.from({length:5},()=>t(l,i.flug.farben)),g=this.fliege(f,u,h);if(!(!g||new Set(u).size<3||this.fliege(f,u,d)===g||i.flug.karte[f[1]][f[0]]===g))return{start:i.flug.spalten[f[0]]+(f[1]+1),folge:u,tasten:i.mische(i.flug.effekte,l)}}},loese(l,c){return this.fliege([i.flug.spalten.indexOf(l.start[0]),Number(l.start[1])-1],l.folge,c.batterien%2?"ungerade":"gerade")}},frosch:{neu:l=>({pfeil:t(l,i.frosch.kompass),wind:e(l,1,9),grad:e(l,-9,12)}),loese(l,c){let h=i.frosch,d=(u,g)=>g>=u.von&&g<=u.bis,f=l.grad<0?h.drehungFrost:h.drehungSonst;return{neigung:(l.wind+c.batterien)%10,richtung:h.kompass[(h.kompass.indexOf(l.pfeil)+f)%8],wumms:h.tabelle[h.windzeilen.findIndex(u=>d(u,l.wind))][h.tempspalten.findIndex(u=>d(u,l.grad))]}}},knopf:{neu:l=>({farbe:t(l,i.knopf.farben),text:t(l,i.knopf.aufschriften)}),loese(l,c){let h=i.knopf,d=h.tabelle[h.aufschriften.indexOf(l.text)][h.farben.indexOf(l.farbe)];return c.schilder[h.schild]&&(d=d%8+1),Array.from({length:60},(f,u)=>u).filter(h.zeitpunkte[d-1].gilt)}},heuler:{neu:l=>({melodie:t(l,i.heuler.melodien),tasten:i.mische(i.heuler.laute,l)}),loese:(l,c)=>i.heuler.tabelle[i.heuler.melodien.indexOf(l.melodie)][i.aufkleber.indexOf(c.aufkleber)]}};function a(l,c){let h=i.stufen.find(u=>u.id===c),d=n(l),f=i.mische(h.pool||i.module.map(u=>u.id),l).slice(0,h.module);return{stufe:h,M:d,module:f.map(u=>{let g=o[u].neu(l,d,c==="einstieg");return{typ:u,a:g,loesung:o[u].loese(g,d)}})}}return{merkmale:n,spiele:o,runde:a}})(Ot);var Ud=0,mc=1,Od=2;var Qi=1,Bd=2,Fs=3,Ci=0,Vt=1,yn=2,Yi=0,Us=1,Os=2,gc=3,xc=4,Hd=5;var Ji=100,Vd=101,Gd=102,Wd=103,$d=104,qd=200,Zd=201,Xd=202,Qd=203,bc=204,vc=205,Yd=206,Jd=207,Kd=208,jd=209,ef=210,tf=211,nf=212,sf=213,rf=214,Oa=0,Ba=1,Ha=2,Ms=3,Va=4,Ga=5,Wa=6,$a=7,vo=0,af=1,of=2,qn=0,yc=1,_c=2,Mc=3,Br=4,wc=5,Sc=6,Ec=7;var Tc=300,ci=301,Ii=302,Hr=303,Vr=304,Gi=1e3,Un=1001,qa=1002,At=1003,yo=1004;var Ac=1005;var jt=1006,lf=1007;var Ki=1008;var an=1009,Rc=1010,Cc=1011,Bs=1012,_o=1013,Pn=1014,gn=1015,kn=1016,Mo=1017,wo=1018,ji=1020,Ic=35902,Pc=35899,kc=1021,Lc=1022,Ln=1023,On=1026,Zn=1027,So=1028,Eo=1029,Pi=1030,To=1031;var Ao=1033,Gr=33776,Wr=33777,$r=33778,qr=33779,Ro=35840,Co=35841,Io=35842,Po=35843,ko=36196,Lo=37492,Do=37496,No=37488,zo=37489,Zr=37490,Fo=37491,Uo=37808,Oo=37809,Bo=37810,Ho=37811,Vo=37812,Go=37813,Wo=37814,$o=37815,qo=37816,Zo=37817,Xo=37818,Qo=37819,Yo=37820,Jo=37821,Ko=36492,jo=36494,el=36495,tl=36283,nl=36284,Xr=36285,il=36286;var or=2300,Za=2301,Fa=2302,nc=2303,ic=2400,sc=2401,rc=2402;var cf=3200;var Qr=0,hf=1,Dn="",Bt="srgb",lr="srgb-linear",cr="linear",gt="srgb";var Ua=7680;var df=519,ff=512,uf=513,pf=514,Dc=515,mf=516,gf=517,Nc=518,zc=519,xf=35044;var Fc="300 es",bn=2e3,ws=2001;function Qu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Yu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Yu.Float16Array=Float16Array);function Ju(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bf(){let i=hr("canvas");return i.style.display="block",i}var ed={},Ss=null;function Uc(...i){let e="THREE."+i.shift();Ss?Ss("log",e,...i):console.log(e,...i)}function vf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function je(...i){i=vf(i);let e="THREE."+i.shift();if(Ss)Ss("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ye(...i){i=vf(i);let e="THREE."+i.shift();if(Ss)Ss("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function vn(...i){let e=i.join(" ");e in ed||(ed[e]=!0,je(...i))}function yf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var _f={[Oa]:Oa,[Ha]:Wa,[Va]:Va,[Ms]:Ga,[Ba]:Ba,[Wa]:Ha,[$a]:$a,[Ga]:Ms},Bn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cl=Math.PI/180,Xa=180/Math.PI;function Hs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function Ku(i,e){return(i%e+e)%e}function Il(i,e,t){return(1-t)*i+t*e}function sl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Oc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ju(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ep(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],u=r[o+1],g=r[o+2],b=r[o+3];if(d!==b||l!==f||c!==u||h!==g){let m=l*f+c*u+h*g+d*b;m<0&&(f=-f,u=-u,g=-g,b=-b,m=-m);let x=1-a;if(m<.9995){let _=Math.acos(m),A=Math.sin(_);x=Math.sin(x*_)/A,a=Math.sin(a*_)/A,l=l*x+f*a,c=c*x+u*a,h=h*x+g*a,d=d*x+b*a}else{l=l*x+f*a,c=c*x+u*a,h=h*x+g*a,d=d*x+b*a;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],u=r[o+2],g=r[o+3];return e[t]=a*g+h*d+l*u-c*f,e[t+1]=l*g+h*f+c*d-a*u,e[t+2]=c*g+h*u+a*f-l*d,e[t+3]=h*g-a*d-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(td.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(td.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pl.copy(this).projectOnVector(e),this.sub(Pl)}reflect(e){return this.sub(Pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pl=new U,td=new Hn,nt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],b=s[0],m=s[3],x=s[6],_=s[1],A=s[4],S=s[7],P=s[2],w=s[5],p=s[8];return r[0]=o*b+a*_+l*P,r[3]=o*m+a*A+l*w,r[6]=o*x+a*S+l*p,r[1]=c*b+h*_+d*P,r[4]=c*m+h*A+d*w,r[7]=c*x+h*S+d*p,r[2]=f*b+u*_+g*P,r[5]=f*m+u*A+g*w,r[8]=f*x+u*S+g*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,g=t*d+n*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=d*b,e[1]=(s*c-h*n)*b,e[2]=(a*n-s*o)*b,e[3]=f*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-a*t)*b,e[6]=u*b,e[7]=(n*l-c*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kl.makeScale(e,t)),this}rotate(e){return vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kl.makeRotation(-e)),this}translate(e,t){return vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kl=new nt,nd=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),id=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tp(){let i={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gt&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dn?cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lr]:{primaries:e,whitePoint:n,transfer:cr,toXYZ:nd,fromXYZ:id,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:nd,fromXYZ:id,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),i}var ft=tp();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var os,Qa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{os===void 0&&(os=hr("canvas")),os.width=e.width,os.height=e.height;let s=os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ai(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ai(t[n]/255)*255):t[n]=ai(t[n]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},np=0,Es=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ll(s[o].image)):r.push(Ll(s[o]))}else r=Ll(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var ip=0,Dl=new U,en=class i extends Bn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Un,s=Un,r=jt,o=Ki,a=Ln,l=an,c=i.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Hs(),this.name="",this.source=new Es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dl).x}get height(){return this.source.getSize(Dl).y}get depth(){return this.source.getSize(Dl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gi:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gi:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Tc;en.DEFAULT_ANISOTROPY=1;var Mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],b=l[2],m=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+b)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,S=(u+1)/2,P=(x+1)/2,w=(h+f)/4,p=(d+b)/4,v=(g+m)/4;return A>S&&A>P?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=w/n,r=p/n):S>P?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=v/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=p/r,s=v/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(d-b)*(d-b)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(d-b)/_,this.z=(f-h)/_,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ya=class extends Bn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Es(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Ya{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},dr=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ja=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var xt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,d,f,u,g,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,f,u,g,b,m)}set(e,t,n,s,r,o,a,l,c,h,d,f,u,g,b,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=f,x[3]=u,x[7]=g,x[11]=b,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ls.setFromMatrixColumn(e,0).length(),r=1/ls.setFromMatrixColumn(e,1).length(),o=1/ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*h,u=o*d,g=a*h,b=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=u+g*c,t[5]=f-b*c,t[9]=-a*l,t[2]=b-f*c,t[6]=g+u*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,u=l*d,g=c*h,b=c*d;t[0]=f+b*a,t[4]=g*a-u,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=u*a-g,t[6]=b+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,u=l*d,g=c*h,b=c*d;t[0]=f-b*a,t[4]=-o*d,t[8]=g+u*a,t[1]=u+g*a,t[5]=o*h,t[9]=b-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,u=o*d,g=a*h,b=a*d;t[0]=l*h,t[4]=g*c-u,t[8]=f*c+b,t[1]=l*d,t[5]=b*c+f,t[9]=u*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,u=o*c,g=a*l,b=a*c;t[0]=l*h,t[4]=b-f*d,t[8]=g*d+u,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=u*d+g,t[10]=f-b*d}else if(e.order==="XZY"){let f=o*l,u=o*c,g=a*l,b=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+b,t[5]=o*h,t[9]=u*d-g,t[2]=g*d-u,t[6]=a*h,t[10]=b*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sp,e,rp)}lookAt(e,t,n){let s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),vi.crossVectors(n,dn),vi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),vi.crossVectors(n,dn)),vi.normalize(),oa.crossVectors(dn,vi),s[0]=vi.x,s[4]=oa.x,s[8]=dn.x,s[1]=vi.y,s[5]=oa.y,s[9]=dn.y,s[2]=vi.z,s[6]=oa.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],b=n[6],m=n[10],x=n[14],_=n[3],A=n[7],S=n[11],P=n[15],w=s[0],p=s[4],v=s[8],T=s[12],E=s[1],C=s[5],L=s[9],k=s[13],O=s[2],B=s[6],Z=s[10],z=s[14],Q=s[3],$=s[7],se=s[11],pe=s[15];return r[0]=o*w+a*E+l*O+c*Q,r[4]=o*p+a*C+l*B+c*$,r[8]=o*v+a*L+l*Z+c*se,r[12]=o*T+a*k+l*z+c*pe,r[1]=h*w+d*E+f*O+u*Q,r[5]=h*p+d*C+f*B+u*$,r[9]=h*v+d*L+f*Z+u*se,r[13]=h*T+d*k+f*z+u*pe,r[2]=g*w+b*E+m*O+x*Q,r[6]=g*p+b*C+m*B+x*$,r[10]=g*v+b*L+m*Z+x*se,r[14]=g*T+b*k+m*z+x*pe,r[3]=_*w+A*E+S*O+P*Q,r[7]=_*p+A*C+S*B+P*$,r[11]=_*v+A*L+S*Z+P*se,r[15]=_*T+A*k+S*z+P*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],u=e[14],g=e[3],b=e[7],m=e[11],x=e[15],_=l*u-c*f,A=a*u-c*d,S=a*f-l*d,P=o*u-c*h,w=o*f-l*h,p=o*d-a*h;return t*(b*_-m*A+x*S)-n*(g*_-m*P+x*w)+s*(g*A-b*P+x*p)-r*(g*S-b*w+m*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],u=e[11],g=e[12],b=e[13],m=e[14],x=e[15],_=t*a-n*o,A=t*l-s*o,S=t*c-r*o,P=n*l-s*a,w=n*c-r*a,p=s*c-r*l,v=h*b-d*g,T=h*m-f*g,E=h*x-u*g,C=d*m-f*b,L=d*x-u*b,k=f*x-u*m,O=_*k-A*L+S*C+P*E-w*T+p*v;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/O;return e[0]=(a*k-l*L+c*C)*B,e[1]=(s*L-n*k-r*C)*B,e[2]=(b*p-m*w+x*P)*B,e[3]=(f*w-d*p-u*P)*B,e[4]=(l*E-o*k-c*T)*B,e[5]=(t*k-s*E+r*T)*B,e[6]=(m*S-g*p-x*A)*B,e[7]=(h*p-f*S+u*A)*B,e[8]=(o*L-a*E+c*v)*B,e[9]=(n*E-t*L-r*v)*B,e[10]=(g*w-b*S+x*_)*B,e[11]=(d*S-h*w-u*_)*B,e[12]=(a*T-o*C-l*v)*B,e[13]=(t*C-n*T+s*v)*B,e[14]=(b*A-g*P-m*_)*B,e[15]=(h*P-d*A+f*_)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,g=r*d,b=o*h,m=o*d,x=a*d,_=l*c,A=l*h,S=l*d,P=n.x,w=n.y,p=n.z;return s[0]=(1-(b+x))*P,s[1]=(u+S)*P,s[2]=(g-A)*P,s[3]=0,s[4]=(u-S)*w,s[5]=(1-(f+x))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(g+A)*p,s[9]=(m-_)*p,s[10]=(1-(f+b))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ls.set(s[0],s[1],s[2]).length(),a=ls.set(s[4],s[5],s[6]).length(),l=ls.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Sn.copy(this);let c=1/o,h=1/a,d=1/l;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=d,Sn.elements[9]*=d,Sn.elements[10]*=d,t.setFromRotationMatrix(Sn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=bn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s),g,b;if(l)g=r/(o-r),b=o*r/(o-r);else if(a===bn)g=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===ws)g=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=bn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),u=-(n+s)/(n-s),g,b;if(l)g=1/(o-r),b=o/(o-r);else if(a===bn)g=-2/(o-r),b=-(o+r)/(o-r);else if(a===ws)g=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ls=new U,Sn=new xt,sp=new U(0,0,0),rp=new U(1,1,1),vi=new U,oa=new U,dn=new U,sd=new xt,rd=new Hn,Vn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rd.setFromEuler(this),this.setFromQuaternion(rd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ap=0,ad=new U,cs=new Hn,ti=new xt,la=new U,Ks=new U,op=new U,lp=new Hn,od=new U(1,0,0),ld=new U(0,1,0),cd=new U(0,0,1),hd={type:"added"},cp={type:"removed"},hs={type:"childadded",child:null},Nl={type:"childremoved",child:null},zl=!0,Fl=!0,kt=class i extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Vn,n=new Hn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new nt}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=zl,this.matrixWorldAutoUpdate=Fl,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.multiply(cs),this}rotateOnWorldAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.premultiply(cs),this}rotateX(e){return this.rotateOnAxis(od,e)}rotateY(e){return this.rotateOnAxis(ld,e)}rotateZ(e){return this.rotateOnAxis(cd,e)}translateOnAxis(e,t){return ad.copy(e).applyQuaternion(this.quaternion),this.position.add(ad.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(od,e)}translateY(e){return this.translateOnAxis(ld,e)}translateZ(e){return this.translateOnAxis(cd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?la.copy(e):la.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Ks,la,this.up):ti.lookAt(la,Ks,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(ti),this.quaternion.premultiply(cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hd),hs.child=e,this.dispatchEvent(hs),hs.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cp),Nl.child=e,this.dispatchEvent(Nl),Nl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hd),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,e,op),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,lp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),f=o(e.skeletons),u=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fl=e}};kt.DEFAULT_UP=new U(0,1,0);var Dt=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},hp={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),x=this._getHandJoint(c,b);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},Fi={h:0,s:0,l:0};function Ul(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var tt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=Ku(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ul(o,r,e+1/3),this.g=Ul(o,r,e),this.b=Ul(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=Bt){function n(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let n=Mf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return ft.workingToColorSpace(Zt.copy(this),e),Math.round(ct(Zt.r*255,0,255))*65536+Math.round(ct(Zt.g*255,0,255))*256+Math.round(ct(Zt.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(Zt.copy(this),t);let n=Zt.r,s=Zt.g,r=Zt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=Bt){ft.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,s=Zt.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(En),this.setHSL(En.h+e,En.s+t,En.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(En),e.getHSL(Fi),En.s===0&&(En.h=Fi.h),Fi.s===0&&(Fi.h=En.h);let n=Il(En.h,Fi.h,t),s=Il(En.s,Fi.s,t),r=Il(En.l,Fi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new tt;tt.NAMES=Mf;var Wi=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Tn=new U,ni=new U,Ol=new U,ii=new U,ds=new U,fs=new U,dd=new U,Bl=new U,Hl=new U,Vl=new U,Gl=new Mt,Wl=new Mt,$l=new Mt,fr=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Tn.subVectors(e,t),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Tn.subVectors(s,t),ni.subVectors(n,t),Ol.subVectors(e,t);let o=Tn.dot(Tn),a=Tn.dot(ni),l=Tn.dot(Ol),c=ni.dot(ni),h=ni.dot(Ol),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(o,ii.y),l.addScaledVector(a,ii.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Gl.setScalar(0),Wl.setScalar(0),$l.setScalar(0),Gl.fromBufferAttribute(e,t),Wl.fromBufferAttribute(e,n),$l.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Gl,r.x),o.addScaledVector(Wl,r.y),o.addScaledVector($l,r.z),o}static isFrontFacing(e,t,n,s){return Tn.subVectors(n,t),ni.subVectors(e,t),Tn.cross(ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Tn.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ds.subVectors(s,n),fs.subVectors(r,n),Bl.subVectors(e,n);let l=ds.dot(Bl),c=fs.dot(Bl);if(l<=0&&c<=0)return t.copy(n);Hl.subVectors(e,s);let h=ds.dot(Hl),d=fs.dot(Hl);if(h>=0&&d<=h)return t.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(ds,o);Vl.subVectors(e,r);let u=ds.dot(Vl),g=fs.dot(Vl);if(g>=0&&u<=g)return t.copy(r);let b=u*c-l*g;if(b<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(fs,a);let m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return dd.subVectors(r,s),a=(d-h)/(d-h+(u-g)),t.copy(s).addScaledVector(dd,a);let x=1/(m+b+f);return o=b*x,a=f*x,t.copy(n).addScaledVector(ds,o).addScaledVector(fs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(js),ha.subVectors(this.max,js),us.subVectors(e.a,js),ps.subVectors(e.b,js),ms.subVectors(e.c,js),!ql(dp,us,ps,ms,ha)))return!1;yi.subVectors(ps,us),_i.subVectors(ms,ps),Ui.subVectors(us,ms);let t=[0,-yi.z,yi.y,0,-_i.z,_i.y,0,-Ui.z,Ui.y,yi.z,0,-yi.x,_i.z,0,-_i.x,Ui.z,0,-Ui.x,-yi.y,yi.x,0,-_i.y,_i.x,0,-Ui.y,Ui.x,0];return ql(t,us,ps,ms,ha)?(da.crossVectors(yi,_i),t=[da.x,da.y,da.z],ql(t,us,ps,ms,ha)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},si=[new U,new U,new U,new U,new U,new U,new U,new U],An=new U,ca=new Gn,us=new U,ps=new U,ms=new U,yi=new U,_i=new U,Ui=new U,js=new U,ha=new U,da=new U,Oi=new U,dp=[1,0,0,0,1,0,0,0,1];function ql(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Oi.fromArray(i,r);let a=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),l=e.dot(Oi),c=t.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Pt=new U,fa=new ye,fp=0,sn=class extends Bn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xf,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=e!==void 0?Oc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fa.fromBufferAttribute(this,t),fa.applyMatrix3(e),this.setXY(t,fa.x,fa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ju(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ep(e,this.array)}};var ur=class extends sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var pr=class extends sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends sn{constructor(e,t,n){super(new Float32Array(e),t,n)}},up=new Gn,er=new U,Zl=new U,oi=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):up.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;er.subVectors(e,this.center);let t=er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(er.copy(e.center).add(Zl)),this.expandByPoint(er.copy(e.center).sub(Zl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pp=0,xn=new xt,Xl=new kt,gs=new U,fn=new Gn,tr=new Gn,zn=new U,ua=new U,pa=new U,Qt=class i extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qu(e)?pr:ur)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return Xl.lookAt(e),Xl.updateMatrix(),this.applyMatrix4(Xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(ua.addVectors(this.boundingBox.min,fn.min),pa.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(ua),this.boundingBox.expandByPoint(pa)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];tr.setFromBufferAttribute(a),this.morphTargetsRelative?(ua.addVectors(fn.min,tr.min),pa.addVectors(fn.max,tr.max),fn.expandByPoint(ua),fn.expandByPoint(pa)):(fn.expandByPoint(tr.min),fn.expandByPoint(tr.max))}fn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)zn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(zn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)zn.fromBufferAttribute(a,c),l&&(gs.fromBufferAttribute(e,c),zn.add(gs)),s=Math.max(s,n.distanceToSquared(zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new U,l[T]=new U;let h=new U,d=new U,f=new U,u=new ye,g=new ye,b=new ye,m=new U,x=new U;function _(T,E,C){c[T]=c[E]=c[C]=1,h.fromBufferAttribute(n,T),d.fromBufferAttribute(n,E),f.fromBufferAttribute(n,C),u.fromBufferAttribute(r,T),g.fromBufferAttribute(r,E),b.fromBufferAttribute(r,C),d.sub(h),f.sub(h),g.sub(u),b.sub(u);let L=1/(g.x*b.y-b.x*g.y);isFinite(L)&&(m.copy(d).multiplyScalar(b.y).addScaledVector(f,-g.y).multiplyScalar(L),x.copy(f).multiplyScalar(g.x).addScaledVector(d,-b.x).multiplyScalar(L),a[T].add(m),a[E].add(m),a[C].add(m),l[T].add(x),l[E].add(x),l[C].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let T=0,E=A.length;T<E;++T){let C=A[T],L=C.start,k=C.count;for(let O=L,B=Math.min(e.count,L+k);O<B;O+=3)_(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let S=new U,P=new U,w=new U,p=new U;function v(T){w.fromBufferAttribute(s,T),p.copy(w);let E=a[T];S.copy(E),S.sub(w.multiplyScalar(w.dot(E))).normalize(),S.lengthSq()===0&&(Math.abs(p.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(p,S).normalize()),P.crossVectors(p,E);let L=P.dot(l[T])<0?-1:1;o.setXYZW(T,S.x,S.y,S.z,L)}for(let T=0,E=n.count;T<E;++T)c[T]&&v(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,d=new U;if(e)for(let f=0,u=e.count;f<u;f+=3){let g=e.getX(f+0),b=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zn.fromBufferAttribute(e,t),zn.normalize(),e.setXYZ(t,zn.x,zn.y,zn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,g=0;for(let b=0,m=l.length;b<m;b++){a.isInterleavedBufferAttribute?u=l[b]*a.data.stride+a.offset:u=l[b]*h;for(let x=0;x<h;x++)f[g++]=c[u++]}return new sn(f,h,d)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=e(f,n);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ql=new U,mp=new U,gp=new nt,Rn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ql.subVectors(n,t).cross(mp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ql),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gp.getNormalMatrix(e),s=this.coplanarPoint(Ql).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xp=0,Wn=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=Us,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=vc,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ua,this.stencilZFail=Ua,this.stencilZPass=Ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Rn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ri=new U,Yl=new U,ma=new U,ga=new U,Rs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Yl.copy(e).add(t).multiplyScalar(.5),ma.copy(t).sub(e).normalize(),ga.copy(this.origin).sub(Yl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ma),a=ga.dot(this.direction),l=-ga.dot(ma),c=ga.lengthSq(),h=Math.abs(1-o*o),d,f,u,g;if(h>0)if(d=o*l-a,f=o*a-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let b=1/h;d*=b,f*=b,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Yl).addScaledVector(ma,f),u}intersectSphere(e,t){if(e.radius<0)return null;ri.subVectors(e.center,this.origin);let n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,f=e.y-o.y,u=e.z-o.z,g=t.x-o.x,b=t.y-o.y,m=t.z-o.z,x=n.x-o.x,_=n.y-o.y,A=n.z-o.z,S=Math.abs(l),P=Math.abs(c),w=Math.abs(h),p,v,T,E,C,L,k,O,B,Z,z,Q;if(S>=P&&S>=w?(T=l,L=d,B=g,Q=x,l>=0?(p=c,v=h,E=f,C=u,k=b,O=m,Z=_,z=A):(p=h,v=c,E=u,C=f,k=m,O=b,Z=A,z=_)):P>=w?(T=c,L=f,B=b,Q=_,c>=0?(p=h,v=l,E=u,C=d,k=m,O=g,Z=A,z=x):(p=l,v=h,E=d,C=u,k=g,O=m,Z=x,z=A)):(T=h,L=u,B=m,Q=A,h>=0?(p=l,v=c,E=d,C=f,k=g,O=b,Z=x,z=_):(p=c,v=l,E=f,C=d,k=b,O=g,Z=_,z=x)),T===0)return null;let $=p/T,se=v/T,pe=1/T,Re=E-$*L,Be=C-se*L,J=k-$*B,ve=O-se*B,ze=Z-$*Q,Oe=z-se*Q,V=ze*ve-Oe*J,K=Re*Oe-Be*ze,Ie=J*Be-ve*Re;if(s){if(V<0||K<0||Ie<0)return null}else if((V<0||K<0||Ie<0)&&(V>0||K>0||Ie>0))return null;let xe=V+K+Ie;if(xe===0)return null;let Te=pe*(V*L+K*B+Ie*Q);return(xe>0?Te<0:Te>0)?null:this.at(Te/xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cn=class extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fd=new xt,Bi=new Rs,xa=new oi,ud=new U,ba=new U,va=new U,ya=new U,pd=new U,md=new U,gd=new U,_a=new ye,Ma=new ye,wa=new ye,Jl=new Mt,Sa=new Mt,xd=new U,Ea=new U,Ct=class extends kt{constructor(e=new Qt,t=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Sa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(Jl.fromBufferAttribute(o[c],t),a?Sa.addScaledVector(Jl,d):Sa.addScaledVector(Jl.sub(n),d))}n.add(Sa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),Bi.copy(e.ray).recast(e.near),!(xa.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(xa,ud)===null||Bi.origin.distanceToSquared(ud)>(e.far-e.near)**2))&&(fd.copy(r).invert(),Bi.copy(e.ray).applyMatrix4(fd),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,b=f.length;g<b;g++){let m=f[g],x=o[m.materialIndex],_=Math.max(m.start,u.start),A=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let S=_,P=A;S<P;S+=3){let w=a.getX(S),p=a.getX(S+1),v=a.getX(S+2);s=Ta(this,x,e,n,c,h,d,w,p,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),b=Math.min(a.count,u.start+u.count);for(let m=g,x=b;m<x;m+=3){let _=a.getX(m),A=a.getX(m+1),S=a.getX(m+2);s=Ta(this,o,e,n,c,h,d,_,A,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,b=f.length;g<b;g++){let m=f[g],x=o[m.materialIndex],_=Math.max(m.start,u.start),A=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let S=_,P=A;S<P;S+=3){let w=S,p=S+1,v=S+2;s=Ta(this,x,e,n,c,h,d,w,p,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),b=Math.min(l.count,u.start+u.count);for(let m=g,x=b;m<x;m+=3){let _=m,A=m+1,S=m+2;s=Ta(this,o,e,n,c,h,d,_,A,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function bp(i,e,t,n,s,r,o,a){let l;if(e.side===Vt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ci,a),l===null)return null;Ea.copy(a),Ea.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ea);return c<t.near||c>t.far?null:{distance:c,point:Ea.clone(),object:i}}function Ta(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ba),i.getVertexAttribute("position",l,va),i.getVertexAttribute("position",c,ya);let h=bp(i,e,t,n,ba,va,ya,xd);if(h){let d=new U;fr.getBarycoord(xd,ba,va,ya,d),s&&(i.getVertexAttribute("uv",a,_a),i.getVertexAttribute("uv",l,Ma),i.getVertexAttribute("uv",c,wa),h.uv=new ye().addScaledVector(_a,d.x).addScaledVector(Ma,d.y).addScaledVector(wa,d.z)),r&&(i.getVertexAttribute("uv1",a,_a),i.getVertexAttribute("uv1",l,Ma),i.getVertexAttribute("uv1",c,wa),h.uv1=new ye().addScaledVector(_a,d.x).addScaledVector(Ma,d.y).addScaledVector(wa,d.z)),o&&(i.getVertexAttribute("normal",a,pd),i.getVertexAttribute("normal",l,md),i.getVertexAttribute("normal",c,gd),h.normal=new U().addScaledVector(pd,d.x).addScaledVector(md,d.y).addScaledVector(gd,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};fr.getNormal(ba,va,ya,f.normal),h.face=f,h.barycoord=d}return h}var mr=class extends en{constructor(e=null,t=1,n=1,s,r,o,a,l,c=At,h=At,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class extends sn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xs=new xt,bd=new xt,Aa=[],vd=new Gn,vp=new xt,nr=new Ct,ir=new oi,wi=class extends Ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),vd.copy(e.boundingBox).applyMatrix4(xs),this.boundingBox.union(vd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),ir.copy(e.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),e.ray.intersectsSphere(ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xs),bd.multiplyMatrices(n,xs),nr.matrixWorld=bd,nr.raycast(e,Aa);for(let o=0,a=Aa.length;o<a;o++){let l=Aa[o];l.instanceId=r,l.object=this,t.push(l)}Aa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new mr(new Float32Array(s*this.count),s,this.count,So,gn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hi=new oi,yp=new ye(.5,.5),Ra=new U,Si=class{constructor(e=new Rn,t=new Rn,n=new Rn,s=new Rn,r=new Rn,o=new Rn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],g=r[8],b=r[9],m=r[10],x=r[11],_=r[12],A=r[13],S=r[14],P=r[15];if(s[0].setComponents(c-o,u-h,x-g,P-_).normalize(),s[1].setComponents(c+o,u+h,x+g,P+_).normalize(),s[2].setComponents(c+a,u+d,x+b,P+A).normalize(),s[3].setComponents(c-a,u-d,x-b,P-A).normalize(),n)s[4].setComponents(l,f,m,S).normalize(),s[5].setComponents(c-l,u-f,x-m,P-S).normalize();else if(s[4].setComponents(c-l,u-f,x-m,P-S).normalize(),t===bn)s[5].setComponents(c+l,u+f,x+m,P+S).normalize();else if(t===ws)s[5].setComponents(l,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){Hi.center.set(0,0,0);let t=yp.distanceTo(e.center);return Hi.radius=.7071067811865476+t,Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ra.x=s.normal.x>0?e.max.x:e.min.x,Ra.y=s.normal.y>0?e.max.y:e.min.y,Ra.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yd=new xt,Ka=class i{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];yd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Si),n[s].setFromProjectionMatrix(yd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Si),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Cs=class extends Wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_d=new xt,ac=new Rs,Ca=new oi,Ia=new U,xr=class extends kt{constructor(e=new Qt,t=new Cs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,e.ray.intersectsSphere(Ca)===!1)return;_d.copy(s).invert(),ac.copy(e.ray).applyMatrix4(_d);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let g=f,b=u;g<b;g++){let m=c.getX(g);Ia.fromBufferAttribute(d,m),Md(Ia,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let g=f,b=u;g<b;g++)Ia.fromBufferAttribute(d,g),Md(Ia,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Md(i,e,t,n,s,r,o){let a=ac.distanceSqToPoint(i);if(a<t){let l=new U;ac.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var br=class extends en{constructor(e=[],t=ci,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$i=class extends en{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var li=class extends en{constructor(e,t,n=Pn,s,r,o,a=At,l=At,c,h=On,d=1){if(h!==On&&h!==Zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vr=class extends li{constructor(e,t=Pn,n=ci,s,r,o=At,a=At,l,c=On){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yr=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rn=class i extends Qt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(d,2));function g(b,m,x,_,A,S,P,w,p,v,T){let E=S/p,C=P/v,L=S/2,k=P/2,O=w/2,B=p+1,Z=v+1,z=0,Q=0,$=new U;for(let se=0;se<Z;se++){let pe=se*C-k;for(let Re=0;Re<B;Re++){let Be=Re*E-L;$[b]=Be*_,$[m]=pe*A,$[x]=O,c.push($.x,$.y,$.z),$[b]=0,$[m]=0,$[x]=w>0?1:-1,h.push($.x,$.y,$.z),d.push(Re/p),d.push(1-se/v),z+=1}}for(let se=0;se<v;se++)for(let pe=0;pe<p;pe++){let Re=f+pe+B*se,Be=f+pe+B*(se+1),J=f+(pe+1)+B*(se+1),ve=f+(pe+1)+B*se;l.push(Re,Be,ve),l.push(Be,J,ve),Q+=6}a.addGroup(u,Q,T),u+=Q,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ht=class i extends Qt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],g=0,b=[],m=n/2,x=0;_(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(u,2));function _(){let S=new U,P=new U,w=0,p=(t-e)/n;for(let v=0;v<=r;v++){let T=[],E=v/r,C=E*(t-e)+e;for(let L=0;L<=s;L++){let k=L/s,O=k*l+a,B=Math.sin(O),Z=Math.cos(O);P.x=C*B,P.y=-E*n+m,P.z=C*Z,d.push(P.x,P.y,P.z),S.set(B,p,Z).normalize(),f.push(S.x,S.y,S.z),u.push(k,1-E),T.push(g++)}b.push(T)}for(let v=0;v<s;v++)for(let T=0;T<r;T++){let E=b[T][v],C=b[T+1][v],L=b[T+1][v+1],k=b[T][v+1];(e>0||T!==0)&&(h.push(E,C,k),w+=3),(t>0||T!==r-1)&&(h.push(C,L,k),w+=3)}c.addGroup(x,w,0),x+=w}function A(S){let P=g,w=new ye,p=new U,v=0,T=S===!0?e:t,E=S===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,m*E,0),f.push(0,E,0),u.push(.5,.5),g++;let C=g;for(let L=0;L<=s;L++){let O=L/s*l+a,B=Math.cos(O),Z=Math.sin(O);p.x=T*Z,p.y=m*E,p.z=T*B,d.push(p.x,p.y,p.z),f.push(0,E,0),w.x=B*.5+.5,w.y=Z*.5*E+.5,u.push(w.x,w.y),g++}for(let L=0;L<s;L++){let k=P+L,O=C+L;S===!0?h.push(O,O+1,k):h.push(O+1,O,k),v+=3}c.addGroup(x,v,S===!0?1:2),x+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_r=class i extends Ht{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ye:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new xt;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ct(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(ct(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Is=class extends pn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ye){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ja=class extends Is{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Bc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,s(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var wd=new U,Sd=new U,Kl=new Bc,jl=new Bc,ec=new Bc,Ei=class extends pn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Sd.subVectors(s[0],s[1]).add(s[0]),c=Sd);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(wd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wd),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),u),b=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),Kl.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,b,m),jl.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,b,m),ec.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,b,m)}else this.curveType==="catmullrom"&&(Kl.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),jl.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),ec.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Kl.calc(l),jl.calc(l),ec.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ed(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function _p(i,e){let t=1-i;return t*t*e}function Mp(i,e){return 2*(1-i)*i*e}function wp(i,e){return i*i*e}function rr(i,e,t,n){return _p(i,e)+Mp(i,t)+wp(i,n)}function Sp(i,e){let t=1-i;return t*t*t*e}function Ep(i,e){let t=1-i;return 3*t*t*i*e}function Tp(i,e){return 3*(1-i)*i*i*e}function Ap(i,e){return i*i*i*e}function ar(i,e,t,n,s){return Sp(i,e)+Ep(i,t)+Tp(i,n)+Ap(i,s)}var Mr=class extends pn{constructor(e=new ye,t=new ye,n=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ar(e,s.x,r.x,o.x,a.x),ar(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eo=class extends pn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ar(e,s.x,r.x,o.x,a.x),ar(e,s.y,r.y,o.y,a.y),ar(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wr=class extends pn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends pn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sr=class extends pn{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(rr(e,s.x,r.x,o.x),rr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Er=class extends pn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(rr(e,s.x,r.x,o.x),rr(e,s.y,r.y,o.y),rr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tr=class extends pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Ed(a,l.x,c.x,h.x,d.x),Ed(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},no=Object.freeze({__proto__:null,ArcCurve:ja,CatmullRomCurve3:Ei,CubicBezierCurve:Mr,CubicBezierCurve3:eo,EllipseCurve:Is,LineCurve:wr,LineCurve3:to,QuadraticBezierCurve:Sr,QuadraticBezierCurve3:Er,SplineCurve:Tr}),io=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new no[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new no[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},qi=class extends io{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new wr(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Sr(this.currentPoint.clone(),new ye(e,t),new ye(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Mr(this.currentPoint.clone(),new ye(e,t),new ye(n,s),new ye(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Tr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Is(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ps=class extends qi{constructor(e){super(e),this.uuid=Hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new qi().fromJSON(s))}return this}};function Rp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=wf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Lp(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,d=l;for(let f=t;f<s;f+=t){let u=i[f],g=i[f+1];u<a&&(a=u),g<l&&(l=g),u>h&&(h=u),g>d&&(d=g)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Ar(r,o,t,a,l,c,0),o}function wf(i,e,t,n,s){let r;if(s===Wp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Td(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Td(o/n|0,i[o],i[o+1],r);return r&&ks(r,r.next)&&(Cr(r),r=r.next),r}function Zi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ks(t,t.next)||Tt(t.prev,t,t.next)===0)){if(Cr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ar(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Up(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ip(i,n,s,r):Cp(i)){e.push(l.i,i.i,c.i),Cr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Pp(Zi(i),e),Ar(i,e,t,n,s,r,2)):o===2&&kp(i,e,t,n,s,r):Ar(Zi(i),e,t,n,s,r,1);break}}}function Cp(i){let e=i.prev,t=i,n=i.next;if(Tt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),f=Math.max(s,r,o),u=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=u&&sr(s,a,r,l,o,c,g.x,g.y)&&Tt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ip(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Tt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,f=o.y,u=Math.min(a,l,c),g=Math.min(h,d,f),b=Math.max(a,l,c),m=Math.max(h,d,f),x=oc(u,g,e,t,n),_=oc(b,m,e,t,n),A=i.prevZ,S=i.nextZ;for(;A&&A.z>=x&&S&&S.z<=_;){if(A.x>=u&&A.x<=b&&A.y>=g&&A.y<=m&&A!==s&&A!==o&&sr(a,h,l,d,c,f,A.x,A.y)&&Tt(A.prev,A,A.next)>=0||(A=A.prevZ,S.x>=u&&S.x<=b&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&sr(a,h,l,d,c,f,S.x,S.y)&&Tt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;A&&A.z>=x;){if(A.x>=u&&A.x<=b&&A.y>=g&&A.y<=m&&A!==s&&A!==o&&sr(a,h,l,d,c,f,A.x,A.y)&&Tt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;S&&S.z<=_;){if(S.x>=u&&S.x<=b&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&sr(a,h,l,d,c,f,S.x,S.y)&&Tt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Pp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ks(n,s)&&Ef(n,t,t.next,s)&&Rr(n,s)&&Rr(s,n)&&(e.push(n.i,t.i,s.i),Cr(t),Cr(t.next),t=i=s),t=t.next}while(t!==i);return Zi(t)}function kp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Hp(o,a)){let l=Tf(o,a);o=Zi(o,o.next),l=Zi(l,l.next),Ar(o,e,t,n,s,r,0),Ar(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Lp(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=wf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Bp(c))}s.sort(Dp);for(let r=0;r<s.length;r++)t=Np(s[r],t);return t}function Dp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Np(i,e){let t=zp(i,e);if(!t)return e;let n=Tf(t,i);return Zi(n,n.next),Zi(t,t.next)}function zp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(ks(i,t))return t;do{if(ks(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Sf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Rr(t,i)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&Fp(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function Fp(i,e){return Tt(i.prev,i,e.prev)<0&&Tt(e.next,i,i.next)<0}function Up(i,e,t,n){let s=i;do s.z===0&&(s.z=oc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Op(s)}function Op(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function oc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Bp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Sf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function sr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Sf(i,e,t,n,s,r,o,a)}function Hp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Vp(i,e)&&(Rr(i,e)&&Rr(e,i)&&Gp(i,e)&&(Tt(i.prev,i,e.prev)||Tt(i,e.prev,e))||ks(i,e)&&Tt(i.prev,i,i.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ks(i,e){return i.x===e.x&&i.y===e.y}function Ef(i,e,t,n){let s=ka(Tt(i,e,t)),r=ka(Tt(i,e,n)),o=ka(Tt(t,n,i)),a=ka(Tt(t,n,e));return!!(s!==r&&o!==a||s===0&&Pa(i,t,e)||r===0&&Pa(i,n,e)||o===0&&Pa(t,i,n)||a===0&&Pa(t,e,n))}function Pa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ka(i){return i>0?1:i<0?-1:0}function Vp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ef(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Rr(i,e){return Tt(i.prev,i,i.next)<0?Tt(i,e,i.next)>=0&&Tt(i,i.prev,e)>=0:Tt(i,e,i.prev)<0||Tt(i,i.next,e)<0}function Gp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Tf(i,e){let t=lc(i.i,i.x,i.y),n=lc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Td(i,e,t,n){let s=lc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var cc=class{static triangulate(e,t,n=2){return Rp(e,t,n)}},Vi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ad(e),Rd(n,e);let o=e.length;t.forEach(Ad);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Rd(n,t[l]);let a=cc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ad(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Rd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ir=class i extends Qt{constructor(e=new Ps([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:$p,A,S=!1,P,w,p,v;if(x){A=x.getSpacedPoints(h),S=!0,f=!1;let H=x.isCatmullRomCurve3?x.closed:!1;P=x.computeFrenetFrames(h,H),w=new U,p=new U,v=new U}f||(m=0,u=0,g=0,b=0);let T=a.extractPoints(c),E=T.shape,C=T.holes;!Vi.isClockWise(E)&&(E=E.reverse());for(let H=0,j=C.length;H<j;H++){let ne=C[H];Vi.isClockWise(ne)&&(C[H]=ne.reverse())}function k(H){let ne=10000000000000001e-36,Ae=H[0];for(let me=1;me<=H.length;me++){let Je=me%H.length,We=H[Je],N=We.x-Ae.x,W=We.y-Ae.y,te=N*N+W*W,I=Math.max(Math.abs(We.x),Math.abs(We.y),Math.abs(Ae.x),Math.abs(Ae.y)),$e=ne*I*I;if(te<=$e){H.splice(Je,1),me--;continue}Ae=We}}k(E),C.forEach(k);let O=C.length,B=E;for(let H=0;H<O;H++){let j=C[H];E=E.concat(j)}function Z(H,j,ne){return j||Ye("ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(j,ne)}let z=E.length;function Q(H,j,ne){let Ae,me,Je,We=H.x-j.x,N=H.y-j.y,W=ne.x-H.x,te=ne.y-H.y,I=We*We+N*N,$e=We*te-N*W;if(Math.abs($e)>Number.EPSILON){let Fe=Math.sqrt(I),Pe=Math.sqrt(W*W+te*te),re=j.x-N/Fe,it=j.y+We/Fe,qe=ne.x-te/Pe,Ue=ne.y+W/Pe,R=((qe-re)*te-(Ue-it)*W)/(We*te-N*W);Ae=re+We*R-H.x,me=it+N*R-H.y;let y=Ae*Ae+me*me;if(y<=2)return new ye(Ae,me);Je=Math.sqrt(y/2)}else{let Fe=!1;We>Number.EPSILON?W>Number.EPSILON&&(Fe=!0):We<-Number.EPSILON?W<-Number.EPSILON&&(Fe=!0):Math.sign(N)===Math.sign(te)&&(Fe=!0),Fe?(Ae=-N,me=We,Je=Math.sqrt(I)):(Ae=We,me=N,Je=Math.sqrt(I/2))}return new ye(Ae/Je,me/Je)}let $=[];for(let H=0,j=B.length,ne=j-1,Ae=H+1;H<j;H++,ne++,Ae++)ne===j&&(ne=0),Ae===j&&(Ae=0),$[H]=Q(B[H],B[ne],B[Ae]);let se=[],pe,Re=$.concat();for(let H=0,j=O;H<j;H++){let ne=C[H];pe=[];for(let Ae=0,me=ne.length,Je=me-1,We=Ae+1;Ae<me;Ae++,Je++,We++)Je===me&&(Je=0),We===me&&(We=0),pe[Ae]=Q(ne[Ae],ne[Je],ne[We]);se.push(pe),Re=Re.concat(pe)}let Be;if(m===0)Be=Vi.triangulateShape(B,C);else{let H=[],j=[];for(let ne=0;ne<m;ne++){let Ae=ne/m,me=u*Math.cos(Ae*Math.PI/2),Je=g*Math.sin(Ae*Math.PI/2)+b;for(let We=0,N=B.length;We<N;We++){let W=Z(B[We],$[We],Je);K(W.x,W.y,-me),Ae===0&&H.push(W)}for(let We=0,N=O;We<N;We++){let W=C[We];pe=se[We];let te=[];for(let I=0,$e=W.length;I<$e;I++){let Fe=Z(W[I],pe[I],Je);K(Fe.x,Fe.y,-me),Ae===0&&te.push(Fe)}Ae===0&&j.push(te)}}Be=Vi.triangulateShape(H,j)}let J=Be.length,ve=g+b;for(let H=0;H<z;H++){let j=f?Z(E[H],Re[H],ve):E[H];S?(p.copy(P.normals[0]).multiplyScalar(j.x),w.copy(P.binormals[0]).multiplyScalar(j.y),v.copy(A[0]).add(p).add(w),K(v.x,v.y,v.z)):K(j.x,j.y,0)}for(let H=1;H<=h;H++)for(let j=0;j<z;j++){let ne=f?Z(E[j],Re[j],ve):E[j];S?(p.copy(P.normals[H]).multiplyScalar(ne.x),w.copy(P.binormals[H]).multiplyScalar(ne.y),v.copy(A[H]).add(p).add(w),K(v.x,v.y,v.z)):K(ne.x,ne.y,d/h*H)}for(let H=m-1;H>=0;H--){let j=H/m,ne=u*Math.cos(j*Math.PI/2),Ae=g*Math.sin(j*Math.PI/2)+b;for(let me=0,Je=B.length;me<Je;me++){let We=Z(B[me],$[me],Ae);K(We.x,We.y,d+ne)}for(let me=0,Je=C.length;me<Je;me++){let We=C[me];pe=se[me];for(let N=0,W=We.length;N<W;N++){let te=Z(We[N],pe[N],Ae);S?K(te.x,te.y+A[h-1].y,A[h-1].x+ne):K(te.x,te.y,d+ne)}}}ze(),Oe();function ze(){let H=s.length/3;if(f){let j=0,ne=z*j;for(let Ae=0;Ae<J;Ae++){let me=Be[Ae];Ie(me[2]+ne,me[1]+ne,me[0]+ne)}j=h+m*2,ne=z*j;for(let Ae=0;Ae<J;Ae++){let me=Be[Ae];Ie(me[0]+ne,me[1]+ne,me[2]+ne)}}else{for(let j=0;j<J;j++){let ne=Be[j];Ie(ne[2],ne[1],ne[0])}for(let j=0;j<J;j++){let ne=Be[j];Ie(ne[0]+z*h,ne[1]+z*h,ne[2]+z*h)}}n.addGroup(H,s.length/3-H,0)}function Oe(){let H=s.length/3,j=0;V(B,j),j+=B.length;for(let ne=0,Ae=C.length;ne<Ae;ne++){let me=C[ne];V(me,j),j+=me.length}n.addGroup(H,s.length/3-H,1)}function V(H,j){let ne=H.length;for(;--ne>=0;){let Ae=ne,me=ne-1;me<0&&(me=H.length-1);for(let Je=0,We=h+m*2;Je<We;Je++){let N=z*Je,W=z*(Je+1),te=j+Ae+N,I=j+me+N,$e=j+me+W,Fe=j+Ae+W;xe(te,I,$e,Fe)}}}function K(H,j,ne){l.push(H),l.push(j),l.push(ne)}function Ie(H,j,ne){Te(H),Te(j),Te(ne);let Ae=s.length/3,me=_.generateTopUV(n,s,Ae-3,Ae-2,Ae-1);le(me[0]),le(me[1]),le(me[2])}function xe(H,j,ne,Ae){Te(H),Te(j),Te(Ae),Te(j),Te(ne),Te(Ae);let me=s.length/3,Je=_.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);le(Je[0]),le(Je[1]),le(Je[3]),le(Je[1]),le(Je[2]),le(Je[3])}function Te(H){s.push(l[H*3+0]),s.push(l[H*3+1]),s.push(l[H*3+2])}function le(H){r.push(H.x),r.push(H.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return qp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new no[s.type]().fromJSON(s)),new i(n,e.options)}},$p={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ye(r,o),new ye(a,l),new ye(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[s*3],u=e[s*3+1],g=e[s*3+2],b=e[r*3],m=e[r*3+1],x=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ye(o,1-l),new ye(c,1-d),new ye(f,1-g),new ye(b,1-x)]:[new ye(a,1-l),new ye(h,1-d),new ye(u,1-g),new ye(m,1-x)]}};function qp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var tn=class i extends Qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,f=t/l,u=[],g=[],b=[],m=[];for(let x=0;x<h;x++){let _=x*f-o;for(let A=0;A<c;A++){let S=A*d-r;g.push(S,-_,0),b.push(0,0,1),m.push(A/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<a;_++){let A=_+c*x,S=_+c*(x+1),P=_+1+c*(x+1),w=_+1+c*x;u.push(A,S,w),u.push(S,P,w)}this.setIndex(u),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(b,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ls=class i extends Qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new U,f=new U,u=[],g=[],b=[],m=[];for(let x=0;x<=n;x++){let _=[],A=x/n,S=o+A*a,P=e*Math.cos(S),w=Math.sqrt(e*e-P*P),p=0;x===0&&o===0?p=.5/t:x===n&&l===Math.PI&&(p=-.5/t);for(let v=0;v<=t;v++){let T=v/t,E=s+T*r;d.x=-w*Math.cos(E),d.y=P,d.z=w*Math.sin(E),g.push(d.x,d.y,d.z),f.copy(d).normalize(),b.push(f.x,f.y,f.z),m.push(T+p,1-A),_.push(c++)}h.push(_)}for(let x=0;x<n;x++)for(let _=0;_<t;_++){let A=h[x][_+1],S=h[x][_],P=h[x+1][_],w=h[x+1][_+1];(x!==0||o>0)&&u.push(A,S,w),(x!==n-1||l<Math.PI)&&u.push(S,P,w)}this.setIndex(u),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(b,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ds=class i extends Qt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=new U,u=new U,g=new U;for(let b=0;b<=n;b++){let m=o+b/n*a;for(let x=0;x<=s;x++){let _=x/s*r;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),c.push(u.x,u.y,u.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),g.subVectors(u,f).normalize(),h.push(g.x,g.y,g.z),d.push(x/s),d.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=s;m++){let x=(s+1)*b+m-1,_=(s+1)*(b-1)+m-1,A=(s+1)*(b-1)+m,S=(s+1)*b+m;l.push(x,_,S),l.push(_,A,S)}this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Xi=class i extends Qt{constructor(e=new Er(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new ye,h=new U,d=[],f=[],u=[],g=[];b(),this.setIndex(g),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(u,2));function b(){for(let A=0;A<t;A++)m(A);m(r===!1?t:0),_(),x()}function m(A){h=e.getPointAt(A/t,h);let S=o.normals[A],P=o.binormals[A];for(let w=0;w<=s;w++){let p=w/s*Math.PI*2,v=Math.sin(p),T=-Math.cos(p);l.x=T*S.x+v*P.x,l.y=T*S.y+v*P.y,l.z=T*S.z+v*P.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function x(){for(let A=1;A<=t;A++)for(let S=1;S<=s;S++){let P=(s+1)*(A-1)+(S-1),w=(s+1)*A+(S-1),p=(s+1)*A+S,v=(s+1)*(A-1)+S;g.push(P,w,v),g.push(w,p,v)}}function _(){for(let A=0;A<=t;A++)for(let S=0;S<=s;S++)c.x=A/t,c.y=S/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new no[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Cd(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Cd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Yt(i){let e={};for(let t=0;t<i.length;t++){let n=es(i[t]);for(let s in n)e[s]=n[s]}return e}function Cd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Af={clone:es,merge:Yt},Xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=es(e.uniforms),this.uniformsGroups=Zp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new tt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},so=class extends $n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wt=class extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qr,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pr=class extends wt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return vn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){vn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var kr=class extends Wn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qr,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=vo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ro=class extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ao=class extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function La(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ti=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oo=class extends Ti{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ic,endingEnd:ic}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sc:r=e,a=2*t-n;break;case rc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sc:o=e,l=2*n-t;break;case rc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-t)/(s-t),b=g*g,m=b*g,x=-f*m+2*f*b-f*g,_=(1+f)*m+(-1.5-2*f)*b+(-.5+f)*g+1,A=(-1-u)*m+(1.5+u)*b+.5*g,S=u*m-u*b;for(let P=0;P!==a;++P)r[P]=x*o[h+P]+_*o[c+P]+A*o[l+P]+S*o[d+P];return r}},lo=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},co=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ho=class extends Ti{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),b=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*b+o[l+m]*g;return r}let f=a*2,u=e-1;for(let g=0;g!==a;++g){let b=o[c+g],m=o[l+g],x=u*f+g*2,_=d[x],A=d[x+1],S=e*f+g*2,P=h[S],w=h[S+1],p=Jp(n,t,_,P,s);r[g]=Rf(p,b,A,w,m)}return r}};function Rf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Yp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Jp(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Rf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Yp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bs(t,this.TimeBufferType),this.values=bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bs(e.times,Array),values:bs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),La(e.settings)&&(n.settings={inTangents:bs(e.settings.inTangents,Array),outTangents:bs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ho(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case or:t=this.InterpolantFactoryMethodDiscrete;break;case Za:t=this.InterpolantFactoryMethodLinear;break;case Fa:t=this.InterpolantFactoryMethodSmooth;break;case nc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return Fa;case this.InterpolantFactoryMethodBezier:return nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;La(this.settings)&&(Id(this.settings.inTangents,e),Id(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;La(this.settings)&&(Pd(this.settings.inTangents,e),Pd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ye("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Ju(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,f=d-n,u=d+n;for(let g=0;g!==n;++g){let b=t[d+g];if(b!==t[f+g]||b!==t[u+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let u=0;u!==n;++u)t[f+u]=t[d+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,La(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Id(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Pd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=Za;var Ai=class extends mn{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=or;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};fo.prototype.ValueTypeName="color";var uo=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};uo.prototype.ValueTypeName="number";var po=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Lr=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new po(this.times,this.values,this.getValueSize(),e)}};Lr.prototype.ValueTypeName="quaternion";Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends mn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=or;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};mo.prototype.ValueTypeName="vector";var go=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cf=new go,xo=class{constructor(e){this.manager=e!==void 0?e:Cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ns=class extends kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Dr=class extends Ns{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},tc=new xt,kd=new U,Ld=new U,Nr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Si,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;kd.setFromMatrixPosition(e.matrixWorld),t.position.copy(kd),Ld.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ld),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){tc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(tc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ws||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(tc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Da=new U,Na=new Hn,Fn=new U,zr=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Da,Na,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,Fn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Da,Na,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,Fn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Mi=new U,Dd=new ye,Nd=new ye,Xt=class extends zr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xa*2*Math.atan(Math.tan(Cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z)}getViewSize(e,t){return this.getViewBounds(e,Dd,Nd),t.subVectors(Nd,Dd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var hc=class extends Nr{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0}},In=class extends Ns{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Fr=class extends zr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dc=class extends Nr{constructor(){super(new Fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ur=class extends Ns{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new dc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var vs=-90,ys=1,zs=class extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(vs,ys,e,t);s.layers=this.layers,this.add(s);let r=new Xt(vs,ys,e,t);r.layers=this.layers,this.add(r);let o=new Xt(vs,ys,e,t);o.layers=this.layers,this.add(o);let a=new Xt(vs,ys,e,t);a.layers=this.layers,this.add(a);let l=new Xt(vs,ys,e,t);l.layers=this.layers,this.add(l);let c=new Xt(vs,ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},bo=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Vc="\\[\\]\\.:\\/",Kp=new RegExp("["+Vc+"]","g"),Gc="[^"+Vc+"]",jp="[^"+Vc.replace("\\.","")+"]",e0=/((?:WC+[\/:])*)/.source.replace("WC",Gc),t0=/(WCOD+)?/.source.replace("WCOD",jp),n0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gc),i0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gc),s0=new RegExp("^"+e0+t0+n0+i0+"$"),r0=["material","materials","bones","map"],za=["__proto__","constructor","prototype"],fc=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Kp,"")}static parseTrackName(e){let t=s0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);r0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(za.includes(n)||za.includes(t.objectIndex)||za.includes(s)||za.includes(r)){Ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=fc;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xx=new Float32Array(1);var zd=new xt,Or=class{constructor(e,t,n=0,s=1/0){this.ray=new Rs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ye("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zd),this}intersectObject(e,t=!0,n=[]){return uc(e,this,n,t),n.sort(Fd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)uc(e[s],this,n,t);return n.sort(Fd),n}};function Fd(i,e){return i.distance-e.distance}function uc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)uc(r[o],e,t,!0)}}var pc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Wc(i,e,t,n){let s=a0(n);switch(t){case kc:return i*e;case So:return i*e/s.components*s.byteLength;case Eo:return i*e/s.components*s.byteLength;case Pi:return i*e*2/s.components*s.byteLength;case To:return i*e*2/s.components*s.byteLength;case Lc:return i*e*3/s.components*s.byteLength;case Ln:return i*e*4/s.components*s.byteLength;case Ao:return i*e*4/s.components*s.byteLength;case Gr:case Wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $r:case qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Co:case Po:return Math.max(i,16)*Math.max(e,8)/4;case Ro:case Io:return Math.max(i,8)*Math.max(e,8)/2;case ko:case Lo:case No:case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Do:case Zr:case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Bo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Go:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $o:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case qo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Yo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Jo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ko:case jo:case el:return Math.ceil(i/4)*Math.ceil(e/4)*16;case tl:case nl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xr:case il:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function a0(i){switch(i){case an:case Rc:return{byteLength:1,components:1};case Bs:case Cc:case kn:return{byteLength:2,components:1};case Mo:case wo:return{byteLength:2,components:4};case Pn:case _o:case gn:return{byteLength:4,components:1};case Ic:case Pc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function l0(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,f=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let d=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,d);else{f.sort(s);let u=0;for(let g=1;g<f.length;g++){let b=f[u],m=f[g];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++u,f[u]=m)}f.length=u+1;for(let g=0,b=f.length;g<b;g++){let m=f[g];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var c0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h0=`#ifdef USE_ALPHAHASH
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
#endif`,d0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m0=`#ifdef USE_AOMAP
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
#endif`,g0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x0=`#ifdef USE_BATCHING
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
#endif`,b0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M0=`#ifdef USE_IRIDESCENCE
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
#endif`,w0=`#ifdef USE_BUMPMAP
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,I0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,k0=`#define PI 3.141592653589793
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
} // validated`,L0=`vec3 transformedNormal = objectNormal;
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
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U0="gl_FragColor = linearToOutputTexel( gl_FragColor );",O0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q0=`#ifdef USE_GRADIENTMAP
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
}`,Y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,em=`#ifdef USE_ANISOTROPY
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
#endif`,tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rm=`PhysicalMaterial material;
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
#endif`,am=`uniform sampler2D dfgLUT;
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
}`,om=`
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
#endif`,lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,cm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bm=`#if defined( USE_POINTS_UV )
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
#endif`,vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_m=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mm=`#if defined( USE_MORPHCOLORS )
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
#endif`,wm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`#ifdef USE_MORPHTARGETS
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
#endif`,Em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Am=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pm=`#ifdef USE_NORMALMAP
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
#endif`,km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zm=`float getShadowMask() {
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
}`,Xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,Ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jm=`#ifdef USE_SKINNING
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
#endif`,Km=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n1=`#ifdef USE_TRANSMISSION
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
#endif`,i1=`#ifdef USE_TRANSMISSION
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c1=`uniform sampler2D t2D;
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d1=`uniform float backgroundBlurriness;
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
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p1=`#include <common>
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
}`,m1=`#if DEPTH_PACKING == 3200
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
}`,g1=`#define DISTANCE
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
}`,x1=`#define DISTANCE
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
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y1=`uniform float scale;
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
}`,_1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,w1=`uniform vec3 diffuse;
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
}`,S1=`#define LAMBERT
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
}`,E1=`#define LAMBERT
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
}`,T1=`#define MATCAP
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
}`,A1=`#define MATCAP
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
}`,R1=`#define NORMAL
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
}`,C1=`#define NORMAL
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
}`,I1=`#define PHONG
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
}`,P1=`#define PHONG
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
}`,k1=`#define STANDARD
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
}`,L1=`#define STANDARD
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
}`,D1=`#define TOON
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
}`,N1=`#define TOON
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
}`,z1=`uniform float size;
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
}`,F1=`uniform vec3 diffuse;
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
}`,U1=`#include <common>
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
}`,O1=`uniform vec3 color;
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
}`,B1=`uniform float rotation;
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
}`,H1=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:c0,alphahash_pars_fragment:h0,alphamap_fragment:d0,alphamap_pars_fragment:f0,alphatest_fragment:u0,alphatest_pars_fragment:p0,aomap_fragment:m0,aomap_pars_fragment:g0,batching_pars_vertex:x0,batching_vertex:b0,begin_vertex:v0,beginnormal_vertex:y0,bsdfs:_0,iridescence_fragment:M0,bumpmap_pars_fragment:w0,clipping_planes_fragment:S0,clipping_planes_pars_fragment:E0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:A0,color_fragment:R0,color_pars_fragment:C0,color_pars_vertex:I0,color_vertex:P0,common:k0,defaultnormal_vertex:L0,displacementmap_pars_vertex:D0,displacementmap_vertex:N0,emissivemap_fragment:z0,emissivemap_pars_fragment:F0,colorspace_fragment:U0,colorspace_pars_fragment:O0,envmap_fragment:B0,envmap_common_pars_fragment:H0,envmap_pars_fragment:V0,envmap_pars_vertex:G0,envmap_physical_pars_fragment:em,envmap_vertex:W0,fog_vertex:$0,fog_pars_vertex:q0,fog_fragment:Z0,fog_pars_fragment:X0,gradientmap_pars_fragment:Q0,lightmap_pars_fragment:Y0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:K0,lights_pars_begin:j0,lights_toon_fragment:tm,lights_toon_pars_fragment:nm,lights_phong_fragment:im,lights_phong_pars_fragment:sm,lights_physical_fragment:rm,lights_physical_pars_fragment:am,lights_fragment_begin:om,lights_fragment_maps:lm,lights_fragment_end:cm,lightprobes_pars_fragment:hm,logdepthbuf_fragment:dm,logdepthbuf_pars_fragment:fm,logdepthbuf_pars_vertex:um,logdepthbuf_vertex:pm,map_fragment:mm,map_pars_fragment:gm,map_particle_fragment:xm,map_particle_pars_fragment:bm,metalnessmap_fragment:vm,metalnessmap_pars_fragment:ym,morphinstance_vertex:_m,morphcolor_vertex:Mm,morphnormal_vertex:wm,morphtarget_pars_vertex:Sm,morphtarget_vertex:Em,normal_fragment_begin:Tm,normal_fragment_maps:Am,normal_pars_fragment:Rm,normal_pars_vertex:Cm,normal_vertex:Im,normalmap_pars_fragment:Pm,clearcoat_normal_fragment_begin:km,clearcoat_normal_fragment_maps:Lm,clearcoat_pars_fragment:Dm,iridescence_pars_fragment:Nm,opaque_fragment:zm,packing:Fm,premultiplied_alpha_fragment:Um,project_vertex:Om,dithering_fragment:Bm,dithering_pars_fragment:Hm,roughnessmap_fragment:Vm,roughnessmap_pars_fragment:Gm,shadowmap_pars_fragment:Wm,shadowmap_pars_vertex:$m,shadowmap_vertex:qm,shadowmask_pars_fragment:Zm,skinbase_vertex:Xm,skinning_pars_vertex:Qm,skinning_vertex:Ym,skinnormal_vertex:Jm,specularmap_fragment:Km,specularmap_pars_fragment:jm,tonemapping_fragment:e1,tonemapping_pars_fragment:t1,transmission_fragment:n1,transmission_pars_fragment:i1,uv_pars_fragment:s1,uv_pars_vertex:r1,uv_vertex:a1,worldpos_vertex:o1,background_vert:l1,background_frag:c1,backgroundCube_vert:h1,backgroundCube_frag:d1,cube_vert:f1,cube_frag:u1,depth_vert:p1,depth_frag:m1,distance_vert:g1,distance_frag:x1,equirect_vert:b1,equirect_frag:v1,linedashed_vert:y1,linedashed_frag:_1,meshbasic_vert:M1,meshbasic_frag:w1,meshlambert_vert:S1,meshlambert_frag:E1,meshmatcap_vert:T1,meshmatcap_frag:A1,meshnormal_vert:R1,meshnormal_frag:C1,meshphong_vert:I1,meshphong_frag:P1,meshphysical_vert:k1,meshphysical_frag:L1,meshtoon_vert:D1,meshtoon_frag:N1,points_vert:z1,points_frag:F1,shadow_vert:U1,shadow_frag:O1,sprite_vert:B1,sprite_frag:H1},Kr=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new br(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rn(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:Yi});r.uniforms.tEquirect.value=t;let o=new Ct(s,r),a=t.minFilter;return t.minFilter===Ki&&(t.minFilter=jt),new zs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ol=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new zs(1,10,null),this._boxMesh=new Ct(new rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ci||e.mapping===Ii?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=If(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=If(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ll(i,e,t){return new Kr(i,{minFilter:Ki,generateMipmaps:e,type:kn,colorSpace:lr,depthBuffer:t})}function Ws(i,e,t){return new $n({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:Vt,blending:Yi,depthTest:!1,depthWrite:!1})}function If(i){return Ws(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pf(i){return Ws(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var V1=256,kf=256,G1=512,Zc=class{constructor(e){this._cubeMapGenerator=new ol(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(sl(6/r),16),V1),a=Math.min(2*o,kf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ll(o,!1,!1),n.texture.minFilter=jt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=W1());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ci||e.mapping===Ii?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sl(s),kf),G1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ll(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function W1(){return Ws("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var De={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Qn={basic:{uniforms:Yt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:Yt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:Yt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:Yt([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:Yt([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new tt(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:Yt([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:Yt([De.points,De.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:Yt([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:Yt([De.common,De.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:Yt([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:Yt([De.sprite,De.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:Yt([De.common,De.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:Yt([De.lights,De.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Qn.physical={uniforms:Yt([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var rl={r:0,b:0,g:0},$1=new xt,Kf=new nt;Kf.set(-1,0,0,0,1,0,0,0,1);function q1(i,e,t,n,s,r){let o=new tt(0),a=s===!0?0:1,l,c,h=null,d=0,f=null,u=new WeakMap,g=null;function b(P){let w=P.isScene===!0?P.background:null;if(w&&w.isTexture){let p=w.mapping;(p===ci||p===Ii||p===Hr||p===Vr)&&P.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(P):w=e.get(w)}return w}function m(P){let w=P.background,p=u.get(P);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},u.set(P,p));let v=P.backgroundBlurriness;if(p.texture!==w||p.version!==w.pmremVersion||p.blurriness!==v){let T=w.image;if(!(T&&(w.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;g===null&&(g=new Zc(i)),p.renderTarget=g.fromTexture(w,v,p.renderTarget),p.texture!==w&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),w.addEventListener("dispose",p.onTextureDispose),p.texture=w),p.version=w.pmremVersion,p.blurriness=v}return p.renderTarget.texture}function x(P){let w=!1,p=b(P);p===null?A(o,a):p&&p.isColor&&(A(p,1),w=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(P,w){let p=b(w);p&&p.isCubeTexture?(c===void 0&&(c=new Ct(new rn(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:es(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($1.makeRotationFromEuler(w.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kf),c.material.toneMapped=ft.getTransfer(p.colorSpace)!==gt,(h!==p||d!==p.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,f=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Ct(new tn(2,2),new $n({name:"BackgroundMaterial",uniforms:es(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ft.getTransfer(p.colorSpace)!==gt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,d=p.version,f=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function A(P,w){P.getRGB(rl,Hc(i)),t.buffers.color.setClear(rl.r,rl.g,rl.b,w,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(P,w=1){o.set(P),a=w,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(P){a=P,A(o,a)},render:x,addToRenderList:_,dispose:S}}function Z1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(C,L,k,O,B){let Z=!1,z=d(C,O,k,L);r!==z&&(r=z,c(r.object)),Z=u(C,O,k,B),Z&&g(C,O,k,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,S(C,L,k,O),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function d(C,L,k,O){let B=O.wireframe===!0,Z=n[L.id];Z===void 0&&(Z={},n[L.id]=Z);let z=C.isInstancedMesh===!0?C.id:0,Q=Z[z];Q===void 0&&(Q={},Z[z]=Q);let $=Q[k.id];$===void 0&&($={},Q[k.id]=$);let se=$[B];return se===void 0&&(se=f(l()),$[B]=se),se}function f(C){let L=[],k=[],O=[];for(let B=0;B<t;B++)L[B]=0,k[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:O,object:C,attributes:{},index:null}}function u(C,L,k,O){let B=r.attributes,Z=L.attributes,z=0,Q=k.getAttributes();for(let $ in Q)if(Q[$].location>=0){let pe=B[$],Re=Z[$];if(Re===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(Re=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(Re=C.instanceColor)),pe===void 0||pe.attribute!==Re||Re&&pe.data!==Re.data)return!0;z++}return r.attributesNum!==z||r.index!==O}function g(C,L,k,O){let B={},Z=L.attributes,z=0,Q=k.getAttributes();for(let $ in Q)if(Q[$].location>=0){let pe=Z[$];pe===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(pe=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(pe=C.instanceColor));let Re={};Re.attribute=pe,pe&&pe.data&&(Re.data=pe.data),B[$]=Re,z++}r.attributes=B,r.attributesNum=z,r.index=O}function b(){let C=r.newAttributes;for(let L=0,k=C.length;L<k;L++)C[L]=0}function m(C){x(C,0)}function x(C,L){let k=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;k[C]=1,O[C]===0&&(i.enableVertexAttribArray(C),O[C]=1),B[C]!==L&&(i.vertexAttribDivisor(C,L),B[C]=L)}function _(){let C=r.newAttributes,L=r.enabledAttributes;for(let k=0,O=L.length;k<O;k++)L[k]!==C[k]&&(i.disableVertexAttribArray(k),L[k]=0)}function A(C,L,k,O,B,Z,z){z===!0?i.vertexAttribIPointer(C,L,k,B,Z):i.vertexAttribPointer(C,L,k,O,B,Z)}function S(C,L,k,O){b();let B=O.attributes,Z=k.getAttributes(),z=L.defaultAttributeValues;for(let Q in Z){let $=Z[Q];if($.location>=0){let se=B[Q];if(se===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(se=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(se=C.instanceColor)),se!==void 0){let pe=se.normalized,Re=se.itemSize,Be=e.get(se);if(Be===void 0)continue;let J=Be.buffer,ve=Be.type,ze=Be.bytesPerElement,Oe=ve===i.INT||ve===i.UNSIGNED_INT||se.gpuType===_o;if(se.isInterleavedBufferAttribute){let V=se.data,K=V.isInterleavedBuffer===!0?V.stride:V.itemSize,Ie=se.offset;if(V.isInstancedInterleavedBuffer||V.isInstancedBufferAttribute){for(let xe=0;xe<$.locationSize;xe++)x($.location+xe,V.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let xe=0;xe<$.locationSize;xe++)m($.location+xe);i.bindBuffer(i.ARRAY_BUFFER,J);for(let xe=0;xe<$.locationSize;xe++)A($.location+xe,Re/$.locationSize,ve,pe,K*ze,(Ie+Re/$.locationSize*xe)*ze,Oe)}else{if(se.isInstancedBufferAttribute){for(let V=0;V<$.locationSize;V++)x($.location+V,se.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let V=0;V<$.locationSize;V++)m($.location+V);i.bindBuffer(i.ARRAY_BUFFER,J);for(let V=0;V<$.locationSize;V++)A($.location+V,Re/$.locationSize,ve,pe,Re*ze,Re/$.locationSize*V*ze,Oe)}}else if(z!==void 0){let pe=z[Q];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv($.location,pe);break;case 3:i.vertexAttrib3fv($.location,pe);break;case 4:i.vertexAttrib4fv($.location,pe);break;default:i.vertexAttrib1fv($.location,pe)}}}}_()}function P(){T();for(let C in n){let L=n[C];for(let k in L){let O=L[k];for(let B in O){let Z=O[B];for(let z in Z)h(Z[z].object),delete Z[z];delete O[B]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;let L=n[C.id];for(let k in L){let O=L[k];for(let B in O){let Z=O[B];for(let z in Z)h(Z[z].object),delete Z[z];delete O[B]}}delete n[C.id]}function p(C){for(let L in n){let k=n[L];for(let O in k){let B=k[O];if(B[C.id]===void 0)continue;let Z=B[C.id];for(let z in Z)h(Z[z].object),delete Z[z];delete B[C.id]}}}function v(C){for(let L in n){let k=n[L],O=C.isInstancedMesh===!0?C.id:0,B=k[O];if(B!==void 0){for(let Z in B){let z=B[Z];for(let Q in z)h(z[Q].object),delete z[Q];delete B[Z]}delete k[O],Object.keys(k).length===0&&delete n[L]}}}function T(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfObject:v,releaseStatesOfProgram:p,initAttributes:b,enableAttribute:m,disableUnusedAttributes:_}}function X1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Q1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==Ln&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let v=p===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==an&&p!==gn&&!v&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:S,maxSamples:P,samples:w}}function Y1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Rn,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,b=d.clipIntersection,m=d.clipShadows,x=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,A=_*4,S=x.clippingState||null;l.value=S,S=h(g,f,A,u);for(let P=0;P!==A;++P)S[P]=t[P];x.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,u,g){let b=d!==null?d.length:0,m=null;if(b!==0){if(m=l.value,g!==!0||m===null){let x=u+b*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<x)&&(m=new Float32Array(x));for(let A=0,S=u;A!==b;++A,S+=4)o.copy(d[A]).applyMatrix4(_,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var Lf=256,J1=3,K1=20,jf=256,eu=16,j1=3,eg=new U,tg=new tt,Gs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ol(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=eg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(tg));let m=new zs(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=g,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Lf,sl(e))}_fromTexture(e,t){e.mapping===ci||e.mapping===Ii?this._setSize(e.image.length===0?Lf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ll(e,!1,!1),n=Math.log2(e)-J1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ll(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ng(),this._integrationMaterial=ig());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/eu);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-j1)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(jf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function ng(){return Ws("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jf}u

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
	`)}function ig(){return Ws("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:eu}},`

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
	`)}function sg(){return Ws("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${K1}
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
	`)}function rg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===Hr||u===Vr)if(e.has(f)){let g=e.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let b=new Kr(g.height);return b.fromEquirectangularTexture(i,f),e.set(f,b),f.addEventListener("dispose",c),a(b.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,g=u===Hr||u===Vr,b=u===ci||u===Ii;if(g||b){let m=t.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new Gs(i)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return g&&_&&_.height>0||b&&_&&l(_)?(n===null&&(n=new Gs(i)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,u){return u===Hr?f.mapping=ci:u===Vr&&(f.mapping=Ii),f}function l(f){let u=0,g=6;for(let b=0;b<g;b++)f[b]!==void 0&&u++;return u===g}function c(f){let u=f.target;u.removeEventListener("dispose",c);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function ag(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&vn("WebGLRenderer: "+n+" extension not supported."),s}}}function og(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let b=r.get(g);b&&(e.remove(b),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),t.memory.geometries++),b}function h(g){let b=g.attributes;for(let m in b)e.update(b[m],i.ARRAY_BUFFER)}function d(g){let b=g.index,m=g.attributes.position,x=0;if(m===void 0)return;let _=b!==null?b.count:m.count-1,A=m.count>=65535?pr:ur,S=new A(Math.ceil(_/3)*6,1),P=S.array;if(b!==null){let p=b.array;x=b.version;for(let v=0,T=0;v<_;v+=3){let E=p[v+0],C=p[v+1],L=p[v+2];P[T++]=E,P[T++]=C,P[T++]=C,P[T++]=L,P[T++]=L,P[T++]=E}}else{x=m.version;for(let p=0,v=0;p<_;p+=3){let T=p+0,E=p+1,C=p+2;P[v++]=T,P[v++]=E,P[v++]=E,P[v++]=C,P[v++]=C,P[v++]=T}}S.version=x;let w=r.get(g);w&&e.remove(w),r.set(g,S)}function f(g){let b=r.get(g);if(b){let m=g.index;m!==null&&b.version<m.version&&d(g)}else d(g);return r.get(g)}function u(){for(let g in s){let b=s[g].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function lg(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,d*o,u),t.update(f,n,u))}function h(d,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let b=0;for(let m=0;m<u;m++)b+=f[m];t.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function cg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ye("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function hg(i,e,t){let n=new WeakMap,s=new Mt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let T=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],A=0;u===!0&&(A=1),g===!0&&(A=2),b===!0&&(A=3);let S=a.attributes.position.count*A,P=1;S>e.maxTextureSize&&(P=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let w=new Float32Array(S*P*4*d),p=new dr(w,S,P,d);p.type=gn,p.needsUpdate=!0;let v=A*4;for(let E=0;E<d;E++){let C=m[E],L=x[E],k=_[E],O=S*P*4*E;for(let B=0;B<C.count;B++){let Z=B*v;u===!0&&(s.fromBufferAttribute(C,B),w[O+Z+0]=s.x,w[O+Z+1]=s.y,w[O+Z+2]=s.z,w[O+Z+3]=0),g===!0&&(s.fromBufferAttribute(L,B),w[O+Z+4]=s.x,w[O+Z+5]=s.y,w[O+Z+6]=s.z,w[O+Z+7]=0),b===!0&&(s.fromBufferAttribute(k,B),w[O+Z+8]=s.x,w[O+Z+9]=s.y,w[O+Z+10]=s.z,w[O+Z+11]=k.itemSize===4?s.w:1)}}f={count:d,texture:p,size:new ye(S,P)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let u=0;for(let b=0;b<c.length;b++)u+=c[b];let g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function dg(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,f=e.get(c,d);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var fg={[yc]:"LINEAR_TONE_MAPPING",[_c]:"REINHARD_TONE_MAPPING",[Mc]:"CINEON_TONE_MAPPING",[Br]:"ACES_FILMIC_TONE_MAPPING",[Sc]:"AGX_TONE_MAPPING",[Ec]:"NEUTRAL_TONE_MAPPING",[wc]:"CUSTOM_TONE_MAPPING"};function ug(i,e,t,n,s,r){let o=new un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Qt;h.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _t([0,2,0,0,2,0],2));let d=new so({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ct(h,d),u=new Fr(-1,1,1,-1,0,1),g=null,b=null,m=!1,x,_=null,A=[],S=!1,P=performance.now();this.setSize=function(w,p){o.setSize(w,p),a!==null&&a.setSize(w,p),l!==null&&l.setSize(w,p);for(let v=0;v<A.length;v++){let T=A[v];T.setSize&&T.setSize(w,p)}},this.setEffects=function(w){A=w,S=A.length>0&&A[0].isRenderPass===!0;let p=o.width,v=o.height;A.length>0&&a===null&&(a=new un(p,v,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new un(p,v,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&A.some(E=>E.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new li(p,v),r===!0&&(c.format=Zn,c.type=ji)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let E=0;E<A.length;E++){let C=A[E];C.setSize&&C.setSize(p,v),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,p){if(m||w.toneMapping===qn&&A.length===0)return!1;if(_=p,p!==null){let v=p.width,T=p.height;(o.width!==v||o.height!==T)&&this.setSize(v,T)}return S===!1&&w.setRenderTarget(o),x=w.toneMapping,w.toneMapping=qn,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=x,m=!0;let p=performance.now(),v=(p-P)/1e3;P=p;let T=o,E=a;for(let C=0;C<A.length;C++){let L=A[C];L.enabled!==!1&&(L.render(w,E,T,v),L.needsSwap!==!1&&(T=E,E=E===a?l:a))}if(g!==w.outputColorSpace||b!==w.toneMapping){g=w.outputColorSpace,b=w.toneMapping,d.defines={},ft.getTransfer(g)===gt&&(d.defines.SRGB_TRANSFER="");let C=fg[b];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=T.texture,w.setRenderTarget(_),w.render(f,u),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var tu=new en,nu=new li(1,1),iu=new vr(1),su=new dr,ru=new Ja,au=new br,Df=[],Nf=[],zf=new Float32Array(16),Ff=new Float32Array(9),Uf=new Float32Array(4);function $s(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Df[s];if(r===void 0&&(r=new Float32Array(s),Df[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function hl(i,e){let t=Nf[e];t===void 0&&(t=new Int32Array(e),Nf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function pg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function bg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Nt(t,n))return;Uf.set(n),i.uniformMatrix2fv(this.addr,!1,Uf),zt(t,n)}}function vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Nt(t,n))return;Ff.set(n),i.uniformMatrix3fv(this.addr,!1,Ff),zt(t,n)}}function yg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Nt(t,n))return;zf.set(n),i.uniformMatrix4fv(this.addr,!1,zf),zt(t,n)}}function _g(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function Eg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function dl(i){return i.version===0&&(i.compareFunction=zc,i.needsUpdate=!0),i}function Cg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=dl(nu):r=tu,t.setTexture2D(e||r,s)}function Ig(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ru,s)}function Pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=dl(iu):r=au,t.setTextureCube(e||r,s)}function kg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||su,s)}function Lg(i){switch(i){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return xg;case 35674:return bg;case 35675:return vg;case 35676:return yg;case 5124:case 35670:return _g;case 35667:case 35671:return Mg;case 35668:case 35672:return wg;case 35669:case 35673:return Sg;case 5125:return Eg;case 36294:return Tg;case 36295:return Ag;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return kg}}function Dg(i,e){i.uniform1fv(this.addr,e)}function Ng(i,e){let t=$s(e,this.size,2);i.uniform2fv(this.addr,t)}function zg(i,e){let t=$s(e,this.size,3);i.uniform3fv(this.addr,t)}function Fg(i,e){let t=$s(e,this.size,4);i.uniform4fv(this.addr,t)}function Ug(i,e){let t=$s(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Og(i,e){let t=$s(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Bg(i,e){let t=$s(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Hg(i,e){i.uniform1iv(this.addr,e)}function Vg(i,e){i.uniform2iv(this.addr,e)}function Gg(i,e){i.uniform3iv(this.addr,e)}function Wg(i,e){i.uniform4iv(this.addr,e)}function $g(i,e){i.uniform1uiv(this.addr,e)}function qg(i,e){i.uniform2uiv(this.addr,e)}function Zg(i,e){i.uniform3uiv(this.addr,e)}function Xg(i,e){i.uniform4uiv(this.addr,e)}function Qg(i,e,t){let n=this.cache,s=e.length,r=hl(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=dl(nu):o=tu;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Yg(i,e,t){let n=this.cache,s=e.length,r=hl(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ru,r[o])}function Jg(i,e,t){let n=this.cache,s=e.length,r=hl(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=dl(iu):o=au;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Kg(i,e,t){let n=this.cache,s=e.length,r=hl(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||su,r[o])}function jg(i){switch(i){case 5126:return Dg;case 35664:return Ng;case 35665:return zg;case 35666:return Fg;case 35674:return Ug;case 35675:return Og;case 35676:return Bg;case 5124:case 35670:return Hg;case 35667:case 35671:return Vg;case 35668:case 35672:return Gg;case 35669:case 35673:return Wg;case 5125:return $g;case 36294:return qg;case 36295:return Zg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Kg}}var Xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lg(t.type)}},Qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jg(t.type)}},Yc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},$c=/(\w+)(\])?(\[|\.)?/g;function Of(i,e){i.seq.push(e),i.map[e.id]=e}function e2(i,e,t){let n=i.name,s=n.length;for($c.lastIndex=0;;){let r=$c.exec(n),o=$c.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Of(t,c===void 0?new Xc(a,i,e):new Qc(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Yc(a),Of(t,d)),t=d}}}var Vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);e2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Bf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var t2=37297,n2=0;function i2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Hf=new nt;function s2(i){ft._getMatrix(Hf,ft.workingColorSpace,i);let e=`mat3( ${Hf.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case cr:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+i2(i.getShaderSource(e),a)}else return r}function r2(i,e){let t=s2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var a2={[yc]:"Linear",[_c]:"Reinhard",[Mc]:"Cineon",[Br]:"ACESFilmic",[Sc]:"AgX",[Ec]:"Neutral",[wc]:"Custom"};function o2(i,e){let t=a2[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var al=new U;function l2(){ft.getLuminanceCoefficients(al);let i=al.x.toFixed(4),e=al.y.toFixed(4),t=al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jr).join(`
`)}function h2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function d2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Jr(i){return i!==""}function Gf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var f2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jc(i){return i.replace(f2,u2)}function u2(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Jc(t)}var p2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(i){return i.replace(p2,m2)}function m2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var g2={[Qi]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function x2(i){return g2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var b2={[Ii]:"ENVMAP_MODE_REFRACTION"};function v2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":b2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var y2={[vo]:"ENVMAP_BLENDING_MULTIPLY",[af]:"ENVMAP_BLENDING_MIX",[of]:"ENVMAP_BLENDING_ADD"};function _2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":y2[i.combine]||"ENVMAP_BLENDING_NONE"}function M2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=x2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=v2(t),d=_2(t),f=c2(t),u=h2(r),g=s.createProgram(),b,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Jr).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Jr).join(`
`),m.length>0&&(m+=`
`)):(b=[qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),m=[qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?lt.tonemapping_pars_fragment:"",t.toneMapping!==qn?o2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,r2("linearToOutputTexel",t.outputColorSpace),l2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Jr).join(`
`)),o=Jc(o),o=Gf(o,t),o=Wf(o,t),a=Jc(a),a=Gf(a,t),a=Wf(a,t),o=$f(o),a=$f(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===Fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=x+b+o,A=x+m+a,S=Bf(s,s.VERTEX_SHADER,_),P=Bf(s,s.FRAGMENT_SHADER,A);s.attachShader(g,S),s.attachShader(g,P),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(E){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(S)||"",k=s.getShaderInfoLog(P)||"",O=C.trim(),B=L.trim(),Z=k.trim(),z=!0,Q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,P);else{let $=Vf(s,S,"vertex"),se=Vf(s,P,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+$+`
`+se)}else O!==""?je("WebGLProgram: Program Info Log:",O):(B===""||Z==="")&&(Q=!1);Q&&(E.diagnostics={runnable:z,programLog:O,vertexShader:{log:B,prefix:b},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(S),s.deleteShader(P),p=new Vs(s,g),v=d2(s,g)}let p;this.getUniforms=function(){return p===void 0&&w(this),p};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(g,t2)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=n2++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=P,this}var w2=0,Kc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new jc(e),t.set(e,n)),n}},jc=class{constructor(e){this.id=w2++,this.code=e,this.usedTimes=0}};function S2(i){return i===Pi||i===Zr||i===Xr}function E2(i,e,t,n,s,r){let o=new Ts,a=new Kc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(p){return l.add(p),p===0?"uv":`uv${p}`}function g(p,v,T,E,C,L){let k=E.fog,O=C.geometry,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?E.environment:null,Z=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=e.get(p.envMap||B,Z),Q=f[p.type],$=n.precision;p.precision!==null&&($=n.getMaxPrecision(p.precision),$!==p.precision&&je("WebGLProgram.getParameters:",p.precision,"not supported, using",$,"instead."));let se=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,pe=se!==void 0?se.length:0,Re=0;O.morphAttributes.position!==void 0&&(Re=1),O.morphAttributes.normal!==void 0&&(Re=2),O.morphAttributes.color!==void 0&&(Re=3);let Be,J,ve,ze;if(Q){let Le=Qn[Q];Be=Le.vertexShader,J=Le.fragmentShader}else{Be=p.vertexShader,J=p.fragmentShader;let Le=a.getVertexShaderStage(p),ot=a.getFragmentShaderStage(p);a.update(p,Le,ot),ve=Le.id,ze=ot.id}let Oe=i.getRenderTarget(),V=i.state.buffers.depth.getReversed(),K=C.isInstancedMesh===!0,Ie=C.isBatchedMesh===!0,xe=!!p.map,Te=!!p.matcap,le=!!z,H=le&&z.isPMREMTexture===!0,j=!!p.aoMap,ne=!!p.lightMap,Ae=!!p.bumpMap&&p.wireframe===!1,me=!!p.normalMap,Je=!!p.displacementMap,We=!!p.emissiveMap,N=!!p.metalnessMap,W=!!p.roughnessMap,te=p.anisotropy>0,I=p.clearcoat>0,$e=p.diffuseRoughness>0,Fe=p.dispersion>0,Pe=p.retroreflectivity>0,re=p.iridescence>0,it=p.sheen>0,qe=p.transmission>0,Ue=te&&!!p.anisotropyMap,R=I&&!!p.clearcoatMap,y=I&&!!p.clearcoatNormalMap,G=I&&!!p.clearcoatRoughnessMap,he=$e&&!!p.diffuseRoughnessMap,ce=re&&!!p.iridescenceMap,_e=re&&!!p.iridescenceThicknessMap,we=it&&!!p.sheenColorMap,ie=it&&!!p.sheenRoughnessMap,ae=!!p.specularMap,Me=!!p.specularColorMap,He=!!p.specularIntensityMap,D=qe&&!!p.transmissionMap,ee=qe&&!!p.thicknessMap,de=!!p.gradientMap,ge=!!p.alphaMap,Ce=p.alphaTest>0,ke=!!p.alphaHash,Ke=!!p.extensions,fe=qn;p.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(fe=i.toneMapping);let rt=H?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Xe={shaderID:Q,shaderType:p.type,shaderName:p.name,vertexShader:Be,fragmentShader:J,defines:p.defines,customVertexShaderID:ve,customFragmentShaderID:ze,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:$,batching:Ie,batchingColor:Ie&&C._colorsTexture!==null,instancing:K,instancingColor:K&&C.instanceColor!==null,instancingMorph:K&&C.morphTexture!==null,outputColorSpace:Oe===null?i.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:xe,matcap:Te,envMap:le,envMapMode:le&&z.mapping,envMapPMREM:H,envMapMaxLod:H?rt.length-1:null,envMapSize:H?rt[0].width:null,aoMap:j,lightMap:ne,bumpMap:Ae,normalMap:me,displacementMap:Je,emissiveMap:We,normalMapObjectSpace:me&&p.normalMapType===hf,normalMapTangentSpace:me&&p.normalMapType===Qr,packedNormalMap:me&&p.normalMapType===Qr&&S2(p.normalMap.format),metalnessMap:N,roughnessMap:W,anisotropy:te,anisotropyMap:Ue,clearcoat:I,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:G,diffuseRoughness:$e,diffuseRoughnessMap:he,dispersion:Fe,retroreflection:Pe,iridescence:re,iridescenceMap:ce,iridescenceThicknessMap:_e,sheen:it,sheenColorMap:we,sheenRoughnessMap:ie,specularMap:ae,specularColorMap:Me,specularIntensityMap:He,transmission:qe,transmissionMap:D,thicknessMap:ee,gradientMap:de,opaque:p.transparent===!1&&p.blending===Us&&p.alphaToCoverage===!1,alphaMap:ge,alphaTest:Ce,alphaHash:ke,combine:p.combine,mapUv:xe&&u(p.map.channel),aoMapUv:j&&u(p.aoMap.channel),lightMapUv:ne&&u(p.lightMap.channel),bumpMapUv:Ae&&u(p.bumpMap.channel),normalMapUv:me&&u(p.normalMap.channel),displacementMapUv:Je&&u(p.displacementMap.channel),emissiveMapUv:We&&u(p.emissiveMap.channel),metalnessMapUv:N&&u(p.metalnessMap.channel),roughnessMapUv:W&&u(p.roughnessMap.channel),anisotropyMapUv:Ue&&u(p.anisotropyMap.channel),clearcoatMapUv:R&&u(p.clearcoatMap.channel),clearcoatNormalMapUv:y&&u(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&u(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&u(p.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&u(p.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&u(p.iridescenceThicknessMap.channel),sheenColorMapUv:we&&u(p.sheenColorMap.channel),sheenRoughnessMapUv:ie&&u(p.sheenRoughnessMap.channel),specularMapUv:ae&&u(p.specularMap.channel),specularColorMapUv:Me&&u(p.specularColorMap.channel),specularIntensityMapUv:He&&u(p.specularIntensityMap.channel),transmissionMapUv:D&&u(p.transmissionMap.channel),thicknessMapUv:ee&&u(p.thicknessMap.channel),alphaMapUv:ge&&u(p.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(me||te),vertexNormals:!!O.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!O.attributes.uv&&(xe||ge),fog:!!k,useFog:p.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||O.attributes.normal===void 0&&me===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:V,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Re,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:xe&&p.map.isVideoTexture===!0&&ft.getTransfer(p.map.colorSpace)===gt,decodeVideoTextureEmissive:We&&p.emissiveMap.isVideoTexture===!0&&ft.getTransfer(p.emissiveMap.colorSpace)===gt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===yn,flipSided:p.side===Vt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ke&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&p.extensions.multiDraw===!0||Ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function b(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let T in p.defines)v.push(T),v.push(p.defines[T]);return p.isRawShaderMaterial===!1&&(m(v,p),x(v,p)),v.push(p.customProgramCacheKey),v.join()}function m(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapPMREM),p.push(v.envMapMaxLod),p.push(v.envMapSize),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.diffuseRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.numSunLights),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numSunLightShadows),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbeGrids),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function x(p,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function _(p){let v=f[p.type],T;if(v){let E=Qn[v];T=Af.clone(E.uniforms)}else T=p.uniforms;return T}function A(p,v){let T=h.get(v);return T!==void 0?++T.usedTimes:(T=new M2(i,v,p,s),c.push(T),h.set(v,T)),T}function S(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function P(p){a.remove(p)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:_,acquireProgram:A,releaseProgram:S,releaseShaderCache:P,programs:c,dispose:w}}function T2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function A2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Zf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,g,b,m,x){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:u,material:g,materialVariant:o(f),groupOrder:b,renderOrder:f.renderOrder,z:m,group:x},i[e]=_):(_.id=f.id,_.object=f,_.geometry=u,_.material=g,_.materialVariant=o(f),_.groupOrder=b,_.renderOrder=f.renderOrder,_.z=m,_.group=x),e++,_}function l(f,u,g,b,m,x,_){_.reversedDepth===!0&&(m=-m);let A=a(f,u,g,b,m,x);g.transmission>0?n.push(A):g.transparent===!0?s.push(A):t.push(A)}function c(f,u,g,b,m,x){let _=a(f,u,g,b,m,x);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function h(f,u){t.length>1&&t.sort(f||A2),n.length>1&&n.sort(u||Zf),s.length>1&&s.sort(u||Zf)}function d(){for(let f=e,u=i.length;f<u;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function R2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Xf,i.set(n,[o])):s>=r.length?(o=new Xf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function C2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new tt};break;case"SpotLight":t={position:new U,direction:new U,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function I2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var P2=0;function k2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function L2(i){let e=new C2,t=I2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new xt,o=new xt;function a(c){let h=0,d=0,f=0,u=0,g=0,b=0,m=0,x=0,_=0,A=0,S=0,P=0,w=0,p=0,v=0,T=0;c.sort(k2);for(let C=0,L=c.length;C<L;C++){let k=c[C],O=k.color,B=k.intensity,Z=k.distance,z=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Pi?z=k.shadow.map.texture:z=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=O.r*B,d+=O.g*B,f+=O.b*B;else if(k.isSunLight){let Q=e.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let $=k.shadow,se=t.get(k);se.shadowIntensity=$.intensity,se.shadowBias=$.bias,se.shadowNormalBias=$.normalBias,se.shadowRadius=$.radius,se.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[g]=se,n.sunShadowMap[g]=z;let pe=$.getViewportCount();for(let Re=0;Re<pe;Re++)n.sunShadowMatrix[b+Re]=$.getMatrix(Re),n.sunShadowCascade[b+Re]=$._cascadeData[Re];b+=pe,g++}n.sun[u]=Q,u++}else if(k.isDirectionalLight){let Q=e.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let $=k.shadow,se=t.get(k);se.shadowIntensity=$.intensity,se.shadowBias=$.bias,se.shadowNormalBias=$.normalBias,se.shadowRadius=$.radius,se.shadowMapSize=$.mapSize,n.directionalShadow[m]=se,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=k.shadow.matrix,P++}n.directional[m]=Q,m++}else if(k.isSpotLight){let Q=e.get(k);Q.position.setFromMatrixPosition(k.matrixWorld),Q.color.copy(O).multiplyScalar(B),Q.distance=Z,Q.coneCos=Math.cos(k.angle),Q.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),Q.decay=k.decay,n.spot[_]=Q;let $=k.shadow;if(k.map&&(n.spotLightMap[v]=k.map,v++,$.updateMatrices(k),k.castShadow&&T++),n.spotLightMatrix[_]=$.matrix,k.castShadow){let se=t.get(k);se.shadowIntensity=$.intensity,se.shadowBias=$.bias,se.shadowNormalBias=$.normalBias,se.shadowRadius=$.radius,se.shadowMapSize=$.mapSize,n.spotShadow[_]=se,n.spotShadowMap[_]=z,p++}_++}else if(k.isRectAreaLight){let Q=e.get(k);Q.color.copy(O).multiplyScalar(B),Q.halfWidth.set(k.width*.5,0,0),Q.halfHeight.set(0,k.height*.5,0),n.rectArea[A]=Q,A++}else if(k.isPointLight){let Q=e.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),Q.distance=k.distance,Q.decay=k.decay,k.castShadow){let $=k.shadow,se=t.get(k);se.shadowIntensity=$.intensity,se.shadowBias=$.bias,se.shadowNormalBias=$.normalBias,se.shadowRadius=$.radius,se.shadowMapSize=$.mapSize,se.shadowCameraNear=$.camera.near,se.shadowCameraFar=$.camera.far,n.pointShadow[x]=se,n.pointShadowMap[x]=z,n.pointShadowMatrix[x]=k.shadow.matrix,w++}n.point[x]=Q,x++}else if(k.isHemisphereLight){let Q=e.get(k);Q.skyColor.copy(k.color).multiplyScalar(B),Q.groundColor.copy(k.groundColor).multiplyScalar(B),n.hemi[S]=Q,S++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let E=n.hash;(E.sunLength!==u||E.directionalLength!==m||E.pointLength!==x||E.spotLength!==_||E.rectAreaLength!==A||E.hemiLength!==S||E.numSunShadows!==g||E.numDirectionalShadows!==P||E.numPointShadows!==w||E.numSpotShadows!==p||E.numSpotMaps!==v)&&(n.sun.length=u,n.directional.length=m,n.spot.length=_,n.rectArea.length=A,n.point.length=x,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+v-T,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=T,E.sunLength=u,E.directionalLength=m,E.pointLength=x,E.spotLength=_,E.rectAreaLength=A,E.hemiLength=S,E.numSunShadows=g,E.numDirectionalShadows=P,E.numPointShadows=w,E.numSpotShadows=p,E.numSpotMaps=v,n.version=P2++)}function l(c,h){let d=0,f=0,u=0,g=0,b=0,m=0,x=h.matrixWorldInverse;for(let _=0,A=c.length;_<A;_++){let S=c[_];if(S.isSunLight){let P=n.sun[d];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(x),d++}else if(S.isDirectionalLight){let P=n.directional[f];P.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(x),f++}else if(S.isSpotLight){let P=n.spot[g];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(x),P.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(x),g++}else if(S.isRectAreaLight){let P=n.rectArea[b];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(x),o.identity(),r.copy(S.matrixWorld),r.premultiply(x),o.extractRotation(r),P.halfWidth.set(S.width*.5,0,0),P.halfHeight.set(0,S.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),b++}else if(S.isPointLight){let P=n.point[u];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(x),u++}else if(S.isHemisphereLight){let P=n.hemi[m];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function Qf(i){let e=new L2(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function D2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Qf(i),e.set(s,[a])):r>=o.length?(a=new Qf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var N2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z2=`uniform sampler2D shadow_pass;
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
}`,F2=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],U2=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Yf=new xt,Yr=new U,qc=new U;function O2(i,e,t){let n=new Si,s=new ye,r=new ye,o=new Mt,a=new ro,l=new ao,c={},h=t.maxTextureSize,d={[Ci]:Vt,[Vt]:Ci,[yn]:yn},f=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:N2,fragmentShader:z2}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new Qt;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ct(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qi;let x=this.type;this.render=function(w,p,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Bd&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qi);let T=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Yi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let k=x!==this.type;k&&p.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(B=>B.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,B=w.length;O<B;O++){let Z=w[O],z=Z.shadow;if(z===void 0){je("WebGLShadowMap:",Z,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Q=z.getFrameExtents();s.multiply(Q),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=$,z.map===null||k===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Fs){if(Z.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new un(s.x,s.y,{format:Pi,type:kn,minFilter:jt,magFilter:jt,generateMipmaps:!1}),z.map.texture.name=Z.name+".shadowMap",z.map.depthTexture=new li(s.x,s.y,gn),z.map.depthTexture.name=Z.name+".shadowMapDepth",z.map.depthTexture.format=On,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=At,z.map.depthTexture.magFilter=At}else Z.isPointLight?(z.map=new Kr(s.x),z.map.depthTexture=new vr(s.x,Pn)):(z.map=new un(s.x,s.y),z.map.depthTexture=new li(s.x,s.y,Pn)),z.map.depthTexture.name=Z.name+".shadowMap",z.map.depthTexture.format=On,this.type===Qi?(z.map.depthTexture.compareFunction=$?Nc:Dc,z.map.depthTexture.minFilter=jt,z.map.depthTexture.magFilter=jt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=At,z.map.depthTexture.magFilter=At);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let se=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();Z.isPointLight!==!0&&z.updateMatrices(Z,v);let pe=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:v.layers;for(let Re=0;Re<se;Re++){let Be=z.getCamera(Re);if(Z.isPointLight){let J=z.camera,ve=z.matrix,ze=Z.distance||J.far;ze!==J.far&&(J.far=ze,J.updateProjectionMatrix()),Yr.setFromMatrixPosition(Z.matrixWorld),J.position.copy(Yr),qc.copy(J.position),qc.add(F2[Re]),J.up.copy(U2[Re]),J.lookAt(qc),J.updateMatrixWorld(),ve.makeTranslation(-Yr.x,-Yr.y,-Yr.z),Yf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Yf,J.coordinateSystem,J.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Re),i.clear();else{Re===0&&(i.setRenderTarget(z.map),i.clear());let J=z.getViewport(Re);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),L.viewport(o)}n=z.getFrustum(Re),S(p,v,Be,Z,pe,this.type)}z.isPointLightShadow!==!0&&this.type===Fs&&_(z,v),z.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(T,E,C)};function _(w,p){let v=e.update(b);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new un(s.x,s.y,{format:Pi,type:kn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(p,null,v,f,b,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(p,null,v,u,b,null)}function A(w,p,v,T){let E=null,C=v.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)E=C;else if(E=v.isPointLight===!0?l:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let L=E.uuid,k=p.uuid,O=c[L];O===void 0&&(O={},c[L]=O);let B=O[k];B===void 0&&(B=E.clone(),O[k]=B,p.addEventListener("dispose",P)),E=B}if(E.visible=p.visible,E.wireframe=p.wireframe,T===Fs?E.side=p.shadowSide!==null?p.shadowSide:p.side:E.side=p.shadowSide!==null?p.shadowSide:d[p.side],E.alphaMap=p.alphaMap,E.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,E.map=p.map,E.clipShadows=p.clipShadows,E.clippingPlanes=p.clippingPlanes,E.clipIntersection=p.clipIntersection,E.displacementMap=p.displacementMap,E.displacementScale=p.displacementScale,E.displacementBias=p.displacementBias,E.wireframeLinewidth=p.wireframeLinewidth,E.linewidth=p.linewidth,v.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=i.properties.get(E);L.light=v}return E}function S(w,p,v,T,E,C){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Fs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,w.matrixWorld);let O=e.update(w),B=w.material;if(Array.isArray(B)){let Z=O.groups;for(let z=0,Q=Z.length;z<Q;z++){let $=Z[z],se=B[$.materialIndex];if(se&&se.visible){let pe=A(w,se,T,C);w.onBeforeShadow(i,w,p,v,O,pe,$),i.renderBufferDirect(v,null,O,pe,w,$),w.onAfterShadow(i,w,p,v,O,pe,$)}}}else if(B.visible){let Z=A(w,B,T,C);w.onBeforeShadow(i,w,p,v,O,Z,null),i.renderBufferDirect(v,null,O,Z,w,null),w.onAfterShadow(i,w,p,v,O,Z,null)}}let k=w.children;for(let O=0,B=k.length;O<B;O++)S(k[O],p,v,T,E,C)}function P(w){w.target.removeEventListener("dispose",P);for(let v in c){let T=c[v],E=w.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}function B2(i,e){function t(){let D=!1,ee=new Mt,de=null,ge=new Mt(0,0,0,0);return{setMask:function(Ce){de!==Ce&&!D&&(i.colorMask(Ce,Ce,Ce,Ce),de=Ce)},setLocked:function(Ce){D=Ce},setClear:function(Ce,ke,Ke,fe,rt){rt===!0&&(Ce*=fe,ke*=fe,Ke*=fe),ee.set(Ce,ke,Ke,fe),ge.equals(ee)===!1&&(i.clearColor(Ce,ke,Ke,fe),ge.copy(ee))},reset:function(){D=!1,de=null,ge.set(-1,0,0,0)}}}function n(){let D=!1,ee=!1,de=null,ge=null,Ce=null;return{setReversed:function(ke){if(ee!==ke){let Ke=e.get("EXT_clip_control");ke?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),ee=ke;let fe=Ce;Ce=null,this.setClear(fe)}},getReversed:function(){return ee},setTest:function(ke){ke?V(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(ke){de!==ke&&!D&&(i.depthMask(ke),de=ke)},setFunc:function(ke){if(ee&&(ke=_f[ke]),ge!==ke){switch(ke){case Oa:i.depthFunc(i.NEVER);break;case Ba:i.depthFunc(i.ALWAYS);break;case Ha:i.depthFunc(i.LESS);break;case Ms:i.depthFunc(i.LEQUAL);break;case Va:i.depthFunc(i.EQUAL);break;case Ga:i.depthFunc(i.GEQUAL);break;case Wa:i.depthFunc(i.GREATER);break;case $a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=ke}},setLocked:function(ke){D=ke},setClear:function(ke){Ce!==ke&&(Ce=ke,ee&&(ke=1-ke),i.clearDepth(ke))},reset:function(){D=!1,de=null,ge=null,Ce=null,ee=!1}}}function s(){let D=!1,ee=null,de=null,ge=null,Ce=null,ke=null,Ke=null,fe=null,rt=null;return{setTest:function(Xe){D||(Xe?V(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(Xe){ee!==Xe&&!D&&(i.stencilMask(Xe),ee=Xe)},setFunc:function(Xe,Le,ot){(de!==Xe||ge!==Le||Ce!==ot)&&(i.stencilFunc(Xe,Le,ot),de=Xe,ge=Le,Ce=ot)},setOp:function(Xe,Le,ot){(ke!==Xe||Ke!==Le||fe!==ot)&&(i.stencilOp(Xe,Le,ot),ke=Xe,Ke=Le,fe=ot)},setLocked:function(Xe){D=Xe},setClear:function(Xe){rt!==Xe&&(i.clearStencil(Xe),rt=Xe)},reset:function(){D=!1,ee=null,de=null,ge=null,Ce=null,ke=null,Ke=null,fe=null,rt=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,g=[],b=null,m=!1,x=null,_=null,A=null,S=null,P=null,w=null,p=null,v=new tt(0,0,0),T=0,E=!1,C=null,L=null,k=null,O=null,B=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Q=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec($)[1]),z=Q>=1):$.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),z=Q>=2);let se=null,pe={},Re=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),J=new Mt().fromArray(Re),ve=new Mt().fromArray(Be);function ze(D,ee,de,ge){let Ce=new Uint8Array(4),ke=i.createTexture();i.bindTexture(D,ke),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<de;Ke++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(ee+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return ke}let Oe={};Oe[i.TEXTURE_2D]=ze(i.TEXTURE_2D,i.TEXTURE_2D,1),Oe[i.TEXTURE_CUBE_MAP]=ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[i.TEXTURE_2D_ARRAY]=ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Oe[i.TEXTURE_3D]=ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(Ms),me(!1),Je(mc),V(i.CULL_FACE),ne(Yi);function V(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function K(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Ie(D,ee){return D===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===ee&&f[i.READ_FRAMEBUFFER]===ee?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ee),f[i.DRAW_FRAMEBUFFER]=ee,f[i.READ_FRAMEBUFFER]=ee,!0):f[D]===ee?!1:(i.bindFramebuffer(D,ee),f[D]=ee,!0)}function xe(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),f[D]||null}function Te(D,ee){let de=g,ge=!1;if(D){de=u.get(ee),de===void 0&&(de=[],u.set(ee,de));let Ce=D.textures;if(de.length!==Ce.length||de[0]!==i.COLOR_ATTACHMENT0){for(let ke=0,Ke=Ce.length;ke<Ke;ke++)de[ke]=i.COLOR_ATTACHMENT0+ke;de.length=Ce.length,ge=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,ge=!0);ge&&i.drawBuffers(de)}function le(D){return b!==D?(i.useProgram(D),b=D,!0):!1}let H={[Ji]:i.FUNC_ADD,[Vd]:i.FUNC_SUBTRACT,[Gd]:i.FUNC_REVERSE_SUBTRACT};H[Wd]=i.MIN,H[$d]=i.MAX;let j={[qd]:i.ZERO,[Zd]:i.ONE,[Xd]:i.SRC_COLOR,[bc]:i.SRC_ALPHA,[ef]:i.SRC_ALPHA_SATURATE,[Kd]:i.DST_COLOR,[Yd]:i.DST_ALPHA,[Qd]:i.ONE_MINUS_SRC_COLOR,[vc]:i.ONE_MINUS_SRC_ALPHA,[jd]:i.ONE_MINUS_DST_COLOR,[Jd]:i.ONE_MINUS_DST_ALPHA,[tf]:i.CONSTANT_COLOR,[nf]:i.ONE_MINUS_CONSTANT_COLOR,[sf]:i.CONSTANT_ALPHA,[rf]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(D,ee,de,ge,Ce,ke,Ke,fe,rt,Xe){if(D===Yi){m===!0&&(K(i.BLEND),m=!1);return}if(m===!1&&(V(i.BLEND),m=!0),D!==Hd){if(D!==x||Xe!==E){if((_!==Ji||P!==Ji)&&(i.blendEquation(i.FUNC_ADD),_=Ji,P=Ji),Xe)switch(D){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Os:i.blendFunc(i.ONE,i.ONE);break;case gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ye("WebGLState: Invalid blending: ",D);break}else switch(D){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gc:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xc:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",D);break}A=null,S=null,w=null,p=null,v.set(0,0,0),T=0,x=D,E=Xe}return}Ce=Ce||ee,ke=ke||de,Ke=Ke||ge,(ee!==_||Ce!==P)&&(i.blendEquationSeparate(H[ee],H[Ce]),_=ee,P=Ce),(de!==A||ge!==S||ke!==w||Ke!==p)&&(i.blendFuncSeparate(j[de],j[ge],j[ke],j[Ke]),A=de,S=ge,w=ke,p=Ke),(fe.equals(v)===!1||rt!==T)&&(i.blendColor(fe.r,fe.g,fe.b,rt),v.copy(fe),T=rt),x=D,E=!1}function Ae(D,ee){D.side===yn?K(i.CULL_FACE):V(i.CULL_FACE);let de=D.side===Vt;ee&&(de=!de),me(de),D.blending===Us&&D.transparent===!1?ne(Yi):ne(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let ge=D.stencilWrite;a.setTest(ge),ge&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),N(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(D){C!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),C=D)}function Je(D){D!==Ud?(V(i.CULL_FACE),D!==L&&(D===mc?i.cullFace(i.BACK):D===Od?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),L=D}function We(D){D!==k&&(z&&i.lineWidth(D),k=D)}function N(D,ee,de){D?(V(i.POLYGON_OFFSET_FILL),(O!==ee||B!==de)&&(O=ee,B=de,o.getReversed()&&(ee=-ee,de=-de),i.polygonOffset(ee,de))):K(i.POLYGON_OFFSET_FILL)}function W(D){D?V(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function te(D){D===void 0&&(D=i.TEXTURE0+Z-1),se!==D&&(i.activeTexture(D),se=D)}function I(D,ee,de){de===void 0&&(se===null?de=i.TEXTURE0+Z-1:de=se);let ge=pe[de];ge===void 0&&(ge={type:void 0,texture:void 0},pe[de]=ge),(ge.type!==D||ge.texture!==ee)&&(se!==de&&(i.activeTexture(de),se=de),i.bindTexture(D,ee||Oe[D]),ge.type=D,ge.texture=ee)}function $e(){let D=pe[se];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Fe(){try{i.compressedTexImage2D(...arguments)}catch(D){Ye("WebGLState:",D)}}function Pe(){try{i.compressedTexImage3D(...arguments)}catch(D){Ye("WebGLState:",D)}}function re(){try{i.texSubImage2D(...arguments)}catch(D){Ye("WebGLState:",D)}}function it(){try{i.texSubImage3D(...arguments)}catch(D){Ye("WebGLState:",D)}}function qe(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Ye("WebGLState:",D)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Ye("WebGLState:",D)}}function R(){try{i.texStorage2D(...arguments)}catch(D){Ye("WebGLState:",D)}}function y(){try{i.texStorage3D(...arguments)}catch(D){Ye("WebGLState:",D)}}function G(){try{i.texImage2D(...arguments)}catch(D){Ye("WebGLState:",D)}}function he(){try{i.texImage3D(...arguments)}catch(D){Ye("WebGLState:",D)}}function ce(D){return d[D]!==void 0?d[D]:i.getParameter(D)}function _e(D,ee){d[D]!==ee&&(i.pixelStorei(D,ee),d[D]=ee)}function we(D){J.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),J.copy(D))}function ie(D){ve.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ve.copy(D))}function ae(D,ee){let de=c.get(ee);de===void 0&&(de=new WeakMap,c.set(ee,de));let ge=de.get(D);ge===void 0&&(ge=i.getUniformBlockIndex(ee,D.name),i.uniformBlockBinding(ee,ge,ge),de.set(D,ge))}function Me(D,ee,de){let Ce=c.get(ee).get(D);l[Ce]!==de&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ce,de),l[Ce]=de)}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},se=null,pe={},f={},l={},u=new WeakMap,g=[],b=null,m=!1,x=null,_=null,A=null,S=null,P=null,w=null,p=null,v=new tt(0,0,0),T=0,E=!1,C=null,L=null,k=null,O=null,B=null,J.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:K,bindFramebuffer:Ie,getBoundFramebuffer:xe,drawBuffers:Te,useProgram:le,setBlending:ne,setMaterial:Ae,setFlipSided:me,setCullFace:Je,setLineWidth:We,setPolygonOffset:N,setScissorTest:W,activeTexture:te,bindTexture:I,unbindTexture:$e,compressedTexImage2D:Fe,compressedTexImage3D:Pe,texImage2D:G,texImage3D:he,pixelStorei:_e,getParameter:ce,updateUBOMapping:ae,uniformBlockBinding:Me,texStorage2D:R,texStorage3D:y,texSubImage2D:re,texSubImage3D:it,compressedTexSubImage2D:qe,compressedTexSubImage3D:Ue,scissor:we,viewport:ie,reset:He}}function H2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,d=new Set,f,u=new WeakMap,g=new Set,b=new FinalizationRegistry(R=>g.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,y){return m?new OffscreenCanvas(R,y):hr("canvas")}function _(R,y,G){let he=1,ce=Ue(R);if((ce.width>G||ce.height>G)&&(he=G/Math.max(ce.width,ce.height)),he<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let _e=Math.floor(he*ce.width),we=Math.floor(he*ce.height);f===void 0&&(f=x(_e,we));let ie=y?x(_e,we):f;return ie.width=_e,ie.height=we,ie.getContext("2d").drawImage(R,0,0,_e,we),je("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+_e+"x"+we+")."),ie}else return"data"in R&&je("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),R;return R}function A(R){return R.type===gn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){i.generateMipmap(R)}function P(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,y,G,he,ce,_e=!1){if(R!==null){if(i[R]!==void 0)return i[R];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let we;he&&(we=e.get("EXT_texture_norm16"),we||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=y;if(y===i.RED&&(G===i.FLOAT&&(ie=i.R32F),G===i.HALF_FLOAT&&(ie=i.R16F),G===i.UNSIGNED_BYTE&&(ie=i.R8),G===i.UNSIGNED_SHORT&&we&&(ie=we.R16_EXT),G===i.SHORT&&we&&(ie=we.R16_SNORM_EXT)),y===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.R8UI),G===i.UNSIGNED_SHORT&&(ie=i.R16UI),G===i.UNSIGNED_INT&&(ie=i.R32UI),G===i.BYTE&&(ie=i.R8I),G===i.SHORT&&(ie=i.R16I),G===i.INT&&(ie=i.R32I)),y===i.RG&&(G===i.FLOAT&&(ie=i.RG32F),G===i.HALF_FLOAT&&(ie=i.RG16F),G===i.UNSIGNED_BYTE&&(ie=i.RG8),G===i.UNSIGNED_SHORT&&we&&(ie=we.RG16_EXT),G===i.SHORT&&we&&(ie=we.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RG8UI),G===i.UNSIGNED_SHORT&&(ie=i.RG16UI),G===i.UNSIGNED_INT&&(ie=i.RG32UI),G===i.BYTE&&(ie=i.RG8I),G===i.SHORT&&(ie=i.RG16I),G===i.INT&&(ie=i.RG32I)),y===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),G===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),G===i.UNSIGNED_INT&&(ie=i.RGB32UI),G===i.BYTE&&(ie=i.RGB8I),G===i.SHORT&&(ie=i.RGB16I),G===i.INT&&(ie=i.RGB32I)),y===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),G===i.UNSIGNED_INT&&(ie=i.RGBA32UI),G===i.BYTE&&(ie=i.RGBA8I),G===i.SHORT&&(ie=i.RGBA16I),G===i.INT&&(ie=i.RGBA32I)),y===i.RGB&&(G===i.UNSIGNED_SHORT&&we&&(ie=we.RGB16_EXT),G===i.SHORT&&we&&(ie=we.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),y===i.RGBA){let ae=_e?cr:ft.getTransfer(ce);G===i.FLOAT&&(ie=i.RGBA32F),G===i.HALF_FLOAT&&(ie=i.RGBA16F),G===i.UNSIGNED_BYTE&&(ie=ae===gt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&we&&(ie=we.RGBA16_EXT),G===i.SHORT&&we&&(ie=we.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function p(R,y){let G;return R?y===null||y===Pn||y===ji?G=i.DEPTH24_STENCIL8:y===gn?G=i.DEPTH32F_STENCIL8:y===Bs&&(G=i.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Pn||y===ji?G=i.DEPTH_COMPONENT24:y===gn?G=i.DEPTH_COMPONENT32F:y===Bs&&(G=i.DEPTH_COMPONENT16),G}function v(R,y){return A(R)===!0||R.isFramebufferTexture&&R.minFilter!==At&&R.minFilter!==jt?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function T(R){let y=new WeakRef(R);n.get(R).__ref=y,g.add(y),b.register(R,y,y)}function E(R){let y=n.get(R).__ref;y!==void 0&&(g.delete(y),b.unregister(y))}function C(R){k(R.target)}function L(R){O(R.target)}function k(R){R.removeEventListener("dispose",C),E(R),Z(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function O(R){R.removeEventListener("dispose",L),E(R),Q(R)}function B(){for(let R of g){let y=R.deref();y!==void 0&&(y.isRenderTarget===!0?O(y):k(y))}g.clear(),d.clear()}function Z(R){let y=n.get(R);if(y.__webglInit===void 0)return;let G=R.source,he=u.get(G);if(he){let ce=he[y.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&z(R),Object.keys(he).length===0&&u.delete(G)}n.remove(R)}function z(R){let y=n.get(R);i.deleteTexture(y.__webglTexture);let G=R.source,he=u.get(G);delete he[y.__cacheKey],o.memory.textures--}function Q(R){let y=n.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&k(G),R.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(y.__webglFramebuffer[ce]))for(let _e=0;_e<y.__webglFramebuffer[ce].length;_e++)i.deleteFramebuffer(y.__webglFramebuffer[ce][_e]);else i.deleteFramebuffer(y.__webglFramebuffer[ce]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[ce])}else{if(Array.isArray(y.__webglFramebuffer))for(let ce=0;ce<y.__webglFramebuffer.length;ce++)i.deleteFramebuffer(y.__webglFramebuffer[ce]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ce=0;ce<y.__webglColorRenderbuffer.length;ce++)y.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[ce]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let he=R.textures;for(let ce=0,_e=he.length;ce<_e;ce++){let we=n.get(he[ce]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),o.memory.textures--),n.remove(he[ce])}n.remove(R)}let $=0;function se(){$=0}function pe(){return $}function Re(R){$=R}function Be(){let R=$;return R>=s.maxTextures&&je("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,R}function J(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function ve(R,y){let G=n.get(R);if(R.isVideoTexture&&it(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let he=R.image;if(he===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{ne(G,R,y);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+y)}function ze(R,y){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){ne(G,R,y);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+y)}function Oe(R,y){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){ne(G,R,y);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+y)}function V(R,y){let G=n.get(R);if(R.version>0&&G.__version!==R.version){Ae(G,R,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+y)}let K={[Gi]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},Ie={[At]:i.NEAREST,[yo]:i.NEAREST_MIPMAP_NEAREST,[Ac]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[lf]:i.LINEAR_MIPMAP_NEAREST,[Ki]:i.LINEAR_MIPMAP_LINEAR},xe={[ff]:i.NEVER,[zc]:i.ALWAYS,[uf]:i.LESS,[Dc]:i.LEQUAL,[pf]:i.EQUAL,[Nc]:i.GEQUAL,[mf]:i.GREATER,[gf]:i.NOTEQUAL};function Te(R,y){let G=y.magFilter,he=y.minFilter;if(y.type===gn&&y.format!==On&&y.format!==Zn&&e.has("OES_texture_float_linear")===!1&&((G!==At||he!==At&&he!==yo)&&vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=At,he=he!==At&&he!==jt&&y.mipmaps.length>0?yo:At),i.texParameteri(R,i.TEXTURE_WRAP_S,K[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,K[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,K[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ie[G]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ie[he]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,xe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===At||y.minFilter!==Ac&&y.minFilter!==Ki||y.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let ce=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function le(R,y){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",C),T(y));let he=y.source,ce=u.get(he);ce===void 0&&(ce={},u.set(he,ce));let _e=J(y);if(_e!==R.__cacheKey){ce[_e]===void 0&&(ce[_e]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ce[_e].usedTimes++;let we=ce[R.__cacheKey];we!==void 0&&(ce[R.__cacheKey].usedTimes--,we.usedTimes===0&&z(y)),R.__cacheKey=_e,R.__webglTexture=ce[_e].texture}return G}function H(R,y,G){return Math.floor(Math.floor(R/G)/y)}function j(R,y,G,he){let _e=R.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,G,he,y.data);else{_e.sort((He,D)=>He.start-D.start);let we=0;for(let He=1;He<_e.length;He++){let D=_e[we],ee=_e[He],de=D.start+D.count,ge=H(ee.start,y.width,4),Ce=H(D.start,y.width,4);ee.start<=de+1&&ge===Ce&&H(ee.start+ee.count-1,y.width,4)===ge?D.count=Math.max(D.count,ee.start+ee.count-D.start):(++we,_e[we]=ee)}_e.length=we+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let He=0,D=_e.length;He<D;He++){let ee=_e[He],de=Math.floor(ee.start/4),ge=Math.ceil(ee.count/4),Ce=de%y.width,ke=Math.floor(de/y.width),Ke=ge,fe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(i.TEXTURE_2D,0,Ce,ke,Ke,fe,G,he,y.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function ne(R,y,G){let he=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(he=i.TEXTURE_3D);let ce=le(R,y),_e=y.source;t.bindTexture(he,R.__webglTexture,i.TEXTURE0+G);let we=n.get(_e);if(_e.version!==we.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let fe=ft.getPrimaries(ft.workingColorSpace),rt=y.colorSpace===Dn?null:ft.getPrimaries(y.colorSpace),Xe=y.colorSpace===Dn||fe===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let ae=_(y.image,!1,s.maxTextureSize);ae=qe(y,ae);let Me=r.convert(y.format,y.colorSpace),He=r.convert(y.type),D=w(y.internalFormat,Me,He,y.normalized,y.colorSpace,y.isVideoTexture);Te(he,y);let ee,de=y.mipmaps,ge=y.isVideoTexture!==!0,Ce=we.__version===void 0||ce===!0,ke=_e.dataReady,Ke=v(y,ae);if(y.isDepthTexture)D=p(y.format===Zn,y.type),Ce&&(ge?t.texStorage2D(i.TEXTURE_2D,1,D,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,D,ae.width,ae.height,0,Me,He,null));else if(y.isDataTexture)if(de.length>0){ge&&Ce&&t.texStorage2D(i.TEXTURE_2D,Ke,D,de[0].width,de[0].height);for(let fe=0,rt=de.length;fe<rt;fe++)ee=de[fe],ge?ke&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ee.width,ee.height,Me,He,ee.data):t.texImage2D(i.TEXTURE_2D,fe,D,ee.width,ee.height,0,Me,He,ee.data);y.generateMipmaps=!1}else ge?(Ce&&t.texStorage2D(i.TEXTURE_2D,Ke,D,ae.width,ae.height),ke&&j(y,ae,Me,He)):t.texImage2D(i.TEXTURE_2D,0,D,ae.width,ae.height,0,Me,He,ae.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ge&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,D,de[0].width,de[0].height,ae.depth);for(let fe=0,rt=de.length;fe<rt;fe++)if(ee=de[fe],y.format!==Ln)if(Me!==null)if(ge){if(ke)if(y.layerUpdates.size>0){let Xe=Wc(ee.width,ee.height,y.format,y.type);for(let Le of y.layerUpdates){let ot=ee.data.subarray(Le*Xe/ee.data.BYTES_PER_ELEMENT,(Le+1)*Xe/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,Le,ee.width,ee.height,1,Me,ot)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,ee.width,ee.height,ae.depth,Me,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,D,ee.width,ee.height,ae.depth,0,ee.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,ee.width,ee.height,ae.depth,Me,He,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,D,ee.width,ee.height,ae.depth,0,Me,He,ee.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ge&&Ce&&t.texStorage2D(i.TEXTURE_2D,Ke,D,de[0].width,de[0].height);for(let fe=0,rt=de.length;fe<rt;fe++)ee=de[fe],y.format!==Ln?Me!==null?ge?ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,ee.width,ee.height,Me,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,D,ee.width,ee.height,0,ee.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?ke&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ee.width,ee.height,Me,He,ee.data):t.texImage2D(i.TEXTURE_2D,fe,D,ee.width,ee.height,0,Me,He,ee.data)}else if(y.isDataArrayTexture)if(ge){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,D,ae.width,ae.height,ae.depth),ke)if(y.layerUpdates.size>0){let fe=Wc(ae.width,ae.height,y.format,y.type);for(let rt of y.layerUpdates){let Xe=ae.data.subarray(rt*fe/ae.data.BYTES_PER_ELEMENT,(rt+1)*fe/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,ae.width,ae.height,1,Me,He,Xe)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Me,He,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,ae.width,ae.height,ae.depth,0,Me,He,ae.data);else if(y.isData3DTexture)ge?(Ce&&t.texStorage3D(i.TEXTURE_3D,Ke,D,ae.width,ae.height,ae.depth),ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Me,He,ae.data)):t.texImage3D(i.TEXTURE_3D,0,D,ae.width,ae.height,ae.depth,0,Me,He,ae.data);else if(y.isFramebufferTexture){if(Ce)if(ge)t.texStorage2D(i.TEXTURE_2D,Ke,D,ae.width,ae.height);else{let fe=ae.width,rt=ae.height;for(let Xe=0;Xe<Ke;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,D,fe,rt,0,Me,He,null),fe>>=1,rt>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let fe=i.canvas;if(fe.getAttribute("content")!=="drawable"&&fe.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==fe){fe.appendChild(ae),d.add(y),fe.onpaint=ot=>{let It=ot.changedElements;for(let Mn of d)It.includes(Mn.image)&&(Mn.needsUpdate=!0)},fe.requestPaint();return}let rt;try{rt=fe.getElementImageDefaultSize(ae)}catch(ot){if(ot.name!=="InvalidStateError")throw ot;fe.requestPaint();return}let Xe=Math.ceil(rt.width),Le=Math.ceil(rt.height);if(Xe===0||Le===0)return;(Ce||R.__width!==Xe||R.__height!==Le)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xe,Le,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Xe,R.__height=Le),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ae,{width:Xe,height:Le}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(ge&&Ce){let fe=Ue(de[0]);t.texStorage2D(i.TEXTURE_2D,Ke,D,fe.width,fe.height)}for(let fe=0,rt=de.length;fe<rt;fe++)ee=de[fe],ge?ke&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Me,He,ee):t.texImage2D(i.TEXTURE_2D,fe,D,Me,He,ee);y.generateMipmaps=!1}else if(ge){if(Ce){let fe=Ue(ae);t.texStorage2D(i.TEXTURE_2D,Ke,D,fe.width,fe.height)}ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,He,ae)}else t.texImage2D(i.TEXTURE_2D,0,D,Me,He,ae);A(y)&&y.mipmapsAutoUpdate===!0&&S(he),we.__version=_e.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Ae(R,y,G){if(y.image.length!==6)return;let he=le(R,y),ce=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);let _e=n.get(ce);if(ce.version!==_e.__version||he===!0){t.activeTexture(i.TEXTURE0+G);let we=ft.getPrimaries(ft.workingColorSpace),ie=y.colorSpace===Dn?null:ft.getPrimaries(y.colorSpace),ae=y.colorSpace===Dn||we===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Me=y.isCompressedTexture||y.image[0].isCompressedTexture,He=y.image[0]&&y.image[0].isDataTexture,D=[];for(let Le=0;Le<6;Le++)!Me&&!He?D[Le]=_(y.image[Le],!0,s.maxCubemapSize):D[Le]=He?y.image[Le].image:y.image[Le],D[Le]=qe(y,D[Le]);let ee=D[0],de=r.convert(y.format,y.colorSpace),ge=r.convert(y.type),Ce=w(y.internalFormat,de,ge,y.normalized,y.colorSpace),ke=y.isVideoTexture!==!0,Ke=_e.__version===void 0||he===!0,fe=ce.dataReady,rt=v(y,ee);Te(i.TEXTURE_CUBE_MAP,y);let Xe;if(y.isDepthTexture){if(Ce=p(y.format===Zn,y.type),Ke)if(ke)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,ee.width,ee.height);else for(let Le=0;Le<6;Le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ce,ee.width,ee.height,0,de,ge,null)}else if(Me){ke&&Ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Ce,ee.width,ee.height);for(let Le=0;Le<6;Le++){Xe=D[Le].mipmaps;for(let ot=0;ot<Xe.length;ot++){let It=Xe[ot];y.format!==Ln?de!==null?ke?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ot,0,0,It.width,It.height,de,It.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ot,Ce,It.width,It.height,0,It.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ot,0,0,It.width,It.height,de,ge,It.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ot,Ce,It.width,It.height,0,de,ge,It.data)}}}else{if(Xe=y.mipmaps,ke&&Ke){Xe.length>0&&rt++;let Le=Ue(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Ce,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(He){ke?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,D[Le].width,D[Le].height,de,ge,D[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ce,D[Le].width,D[Le].height,0,de,ge,D[Le].data);for(let ot=0;ot<Xe.length;ot++){let Mn=Xe[ot].image[Le].image;ke?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ot+1,0,0,Mn.width,Mn.height,de,ge,Mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ot+1,Ce,Mn.width,Mn.height,0,de,ge,Mn.data)}}else{ke?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,de,ge,D[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ce,de,ge,D[Le]);for(let ot=0;ot<Xe.length;ot++){let It=Xe[ot];ke?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ot+1,0,0,de,ge,It.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ot+1,Ce,de,ge,It.image[Le])}}}A(y)&&y.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),_e.__version=ce.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function me(R,y,G,he,ce,_e){let we=r.convert(G.format,G.colorSpace),ie=r.convert(G.type),ae=w(G.internalFormat,we,ie,G.normalized,G.colorSpace),Me=n.get(y),He=n.get(G);if(He.__renderTarget=y,!Me.__hasExternalTextures){let D=Math.max(1,y.width>>_e),ee=Math.max(1,y.height>>_e);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,_e,ae,D,ee,y.depth,0,we,ie,null):t.texImage2D(ce,_e,ae,D,ee,0,we,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),re(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ce,He.__webglTexture,0,Pe(y)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,ce,He.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(R,y,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){let he=y.depthTexture,ce=he&&he.isDepthTexture?he.type:null,_e=p(y.stencilBuffer,ce),we=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;re(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(y),_e,y.width,y.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(y),_e,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,_e,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,R)}else{let he=y.textures;for(let ce=0;ce<he.length;ce++){let _e=he[ce],we=r.convert(_e.format,_e.colorSpace),ie=r.convert(_e.type),ae=w(_e.internalFormat,we,ie,_e.normalized,_e.colorSpace);re(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(y),ae,y.width,y.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(y),ae,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ae,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function We(R,y,G){let he=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(y.depthTexture);ce.__renderTarget=y;let _e=he?y.depthTexture.image[0]:y.depthTexture.image;(!ce.__webglTexture||_e.width!==y.width||_e.height!==y.height)&&(_e.width=y.width,_e.height=y.height,y.depthTexture.needsUpdate=!0),he?V(y.depthTexture,0):ve(y.depthTexture,0);let we=ce.__webglTexture,ie=Pe(y),ae=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,Me=y.depthTexture.format===Zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===On)re(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ae,we,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Me,ae,we,0);else if(y.depthTexture.format===Zn)re(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ae,we,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Me,ae,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function N(R){let y=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let he=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),he){let ce=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,he.removeEventListener("dispose",ce)};he.addEventListener("dispose",ce),y.__depthDisposeCallback=ce}y.__boundDepthTexture=he}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let he=0;he<6;he++)We(y.__webglFramebuffer[he],R,he);else R.texture.mipmaps.length>0?We(y.__webglFramebuffer[0],R,0):We(y.__webglFramebuffer,R,0);else if(G){y.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[he]),y.__webglDepthbuffer[he]===void 0)y.__webglDepthbuffer[he]=i.createRenderbuffer(),Je(y.__webglDepthbuffer[he],R,!1);else{let ce=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=y.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,_e)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Je(y.__webglDepthbuffer,R,!1);else{let ce=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function W(R,y,G){let he=n.get(R);y!==void 0&&me(he.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&N(R)}function te(R){let y=R.texture,G=n.get(R),he=n.get(y);R.addEventListener("dispose",L),T(R);let ce=R.textures,_e=R.isWebGLCubeRenderTarget===!0,we=ce.length>1;if(we||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=y.version,o.memory.textures++),_e){G.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(y.mipmaps.length>0){G.__webglFramebuffer[ie]=[];for(let ae=0;ae<y.mipmaps.length;ae++)G.__webglFramebuffer[ie][ae]=i.createFramebuffer()}else G.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(y.mipmaps.length>0){G.__webglFramebuffer=[];for(let ie=0;ie<y.mipmaps.length;ie++)G.__webglFramebuffer[ie]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(we)for(let ie=0,ae=ce.length;ie<ae;ie++){let Me=n.get(ce[ie]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&re(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ie=0;ie<ce.length;ie++){let ae=ce[ie];G.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ie]);let Me=r.convert(ae.format,ae.colorSpace),He=r.convert(ae.type),D=w(ae.internalFormat,Me,He,ae.normalized,ae.colorSpace,R.isXRRenderTarget===!0),ee=Pe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,D,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,G.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),Te(i.TEXTURE_CUBE_MAP,y);for(let ie=0;ie<6;ie++)if(y.mipmaps.length>0)for(let ae=0;ae<y.mipmaps.length;ae++)me(G.__webglFramebuffer[ie][ae],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ae);else me(G.__webglFramebuffer[ie],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);A(y)?S(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(we){for(let ie=0,ae=ce.length;ie<ae;ie++){let Me=ce[ie],He=n.get(Me),D=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(D=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,He.__webglTexture),Te(D,Me),me(G.__webglFramebuffer,R,Me,i.COLOR_ATTACHMENT0+ie,D,0),A(Me)&&S(D)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ie=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,he.__webglTexture),Te(ie,y),y.mipmaps.length>0)for(let ae=0;ae<y.mipmaps.length;ae++)me(G.__webglFramebuffer[ae],R,y,i.COLOR_ATTACHMENT0,ie,ae);else me(G.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,ie,0);A(y)?S(ie):y.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&N(R)}function I(R){let y=R.textures;for(let G=0,he=y.length;G<he;G++){let ce=y[G];if(A(ce)&&ce.mipmapsAutoUpdate===!0){let _e=P(R),we=n.get(ce).__webglTexture;t.bindTexture(_e,we),S(_e),t.unbindTexture()}}}let $e=[];function Fe(R){if(R.samples>0){if(re(R)===!1){let y=R.textures,G=R.width,he=R.height,ce=i.COLOR_BUFFER_BIT,_e=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(R),ie=y.length>1;if(ie)for(let Me=0;Me<y.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Me=0;Me<y.length;Me++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Me]);let He=n.get(y[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,He,0)}i.blitFramebuffer(0,0,G,he,0,0,G,he,ce,i.NEAREST),l===!0&&($e.length=0,$e.push(i.COLOR_ATTACHMENT0+Me),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&$e.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$e))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Me=0;Me<y.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,we.__webglColorRenderbuffer[Me]);let He=n.get(y[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,He,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Pe(R){return Math.min(s.maxSamples,R.samples)}function re(R){let y=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function it(R){let y=o.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function qe(R,y){let G=R.colorSpace,he=R.format,ce=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==lr&&G!==Dn&&(ft.getTransfer(G)===gt?(he!==Ln||ce!==an)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",G)),y}function Ue(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Be,this.resetTextureUnits=se,this.getTextureUnits=pe,this.setTextureUnits=Re,this.setTexture2D=ve,this.setTexture2DArray=ze,this.setTexture3D=Oe,this.setTextureCube=V,this.rebindTextures=W,this.setupRenderTarget=te,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=N,this.setupFrameBufferTexture=me,this.useMultisampledRTT=re,this.dispose=B}function V2(i,e){function t(n,s=Dn){let r,o=ft.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===Mo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rc)return i.BYTE;if(n===Cc)return i.SHORT;if(n===Bs)return i.UNSIGNED_SHORT;if(n===_o)return i.INT;if(n===Pn)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===kc)return i.ALPHA;if(n===Lc)return i.RGB;if(n===Ln)return i.RGBA;if(n===On)return i.DEPTH_COMPONENT;if(n===Zn)return i.DEPTH_STENCIL;if(n===So)return i.RED;if(n===Eo)return i.RED_INTEGER;if(n===Pi)return i.RG;if(n===To)return i.RG_INTEGER;if(n===Ao)return i.RGBA_INTEGER;if(n===Gr||n===Wr||n===$r||n===qr)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ro||n===Co||n===Io||n===Po)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ko||n===Lo||n===Do||n===No||n===zo||n===Zr||n===Fo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ko||n===Lo)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Do)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===No)return r.COMPRESSED_R11_EAC;if(n===zo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Zr)return r.COMPRESSED_RG11_EAC;if(n===Fo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Uo||n===Oo||n===Bo||n===Ho||n===Vo||n===Go||n===Wo||n===$o||n===qo||n===Zo||n===Xo||n===Qo||n===Yo||n===Jo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uo)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oo)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bo)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ho)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vo)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Go)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wo)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$o)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qo)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zo)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xo)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qo)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yo)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jo)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ko||n===jo||n===el)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ko)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tl||n===nl||n===Xr||n===il)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var G2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W2=`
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

}`,eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $n({vertexShader:G2,fragmentShader:W2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},th=class extends Bn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null,b=typeof XRWebGLBinding<"u",m=new eh,x={},_=t.getContextAttributes(),A=null,S=null,P=[],w=[],p=new ye,v=null,T=null,E=new Xt;E.viewport=new Mt;let C=new Xt;C.viewport=new Mt;let L=[E,C],k=new bo,O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ve=P[J];return ve===void 0&&(ve=new As,P[J]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(J){let ve=P[J];return ve===void 0&&(ve=new As,P[J]=ve),ve.getGripSpace()},this.getHand=function(J){let ve=P[J];return ve===void 0&&(ve=new As,P[J]=ve),ve.getHandSpace()};function Z(J){let ve=w.indexOf(J.inputSource);if(ve===-1)return;let ze=P[ve];ze!==void 0&&(ze.update(J.inputSource,J.frame,c||o),ze.dispatchEvent({type:J.type,data:J.inputSource}))}function z(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Q);for(let J=0;J<P.length;J++){let ve=w[J];ve!==null&&(w[J]=null,P[J].disconnect(ve))}O=null,B=null,m.reset();for(let J in x)delete x[J];if(e.setRenderTarget(A),u=null,f=null,d=null,s=null,S=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(p.width,p.height,!1),T!==null){let J=T.camera;J.fov=T.fov,J.zoom=T.zoom,J.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(p),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ze=null,Oe=null,V=null;_.depth&&(V=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ze=_.stencil?Zn:On,Oe=_.stencil?ji:Pn);let K={colorFormat:t.RGBA8,depthFormat:V,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(K),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new un(f.textureWidth,f.textureHeight,{format:Ln,type:an,depthTexture:new li(f.textureWidth,f.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,ze),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ze={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,ze),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new un(u.framebufferWidth,u.framebufferHeight,{format:Ln,type:an,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(J){for(let ve=0;ve<J.removed.length;ve++){let ze=J.removed[ve],Oe=w.indexOf(ze);Oe>=0&&(w[Oe]=null,P[Oe].disconnect(ze))}for(let ve=0;ve<J.added.length;ve++){let ze=J.added[ve],Oe=w.indexOf(ze);if(Oe===-1){for(let K=0;K<P.length;K++)if(K>=w.length){w.push(ze),Oe=K;break}else if(w[K]===null){w[K]=ze,Oe=K;break}if(Oe===-1)break}let V=P[Oe];V&&V.connect(ze)}}function $(J,ve){ve===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ve.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ve=J.near,ze=J.far;m.texture!==null&&(m.depthNear>0&&(ve=m.depthNear),m.depthFar>0&&(ze=m.depthFar)),k.near=C.near=E.near=ve,k.far=C.far=E.far=ze,(O!==k.near||B!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),O=k.near,B=k.far),k.layers.mask=J.layers.mask|6,E.layers.mask=k.layers.mask&-5,C.layers.mask=k.layers.mask&-3;let Oe=J.parent,V=k.cameras;$(k,Oe);for(let K=0;K<V.length;K++)$(V[K],Oe);k.projectionMatrix.copy(E.projectionMatrix),k.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&J.isPerspectiveCamera&&(T={camera:J,fov:J.fov,zoom:J.zoom}),se(J,k,Oe)};function se(J,ve,ze){ze===null?J.matrix.copy(ve.matrixWorld):(J.matrix.copy(ze.matrixWorld),J.matrix.invert(),J.matrix.multiply(ve.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ve.projectionMatrix),J.projectionMatrixInverse.copy(ve.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Xa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(J){return x[J]};let pe=null;function Re(J,ve){if(h=ve.getViewerPose(c||o),g=ve,h!==null){let ze=h.views;u!==null&&(e.setRenderTargetFramebuffer(S,u.framebuffer),e.setRenderTarget(S));let Oe=!1;ze.length!==k.cameras.length&&(k.cameras.length=0,Oe=!0);for(let xe=0;xe<ze.length;xe++){let Te=ze[xe],le=null;if(u!==null)le=u.getViewport(Te);else{let j=d.getViewSubImage(f,Te);le=j.viewport,xe===0&&(e.setRenderTargetTextures(S,j.colorTexture,j.depthStencilTexture),e.setRenderTarget(S))}let H=L[xe];H===void 0&&(H=new Xt,H.layers.enable(xe),H.viewport=new Mt,L[xe]=H),H.matrix.fromArray(Te.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(Te.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(le.x,le.y,le.width,le.height),xe===0&&(k.matrix.copy(H.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Oe===!0&&k.cameras.push(H)}let V=s.enabledFeatures;if(V&&V.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){d=n.getBinding();let xe=d.getDepthInformation(ze[0]);xe&&xe.isValid&&xe.texture&&m.init(xe,s.renderState)}if(V&&V.includes("camera-access")&&b){e.state.unbindTexture(),d=n.getBinding();for(let xe=0;xe<ze.length;xe++){let Te=ze[xe].camera;if(Te){let le=x[Te];le||(le=new yr,x[Te]=le);let H=d.getCameraImage(Te);le.sourceTexture=H}}}}for(let ze=0;ze<P.length;ze++){let Oe=w[ze],V=P[ze];Oe!==null&&V!==void 0&&V.update(Oe,ve,c||o)}pe&&pe(J,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),g=null}let Be=new Jf;Be.setAnimationLoop(Re),this.setAnimationLoop=function(J){pe=J},this.dispose=function(){}}},$2=new xt,ou=new nt;ou.set(-1,0,0,0,1,0,0,0,1);function q2(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Hc(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,_,A,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),d(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&u(m,x,S)):x.isMeshMatcapMaterial?(r(m,x),g(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),b(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,_,A):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Vt&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Vt&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let _=e.get(x),A=_.envMap,S=_.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4($2.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ou),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,_,A){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*_,m.scale.value=A*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function u(m,x,_){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Vt&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function b(m,x){let _=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Z2(i,e,t,n){let s={},r={};function o(_,A){let S=A.program;n.uniformBlockBinding(_,S,s[_.id])}function a(_,A){let S=s[_.id];S===void 0&&(g(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",m));let P=A.program;n.updateUBOMapping(_,P);let w=e.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let A=i.createBuffer(),S=_.__size,P=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,S,P),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(_){let A=s[_.id],S=_.uniforms,P=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let w=0,p=S.length;w<p;w++){let v=S[w];if(Array.isArray(v))for(let T=0,E=v.length;T<E;T++)h(v[T],w,T,P);else h(v,w,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,A,S,P){if(f(_,A,S,P)===!0){let w=_.__offset,p=_.value;if(Array.isArray(p)){let v=0;for(let T=0;T<p.length;T++){let E=p[T],C=b(E,!0);d(E,_.__data,v),v+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function d(_,A,S){typeof _=="number"||typeof _=="boolean"?A[S]=_:_.isMatrix3?(A[S]=_.elements[0],A[S+1]=_.elements[1],A[S+2]=_.elements[2],A[S+3]=0,A[S+4]=_.elements[3],A[S+5]=_.elements[4],A[S+6]=_.elements[5],A[S+7]=0,A[S+8]=_.elements[6],A[S+9]=_.elements[7],A[S+10]=_.elements[8],A[S+11]=0):ArrayBuffer.isView(_)?A.set(_.subarray(0,A.length-S),S):_.toArray(A,S)}function f(_,A,S,P){let w=_.value,p=A+"_"+S;if(Array.isArray(w)){P[p]===void 0&&(P[p]=[]);let v=P[p],T=!1;for(let E=0;E<w.length;E++)u(w[E],v,E)===!0&&(T=!0);return T}return u(w,P,p)}function u(_,A,S){if(A[S]===void 0)return typeof _=="number"||typeof _=="boolean"?A[S]=_:ArrayBuffer.isView(_)?A[S]=_.slice():A[S]=_.clone(),!0;{let P=A[S];if(typeof _=="number"||typeof _=="boolean"){if(P!==_)return A[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(P.equals(_)===!1)return P.copy(_),!0}}return!1}function g(_){let A=_.uniforms,S=0,P=16;for(let p=0,v=A.length;p<v;p++){let T=Array.isArray(A[p])?A[p]:[A[p]];for(let E=0,C=T.length;E<C;E++){let L=T[E],k=Array.isArray(L.value)?L.value:[L.value],O=Array.isArray(A[p])||Array.isArray(L.value),B=S;for(let z=0,Q=k.length;z<Q;z++){let $=k[z],se=b($,O),pe=S%P,Re=pe%se.boundary,Be=pe+Re;S+=Re,Be!==0&&P-Be<se.storage&&(S+=P-Be),z===0&&(B=S),S+=se.storage}let Z=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new Z((S-B)/Float32Array.BYTES_PER_ELEMENT),L.__offset=B}}let w=S%P;return w>0&&(S+=P-w),_.__size=S,_.__cache={},this}function b(_,A){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):je("WebGLRenderer: Unsupported uniform value type.",_),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(_){let A=_.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function x(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:x}}var X2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xn=null;function Q2(){return Xn===null&&(Xn=new mr(X2,16,16,Pi,kn),Xn.name="DFG_LUT",Xn.minFilter=jt,Xn.magFilter=jt,Xn.wrapS=Un,Xn.wrapT=Un,Xn.generateMipmaps=!1,Xn.needsUpdate=!0),Xn}var cl=class{constructor(e={}){let{canvas:t=bf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=an}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let b=u,m=new Set([Ao,To,Eo]),x=new Set([an,Pn,Bs,ji,Mo,wo]),_=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,w=null,p=[],v=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,L=null,k=null,O=null,B=null;this._outputColorSpace=Bt;let Z=0,z=0,Q=null,$=-1,se=null,pe=new Mt,Re=new Mt,Be=null,J=new tt(0),ve=0,ze=t.width,Oe=t.height,V=1,K=null,Ie=null,xe=new Mt(0,0,ze,Oe),Te=new Mt(0,0,ze,Oe),le=!1,H=new Si,j=new Ka,ne=!1,Ae=!1,me=new xt,Je=new U,We=new Mt,N={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},W=!1;function te(){return Q===null?V:1}let I=n;function $e(M,F){return t.getContext(M,F)}let Fe,Pe,re,it,qe,Ue,R,y,G,he,ce,_e,we,ie,ae,Me,He,D,ee,de,ge,Ce,ke;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Le,!1),I===null){let F="webgl2";if(I=$e(F,M),I===null)throw $e(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(M){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),Ye("WebGLRenderer: "+M.message),M}function Ke(){Fe=new ag(I),Fe.init(),ge=new V2(I,Fe),Pe=new Q1(I,Fe,e,ge),re=new B2(I,Fe),Pe.reversedDepthBuffer&&f&&re.buffers.depth.setReversed(!0),k=I.createFramebuffer(),O=I.createFramebuffer(),B=I.createFramebuffer(),it=new cg(I),qe=new T2,Ue=new H2(I,Fe,re,qe,Pe,ge,it),R=new rg(E),y=new l0(I),Ce=new Z1(I,y),G=new og(I,y,it,Ce),he=new dg(I,G,y,Ce,it),D=new hg(I,Pe,Ue),ae=new Y1(qe),ce=new E2(E,R,Fe,Pe,Ce,ae),_e=new q2(E,qe),we=new R2,ie=new D2(Fe),He=new q1(E,R,re,he,g,l),Me=new O2(E,he,Pe),ke=new Z2(I,it,Pe,re),ee=new X1(I,Fe,it),de=new lg(I,Fe,it),it.programs=ce.programs,E.capabilities=Pe,E.extensions=Fe,E.properties=qe,E.renderLists=we,E.shadowMap=Me,E.state=re,E.info=it}b!==an&&(T=new ug(b,t.width,t.height,a,s,r));let fe=new th(E,I);this.xr=fe,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let M=Fe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Fe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(M){M===void 0||M===V||(V=M,this.setSize(ze,Oe,!1))},this.getSize=function(M){return M.set(ze,Oe)},this.setSize=function(M,F,Y=!0){if(fe.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}ze=M,Oe=F,t.width=Math.floor(M*V),t.height=Math.floor(F*V),Y===!0&&(t.style.width=M+"px",t.style.height=F+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(ze*V,Oe*V).floor()},this.setDrawingBufferSize=function(M,F,Y){ze=M,Oe=F,V=Y,t.width=Math.floor(M*Y),t.height=Math.floor(F*Y),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,M,F)},this.setEffects=function(M){if(b===an){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let F=0;F<M.length;F++)if(M[F].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(pe)},this.getViewport=function(M){return M.copy(xe)},this.setViewport=function(M,F,Y,q){M.isVector4?xe.set(M.x,M.y,M.z,M.w):xe.set(M,F,Y,q),re.viewport(pe.copy(xe).multiplyScalar(te()).round())},this.getScissor=function(M){return M.copy(Te)},this.setScissor=function(M,F,Y,q){M.isVector4?Te.set(M.x,M.y,M.z,M.w):Te.set(M,F,Y,q),re.scissor(Re.copy(Te).multiplyScalar(te()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(M){re.setScissorTest(le=M)},this.setOpaqueSort=function(M){K=M},this.setTransparentSort=function(M){Ie=M},this.getClearColor=function(M){return M.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(M=!0,F=!0,Y=!0){let q=0;if(M){let X=!1;if(Q!==null){let Se=Q.texture.format;X=m.has(Se)}if(X){let Se=Q.texture.type,Ve=x.has(Se),Ee=He.getClearColor(),Ne=He.getClearAlpha(),Qe=Ee.r,et=Ee.g,dt=Ee.b;Ve?(_[0]=Qe,_[1]=et,_[2]=dt,_[3]=Ne,I.clearBufferuiv(I.COLOR,0,_)):(A[0]=Qe,A[1]=et,A[2]=dt,A[3]=Ne,I.clearBufferiv(I.COLOR,0,A))}else q|=I.COLOR_BUFFER_BIT}F&&(q|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),L=M},this.dispose=function(){t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),T!==null&&T.dispose(),He.dispose(),we.dispose(),ie.dispose(),Ue.dispose(),qe.dispose(),R.dispose(),he.dispose(),G.dispose(),Ce.dispose(),ke.dispose(),ce.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",xh),fe.removeEventListener("sessionend",bh),ki.stop()};function rt(M){M.preventDefault(),Uc("WebGLRenderer: Context Lost."),C=!0}function Xe(){Uc("WebGLRenderer: Context Restored."),C=!1;let M=it.autoReset,F=Me.enabled,Y=Me.autoUpdate,q=Me.needsUpdate,X=Me.type;Ke(),it.autoReset=M,Me.enabled=F,Me.autoUpdate=Y,Me.needsUpdate=q,Me.type=X}function Le(M){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ot(M){let F=M.target;F.removeEventListener("dispose",ot),It(F)}function It(M){Mn(M),qe.remove(M)}function Mn(M){let F=qe.get(M).programs;F!==void 0&&(F.forEach(function(Y){ce.releaseProgram(Y)}),(M.isShaderMaterial||M.isNodeMaterial)&&ce.releaseShaderCache(M))}this.renderBufferDirect=function(M,F,Y,q,X,Se){F===null&&(F=N);let Ve=X.isMesh&&X.matrixWorld.determinantAffine()<0,Ee=Au(M,F,Y,q,X);re.setMaterial(q,Ve);let Ne=Y.index,Qe=1;if(q.wireframe===!0){if(Ne=G.getWireframeAttribute(Y),Ne===void 0)return;Qe=2}let et=Y.drawRange,dt=Y.attributes.position,Ze=et.start*Qe,ht=(et.start+et.count)*Qe;Se!==null&&(Ze=Math.max(Ze,Se.start*Qe),ht=Math.min(ht,(Se.start+Se.count)*Qe)),Ne!==null?(Ze=Math.max(Ze,0),ht=Math.min(ht,Ne.count)):dt!=null&&(Ze=Math.max(Ze,0),ht=Math.min(ht,dt.count));let Rt=ht-Ze;if(Rt<0||Rt===1/0)return;Ce.setup(X,q,Ee,Y,Ne);let vt,bt=ee;if(Ne!==null&&(vt=y.get(Ne),bt=de,bt.setIndex(vt)),X.isMesh)q.wireframe===!0?(re.setLineWidth(q.wireframeLinewidth*te()),bt.setMode(I.LINES)):bt.setMode(I.TRIANGLES);else if(X.isLine){let Gt=q.linewidth;Gt===void 0&&(Gt=1),re.setLineWidth(Gt*te()),X.isLineSegments?bt.setMode(I.LINES):X.isLineLoop?bt.setMode(I.LINE_LOOP):bt.setMode(I.LINE_STRIP)}else X.isPoints?bt.setMode(I.POINTS):X.isSprite&&bt.setMode(I.TRIANGLES);if(X.isBatchedMesh)if(Fe.get("WEBGL_multi_draw"))bt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Gt=X._multiDrawStarts,Ge=X._multiDrawCounts,Kt=X._multiDrawCount,mt=Ne?y.get(Ne).bytesPerElement:1,Li=qe.get(q).currentProgram.getUniforms();for(let Wt=0;Wt<Kt;Wt++)Li.setValue(I,"_gl_DrawID",Wt),bt.render(Gt[Wt]/mt,Ge[Wt])}else if(X.isInstancedMesh)bt.renderInstances(Ze,Rt,X.count);else if(Y.isInstancedBufferGeometry){let Gt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ge=Math.min(Y.instanceCount,Gt);bt.renderInstances(Ze,Rt,Ge)}else bt.render(Ze,Rt)};function gh(M,F,Y,q){L!==null&&M.isNodeMaterial&&L.setObject(q,M),ne===!0&&ae.setState(M,Y,!1),M.transparent===!0&&M.side===yn&&M.forceSinglePass===!1?(M.side=Vt,M.needsUpdate=!0,Xs(M,F,q),M.side=Ci,M.needsUpdate=!0,Xs(M,F,q),M.side=yn):Xs(M,F,q)}this.compile=function(M,F,Y=null){Y===null&&(Y=M),L!==null&&L.renderStart(M,F,Y),w=ie.get(Y),w.init(F),v.push(w),Y.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),M!==Y&&M.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),Ae=this.localClippingEnabled,ne=ae.init(this.clippingPlanes,Ae),ne===!0&&ae.setGlobalState(this.clippingPlanes,F),L!==null&&Me.render(w.state.shadowsArray,Y,F);let q=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Se=X.material;if(Se)if(Array.isArray(Se))for(let Ve=0;Ve<Se.length;Ve++){let Ee=Se[Ve];gh(Ee,Y,F,X),q.add(Ee)}else gh(Se,Y,F,X),q.add(Se)}),w=v.pop(),L!==null&&L.renderEnd(),q},this.compileAsync=function(M,F,Y=null){let q=this.compile(M,F,Y);return new Promise(X=>{function Se(){if(q.forEach(function(Ve){let Ne=qe.get(Ve).currentProgram;(Ne===void 0||Ne.isReady())&&q.delete(Ve)}),q.size===0){X(M);return}setTimeout(Se,10)}Fe.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let vl=null;function Eu(M){vl&&vl(M)}function xh(){ki.stop()}function bh(){ki.start()}let ki=new Jf;ki.setAnimationLoop(Eu),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(M){vl=M,fe.setAnimationLoop(M),M===null?ki.stop():ki.start()},fe.addEventListener("sessionstart",xh),fe.addEventListener("sessionend",bh),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(M,F);let Y=fe.enabled===!0&&fe.isPresenting===!0,q=T!==null&&(Q===null||Y)&&T.begin(E,Q);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(F),F=fe.getCamera()),M.isScene===!0&&M.onBeforeRender(E,M,F,Q),w=ie.get(M,v.length),w.init(F),w.state.textureUnits=Ue.getTextureUnits(),v.push(w),me.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?j.setFromArrayCamera(F):H.setFromProjectionMatrix(me,bn,F.reversedDepth),Ae=this.localClippingEnabled,ne=ae.init(this.clippingPlanes,Ae),P=we.get(M,p.length),P.init(),p.push(P),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let Ve=E.xr.getDepthSensingMesh();Ve!==null&&yl(Ve,F,-1/0,E.sortObjects)}yl(M,F,0,E.sortObjects),P.finish(),L!==null&&L.updateLights(w.state.lightsArray),E.sortObjects===!0&&P.sort(K,Ie),W=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,W&&He.addToRenderList(P,M),this.info.autoReset===!0&&this.info.reset(),ne===!0&&ae.beginShadows();let X=w.state.shadowsArray;if(Me.render(X,M,F),ne===!0&&ae.endShadows(),(q&&T.hasRenderPass())===!1){let Ve=P.opaque,Ee=P.transmissive;if(w.setupLights(),F.isArrayCamera){let Ne=F.cameras;if(Ee.length>0)for(let Qe=0,et=Ne.length;Qe<et;Qe++){let dt=Ne[Qe];yh(Ve,Ee,M,dt)}W&&He.render(M);for(let Qe=0,et=Ne.length;Qe<et;Qe++){let dt=Ne[Qe];vh(P,M,dt,dt.viewport)}}else Ee.length>0&&yh(Ve,Ee,M,F),W&&He.render(M),vh(P,M,F)}Q!==null&&z===0&&(Ue.updateMultisampleRenderTarget(Q),Ue.updateRenderTargetMipmap(Q)),q&&T.end(E),M.isScene===!0&&M.onAfterRender(E,M,F),Ce.resetDefaultState(),$=-1,se=null,v.pop(),v.length>0?(w=v[v.length-1],Ue.setTextureUnits(w.state.textureUnits),ne===!0&&ae.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,p.pop(),p.length>0?P=p[p.length-1]:P=null,L!==null&&L.renderEnd()};function yl(M,F,Y,q){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)Y=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){let Ve=F.isArrayCamera?j:H;if(!M.frustumCulled||M.intersectsFrustum(Ve)){q&&We.setFromMatrixPosition(M.matrixWorld).applyMatrix4(me);let Ee=he.update(M),Ne=M.material;Ne.visible&&P.push(M,Ee,Ne,Y,We.z,null,F)}}else if(M.isMesh||M.isLine||M.isPoints){let Ve=F.isArrayCamera?j:H;if(!M.frustumCulled||M.intersectsFrustum(Ve)){let Ee=he.update(M),Ne=M.material;if(q&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),We.copy(M.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),We.copy(Ee.boundingSphere.center)),We.applyMatrix4(M.matrixWorld).applyMatrix4(me)),Array.isArray(Ne)){let Qe=Ee.groups;for(let et=0,dt=Qe.length;et<dt;et++){let Ze=Qe[et],ht=Ne[Ze.materialIndex];ht&&ht.visible&&P.push(M,Ee,ht,Y,We.z,Ze,F)}}else Ne.visible&&P.push(M,Ee,Ne,Y,We.z,null,F)}}}let Se=M.children;for(let Ve=0,Ee=Se.length;Ve<Ee;Ve++)yl(Se[Ve],F,Y,q)}function vh(M,F,Y,q){let{opaque:X,transmissive:Se,transparent:Ve}=M;w.setupLightsView(Y),ne===!0&&ae.setGlobalState(E.clippingPlanes,Y),q&&re.viewport(pe.copy(q)),X.length>0&&ia(X,F,Y),Se.length>0&&ia(Se,F,Y),Ve.length>0&&ia(Ve,F,Y),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function yh(M,F,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){let Ze=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new un(1,1,{generateMipmaps:!0,type:Ze?kn:an,minFilter:Ki,samples:Math.max(4,Pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let Se=w.state.transmissionRenderTarget[q.id],Ve=q.viewport||pe;Se.setSize(Ve.z*E.transmissionResolutionScale,Ve.w*E.transmissionResolutionScale);let Ee=E.getRenderTarget(),Ne=E.getActiveCubeFace(),Qe=E.getActiveMipmapLevel();E.setRenderTarget(Se),E.getClearColor(J),ve=E.getClearAlpha(),ve<1&&E.setClearColor(16777215,.5),E.clear(),W&&He.render(Y);let et=E.toneMapping;E.toneMapping=qn;let dt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),ne===!0&&ae.setGlobalState(E.clippingPlanes,q),ia(M,Y,q),Ue.updateMultisampleRenderTarget(Se),Ue.updateRenderTargetMipmap(Se),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let ht=0,Rt=F.length;ht<Rt;ht++){let vt=F[ht],{object:bt,geometry:Gt,material:Ge,group:Kt}=vt;if(Ge.side===yn&&bt.layers.test(q.layers)){let mt=Ge.side;Ge.side=Vt,Ge.needsUpdate=!0,_h(bt,Y,q,Gt,Ge,Kt),Ge.side=mt,Ge.needsUpdate=!0,Ze=!0}}Ze===!0&&(Ue.updateMultisampleRenderTarget(Se),Ue.updateRenderTargetMipmap(Se))}E.setRenderTarget(Ee,Ne,Qe),E.setClearColor(J,ve),dt!==void 0&&(q.viewport=dt),E.toneMapping=et}function ia(M,F,Y){let q=F.isScene===!0?F.overrideMaterial:null;for(let X=0,Se=M.length;X<Se;X++){let Ve=M[X],{object:Ee,geometry:Ne,group:Qe}=Ve,et=Ve.material;et.allowOverride===!0&&q!==null&&(et=q),Ee.layers.test(Y.layers)&&_h(Ee,F,Y,Ne,et,Qe)}}function _h(M,F,Y,q,X,Se){L!==null&&X.isNodeMaterial&&L.setObject(M,X),M.onBeforeRender(E,F,Y,q,X,Se),M.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(E,F,Y,q,M,Se),X.transparent===!0&&X.side===yn&&X.forceSinglePass===!1?(X.side=Vt,X.needsUpdate=!0,E.renderBufferDirect(Y,F,q,X,M,Se),X.side=Ci,X.needsUpdate=!0,E.renderBufferDirect(Y,F,q,X,M,Se),X.side=yn):E.renderBufferDirect(Y,F,q,X,M,Se),M.onAfterRender(E,F,Y,q,X,Se)}function Mh(M){let F=0;for(let Y of M)Y.texture!==null&&F++;return F}function Xs(M,F,Y){F.isScene!==!0&&(F=N);let q=qe.get(M),X=w.state.lights,Se=w.state.shadowsArray,Ve=X.state.version,Ee=ce.getParameters(M,X.state,Se,F,Y,w.state.lightProbeGridArray),Ne=ce.getProgramCacheKey(Ee),Qe=q.programs;q.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,q.fog=F.fog;let et=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;q.envMap=R.get(M.envMap||q.environment,et),q.envMapRotation=q.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,Qe===void 0&&(M.addEventListener("dispose",ot),Qe=new Map,q.programs=Qe,q.programVariants=new Map);let dt=Qe.get(Ne);if(dt!==void 0){if(q.currentProgram===dt&&q.lightsStateVersion===Ve)return Sh(M,Ee),dt}else Ee.uniforms=ce.getUniforms(M),L!==null&&M.isNodeMaterial&&L.build(M,Y,Ee),M.onBeforeCompile(Ee,E),dt=ce.acquireProgram(Ee,Ne),Qe.set(Ne,dt),q.uniforms=Ee.uniforms;let Ze=q.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ze.clippingPlanes=ae.uniform),Sh(M,Ee),q.needsLights=Cu(M),q.lightsStateVersion=Ve,q.needsLights&&(Ze.ambientLightColor.value=X.state.ambient,Ze.sunLights.value=X.state.sun,Ze.sunLightShadows.value=X.state.sunShadow,Ze.directionalLights.value=X.state.directional,Ze.directionalLightShadows.value=X.state.directionalShadow,Ze.spotLights.value=X.state.spot,Ze.spotLightShadows.value=X.state.spotShadow,Ze.rectAreaLights.value=X.state.rectArea,Ze.ltc_1.value=X.state.rectAreaLTC1,Ze.ltc_2.value=X.state.rectAreaLTC2,Ze.pointLights.value=X.state.point,Ze.pointLightShadows.value=X.state.pointShadow,Ze.hemisphereLights.value=X.state.hemi,Ze.sunShadowMatrix.value=X.state.sunShadowMatrix,Ze.sunShadowCascade.value=X.state.sunShadowCascade,Ze.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ze.spotLightMatrix.value=X.state.spotLightMatrix,Ze.spotLightMap.value=X.state.spotLightMap,Ze.pointShadowMatrix.value=X.state.pointShadowMatrix),q.numLightProbeGrids=Mh(w.state.lightProbeGridArray),q.currentProgram=dt,q.uniformsList=null,dt}function Tu(M,F,Y,q,X){let Se=qe.get(M),Ve=Se.currentProgram.id+","+q+","+X,Ee=Se.programVariants.get(Ve);return Ee===void 0?(Ee=Xs(M,F,Y),Se.programVariants.set(Ve,Ee)):(Se.currentProgram=Ee,Se.uniformsList=null,Se.outputColorSpace=q,Se.toneMapping=X),Ee}function wh(M){if(M.uniformsList===null){let F=M.currentProgram.getUniforms();M.uniformsList=Vs.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function Sh(M,F){let Y=qe.get(M);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function Au(M,F,Y,q,X){F.isScene!==!0&&(F=N),Ue.resetTextureUnits();let Se=F.fog,Ve=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?F.environment:null,Ee=Q===null?E.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ft.workingColorSpace,Ne=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Qe=R.get(q.envMap||Ve,Ne),et=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,dt=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ze=!!Y.morphAttributes.position,ht=!!Y.morphAttributes.normal,Rt=!!Y.morphAttributes.color,vt=qn;q.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(vt=E.toneMapping);let bt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Gt=bt!==void 0?bt.length:0,Ge=qe.get(q),Kt=w.state.lights;if(ne===!0&&(Ae===!0||M!==se)){let St=M===se&&q.id===$;ae.setState(q,M,St)}let mt=!1,Li=!1;q.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==Kt.state.version||X.isBatchedMesh&&Ge.batching===!1||!X.isBatchedMesh&&Ge.batching===!0||X.isBatchedMesh&&Ge.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ge.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ge.instancing===!1||!X.isInstancedMesh&&Ge.instancing===!0||X.isSkinnedMesh&&Ge.skinning===!1||!X.isSkinnedMesh&&Ge.skinning===!0||X.isInstancedMesh&&Ge.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ge.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ge.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ge.instancingMorph===!1&&X.morphTexture!==null||Ge.envMap!==Qe||q.fog===!0&&Ge.fog!==Se||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==ae.numPlanes||Ge.numIntersection!==ae.numIntersection)||Ge.vertexAlphas!==et||Ge.vertexTangents!==dt||Ge.morphTargets!==Ze||Ge.morphNormals!==ht||Ge.morphColors!==Rt||Ge.morphTargetsCount!==Gt||Ge.numLightProbeGrids!==Mh(w.state.lightProbeGridArray)?mt=!0:(Ge.outputColorSpace!==Ee||Ge.toneMapping!==vt)&&(Li=!0):(mt=!0,Ge.__version=q.version);let Wt=Ge.currentProgram;(mt===!0||Li===!0)&&(Wt=Li===!0?Tu(q,F,X,Ee,vt):Xs(q,F,X),L&&q.isNodeMaterial&&L.onUpdateProgram(q,Wt,Ge));let sa=!1,fi=!1,Di=!1,ut=Wt.getUniforms(),Ft=Ge.uniforms;if(re.useProgram(Wt.program)&&(sa=!0,fi=!0,Di=!0),q.id!==$&&($=q.id,fi=!0),sa||se!==M){re.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ut.setValue(I,"projectionMatrix",M.projectionMatrix),ut.setValue(I,"viewMatrix",M.matrixWorldInverse);let Lt=ut.map.cameraPosition;Lt!==void 0&&Lt.setValue(I,Je.setFromMatrixPosition(M.matrixWorld)),Pe.logarithmicDepthBuffer&&ut.setValue(I,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ut.setValue(I,"isOrthographic",M.isOrthographicCamera===!0),se!==M&&(se=M,fi=!0,Di=!0)}if(Ge.needsLights&&(Kt.state.sunShadowMap.length>0&&ut.setValue(I,"sunShadowMap",Kt.state.sunShadowMap,Ue),Kt.state.directionalShadowMap.length>0&&ut.setValue(I,"directionalShadowMap",Kt.state.directionalShadowMap,Ue),Kt.state.spotShadowMap.length>0&&ut.setValue(I,"spotShadowMap",Kt.state.spotShadowMap,Ue),Kt.state.pointShadowMap.length>0&&ut.setValue(I,"pointShadowMap",Kt.state.pointShadowMap,Ue)),X.isSkinnedMesh){ut.setOptional(I,X,"bindMatrix"),ut.setOptional(I,X,"bindMatrixInverse");let St=X.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),ut.setValue(I,"boneTexture",St.boneTexture,Ue))}X.isBatchedMesh&&(ut.setOptional(I,X,"batchingTexture"),ut.setValue(I,"batchingTexture",X._matricesTexture,Ue),ut.setOptional(I,X,"batchingIdTexture"),ut.setValue(I,"batchingIdTexture",X._indirectTexture,Ue),ut.setOptional(I,X,"batchingColorTexture"),X._colorsTexture!==null&&ut.setValue(I,"batchingColorTexture",X._colorsTexture,Ue));let wn=Y.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&D.update(X,Y,Wt),(fi||Ge.receiveShadow!==X.receiveShadow)&&(Ge.receiveShadow=X.receiveShadow,ut.setValue(I,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&F.environment!==null&&(Ft.envMapIntensity.value=F.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=Q2()),fi){if(ut.setValue(I,"toneMappingExposure",E.toneMappingExposure),Ge.needsLights&&Ru(Ft,Di),Se&&q.fog===!0&&_e.refreshFogUniforms(Ft,Se),_e.refreshMaterialUniforms(Ft,q,V,Oe,w.state.transmissionRenderTarget[M.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let St=S,Lt=0;for(let Nn of w.state.lightProbeGridArray)Nn.texture!==null&&(St.textures[Lt]=Nn.texture,St.min[Lt]=Nn.boundingBox.min,St.max[Lt]=Nn.boundingBox.max,St.resolution[Lt]=Nn.resolution,St.intensity[Lt]=Nn.intensity,Lt++);for(let Nn in St)St[Nn].length=Lt;Ft.probesSH.value=St.textures,Ft.probesMin.value=St.min,Ft.probesMax.value=St.max,Ft.probesResolution.value=St.resolution,Ft.probesIntensity.value=St.intensity}Vs.upload(I,wh(Ge),Ft,Ue)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Vs.upload(I,wh(Ge),Ft,Ue),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ut.setValue(I,"center",X.center),ut.setValue(I,"modelViewMatrix",X.modelViewMatrix),ut.setValue(I,"normalMatrix",X.normalMatrix),ut.setValue(I,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){let St=q.uniformsGroups;for(let Lt=0,Nn=St.length;Lt<Nn;Lt++){let Th=St[Lt];ke.update(Th,Wt),ke.bind(Th,Wt)}}return Wt}function Ru(M,F){M.ambientLightColor.needsUpdate=F,M.sunLights.needsUpdate=F,M.sunLightShadows.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function Cu(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(M,F,Y){let q=qe.get(M);q.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),qe.get(M.texture).__webglTexture=F,qe.get(M.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Y,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,F){let Y=qe.get(M);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(M,F=0,Y=0){Q=M,Z=F,z=Y;let q=null,X=!1,Se=!1;if(M){let Ee=qe.get(M);if(Ee.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(I.FRAMEBUFFER,Ee.__webglFramebuffer),pe.copy(M.viewport),Re.copy(M.scissor),Be=M.scissorTest,re.viewport(pe),re.scissor(Re),re.setScissorTest(Be),$=-1;return}else if(Ee.__webglFramebuffer===void 0)Ue.setupRenderTarget(M);else if(Ee.__hasExternalTextures)Ue.rebindTextures(M,qe.get(M.texture).__webglTexture,qe.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let et=M.depthTexture;if(Ee.__boundDepthTexture!==et){if(et!==null&&qe.has(et)&&(M.width!==et.image.width||M.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(M)}}let Ne=M.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Se=!0);let Qe=qe.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Qe[F])?q=Qe[F][Y]:q=Qe[F],X=!0):M.samples>0&&Ue.useMultisampledRTT(M)===!1?q=qe.get(M).__webglMultisampledFramebuffer:Array.isArray(Qe)?q=Qe[Y]:q=Qe,pe.copy(M.viewport),Re.copy(M.scissor),Be=M.scissorTest}else pe.copy(xe).multiplyScalar(V).round(),Re.copy(Te).multiplyScalar(V).round(),Be=le;if(Y!==0&&(q=k),re.bindFramebuffer(I.FRAMEBUFFER,q)&&re.drawBuffers(M,q),re.viewport(pe),re.scissor(Re),re.setScissorTest(Be),X){let Ee=qe.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ee.__webglTexture,Y)}else if(Se){let Ee=F;for(let Ne=0;Ne<M.textures.length;Ne++){let Qe=qe.get(M.textures[Ne]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ne,Qe.__webglTexture,Y,Ee)}}else if(M!==null&&Y!==0){let Ee=qe.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ee.__webglTexture,Y)}$=-1};function Eh(M){let F=qe.get(M);return(F.__readFormat!==M.format||F.__readType!==M.type)&&(F.__readFormat=M.format,F.__readType=M.type,F.__formatReadable=Pe.textureFormatReadable(M.format),F.__typeReadable=Pe.textureTypeReadable(M.type)),F}this.readRenderTargetPixels=function(M,F,Y,q,X,Se,Ve,Ee=0){if(!(M&&M.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=qe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ne=Ne[Ve]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne){let Qe=re.getBoundFramebuffer(I.READ_FRAMEBUFFER);re.bindFramebuffer(I.READ_FRAMEBUFFER,Ne);try{let et=M.textures[Ee],dt=et.format,Ze=et.type;M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ee);let ht=Eh(et);if(ht.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-q&&Y>=0&&Y<=M.height-X&&I.readPixels(F,Y,q,X,ge.convert(dt),ge.convert(Ze),Se)}finally{re.bindFramebuffer(I.READ_FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(M,F,Y,q,X,Se,Ve,Ee=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=qe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ne=Ne[Ve]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne)if(F>=0&&F<=M.width-q&&Y>=0&&Y<=M.height-X){let Qe=re.getBoundFramebuffer(I.READ_FRAMEBUFFER);re.bindFramebuffer(I.READ_FRAMEBUFFER,Ne);let et=M.textures[Ee],dt=et.format,Ze=et.type;M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ee);let ht=Eh(et);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Rt),I.bufferData(I.PIXEL_PACK_BUFFER,Se.byteLength,I.STREAM_READ),I.readPixels(F,Y,q,X,ge.convert(dt),ge.convert(Ze),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),re.bindFramebuffer(I.READ_FRAMEBUFFER,Qe);let vt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await yf(I,vt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Rt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Se),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(Rt),I.deleteSync(vt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,F=null,Y=0){let q=Math.pow(2,-Y),X=Math.floor(M.image.width*q),Se=Math.floor(M.image.height*q),Ve=F!==null?F.x:0,Ee=F!==null?F.y:0;Ue.setTexture2D(M,0),re.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,Y,0,0,Ve,Ee,X,Se),re.unbindTexture()},this.copyTextureToTexture=function(M,F,Y=null,q=null,X=0,Se=0){let Ve,Ee,Ne,Qe,et,dt,Ze,ht,Rt,vt=M.isCompressedTexture?M.mipmaps[Se]:M.image;if(Y!==null)Ve=Y.max.x-Y.min.x,Ee=Y.max.y-Y.min.y,Ne=Y.isBox3?Y.max.z-Y.min.z:1,Qe=Y.min.x,et=Y.min.y,dt=Y.isBox3?Y.min.z:0;else{let ut=Math.pow(2,-X);Ve=Math.floor(M.width*ut),Ee=Math.floor(M.height*ut),M.isDataArrayTexture?Ne=vt.depth:M.isData3DTexture?Ne=Math.floor(vt.depth*ut):Ne=1,Qe=0,et=0,dt=0}q!==null?(Ze=q.x,ht=q.y,Rt=q.z):(Ze=0,ht=0,Rt=0);let bt=ge.convert(F.format),Gt=ge.convert(F.type),Ge;F.isData3DTexture?(Ue.setTexture3D(F,0),Ge=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ue.setTexture2DArray(F,0),Ge=I.TEXTURE_2D_ARRAY):(Ue.setTexture2D(F,0),Ge=I.TEXTURE_2D),re.activeTexture(I.TEXTURE0),re.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),re.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),re.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);let Kt=re.getParameter(I.UNPACK_ROW_LENGTH),mt=re.getParameter(I.UNPACK_IMAGE_HEIGHT),Li=re.getParameter(I.UNPACK_SKIP_PIXELS),Wt=re.getParameter(I.UNPACK_SKIP_ROWS),sa=re.getParameter(I.UNPACK_SKIP_IMAGES);re.pixelStorei(I.UNPACK_ROW_LENGTH,vt.width),re.pixelStorei(I.UNPACK_IMAGE_HEIGHT,vt.height),re.pixelStorei(I.UNPACK_SKIP_PIXELS,Qe),re.pixelStorei(I.UNPACK_SKIP_ROWS,et),re.pixelStorei(I.UNPACK_SKIP_IMAGES,dt);let fi=M.isDataArrayTexture||M.isData3DTexture,Di=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){let ut=qe.get(M),Ft=qe.get(F),wn=qe.get(ut.__renderTarget),St=qe.get(Ft.__renderTarget);re.bindFramebuffer(I.READ_FRAMEBUFFER,wn.__webglFramebuffer),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Lt=0;Lt<Ne;Lt++)fi&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,qe.get(M).__webglTexture,X,dt+Lt),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,qe.get(F).__webglTexture,Se,Rt+Lt)),I.blitFramebuffer(Qe,et,Qe+Ve,et+Ee,Ze,ht,Ze+Ve,ht+Ee,I.DEPTH_BUFFER_BIT,I.NEAREST);re.bindFramebuffer(I.READ_FRAMEBUFFER,null),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(X!==0||M.isRenderTargetTexture||qe.has(M)){let ut=qe.get(M),Ft=qe.get(F);re.bindFramebuffer(I.READ_FRAMEBUFFER,O),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,B);for(let wn=0;wn<Ne;wn++)fi?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ut.__webglTexture,X,dt+wn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ut.__webglTexture,X),Di?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ft.__webglTexture,Se,Rt+wn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ft.__webglTexture,Se),X!==0?I.blitFramebuffer(Qe,et,Qe+Ve,et+Ee,Ze,ht,Ze+Ve,ht+Ee,I.COLOR_BUFFER_BIT,I.NEAREST):Di?I.copyTexSubImage3D(Ge,Se,Ze,ht,Rt+wn,Qe,et,Ve,Ee):I.copyTexSubImage2D(Ge,Se,Ze,ht,Qe,et,Ve,Ee);re.bindFramebuffer(I.READ_FRAMEBUFFER,null),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Di?M.isDataTexture||M.isData3DTexture?I.texSubImage3D(Ge,Se,Ze,ht,Rt,Ve,Ee,Ne,bt,Gt,vt.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(Ge,Se,Ze,ht,Rt,vt.width,vt.height,Ne,bt,vt.data):I.texSubImage3D(Ge,Se,Ze,ht,Rt,Ve,Ee,Ne,bt,Gt,vt):M.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Se,Ze,ht,Ve,Ee,bt,Gt,vt.data):M.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Se,Ze,ht,vt.width,vt.height,bt,vt.data):I.texSubImage2D(I.TEXTURE_2D,Se,Ze,ht,Ve,Ee,bt,Gt,vt);re.pixelStorei(I.UNPACK_ROW_LENGTH,Kt),re.pixelStorei(I.UNPACK_IMAGE_HEIGHT,mt),re.pixelStorei(I.UNPACK_SKIP_PIXELS,Li),re.pixelStorei(I.UNPACK_SKIP_ROWS,Wt),re.pixelStorei(I.UNPACK_SKIP_IMAGES,sa),Se===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&I.generateMipmap(Ge),re.unbindTexture()},this.initRenderTarget=function(M){qe.get(M).__webglFramebuffer===void 0&&Ue.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ue.setTextureCube(M,0):M.isData3DTexture?Ue.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ue.setTexture2DArray(M,0):Ue.setTexture2D(M,0),re.unbindTexture()},this.resetState=function(){Z=0,z=0,Q=null,re.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var jr=new U;function _n(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;jr.copy(e),jr[n]=0,jr.normalize();let c=.5*o/(o+a),h=1-jr.angleTo(i)/l;return Math.sign(jr[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Jt=class i extends rn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new U,c=new U,h=new U(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,g=d.length/6,b=new U,m=.5/o;for(let x=0,_=0;x<d.length;x+=3,_+=2)switch(l.fromArray(d,x),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[x+0]=h.x*Math.sign(l.x)+c.x*r,d[x+1]=h.y*Math.sign(l.y)+c.y*r,d[x+2]=h.z*Math.sign(l.z)+c.z*r,f[x+0]=c.x,f[x+1]=c.y,f[x+2]=c.z,Math.floor(x/g)){case 0:b.set(1,0,0),u[_+0]=_n(b,c,"z","y",r,n),u[_+1]=1-_n(b,c,"y","z",r,t);break;case 1:b.set(-1,0,0),u[_+0]=1-_n(b,c,"z","y",r,n),u[_+1]=1-_n(b,c,"y","z",r,t);break;case 2:b.set(0,1,0),u[_+0]=1-_n(b,c,"x","z",r,e),u[_+1]=_n(b,c,"z","x",r,n);break;case 3:b.set(0,-1,0),u[_+0]=1-_n(b,c,"x","z",r,e),u[_+1]=1-_n(b,c,"z","x",r,n);break;case 4:b.set(0,0,1),u[_+0]=1-_n(b,c,"x","y",r,e),u[_+1]=1-_n(b,c,"y","x",r,t);break;case 5:b.set(0,0,-1),u[_+0]=_n(b,c,"x","y",r,e),u[_+1]=1-_n(b,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var fl=class extends Wi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new rn;e.deleteAttribute("uv");let t=new wt({side:Vt}),n=new wt,s=new In(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ct(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new wi(e,n,6),a=new kt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Ct(e,qs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ct(e,qs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Ct(e,qs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new Ct(e,qs(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new Ct(e,qs(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let u=new Ct(e,qs(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function qs(i){return new kr({color:0,emissive:16777215,emissiveIntensity:i})}var lu={Katze:'<path fill="#f0a143" d="M14 22L18 6 30 15H42L54 6 58 22Q64 50 36 56Q8 50 14 22Z"/><path d="M28 40q4 5 8 0q4 5 8 0M36 36v4M8 34l12 2M8 44l12-3M64 34l-12 2M64 44l-12-3"/><circle cx="26" cy="29" r="3" fill="#14181f"/><circle cx="46" cy="29" r="3" fill="#14181f"/>',Donut:'<circle cx="36" cy="32" r="25" fill="#e8b57a"/><path fill="#ef7fa7" d="M36 10c14 0 22 9 22 21s-5 10-8 15-7 3-14 6-10-3-16-5-6-8-6-16 8-21 22-21Z"/><circle cx="36" cy="32" r="8" fill="#fff"/><path d="M22 22l5 3M46 18l-3 5M52 34l-5 1M20 38l5-1M40 48l1-5M30 47l-1-4" stroke="#fff"/>',Krone:'<path fill="#f2c14b" d="M8 50L6 18 22 32 36 10 50 32 66 18 64 50Z"/><path d="M9 43h54"/><circle cx="36" cy="36" r="4" fill="#d2402b"/><circle cx="20" cy="38" r="3" fill="#3f7fd0"/><circle cx="52" cy="38" r="3" fill="#3f7fd0"/>'},nh={lunten:'<path d="M8 28q21-16 42 0t42 0M8 50q21 16 42 0t42 0M8 72q21-16 42 0t42 0"/>',krakel:'<path d="M52 47a6 6 0 0 1 8 7a13 13 0 0 1-24 3a21 21 0 0 1 17-30a28 28 0 0 1 30 28a34 34 0 0 1-68 2q-1-10-8-14M38 90v8M64 90v8"/>',hoer:'<path d="M12 18h56v36H40L26 68V54H12Z"/><path d="M78 36h12v32H78v12L64 68H50"/>',flug:'<path d="M10 88Q24 22 66 24" stroke-dasharray="9 9"/><path d="M76 6l5 15 15 5-15 5-5 15-5-15-15-5 15-5Z" fill="currentColor"/>',frosch:'<path d="M16 74Q4 48 24 42Q18 18 36 20Q48 22 46 36h8Q52 22 64 20Q82 18 76 42Q96 48 84 74Q50 92 16 74Z"/><circle cx="35" cy="32" r="3" fill="currentColor"/><circle cx="65" cy="32" r="3" fill="currentColor"/><path d="M32 58q18 14 36 0"/>',knopf:'<ellipse cx="50" cy="66" rx="42" ry="16"/><path d="M20 60V42q0-16 30-16t30 16v18q0 14-30 14T20 60Z"/><ellipse cx="50" cy="41" rx="30" ry="12"/>',heuler:'<path d="M10 38h16L54 16v68L26 62H10Z"/><path d="M66 36q10 14 0 28M78 26q18 24 0 48"/>'},ih=(i,e="")=>`<svg class="zeichen ${e}" viewBox="0 0 100 100" aria-hidden="true">${nh[i]}</svg>`,ea=i=>`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`,Zs=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),cu=i=>{let e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstElementChild};var ts=3.7,hi=2.56,Yn=1.6,nn=1.1,pl=.08,J2=i=>(i-1)*(nn+pl),K2=i=>(.5-i)*(nn+pl),hu={2:[3,5],3:[3,5,7],4:[0,5,6,10],5:[0,3,5,6,10],6:[0,3,4,5,6,10],7:[0,2,3,5,6,8,10]},ns=Math.PI*2;function rh(i,e,t){let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d"),i,e),n}function on(i,e,t){let n=new $i(rh(i,e,t));return n.colorSpace=Bt,n.anisotropy=4,n}var sh=(i,e,t,n,s,r)=>{i.beginPath(),i.roundRect(e,t,n,s,r)};function ln(i,e,t,n,s,r,o="Titel",a){i.font=`${o==="Titel"?800:600} ${s}px ${o}, "Arial Narrow", sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillStyle=r,i.fillText(e,t,n,a)}function du(i,e,t,n,s,r,o=5){let a=document.createElementNS("http://www.w3.org/2000/svg","svg");a.innerHTML=nh[e],i.save(),i.translate(t-s/2,n-s/2),i.scale(s/100,s/100),i.strokeStyle=i.fillStyle=r,i.lineWidth=o,i.lineCap=i.lineJoin="round";for(let l of a.children){let c=d=>Number(l.getAttribute(d)),h;l.tagName==="path"?h=new Path2D(l.getAttribute("d")):(h=new Path2D,h.ellipse(c("cx"),c("cy"),c("r")||c("rx"),c("r")||c("ry"),0,0,ns)),i.setLineDash((l.getAttribute("stroke-dasharray")||"").split(" ").filter(Boolean).map(Number)),l.getAttribute("fill")==="currentColor"&&i.fill(h),i.stroke(h)}i.restore()}function fu(i,e,t,n=40,s="#f3b51d",r="#17191f"){i.fillStyle=s,i.fillRect(0,0,e,t),i.fillStyle=r;for(let o=-t;o<e+t;o+=n*2)i.beginPath(),i.moveTo(o,t),i.lineTo(o+t,0),i.lineTo(o+t+n,0),i.lineTo(o+n,t),i.fill()}function ul(i,e,t,n,s){let r=Ot.zufall(n*7);for(let o=0;o<n;o++){i.strokeStyle=r()<.5?`rgba(255,255,255,${s*r()})`:`rgba(0,0,0,${s*r()})`,i.lineWidth=.6+r();let a=r()*e,l=r()*t,c=r()*.5-.25,h=10+r()*e*.25;i.beginPath(),i.moveTo(a,l),i.lineTo(a+Math.cos(c)*h,l+Math.sin(c)*h),i.stroke()}}var j2=["abcdef","bc","abged","abgcd","fgbc","afgcd","afgedc","abc","abcdefg","abcdfg"],ex={a:[0,0,1,0],b:[1,0,1,1],c:[1,1,1,2],d:[0,2,1,2],e:[0,1,0,2],f:[0,0,0,1],g:[0,1,1,1]};function tx(i,e,t,n,s){i.fillStyle="#080405",i.fillRect(0,0,e,t);let r=`${Math.floor(n/60)}${String(n%60).padStart(2,"0")}`.padStart(4," "),o=s?"#ff3a22":"#ff7a1c",a=e*.15,l=t*.33,c=t*.17,h=[.07,.29,.56,.78];i.lineCap="round",i.lineWidth=e*.028;let d=(f,u,g)=>{let[b,m,x,_]=ex[u],A=(p,v)=>f+p*a+(2-v)*l*.06,S=e*.02,P=Math.sign(x-b)*S,w=Math.sign(_-m)*S;i.strokeStyle=g?o:"rgba(255,110,40,.07)",i.shadowColor=o,i.shadowBlur=g?e*.035:0,i.beginPath(),i.moveTo(A(b,m)+P,c+m*l+w),i.lineTo(A(x,_)-P,c+_*l-w),i.stroke()};[...r].forEach((f,u)=>{for(let g of"abcdefg")d(e*h[u],g,f!==" "&&j2[f].includes(g))}),i.shadowBlur=e*.03,i.fillStyle=o;for(let f of[.38,.64])i.beginPath(),i.arc(e*.51,t*f,e*.017,0,ns),i.fill();i.shadowBlur=0}var ml=class{constructor(e,{leinwand:t=!1}={}){this.leinwand=t,this.flaeche=e,this.uhren=[],this.anim=new Set,this.zeit=0,this.lebt=!0,this.yaw=this.zielYaw=-.5,this.pitch=this.zielPitch=.22,this.schwung=0,this.selbst=0,this.lage={x:0,y:0,s:1},this.zielLage={x:0,y:0,s:1},this.nah=0,this.zielNah=0,this.nahPlatz=0,this.wackel=0,this.rest=1;let n=this.r=new cl({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.toneMapping=Br,n.toneMappingExposure=1.02,t&&(n.shadowMap.enabled=!0,n.shadowMap.type=Qi);let s=this.szene=new Wi,r=new Gs(n);this.umgebung=r.fromScene(new fl,.04),s.environment=this.umgebung.texture,s.environmentIntensity=.4,r.dispose(),this.kam=new Xt(30,1,.1,60),s.add(new Dr("#a9c4ff","#2a1a14",.45));let o=new Ur("#fff0d8",2.5);o.position.set(3.5,5.5,6),s.add(o),t&&(o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:2,far:16}),o.shadow.bias=-6e-4,o.shadow.normalBias=.02,o.shadow.radius=3);let a=new In("#4f8dff",26,14);a.position.set(-5,1.5,1.5),s.add(a);let l=new In("#ff3f8a",5,6);l.position.set(4.5,-1.5,-2.5),s.add(l),this.traeger=new Dt,this.kipp=new Dt,this.bombe=new Dt,this.traeger.add(this.kipp),this.kipp.add(this.bombe),s.add(this.traeger),this.stoffe(),this.koerper(),this.aufsatz(),this.funken(),t&&this.podest(),this.groesse(),this.beob=new ResizeObserver(()=>this.groesse()),this.beob.observe(e.parentElement),this.letzte=performance.now();let c=h=>{this.lebt&&(this.raf=requestAnimationFrame(c),this.bild(h))};this.raf=requestAnimationFrame(c)}stoffe(){let e=on(256,256,(n,s,r)=>{n.fillStyle="#8d8d8d",n.fillRect(0,0,s,r);let o=Ot.zufall(3);for(let a=0;a<2600;a++){let l=90+o()*110|0;n.fillStyle=`rgba(${l},${l},${l},.35)`,n.beginPath(),n.arc(o()*s,o()*r,1+o()*3.2,0,ns),n.fill()}});e.colorSpace=Dn,e.wrapS=e.wrapT=Gi,e.repeat.set(2,2);let t=n=>new wt(n);this.m={lack:t({color:"#7c1f22",metalness:.55,roughness:.62,roughnessMap:e,bumpMap:e,bumpScale:.7}),stahl:t({color:"#aab4c2",metalness:.95,roughness:.34,roughnessMap:e}),dunkel:t({color:"#1b2030",metalness:.75,roughness:.5}),messing:t({color:"#e0a83c",metalness:1,roughness:.27}),schwarz:t({color:"#0b0d13",metalness:.2,roughness:.75}),gummi:t({color:"#15171d",metalness:0,roughness:.55}),glas:new Pr({color:"#dff0ff",metalness:0,roughness:.06,transparent:!0,opacity:.22,clearcoat:1,depthWrite:!1})}}netz(e,t,n=0,s=0,r=0,o=this.bombe){let a=new Ct(e,t);return a.position.set(n,s,r),this.leinwand&&(a.castShadow=!0,a.receiveShadow=!0),o.add(a),a}koerper(){let e=this.m;this.netz(new Jt(ts,hi,Yn,4,.13),e.lack);let t=new Jt(ts-.3,.1,.1,2,.03),n=new Jt(.1,hi-.3,.1,2,.03),s=new Jt(.1,.1,Yn-.3,2,.03),r=new Jt(.3,.3,.3,4,.07);for(let d of[-1,1])for(let f of[-1,1]){this.netz(t,e.stahl,0,d*(hi/2-.03),f*(Yn/2-.03)),this.netz(n,e.stahl,d*(ts/2-.03),0,f*(Yn/2-.03)),this.netz(s,e.stahl,d*(ts/2-.03),f*(hi/2-.03),0);for(let u of[-1,1])this.netz(r,e.messing,d*(ts/2-.09),f*(hi/2-.09),u*(Yn/2-.09))}let o=[];for(let d of[-1,1])for(let f=0;f<4;f++)for(let u=0;u<3;u++)o.push([(f-1.5)*(nn+pl),(u-1)*(nn+pl),d*(Yn/2+.012),"z"]);for(let d of[-1,1])for(let f of[-1,1])for(let u of[-1,1])o.push([d*(ts/2+.012),f*(hi/2-.3),u*(Yn/2-.2),"x"]);let a=new Ht(.036,.042,.03,10),l=new wi(a,e.stahl,o.length),c=new kt;o.forEach(([d,f,u,g],b)=>{c.position.set(d,f,u),c.rotation.set(g==="z"?Math.PI/2:0,0,g==="x"?Math.PI/2:0),c.updateMatrix(),l.setMatrixAt(b,c.matrix)}),this.bombe.add(l);for(let d of[-1,1])for(let f of[-1,1])this.netz(new Ht(.15,.18,.12,20),e.gummi,d*1.45,-hi/2-.05,f*.5);let h=this.netz(new tn(1.9,.66),new wt({map:on(768,256,(d,f,u)=>{d.fillStyle="#e9dfc4",d.fillRect(0,0,f,u),ln(d,"Bitte nicht umdrehen",f/2,u*.36,78,"#1a1d26"),ln(d,"Sie haben sie umgedreht, oder?",f/2,u*.7,44,"#8f2420","Eng")}),roughness:.8}),0,-hi/2-.006,0);h.rotation.x=Math.PI/2,this.wechsel=new Dt,this.bombe.add(this.wechsel)}aufsatz(){let e=this.m,t=hi/2,n=(d,f,u)=>new wt({roughness:.6,map:on(512,256,(g,b,m)=>{g.fillStyle=d,g.fillRect(0,0,b,m),g.fillStyle=f,g.fillRect(0,0,b,18),g.fillRect(0,m-18,b,18);for(let x of[b*.25,b*.75])g.save(),g.translate(x,m/2),g.rotate(Math.PI/2),ln(g,u,0,0,74,f,"Titel",m*.8),g.restore()})}),s=n("#c3202b","#ffd36a","WUMMS"),r=new wt({color:"#e9d9b0",roughness:.85}),o=new Ht(.17,.17,1.5,24),a=new Dt;a.position.set(-.72,t+.2,0),this.bombe.add(a);for(let[d,f]of[[0,-.36],[0,0],[0,.36],[.31,-.18],[.31,.18]]){let u=this.netz(o,[s,r,r],0,d,f,a);u.rotation.z=Math.PI/2,u.rotation.x=d*9+f*5}for(let d of[-.42,.42]){let f=new Ei([[0,-.18,-.55],[0,.12,-.56],[0,.47,-.3],[0,.51,0],[0,.47,.3],[0,.12,.56],[0,-.18,.55]].map(u=>new U(...u)));this.netz(new Xi(f,30,.035,8),e.gummi,d,0,0,a)}this.raketen=[],[["#2f86ea","#f4f0e2","JENA",.55,-.2,.95],["#f4f0e2","#d8262f","2027",1,.22,1.15],["#2fae5c","#ffe08a","ZISCH",1.42,-.18,.85]].forEach(([d,f,u,g,b,m])=>{this.netz(new Ht(.2,.22,.36,24),e.dunkel,g,t+.18,b),this.netz(new Ds(.2,.025,8,28),e.messing,g,t+.36,b).rotation.x=Math.PI/2;let x=new Dt;x.position.set(g,t+.24,b),this.bombe.add(x),this.netz(new Ht(.15,.15,m,24),[n(d,f,u),r,r],0,m/2,0,x),this.netz(new _r(.2,.36,24),new wt({color:f,roughness:.45,metalness:.1}),0,m+.18,0,x),this.raketen.push(x),x.userData.heim=x.position.clone()});let l=(d,f)=>this.netz(new Xi(new Ei(f.map(u=>new U(...u))),40,.032,8),new wt({color:d,roughness:.38})),c=Yn/2;l("#ffc12e",[[.02,t+.2,.3],[.2,t+.42,.5],[.32,t+.2,c+.04],[.3,t-.02,c+.09],[.3,t-.16,c+.02]]),l("#2f86ea",[[.02,t+.18,.05],[.24,t+.5,.35],[.16,t+.22,c+.05],[.14,t,c+.1],[.16,t-.16,c+.02]]),l("#2fae5c",[[1.42,t+.06,-.3],[1.5,t+.2,-.62],[1.5,t+.06,-c-.06],[1.2,t-.02,-c-.09],[.9,t-.12,-c-.02]]),l("#e5402c",[[-1.46,t+.2,-.2],[-1.68,t+.34,-.36],[-1.76,t+.1,-c+.1],[-1.6,t,-c-.08],[-1.2,t-.12,-c-.02]]),l("#f7f3e6",[[-1.46,t+.2,.2],[-1.75,t+.36,.36],[-1.92,t+.05,.3],[-1.92,t-.12,.24],[-1.86,t-.24,.24]]),this.schnur=new Ei([[-.72,t+.62,0],[-.78,t+.95,.05],[-.45,t+1.2,.12],[-.05,t+.98,.2],[-.2,t+.72,.34],[-.62,t+.86,.46],[-1,t+1.18,.36],[-1.42,t+1.3,.1],[-1.7,t+1.05,-.05]].map(d=>new U(...d)));let h=on(64,64,d=>{d.fillStyle="#d9c39a",d.fillRect(0,0,64,64),d.strokeStyle="#6b5433",d.lineWidth=9;for(let f=-64;f<128;f+=26)d.beginPath(),d.moveTo(f,64),d.lineTo(f+64,0),d.stroke()});h.wrapS=h.wrapT=Gi,h.repeat.set(30,1),this.schnurN=160,this.lunte=this.netz(new Xi(this.schnur,this.schnurN,.042,8),new wt({map:h,roughness:.95})),this.glut=this.netz(new Ls(.06,12,8),new Cn({color:"#fff2b0"})),this.glut.castShadow=!1,this.glutLicht=new In("#ff9a2e",0,5),this.bombe.add(this.glutLicht)}schein(){return this._schein??=on(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"#fff"),t.addColorStop(.25,"rgba(255,255,255,.8)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64)})}punkte(e,t,n){let s=new Qt;s.setAttribute("position",new sn(new Float32Array(e*3).fill(999),3)),s.setAttribute("color",new sn(new Float32Array(e*3),3));let r=new xr(s,new Cs({size:t,map:this.schein(),vertexColors:!0,transparent:!0,blending:Os,depthWrite:!1}));return r.frustumCulled=!1,n.add(r),{p:r,t:Array.from({length:e},()=>({l:0})),i:0}}funken(){this.fk=this.punkte(this.leinwand?90:40,.09,this.bombe),this.brennt=!1}podest(){let e=new Dt;e.position.y=-2.35,this.szene.add(e),this.podestG=e;let t=this.netz(new Ht(2.7,2.9,.22,72),new wt({color:"#0c1228",metalness:.55,roughness:.5,envMapIntensity:.25}),0,0,0,e);t.castShadow=!1,this.ring=this.netz(new Ds(2.62,.035,10,96),new Cn({color:"#ffc53d"}),0,.12,0,e),this.ring.rotation.x=Math.PI/2,this.ring.castShadow=!1;let n=this.netz(new Ht(1.5,2.4,1.5,48,1,!0),new Cn({transparent:!0,opacity:.16,side:yn,depthWrite:!1,blending:Os,map:on(8,128,(s,r,o)=>{let a=s.createLinearGradient(0,0,0,o);a.addColorStop(0,"#000"),a.addColorStop(1,"#ffb43b"),s.fillStyle=a,s.fillRect(0,0,r,o)})}),0,.85,0,e);n.castShadow=n.receiveShadow=!1}runde(e){this.leere(),this.typen=e.typen;let t=this.m;this.module=[],this.ziele=[];let n=hu[e.typen.length]||hu[7],s=new Set([1,...n]),r=(()=>{let l=nn/2,c=nn/2-.09,h=new Ps,d=new qi;return h.moveTo(-l,-l),h.lineTo(l,-l),h.lineTo(l,l),h.lineTo(-l,l),h.closePath(),d.moveTo(-c,-c),d.lineTo(-c,c),d.lineTo(c,c),d.lineTo(c,-c),d.closePath(),h.holes.push(d),new Ir(h,{depth:.09,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2})})();this.platzGruppe=l=>{let c=new Dt,h=l>5,d=l%6;return c.position.set((h?-1:1)*J2(d%3),K2(Math.floor(d/3)),(h?-1:1)*(Yn/2)),c.rotation.y=h?Math.PI:0,this.wechsel.add(c),c},this.bauUhr(this.platzGruppe(1),r,e.fehler||0),e.typen.forEach((l,c)=>{let h=this.platzGruppe(n[c]),d=Ot.module.find(g=>g.id===l),f={i:c,typ:l,platz:n[c],g:h,fertig:!1,klappen:[]};this.netz(r,t.stahl,0,0,0,h),f.led=this.netz(new Ls(.042,14,10),new wt({color:"#3a0d0a",emissive:"#ff3a22",emissiveIntensity:1.4,roughness:.3}),nn/2-.045,nn/2-.045,.1,h),f.led.castShadow=!1;let u=nn-.18;if(this.leinwand){f.innen=this.netz(new tn(u,u),new wt({color:"#0b120e",emissive:"#ffffff",emissiveIntensity:0,emissiveMap:this.gutTextur(),roughness:.6}),0,0,.012,h);let g=rh(512,512,(b,m,x)=>this.maleKlappe(b,m,x,l,d));for(let b of[-1,1]){let m=new Dt;m.position.set(b*u/2,0,.07),h.add(m);let x=new $i(g);x.colorSpace=Bt,x.anisotropy=4,x.repeat.set(.5,1),x.offset.set(b<0?0:.5,0);let _=new wt({map:x,metalness:.7,roughness:.42,bumpMap:x,bumpScale:.8});this.netz(new rn(u/2-.006,u,.035),[t.stahl,t.stahl,t.stahl,t.stahl,_,t.stahl],-b*u/4,0,0,m),f.klappen.push({angel:m,s:b})}}else{f.tafel=new wt({map:on(384,384,(b,m,x)=>this.maleTafel(b,m,x,l,d,!1)),roughness:.42,metalness:.25,emissive:"#ffffff",emissiveIntensity:.22}),f.tafel.emissiveMap=f.tafel.map;let g=this.netz(new rn(u,u,.05),[t.dunkel,t.dunkel,t.dunkel,t.dunkel,f.tafel,t.dunkel],0,0,.035,h);g.userData.i=c,this.ziele.push(g)}this.module.push(f)});let o=[this.dekoGitter,this.dekoSchild,this.dekoStreifen],a=0;for(let l=0;l<12;l++)if(!s.has(l)){let c=this.platzGruppe(l);o[(a+++l)%3].call(this,c)}this.merkmale(e.M),e.fertig?.forEach((l,c)=>{l&&this.fertig(c,!0)})}leere(){this.wechsel.traverse(e=>{e.isMesh&&(e.geometry.dispose(),(Array.isArray(e.material)?e.material:[e.material]).forEach(t=>{Object.values(this.m).includes(t)||(t.map?.dispose(),t.dispose())}))}),this.wechsel.clear()}gutTextur(){return this._gut??=on(256,256,(e,t,n)=>{let s=e.createRadialGradient(t/2,n/2,10,t/2,n/2,t*.7);s.addColorStop(0,"#2fe07a"),s.addColorStop(1,"#06361c"),e.fillStyle=s,e.fillRect(0,0,t,n),e.strokeStyle="#f2fff6",e.lineWidth=30,e.lineCap=e.lineJoin="round",e.beginPath(),e.moveTo(66,134),e.lineTo(112,180),e.lineTo(194,78),e.stroke()})}maleKlappe(e,t,n,s,r){let o=e.createLinearGradient(0,0,t,n);o.addColorStop(0,"#9aa5b5"),o.addColorStop(.5,"#c6ced9"),o.addColorStop(1,"#818c9d"),e.fillStyle=o,e.fillRect(0,0,t,n),ul(e,t,n,90,.22),e.save(),e.beginPath(),e.rect(0,0,t,58),e.rect(0,n-58,t,58),e.clip(),fu(e,t,n,34),e.restore(),du(e,s,t/2,n*.43,210,"#1b2233",6.5),ln(e,r.name,t/2,n*.755,74,"#1b2233","Titel",t*.9),e.fillStyle="rgba(0,0,0,.55)",e.fillRect(t/2-3,0,6,n)}maleTafel(e,t,n,s,r,o){let a=e.createLinearGradient(0,0,0,n);a.addColorStop(0,o?"#1c7a44":"#f8ecca"),a.addColorStop(1,o?"#0c3f22":"#dcc792"),e.fillStyle=a,e.fillRect(0,0,t,n);let l=o?"#dfffe9":"#1d2436";e.fillStyle=o?"#0a2f1a":"#1d2436",e.fillRect(0,0,t,84),ln(e,r.name,t/2,45,62,o?"#8ff0b2":"#ffc53d","Titel",t*.92),o?(e.strokeStyle=l,e.lineWidth=34,e.lineCap=e.lineJoin="round",e.beginPath(),e.moveTo(t*.27,n*.62),e.lineTo(t*.44,n*.77),e.lineTo(t*.74,n*.42),e.stroke()):du(e,s,t/2,n*.61,210,l,6)}bauUhr(e,t,n){let s=this.m;this.netz(t,s.messing,0,0,0,e),this.netz(new tn(nn-.16,nn-.16),s.schwarz,0,0,.01,e),this.uhrC=rh(384,224,()=>{}),this.uhrT=new $i(this.uhrC),this.uhrT.colorSpace=Bt;let r=this.netz(new Jt(.88,.52,.06,3,.03),s.dunkel,0,.17,.04,e);r.castShadow=!1;let o=this.netz(new tn(.8,.46),new Cn({map:this.uhrT,toneMapped:!1}),0,.17,.0725,e);o.castShadow=!1,this.uhrLicht=new In("#ff6a1c",1.6,2.2),this.uhrLicht.position.set(0,.17,.5),e.add(this.uhrLicht),this.uhrS=-1,this.uhr(this.uhrWert??300),this.sicher=[0,1,2].map(a=>{let l=(a-1)*.29,c=new Dt;c.position.set(l,-.29,.08),e.add(c);for(let d of[-.13,.13])this.netz(new Ht(.072,.072,.08,18),s.messing,0,d,0,c);this.netz(new Ht(.06,.06,.2,18,1,!0),s.glas,0,0,0,c).castShadow=!1;let h=this.netz(new Ht(.014,.014,.2,8),new Cn({color:"#ffd98a"}),0,0,0,c);return h.castShadow=!1,{q:c,draht:h}}),this.fehler(n,!0)}dekoGitter(e){let t=this.m;this.netz(new Jt(nn-.05,nn-.05,.05,2,.02),t.dunkel,0,0,.02,e);let n=new Jt(.8,.055,.05,2,.02);for(let s=0;s<6;s++)this.netz(n,t.stahl,0,-.33+s*.132,.055,e).rotation.x=.5}dekoTafel(e,t){this.netz(new Jt(nn-.05,nn-.05,.05,2,.02),this.m.stahl,0,0,.02,e),this.netz(new tn(.9,.9),new wt({map:on(384,384,t),roughness:.55,metalness:.25}),0,0,.047,e).castShadow=!1}dekoSchild(e){this.dekoTafel(e,(t,n,s)=>{t.fillStyle="#f3b51d",t.fillRect(0,0,n,s),t.strokeStyle="#17191f",t.lineWidth=14,sh(t,14,14,n-28,s-28,26),t.stroke(),ln(t,"WUMMS",n/2,132,118,"#17191f","Titel",n*.82),ln(t,"3000",n/2,232,118,"#17191f"),ln(t,"nicht im Wohnzimmer",n/2,318,38,"#17191f","Eng"),ul(t,n,s,40,.3)})}dekoStreifen(e){this.dekoTafel(e,(t,n,s)=>{fu(t,n,s,44),t.fillStyle="#e9dfc4",sh(t,40,120,n-80,144,10),t.fill(),ln(t,"Hier ist nichts",n/2,172,54,"#17191f"),ln(t,"Ehrlich.",n/2,226,38,"#8f2420","Eng"),ul(t,n,s,40,.3)})}merkmale(e){let t=this.m,n=h=>{let d=new Dt;return d.position.x=h*ts/2,d.rotation.y=h*Math.PI/2,this.wechsel.add(d),d},s=n(1),r=n(-1);this.netz(new Jt(1.24,.6,.05,2,.02),t.messing,0,.64,.02,s),this.netz(new tn(1.16,.52),new wt({metalness:.35,roughness:.45,map:on(640,288,(h,d,f)=>{let u=h.createLinearGradient(0,0,d,f);u.addColorStop(0,"#dfe4ea"),u.addColorStop(.5,"#ffffff"),u.addColorStop(1,"#c9d0d8"),h.fillStyle=u,h.fillRect(0,0,d,f),ul(h,d,f,50,.16),ln(h,"SERIENNUMMER",d/2,52,46,"#8f2420","Eng"),ln(h,e.serie,d/2,176,176,"#11151f","Titel",d*.94)})}),0,.64,.05,s).castShadow=!1,Ot.schilder.forEach((h,d)=>{let f=e.schilder[h],u=(d%2?1:-1)*.32,g=-.16-Math.floor(d/2)*.5;this.netz(new Jt(.6,.42,.09,3,.03),t.dunkel,u,g,.035,s);let b=on(256,170,(m,x,_)=>{if(m.fillStyle=f?"#ffcf4a":"#20242e",m.fillRect(0,0,x,_),f){let A=m.createRadialGradient(x/2,_/2,10,x/2,_/2,x*.6);A.addColorStop(0,"#fff6cf"),A.addColorStop(1,"rgba(255,190,40,0)"),m.fillStyle=A,m.fillRect(0,0,x,_)}ln(m,h,x/2,_/2+6,118,f?"#3a1d00":"#59606f","Titel",x*.88)});this.netz(new tn(.52,.345),f?new Cn({map:b,toneMapped:!1}):new wt({map:b,roughness:.3}),u,g,.083,s).castShadow=!1}),this.netz(new Jt(1.28,1.02,.06,3,.03),t.dunkel,0,.5,.01,r),this.netz(new tn(1.18,.92),t.schwarz,0,.5,.045,r).castShadow=!1;let o=new wt({roughness:.38,metalness:.45,map:on(256,256,(h,d,f)=>{h.fillStyle="#1b1d24",h.fillRect(0,0,d,f),h.fillStyle="#d98b22",h.fillRect(0,0,d,f*.3);for(let u of[.25,.75])h.save(),h.translate(d*u,f*.65),h.rotate(-Math.PI/2),ln(h,"ZAPP",0,0,54,"#ffc53d"),h.restore()})});for(let h=0;h<4;h++){let d=(h-1.5)*.28;for(let f of[.07,.93])this.netz(new Jt(.2,.05,.12,2,.015),t.stahl,d,f,.08,r);h>=e.batterien||(this.netz(new Ht(.115,.115,.7,24),[o,t.stahl,t.messing],d,.48,.13,r).rotation.y=-Math.PI/4,this.netz(new Ht(.045,.045,.07,16),t.stahl,d,.86,.13,r))}let a=new wt({transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}),l=this.netz(new tn(1.06,.92),a,0,-.62,.02,r);l.rotation.z=.09,l.castShadow=!1,l.visible=!1;let c=new Image;c.onload=()=>{this.lebt&&(a.map=on(720,620,(h,d,f)=>{h.lineJoin="round",h.fillStyle="#fff",sh(h,12,12,d-24,f-24,90),h.fill(),h.drawImage(c,60,40,d-120,(d-120)*62/72)}),a.needsUpdate=!0,l.visible=!0)},c.src="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="620" viewBox="0 0 72 62" fill="none" stroke="#14181f" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round">${lu[e.aufkleber]}</svg>`)}spiele(e,t,n){let s={t:0,dauer:e,f:t,fertig:n};return this.anim.add(s),t(0),s}uhr(e,t=e<=30){this.uhrWert=e,!(!this.uhrC||e===this.uhrS&&t===this.uhrE)&&(this.uhrS=e,this.uhrE=t,tx(this.uhrC.getContext("2d"),384,224,e,t),this.uhrT.needsUpdate=!0,this.uhrLicht&&(this.uhrLicht.color.set(t?"#ff2a12":"#ff6a1c"),this.uhrLicht.intensity=t?4:1.6))}fertig(e,t){let n=this.module?.[e];if(!(!n||n.fertig))if(n.fertig=!0,n.led.material.color.set("#0c3a1e"),n.led.material.emissive.set("#3dff8a"),n.led.material.emissiveIntensity=2.2,this.leinwand){let s=r=>{let o=t?1:r<.7?1.12*Math.sin(r/.7*Math.PI/2):1.12-.12*Math.sin((r-.7)/.3*Math.PI/2);n.klappen.forEach(({angel:a,s:l})=>{a.rotation.y=l*1.95*o}),n.innen.material.emissiveIntensity=1.25*Math.min(1,o)};t?s(1):this.spiele(.55,s)}else{let s=Ot.module.find(r=>r.id===n.typ);n.tafel.map.dispose(),n.tafel.map=n.tafel.emissiveMap=on(384,384,(r,o,a)=>this.maleTafel(r,o,a,n.typ,s,!0)),n.tafel.needsUpdate=!0}}fehler(e,t){this.sicher?.forEach((n,s)=>{let r=s<e;r&&n.draht.visible&&!t&&(this.wackel=1,this.spritz()),n.draht.visible=!r})}spritz(){for(let e=0;e<24;e++)this.funke(this.fk,new U((e%3-1)*.29,.3,Yn/2+.15),2.6,.7,"#ffcf6a")}zuend(e,t=1){this.brennt=e,this.rest=Math.max(.02,Math.min(1,t));let n=Math.max(1,Math.round(this.rest*this.schnurN));this.lunte.geometry.setDrawRange(0,n*8*6),this.glut.visible=e,this.glutLicht.visible=e;let s=this.schnur.getPoint(n/this.schnurN);this.glut.position.copy(s),this.glutLicht.position.copy(s)}funke(e,t,n,s,r){let o=e.t[e.i=(e.i+1)%e.t.length],a=Math.random()*ns,l=Math.random()*2-1,c=Math.sqrt(1-l*l),h=n*(.4+Math.random()*.6);Object.assign(o,{x:t.x,y:t.y,z:t.z,vx:Math.cos(a)*c*h,vy:l*h+n*.25,vz:Math.sin(a)*c*h,l:s,a:s,f:(this._f??=new Map).get(r)||(this._f.set(r,new tt(r)),this._f.get(r))})}rechne(e,t,n,s=1){let r=e.p.geometry.attributes.position,o=e.p.geometry.attributes.color;e.t.forEach((a,l)=>{if(a.l<=0){a.l>-1&&(r.setXYZ(l,999,999,999),a.l=-1);return}a.l-=t,a.vy-=n*t;let c=Math.pow(s,t*60);a.vx*=c,a.vy*=c,a.vz*=c,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t;let h=Math.max(0,a.l/a.a);r.setXYZ(l,a.x,a.y,a.z),o.setXYZ(l,a.f.r*h,a.f.g*h,a.f.b*h*h)}),r.needsUpdate=o.needsUpdate=!0}knall(){this.zuend(!1),this.traeger.visible=!1;let e=260,t=this.m,n=this.traeger.position.clone(),s=new wi(new rn(.24,.17,.025),new wt({color:"#fff",metalness:.6,roughness:.5}),e),r=new kt,o=["#7c1f22","#aab4c2","#e0a83c","#c3202b","#1b2030","#f3b51d"],a=Array.from({length:e},(u,g)=>{s.setColorAt(g,new tt(o[g%6]));let b=Math.random()*ns,m=Math.random()*2-.8,x=3+Math.random()*9;return{p:new U((Math.random()-.5)*3,(Math.random()-.5)*2,(Math.random()-.5)*1.4).add(n),v:new U(Math.cos(b)*x*.8,m*x*.6+1.5,Math.sin(b)*x*.45-1),d:new U(Math.random()*9,Math.random()*9,Math.random()*9),s:.3+Math.random()**3*1.7}});s.frustumCulled=!1,this.szene.add(s);let l=this.punkte(700,1.7,this.szene),c=this.punkte(260,.16,this.szene),h=new In("#ffb04a",900,40);h.position.copy(n).z+=2,this.szene.add(h);for(let u=0;u<700;u++)this.funke(l,n,9,.6+Math.random()*1.3,["#ffb03a","#ff5a1a","#c92a0c","#ffe9a8"][u%4]);for(let u=0;u<260;u++)this.funke(c,n,13,1+Math.random()*2,"#ffc766");this.wackel=3;let d=0,f=5;this.knallTeile=[s,l.p,c.p,h],this.spiele(f,u=>{let g=Math.min(.05,(u-d)*f);d=u,g&&(h.intensity*=Math.pow(.9,g*60),this.rechne(l,g,-.6,.94),this.rechne(c,g,4,.985),a.forEach((b,m)=>{b.v.y-=6.5*g,b.p.addScaledVector(b.v,g),b.p.y<-2.15&&(b.p.y=-2.15,b.v.y*=-.35,b.v.x*=.7,b.v.z*=.7,b.d.multiplyScalar(.6)),r.position.copy(b.p),r.rotation.set(b.d.x*u*2,b.d.y*u*2,b.d.z*u*2),r.scale.setScalar(b.s),r.updateMatrix(),s.setMatrixAt(m,r.matrix)}),s.instanceMatrix.needsUpdate=!0)})}sieg(){this.zuend(!1),this.schweif=this.punkte(160,.22,this.bombe),this.raketen.forEach((e,t)=>setTimeout(()=>{if(!this.lebt||!this.schweif)return;let n=0;this.spiele(2.2,s=>{e.position.y=e.userData.heim.y+14*s*s;let r=e.position.clone();if(s>n&&s<.95)for(let o=0;o<3;o++)this.funke(this.schweif,r,.7,.8,"#ffd27a");n=s},()=>{e.visible=!1})},250+t*420))}ganz(){this.anim.clear(),this.traeger.visible=!0,this.knallTeile?.forEach(e=>this.szene.remove(e)),this.knallTeile=null,this.schweif&&(this.bombe.remove(this.schweif.p),this.schweif=null),this.raketen.forEach(e=>{e.position.copy(e.userData.heim),e.visible=!0}),this.wackel=0,this.nah=this.zielNah=0,this.zuend(!1,1)}dreh(e,t,n){this.zielYaw=e,this.zielPitch=Math.max(-1.25,Math.min(1.25,t)),n&&(this.yaw=this.zielYaw,this.pitch=this.zielPitch)}schieb(e,t){this.zielYaw+=e,this.dreh(this.zielYaw,this.zielPitch+t)}platz(e){return this.module[e].platz}schau(e,t){let n=this.platz(e)>5?Math.PI:0,s=Math.round((this.zielYaw-n)/ns)*ns+n;this.dreh(s,0),this.zielNah=t?1:0;let r=this.module[e].g.position;this.nahOrt=new U((n?-1:1)*r.x,r.y,0)}weg(){this.zielNah=0}treffer(e,t){let n=this.flaeche.getBoundingClientRect(),s=new Or;s.setFromCamera(new ye((e-n.left)/n.width*2-1,1-(t-n.top)/n.height*2),this.kam);let r=s.intersectObject(this.bombe,!0).find(o=>o.object.isMesh);return r&&r.object.userData.i!==void 0?r.object.userData.i:-1}groesse(){let e=this.flaeche.parentElement,t=Math.max(1,e.clientWidth),n=Math.max(1,e.clientHeight),s=Math.min(devicePixelRatio||1,this.leinwand?1.5:2,Math.sqrt((this.leinwand?32e5:16e5)/(t*n)))*[1,.85,.72,.6,.5][this.stufe||0];this.r.setPixelRatio(s),this.r.setSize(t,n,!1),this.kam.aspect=t/n;let r=this.kam.fov*Math.PI/360,o=Math.atan(Math.tan(r)*this.kam.aspect);this.abstand=this.leinwand?9.6:Math.max(2.35/Math.tan(o),2.9/Math.tan(r)),this.kam.updateProjectionMatrix()}sparen(e){if(this.stufe>=2&&this.leinwand&&(this.r.shadowMap.needsUpdate=(this.takt=(this.takt||0)+1)%3===0),this.fest||e>250||e<1)return;let t=this.probe??={n:0,s:0};if(t.s+=e,++t.n<70)return;let n=t.s/t.n;if(this.probe=null,n<21){this.zuletzt=n;return}let s=this.stufe||0;if(s===0&&(this.vorher=n),s>=2&&n>this.vorher*.9){this.stufe=0,this.fest=!0,this.r.shadowMap.autoUpdate=!0,this.groesse();return}if(s>=(this.leinwand?4:2)){this.fest=!0;return}this.stufe=s+1,this.stufe>=2&&(this.r.shadowMap.autoUpdate=!1),this.groesse()}bild(e){let t=e-this.letzte,n=Math.max(0,Math.min(.05,t/1e3));this.letzte=e,this.sparen(t),this.zeit+=n;let s=1-Math.pow(6e-4,n),r=1-Math.pow(.02,n);this.selbst&&(this.zielYaw+=this.selbst*n),this.yaw+=(this.zielYaw-this.yaw)*s,this.pitch+=(this.zielPitch-this.pitch)*s,this.nah+=(this.zielNah-this.nah)*s;for(let u of["x","y","s"])this.lage[u]+=(this.zielLage[u]-this.lage[u])*r;let o=this.leinwand?Math.sin(this.zeit*1.3)*.04:0;this.traeger.position.set(this.lage.x,this.lage.y+o-(this.leinwand?0:.32)*(1-this.nah),0),this.traeger.scale.setScalar(this.lage.s),this.kipp.rotation.x=this.pitch,this.bombe.rotation.y=this.yaw,this.podestG&&(this.podestG.position.x=this.lage.x,this.podestG.position.y=-2.4*this.lage.s+this.lage.y,this.podestG.scale.setScalar(this.lage.s));for(let u of this.anim)u.t=Math.min(1,u.t+n/u.dauer),u.f(u.t),u.t>=1&&(this.anim.delete(u),u.fertig?.());if(this.brennt){let u=this.glut.position;for(let g=0;g<(this.leinwand?2:1);g++)this.funke(this.fk,u,1.5,.45,Math.random()<.5?"#ffd27a":"#ff8a2a");this.glutLicht.intensity=5+Math.random()*5,this.glut.scale.setScalar(.8+Math.random()*.6)}this.rechne(this.fk,n,3.2),this.schweif&&this.rechne(this.schweif,n,1);let a=.5+.5*Math.sin(this.zeit*5);this.module?.forEach(u=>{u.fertig||(u.led.material.emissiveIntensity=.5+1.8*a)}),this.wackel=Math.max(0,this.wackel-n*1.9);let l=this.wackel*this.wackel*.06,c=()=>(Math.random()-.5)*l,h=this.nahOrt,d=this.nah,f=this.abstand*(1-d)+3.1*d;this.kam.position.set((h?h.x*d:0)+c(),(this.leinwand?.75:.1)*(1-d)+(h?h.y*d:0)+c(),f+(d?.8*d:0)),this.kam.lookAt((h?h.x*d:0)+c(),(h?h.y*d:0)+(this.leinwand?.12:0)*(1-d),0),this.r.render(this.szene,this.kam)}ende(){this.lebt=!1,cancelAnimationFrame(this.raf),this.beob.disconnect(),this.leere(),this.szene.traverse(e=>{e.geometry?.dispose?.()}),this.umgebung.dispose(),this.r.dispose(),this.r.forceContextLoss()}};var uu=["#ffc53d","#ff4d3a","#3fb4ff","#8ee04a","#ff5fae","#b98cff"],ah=i=>i[Math.floor(Math.random()*i.length)],gl=class{constructor(e,t){this.ton=t,this.bild=document.createElement("canvas"),this.feuer=document.createElement("canvas"),this.bild.className="stadt",this.feuer.className="feuer",e.append(this.feuer,this.bild),this.g=this.feuer.getContext("2d"),this.teile=[],this.raketen=[],this.art="fern",this.naechste=0,this.alt=0,this.lebt=!0,this.beob=new ResizeObserver(()=>this.mass()),this.beob.observe(e),this.mass();let n=s=>{this.lebt&&(this.raf=requestAnimationFrame(n),this.zeichne(s))};this.raf=requestAnimationFrame(n)}mass(){let e=this.bild.parentElement,t=this.B=Math.max(1,e.clientWidth),n=this.H=Math.max(1,e.clientHeight),s=this.f=Math.min(1,1400/t);this.feuer.width=t*s,this.feuer.height=n*s,this.g.setTransform(s,0,0,s,0,0),this.bild.width=t,this.bild.height=n,this.stadt(this.bild.getContext("2d"),t,n)}stadt(e,t,n){let s=Ot.zufall(2026),r=n/1080,o=n;e.clearRect(0,0,t,n);let a=(b,m,x,_,A)=>{e.beginPath(),e.moveTo(0,o);let S=P=>n*b-m*r*(Math.sin(P/t*5.2+_)*.6+Math.sin(P/t*11+_*2)*.25+Math.sin(P/t*2.3+_)*.6);for(let P=0;P<=t;P+=8)e.lineTo(P,S(P));e.lineTo(t,o),e.closePath(),e.fillStyle=x,e.fill();for(let P=0;P<A;P++){let w=s()*t,p=S(w)+14*r+s()*90*r;e.fillStyle=`rgba(255,${190+s()*50|0},120,${.25+s()*.5})`,e.fillRect(w,p,2.2*r,2.2*r)}return S},l=a(.6,80,"#131d45",.4,30);a(.68,55,"#0e1739",2.1,90);{let b=t*.86,m=l(b)+4*r;e.fillStyle="#131d45",e.fillRect(b,m-46*r,15*r,50*r),e.beginPath(),e.moveTo(b-3*r,m-46*r),e.lineTo(b+7.5*r,m-66*r),e.lineTo(b+18*r,m-46*r),e.fill(),e.fillStyle="#ffc97a",e.fillRect(b+6*r,m-36*r,3*r,5*r)}let c=(b,m,x,_,A,S,P,w=3.4)=>{for(let p=b+A*.6;p<b+x-w*r;p+=A)for(let v=m+S*.6;v<m+_-w*r;v+=S)s()<P&&(e.fillStyle=s()<.15?"#bcd6ff":`rgba(255,${196+s()*40|0},${110+s()*40|0},${.55+s()*.45})`,e.fillRect(p,v,w*r,w*1.35*r))},h=(b,m,x,_,A)=>{b*=r,m*=r,x*=r;let S=o-x;e.fillStyle=_,e.fillRect(b,S,m,x),A&&(e.beginPath(),e.moveTo(b-4*r,S),e.lineTo(b+m*.5,S-A*r),e.lineTo(b+m+4*r,S),e.fill()),c(b,S,m,x,13*r,18*r,.42)},d=t/r,f="#0a1030",u="#060a20";for(let b=-20;b<d;){let m=50+s()*80;h(b,m,150+s()*90,f,s()<.7?22+s()*26:0),b+=m+2}{let b=d*.155*r,m=118*r,x=610*r,_=o-x,A=e.createLinearGradient(b,0,b+m,0);A.addColorStop(0,"#0c1436"),A.addColorStop(.35,"#2a3c7c"),A.addColorStop(1,"#090f2a"),e.fillStyle=A,e.fillRect(b,_,m,x),e.beginPath(),e.ellipse(b+m/2,_,m/2,9*r,0,0,7),e.fill();for(let S=0;S<27;S++){let P=_+(18+S*21)*r;for(let w=0;w<11;w++){let p=(w+.5)/11*Math.PI,v=b+m/2-Math.cos(p)*m/2*.95;s()<.62&&(e.fillStyle=`rgba(255,${200+s()*40|0},130,${(.35+s()*.65)*(.35+.65*Math.sin(p))})`,e.fillRect(v-3.4*r*Math.sin(p),P,6.8*r*Math.sin(p),9*r))}}e.fillStyle="#1a2653",e.fillRect(b+m*.18,_-26*r,m*.64,22*r),e.fillStyle="#ffcf6a",e.fillRect(b+m*.2,_-18*r,m*.6,7*r),e.fillStyle="#1a2653",e.fillRect(b+m*.48,_-92*r,4*r,68*r),e.fillStyle="#ff4a4a",e.beginPath(),e.arc(b+m*.5,_-94*r,4.5*r,0,7),e.fill()}{let b=d*.29*r,m=o-330*r;e.fillStyle="#0c1335",e.fillRect(b,m,62*r,330*r),e.fillRect(b+50*r,o-215*r,190*r,215*r),e.beginPath(),e.moveTo(b+50*r,o-214*r),e.lineTo(b+78*r,o-300*r),e.lineTo(b+222*r,o-300*r),e.lineTo(b+246*r,o-214*r),e.fill(),e.beginPath(),e.moveTo(b-4*r,m),e.quadraticCurveTo(b+2*r,m-40*r,b+20*r,m-46*r),e.lineTo(b+20*r,m-72*r),e.quadraticCurveTo(b+31*r,m-92*r,b+31*r,m-140*r),e.quadraticCurveTo(b+31*r,m-92*r,b+42*r,m-72*r),e.lineTo(b+42*r,m-46*r),e.quadraticCurveTo(b+60*r,m-40*r,b+66*r,m),e.fill(),e.fillStyle="#ffd98a",e.beginPath(),e.arc(b+31*r,m+44*r,12*r,0,7),e.fill(),e.strokeStyle="#0c1335",e.lineWidth=2*r,e.beginPath(),e.moveTo(b+31*r,m+44*r),e.lineTo(b+31*r,m+35*r),e.moveTo(b+31*r,m+44*r),e.lineTo(b+28*r,m+37*r),e.stroke();for(let x=0;x<5;x++){let _=b+(86+x*32)*r;e.fillStyle="rgba(255,200,110,.75)",e.beginPath(),e.moveTo(_-6*r,o-80*r),e.lineTo(_-6*r,o-150*r),e.quadraticCurveTo(_,o-172*r,_+6*r,o-150*r),e.lineTo(_+6*r,o-80*r),e.fill()}}{let b=d*.76*r,m=84*r,x=330*r;e.fillStyle="#0d1538",e.fillRect(b,o-x,m,x),c(b,o-x,m,x,11*r,15*r,.6),e.fillStyle="#7fb4ff",e.fillRect(b+6*r,o-x+5*r,m-12*r,4*r);let _=d*.9*r;e.fillStyle="#17214d",e.beginPath(),e.arc(_,o-150*r,92*r,Math.PI,0),e.fill(),e.fillRect(_-92*r,o-150*r,184*r,150*r);let A=e.createLinearGradient(_-92*r,0,_+92*r,0);A.addColorStop(0,"rgba(120,170,255,.05)"),A.addColorStop(.35,"rgba(150,190,255,.35)"),A.addColorStop(1,"rgba(120,170,255,0)"),e.fillStyle=A,e.beginPath(),e.arc(_,o-150*r,92*r,Math.PI,0),e.fill();for(let S=0;S<9;S++)e.fillStyle="#ffcf80",e.fillRect(_+(-78+S*18)*r,o-120*r,8*r,34*r)}for(let b=-30;b<d;){let m=60+s()*100;h(b,m,40+s()*80,u,20+s()*34),b+=m+4}let g=e.createLinearGradient(0,n*.72,0,n);g.addColorStop(0,"rgba(5,8,26,0)"),g.addColorStop(1,"rgba(5,8,26,.72)"),e.globalCompositeOperation="source-atop",e.fillStyle=g,e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}zeig(e){this.art=e,this.naechste=0,this.bis=e==="sieg"?performance.now()+22e3:e==="knall"?performance.now()+2500:1/0,e==="spiel"&&(this.raketen=[])}platz(e){let t=e.fern,n=t?34:230,s=ah(uu),r=Math.random()<.4?ah(uu):s,o=ah(["kugel","kugel","ring","palme","doppel"]),a=(t?.38:1.9)*this.H/900;for(let l=0;l<n&&this.teile.length<2200;l++){let c=l/n*Math.PI*2+Math.random()*.1,h=(o==="ring"?3.6:o==="doppel"?l%2?4:2:Math.sqrt(Math.random())*4.4)*a;this.teile.push({x:e.x,y:e.y,vx:Math.cos(c)*h,vy:Math.sin(c)*h-(o==="palme"?1.3*a:0),l:1,a:(o==="palme"?.008:.013)*(t?1.3:1),f:l%2?s:r,d:t?1.4:4.6})}if(!t){let l=this.g,c=190*this.H/1080,h=l.createRadialGradient(e.x,e.y,0,e.x,e.y,c);h.addColorStop(0,"#fffbe8"),h.addColorStop(.15,s+"aa"),h.addColorStop(1,s+"00"),l.globalAlpha=1,l.fillStyle=h,l.fillRect(e.x-c,e.y-c,c*2,c*2)}t||this.ton?.peng?.(.24)}zeichne(e){let t=this.g,{B:n,H:s}=this,r=Math.max(0,Math.min(3,(e-this.alt)/16.7));if(this.alt=e,this.art!=="spiel"&&e>this.naechste&&e<this.bis){let o=this.art==="sieg";for(let a=0;a<(o?2:1);a++){let l=n*(.08+Math.random()*.84);this.raketen.push({x:l,y:s*(o?.9:.66),vx:(Math.random()-.5)*(o?1.6:.4),vy:-s/(o?60:150)*(.8+Math.random()*.35),z:e+(o?720:620)+Math.random()*260,fern:!o})}this.naechste=e+(o?430:1500+Math.random()*1800)}if(!this.teile.length&&!this.raketen.length){this.leer||(t.clearRect(0,0,n,s),this.leer=!0);return}this.leer=!1,t.globalCompositeOperation="destination-out",t.globalAlpha=(this.nr=(this.nr||0)+1)%6?.05:.36,t.fillStyle="#000",t.fillRect(0,0,n,s),t.globalCompositeOperation="source-over",t.lineCap="round",this.raketen=this.raketen.filter(o=>(o.x+=o.vx*r,o.y+=o.vy*r,o.vy*=.992,e>o.z?(this.platz(o),!1):(t.globalAlpha=.8,t.strokeStyle="#ffe2a0",t.lineWidth=o.fern?1.2:2.6,t.beginPath(),t.moveTo(o.x,o.y),t.lineTo(o.x-o.vx*5,o.y-o.vy*5),t.stroke(),!0))),this.teile=this.teile.filter(o=>(o.x+=o.vx*r,o.y+=o.vy*r,o.vx*=.982,o.vy=o.vy*.982+.032*r,o.l-=o.a*r,o.l<=0?!1:(t.globalAlpha=Math.min(1,o.l*1.6),t.strokeStyle=o.l>.93?"#fff":o.f,t.lineWidth=o.d,t.beginPath(),t.moveTo(o.x,o.y),t.lineTo(o.x-o.vx*6,o.y-o.vy*6),t.stroke(),!0))),t.globalAlpha=1,t.globalCompositeOperation="source-over"}ende(){this.lebt=!1,cancelAnimationFrame(this.raf),this.beob.disconnect(),this.bild.remove(),this.feuer.remove()}};var nx=i=>i[Math.floor(Math.random()*i.length)],oh=i=>Ot.stufen.find(e=>e.id===i),pu=i=>Ot.module.find(e=>e.id===i).name,ix=()=>new Proxy({},{get:(i,e)=>e in i?i[e]:()=>{},set:(i,e,t)=>(i[e]=t,!0)});function sx(i){let{ton:e}=i,t=cu('<div class="bombe leinwand"><div class="himmel"></div><div class="buehne"><canvas></canvas></div><div class="blitz"></div><div class="hud"></div><div class="spruch" role="status"></div></div>');i.root.append(t);let n=V=>t.querySelector(V),s=n(".hud"),r=new gl(n(".himmel"),e),o;try{o=new ml(n(".buehne canvas"),{leinwand:!0})}catch(V){console.error(V),o=ix()}let a={phase:"wahl",runde:1,siege:0,knaller:0,extra:!1,stufe:"einstieg",dran:null,seiten:{},...i.gemerkt?.()},l=null,c=-1,h=-1,d=0,f=0,u=!0,g=0,b=0,m=()=>i.spieler(),x=()=>m().filter(V=>V.online!==!1),_=V=>m().find(K=>K.id===V),A=()=>{l=jh.runde(Ot.zufall(a.seed),a.stufe)},S=()=>{let{phase:V,runde:K,siege:Ie,knaller:xe,extra:Te,stufe:le,dran:H,seiten:j,seed:ne,rn:Ae,fertig:me,fehler:Je,rest:We,voll:N,sieg:W,warum:te,grund:I}=a;i.merk?.({phase:V,runde:K,siege:Ie,knaller:xe,extra:Te,stufe:le,dran:H,seiten:j,seed:ne,rn:Ae,fertig:me,fehler:Je,rest:We,voll:N,sieg:W,warum:te,grund:I})},P=()=>{S(),J(),i.neu()};a.seed!==void 0&&(A(),(a.phase==="spiel"||a.phase==="zaehl")&&(a.phase="pause",a.grund="Die Leinwand wurde neu geladen."));let w=V=>{let K=m(),Ie=K.findIndex(xe=>xe.id===V);for(let xe=1;xe<=K.length;xe++){let Te=K[(Ie+xe+K.length)%K.length];if(Te.online!==!1)return Te.id}return null};function p(V){if(!l)return;let K=l.module.map(j=>j.typ),Ie=m(),xe=Ie.findIndex(j=>j.id===a.dran),Te=[...Ie.slice(xe+1),...Ie.slice(0,Math.max(0,xe))].filter(j=>j.id!==a.dran&&j.online!==!1).map(j=>j.id);if(V&&(a.seiten={}),delete a.seiten[a.dran],!Te.length)return;if(V){let j=Math.max(K.length,Te.length);for(let ne=0;ne<j;ne++){let Ae=Te[(ne+a.runde)%Te.length],me=K[ne%K.length];(a.seiten[Ae]??=[]).includes(me)||a.seiten[Ae].push(me)}return}let le=j=>Te.filter(ne=>a.seiten[ne]?.includes(j)).length,H=()=>Te.slice().sort((j,ne)=>(a.seiten[j]?.length||0)-(a.seiten[ne]?.length||0))[0];for(let j of Te)a.seiten[j]?.length||(a.seiten[j]=[K.slice().sort((ne,Ae)=>le(ne)-le(Ae))[0]]);for(let j of K)le(j)||a.seiten[H()].push(j)}function v(){a.phase="wahl",l=null,delete a.seed,o.ganz(),r.zeig("fern"),(!_(a.dran)||_(a.dran).online===!1)&&(a.dran=w(a.dran)),T(),P()}function T(){o.runde({typen:Ot.module.map(V=>V.id),M:{serie:"JE4-NA7",batterien:3,schilder:{HUI:!0,ZACK:!0},aufkleber:"Katze"},fertig:[]}),o.uhrWert=300,o.uhrS=-1,o.uhr(300,!1),o.zuend(!0,1)}function E(V){x().length&&(a.stufe=V,(!_(a.dran)||_(a.dran).online===!1)&&(a.dran=w(a.dran)),a.seed=Math.floor(Math.random()*2**31),a.rn=Date.now(),A(),a.fertig=l.module.map(()=>!1),a.fehler=0,a.voll=a.rest=(oh(V).zeit+(a.extra?120:0))*1e3,a.phase="bereit",c=-1,p(!0),e.wusch(),o.ganz(),C(),r.zeig("fern"),P())}function C(){o.uhrWert=Math.ceil(a.rest/1e3),o.runde({typen:l.module.map(V=>V.typ),M:l.M,fertig:a.fertig,fehler:a.fehler}),h=-1,z()}function L(){if(a.phase!=="bereit"&&a.phase!=="pause")return;if(x().length<2){se("Ihr braucht mindestens zwei Handys.",!0);return}if(_(a.dran)?.online===!1){se(`Das Handy von ${_(a.dran).name} fehlt.`,!0);return}a.phase==="bereit"&&(o.selbst=0,o.dreh(Math.round((o.zielYaw||0)/(2*Math.PI))*2*Math.PI-.38,.2)),a.phase="zaehl",a.grund="",r.zeig("spiel");let V=3;P(),clearInterval(f);let K=()=>{let Ie=n(".drei");Ie&&(Ie.textContent=V,Ie.style.animation="none",Ie.offsetWidth,Ie.style.animation=""),e.ton(V?440:880,.18,{typ:"square",laut:.12})};K(),f=setInterval(()=>{if(--V>0){K();return}clearInterval(f),e.ton(880,.5,{typ:"square",laut:.14}),a.phase="spiel",d=performance.now(),P()},900)}function k(V=""){a.phase!=="spiel"&&a.phase!=="zaehl"||(Z(),!(a.phase!=="spiel"&&a.phase!=="zaehl")&&(clearInterval(f),a.phase="pause",a.grund=V,P()))}function O(){if(!l||a.phase==="ende")return;let V=w(a.dran);!V||V===a.dran||(a.phase!=="bereit"&&k(),a.dran=V,p(a.phase==="bereit"),c=-1,P())}function B(V,K){a.phase="ende",a.sieg=V,a.warum=K,a[V?"siege":"knaller"]++,a.runde++;let Ie=a.dran;a.dran=w(Ie),a.warDran=Ie;let xe=a.rn;n(".spruch").className="spruch",i.spieler().forEach(Te=>i.direkt(Te.id,{t:"ende",sieg:V})),t.classList.remove("eng"),V?(e.sieg(),o.zielPitch=.12,o.zielLage={x:0,y:-.02,s:.56},o.sieg(),setTimeout(()=>u&&a.phase==="ende"&&r.zeig("sieg"),900)):(e.peng(.9),e.rausch(2.6,.7,260),e.ton(70,1.6,{typ:"sawtooth",laut:.4,zu:24}),setTimeout(()=>u&&e.peng(.5),260),o.knall(),t.classList.add("knall"),setTimeout(()=>t.classList.remove("knall"),1700)),S(),J(!0),i.neu(),setTimeout(()=>{u&&a.phase==="ende"&&a.rn===xe&&J()},V?1700:1900)}function Z(){if(!u||a.phase!=="spiel")return;let V=performance.now();if(a.rest-=V-d,d=V,a.rest<=0){a.rest=0,z(),B(!1,"Die Zeit ist abgelaufen.");return}z(),V-g>2e3&&(g=V,m().forEach(K=>K.online!==!1&&i.direkt(K.id,{t:"uhr",rest:a.rest,rn:a.rn}))),V-b>3e3&&(b=V,S())}function z(){let V=Math.ceil(a.rest/1e3);if(o.zuend(a.phase!=="ende",a.rest/(a.voll||1)),V===h)return;h=V,o.uhr(V,V<=30);let K=n(".uhr b");K&&(K.textContent=ea(V));let Ie=V<=30&&a.phase==="spiel";t.classList.toggle("eng",Ie),a.phase==="spiel"&&(e.tick(Ie),V<=10&&e.ton(V%2?660:880,.12,{typ:"square",laut:.08}))}let Q=setInterval(Z,80),$=0;function se(V,K){let Ie=n(".spruch");Ie.textContent=V,Ie.className="spruch da"+(K?" rot":""),clearTimeout($),$=setTimeout(()=>{Ie.className="spruch"},3200)}let pe=(V,K="froh")=>{try{return`<span class="figur" style="--f:${V.farbe||"#ffc53d"}">${Kn(V.obst,K)}</span>`}catch{return`<span class="figur punktf" style="--f:${V.farbe||"#ffc53d"}"></span>`}},Re=()=>`<ul class="seitenliste">${m().filter(V=>V.id!==a.dran&&a.seiten[V.id]).map(V=>`<li class="${V.online===!1?"fort":""}">${pe(V)}<b>${Zs(V.name)}</b><span>${a.seiten[V.id].map(K=>`${ih(K)}${pu(K)}`).join("</span><span>")}</span></li>`).join("")}</ul>`,Be=()=>`<div class="sicherungen" role="img" aria-label="${3-a.fehler} von 3 Sicherungen \xFCbrig">${[0,1,2].map(V=>`<i class="${V<a.fehler?"durch":""}"></i>`).join("")}</div>`;function J(V){let K=_(a.dran),Ie=a.phase,xe=K?Zs(K.name):"";if(t.dataset.phase=Ie,o.selbst=Ie==="wahl"||Ie==="bereit"?.28:0,Ie!=="ende"&&(o.zielLage=Ie==="wahl"?{x:1.95,y:.6,s:.62}:Ie==="bereit"?{x:-1.85,y:-.08,s:.8}:{x:0,y:-.1,s:.85}),V){s.innerHTML="";return}if(Ie==="wahl")s.innerHTML=`<div class="wahl"><h1 class="titel">F\xFCnf vor <em>Wumms</em></h1><p class="lage">Die Bombe tickt mitten im Wohnzimmer. Eine Person kann sie bedienen, alle anderen haben die Anleitung auf dem Handy. Redet miteinander.</p>
        <p class="stand">${K?`Als N\xE4chstes entsch\xE4rft <b>${xe}</b>`:"Verbindet eure Handys"}${a.siege+a.knaller?`<span>${a.siege} gerettet, ${a.knaller} geknallt</span>`:""}</p></div>
        <div class="stufen">${Ot.stufen.map((Te,le)=>`<button type="button" data-stufe="${Te.id}"><i class="staerke">${"<u></u>".repeat(le+1)}</i><b class="titel">${Te.name}</b><span>${Te.was}</span><small>${Te.module} Module, ${ea(Te.zeit+(a.extra?120:0))}</small></button>`).join("")}</div>
        <div class="unten"><button type="button" data-tu="extra" aria-pressed="${a.extra}"><i class="haken"></i>2 Minuten mehr Zeit</button><button type="button" data-tu="zurueck">Andere Spiele</button></div>`;else if(Ie==="bereit")s.innerHTML=`<div class="ansage"><p class="klein">Runde ${a.runde}, ${oh(a.stufe).name}</p><h2 class="titel">${K?pe(K,"denkt"):""}${xe} entsch\xE4rft</h2>${Re()}<div class="knoepfe"><button type="button" class="haupt" data-tu="los">Countdown starten</button><button type="button" data-tu="ersatz">Jemand anderes</button><button type="button" data-tu="wahl">Zur\xFCck</button></div></div>`;else if(Ie==="ende"){let Te=l?a.fertig.filter(H=>!H).length:0,le=_(a.warDran);s.innerHTML=`<div class="ergebnis ${a.sieg?"gut":"schlecht"}"><h2 class="titel">${a.sieg?"Wohnzimmer gerettet":"Wumms!"}</h2><p>${a.sieg?`${ea(Math.ceil(a.rest/1e3))} \xFCbrig, ${["keine Sicherung","eine Sicherung","zwei Sicherungen"][a.fehler]} verloren${le?`. Gute H\xE4nde, ${Zs(le.name)}`:""}.`:`${a.warum} ${Te===1?"Ein Modul war":Te+" Module waren"} noch offen.`}</p><p class="klein">${K?`Als N\xE4chstes entsch\xE4rft <b>${xe}</b>, die Seiten wandern weiter.`:""}</p><div class="knoepfe"><button type="button" class="haupt" data-tu="nochmal">N\xE4chste Runde</button><button type="button" data-tu="wahl">Andere Stufe</button></div></div>`}else s.innerHTML=`<div class="oben"><div class="uhr"><b>${ea(Math.ceil(a.rest/1e3))}</b>${Be()}</div><div class="amwerk">${K?pe(K,"denkt"):""}<div><b class="titel">${xe}</b><span>entsch\xE4rft</span></div></div></div>
        <div class="fuss">${l.module.map((Te,le)=>`<div class="mstand ${a.fertig[le]?"fertig":""} ${c===le?"blick":""}">${ih(Te.typ)}<b>${pu(Te.typ)}</b><small>${m().filter(H=>a.seiten[H.id]?.includes(Te.typ)).map(H=>Zs(H.name)).join(", ")||"niemand"}</small></div>`).join("")}</div>
        ${Ie==="zaehl"?'<div class="drei titel">3</div>':""}${Ie==="pause"?`<div class="pausiert"><h2 class="titel">Pause</h2><p>${Zs(a.grund||"Die Uhr steht.")}</p><div class="knoepfe"><button type="button" class="haupt" data-tu="los">Weiter</button><button type="button" data-tu="ersatz">Jemand anderes \xFCbernimmt</button><button type="button" data-tu="wahl">Runde abbrechen</button></div></div>`:'<button type="button" class="pausek" data-tu="pause">Pause</button>'}`}let ve={los:L,pause:()=>k(),ersatz:O,wahl:v,nochmal:()=>E(a.stufe),extra:()=>{a.extra=!a.extra,P()},zurueck:()=>i.zurueck()};s.addEventListener("click",V=>{let K=V.target.closest("button");K&&(e.start(),e.klick(),K.dataset.stufe?E(K.dataset.stufe):ve[K.dataset.tu]?.())});let ze=V=>{if(!V.target.closest?.("button,input")&&(V.key===" "||V.key==="Enter")){let K={bereit:L,spiel:k,pause:L,ende:ve.nochmal}[a.phase];K&&(V.preventDefault(),K())}};addEventListener("keydown",ze);let Oe=V=>{let K=_(V);return!!K&&(K.host||!x().some(Ie=>Ie.host))};return _(a.dran)||(a.dran=w(null)),document.fonts.load("800 40px Titel").then(()=>document.fonts.load("600 40px Eng")).catch(()=>{}).then(()=>{u&&(l?(C(),a.phase==="ende"?(o.zuend(!1),r.zeig("fern")):r.zeig(a.phase==="bereit"?"fern":"spiel")):T(),J())}),J(),i.neu(),{nachricht(V,K){let Ie=V===a.dran;if(K.t==="dreh"){Ie&&["zaehl","spiel"].includes(a.phase)&&c<0&&o.dreh(+K.y||0,+K.p||0);return}if(K.t==="blick"){Ie&&l&&["zaehl","spiel","pause"].includes(a.phase)&&(c=l.module[K.i]?K.i:-1,c>=0&&o.schau(c,!1),J());return}if(K.t==="gut"||K.t==="fehler"){if(!Ie||K.rn!==a.rn||a.phase!=="spiel"||a.fertig[K.i]!==!1||(Z(),a.phase!=="spiel"))return;if(K.t==="gut"){if(a.fertig[K.i]=!0,o.fertig(K.i),a.fertig.every(Boolean)){B(!0);return}e.gut(),se(nx(["Eins weniger.","L\xE4uft bei euch.","Die Bombe schmollt.","Sauber."]))}else{if(a.fehler++,e.falsch(),e.rausch(.3,.35,3200),o.fehler(a.fehler),t.classList.remove("autsch"),t.offsetWidth,t.classList.add("autsch"),m().forEach(xe=>i.direkt(xe.id,{t:"fehler"})),a.fehler>=3){B(!1,"Die dritte Sicherung ist durch.");return}se(`${String(K.warum||"").slice(0,80)} Noch ${3-a.fehler} ${a.fehler===2?"Sicherung":"Sicherungen"}.`,!0)}P();return}if(K.t==="stufe"&&Oe(V)&&["wahl","ende"].includes(a.phase)&&oh(K.id))E(K.id);else if(K.t==="tu"&&ve[K.was]){let xe=Oe(V)||Ie&&["los","pause","nochmal"].includes(K.was)||K.was==="pause",Te={extra:["wahl"],nochmal:["ende"],wahl:["bereit","pause","ende"],ersatz:["bereit","pause"],los:["bereit","pause"],pause:["spiel","zaehl"],zurueck:["wahl"]}[K.was].includes(a.phase);xe&&Te&&ve[K.was]()}},sicht(V){let K=_(a.dran),Ie=V===a.dran,xe={phase:a.phase,runde:a.runde,siege:a.siege,knaller:a.knaller,extra:a.extra,stufe:a.stufe,stufen:Ot.stufen.map(({id:Te,name:le,was:H,module:j,zeit:ne})=>({id:Te,name:le,was:H,module:j,zeit:ne})),darf:Oe(V),am:Ie,dran:K?{name:K.name,farbe:K.farbe}:null,zuWenig:x().length<2};return a.phase==="ende"?{...xe,sieg:a.sieg,warum:a.warum,rest:a.rest}:!l||a.phase==="wahl"?xe:(Object.assign(xe,{rn:a.rn,rest:a.rest,laeuft:a.phase==="spiel",fehler:a.fehler,grund:a.grund,geloest:a.fertig.filter(Boolean).length,zahl:l.module.length}),Ie?a.phase==="bereit"?xe:{...xe,M:l.M,fertig:a.fertig,module:l.module.map(({typ:Te,a:le,loesung:H})=>({typ:Te,a:le,loesung:H})),dreh:[o.zielYaw,o.zielPitch]}:{...xe,seiten:a.seiten[V]||[]})},leute(){_(a.dran)?_(a.dran).online===!1&&(["spiel","zaehl"].includes(a.phase)?k(`Das Handy von ${_(a.dran).name} ist weg.`):a.phase==="wahl"&&(a.dran=w(a.dran))):(l&&["spiel","zaehl","pause","bereit"].includes(a.phase)&&k("Wer entsch\xE4rft hat, ist weg."),a.dran=w(null)),l&&a.phase!=="ende"&&p(!1),S(),(a.phase!=="ende"||s.innerHTML)&&J(),i.neu()},ende(){u=!1,clearInterval(Q),clearInterval(f),removeEventListener("keydown",ze),o.ende(),r.ende(),t.remove()},_:{G:a,get R(){return l},b3:o}}}var mu={id:"bombe",name:"F\xFCnf vor Wumms",start:sx};var gu={quiz:Kh,bombe:mu},di=i=>document.querySelector(i),bu="silvester-show",lh=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),rx=()=>{try{let i=JSON.parse(localStorage.getItem(bu));return i&&Date.now()-i.zeit<14*36e5?i:null}catch{return null}},pt=rx()||{code:kh(),spieler:[],spiel:null,merk:{}},xl=new URLSearchParams(location.search).get("raum");xl&&/^[A-Z2-9]{6}$/.test(xl)&&xl!==pt.code&&Object.assign(pt,{code:xl,spieler:[],spiel:null,merk:{}});pt.spieler.forEach(i=>{i.online=!1,i.letzt=0});var ta=()=>{try{localStorage.setItem(bu,JSON.stringify({...pt,zeit:Date.now()}))}catch{}},cn=null,ch=null,hh=new URL("h/",location.href.split(/[?#]/)[0]).href+"#"+pt.code;function vu(i){let e=Ih(0,"M");e.addData(hh),e.make();let t=e.getModuleCount(),n="";for(let s=0;s<t;s++)for(let r=0;r<t;r++)e.isDark(s,r)&&(n+=`M${r} ${s}h1v1h-1Z`);return`<svg viewBox="-2 -2 ${t+4} ${t+4}" style="width:${i}px" shape-rendering="crispEdges" role="img" aria-label="QR-Code zum Mitspielen"><path fill="#fff" d="M-2-2h${t+4}v${t+4}h-${t+4}Z"/><path fill="#060a1c" d="${n}"/></svg>`}var ax=()=>hh.replace(/^https?:\/\//,"").replace(/\/?#.*/,""),dh=di("#lobby .buehne");dh.innerHTML=`<div class="grund"></div><section class="links"><h1 class="titel">Silvester<br><em>Show</em></h1><div class="qr">${vu(430)}</div><p>Handykamera drauf halten<br><b>${lh(ax())}</b>, Code <b class="code">${pt.code}</b></p></section><section class="rechts"><div class="leute"></div><div class="spiele"><button type="button" data-spiel="quiz"><span class="bild">${["apfel","zitrone","blaubeere"].map((i,e)=>Kn(i,["froh","buzz","froh"][e])).join("")}</span><b class="titel">Obsthof Duell</b><span>Quizshow \xFCber 2026: raten, sch\xE4tzen, einf\xE4rben, buzzern</span></button><button type="button" data-spiel="bombe"><span class="bild"><svg viewBox="0 0 200 150"><path d="M118 44Q132 14 158 26" fill="none" stroke="#d9b26a" stroke-width="7"/><path d="M158 26l-4-20 11 13 15-10-7 16 16 8-19 2-3 17-8-15-17 5Z" fill="#ffc53d"/><circle cx="92" cy="92" r="52" fill="#1b2136" stroke="#5a6a92" stroke-width="5"/><path d="M92 40l18-10 20 13-7 19Z" fill="#5a6a92"/><path d="M60 78q8-18 25-22" stroke="#9db4dc" stroke-width="8" stroke-linecap="round" fill="none"/><rect x="58" y="88" width="68" height="28" rx="5" fill="#050807"/><text x="92" y="110" text-anchor="middle" font-family="Titel" font-weight="800" font-size="25" fill="#ff5a3c">00:05</text></svg></span><b class="titel">F\xFCnf vor Wumms</b><span>Einer entsch\xE4rft am Handy, die anderen haben das Handbuch</span></button></div></section>`;var yu=()=>{let i=Math.min(innerWidth/1920,innerHeight/1080);dh.style.transform=`translate(-50%,-50%) scale(${i})`};addEventListener("resize",yu);yu();var xu="";function fh(){let i=pt.spieler.length?pt.spieler.map(e=>`<div class="gast ${e.online?"":"weg"}" style="--p:${Jn(e.obst)}">${Kn(e.obst,e.online?"froh":"denkt")}<b class="titel">${lh(e.name)}</b>${e.host?"<small>Spielleitung</small>":e.online?"":"<small>offline</small>"}<button type="button" data-raus="${e.id}" aria-label="${lh(e.name)} entfernen">\xD7</button></div>`).join(""):"<p>Noch niemand da. Der Erste, der scannt, darf sich das Obst aussuchen.</p>";i!==xu&&(xu=i,dh.querySelector(".leute").innerHTML=i)}document.addEventListener("click",i=>{let e=i.target.closest("[data-spiel],[data-raus],[data-menue]");if(!e)return;gi.start(),e.dataset.spiel&&bl(e.dataset.spiel),e.dataset.raus&&(pt.spieler=pt.spieler.filter(n=>n.id!==e.dataset.raus),mh());let t=e.dataset.menue;t==="ton"&&(gi.schalte(),di("[data-menue=ton]").textContent=gi.an?"Ton an":"Ton aus"),t==="qr"&&uh(),t==="voll"&&_u(),t==="lobby"&&ph()});var _u=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{});function uh(){let i=di("#qr");i.hidden=!i.hidden,i.hidden||(i.innerHTML=`<div>${vu(620)}<p class="titel">Code ${pt.code}</p></div>`)}di("#qr").addEventListener("click",uh);addEventListener("keydown",i=>{i.ctrlKey||i.metaKey||((i.key==="q"||i.key==="Q")&&uh(),(i.key==="v"||i.key==="V")&&_u(),(i.key==="m"||i.key==="M")&&di("[data-menue=ton]").click())});addEventListener("pointerdown",()=>gi.start());var ox=(i,e)=>({root:e,ton:gi,spieler:()=>pt.spieler.map(({letzt:t,...n})=>({...n,farbe:Jn(n.obst)})),neu:na,direkt:(t,n)=>ch?.direkt(t,{spiel:i,d:n}),merk:t=>{pt.merk[i]=t,ta()},gemerkt:()=>pt.merk[i]||null,zurueck:ph});function bl(i,e){if(cn&&Mu(),!gu[i])return;pt.spiel=i;let t=document.createElement("div");t.id="spiel",document.body.append(t),di("#lobby").hidden=!0,document.body.dataset.spiel=i,e||gi.wusch(),cn=gu[i].start(ox(i,t)),cn.id=i,ta(),na()}function Mu(){try{cn?.ende()}catch(i){console.error(i)}cn=null,di("#spiel")?.remove(),delete document.body.dataset.spiel}function ph(){Mu(),pt.spiel=null,di("#lobby").hidden=!1,fh(),ta(),na()}function na(){ch?.neu(()=>pt.spieler.map(i=>i.id))}function mh(){ta(),fh(),cn?.leute?.(),na()}function lx(i,e){let t=pt.spieler.find(r=>r.id===i),n=e.person,s=!1;if(!t){if(!n?.name||pt.spieler.length>=9)return;t={id:i,name:"",obst:null,host:!1,online:!0},pt.spieler.push(t),s=!0,gi.dazu()}if(t.letzt=Date.now(),t.online||(t.online=!0,s=!0),n&&n.stand!==t.stand){t.stand=n.stand,s=!0,t.name=String(n.name||"").trim().slice(0,14)||"Gast";let r=o=>!pt.spieler.some(a=>a!==t&&a.obst===o);t.obst=aa.some(o=>o.id===n.obst)&&r(n.obst)?n.obst:t.obst&&r(t.obst)?t.obst:(aa.find(o=>r(o.id))||aa[0]).id,t.host=!!n.host&&!pt.spieler.some(o=>o!==t&&o.host&&o.online),t.host&&pt.spieler.forEach(o=>{o!==t&&(o.host=!1)})}s&&mh()}setInterval(()=>{let i=!1;for(let e of pt.spieler)e.online&&Date.now()-e.letzt>11e3&&(e.online=!1,i=!0);i&&mh()},2e3);function wu(i){let e=pt.spieler.find(n=>n.id===i);if(!e)return{raus:!0};let t=null;if(cn?.sicht)try{t=cn.sicht(i)}catch(n){console.error(n)}return{ich:{name:e.name,obst:e.obst,host:e.host},belegt:pt.spieler.filter(n=>n!==e).map(n=>n.obst),leiter:pt.spieler.find(n=>n.host)?.name||null,leute:pt.spieler.map(n=>({name:n.name,obst:n.obst,online:n.online})),spiel:cn?.id||null,d:t}}function cx(i,e,t){if(!e)return;let n=pt.spieler.find(s=>s.id===i);if(e.rahmen){if(!n?.host)return;e.rahmen==="spiel"&&bl(e.id),e.rahmen==="lobby"&&ph();return}cn&&e.spiel===cn.id&&cn.nachricht&&cn.nachricht(i,e.d,t)}var hx=(i,e)=>{let t=di("#netz");t.className=i?e>1?"gut":"halb":"weg",t.textContent=i?"":"Kein Internet. Der Laptop verbindet sich neu.",t.title=i?`${e} von 2 Verbindungen`:"keine Verbindung"},dx,Su=async()=>{try{document.visibilityState==="visible"&&(dx=await navigator.wakeLock?.request("screen"))}catch{}};document.addEventListener("visibilitychange",Su);Su();fh();ta();pt.spiel&&bl(pt.spiel,!0);ch=await Lh({code:pt.code,sicht:wu,nachricht:cx,puls:lx,status:hx});na();window.SHOW={sichtFuer:wu,get zustand(){return pt},get spiel(){return cn},starte:bl,link:hh};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
