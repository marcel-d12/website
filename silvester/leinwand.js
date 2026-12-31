var Ki=function(i,e){let s=i,r=Ws[e],o=null,a=0,l=null,c=[],h={},u=function(p,_){a=s*4+17,o=(function(A){let E=new Array(A);for(let C=0;C<A;C+=1){E[C]=new Array(A);for(let D=0;D<A;D+=1)E[C][D]=null}return E})(a),d(0,0),d(a-7,0),d(0,a-7),b(),x(),g(p,_),s>=7&&m(p),l==null&&(l=S(s,r,c)),y(l,_)},d=function(p,_){for(let A=-1;A<=7;A+=1)if(!(p+A<=-1||a<=p+A))for(let E=-1;E<=7;E+=1)_+E<=-1||a<=_+E||(0<=A&&A<=6&&(E==0||E==6)||0<=E&&E<=6&&(A==0||A==6)||2<=A&&A<=4&&2<=E&&E<=4?o[p+A][_+E]=!0:o[p+A][_+E]=!1)},f=function(){let p=0,_=0;for(let A=0;A<8;A+=1){u(!0,A);let E=hi.getLostPoint(h);(A==0||p>E)&&(p=E,_=A)}return _},x=function(){for(let p=8;p<a-8;p+=1)o[p][6]==null&&(o[p][6]=p%2==0);for(let p=8;p<a-8;p+=1)o[6][p]==null&&(o[6][p]=p%2==0)},b=function(){let p=hi.getPatternPosition(s);for(let _=0;_<p.length;_+=1)for(let A=0;A<p.length;A+=1){let E=p[_],C=p[A];if(o[E][C]==null)for(let D=-2;D<=2;D+=1)for(let P=-2;P<=2;P+=1)D==-2||D==2||P==-2||P==2||D==0&&P==0?o[E+D][C+P]=!0:o[E+D][C+P]=!1}},m=function(p){let _=hi.getBCHTypeNumber(s);for(let A=0;A<18;A+=1){let E=!p&&(_>>A&1)==1;o[Math.floor(A/3)][A%3+a-8-3]=E}for(let A=0;A<18;A+=1){let E=!p&&(_>>A&1)==1;o[A%3+a-8-3][Math.floor(A/3)]=E}},g=function(p,_){let A=r<<3|_,E=hi.getBCHTypeInfo(A);for(let C=0;C<15;C+=1){let D=!p&&(E>>C&1)==1;C<6?o[C][8]=D:C<8?o[C+1][8]=D:o[a-15+C][8]=D}for(let C=0;C<15;C+=1){let D=!p&&(E>>C&1)==1;C<8?o[8][a-C-1]=D:C<9?o[8][15-C-1+1]=D:o[8][15-C-1]=D}o[a-8][8]=!p},y=function(p,_){let A=-1,E=a-1,C=7,D=0,P=hi.getMaskFunction(_);for(let O=a-1;O>0;O-=2)for(O==6&&(O-=1);;){for(let H=0;H<2;H+=1)if(o[E][O-H]==null){let Y=!1;D<p.length&&(Y=(p[D]>>>C&1)==1),P(E,O-H)&&(Y=!Y),o[E][O-H]=Y,C-=1,C==-1&&(D+=1,C=7)}if(E+=A,E<0||a<=E){E-=A,A=-A;break}}},R=function(p,_){let A=0,E=0,C=0,D=new Array(_.length),P=new Array(_.length);for(let z=0;z<_.length;z+=1){let ee=_[z].dataCount,$=_[z].totalCount-ee;E=Math.max(E,ee),C=Math.max(C,$),D[z]=new Array(ee);for(let ke=0;ke<D[z].length;ke+=1)D[z][ke]=255&p.getBuffer()[ke+A];A+=ee;let ae=hi.getErrorCorrectPolynomial($),Ee=qs(D[z],ae.getLength()-1).mod(ae);P[z]=new Array(ae.getLength()-1);for(let ke=0;ke<P[z].length;ke+=1){let te=ke+Ee.getLength()-P[z].length;P[z][ke]=te>=0?Ee.getAt(te):0}}let O=0;for(let z=0;z<_.length;z+=1)O+=_[z].totalCount;let H=new Array(O),Y=0;for(let z=0;z<E;z+=1)for(let ee=0;ee<_.length;ee+=1)z<D[ee].length&&(H[Y]=D[ee][z],Y+=1);for(let z=0;z<C;z+=1)for(let ee=0;ee<_.length;ee+=1)z<P[ee].length&&(H[Y]=P[ee][z],Y+=1);return H},S=function(p,_,A){let E=Ph.getRSBlocks(p,_),C=Lh();for(let P=0;P<A.length;P+=1){let O=A[P];C.put(O.getMode(),4),C.put(O.getLength(),hi.getLengthInBits(O.getMode(),p)),O.write(C)}let D=0;for(let P=0;P<E.length;P+=1)D+=E[P].dataCount;if(C.getLengthInBits()>D*8)throw"code length overflow. ("+C.getLengthInBits()+">"+D*8+")";for(C.getLengthInBits()+4<=D*8&&C.put(0,4);C.getLengthInBits()%8!=0;)C.putBit(!1);for(;!(C.getLengthInBits()>=D*8||(C.put(236,8),C.getLengthInBits()>=D*8));)C.put(17,8);return R(C,E)};h.addData=function(p,_){_=_||"Byte";let A=null;switch(_){case"Numeric":A=Ff(p);break;case"Alphanumeric":A=Of(p);break;case"Byte":A=Bf(p);break;case"Kanji":A=Hf(p);break;default:throw"mode:"+_}c.push(A),l=null},h.isDark=function(p,_){if(p<0||a<=p||_<0||a<=_)throw p+","+_;return o[p][_]},h.getModuleCount=function(){return a},h.make=function(){if(s<1){let p=1;for(;p<40;p++){let _=Ph.getRSBlocks(p,r),A=Lh();for(let C=0;C<c.length;C++){let D=c[C];A.put(D.getMode(),4),A.put(D.getLength(),hi.getLengthInBits(D.getMode(),p)),D.write(A)}let E=0;for(let C=0;C<_.length;C++)E+=_[C].dataCount;if(A.getLengthInBits()<=E*8)break}s=p}u(!1,f())},h.createTableTag=function(p,_){p=p||2,_=typeof _>"u"?p*4:_;let A="";A+='<table style="',A+=" border-width: 0px; border-style: none;",A+=" border-collapse: collapse;",A+=" padding: 0px; margin: "+_+"px;",A+='">',A+="<tbody>";for(let E=0;E<h.getModuleCount();E+=1){A+="<tr>";for(let C=0;C<h.getModuleCount();C+=1)A+='<td style="',A+=" border-width: 0px; border-style: none;",A+=" border-collapse: collapse;",A+=" padding: 0px; margin: 0px;",A+=" width: "+p+"px;",A+=" height: "+p+"px;",A+=" background-color: ",A+=h.isDark(E,C)?"#000000":"#ffffff",A+=";",A+='"/>';A+="</tr>"}return A+="</tbody>",A+="</table>",A},h.createSvgTag=function(p,_,A,E){let C={};typeof arguments[0]=="object"&&(C=arguments[0],p=C.cellSize,_=C.margin,A=C.alt,E=C.title),p=p||2,_=typeof _>"u"?p*4:_,A=typeof A=="string"?{text:A}:A||{},A.text=A.text||null,A.id=A.text?A.id||"qrcode-description":null,E=typeof E=="string"?{text:E}:E||{},E.text=E.text||null,E.id=E.text?E.id||"qrcode-title":null;let D=h.getModuleCount()*p+_*2,P,O,H,Y,z="",ee;for(ee="l"+p+",0 0,"+p+" -"+p+",0 0,-"+p+"z ",z+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',z+=C.scalable?"":' width="'+D+'px" height="'+D+'px"',z+=' viewBox="0 0 '+D+" "+D+'" ',z+=' preserveAspectRatio="xMinYMin meet"',z+=E.text||A.text?' role="img" aria-labelledby="'+I([E.id,A.id].join(" ").trim())+'"':"",z+=">",z+=E.text?'<title id="'+I(E.id)+'">'+I(E.text)+"</title>":"",z+=A.text?'<description id="'+I(A.id)+'">'+I(A.text)+"</description>":"",z+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',z+='<path d="',H=0;H<h.getModuleCount();H+=1)for(Y=H*p+_,P=0;P<h.getModuleCount();P+=1)h.isDark(H,P)&&(O=P*p+_,z+="M"+O+","+Y+ee);return z+='" stroke="transparent" fill="black"/>',z+="</svg>",z},h.createDataURL=function(p,_){p=p||2,_=typeof _>"u"?p*4:_;let A=h.getModuleCount()*p+_*2,E=_,C=A-_;return qf(A,A,function(D,P){if(E<=D&&D<C&&E<=P&&P<C){let O=Math.floor((D-E)/p),H=Math.floor((P-E)/p);return h.isDark(H,O)?0:1}else return 1})},h.createImgTag=function(p,_,A){p=p||2,_=typeof _>"u"?p*4:_;let E=h.getModuleCount()*p+_*2,C="";return C+="<img",C+=' src="',C+=h.createDataURL(p,_),C+='"',C+=' width="',C+=E,C+='"',C+=' height="',C+=E,C+='"',A&&(C+=' alt="',C+=I(A),C+='"'),C+="/>",C};let I=function(p){let _="";for(let A=0;A<p.length;A+=1){let E=p.charAt(A);switch(E){case"<":_+="&lt;";break;case">":_+="&gt;";break;case"&":_+="&amp;";break;case'"':_+="&quot;";break;default:_+=E;break}}return _},T=function(p){p=typeof p>"u"?2:p;let A=h.getModuleCount()*1+p*2,E=p,C=A-p,D,P,O,H,Y,z={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},ee={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},$="";for(D=0;D<A;D+=2){for(O=Math.floor((D-E)/1),H=Math.floor((D+1-E)/1),P=0;P<A;P+=1)Y="\u2588",E<=P&&P<C&&E<=D&&D<C&&h.isDark(O,Math.floor((P-E)/1))&&(Y=" "),E<=P&&P<C&&E<=D+1&&D+1<C&&h.isDark(H,Math.floor((P-E)/1))?Y+=" ":Y+="\u2588",$+=p<1&&D+1>=C?ee[Y]:z[Y];$+=`
`}return A%2&&p>0?$.substring(0,$.length-A-1)+Array(A+1).join("\u2580"):$.substring(0,$.length-1)};return h.createASCII=function(p,_){if(p=p||1,p<2)return T(_);p-=1,_=typeof _>"u"?p*2:_;let A=h.getModuleCount()*p+_*2,E=_,C=A-_,D,P,O,H,Y=Array(p+1).join("\u2588\u2588"),z=Array(p+1).join("  "),ee="",$="";for(D=0;D<A;D+=1){for(O=Math.floor((D-E)/p),$="",P=0;P<A;P+=1)H=1,E<=P&&P<C&&E<=D&&D<C&&h.isDark(O,Math.floor((P-E)/p))&&(H=0),$+=H?Y:z;for(O=0;O<p;O+=1)ee+=$+`
`}return ee.substring(0,ee.length-1)},h.renderTo2dContext=function(p,_){_=_||2;let A=h.getModuleCount();for(let E=0;E<A;E++)for(let C=0;C<A;C++)p.fillStyle=h.isDark(E,C)?"black":"white",p.fillRect(C*_,E*_,_,_)},h};Ki.stringToBytes=function(i){let e=[];for(let t=0;t<i.length;t+=1){let n=i.charCodeAt(t);e.push(n&255)}return e};Ki.createStringToBytes=function(i,e){let t=(function(){let s=Vf(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},o=0,a={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),u=r(),d=String.fromCharCode(l<<8|c),f=h<<8|u;a[d]=f,o+=1}if(o!=e)throw o+" != "+e;return a})(),n=63;return function(s){let r=[];for(let o=0;o<s.length;o+=1){let a=s.charCodeAt(o);if(a<128)r.push(a);else{let l=t[s.charAt(o)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var Ot={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Ws={L:1,M:0,Q:3,H:2},ci={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},hi=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,t=7973,n=21522,s={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return s.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return(o<<10|a)^n},s.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return o<<12|a},s.getPatternPosition=function(o){return i[o-1]},s.getMaskFunction=function(o){switch(o){case ci.PATTERN000:return function(a,l){return(a+l)%2==0};case ci.PATTERN001:return function(a,l){return a%2==0};case ci.PATTERN010:return function(a,l){return l%3==0};case ci.PATTERN011:return function(a,l){return(a+l)%3==0};case ci.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case ci.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case ci.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case ci.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+o}},s.getErrorCorrectPolynomial=function(o){let a=qs([1],0);for(let l=0;l<o;l+=1)a=a.multiply(qs([1,ui.gexp(l)],0));return a},s.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case Ot.MODE_NUMBER:return 10;case Ot.MODE_ALPHA_NUM:return 9;case Ot.MODE_8BIT_BYTE:return 8;case Ot.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case Ot.MODE_NUMBER:return 12;case Ot.MODE_ALPHA_NUM:return 11;case Ot.MODE_8BIT_BYTE:return 16;case Ot.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case Ot.MODE_NUMBER:return 14;case Ot.MODE_ALPHA_NUM:return 13;case Ot.MODE_8BIT_BYTE:return 16;case Ot.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},s.getLostPoint=function(o){let a=o.getModuleCount(),l=0;for(let u=0;u<a;u+=1)for(let d=0;d<a;d+=1){let f=0,x=o.isDark(u,d);for(let b=-1;b<=1;b+=1)if(!(u+b<0||a<=u+b))for(let m=-1;m<=1;m+=1)d+m<0||a<=d+m||b==0&&m==0||x==o.isDark(u+b,d+m)&&(f+=1);f>5&&(l+=3+f-5)}for(let u=0;u<a-1;u+=1)for(let d=0;d<a-1;d+=1){let f=0;o.isDark(u,d)&&(f+=1),o.isDark(u+1,d)&&(f+=1),o.isDark(u,d+1)&&(f+=1),o.isDark(u+1,d+1)&&(f+=1),(f==0||f==4)&&(l+=3)}for(let u=0;u<a;u+=1)for(let d=0;d<a-6;d+=1)o.isDark(u,d)&&!o.isDark(u,d+1)&&o.isDark(u,d+2)&&o.isDark(u,d+3)&&o.isDark(u,d+4)&&!o.isDark(u,d+5)&&o.isDark(u,d+6)&&(l+=40);for(let u=0;u<a;u+=1)for(let d=0;d<a-6;d+=1)o.isDark(d,u)&&!o.isDark(d+1,u)&&o.isDark(d+2,u)&&o.isDark(d+3,u)&&o.isDark(d+4,u)&&!o.isDark(d+5,u)&&o.isDark(d+6,u)&&(l+=40);let c=0;for(let u=0;u<a;u+=1)for(let d=0;d<a;d+=1)o.isDark(d,u)&&(c+=1);let h=Math.abs(100*c/a/a-50)/5;return l+=h*10,l},s})(),ui=(function(){let i=new Array(256),e=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)e[i[n]]=n;let t={};return t.glog=function(n){if(n<1)throw"glog("+n+")";return e[n]},t.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},t})(),qs=function(i,e){if(typeof i.length>"u")throw i.length+"/"+e;let t=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+e);for(let o=0;o<i.length-s;o+=1)r[o]=i[o+s];return r})(),n={};return n.getAt=function(s){return t[s]},n.getLength=function(){return t.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let o=0;o<n.getLength();o+=1)for(let a=0;a<s.getLength();a+=1)r[o+a]^=ui.gexp(ui.glog(n.getAt(o))+ui.glog(s.getAt(a)));return qs(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=ui.glog(n.getAt(0))-ui.glog(s.getAt(0)),o=new Array(n.getLength());for(let a=0;a<n.getLength();a+=1)o[a]=n.getAt(a);for(let a=0;a<s.getLength();a+=1)o[a]^=ui.gexp(ui.glog(s.getAt(a))+r);return qs(o,0).mod(s)},n},Ph=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],e=function(s,r){let o={};return o.totalCount=s,o.dataCount=r,o},t={},n=function(s,r){switch(r){case Ws.L:return i[(s-1)*4+0];case Ws.M:return i[(s-1)*4+1];case Ws.Q:return i[(s-1)*4+2];case Ws.H:return i[(s-1)*4+3];default:return}};return t.getRSBlocks=function(s,r){let o=n(s,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let a=o.length/3,l=[];for(let c=0;c<a;c+=1){let h=o[c*3+0],u=o[c*3+1],d=o[c*3+2];for(let f=0;f<h;f+=1)l.push(e(u,d))}return l},t})(),Lh=function(){let i=[],e=0,t={};return t.getBuffer=function(){return i},t.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},t.put=function(n,s){for(let r=0;r<s;r+=1)t.putBit((n>>>s-r-1&1)==1)},t.getLengthInBits=function(){return e},t.putBit=function(n){let s=Math.floor(e/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>e%8),e+=1},t},Ff=function(i){let e=Ot.MODE_NUMBER,t=i,n={};n.getMode=function(){return e},n.getLength=function(o){return t.length},n.write=function(o){let a=t,l=0;for(;l+2<a.length;)o.put(s(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?o.put(s(a.substring(l,l+1)),4):a.length-l==2&&o.put(s(a.substring(l,l+2)),7))};let s=function(o){let a=0;for(let l=0;l<o.length;l+=1)a=a*10+r(o.charAt(l));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return n},Of=function(i){let e=Ot.MODE_ALPHA_NUM,t=i,n={};n.getMode=function(){return e},n.getLength=function(r){return t.length},n.write=function(r){let o=t,a=0;for(;a+1<o.length;)r.put(s(o.charAt(a))*45+s(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(s(o.charAt(a)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},Bf=function(i){let e=Ot.MODE_8BIT_BYTE,t=i,n=Ki.stringToBytes(i),s={};return s.getMode=function(){return e},s.getLength=function(r){return n.length},s.write=function(r){for(let o=0;o<n.length;o+=1)r.put(n[o],8)},s},Hf=function(i){let e=Ot.MODE_KANJI,t=i,n=Ki.stringToBytes;(function(o,a){let l=n(o);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return e},r.getLength=function(o){return~~(s.length/2)},r.write=function(o){let a=s,l=0;for(;l+1<a.length;){let c=(255&a[l])<<8|255&a[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),o.put(c,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},r},Dh=function(){let i=[],e={};return e.writeByte=function(t){i.push(t&255)},e.writeShort=function(t){e.writeByte(t),e.writeByte(t>>>8)},e.writeBytes=function(t,n,s){n=n||0,s=s||t.length;for(let r=0;r<s;r+=1)e.writeByte(t[r+n])},e.writeString=function(t){for(let n=0;n<t.length;n+=1)e.writeByte(t.charCodeAt(n))},e.toByteArray=function(){return i},e.toString=function(){let t="";t+="[";for(let n=0;n<i.length;n+=1)n>0&&(t+=","),t+=i[n];return t+="]",t},e},Gf=function(){let i=0,e=0,t=0,n="",s={},r=function(a){n+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return s.writeByte=function(a){for(i=i<<8|a&255,e+=8,t+=1;e>=6;)r(i>>>e-6),e-=6},s.flush=function(){if(e>0&&(r(i<<6-e),i=0,e=0),t%3!=0){let a=3-t%3;for(let l=0;l<a;l+=1)n+="="}},s.toString=function(){return n},s},Vf=function(i){let e=i,t=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(t>=e.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=e.charAt(t);if(t+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|o(l.charCodeAt(0)),s+=6}let a=n>>>s-8&255;return s-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},Wf=function(i,e){let t=i,n=e,s=new Array(i*e),r={};r.setPixel=function(c,h,u){s[h*t+c]=u},r.write=function(c){c.writeString("GIF87a"),c.writeShort(t),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(t),c.writeShort(n),c.writeByte(0);let h=2,u=a(h);c.writeByte(h);let d=0;for(;u.length-d>255;)c.writeByte(255),c.writeBytes(u,d,255),d+=255;c.writeByte(u.length-d),c.writeBytes(u,d,u.length-d),c.writeByte(0),c.writeString(";")};let o=function(c){let h=c,u=0,d=0,f={};return f.write=function(x,b){if(x>>>b)throw"length over";for(;u+b>=8;)h.writeByte(255&(x<<u|d)),b-=8-u,x>>>=8-u,d=0,u=0;d=x<<u|d,u=u+b},f.flush=function(){u>0&&h.writeByte(d)},f},a=function(c){let h=1<<c,u=(1<<c)+1,d=c+1,f=l();for(let y=0;y<h;y+=1)f.add(String.fromCharCode(y));f.add(String.fromCharCode(h)),f.add(String.fromCharCode(u));let x=Dh(),b=o(x);b.write(h,d);let m=0,g=String.fromCharCode(s[m]);for(m+=1;m<s.length;){let y=String.fromCharCode(s[m]);m+=1,f.contains(g+y)?g=g+y:(b.write(f.indexOf(g),d),f.size()<4095&&(f.size()==1<<d&&(d+=1),f.add(g+y)),g=y)}return b.write(f.indexOf(g),d),b.write(u,d),b.flush(),x.toByteArray()},l=function(){let c={},h=0,u={};return u.add=function(d){if(u.contains(d))throw"dup key:"+d;c[d]=h,h+=1},u.size=function(){return h},u.indexOf=function(d){return c[d]},u.contains=function(d){return typeof c[d]<"u"},u};return r},qf=function(i,e,t){let n=Wf(i,e);for(let a=0;a<e;a+=1)for(let l=0;l<i;l+=1)n.setPixel(l,a,t(l,a));let s=Dh();n.write(s);let r=Gf(),o=s.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r},Nh=Ki,H1=Ki.stringToBytes;var $f=["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt"],na=new TextEncoder,Xf=new TextDecoder,zh=(i=10)=>Array.from(crypto.getRandomValues(new Uint8Array(i)),e=>"abcdefghijkmnpqrstuvwxyz23456789"[e%32]).join(""),kh=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),i=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[i%32]).join(""),Ml=class{constructor(e,t,n,s){Object.assign(this,{url:e,thema:t,an:n,status:s,offen:!1,warte:500,zu:!1}),this.verbinde()}verbinde(){if(this.zu)return;clearTimeout(this.neu),this.puffer=new Uint8Array(0);let e;try{e=new WebSocket(this.url,"mqtt")}catch{this.spaeter();return}this.w=e,e.binaryType="arraybuffer",this.wache=setTimeout(()=>{this.offen||e.close()},8e3),e.onopen=()=>{let t=this.text("ohs"+zh(14));e.send(this.paket(16,[...this.text("MQTT"),4,2,0,25,...t]))},e.onmessage=t=>{this.w===e&&this.lies(new Uint8Array(t.data))},e.onclose=()=>{this.w===e&&(this.w=null,this.aus(),this.spaeter())},e.onerror=()=>{}}spaeter(){this.zu||(clearTimeout(this.neu),this.neu=setTimeout(()=>this.verbinde(),this.warte),this.warte=Math.min(8e3,this.warte*1.7))}aus(){clearInterval(this.puls),clearTimeout(this.wache),this.offen&&(this.offen=!1,this.status())}text(e){let t=na.encode(e);return[t.length>>8,t.length&255,...t]}paket(e,t){let n=[],s=t.length;do{let o=s%128;s=Math.floor(s/128),s&&(o|=128),n.push(o)}while(s);let r=new Uint8Array(1+n.length+t.length);return r[0]=e,r.set(n,1),r.set(t,1+n.length),r}lies(e){let t=new Uint8Array(this.puffer.length+e.length);t.set(this.puffer),t.set(e,this.puffer.length);let n=0;for(;!(t.length-n<2);){let s=0,r=1,o=n+1,a;do{if(o>=t.length){this.puffer=t.slice(n);return}a=t[o++],s+=(a&127)*r,r*=128}while(a&128);if(t.length<o+s)break;this.nimm(t[n]>>4,t.subarray(o,o+s)),n=o+s}this.puffer=t.slice(n)}nimm(e,t){if(this.zuletzt=Date.now(),e===2){if(t[1]!==0){this.w?.close();return}clearTimeout(this.wache),this.warte=500,this.offen=!0,this.w.send(this.paket(130,[0,1,...this.text(this.thema),0])),clearInterval(this.puls),this.puls=setInterval(()=>{Date.now()-this.zuletzt>24e3?this.w?.close():this.w?.send(new Uint8Array([192,0]))},9e3),this.status()}else if(e===3){let n=t[0]<<8|t[1];this.an(t.slice(2+n))}}sende(e,t){if(!this.offen||this.w?.readyState!==1)return!1;let n=this.text(e),s=new Uint8Array(n.length+t.length);return s.set(n),s.set(t,n.length),this.w.send(this.paket(48,s)),!0}schliess(){this.zu=!0,clearTimeout(this.neu),clearInterval(this.puls),clearTimeout(this.wache),this.w?.close()}},wl=class{constructor(e,t,n){Object.assign(this,{thema:e,an:t,offen:!0,w:!0}),this.k=new BroadcastChannel("silvester-test"),this.k.onmessage=s=>{s.data.thema===e&&t(new Uint8Array(s.data.d))},setTimeout(n,0)}sende(e,t){return this.k.postMessage({thema:e,d:t}),!0}schliess(){this.k.close()}},Sl=new URLSearchParams(globalThis.location?.search||"").has("test");async function Yf(i){let e=await crypto.subtle.importKey("raw",na.encode("obsthof-"+i),"PBKDF2",!1,["deriveBits"]),t=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:na.encode("silvester-2026"),iterations:6e4},e,384));return{key:await crypto.subtle.importKey("raw",t.slice(0,32),"AES-GCM",!1,["encrypt","decrypt"]),thema:"ohs26/"+Array.from(t.slice(32),n=>n.toString(16).padStart(2,"0")).join("")}}async function Zf(i,e,t,n){let{key:s,thema:r}=await Yf(i),o=zh(8),a=new Map,l=0,c=[],h=async d=>{try{let f=JSON.parse(Xf.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:d.slice(0,12)},s,d.slice(12)))),x=a.get(f.v)||new Set;if(x.has(f.n))return;if(x.add(f.n),x.size>400){for(let b of x)if(x.delete(b),x.size<200)break}a.set(f.v,x),t(f.d,f.v)}catch{}},u=()=>n(c.some(d=>d.offen),c.filter(d=>d.offen).length);return c=Sl?[0,1].map(()=>new wl(r+e,h,u)):$f.map(d=>new Ml(d,r+e,h,u)),{async sende(d,f){let x=crypto.getRandomValues(new Uint8Array(12)),b=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:x},s,na.encode(JSON.stringify({v:o,n:++l,d:f})))),m=new Uint8Array(12+b.length);return m.set(x),m.set(b,12),c.map(g=>g.sende(r+d,m)).some(Boolean)},wecke(){c.forEach(d=>{!d.offen&&!d.zu&&(d.warte=500,d.w||d.verbinde())})},schliess(){c.forEach(d=>d.schliess())}}}async function Uh({code:i,sicht:e,nachricht:t,puls:n,status:s}){let r=Date.now(),o=new Map,a=await Zf(i,"/l",h=>{if(!h||!h.pid)return;let u=o.get(h.pid);if((!u||u.sitzung!==h.sitzung)&&o.set(h.pid,{sitzung:h.sitzung,n:new Set}),n(h.pid,h),h.t==="puls"){h.rev!==r?l(h.pid):a.sende("/h/"+h.pid,{t:"da"});return}if(h.t==="fluechtig"){t(h.pid,h.d,!0);return}if(h.t==="tun"){a.sende("/h/"+h.pid,{t:"ok",n:h.n});let d=o.get(h.pid).n;if(d.has(h.n))return;d.add(h.n),t(h.pid,h.d,!1)}},s),l=h=>a.sende("/h/"+h,{t:"sicht",rev:r,d:e(h)}),c=!1;return{neu(h){r=Math.max(r+1,Date.now()),!c&&(c=!0,queueMicrotask(()=>{c=!1,(typeof h=="function"?h():h).forEach(l)}))},direkt(h,u){a.sende("/h/"+h,{t:"direkt",d:u})},schliess:a.schliess}}var di={an:!0,ctx:null,aus:null,start(){let i=window.AudioContext||window.webkitAudioContext;if(i){if(!this.ctx){this.ctx=new i,this.aus=this.ctx.createGain();let e=this.ctx.createDynamicsCompressor();this.aus.connect(e).connect(this.ctx.destination)}this.aus.gain.value=this.an?.8:0,this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{})}},schalte(){return this.an=!this.an,this.start(),this.an},ton(i,e=.12,{typ:t="sine",laut:n=.2,wann:s=0,zu:r=i}={}){if(!this.ctx||!this.an)return;let o=this.ctx.currentTime+s,a=this.ctx.createOscillator(),l=this.ctx.createGain();a.type=t,a.frequency.setValueAtTime(i,o),a.frequency.exponentialRampToValueAtTime(Math.max(20,r),o+e),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(n,o+.012),l.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(l).connect(this.aus),a.start(o),a.stop(o+e+.02)},rausch(i,e,t,n=0){if(!this.ctx||!this.an)return;let s=this.ctx.currentTime+n,r=Math.floor(this.ctx.sampleRate*i),o=this.ctx.createBuffer(1,r,this.ctx.sampleRate),a=o.getChannelData(0);for(let u=0;u<r;u++)a[u]=(Math.random()*2-1)*(1-u/r)**2.5;let l=this.ctx.createBufferSource(),c=this.ctx.createBiquadFilter(),h=this.ctx.createGain();l.buffer=o,c.type="lowpass",c.frequency.value=t,h.gain.value=e,l.connect(c).connect(h).connect(this.aus),l.start(s)},klick(){this.ton(900,.04,{typ:"square",laut:.05,zu:500})},tick(i){this.ton(i?1500:1e3,.035,{typ:"triangle",laut:i?.16:.08})},gut(){[523,659,784,1047].forEach((i,e)=>this.ton(i,.18,{typ:"triangle",laut:.24,wann:e*.07}))},falsch(){this.ton(196,.5,{typ:"sawtooth",laut:.2,zu:80}),this.ton(147,.5,{typ:"sawtooth",laut:.16,zu:60})},buzz(){this.ton(330,.16,{typ:"square",laut:.18}),this.ton(660,.34,{typ:"square",laut:.14,wann:.09})},dazu(){this.ton(440,.1,{typ:"triangle"}),this.ton(660,.16,{typ:"triangle",wann:.08})},wusch(){this.rausch(.35,.18,2400)},trommel(i=1.6){for(let e=0;e<i;e+=.06)this.rausch(.05,.05+.18*e/i,900+900*e/i,e)},sieg(){[523,523,659,784,659,784,1047].forEach((i,e)=>{this.ton(i,e===6?.8:.18,{typ:"triangle",laut:.26,wann:e*.15}),this.ton(i/2,e===6?.8:.18,{typ:"sawtooth",laut:.07,wann:e*.15})})},peng(i=.35){this.rausch(.7,i,500+Math.random()*700),this.rausch(.5,i*.35,6e3,.12)}};var ji=(i,e,t=0,n=1)=>`<path transform="translate(${i} ${e}) rotate(${t}) scale(${n})" d="M0 0C6-22 34-32 58-22C48 2 22 12 0 0Z" fill="#3fae52" stroke="#1c6b34" stroke-width="4"/><path transform="translate(${i} ${e}) rotate(${t}) scale(${n})" d="M4-2Q26-14 46-18" fill="none" stroke="#1c6b34" stroke-width="3"/>`,El=i=>`<path d="${i}" fill="none" stroke="#6b4226" stroke-width="9" stroke-linecap="round"/>`,$s={apfel:{name:"Apfel",farbe:"#ff4254",dunkel:"#a80f2c",k:"M100 62C122 40 178 44 182 98C186 148 142 188 120 186C110 185 108 180 100 180C92 180 90 185 80 186C58 188 14 148 18 98C22 44 78 40 100 62Z",oben:El("M100 62Q98 38 110 22")+ji(104,44,0,.95),y:0},orange:{name:"Orange",farbe:"#ff9a2e",dunkel:"#c45a00",k:"M100 34A78 78 0 1 1 99.900 34Z",oben:ji(100,38,-8,1)+'<g fill="#c45a00" opacity=".45"><circle cx="46" cy="138" r="3.500"/><circle cx="60" cy="160" r="3.500"/><circle cx="150" cy="150" r="3.500"/><circle cx="160" cy="126" r="3.500"/><circle cx="138" cy="170" r="3.500"/><circle cx="38" cy="112" r="3"/></g>',y:2},zitrone:{name:"Zitrone",farbe:"#ffdc33",dunkel:"#c79a00",k:"M100 36C142 34 168 66 172 96C184 102 192 112 186 122C180 130 168 128 162 138C146 170 122 180 96 180C56 180 32 154 28 124C16 118 8 108 14 98C20 90 32 92 38 82C50 52 72 38 100 36Z",oben:ji(112,40,-14,.9),y:2},limette:{name:"Limette",farbe:"#45d16c",dunkel:"#128040",k:"M100 34A78 76 0 1 1 99.900 34Z",oben:'<path d="M88 36q12 12 24 0l-4-12h-16Z" fill="#6b4226"/>'+ji(106,30,12,.85)+'<g fill="none" stroke="#b7ffca" stroke-width="5" stroke-linecap="round" opacity=".55"><path d="M42 78Q28 108 40 138"/></g>',y:2},blaubeere:{name:"Blaubeere",farbe:"#4a93ff",dunkel:"#1746a8",k:"M100 38A76 74 0 1 1 99.900 38Z",oben:'<path d="M62 50L70 22L88 36L100 14L112 36L130 22L138 50Q100 72 62 50Z" fill="#1c4fb8" stroke="#12347d" stroke-width="5" stroke-linejoin="round"/>',y:6},pflaume:{name:"Pflaume",farbe:"#a767ff",dunkel:"#5a22ad",k:"M100 30C150 26 178 72 172 118C166 162 134 186 100 186C66 186 34 162 28 118C22 72 50 26 100 30Z",oben:El("M100 32Q96 20 104 8")+ji(102,26,10,.85)+'<path d="M100 34Q74 70 82 74" fill="none" stroke="#5a22ad" stroke-width="5" opacity=".6"/>',y:4},himbeere:{name:"Himbeere",farbe:"#ff64b4",dunkel:"#b01468",k:"M100 48C140 34 178 58 172 104C166 150 128 190 100 190C72 190 34 150 28 104C22 58 60 34 100 48Z",oben:'<path d="M100 52L58 58L74 38L52 20L88 26L100 6L112 26L148 20L126 38L142 58Z" fill="#3fae52" stroke="#1c6b34" stroke-width="5" stroke-linejoin="round"/><g fill="none" stroke="#b01468" stroke-width="4" opacity=".5"><path d="M40 92a16 16 0 0 1 24-8M34 128a16 16 0 0 1 20-14M58 160a16 16 0 0 1 18-14M136 84a16 16 0 0 1 24 8M146 114a16 16 0 0 1 20 12M124 148a16 16 0 0 1 20 10"/></g>',y:6},birne:{name:"Birne",farbe:"#c5e34f",dunkel:"#7a9a10",k:"M100 28C126 28 132 54 138 78C146 100 176 112 172 146C168 176 134 188 100 188C66 188 32 176 28 146C24 112 54 100 62 78C68 54 74 28 100 28Z",oben:El("M100 30Q98 16 108 6")+ji(104,20,14,.8),y:18}},ia=Object.entries($s).map(([i,e])=>({id:i,name:e.name,farbe:e.farbe})),Xn=i=>($s[i]||$s.apfel).farbe,Jf=0;function Yn(i,e="normal"){let t=$s[i]||$s.apfel,n="o"+ ++Jf,s=104+t.y,r=a=>({froh:`<path d="M${a-14} ${s+3}Q${a} ${s-17} ${a+14} ${s+3}" fill="none" stroke="#1a1330" stroke-width="8" stroke-linecap="round"/>`,traurig:`<ellipse cx="${a}" cy="${s}" rx="15" ry="16" fill="#fff"/><circle cx="${a}" cy="${s+6}" r="8" fill="#1a1330"/><path d="M${a-18} ${s-(a<100?12:22)}L${a+18} ${s-(a<100?22:12)}" stroke="#1a1330" stroke-width="7" stroke-linecap="round"/>`,buzz:`<circle cx="${a}" cy="${s-2}" r="20" fill="#fff"/><circle cx="${a}" cy="${s-2}" r="8" fill="#1a1330"/>`,denkt:`<ellipse cx="${a}" cy="${s}" rx="15" ry="17" fill="#fff"/><circle cx="${a+5}" cy="${s-8}" r="8" fill="#1a1330"/>`})[e]||`<ellipse cx="${a}" cy="${s}" rx="15" ry="17" fill="#fff"/><circle cx="${a+2}" cy="${s+1}" r="8.500" fill="#1a1330"/><circle cx="${a+5}" cy="${s-3}" r="3" fill="#fff"/>`,o={froh:`<path d="M74 ${s+22}Q100 ${s+30} 126 ${s+22}Q122 ${s+58} 100 ${s+58}Q78 ${s+58} 74 ${s+22}Z" fill="#5c0f2a" stroke="#1a1330" stroke-width="5" stroke-linejoin="round"/><path d="M86 ${s+51}Q100 ${s+38} 114 ${s+51}Q100 ${s+60} 86 ${s+51}Z" fill="#ff7b93"/>`,traurig:`<path d="M80 ${s+44}Q100 ${s+24} 120 ${s+44}" fill="none" stroke="#1a1330" stroke-width="7" stroke-linecap="round"/><path d="M54 ${s+18}q-8 14 0 18q8-4 0-18Z" fill="#7fd0ff"/>`,buzz:`<ellipse cx="100" cy="${s+40}" rx="14" ry="17" fill="#5c0f2a" stroke="#1a1330" stroke-width="5"/>`,denkt:`<path d="M88 ${s+38}Q102 ${s+32} 114 ${s+36}" fill="none" stroke="#1a1330" stroke-width="7" stroke-linecap="round"/>`}[e]||`<path d="M80 ${s+28}Q100 ${s+46} 120 ${s+28}" fill="none" stroke="#1a1330" stroke-width="7" stroke-linecap="round"/>`;return`<svg class="obst" viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="${n}" cx=".34" cy=".26" r=".95"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".25" stop-color="#fff" stop-opacity=".12"/><stop offset=".6" stop-color="${t.dunkel}" stop-opacity="0"/><stop offset="1" stop-color="${t.dunkel}" stop-opacity=".95"/></radialGradient></defs>
    <path d="${t.k}" fill="${t.farbe}"/><path d="${t.k}" fill="url(#${n})" stroke="${t.dunkel}" stroke-width="5"/>${t.oben}${r(74)}${r(126)}${o}</svg>`}var Zn=[{name:"Runde 1",kategorien:[{name:"Farbenblind",icon:"1f3a8",fragen:[{typ:"farbe",motiv:"eule",frage:"Sie wei\xDF genau, dass du heute noch nicht ge\xFCbt hast. Welche Farbe hat die Duolingo-Eule?",wert:"#58cc02",antwort:"Duolingo-Gr\xFCn",text:"Duolingo nennt den Ton \u201EFeather Green\u201C. Und jetzt weiter mit der Spanisch-Lektion.",punkte:250},{typ:"farbe",motiv:"clever",frage:"F\xFCr eine Person hier das zweite Wohnzimmer. Welche Farbe hat das Logo von clever fit?",wert:"#e10816",antwort:"clever-fit-Rot",text:"Wer sich hier vertut, war zu lange nicht beim Training.",punkte:250},{typ:"farbe",motiv:"feuerhund",frage:"\u201EThis is fine\u201C: Alles brennt, er trinkt Kaffee. Welche Farbe hat der Hund?",wert:"#e3a42c",antwort:"Senfgelb",text:"Aus dem Comic \u201EOn Fire\u201C von KC Green, 2013. Farbwert aus dem Bild gemessen.",punkte:250},{typ:"farbe",motiv:"hemd",frage:"Ihr standet davor: Welche Farbe hatte Cosm\xF3s Hemd beim Konzert in Erfurt?",wert:"#8692f7",antwort:"Helles Blau, leicht lila",text:"Sein Hemd ist grau abgedeckt, gemischt wird im Feld daneben. Farbwert aus eurem Foto, im Scheinwerferlicht.",punkte:250}]},{name:"Das war 2026",icon:"1f4c5",fragen:[{typ:"offen",frage:"In welcher Stadt lief 2026 der Eurovision Song Contest?",opt:["Basel","Wien","Stockholm","Rom"],ok:1,antwort:"Wien",text:"Gewonnen hat Bulgarien. Deutschland wurde 23. von 25, Gastgeber \xD6sterreich 24.",punkte:100,bild:"esc"},{typ:"offen",frage:"Gegen welches Land flog Deutschland bei der WM im Elfmeterschie\xDFen raus?",opt:["Paraguay","Mexiko","Marokko","Japan"],ok:0,antwort:"Paraguay",text:"Schon im Sechzehntelfinale war Schluss, am 29. Juni.",punkte:200,bild:"elfmeter"},{typ:"schaetz",frage:"Max lief dieses Jahr beim Leipzig Halbmarathon die 10 Kilometer. Wie viele Minuten brauchte er? Auf eine Minute genau z\xE4hlt als Treffer.",ziel:53.55,tol:1,einheit:"Minuten",antwort:"53:33 Minuten",text:"Das sind rund 5:21 Minuten pro Kilometer.",punkte:300},{typ:"schaetz",frage:"Marcel lief in Leipzig den Halbmarathon, 21,1 Kilometer. Wie viele Minuten brauchte er? Zweieinhalb Minuten daneben z\xE4hlt noch als Treffer.",ziel:127.65,tol:2.5,einheit:"Minuten",antwort:"127:39 Minuten",text:"Also 2 Stunden, 7 Minuten und 39 Sekunden, rund 6:03 Minuten pro Kilometer.",punkte:500}]},{name:"KI oder echt?",icon:"1f916",fragen:[{typ:"wahl",vier:["b1","b2","b3","b4","b5","b6"],frage:"Nur eins davon hat eine KI gemacht. Welches?",opt:["Bild A","Bild B","Bild C","Bild D","Bild E","Bild F"],ok:2,antwort:"Bild C: der Luchs mit den Tigerstreifen",text:"Luchse haben Tupfen oder fast gar kein Muster, aber keine Streifen.",punkte:100},{typ:"wahl",vier:["a1","a2","a3","a4","a5","a6"],frage:"Nur eins davon hat eine KI gemacht. Welches?",opt:["Bild A","Bild B","Bild C","Bild D","Bild E","Bild F"],ok:3,antwort:"Bild D: das Schloss an der Steilk\xFCste",text:"Bild A ist Schloss Miramare bei Triest, Bild C Boccadasse in Genua und Bild F Amalfi. Alles echt.",punkte:200},{typ:"wahl",vier:["d1","d2","d3","d4","d5","d6","d7","d8","d9"],frage:"Nur eins davon hat eine KI gemacht. Welches?",opt:["Bild A","Bild B","Bild C","Bild D","Bild E","Bild F","Bild G","Bild H","Bild I"],ok:7,antwort:"Bild H: die H\xFCtten mit den Italien-Fahnen",text:"Sogar die Schilder kann man lesen. An kaputter Schrift erkennt man KI also nicht mehr.",punkte:300},{typ:"wahl",vier:["c1","c2","c3","c4","c5","c6","c7","c8","c9"],frage:"Nur eins davon hat eine KI gemacht. Welches?",opt:["Bild A","Bild B","Bild C","Bild D","Bild E","Bild F","Bild G","Bild H","Bild I"],ok:6,antwort:"Bild G: die Kapelle im Abendlicht",text:"Gutes Licht, sch\xF6ner Himmel, trotzdem erfunden. Die anderen acht stehen wirklich, von England bis Georgien.",punkte:500}]},{name:"Obstsalat",icon:"1f34e",fragen:[{typ:"offen",frage:"Andy Warhol gestaltete ein Plattencover f\xFCr \u201EThe Velvet Underground\u201C. Welche Frucht war darauf?",opt:["Ein Apfel","Eine Banane","Eine Kirsche","Eine Ananas"],ok:1,antwort:"Eine Banane",text:"Bei der ersten Auflage von 1967 konnte man die Schale abziehen.",punkte:100,bildAuf:"banane"},{typ:"offen",frage:"Welche Frucht entstand aus Orange und Pampelmuse?",opt:["Die Mandarine","Die Limette","Die Grapefruit","Die Clementine"],ok:2,antwort:"Die Grapefruit",text:"Eine Zufallskreuzung aus der Karibik. Im Laden hei\xDFt sie oft f\xE4lschlich Pampelmuse.",punkte:200,bildAuf:"grapefruit"},{typ:"offen",frage:"Marzipan macht man aus Mandeln. Aus den Kernen welcher Frucht macht man das billigere Persipan?",opt:["Aprikose","Kirsche","Pflaume","Mango"],ok:0,antwort:"Aprikose",text:"Pfirsich gilt auch. Persipan steckt in vielen Dominosteinen.",punkte:300,bildAuf:"aprikose"},{typ:"offen",frage:"Aus welchem Land stammt die Kiwi urspr\xFCnglich?",opt:["Neuseeland","Australien","China","Italien"],ok:2,antwort:"China",text:"Nach Neuseeland kam sie erst 1904. Fr\xFCher hie\xDF sie \u201EChinesische Stachelbeere\u201C.",punkte:500,bild:"kiwi"}]},{name:"Jena & Umgebung",icon:"1f52d",fragen:[{typ:"offen",frage:"Wie nennen alle die Statue auf dem Jenaer Markt?",opt:["Der Hanfried","Der Ernst","Der G\xF6tze","Der Schnapphans"],ok:0,antwort:"Der Hanfried",text:"Das ist Johann Friedrich I. von Sachsen. Er hat die Uni gegr\xFCndet, darum tr\xE4gt er Schwert und Bibel.",punkte:100,bild:"hanfried"},{typ:"offen",frage:"1806 gab es eine ber\xFChmte Schlacht bei Jena. Welcher Feldherr hat sie gewonnen?",opt:["Bl\xFCcher","Napoleon","Wellington","Friedrich der Gro\xDFe"],ok:1,antwort:"Napoleon",text:"Am 14. Oktober 1806 schlug er hier die Preu\xDFen.",punkte:200,bildAuf:"napoleon"},{typ:"offen",frage:"Guinness meldete einen Rekord aus Th\xFCringen: Welches Essen wurde aus rund 65.000 Legosteinen gebaut?",opt:["Ein Klo\xDF mit So\xDFe","Eine Bratwurst","Ein D\xF6ner","Ein Zwiebelkuchen"],ok:1,antwort:"Eine Bratwurst",text:"Zwei Meter lang, im Br\xF6tchen und mit Senf. Der Bau dauerte sechs Monate.",punkte:300,bild:"lego",bildAuf:"bratwurst"},{typ:"offen",frage:"Nenne acht Mayos oder Dips von Fritz Mitte!",antwort:"Acht aus der Liste",text:"Alle 13 stehen auf der Onlinekarte, Stand Dezember 2026. Ketchup z\xE4hlt nicht.",zahl:8,liste:["Normale Mayo","Vegane Mayo","Tr\xFCffel","Sour Cream","Zitronen-Aioli","Joppie Remoulade","Parmesan-Rosmarin","Curry-Mango","Harissa","Sriracha Lemon","Holl\xE4ndische Erdnuss","Honig-Limone-Dijon-Senf","Vegane Agaven-Chimichurri"],punkte:500}]},{name:"Silvester",icon:"1f386",fragen:[{typ:"offen",frage:"Wor\xFCber stolpert der Butler in \u201EDinner for One\u201C immer wieder?",opt:["\xDCber den Teppich","\xDCber ein Tigerfell","\xDCber den Hund","\xDCber seine Schn\xFCrsenkel"],ok:1,antwort:"\xDCber ein Tigerfell",text:"Genauer: \xFCber den Kopf des Tigerfells. \u201ETiger\u201C reicht als Antwort.",punkte:100,bildAuf:"tigerfell"},{typ:"offen",frage:"In Spanien isst man um Mitternacht zw\xF6lf St\xFCck davon, eins pro Glockenschlag. Was?",opt:["Oliven","Weintrauben","Mandeln","Churros"],ok:1,antwort:"Weintrauben",text:"Wer mitkommt, hat Gl\xFCck im neuen Jahr. Probieren wir nachher aus.",punkte:200,bild:"uhr",bildAuf:"trauben"},{typ:"offen",frage:"Silvester ist nach einem Mann benannt. Welchen Beruf hatte er?",opt:["Papst","K\xF6nig","Feuerwerker","M\xF6nch"],ok:0,antwort:"Papst",text:"Papst Silvester I. starb am 31. Dezember 335.",punkte:300,bild:"feuerwerk",bildAuf:"papstsilvester"},{typ:"offen",frage:"Welches Land feiert als Erstes auf der Welt Neujahr?",opt:["Neuseeland","Japan","Australien","Kiribati"],ok:3,antwort:"Kiribati",text:"Der Inselstaat im Pazifik ist uns 13 Stunden voraus. Dort war schon um elf Uhr vormittags unserer Zeit Mitternacht.",punkte:500,bildAuf:"kiribati"}]}]},{name:"Runde 2",kategorien:[{name:"Noch mehr Farben",icon:"1f308",fragen:[{typ:"farbe",motiv:"toertchen",frage:"Seit 2011 fliegt Nyan Cat mit Regenbogen durchs All. Welche Farbe hat ihr Zuckerguss?",wert:"#ff99ff",antwort:"Zuckerguss-Rosa",text:"Halb Katze, halb Toastgeb\xE4ck, komplett Ohrwurm. Farbwert nach Bildern gesch\xE4tzt.",punkte:500},{typ:"farbe",motiv:"fcc",frage:"Blau, Wei\xDF und was noch? Welchen Ton hat die dritte Farbe im Wappen des FC Carl Zeiss Jena?",wert:"#f0aa00",antwort:"FCC-Gelb",text:"Blau, Gelb und Wei\xDF tr\xE4gt der FCC seit Jahrzehnten. Farbwert aus dem Wappen gemessen.",punkte:500},{typ:"farbe",motiv:"duerum",frage:"Euer Stammtisch, wenn der Hunger kommt. Welche Farbe hat die Schrift am D\xFCr\xFCm Point?",wert:"#b0281f",antwort:"Kr\xE4ftiges Rot",text:"Farbwert aus einem Foto vom Laden, je nach Licht wirkt er anders.",punkte:500},{typ:"farbe",motiv:"teller",frage:"Mensa am Ernst-Abbe-Platz: Welche Farbe haben die Quadrate am Tellerrand?",wert:"#141647",antwort:"Dunkelblau",text:"Ein Quadrat ist rot, der Rest dunkelblau. Farbwert aus Marcels Foto.",punkte:500}]},{name:"Size it up",icon:"1f4cf",fragen:[{typ:"groesse",frage:"BMW R 1200 GS gegen Shire Horse, eine der gr\xF6\xDFten Pferderassen der Welt. Zieh das Motorrad auf die richtige Gr\xF6\xDFe!",form:{a:["shire",1.075],b:["bmw",1.3747],ah:146,max:.95,boden:!0,stapel:!0},ziel:.693,antwort:"2,21 Meter Motorrad, 1,78 Meter Schulterh\xF6he",text:"Das Pferd wiegt rund eine Tonne, das Motorrad gut 220 Kilo. Daf\xFCr hat das Motorrad etwa 100 PS und das Pferd nur eins.",punkte:500},{typ:"groesse",frage:"Links steht der Eiffelturm. Zieh den JenTower auf die richtige Gr\xF6\xDFe!",form:{a:["eiffelturm",.5141],b:["jentower",.25],ah:268,max:1,boden:!0},ziel:.4836,antwort:"159,6 zu 330 Meter",text:"Beide mit Antenne gemessen. Der JenTower schafft also nicht einmal die H\xE4lfte.",punkte:500},{typ:"groesse",frage:"Ein Brachiosaurus steht im Mittelkreis vom Ernst-Abbe-Sportfeld. Zieh ihn auf die richtige Gr\xF6\xDFe!",form:{a:null,b:["brachio",1.4004],ah:300,max:.6,boden:!0,szene:["stadion",150,179]},ziel:.253,antwort:"22 Meter lang, ein F\xFCnftel vom Spielfeld",text:"F\xFCnf St\xFCck hintereinander passen knapp auf die 105 Meter. Der Mittelkreis misst 18,3 Meter, da ragt er also vorn und hinten raus.",punkte:500},{typ:"groesse",frage:"Banana for scale: Oben liegt der Hai von IKEA, einen Meter lang. Zieh die Banane auf die richtige Gr\xF6\xDFe!",form:{a:["hai",2.3571],b:["banane",3.0409],ah:116,max:.8,boden:!0,stapel:!0},ziel:.207,antwort:"27 zu 100 Zentimeter",text:"Der Hai hei\xDFt Bl\xE5haj. Die Banane ist mit 27 Zentimetern schon ein ziemlich gro\xDFes Exemplar.",punkte:500}]},{name:"Augenma\xDF",icon:"1f3af",fragen:[{typ:"winkel",frage:"Stell einen Winkel von 137 Grad ein, ohne Geodreieck!",ziel:137,antwort:"137 Grad",text:"Im Kopf hilft: 90 Grad plus ein halber rechter Winkel sind 135.",punkte:500},{typ:"halb",frage:"Schneide die Aubergine so durch, dass beide Teile gleich schwer sind!",ziel:.646,antwort:"Der Schnitt sitzt weit rechts",text:"Der Stiel ist lang, wiegt aber fast nichts. Darum liegt die Mitte des Gewichts deutlich hinter der halben L\xE4nge.",punkte:500},{typ:"karte",frage:"Wo liegt Jena? Setz die Nadel auf die leere Karte! Der kleinste Abstand gewinnt.",ziel:6270531,antwort:"Genau hier liegt Jena",text:"Die Karte ist 868 Kilometer hoch. Wer unter 30 Kilometern bleibt, darf den Zug nach Hause fahren.",punkte:500},{typ:"zaehl",frage:"Wie viele Erdbeeren sind das? Ihr seht sie nur f\xFCnf Sekunden!",ziel:43,flash:"erdbeeren",einheit:"Erdbeeren",antwort:"43 Erdbeeren",text:"Wer mitgez\xE4hlt hat, war nicht schnell genug.",punkte:500}]},{name:"Was ist denn das?",icon:"1f50d",fragen:[{typ:"enthuellen",frage:"Buzzern, sobald ihr es erkennt!",enthuellen:{bild:"w1",art:"strudel"},antwort:"Das Zeiss-Planetarium in Jena",text:"2026 wurde es 100 Jahre alt. Kein Planetarium der Welt ist l\xE4nger in Betrieb.",punkte:500},{typ:"enthuellen",frage:"Buzzern, sobald ihr es erkennt!",enthuellen:{bild:"w3",art:"pixel"},antwort:"Die Lego-Blume aus dem Obsthof-Chat",text:"\u201EObsthof\u201C oder \u201ELego-Blume\u201C gilt beides. Verbl\xFChen kann sie nicht.",punkte:500},{typ:"enthuellen",frage:"Buzzern, sobald ihr es erkennt!",enthuellen:{bild:"w4",art:"kacheln"},antwort:"Das Cover von GTA 6",text:"Jahrelang hie\xDF es \u201Evor GTA 6 passiert das eh nicht\u201C. Seit November 2026 zieht die Ausrede nicht mehr.",punkte:500},{typ:"enthuellen",frage:"Buzzern, sobald ihr es erkennt!",enthuellen:{bild:"w2",art:"welle"},antwort:"Das Logo vom Run Club Paradise",text:"Der JenTower mit Laufschuhen. Run. Rave. Repeat.",punkte:500}]},{name:"Emoji-Kino",icon:"1f3ac",fragen:[{typ:"offen",frage:"Welcher Film ist das?",opt:["Ratatouille","Findet Nemo","Kochen ist Chefsache","Stuart Little"],ok:0,antwort:"Ratatouille",text:"Ratte Remy kocht in Paris, der Film ist von 2007.",emoji:["1f400","1f468-200d-1f373","1f372","1f5fc"],punkte:200},{typ:"offen",frage:"Welcher Film ist das?",opt:["Fast & Furious","Zur\xFCck in die Zukunft","Cars","Frankenstein"],ok:1,antwort:"Zur\xFCck in die Zukunft",text:"Ein Blitz, ein DeLorean, eine Turmuhr und Doc Brown.",emoji:["26a1","1f697","23f0","1f468-200d-1f52c"],punkte:400},{typ:"offen",frage:"Welcher Film ist das?",opt:["Shaun das Schaf","A Quiet Place","Das Schweigen der L\xE4mmer","Schlaflos in Seattle"],ok:2,antwort:"Das Schweigen der L\xE4mmer",text:"F\xFCnf Oscars, darunter der f\xFCr Anthony Hopkins als Hannibal Lecter.",emoji:["1f92b","1f411","1f411","1f411"],punkte:600},{typ:"offen",frage:"Welcher Film ist das?",opt:["Ice Age","Edge of Tomorrow","Die Eisk\xF6nigin","Und t\xE4glich gr\xFC\xDFt das Murmeltier"],ok:3,antwort:"Und t\xE4glich gr\xFC\xDFt das Murmeltier",text:"The same procedure as every day. Der Biber musste einspringen, ein Murmeltier-Emoji gibt es nicht.",emoji:["23f0","1f501","2744-fe0f","1f9ab"],punkte:1e3}]},{name:"Lyrics erg\xE4nzen",icon:"1f3a4",fragen:[{typ:"offen",frage:"Diese Band z\xE4hlt seit 2013 lieber Sterne als Dollarscheine. Nennt Band und Song!",antwort:"OneRepublic mit \u201ECounting Stars\u201C",text:"Wer den Refrain auswendig kann, darf ihn vorsingen.",punkte:200},{typ:"offen",frage:"Wie geht der Text weiter?",zeile:"\u201EHast du etwas Zeit f\xFCr mich? Dann singe ich ein Lied f\xFCr dich \u2026\u201C",antwort:"\u201E\u2026 von 99 Luftballons auf ihrem Weg zum Horizont\u201C",text:"Nena, 1983. \u201E99 Luftballons\u201C reicht als Antwort.",punkte:400},{typ:"offen",frage:"Wie geht der Text weiter?",zeile:"\u201EDu bist gut genug. Ich wei\xDF nicht, was die Welt dir sagt. \u2026\u201C",antwort:"\u201E\u2026 Bleib einfach nur du\u201C",text:"\u201EGut genug\u201C von KitschKrieg, Blumengarten und Shirin David. In den USA verstanden viele \u201EDoobie Scoot Canoe\u201C.",punkte:600},{typ:"offen",frage:"Wie geht der Text weiter?",zeile:"\u201EAlle streiten, alle schrei\u2019n, und ich schau zu. Und wenn der Onkel voll besoffen seine Ex-Frau kritisiert, \u2026\u201C",antwort:"\u201E\u2026 dann ist alles so wie immer, wie gewohnt\u201C",text:"\u201EVerwandtschaftstreffen\u201C von Rian. Weihnachten ist ja gerade erst vorbei.",punkte:1e3}]}]}],Fh={typ:"wahl",frage:"Was w\xE4hlte das Fachmagazin \u201EScience\u201C zum Durchbruch des Jahres 2026?",opt:["Den bemannten Flug um den Mond","Die k\xFCnstliche Zelle","KI in der Mathematik","Roboter, die schneller laufen als Menschen"],ok:2,antwort:"KI in der Mathematik",text:"KI-Systeme lieferten Hunderte Mathe-Arbeiten und sogar einen angeblichen Beweis der 167 Jahre alten Riemannschen Vermutung. Ob der stimmt, ist noch nicht unabh\xE4ngig gepr\xFCft.",thema:"Wissenschaft",bild:"labor"};var Oh={typ:"farbe",motiv:"stuehle",frage:"Probe: Welche Farbe haben die St\xFChle in der Philosophenmensa?",wert:"#e8bc27",antwort:"Mensa-Gelb",text:"Jetzt wisst ihr, wie es geht. Farbwert aus Marcels Foto."};var Kf=globalThis.SHOW_DATEIEN?"":new URL("fotos/",import.meta.url).href,xn=i=>globalThis.SHOW_DATEIEN?.[i]||Kf+i,Bh=i=>`<img src="${xn(`icon/${i}.webp`)}" alt="">`,sa=i=>`<img src="${xn(i)}" alt="">`,Hh=i=>sa(`b/${i}.jpg`),Gh=Bh,Vh=i=>`<div class="emojis">${i.map(Bh).join("")}</div>`,jf=i=>[i.enthuellen&&`w/${i.enthuellen.bild}.jpg`,i.flash&&`g/${i.flash}.webp`,...(i.vier||[]).map(e=>`v/${e}.jpg`),i.typ==="farbe"&&`f/${i.motiv}.webp`,i.motiv==="hemd"&&"f/hemd-echt.webp",...i.form?[i.form.a,i.form.b,i.form.szene].filter(Boolean).map(e=>`g/${e[0]}.webp`):[],i.typ==="halb"&&"g/aubergine.webp",i.typ==="karte"&&"g/deutschland.webp",i.bild&&`b/${i.bild}.jpg`,i.bildAuf&&`b/${i.bildAuf}.jpg`,...(i.emoji||[]).map(e=>`icon/${e}.webp`)].filter(Boolean),Wh=i=>i.flatMap(jf).map(e=>{let t=new Image;return t.src=xn(e),t});var $h=(i,e,t=!1)=>`<svg class="motiv" viewBox="0 0 300 300" style="--c:${e}" aria-hidden="true"><rect x="1" y="1" width="298" height="298" fill="var(--c)"/><image href="${xn(`f/${i}${t&&i==="hemd"?"-echt":""}.webp`)}" width="300" height="300"/></svg>`,Qf=i=>(i/=255,i<=.04045?i/12.92:((i+.055)/1.055)**2.4),ep=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16));function qh(i){let[e,t,n]=ep(i).map(Qf),s=Math.cbrt(.4122214708*e+.5363325363*t+.0514459929*n),r=Math.cbrt(.2119034982*e+.6806995451*t+.1073969566*n),o=Math.cbrt(.0883024619*e+.2817188376*t+.6299787005*n);return[.2104542553*s+.793617785*r-.0040720468*o,1.9779984951*s-2.428592205*r+.4505937099*o,.0259040371*s+.7827717662*r-.808675766*o]}function Xh(i,e){let t=qh(i),n=qh(e),s=Math.hypot((t[0]-n[0])*.9,(t[1]-n[1])*1.6,(t[2]-n[2])*1.6);return Math.max(0,Math.round(1e3*Math.exp(-((s/.24)**1.15)))/10)}var Kh=["groesse","winkel","halb"],Ii=["farbe",...Kh,"karte","zaehl"],es=["farbe",...Kh,"karte"],Xs=[.006,.012,.015,.011,.011,.011,.011,.012,.013,.015,.017,.017,.017,.017,.018,.019,.019,.019,.019,.021,.022,.025,.031,.04,.048,.06,.061,.06,.064,.068,.07,.073,.076,.078,.08,.082,.083,.085,.087,.089,.09,.092,.094,.095,.096,.098,.099,.101,.102,.103,.105,.106,.108,.11,.11,.112,.114,.115,.115,.117,.118,.119,.119,.12,.12,.121,.121,.121,.121,.121,.121,.121,.121,.12,.119,.119,.118,.117,.116,.115,.113,.112,.11,.109,.108,.106,.105,.102,.101,.099,.097,.094,.092,.087,.083,.077,.072,.064,.052,.039,.019],tp=[.269,.266,.26,.249,.243,.238,.233,.227,.222,.216,.208,.2,.194,.187,.18,.174,.17,.165,.16,.156,.152,.147,.143,.135,.131,.126,.13,.132,.129,.127,.124,.123,.123,.123,.123,.122,.121,.121,.12,.12,.12,.12,.12,.12,.119,.119,.119,.119,.119,.12,.12,.12,.12,.12,.121,.121,.121,.121,.121,.121,.122,.121,.12,.121,.121,.12,.12,.12,.12,.12,.12,.12,.12,.121,.122,.123,.123,.126,.127,.128,.13,.131,.132,.134,.135,.136,.138,.14,.142,.144,.146,.147,.149,.151,.153,.154,.155,.155,.156,.156,.157],Yh=(i,e)=>{let t=Math.max(0,Math.min(1,e))*100,n=Math.min(99,Math.floor(t));return i[n]+(i[n+1]-i[n])*(t-n)},Qi=[0];for(let i=0;i<100;i++)Qi.push(Qi[i]+(Xs[i]**2+Xs[i]*Xs[i+1]+Xs[i+1]**2)/3);var jh=i=>{let e=Math.max(0,Math.min(1,i))*100,t=Math.min(99,Math.floor(e));return(Qi[t]+(Qi[t+1]-Qi[t])*(e-t))/Qi[100]},Zh=[639.2,868.2];var Al=i=>[Math.floor(i/1e4)/1e3,i%1e4/1e3],ra=(i,e)=>{let[t,n]=Al(i),[s,r]=Al(e);return Math.hypot((t-s)*Zh[0],(n-r)*Zh[1])},np=(i,e)=>100*Math.min(i/e,e/i),Ys=i=>Math.round(i*10)/10,Rl=i=>`${Ys(i).toLocaleString("de-DE")} %`;function Cl(i,e){if(i.typ==="farbe")return Xh(e,i.wert);if(i.typ==="groesse"||i.typ==="zaehl")return e>0?Ys(np(e,i.ziel)):0;if(i.typ==="winkel")return Ys(Math.max(0,100-Math.abs(e-i.ziel)/.9));if(i.typ==="karte")return Ys(100*Math.exp(-ra(e,i.ziel)/150));if(i.typ==="halb"){let t=jh(e);return Ys(200*Math.min(t,1-t))}return 0}var Qh=(i,e)=>{let t=Rl(Cl(i,e));if(i.typ==="winkel")return`${Math.round(e)}\xB0 (${t})`;if(i.typ==="zaehl")return`${e} (${t})`;if(i.typ==="halb"){let n=Math.round(jh(e)*100);return`${n} zu ${100-n}`}return i.typ==="karte"?`${Math.round(ra(e,i.ziel))} km daneben`:t};var eu=(i,e)=>Number.isFinite(e)&&e>=0&&e<=(i.typ==="winkel"?180:i.typ==="zaehl"?1e6:i.typ==="karte"?10001e3:i.typ==="groesse"?i.form.max+.01:1),ip=285,In=(i,e,t,n,s)=>`<image href="${xn(`g/${i}.webp`)}" x="${e}" y="${t}" width="${n}" height="${s}" preserveAspectRatio="none"/>`,sp=0;function rp(i,e){let{a:t,b:n,ah:s,boden:r,stapel:o,szene:a}=i.form,[l,c]=n,h=g=>`<text x="150" y="${g}" text-anchor="middle" font-size="22" font-weight="700" fill="#23407c" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke">nicht ma\xDFst\xE4blich</text>`;if(a){let g=e===null?80:300*e;return In(a[0],0,0,300,300)+(e===null?In(l,116,24,g*c,g)+h(124):In(l,a[1]-g*c/2,a[2]-g,g*c,g))}let[u,d]=t,f=s*d,x=(f+14+292)/2;if(e===null&&o){let g=(y,R,S)=>{let I=Math.min(118,250/R);return In(y,150-I*R/2,S-I/2,I*R,I)};return g(u,d,68)+g(l,c,200)+h(288)}if(e===null){let g=Math.min(210,130/c),y=Math.min(210,130/d);return In(u,78-y*d/2,240-y,y*d,y)+In(l,222-g*c/2,240-g,g*c,g)+h(272)}let b=s*e;if(o)return In(u,150-f/2,6,f,s)+'<path d="M12 294H288" stroke="#23407c" stroke-width="2" opacity=".35"/>'+In(l,150-b*c/2,293-b,b*c,b);let m=g=>r?ip-g:150-g/2;return In(u,8,m(s),f,s)+In(l,x-b*c/2,m(b),b*c,b)}var Jh=(i,e)=>[150+e*Math.cos(i*Math.PI/180),210-e*Math.sin(i*Math.PI/180)];function ap(i,e){if(e===null)return`<text x="150" y="180" text-anchor="middle" font-size="96" font-weight="800" fill="#17357a">${i.ziel?`${i.ziel}\xB0`:"?"}</text>`;let[t,n]=Jh(e,128),[s,r]=Jh(e,62);return`<path d="M150 210L212 210A62 62 0 0 0 ${s} ${r}Z" fill="#ffc53d" opacity=".75"/><path d="M212 210A62 62 0 0 0 ${s} ${r}" fill="none" stroke="#e08a00" stroke-width="4"/><path d="M278 210L150 210L${t} ${n}" fill="none" stroke="#17357a" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><circle cx="150" cy="210" r="9" fill="#ff2e55"/>`}function op(i,e,t){let n="b"+(sp+=1),s=284,r=8,o=105,a=`<image href="${xn("g/aubergine.webp")}" x="${r}" y="${o}" width="${s}" height="${(s*174/620).toFixed(1)}"`;if(e===null)return`${a}/>`;let l=r+e*s,c=Yh(Xs,e)*s,h=o+Yh(tp,e)*s,u=c*.3,d=`L${l} ${h-c}A${u} ${c} 0 0 0 ${l} ${h+c}L${l} 400`;return t?`<defs><clipPath id="${n}l"><path d="M-40 -40H${l}${d}H-40Z"/></clipPath><clipPath id="${n}r"><path d="M340 -40H${l}${d}H340Z"/></clipPath><radialGradient id="${n}f"><stop offset="0" stop-color="#e6dcae"/><stop offset=".6" stop-color="#f3eccb"/><stop offset="1" stop-color="#e3e6b4"/></radialGradient></defs>
  <g transform="translate(14 14) scale(.9)"><g transform="translate(-13 0) rotate(-3 ${l} ${h})">${a} clip-path="url(#${n}l)"/></g><g transform="translate(17 0) rotate(3 ${l} ${h})">${a} clip-path="url(#${n}r)"/><ellipse cx="${l}" cy="${h}" rx="${u}" ry="${c}" fill="url(#${n}f)" stroke="#3a1230" stroke-width="2.500"/></g></g>`:`${a}/><path d="M${l} ${h-c}A${u} ${c} 0 0 0 ${l} ${h+c}" fill="none" stroke="#ff2e55" stroke-width="4"/><path d="M${l} ${h-c}V50M${l} ${h+c}V250" stroke="#ff2e55" stroke-width="4" stroke-dasharray="9 7"/>`}var fi=[39.5,0,221,300],Tl=(i,e,t)=>`<path d="M${i} ${e}C${i-5} ${e-13} ${i-12} ${e-17} ${i-12} ${e-26}A12 12 0 0 1 ${i+12} ${e-26}C${i+12} ${e-17} ${i+5} ${e-13} ${i} ${e}Z" fill="${t}" stroke="#fff" stroke-width="2"/><circle cx="${i}" cy="${e-26}" r="4.500" fill="#fff"/>`;function lp(i,e,t){let n=c=>{let[h,u]=Al(c);return[fi[0]+h*fi[2],fi[1]+u*fi[3]]},s=`<image href="${xn("g/deutschland.webp")}" x="${fi[0]}" y="${fi[1]}" width="${fi[2]}" height="${fi[3]}" preserveAspectRatio="none"/>`;if(e===null)return s;let[r,o]=n(e);if(!t||i.ziel===void 0)return s+Tl(r,o,t==="echt"?"#12a05c":"#ff2e55");let[a,l]=n(i.ziel);return`${s}<path d="M${r} ${o}L${a} ${l}" stroke="#15306a" stroke-width="3" stroke-dasharray="6 5"/>${Tl(a,l,"#12a05c")}${e===i.ziel?"":Tl(r,o,"#ff2e55")}`}function aa(i,e,t=!1){return i.typ==="farbe"?$h(i.motiv,e??"#aab3c4",t==="echt"):`<svg class="motiv" viewBox="0 0 300 300" aria-hidden="true">${{groesse:rp,winkel:ap,halb:op,karte:lp}[i.typ](i,e,t)}</svg>`}var Il=i=>i.typ==="farbe"?i.wert:i.ziel,tu={farbe:"Richtige Farbe",groesse:"Echte Gr\xF6\xDFe",winkel:"Genau so",karte:"Hier liegt es",halb:"Genau die H\xE4lfte"};var cp={strudel:0,pixel:1,welle:2,kacheln:3},hp="attribute vec2 a;varying vec2 u;void main(){u=a*.5+.5;gl_Position=vec4(a,0.,1.);}",up=`precision highp float;varying vec2 u;uniform sampler2D t;uniform float p;uniform int m;
float z(vec2 k){return fract(sin(dot(k,vec2(127.1,311.7)))*43758.5453);}
vec4 bild(vec2 q){if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return vec4(.015,.03,.10,1.);return texture2D(t,q);}
void main(){vec2 q=u;float s=1.-p;
 if(m==0){vec2 d=(u-.5)*vec2(1.778,1.);float r=length(d),k=max(0.,1.-r/1.02),w=s*s*34.*k*k;d=mat2(cos(w),-sin(w),sin(w),cos(w))*d;q=d/vec2(1.778,1.)+.5;}
 else if(m==1){float n=5.*pow(26.,p*p);vec2 g=vec2(floor(n*1.778),floor(n));vec4 c=vec4(0.);for(int i=0;i<4;i++)for(int j=0;j<4;j++)c+=bild((floor(u*g)+(vec2(float(i),float(j))+.5)/4.)/g);gl_FragColor=p>.995?bild(u):c/16.;return;}
 else if(m==2){float a=s*s;q.x+=a*(.30*sin(u.y*9.+1.)+.16*sin(u.y*23.+2.)+.07*sin(u.y*57.));q.y+=a*(.20*sin(q.x*11.)+.08*sin(q.x*31.+1.));}
 else{vec2 g=vec2(16.,9.),k=floor(u*g),f=fract(u*g)-.5;float a=s*s,w=a*6.283*(z(k)-.5);vec2 o=vec2(z(k+3.),z(k+7.))-.5;f=mat2(cos(w),-sin(w),sin(w),cos(w))*f*(1.+a*2.2);q=(k+.5+f)/g+o*a*1.1;}
 gl_FragColor=bild(q);}`;function nu(){let i=document.createElement("canvas");i.width=960,i.height=540;let e=i.getContext("webgl",{preserveDrawingBuffer:!0}),t=null,n=null,s={},r="";if(e){let o=e.createProgram();for(let[l,c]of[[e.VERTEX_SHADER,hp],[e.FRAGMENT_SHADER,up]]){let h=e.createShader(l);e.shaderSource(h,c),e.compileShader(h),e.getShaderParameter(h,e.COMPILE_STATUS)||console.error(e.getShaderInfoLog(h)),e.attachShader(o,h)}e.linkProgram(o),e.useProgram(o),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let a=e.getAttribLocation(o,"a");e.enableVertexAttribArray(a),e.vertexAttribPointer(a,2,e.FLOAT,!1,0,0),s={p:e.getUniformLocation(o,"p"),m:e.getUniformLocation(o,"m")},n=e.createTexture(),e.bindTexture(e.TEXTURE_2D,n),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0);for(let[l,c]of[[e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE],[e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE],[e.TEXTURE_MIN_FILTER,e.LINEAR],[e.TEXTURE_MAG_FILTER,e.LINEAR]])e.texParameteri(e.TEXTURE_2D,l,c)}return{canvas:i,mal({bild:o,art:a},l){if(t?.id!==o){let h=new Image,u={id:o,da:!1};t=u,r="",e&&(e.clearColor(.03,.06,.2,1),e.clear(e.COLOR_BUFFER_BIT)),h.onload=()=>{t===u&&(u.da=!0,u.i=h,e&&e.texImage2D(e.TEXTURE_2D,0,e.RGB,e.RGB,e.UNSIGNED_BYTE,h))},h.src=xn(`w/${o}.jpg`)}let c=o+l.toFixed(4);if(!(!t.da||c===r))if(r=c,e)e.uniform1f(s.p,l),e.uniform1i(s.m,cp[a]),e.drawArrays(e.TRIANGLES,0,3);else{let h=i.getContext("2d");h.filter=`blur(${Math.round((1-l)**2*90)}px)`,h.drawImage(t.i,0,0,960,540)}}}}var Pn={offen:30,wahr:25,wahl:25,bilder:45,schaetz:40,farbe:45,sort:45,enthuellen:50,liste:75,buzz:12,einsatz:40,groesse:45,winkel:35,karte:40,halb:40,zaehl:35},Jn=["wahr","wahl","schaetz","sort",...Ii],Pl=i=>i.liste?Pn.liste:i.vier?Pn.bilder:Pn[i.typ],dp=i=>Math.round(i/5)*5,ts=i=>Math.round(i/2),iu=i=>{if(i==="finale")return Fh;if(i==="probe")return{...Oh,punkte:0};let[e,t,n]=i.split(".").map(Number);return Zn[e].kategorien[t].fragen[n]},Ll=i=>i==="finale"?"Finale":i==="probe"?"Probelauf":Zn[i.split(".")[0]].kategorien[i.split(".")[1]].name;function Dl(i,e,t,n){let s={},r=Object.fromEntries(t.map(c=>[c.id,0])),o=c=>c.leute.filter(h=>e[h]!==void 0),a=c=>c.reduce((h,u)=>h+u,0)/c.length;for(let[c,h]of Object.entries(e)){if((i.typ==="wahr"||i.typ==="wahl")&&(s[c]={zeige:i.opt[h],gut:h===i.ok,q:h===i.ok?1:0}),Ii.includes(i.typ)){let u=Cl(i,h);s[c]={zeige:Qh(i,h),wert:h,q:i.typ==="karte"?-ra(h,i.ziel):u,gut:u>=80}}if(i.typ==="schaetz"&&(s[c]={zeige:Number(h).toLocaleString("de-DE",{maximumFractionDigits:3}),q:Math.abs(h-i.ziel)<=(i.tol||0)?0:Math.abs(h-i.ziel)}),i.typ==="sort"){let u=i.items.map((f,x)=>[f.d,x]).sort((f,x)=>f[0]<x[0]?-1:1).map(f=>f[1]),d=h.filter((f,x)=>f===u[x]).length;s[c]={zeige:`${d} von ${u.length} richtig`,q:d===u.length?1:d*2>=u.length?.5:0,gut:d===u.length}}}if(i.typ==="wahr"||i.typ==="wahl"||i.typ==="sort")for(let c of t){let h=o(c);if(h.length){let u=a(h.map(d=>s[d].q));r[c.id]=dp(n*(i.typ==="sort"?u:1.5*u-.5))}}if(Ii.includes(i.typ)||i.typ==="schaetz"){let c=i.typ==="schaetz"?1:-1,h=t.filter(f=>o(f).length).map(f=>({id:f.id,q:a(o(f).map(x=>s[x].q))})).sort((f,x)=>c*(f.q-x.q)),u=(f,x)=>Math.abs(f-x)<1e-9,d=0;h.forEach((f,x)=>{x&&!u(f.q,h[x-1].q)&&(d=x),f.platz=d}),h.forEach(f=>{r[f.id]=f.platz===0?n:f.platz===1&&h.length>=3?ts(n):0}),Ii.includes(i.typ)&&h.length>=3&&h.forEach(f=>{u(f.q,h[h.length-1].q)&&f.platz>=2&&(r[f.id]=-ts(n))}),i.typ==="schaetz"&&t.forEach(f=>f.leute.forEach(x=>{s[x]&&(s[x].gut=r[f.id]===n&&n>0)})),r.schnitt=Object.fromEntries(h.map(f=>[f.id,f.q]))}let l=r.schnitt||{};return delete r.schnitt,{plus:r,spieler:s,schnitt:l}}var Rt=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),su=[["Team Rot","#ff3d55"],["Team Blau","#2f8bff"],["Team Gr\xFCn","#2fd06c"]],fp=["Januar","Februar","M\xE4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],ru=i=>`${Number(i.slice(8))}. ${fp[Number(i.slice(5,7))-1]}`,pp=i=>(i>0?"+":i<0?"\u2212":"")+Math.abs(i);function mp(i){let e=i.root;e.className="quiz",e.innerHTML='<div class="buehne"><div class="grund"></div><div class="oben"></div><div class="mitte"></div><div class="karte"></div><div class="unten"></div><div class="konfetti"></div></div>';let t=N=>e.querySelector(N),n=t(".buehne"),s=()=>{let N=Math.min(e.clientWidth/1920,e.clientHeight/1080);n.style.transform=`translate(-50%,-50%) scale(${N})`};addEventListener("resize",s),s();let r=()=>i.spieler().filter(N=>!N.host),o={phase:"wahl",modus:"einzeln",teams:[],brett:0,weg:[],dran:0,frage:null,antworten:{},bis:0,tipp:!1,zu:!1,offen:0,liste:[],buzz:null,gesperrt:[],ergebnis:null,einsatz:{},zurueck:null},a={...o,...i.gemerkt()||{}};a.rest&&(a.bis=Date.now()+a.rest);let l=Wh(Zn.flatMap(N=>N.kategorien.flatMap(G=>G.fragen))),c=null,h=0,u=0,d=0,f={},x={},b=0,m=N=>a.teams.find(G=>G.id===N),g=N=>a.teams.find(G=>G.leute.includes(N)),y=()=>a.frage?iu(a.frage):null,R=()=>{let N=y();return N?a.tipp?ts(N.punkte):N.punkte:0},S=()=>a.bis?Math.max(0,a.bis-Date.now()):0,I=N=>{a.bis=N?Date.now()+N*1e3:0},T=()=>{a.zurueck=JSON.stringify({...a,zurueck:null})},p=(N,G)=>{let K=m(N);K&&G&&(K.punkte+=G)},_=()=>{i.merk({...a,zurueck:null,rest:S()}),le(),i.neu()};function A(){let N=r(),G=new Map(a.teams.flatMap(K=>K.leute.map(M=>[M,K.punkte])));if(a.modus==="einzeln")a.teams=N.map(K=>({id:"t"+K.id,name:K.name,farbe:Xn(K.obst),leute:[K.id],punkte:a.phase==="wahl"?0:G.get(K.id)||0}));else{let K=Number(a.modus),M=N.map(v=>v.id).sort(()=>Math.random()-.5);a.teams=Array.from({length:K},(v,B)=>({id:"g"+B,name:su[B][0],farbe:su[B][1],leute:M.filter((J,X)=>X%K===B),punkte:0}))}}function E(){let N=r();if(a.phase==="wahl"&&a.modus==="einzeln")A();else{for(let K of N)g(K.id)||(a.modus==="einzeln"?a.teams.push({id:"t"+K.id,name:K.name,farbe:Xn(K.obst),leute:[K.id],punkte:0}):a.teams.slice().sort((M,v)=>M.leute.length-v.leute.length)[0].leute.push(K.id));let G=new Set(N.map(K=>K.id));if(a.teams.forEach(K=>{K.leute=K.leute.filter(M=>G.has(M))}),a.modus==="einzeln"){let K=a.teams[a.dran]?.id;a.teams=a.teams.filter(M=>M.leute.length),a.dran=Math.max(0,a.teams.findIndex(M=>M.id===K))}}for(let G of a.teams)if(a.modus==="einzeln"){let K=N.find(M=>M.id===G.leute[0]);K&&(G.name=K.name,G.farbe=Xn(K.obst))}le(),i.neu(),ae()}function C(N){T(),Object.assign(a,{frage:N,antworten:{},tipp:!1,zu:!1,offen:0,liste:[],buzz:null,gesperrt:[],ergebnis:null});let G=y();a.phase=G.typ==="enthuellen"?"buzzer":"frage",I(Pl(G)),i.ton.wusch(),i.ton.dazu(),_()}let D=()=>{a.teams.length&&(a.dran=(a.dran+1)%a.teams.length)};function P(){let N=y();if(!(!N||a.ergebnis)){if(clearTimeout(b),b=0,a.bis=0,a.frage==="finale"){let G=Dl(N,a.antworten,a.teams,0);G.plus={};for(let K of a.teams){let M=K.leute.filter(B=>a.antworten[B]!==void 0),v=M.length?M.filter(B=>G.spieler[B].gut).length/M.length:0;G.plus[K.id]=Math.round(O(K)*(2*v-1)/10)*10}a.ergebnis=G}else a.ergebnis=Dl(N,a.antworten,a.teams,N.punkte);for(let[G,K]of Object.entries(a.ergebnis.plus))p(G,K);a.phase="loesung",es.includes(N.typ)?(i.ton.trommel(1.1),setTimeout(()=>i.ton.gut(),1150)):i.ton.gut(),_()}}let O=N=>{let G=N.leute.map(K=>a.einsatz[K]).filter(K=>K!==void 0);return G.length?Math.round(G.reduce((K,M)=>K+M,0)/G.length/10)*10:0},H=N=>Math.max(500,N?.punkte||0),Y=Date.now(),z=9e3,ee=setTimeout(()=>ae(),z+100);function $(){let N=a.phase==="einsatz"?a.einsatz:a.phase==="frage"&&!a.ergebnis&&Jn.includes(y()?.typ)?a.antworten:null;if(!N)return!1;let G=r().filter(K=>K.online||Date.now()-Y<z);return G.length>0&&G.every(K=>N[K.id]!==void 0)}function ae(){!b&&$()&&(b=setTimeout(()=>{b=0,$()&&(a.phase==="einsatz"?fe():P())},900))}function fe(){clearTimeout(b),b=0,Object.assign(a,{frage:"finale",antworten:{},ergebnis:null,phase:"frage"}),I(30),i.ton.wusch(),_()}function Ee(N,G){T();let K=R(),M=y(),v=a.phase==="frage";if(G){let B=v||M.typ==="enthuellen"?K:ts(K);p(N,B),a.ergebnis={plus:{...a.ergebnis?.plus||{},[N]:(a.ergebnis?.plus?.[N]||0)+B},spieler:{},wer:N},a.phase="loesung",a.bis=0,i.ton.gut()}else{let B=-ts(K);p(N,B),a.ergebnis={plus:{...a.ergebnis?.plus||{},[N]:(a.ergebnis?.plus?.[N]||0)+B},spieler:{}},a.gesperrt.push(N),a.buzz=null,i.ton.falsch(),a.teams.filter(J=>J.leute.length).every(J=>a.gesperrt.includes(J.id))?(a.phase="loesung",a.bis=0):(a.phase="buzzer",a.zu=!0,a.bis=0)}_()}function ke(){a.phase!=="buzzer"||!a.zu||(a.zu=!1,y().typ==="enthuellen"?a.bis=a.offen?Date.now()+a.offen:0:I(Pn.buzz),i.ton.dazu(),_())}function te(){let N=a.phase,G=y();if(N==="wahl"){a.teams.length&&(a.phase="brett",a.dran=Math.floor(Math.random()*a.teams.length),i.ton.sieg(),_());return}if(N==="frage"){Jn.includes(G.typ)&&P();return}if(N==="buzzer"){if(a.zu){ke();return}a.phase="loesung",a.bis=0,a.ergebnis=a.ergebnis||{plus:{},spieler:{}},_();return}if(N==="loesung"){if(a.frage==="finale"){a.phase="ende",a.frage=null,i.ton.trommel(1.6),setTimeout(()=>{i.ton.sieg(),Ze()},1700),_();return}a.frage!=="probe"&&(a.weg.push(a.frage),D()),a.frage=null,a.ergebnis=null,a.phase="brett",a.phase==="brett"&&a.weg.filter(K=>K.startsWith(a.brett+".")).length>=24&&(a.phase="pause"),_();return}if(N==="pause"){a.brett===0?(a.brett=1,a.phase="brett",i.ton.sieg()):be(),_();return}N==="einsatz"&&fe()}function be(){T(),a.einsatz={},a.phase="einsatz",a.frage=null,a.ergebnis=null,I(Pn.einsatz),i.ton.trommel(1)}function Re(N){switch(N.a){case"modus":a.phase==="wahl"&&(a.modus=N.v,A(),_());break;case"feld":a.phase==="brett"&&!a.weg.includes(N.id)&&C(N.id);break;case"probe":(a.phase==="wahl"||a.phase==="brett")&&(a.phase==="wahl"&&(a.teams.length||A(),a.phase="brett"),C("probe"));break;case"weiter":te();break;case"frei":ke();break;case"liste":y()?.liste&&a.phase!=="loesung"&&y().liste[N.i]&&(a.liste=a.liste.includes(N.i)?a.liste.filter(G=>G!==N.i):[...a.liste,N.i],i.ton.tick(!0),_());break;case"aufloesen":a.phase==="frage"&&Jn.includes(y().typ)?P():["frage","buzzer","gebuzzt"].includes(a.phase)&&(T(),a.phase="loesung",a.bis=0,a.buzz=null,a.ergebnis=a.ergebnis||{plus:{},spieler:{}},_());break;case"richtig":case"falsch":{let G=N.a==="richtig";a.phase==="frage"&&y().typ==="offen"?Ee(a.teams[a.dran].id,G):a.phase==="gebuzzt"&&Ee(g(a.buzz)?.id,G);break}case"tipp":y()?.typ==="offen"&&y().opt&&!a.tipp&&a.phase!=="loesung"&&(a.tipp=!0,a.bis&&I(20),i.ton.wusch(),_());break;case"punkte":T(),p(N.team,N.d),_();break;case"dran":a.dran=Math.max(0,a.teams.findIndex(G=>G.id===N.team)),_();break;case"brett":(a.phase==="brett"||a.phase==="pause")&&(T(),a.brett=N.v,a.phase="brett",_());break;case"finale":(a.phase==="brett"||a.phase==="pause")&&(be(),_());break;case"zeit":a.bis&&(a.bis+=15e3,_());break;case"undo":a.zurueck&&(clearTimeout(b),b=0,a={...JSON.parse(a.zurueck),zurueck:null},a.bis=0,_());break;case"neu":a={...o,weg:[],antworten:{},gesperrt:[],einsatz:{}},A(),_();break;case"ende":i.zurueck();break;default:}}let Ue=(N,G)=>N.typ==="farbe"?/^#[0-9a-f]{6}$/i.test(G):Ii.includes(N.typ)?eu(N,G):N.typ==="schaetz"?Number.isFinite(G):N.typ==="sort"?Array.isArray(G)&&G.length===N.items.length:Number.isInteger(G)&&G>=0&&G<N.opt.length;function W(N,G){let K=i.spieler().find(v=>v.id===N);if(!K||!G)return;if(K.host){Re(G);return}let M=g(N);if(M){if(G.a==="feld"&&a.phase==="brett"&&a.teams[a.dran]===M&&!a.weg.includes(G.id)&&/^\d\.\d\.\d$/.test(G.id)&&G.id.startsWith(a.brett+".")&&C(G.id),G.a==="buzz"&&a.phase==="buzzer"&&!a.zu&&!a.gesperrt.includes(M.id)&&(a.offen=S(),a.buzz=N,a.phase="gebuzzt",I(Pn.buzz),i.ton.buzz(),_()),G.a==="antwort"&&a.phase==="frage"&&G.id===a.frage&&Jn.includes(y().typ)&&Ue(y(),G.v)){let v=a.antworten[N]===void 0;a.antworten[N]=G.v,v&&i.ton.tick(!0),_(),ae()}G.a==="einsatz"&&a.phase==="einsatz"&&Number.isFinite(G.v)&&(a.einsatz[N]=Math.max(0,Math.min(H(M),Math.round(G.v/10)*10)),i.ton.tick(!0),_(),ae())}}function ne(N){let G=i.spieler().find(X=>X.id===N),K=g(N),M=y(),v=!!G?.host,B=a.phase==="loesung",J={phase:a.phase,host:v,rest:S(),dran:a.teams[a.dran]?{id:a.teams[a.dran].id,name:a.teams[a.dran].name}:null,modus:a.modus,brett:a.brett,runde:Zn[a.brett].name,teams:a.teams.map(X=>({id:X.id,name:X.name,farbe:X.farbe,punkte:X.punkte})),ich:K?{team:K.id,name:K.name,farbe:K.farbe,punkte:K.punkte,dran:a.teams[a.dran]===K,gesperrt:a.gesperrt.includes(K.id),plus:a.ergebnis?.plus?.[K.id]||0,grenze:H(K)}:null};if(a.phase==="brett"&&(v||J.ich?.dran)&&(J.tafel=Zn[a.brett].kategorien.map((X,he)=>({name:X.name,felder:X.fragen.map((me,ie)=>({id:`${a.brett}.${he}.${ie}`,p:me.punkte,weg:a.weg.includes(`${a.brett}.${he}.${ie}`)}))}))),M&&(J.frage={id:a.frage,typ:M.typ,kat:Ll(a.frage),wert:a.frage==="finale"?0:R(),text:M.frage,zeile:M.zeile,motiv:M.motiv,form:M.form,vier:M.vier,bild:a.phase==="loesung"&&M.bildAuf||M.bild,emoji:M.emoji,einheit:M.einheit,opt:M.typ==="offen"&&!a.tipp&&!v?null:M.opt,items:M.items?.map(X=>X.t),tipp:a.tipp,liste:v?M.liste:void 0,ziel:v&&M.liste?M.zahl:void 0,da:v?a.liste:void 0},J.zu=a.zu,J.meine=a.antworten[N],J.alleTippen=Jn.includes(M.typ),v&&(J.loesung=M.typ==="sort"?M.items.slice().sort((X,he)=>X.d<he.d?-1:1).map(X=>`${ru(X.d)}: ${X.t}`).join(" \u2192 "):M.antwort,J.hintergrund=M.text,J.fertig=Object.keys(a.antworten).length,J.gesamt=r().filter(X=>X.online).length),B&&(J.loesung=M.typ==="sort"?null:M.antwort,J.mein=a.ergebnis?.spieler?.[N],es.includes(M.typ)&&(J.echt=Il(M)))),a.phase==="gebuzzt"){let X=i.spieler().find(he=>he.id===a.buzz);J.buzz={ich:a.buzz===N,name:X?.name||"?"}}return a.phase==="einsatz"&&(J.einsatz=a.einsatz[N],v&&(J.fertig=Object.keys(a.einsatz).length,J.gesamt=r().filter(X=>X.online).length)),a.phase==="ende"&&K&&(J.platz=1+a.teams.filter(X=>X.punkte>K.punkte).length),J}let Se=(N,G,K=G)=>{f[N]!==K&&(f[N]=K,t(N).innerHTML=G)},ge='<svg viewBox="0 0 60 90"><path d="M36 2L6 50H26L18 88L54 34H33Z"/></svg>',Te=`<div class="logo"><span class="titel a">Obsthof</span><i>${ge}</i><span class="titel b">Duell</span></div>`;function le(){let N=i.spieler().find(he=>he.host),G=y(),K=a.teams[a.dran],M=a.phase==="loesung",v=M&&es.includes(G?.typ);n.dataset.phase=a.phase,n.classList.toggle("frageoffen",!!G||a.phase==="einsatz"||a.phase==="wahl"||a.phase==="ende"),n.classList.toggle("farbeauf",v);let B=a.buzz?g(a.buzz):null,J=a.phase==="gebuzzt"?"da":a.phase==="buzzer"&&!a.zu?"frei":"",X=a.phase==="wahl"||a.phase==="ende"||a.phase==="einsatz"||a.phase==="pause"||a.phase==="loesung"?"":a.phase==="gebuzzt"?`<div class="pille" style="--f:${B?.farbe}">${Rt(i.spieler().find(he=>he.id===a.buzz)?.name||"")} hat gebuzzert</div>`:a.phase==="buzzer"?a.zu?'<div class="pille" style="--f:#7f93b8">Buzzer noch zu</div>':'<div class="pille" style="--f:#ffc53d">Buzzer frei!</div>':G&&Jn.includes(G.typ)?'<div class="pille" style="--f:#ffc53d">Alle am Handy</div>':K?`<div class="pille" style="--f:${K.farbe}">${Rt(K.name)} ist dran</div>`:"";Se(".oben",`<div class="host" ${N?`style="--f:${Xn(N.obst)}"`:""}>${N?`<div class="figur">${Yn(N.obst,a.phase==="ende"?"froh":"normal")}</div><b>${Rt(N.name)}</b><small>Spielleitung</small>`:"<small>Noch keine Spielleitung.<br>Am Handy \u201EIch moderiere\u201C antippen.</small>"}</div>
      ${v?`<div class="echt"><span class="titel">${tu[G.typ]}</span>${aa(G,Il(G),"echt")}</div>`:Te}
      <div class="rechts"><div class="lampe ${J}">${ge}<b class="titel">Buzz</b></div>${X}</div>`),a.phase!=="wahl"&&a.phase!=="ende"?Se(".mitte",`<div class="tafel ${a.phase==="brett"?"":"still"}">${Zn[a.brett].kategorien.map((he,me)=>`<div class="spalte" style="--i:${me}"><div class="kopf">${he.icon?`<i>${Gh(he.icon)}</i>`:""}<span>${Rt(he.name)}</span></div>${he.fragen.map((ie,se)=>{let de=`${a.brett}.${me}.${se}`;return`<button type="button" class="feld titel ${a.weg.includes(de)?"weg":""}" data-id="${de}">${a.weg.includes(de)?"":ie.punkte}</button>`}).join("")}</div>`).join("")}</div>`,`b${a.brett}|${a.weg.join()}|${a.phase==="brett"}`):Se(".mitte",""),V(G,M,v),pe(G,M,v)}function V(N,G,K){let M="";if(a.phase==="wahl"){let B=(J,X,he)=>`<button type="button" class="modus ${a.modus===J?"an":""}" data-modus="${J}"><b class="titel">${X}</b><span>${he}</span></button>`;M=`<div class="fenster breit"><h2 class="titel">Wie wollt ihr spielen?</h2><div class="modi">${B("einzeln","Jeder f\xFCr sich","F\xFCnf Leute, f\xFCnf Konten")}${B("2","Zwei Teams","Ausgelost, Schnitt z\xE4hlt")}${B("3","Drei Teams","Ausgelost, Schnitt z\xE4hlt")}</div>
      <p>Zwei Runden mit je 24 Feldern, die zweite z\xE4hlt doppelt, danach das Finale. Falsch kostet die H\xE4lfte.</p><div class="knoepfe"><button type="button" class="knopf" data-a="weiter">Los geht\u2019s</button><button type="button" class="knopf leise" data-a="probe">Erst eine Probefarbe</button></div></div>`}else if(a.phase==="pause")M=`<div class="fenster pause ${a.teams.length>5?"viele":""}"><h2 class="titel">${a.brett===0?"Runde 1 ist durch":"Alle Felder weg"}</h2>${ye()}<div class="knoepfe"><button type="button" class="knopf" data-a="weiter">${a.brett===0?"Runde 2: doppelte Punkte":"Zum Finale"}</button></div></div>`;else if(a.phase==="einsatz")M='<div class="fenster"><div class="zeile"><span class="marke">Finale</span><span class="marke gold">Alles oder nichts</span></div><h2 class="titel">Thema: Wissenschaft</h2><p class="gross">Setzt am Handy, bevor ihr die Frage seht. Richtig: Einsatz dazu. Falsch: Einsatz weg.</p><div class="balken"><i></i></div></div>';else if(a.phase==="ende")M=`<div class="fenster ende ${a.teams.length>6?"viele":""}"><h2 class="titel">${oe()}</h2>${ye()}<div class="knoepfe"><button type="button" class="knopf" data-a="neu">Neue Partie</button><button type="button" class="knopf leise" data-a="ende">Zur Spielauswahl</button></div></div>`;else if(N&&!K){let B=G&&N.bildAuf||N.bild,J=N.frage.length,X=J>170?38:J>110?44:J>70?50:58,he=G?N.ok:-1,me=N.opt&&(N.typ!=="offen"||a.tipp)?`<div class="optionen ${N.opt.length===2?"zwei":""}">${N.opt.map((j,ce)=>`<div class="${G?ce===he?"ok":"nein":""}"><b class="titel">${N.opt.length===2?"":"ABCD"[ce]}</b>${Rt(j)}</div>`).join("")}</div>`:"",ie=N.typ==="sort"?`<ol class="sort ${G?"auf":""}">${(G?N.items.slice().sort((j,ce)=>j.d<ce.d?-1:1):N.items).map(j=>`<li>${G?`<b>${ru(j.d)}</b>`:""}${Rt(j.t)}</li>`).join("")}</ol>`:"",se=N.zeile?`<blockquote class="zeile2">${Rt(N.zeile)}</blockquote>`:"",de=N.liste?`<div class="liste"><b class="titel">${a.liste.length} von ${N.zahl}</b><div>${(G?N.liste.map((j,ce)=>ce):a.liste).map(j=>`<span class="${a.liste.includes(j)?"da":""}">${Rt(N.liste[j])}</span>`).join("")}</div></div>`:"",De=N.vier?`<div class="vier n${N.vier.length}">${N.vier.map((j,ce)=>`<div class="${G?ce===N.ok?"ok":"nein":""}">${sa(`v/${j}.jpg`)}<b class="titel">${"ABCDEFGHI"[ce]}</b>${G&&ce===N.ok?"<em>KI</em>":""}</div>`).join("")}</div>`:"",L=es.includes(N.typ)?`<div class="grau">${aa(N,null)}</div>`:N.flash?`<div class="grau foto flash">${sa(`g/${N.flash}.webp`)}<b class="titel">?</b></div>`:B?`<div class="grau foto" data-b="${G&&N.bildAuf?"neu":""}">${Hh(B)}</div>`:"";M=`<div class="fenster ${es.includes(N.typ)||N.flash?"farbe":N.typ} ${B?"mitbild":""} ${N.vier?`mitvier m${N.vier.length}`:""} ${N.enthuellen?"enthuellt":""} ${N.opt?.length>2&&(a.tipp||N.typ==="wahl")?"mittipp":""}"><div class="zeile"><span class="marke">${Rt(Ll(a.frage))}</span>${N.enthuellen||N.vier?`<span class="kurzfrage">${Rt(N.frage)}</span>`:""}<span class="marke gold">${a.frage==="finale"?"Euer Einsatz":a.frage==="probe"?"Ohne Punkte":`${G?N.punkte:R()} Punkte`}</span></div>
        ${N.enthuellen?'<div class="buehnenbild"></div>':De||`<div class="inhalt">${L}<div><p class="frage" style="font-size:${X}px">${Rt(N.frage)}</p>${se}${N.emoji?Vh(N.emoji):""}${me}${ie}${de}</div></div>`}
        ${G?`<div class="antwort">${N.typ==="sort"?"":`<span class="titel">${Rt(N.antwort)}</span>`}<p>${Rt(N.text)}</p></div>`:'<div class="balken"><i></i></div>'}</div>`}else K&&(M=`<div class="farbtext"><b class="titel">${Rt(N.antwort)}</b><p>${Rt(N.text)}</p></div>`);Se(".karte",M),f.balken=t(".balken i");let v=t(".buehnenbild");v&&!v.firstChild&&(c??=nu(),v.append(c.canvas))}let re=()=>a.teams.slice().sort((N,G)=>G.punkte-N.punkte),oe=()=>{let N=re();return N.filter(K=>K.punkte===N[0]?.punkte).length>1?"Unentschieden!":`${Rt(N[0]?.name||"")} gewinnt!`},ye=()=>`<ol class="rang">${re().map((N,G,K)=>`<li style="--f:${N.farbe}"><b class="titel">${K.findIndex(M=>M.punkte===N.punkte)+1}</b><span class="leute">${N.leute.map(M=>Yn(i.spieler().find(v=>v.id===M)?.obst,G===0?"froh":"normal")).join("")}</span><span>${Rt(N.name)}</span><b class="titel">${N.punkte}</b></li>`).join("")}</ol>`;function pe(N,G,K){if(a.phase==="ende"){Se(".unten","");return}let M=Jn.includes(N?.typ),v=Math.max(1,r().length),B=a.teams.filter(J=>J.leute.length).map(J=>{let X=a.ergebnis?.plus?.[J.id],he=a.phase==="brett"||a.phase==="frage"&&N?.typ==="offen"?a.teams[a.dran]===J:!1,me=a.ergebnis&&(X||G&&M);return`<div class="team" style="--f:${J.farbe};--n:${J.leute.length}">${me?`<div class="plus"><b class="titel ${X>0?"gut":X<0?"schlecht":""}">${pp(X||0)}</b>${K&&J.leute.length>1&&a.ergebnis.schnitt?.[J.id]!==void 0?`<span>Team-Schnitt ${N.typ==="karte"?`${Math.round(-a.ergebnis.schnitt[J.id])} km`:Rl(a.ergebnis.schnitt[J.id])}</span>`:""}</div>`:""}<div class="karten">${J.leute.map(ie=>{let se=i.spieler().find(j=>j.id===ie);if(!se)return"";let de=a.ergebnis?.spieler?.[ie],De=a.phase==="einsatz"?a.einsatz[ie]!==void 0:a.antworten[ie]!==void 0,L=a.buzz===ie&&!G?"buzz":G?X>0?"froh":X<0?"traurig":"normal":(M||a.phase==="einsatz")&&!De||he?"denkt":"normal";return`<div class="spieler ${he?"aktiv":""} ${a.buzz===ie&&!G?"buzzt":""} ${se.online?"":"weg"} ${a.gesperrt.includes(J.id)&&!G?"gesperrt":""}" style="--p:${Xn(se.obst)}">${K?`<div class="versuch">${de?aa(N,de.wert,!0):"<i>nichts abgegeben</i>"}<b>${de?de.zeige+(N.typ==="farbe"?" gleich":""):""}</b></div>`:G&&de?`<div class="tipp ${de.gut?"gut":""}">${Rt(de.zeige)}</div>`:""}
          <span class="punkte titel" data-t="${J.id}">${x[J.id]??J.punkte}</span>${(M||a.phase==="einsatz")&&!G?`<span class="haken ${De?"an":""}">${De?"\u2713":""}</span>`:""}<div class="figur">${Yn(se.obst,L)}</div><b class="name">${Rt(se.name)}</b>${se.online?"":"<small>Handy weg</small>"}</div>`}).join("")}</div></div>`}).join("");Se(".unten",B||'<p class="leer">Noch niemand da. QR-Code scannen, Namen eingeben, fertig.</p>'),t(".unten").style.setProperty("--n",v),Fe(G&&K?1300:150)}let Ge=0;function Fe(N){clearInterval(Ge);let G=performance.now()+N;Ge=setInterval(()=>{if(performance.now()<G)return;let K=!1;for(let M of a.teams){let v=x[M.id]??M.punkte,B=M.punkte-v,J=Math.abs(B)<8?M.punkte:v+Math.sign(B)*Math.max(8,Math.round(Math.abs(B)/6));x[M.id]=J,J!==M.punkte&&(K=!0),e.querySelectorAll(`.punkte[data-t="${M.id}"]`).forEach(X=>{X.textContent=J})}K||clearInterval(Ge)},40)}function Ze(){t(".konfetti").innerHTML=Array.from({length:130},(N,G)=>`<i style="left:${Math.random()*100}%;background:${["#ff4254","#ffc53d","#45d16c","#4a93ff","#ff64b4","#a767ff"][G%6]};animation-delay:${Math.random()*1.6}s;animation-duration:${2.6+Math.random()*2.4}s"></i>`).join(""),setTimeout(()=>{let N=t(".konfetti");N&&(N.innerHTML="")},8e3)}let je=()=>{let N=y();if(!N?.enthuellen)return;let G=Pn.enthuellen*1e3,K=a.phase==="buzzer"&&!a.zu?S():a.offen;h=a.phase==="loesung"?Math.min(1,h+.05):Math.max(0,Math.min(1,1-K/G)),c?.mal(N.enthuellen,h)},it=0,k=()=>{je(),it=requestAnimationFrame(k)};k(),u=setInterval(()=>{if(!a.bis){document.body.classList.remove("knapp");return}let N=S(),G=(a.phase==="einsatz"?Pn.einsatz:a.phase==="gebuzzt"||a.phase==="buzzer"&&y()?.typ!=="enthuellen"?Pn.buzz:Pl(y()||{})||30)*1e3,K=f.balken;K&&(K.style.transform=`scaleX(${Math.min(1,N/G)})`,K.classList.toggle("rot",N<6e3));let M=Math.ceil(N/1e3);M!==d&&(d=M,M<=5&&M>0&&i.ton.tick(!0)),N<=0&&(a.bis=0,a.phase==="frage"&&Jn.includes(y().typ)?P():a.phase==="einsatz"?fe():(i.ton.ton(220,.5,{typ:"square",laut:.12}),_()))},100);let _t=N=>{let G=N.target.closest("[data-id],[data-a],[data-modus]");G&&(i.ton.start(),G.dataset.id?Re({a:"feld",id:G.dataset.id}):G.dataset.modus?Re({a:"modus",v:G.dataset.modus}):Re({a:G.dataset.a}))},Je=N=>{if(N.target.closest?.("input")||N.ctrlKey||N.metaKey||N.repeat)return;let G={" ":"weiter",ArrowRight:"weiter",r:"richtig",f:"falsch",t:"tipp",a:"aufloesen",b:"frei",z:"undo"}[N.key.length===1?N.key.toLowerCase():N.key];G&&(N.preventDefault(),i.ton.start(),Re({a:G}))};return e.addEventListener("click",_t),addEventListener("keydown",Je),E(),{liste:()=>[["probe","Probefarbe"],...Zn.flatMap((N,G)=>N.kategorien.flatMap((K,M)=>K.fragen.map((v,B)=>[`${G}.${M}.${B}`,`${N.name}, ${K.name}, Feld ${B+1}`]))),["finale","Finale"]],springe:N=>{clearTimeout(b),b=0,a.teams.length||A(),a.brett=Number(N[0])||0,a.weg=a.weg.filter(G=>G!==N),N==="finale"?(a.phase="brett",a.frage=null,Re({a:"finale"})):C(N)},nachricht:W,sicht:ne,leute:E,ende(){cancelAnimationFrame(it),clearInterval(u),clearInterval(Ge),clearTimeout(b),clearTimeout(ee),removeEventListener("resize",s),removeEventListener("keydown",Je),e.removeEventListener("click",_t)},get stand(){return a}}}var au={id:"quiz",name:"Obsthof Duell",was:"Quizshow \xFCber 2026: raten, sch\xE4tzen, einf\xE4rben, buzzern",start:mp};var Dt=(()=>{let i=le=>()=>{le=le+1831565813|0;let V=Math.imul(le^le>>>15,1|le);return V=V+Math.imul(V^V>>>7,61|V)^V,((V^V>>>14)>>>0)/4294967296},e=(le,V)=>{le=le.slice();for(let re=le.length-1;re>0;re--){let oe=Math.floor(V()*(re+1));[le[re],le[oe]]=[le[oe],le[re]]}return le},t=i(20261231),n=[{id:"lunten",name:"Luntensalat",seite:2},{id:"krakel",name:"Krakelfeld",seite:3},{id:"hoer",name:"H\xF6rfehler",seite:4},{id:"flug",name:"Flugbahn",seite:5},{id:"frosch",name:"Wetterfrosch",seite:6},{id:"knopf",name:"Der Knopf",seite:7},{id:"heuler",name:"Heulerchor",seite:8}],s=[{id:"einstieg",name:"Wunderkerze",was:"\xDCben",module:2,zeit:420,pool:["lunten","krakel","heuler"]},{id:"leicht",name:"Knallfrosch",was:"Leicht",module:3,zeit:360,pool:null},{id:"mittel",name:"Rakete",was:"Mittel",module:5,zeit:450,pool:null},{id:"schwer",name:"Gro\xDFfeuerwerk",was:"Schwer",module:7,zeit:480,pool:null}],r=["HUI","OHA","PUH","ZACK"],o=["Katze","Donut","Krone"],a={farben:["rot","gelb","blau","gr\xFCn","wei\xDF","lila"],muster:["glatt","gestreift","gepunktet"],enden:["Knoten","Schleife","Quaste"],regeln:[{frage:"Ist die letzte Ziffer der Seriennummer gerade?",merkmal:"gerade",ja:{attr:"muster",werte:["gestreift"],text:"alle gestreiften"},nein:{attr:"muster",werte:["gepunktet"],text:"alle gepunkteten"}},{frage:"Hat das Pult 3 oder mehr Batterien?",merkmal:"batterien3",ja:{attr:"farbe",werte:["rot","gelb"],text:"alle roten und alle gelben"},nein:{attr:"farbe",werte:["blau","gr\xFCn"],text:"alle blauen und alle gr\xFCnen"}},{frage:"Leuchtet das Schild OHA?",merkmal:"OHA",ja:{attr:"ende",werte:["Schleife"],text:"alle mit Schleife"},nein:{attr:"ende",werte:["Knoten"],text:"alle mit Knoten"}},{frage:null,merkmal:null,ja:{attr:"muster",werte:["glatt"],text:"alle glatten"}},{frage:null,merkmal:null,ja:{attr:"ende",werte:["Quaste"],text:"alle mit Quaste"}}]},l=le=>`<path d="${le}"/>`,c=le=>`<path d="${le}" fill="currentColor"/>`,h=(le,V,re)=>`<circle cx="${le}" cy="${V}" r="${re}" fill="currentColor" stroke="none"/>`,u=(le,V,re)=>`<circle cx="${le}" cy="${V}" r="${re}"/>`,d=le=>`<g transform="translate(100 0) scale(-1 1)">${le}</g>`,f=l("M50 45a5 5 0 0 1 7 6a11 11 0 0 1-20 3a18 18 0 0 1 14-26a24 24 0 0 1 26 24a30 30 0 0 1-60 2q-1-9-7-12"),x=l("M50 12L90 84L10 84Z"),b=l("M27 56a16 16 0 0 1 1-31a22 22 0 0 1 42-3a17 17 0 0 1 5 34Z"),m=l("M30 18c20-13 48-2 54 22s-10 48-36 48S8 72 12 49S18 27 30 18Z")+h(37,42,5)+h(60,40,5),g=l("M14 50q28-36 56 0q-28 36-56 0Z")+l("M70 50L88 32V68Z")+h(30,46,4.5)+l("M46 40v20")+l("M55 43v14"),y=l("M22 42h46v24q0 20-23 20t-23-20Z")+l("M68 48q18-1 16 13t-18 12")+l("M37 32q-7-9 0-19")+l("M54 32q-7-9 0-19"),R=l("M50 28C40 44 14 50 16 70c2 18 26 20 34 4c8 16 32 14 34-4c2-20-24-26-34-42Z"),S=l("M22 14H78L22 86H78Z"),I=l("M12 52q4-38 38-38t38 38Z")+l("M39 52v26q0 10 11 10t11-10V52"),T=u(50,60,27)+h(50,53,6)+l("M36 68h28")+c("M46 68h12v6q0 6-6 6t-6-6Z"),p=l("M50 6v12M50 82v12M6 50h12M82 50h12M19 19l8 8M73 73l8 8M81 19l-8 8M27 73l-8 8")+u(50,50,25),_=[[f+l("M38 86v9M62 86v9"),f+l("M34 84v11M50 86v9M66 84v11")],[x+l("M30 62q20-22 40 0q-20 20-40 0Z")+h(50,61,6),x+l("M30 58q20 18 40 0M36 65l-4 6M50 68v7M64 65l4 6")],[b+l("M38 68v18M60 68v18"),b+l("M30 68v18M49 68v18M68 68v18")],[l("M26 12v20q0 18 24 18t24-18V12M50 12v66")+u(50,86,8),l("M20 12v20q0 18 30 18t30-18V12M40 12v37M60 12v37M50 50v28")+u(50,86,8)],[m+l("M34 60q14 16 28 0"),m+l("M34 70q14-16 28 0")],[g,d(g)],[y,d(y)],[R+l("M50 28V6M41 14h18"),R+l("M50 28V20")+u(50,13,7)],[S+c("M22 14H78L50 50Z"),S+c("M50 50L22 86H78Z")],[I+h(32,41,5)+h(50,28,5)+h(67,41,5),I+l("M33 50V24M50 50V17M67 50V24")],[T+l("M50 32V12M36 36L28 18M64 36L72 18"),T+l("M50 32V10M40 34L35 13M60 34L65 13M31 39L18 24M69 39L82 24")],[p+l("M40 40h20v20h-20Z"),p+l("M50 37L63 60H37Z")]],A=e(Array.from({length:98},(le,V)=>V+1),t).slice(0,24),E={vokale:["A","E","U"],zeichen:e(_.flatMap((le,V)=>le.map((re,oe)=>({id:`k${V}${"ab"[oe]}`,paar:V,svg:re}))),t).map((le,V)=>({...le,wumms:A[V]}))},C=[["MEHR","MEER"],["SEID","SEIT"],["WAHR","WAR"],["LEHRE","LEERE"],["WIEDER","WIDER"],["VIEL","FIEL"],["ISST","IST"],["MAHLEN","MALEN"],["STADT","STATT"],["LIED","LID"]],D=["NOCHMAL","WARTE","WIE BITTE","MOMENT","NEIN","NICHTS","STOPP","DAS DA"],P=[...C.flat(),...D].sort((le,V)=>le.localeCompare(V,"de")),O={};C.forEach(([le,V])=>{O[le]=V,O[V]=le});let H=le=>{for(;;){let V=e(P,t);if(P.every((re,oe)=>V[oe]!==re&&V[oe]!==O[re]&&(!le||V[oe]!==le[oe])))return V}},Y=H(null),z=H(Y),ee={woerter:P,zwilling:O,tabelle:Object.fromEntries(P.map((le,V)=>[le,{an:Y[V],aus:z[V]}])),runden:3},$=["PALME","KOMET","HEULER","VULKAN","KREISEL","FONT\xC4NE","PFAU","KUGEL","REGEN"],ae=(()=>{for(;;){let le=e([...$,...$,...$,...$],t),V=Array.from({length:6},(re,oe)=>le.slice(oe*6,oe*6+6));if(V.every((re,oe)=>re.every((ye,pe)=>ye!==re[pe+1]&&(oe===5||ye!==V[oe+1][pe]))))return V}})(),fe={effekte:$,karte:ae,spalten:["A","B","C","D","E","F"],farben:["rot","gelb","blau","gr\xFCn"],formen:{rot:"Dreieck",gelb:"Kreis",blau:"Quadrat",gr\u00FCn:"Raute"},richtung:{gerade:{rot:"hoch",gelb:"links",blau:"runter",gr\u00FCn:"rechts"},ungerade:{rot:"rechts",gelb:"runter",blau:"hoch",gr\u00FCn:"links"}},schritt:{hoch:[0,-1],runter:[0,1],links:[-1,0],rechts:[1,0]}},Ee={kompass:["N","NO","O","SO","S","SW","W","NW"],stufen:["A","B","C","D","E","F"],windzeilen:[{von:1,bis:3,name:"schwach (1 bis 3)"},{von:4,bis:6,name:"kr\xE4ftig (4 bis 6)"},{von:7,bis:9,name:"st\xFCrmisch (7 bis 9)"}],tempspalten:[{von:-9,bis:-1,name:"unter 0 Grad"},{von:0,bis:4,name:"0 bis 4 Grad"},{von:5,bis:12,name:"5 Grad und mehr"}],tabelle:[["D","A","F"],["B","E","C"],["F","C","A"]],drehungFrost:4,drehungSonst:2},ke=[{text:"Die letzte Ziffer ist eine 3.",gilt:le=>le%10===3},{text:"Beide Ziffern sind gleich, also 00, 11, 22, 33, 44 oder 55.",gilt:le=>le%11===0},{text:"Die letzte Ziffer ist eine 8.",gilt:le=>le%10===8},{text:"Beide Ziffern ergeben zusammen 7, zum Beispiel 25.",gilt:le=>Math.floor(le/10)+le%10===7},{text:"Die letzte Ziffer ist eine 0.",gilt:le=>le%10===0},{text:"Beide Ziffern ergeben zusammen 10, zum Beispiel 46.",gilt:le=>Math.floor(le/10)+le%10===10},{text:"Die letzte Ziffer ist eine 5.",gilt:le=>le%10===5},{text:"Die letzte Ziffer ist um genau eins gr\xF6\xDFer als die erste, zum Beispiel 34.",gilt:le=>le%10===Math.floor(le/10)+1}],te=["BLOSS NICHT","NA GUT","SP\xC4TER","JETZT ABER","WER, ICH?","KEKS"],be=["rot","gelb","blau","wei\xDF"],Re=(()=>{for(;;){let le=e([1,2,3,4,5,6,7,8,1,2,3,4,5,6,7,8,1,2,3,4,5,6,7,8],t),V=te.map((re,oe)=>le.slice(oe*4,oe*4+4));if(V.every(re=>new Set(re).size===4))return V}})(),Ue={aufschriften:te,farben:be,tabelle:Re,zeitpunkte:ke,schild:"HUI"},W=e([[1,2,3,4,5],[5,4,3,2,1],[1,5,1,5,1],[5,1,5,1,5],[2,2,2,2,5],[4,4,4,4,1],[1,3,5,3,1],[5,3,1,3,5],[1,3,3,5,5],[5,3,3,1,1],[2,5,3,1,4],[4,1,3,5,2]],t),ne=["PIUUU","WIIIH","FUMP","KRSCH","D\xD6NG","HUIII"],Se=(()=>{for(;;){let le=o.map(()=>e([...ne,...ne],t)),V=W.map((re,oe)=>le.map(ye=>ye[oe]));if(V.every(re=>new Set(re).size===3))return{melodien:W,laute:ne,tabelle:V}}})(),ge={module:n,stufen:s,schilder:r,aufkleber:o,lunten:a,krakel:E,hoer:ee,flug:fe,frosch:Ee,knopf:Ue,heuler:Se},Te=7;for(let le of JSON.stringify(ge))Te=Math.imul(Te,31)+le.charCodeAt(0)>>>0;return ge.ausgabe=Te.toString(36).toUpperCase().slice(-4),ge.zufall=i,ge.mische=e,ge})();var ou=(i=>{let e=(l,c,h)=>c+Math.floor(l()*(h-c+1)),t=(l,c)=>c[Math.floor(l()*c.length)];function n(l){let c="BCDFGHKLMPRSTVWXZ".split(""),h=i.krakel.vokale,u=[t(l,c),t(l,c),t(l,c),t(l,c)];return l()<.5&&(u[e(l,0,3)]=t(l,h)),{serie:`${u[0]}${u[1]}${e(l,1,9)}-${u[2]}${u[3]}${e(l,0,9)}`,batterien:e(l,1,4),schilder:Object.fromEntries(i.schilder.map(d=>[d,l()<.5])),aufkleber:t(l,i.aufkleber)}}let r={gerade:l=>Number(l.serie.slice(-1))%2===0,batterien3:l=>l.batterien>=3,OHA:l=>l.schilder.OHA},o={lunten:{neu(l,c,h){let u=i.lunten,d=h?4:e(l,5,6),f=[];for(;f.length<d;){let x={farbe:t(l,u.farben),muster:t(l,u.muster),ende:t(l,u.enden)};f.some(b=>b.farbe===x.farbe&&b.muster===x.muster&&b.ende===x.ende)||f.push(x)}return{kabel:f}},loese(l,c){let h=l.kabel.map((u,d)=>({...u,i:d}));for(let u of i.lunten.regeln){let d=!u.merkmal||r[u.merkmal](c)?u.ja:u.nein,f=h.filter(x=>!d.werte.includes(x[d.attr]));if(f.length&&(h=f),h.length===1)break}return h[h.length-1].i}},krakel:{neu(l){let c=i.krakel.zeichen,h=[];if(l()<.6){let u=e(l,0,11);h.push(...c.filter(d=>d.paar===u))}for(;h.length<4;){let u=t(l,c);h.includes(u)||h.push(u)}return{tasten:i.mische(h,l).map(u=>u.id)}},loese(l,c){let h=d=>i.krakel.zeichen.find(f=>f.id===d).wumms,u=l.tasten.slice().sort((d,f)=>h(d)-h(f));return i.krakel.vokale.some(d=>c.serie.includes(d))?u.reverse():u}},hoer:{neu(l){let c=i.hoer;return{runden:i.mische(c.woerter,l).slice(0,c.runden).map(u=>{let d=l()<.5?"an":"aus",f=c.tabelle[u][d],x=new Set([f,c.tabelle[u][d==="an"?"aus":"an"]]);for(c.zwilling[f]&&x.add(c.zwilling[f]),c.zwilling[u]&&l()<.6&&x.add(c.zwilling[u]);x.size<6;)x.add(t(l,c.woerter));return{wort:u,lampe:d,tasten:i.mische([...x],l)}})}},loese:l=>l.runden.map(c=>i.hoer.tabelle[c.wort][c.lampe])},flug:{fliege(l,c,h){let[u,d]=l;for(let f of c){let[x,b]=i.flug.schritt[i.flug.richtung[h][f]];if(u+=x,d+=b,u<0||d<0||u>5||d>5)return null}return i.flug.karte[d][u]},neu(l,c){let h=c.batterien%2?"ungerade":"gerade",u=c.batterien%2?"gerade":"ungerade";for(;;){let d=[e(l,0,5),e(l,0,5)],f=Array.from({length:5},()=>t(l,i.flug.farben)),x=this.fliege(d,f,h);if(!(!x||new Set(f).size<3||this.fliege(d,f,u)===x||i.flug.karte[d[1]][d[0]]===x))return{start:i.flug.spalten[d[0]]+(d[1]+1),folge:f,tasten:i.mische(i.flug.effekte,l)}}},loese(l,c){return this.fliege([i.flug.spalten.indexOf(l.start[0]),Number(l.start[1])-1],l.folge,c.batterien%2?"ungerade":"gerade")}},frosch:{neu:l=>({pfeil:t(l,i.frosch.kompass),wind:e(l,1,9),grad:e(l,-9,12)}),loese(l,c){let h=i.frosch,u=(f,x)=>x>=f.von&&x<=f.bis,d=l.grad<0?h.drehungFrost:h.drehungSonst;return{neigung:(l.wind+c.batterien)%10,richtung:h.kompass[(h.kompass.indexOf(l.pfeil)+d)%8],wumms:h.tabelle[h.windzeilen.findIndex(f=>u(f,l.wind))][h.tempspalten.findIndex(f=>u(f,l.grad))]}}},knopf:{neu:l=>({farbe:t(l,i.knopf.farben),text:t(l,i.knopf.aufschriften)}),loese(l,c){let h=i.knopf,u=h.tabelle[h.aufschriften.indexOf(l.text)][h.farben.indexOf(l.farbe)];return c.schilder[h.schild]&&(u=u%8+1),Array.from({length:60},(d,f)=>f).filter(h.zeitpunkte[u-1].gilt)}},heuler:{neu:l=>({melodie:t(l,i.heuler.melodien),tasten:i.mische(i.heuler.laute,l)}),loese:(l,c)=>i.heuler.tabelle[i.heuler.melodien.indexOf(l.melodie)][i.aufkleber.indexOf(c.aufkleber)]}};function a(l,c){let h=i.stufen.find(f=>f.id===c),u=n(l),d=i.mische(h.pool||i.module.map(f=>f.id),l).slice(0,h.module);return{stufe:h,M:u,module:d.map(f=>{let x=o[f].neu(l,u,c==="einstieg");return{typ:f,a:x,loesung:o[f].loese(x,u)}})}}return{merkmale:n,spiele:o,runde:a}})(Dt);var $u=0,vc=1,Xu=2;var Vi=1,Yu=2,Ls=3,Si=0,kt=1,fn=2,Wi=0,Ds=1,Ns=2,yc=3,Mc=4,Zu=5;var qi=100,Ju=101,Ku=102,ju=103,Qu=104,ed=200,td=201,nd=202,id=203,wc=204,Sc=205,sd=206,rd=207,ad=208,od=209,ld=210,cd=211,hd=212,ud=213,dd=214,Oa=0,Ba=1,Ha=2,xs=3,Ga=4,Va=5,Wa=6,qa=7,_o=0,fd=1,pd=2,Gn=0,Ec=1,Tc=2,Ac=3,Ur=4,Rc=5,Cc=6,Ic=7;var Pc=300,ri=301,Ei=302,Fr=303,Or=304,Ui=1e3,Nn=1001,$a=1002,yt=1003,vo=1004;var Lc=1005;var Xt=1006,md=1007;var $i=1008;var Qt=1009,Dc=1010,Nc=1011,zs=1012,yo=1013,En=1014,cn=1015,Tn=1016,Mo=1017,wo=1018,Xi=1020,zc=35902,kc=35899,Uc=1021,Fc=1022,An=1023,zn=1026,Vn=1027,So=1028,Eo=1029,Ti=1030,To=1031;var Ao=1033,Br=33776,Hr=33777,Gr=33778,Vr=33779,Ro=35840,Co=35841,Io=35842,Po=35843,Lo=36196,Do=37492,No=37496,zo=37488,ko=37489,Wr=37490,Uo=37491,Fo=37808,Oo=37809,Bo=37810,Ho=37811,Go=37812,Vo=37813,Wo=37814,qo=37815,$o=37816,Xo=37817,Yo=37818,Zo=37819,Jo=37820,Ko=37821,jo=36492,Qo=36494,el=36495,tl=36283,nl=36284,qr=36285,il=36286;var sr=2300,Xa=2301,Ua=2302,oc=2303,lc=2400,cc=2401,hc=2402;var gd=3200;var $r=0,xd=1,Rn="",Nt="srgb",rr="srgb-linear",ar="linear",ct="srgb";var Fa=7680;var bd=519,_d=512,vd=513,yd=514,Oc=515,Md=516,wd=517,Bc=518,Hc=519,Sd=35044;var Gc="300 es",un=2e3,bs=2001;function gp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var xp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(xp.Float16Array=Float16Array);function bp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ed(){let i=or("canvas");return i.style.display="block",i}var lu={},_s=null;function Vc(...i){let e="THREE."+i.shift();_s?_s("log",e,...i):console.log(e,...i)}function Td(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qe(...i){i=Td(i);let e="THREE."+i.shift();if(_s)_s("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){i=Td(i);let e="THREE."+i.shift();if(_s)_s("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function dn(...i){let e=i.join(" ");e in lu||(lu[e]=!0,qe(...i))}function Ad(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Rd={[Oa]:Oa,[Ha]:Wa,[Ga]:Ga,[xs]:Va,[Ba]:Ba,[Wa]:Ha,[qa]:qa,[Va]:xs},kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nl=Math.PI/180,Ya=180/Math.PI;function ks(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function _p(i,e){return(i%e+e)%e}function zl(i,e,t){return(1-t)*i+t*e}function sl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Wc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Wc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function yp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Wc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],x=r[o+2],b=r[o+3];if(u!==b||l!==d||c!==f||h!==x){let m=l*d+c*f+h*x+u*b;m<0&&(d=-d,f=-f,x=-x,b=-b,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),R=Math.sin(y);g=Math.sin(g*y)/R,a=Math.sin(a*y)/R,l=l*g+d*a,c=c*g+f*a,h=h*g+x*a,u=u*g+b*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+x*a,u=u*g+b*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return e[t]=a*x+h*u+l*f-c*d,e[t+1]=l*x+h*d+c*u-a*f,e[t+2]=c*x+h*f+a*d-l*u,e[t+3]=h*x-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kl.copy(this).projectOnVector(e),this.sub(kl)}reflect(e){return this.sub(kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kl=new F,cu=new Un,Ye=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],b=s[0],m=s[3],g=s[6],y=s[1],R=s[4],S=s[7],I=s[2],T=s[5],p=s[8];return r[0]=o*b+a*y+l*I,r[3]=o*m+a*R+l*T,r[6]=o*g+a*S+l*p,r[1]=c*b+h*y+u*I,r[4]=c*m+h*R+u*T,r[7]=c*g+h*S+u*p,r[2]=d*b+f*y+x*I,r[5]=d*m+f*R+x*T,r[8]=d*g+f*S+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,x=t*u+n*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return e[0]=u*b,e[1]=(s*c-h*n)*b,e[2]=(a*n-s*o)*b,e[3]=d*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-a*t)*b,e[6]=f*b,e[7]=(n*l-c*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ul.makeScale(e,t)),this}rotate(e){return dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ul.makeRotation(-e)),this}translate(e,t){return dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ul=new Ye,hu=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uu=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mp(){let i={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ct&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ct&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rn?ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rr]:{primaries:e,whitePoint:n,transfer:ar,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),i}var rt=Mp();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ns,Za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ns===void 0&&(ns=or("canvas")),ns.width=e.width,ns.height=e.height;let s=ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=or("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ni(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ni(t[n]/255)*255):t[n]=ni(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wp=0,vs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=ks(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fl(s[o].image)):r.push(Fl(s[o]))}else r=Fl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Fl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var Sp=0,Ol=new F,Yt=class i extends kn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Nn,s=Nn,r=Xt,o=$i,a=An,l=Qt,c=i.DEFAULT_ANISOTROPY,h=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=ks(),this.name="",this.source=new vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ol).x}get height(){return this.source.getSize(Ol).y}get depth(){return this.source.getSize(Ol).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ui:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case $a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ui:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case $a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Pc;Yt.DEFAULT_ANISOTROPY=1;var mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=tt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],b=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,S=(f+1)/2,I=(g+1)/2,T=(h+d)/4,p=(u+b)/4,_=(x+m)/4;return R>S&&R>I?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=T/n,r=p/n):S>I?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=T/s,r=_/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=p/r,s=_/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-x)*(m-x)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(u-b)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Yt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new vs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends Ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lr=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ht=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,x,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,x,b,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,x,b,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=x,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/is.setFromMatrixColumn(e,0).length(),r=1/is.setFromMatrixColumn(e,1).length(),o=1/is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,x=a*h,b=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+x*c,t[5]=d-b*c,t[9]=-a*l,t[2]=b-d*c,t[6]=x+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,x=c*h,b=c*u;t[0]=d+b*a,t[4]=x*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-x,t[6]=b+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,x=c*h,b=c*u;t[0]=d-b*a,t[4]=-o*u,t[8]=x+f*a,t[1]=f+x*a,t[5]=o*h,t[9]=b-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,x=a*h,b=a*u;t[0]=l*h,t[4]=x*c-f,t[8]=d*c+b,t[1]=l*u,t[5]=b*c+d,t[9]=f*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,x=a*l,b=a*c;t[0]=l*h,t[4]=b-d*u,t[8]=x*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+x,t[10]=d-b*u}else if(e.order==="XZY"){let d=o*l,f=o*c,x=a*l,b=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+b,t[5]=o*h,t[9]=f*u-x,t[2]=x*u-f,t[6]=a*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ep,e,Tp)}lookAt(e,t,n){let s=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),pi.crossVectors(n,sn),pi.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),pi.crossVectors(n,sn)),pi.normalize(),oa.crossVectors(sn,pi),s[0]=pi.x,s[4]=oa.x,s[8]=sn.x,s[1]=pi.y,s[5]=oa.y,s[9]=sn.y,s[2]=pi.z,s[6]=oa.z,s[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],b=n[6],m=n[10],g=n[14],y=n[3],R=n[7],S=n[11],I=n[15],T=s[0],p=s[4],_=s[8],A=s[12],E=s[1],C=s[5],D=s[9],P=s[13],O=s[2],H=s[6],Y=s[10],z=s[14],ee=s[3],$=s[7],ae=s[11],fe=s[15];return r[0]=o*T+a*E+l*O+c*ee,r[4]=o*p+a*C+l*H+c*$,r[8]=o*_+a*D+l*Y+c*ae,r[12]=o*A+a*P+l*z+c*fe,r[1]=h*T+u*E+d*O+f*ee,r[5]=h*p+u*C+d*H+f*$,r[9]=h*_+u*D+d*Y+f*ae,r[13]=h*A+u*P+d*z+f*fe,r[2]=x*T+b*E+m*O+g*ee,r[6]=x*p+b*C+m*H+g*$,r[10]=x*_+b*D+m*Y+g*ae,r[14]=x*A+b*P+m*z+g*fe,r[3]=y*T+R*E+S*O+I*ee,r[7]=y*p+R*C+S*H+I*$,r[11]=y*_+R*D+S*Y+I*ae,r[15]=y*A+R*P+S*z+I*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],x=e[3],b=e[7],m=e[11],g=e[15],y=l*f-c*d,R=a*f-c*u,S=a*d-l*u,I=o*f-c*h,T=o*d-l*h,p=o*u-a*h;return t*(b*y-m*R+g*S)-n*(x*y-m*I+g*T)+s*(x*R-b*I+g*p)-r*(x*S-b*T+m*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],x=e[12],b=e[13],m=e[14],g=e[15],y=t*a-n*o,R=t*l-s*o,S=t*c-r*o,I=n*l-s*a,T=n*c-r*a,p=s*c-r*l,_=h*b-u*x,A=h*m-d*x,E=h*g-f*x,C=u*m-d*b,D=u*g-f*b,P=d*g-f*m,O=y*P-R*D+S*C+I*E-T*A+p*_;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/O;return e[0]=(a*P-l*D+c*C)*H,e[1]=(s*D-n*P-r*C)*H,e[2]=(b*p-m*T+g*I)*H,e[3]=(d*T-u*p-f*I)*H,e[4]=(l*E-o*P-c*A)*H,e[5]=(t*P-s*E+r*A)*H,e[6]=(m*S-x*p-g*R)*H,e[7]=(h*p-d*S+f*R)*H,e[8]=(o*D-a*E+c*_)*H,e[9]=(n*E-t*D-r*_)*H,e[10]=(x*T-b*S+g*y)*H,e[11]=(u*S-h*T-f*y)*H,e[12]=(a*A-o*C-l*_)*H,e[13]=(t*C-n*A+s*_)*H,e[14]=(b*R-x*I-m*y)*H,e[15]=(h*I-u*R+d*y)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,x=r*u,b=o*h,m=o*u,g=a*u,y=l*c,R=l*h,S=l*u,I=n.x,T=n.y,p=n.z;return s[0]=(1-(b+g))*I,s[1]=(f+S)*I,s[2]=(x-R)*I,s[3]=0,s[4]=(f-S)*T,s[5]=(1-(d+g))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(x+R)*p,s[9]=(m-y)*p,s[10]=(1-(d+b))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=is.set(s[0],s[1],s[2]).length(),a=is.set(s[4],s[5],s[6]).length(),l=is.set(s[8],s[9],s[10]).length();r<0&&(o=-o),bn.copy(this);let c=1/o,h=1/a,u=1/l;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,t.setFromRotationMatrix(bn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=un,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),x,b;if(l)x=r/(o-r),b=o*r/(o-r);else if(a===un)x=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===bs)x=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=un,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),x,b;if(l)x=1/(o-r),b=o/(o-r);else if(a===un)x=-2/(o-r),b=-(o+r)/(o-r);else if(a===bs)x=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},is=new F,bn=new ht,Ep=new F(0,0,0),Tp=new F(1,1,1),pi=new F,oa=new F,sn=new F,du=new ht,fu=new Un,Fn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return du.makeRotationFromQuaternion(e),this.setFromRotationMatrix(du,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fu.setFromEuler(this),this.setFromQuaternion(fu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ap=0,pu=new F,ss=new Un,Kn=new ht,la=new F,Zs=new F,Rp=new F,Cp=new Un,mu=new F(1,0,0),gu=new F(0,1,0),xu=new F(0,0,1),bu={type:"added"},Ip={type:"removed"},rs={type:"childadded",child:null},Bl={type:"childremoved",child:null},Hl=!0,Gl=!0,Tt=class i extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Fn,n=new Un,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new Ye}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=Hl,this.matrixWorldAutoUpdate=Gl,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(mu,e)}rotateY(e){return this.rotateOnAxis(gu,e)}rotateZ(e){return this.rotateOnAxis(xu,e)}translateOnAxis(e,t){return pu.copy(e).applyQuaternion(this.quaternion),this.position.add(pu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mu,e)}translateY(e){return this.translateOnAxis(gu,e)}translateZ(e){return this.translateOnAxis(xu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?la.copy(e):la.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(Zs,la,this.up):Kn.lookAt(la,Zs,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(Kn),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bu),rs.child=e,this.dispatchEvent(rs),rs.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ip),Bl.child=e,this.dispatchEvent(Bl),Bl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bu),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,e,Rp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,Cp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gl=e}};Tt.DEFAULT_UP=new F(0,1,0);var Ct=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pp={type:"move"},Ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),g=this._getHandJoint(c,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Pp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},Pi={h:0,s:0,l:0};function Vl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=_p(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Vl(o,r,e+1/3),this.g=Vl(o,r,e),this.b=Vl(o,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Nt){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let n=Cd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return rt.workingToColorSpace(Ht.copy(this),e),Math.round(tt(Ht.r*255,0,255))*65536+Math.round(tt(Ht.g*255,0,255))*256+Math.round(tt(Ht.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(Ht.copy(this),t);let n=Ht.r,s=Ht.g,r=Ht.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=Nt){rt.workingToColorSpace(Ht.copy(this),e);let t=Ht.r,n=Ht.g,s=Ht.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(_n),this.setHSL(_n.h+e,_n.s+t,_n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_n),e.getHSL(Pi),_n.s===0&&(_n.h=Pi.h),Pi.s===0&&(Pi.h=_n.h);let n=zl(_n.h,Pi.h,t),s=zl(_n.s,Pi.s,t),r=zl(_n.l,Pi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new Xe;Xe.NAMES=Cd;var Fi=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vn=new F,jn=new F,Wl=new F,Qn=new F,as=new F,os=new F,_u=new F,ql=new F,$l=new F,Xl=new F,Yl=new mt,Zl=new mt,Jl=new mt,cr=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),vn.subVectors(e,t),s.cross(vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){vn.subVectors(s,t),jn.subVectors(n,t),Wl.subVectors(e,t);let o=vn.dot(vn),a=vn.dot(jn),l=vn.dot(Wl),c=jn.dot(jn),h=jn.dot(Wl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,x=(o*h-a*l)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qn.x),l.addScaledVector(o,Qn.y),l.addScaledVector(a,Qn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Yl.setScalar(0),Zl.setScalar(0),Jl.setScalar(0),Yl.fromBufferAttribute(e,t),Zl.fromBufferAttribute(e,n),Jl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Yl,r.x),o.addScaledVector(Zl,r.y),o.addScaledVector(Jl,r.z),o}static isFrontFacing(e,t,n,s){return vn.subVectors(n,t),jn.subVectors(e,t),vn.cross(jn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),vn.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;as.subVectors(s,n),os.subVectors(r,n),ql.subVectors(e,n);let l=as.dot(ql),c=os.dot(ql);if(l<=0&&c<=0)return t.copy(n);$l.subVectors(e,s);let h=as.dot($l),u=os.dot($l);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(as,o);Xl.subVectors(e,r);let f=as.dot(Xl),x=os.dot(Xl);if(x>=0&&f<=x)return t.copy(r);let b=f*c-l*x;if(b<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(os,a);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return _u.subVectors(r,s),a=(u-h)/(u-h+(f-x)),t.copy(s).addScaledVector(_u,a);let g=1/(m+b+d);return o=b*g,a=d*g,t.copy(n).addScaledVector(as,o).addScaledVector(os,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},On=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,yn):yn.fromBufferAttribute(r,o),yn.applyMatrix4(e.matrixWorld),this.expandByPoint(yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,yn),yn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Js),ha.subVectors(this.max,Js),ls.subVectors(e.a,Js),cs.subVectors(e.b,Js),hs.subVectors(e.c,Js),!Kl(Lp,ls,cs,hs,ha)))return!1;mi.subVectors(cs,ls),gi.subVectors(hs,cs),Li.subVectors(ls,hs);let t=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Li.z,Li.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Li.z,0,-Li.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Li.y,Li.x,0];return Kl(t,ls,cs,hs,ha)?(ua.crossVectors(mi,gi),t=[ua.x,ua.y,ua.z],Kl(t,ls,cs,hs,ha)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ei=[new F,new F,new F,new F,new F,new F,new F,new F],yn=new F,ca=new On,ls=new F,cs=new F,hs=new F,mi=new F,gi=new F,Li=new F,Js=new F,ha=new F,ua=new F,Di=new F,Lp=[1,0,0,0,1,0,0,0,1];function Kl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Di.fromArray(i,r);let a=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),l=e.dot(Di),c=t.dot(Di),h=n.dot(Di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Et=new F,da=new ve,Dp=0,Kt=class extends kn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sd,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=e!==void 0?Wc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)da.fromBufferAttribute(this,t),da.applyMatrix3(e),this.setXY(t,da.x,da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):vp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yp(e,this.array)}};var hr=class extends Kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ur=class extends Kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends Kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Np=new On,Ks=new F,jl=new F,ii=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Np.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ks.subVectors(e,this.center);let t=Ks.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ks,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ks.copy(e.center).add(jl)),this.expandByPoint(Ks.copy(e.center).sub(jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zp=0,hn=new ht,Ql=new Tt,us=new F,rn=new On,js=new On,Ln=new F,fa=new F,pa=new F,Vt=class i extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gp(e)?ur:hr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,n){return hn.makeTranslation(e,t,n),this.applyMatrix4(hn),this}scale(e,t,n){return hn.makeScale(e,t,n),this.applyMatrix4(hn),this}lookAt(e){return Ql.lookAt(e),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(fa.addVectors(this.boundingBox.min,rn.min),pa.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(fa),this.boundingBox.expandByPoint(pa)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];js.setFromBufferAttribute(a),this.morphTargetsRelative?(fa.addVectors(rn.min,js.min),pa.addVectors(rn.max,js.max),rn.expandByPoint(fa),rn.expandByPoint(pa)):(rn.expandByPoint(js.min),rn.expandByPoint(js.max))}rn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ln.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ln));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ln.fromBufferAttribute(a,c),l&&(us.fromBufferAttribute(e,c),Ln.add(us)),s=Math.max(s,n.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Kt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new F,l[A]=new F;let h=new F,u=new F,d=new F,f=new ve,x=new ve,b=new ve,m=new F,g=new F;function y(A,E,C){c[A]=c[E]=c[C]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,C),f.fromBufferAttribute(r,A),x.fromBufferAttribute(r,E),b.fromBufferAttribute(r,C),u.sub(h),d.sub(h),x.sub(f),b.sub(f);let D=1/(x.x*b.y-b.x*x.y);isFinite(D)&&(m.copy(u).multiplyScalar(b.y).addScaledVector(d,-x.y).multiplyScalar(D),g.copy(d).multiplyScalar(x.x).addScaledVector(u,-b.x).multiplyScalar(D),a[A].add(m),a[E].add(m),a[C].add(m),l[A].add(g),l[E].add(g),l[C].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let A=0,E=R.length;A<E;++A){let C=R[A],D=C.start,P=C.count;for(let O=D,H=Math.min(e.count,D+P);O<H;O+=3)y(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let S=new F,I=new F,T=new F,p=new F;function _(A){T.fromBufferAttribute(s,A),p.copy(T);let E=a[A];S.copy(E),S.sub(T.multiplyScalar(T.dot(E))).normalize(),S.lengthSq()===0&&(Math.abs(p.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(p,S).normalize()),I.crossVectors(p,E);let D=I.dot(l[A])<0?-1:1;o.setXYZW(A,S.x,S.y,S.z,D)}for(let A=0,E=n.count;A<E;++A)c[A]&&_(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ln.fromBufferAttribute(e,t),Ln.normalize(),e.setXYZ(t,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let b=0,m=l.length;b<m;b++){a.isInterleavedBufferAttribute?f=l[b]*a.data.stride+a.offset:f=l[b]*h;for(let g=0;g<h;g++)d[x++]=c[f++]}return new Kt(d,h,u)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ec=new F,kp=new F,Up=new Ye,Mn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ec.subVectors(n,t).cross(kp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ec),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Up.getNormalMatrix(e),s=this.coplanarPoint(ec).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Fp=0,Bn=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=Ds,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wc,this.blendDst=Sc,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fa,this.stencilZFail=Fa,this.stencilZPass=Fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Mn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ti=new F,tc=new F,ma=new F,ga=new F,ws=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){tc.copy(e).add(t).multiplyScalar(.5),ma.copy(t).sub(e).normalize(),ga.copy(this.origin).sub(tc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ma),a=ga.dot(this.direction),l=-ga.dot(ma),c=ga.lengthSq(),h=Math.abs(1-o*o),u,d,f,x;if(h>0)if(u=o*l-a,d=o*a-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let b=1/h;u*=b,d*=b,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(tc).addScaledVector(ma,d),f}intersectSphere(e,t){if(e.radius<0)return null;ti.subVectors(e.center,this.origin);let n=ti.dot(this.direction),s=ti.dot(ti)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,x=t.x-o.x,b=t.y-o.y,m=t.z-o.z,g=n.x-o.x,y=n.y-o.y,R=n.z-o.z,S=Math.abs(l),I=Math.abs(c),T=Math.abs(h),p,_,A,E,C,D,P,O,H,Y,z,ee;if(S>=I&&S>=T?(A=l,D=u,H=x,ee=g,l>=0?(p=c,_=h,E=d,C=f,P=b,O=m,Y=y,z=R):(p=h,_=c,E=f,C=d,P=m,O=b,Y=R,z=y)):I>=T?(A=c,D=d,H=b,ee=y,c>=0?(p=h,_=l,E=f,C=u,P=m,O=x,Y=R,z=g):(p=l,_=h,E=u,C=f,P=x,O=m,Y=g,z=R)):(A=h,D=f,H=m,ee=R,h>=0?(p=l,_=c,E=u,C=d,P=x,O=b,Y=g,z=y):(p=c,_=l,E=d,C=u,P=b,O=x,Y=y,z=g)),A===0)return null;let $=p/A,ae=_/A,fe=1/A,Ee=E-$*D,ke=C-ae*D,te=P-$*H,be=O-ae*H,Re=Y-$*ee,Ue=z-ae*ee,W=Re*be-Ue*te,ne=Ee*Ue-ke*Re,Se=te*ke-be*Ee;if(s){if(W<0||ne<0||Se<0)return null}else if((W<0||ne<0||Se<0)&&(W>0||ne>0||Se>0))return null;let ge=W+ne+Se;if(ge===0)return null;let Te=fe*(W*D+ne*H+Se*ee);return(ge>0?Te<0:Te>0)?null:this.at(Te/ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wn=class extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=_o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vu=new ht,Ni=new ws,xa=new ii,yu=new F,ba=new F,_a=new F,va=new F,Mu=new F,wu=new F,Su=new F,ya=new ve,Ma=new ve,wa=new ve,nc=new mt,Sa=new mt,Eu=new F,Ea=new F,wt=class extends Tt{constructor(e=new Vt,t=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Sa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(nc.fromBufferAttribute(o[c],t),a?Sa.addScaledVector(nc,u):Sa.addScaledVector(nc.sub(n),u))}n.add(Sa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),Ni.copy(e.ray).recast(e.near),!(xa.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(xa,yu)===null||Ni.origin.distanceToSquared(yu)>(e.far-e.near)**2))&&(vu.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(vu),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,b=d.length;x<b;x++){let m=d[x],g=o[m.materialIndex],y=Math.max(m.start,f.start),R=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=y,I=R;S<I;S+=3){let T=a.getX(S),p=a.getX(S+1),_=a.getX(S+2);s=Ta(this,g,e,n,c,h,u,T,p,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),b=Math.min(a.count,f.start+f.count);for(let m=x,g=b;m<g;m+=3){let y=a.getX(m),R=a.getX(m+1),S=a.getX(m+2);s=Ta(this,o,e,n,c,h,u,y,R,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,b=d.length;x<b;x++){let m=d[x],g=o[m.materialIndex],y=Math.max(m.start,f.start),R=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=y,I=R;S<I;S+=3){let T=S,p=S+1,_=S+2;s=Ta(this,g,e,n,c,h,u,T,p,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let m=x,g=b;m<g;m+=3){let y=m,R=m+1,S=m+2;s=Ta(this,o,e,n,c,h,u,y,R,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Op(i,e,t,n,s,r,o,a){let l;if(e.side===kt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Si,a),l===null)return null;Ea.copy(a),Ea.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ea);return c<t.near||c>t.far?null:{distance:c,point:Ea.clone(),object:i}}function Ta(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ba),i.getVertexAttribute("position",l,_a),i.getVertexAttribute("position",c,va);let h=Op(i,e,t,n,ba,_a,va,Eu);if(h){let u=new F;cr.getBarycoord(Eu,ba,_a,va,u),s&&(i.getVertexAttribute("uv",a,ya),i.getVertexAttribute("uv",l,Ma),i.getVertexAttribute("uv",c,wa),h.uv=new ve().addScaledVector(ya,u.x).addScaledVector(Ma,u.y).addScaledVector(wa,u.z)),r&&(i.getVertexAttribute("uv1",a,ya),i.getVertexAttribute("uv1",l,Ma),i.getVertexAttribute("uv1",c,wa),h.uv1=new ve().addScaledVector(ya,u.x).addScaledVector(Ma,u.y).addScaledVector(wa,u.z)),o&&(i.getVertexAttribute("normal",a,Mu),i.getVertexAttribute("normal",l,wu),i.getVertexAttribute("normal",c,Su),h.normal=new F().addScaledVector(Mu,u.x).addScaledVector(wu,u.y).addScaledVector(Su,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new F,materialIndex:0};cr.getNormal(ba,_a,va,d.normal),h.face=d,h.barycoord=u}return h}var dr=class extends Yt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=yt,h=yt,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fr=class extends Kt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ds=new ht,Tu=new ht,Aa=[],Au=new On,Bp=new ht,Qs=new wt,er=new ii,bi=class extends wt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new On),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),Au.copy(e.boundingBox).applyMatrix4(ds),this.boundingBox.union(Au)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),er.copy(e.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(er)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(n),e.ray.intersectsSphere(er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ds),Tu.multiplyMatrices(n,ds),Qs.matrixWorld=Tu,Qs.raycast(e,Aa);for(let o=0,a=Aa.length;o<a;o++){let l=Aa[o];l.instanceId=r,l.object=this,t.push(l)}Aa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new dr(new Float32Array(s*this.count),s,this.count,So,cn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},zi=new ii,Hp=new ve(.5,.5),Ra=new F,_i=class{constructor(e=new Mn,t=new Mn,n=new Mn,s=new Mn,r=new Mn,o=new Mn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=un,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],b=r[9],m=r[10],g=r[11],y=r[12],R=r[13],S=r[14],I=r[15];if(s[0].setComponents(c-o,f-h,g-x,I-y).normalize(),s[1].setComponents(c+o,f+h,g+x,I+y).normalize(),s[2].setComponents(c+a,f+u,g+b,I+R).normalize(),s[3].setComponents(c-a,f-u,g-b,I-R).normalize(),n)s[4].setComponents(l,d,m,S).normalize(),s[5].setComponents(c-l,f-d,g-m,I-S).normalize();else if(s[4].setComponents(c-l,f-d,g-m,I-S).normalize(),t===un)s[5].setComponents(c+l,f+d,g+m,I+S).normalize();else if(t===bs)s[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){zi.center.set(0,0,0);let t=Hp.distanceTo(e.center);return zi.radius=.7071067811865476+t,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ra.x=s.normal.x>0?e.max.x:e.min.x,Ra.y=s.normal.y>0?e.max.y:e.min.y,Ra.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ru=new ht,ja=class i{constructor(){this.coordinateSystem=un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ru.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _i),n[s].setFromProjectionMatrix(Ru,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new _i),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ss=class extends Bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cu=new ht,uc=new ws,Ca=new ii,Ia=new F,pr=class extends Tt{constructor(e=new Vt,t=new Ss){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,e.ray.intersectsSphere(Ca)===!1)return;Cu.copy(s).invert(),uc.copy(e.ray).applyMatrix4(Cu);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let x=d,b=f;x<b;x++){let m=c.getX(x);Ia.fromBufferAttribute(u,m),Iu(Ia,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let x=d,b=f;x<b;x++)Ia.fromBufferAttribute(u,x),Iu(Ia,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Iu(i,e,t,n,s,r,o){let a=uc.distanceSqToPoint(i);if(a<t){let l=new F;uc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var mr=class extends Yt{constructor(e=[],t=ri,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Oi=class extends Yt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var si=class extends Yt{constructor(e,t,n=En,s,r,o,a=yt,l=yt,c,h=zn,u=1){if(h!==zn&&h!==Vn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},gr=class extends si{constructor(e,t=En,n=ri,s,r,o=yt,a=yt,l,c=zn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xr=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},jt=class i extends Vt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(u,2));function x(b,m,g,y,R,S,I,T,p,_,A){let E=S/p,C=I/_,D=S/2,P=I/2,O=T/2,H=p+1,Y=_+1,z=0,ee=0,$=new F;for(let ae=0;ae<Y;ae++){let fe=ae*C-P;for(let Ee=0;Ee<H;Ee++){let ke=Ee*E-D;$[b]=ke*y,$[m]=fe*R,$[g]=O,c.push($.x,$.y,$.z),$[b]=0,$[m]=0,$[g]=T>0?1:-1,h.push($.x,$.y,$.z),u.push(Ee/p),u.push(1-ae/_),z+=1}}for(let ae=0;ae<_;ae++)for(let fe=0;fe<p;fe++){let Ee=d+fe+H*ae,ke=d+fe+H*(ae+1),te=d+(fe+1)+H*(ae+1),be=d+(fe+1)+H*ae;l.push(Ee,ke,be),l.push(ke,te,be),ee+=6}a.addGroup(f,ee,A),f+=ee,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var zt=class i extends Vt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,b=[],m=n/2,g=0;y(),o===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(f,2));function y(){let S=new F,I=new F,T=0,p=(t-e)/n;for(let _=0;_<=r;_++){let A=[],E=_/r,C=E*(t-e)+e;for(let D=0;D<=s;D++){let P=D/s,O=P*l+a,H=Math.sin(O),Y=Math.cos(O);I.x=C*H,I.y=-E*n+m,I.z=C*Y,u.push(I.x,I.y,I.z),S.set(H,p,Y).normalize(),d.push(S.x,S.y,S.z),f.push(P,1-E),A.push(x++)}b.push(A)}for(let _=0;_<s;_++)for(let A=0;A<r;A++){let E=b[A][_],C=b[A+1][_],D=b[A+1][_+1],P=b[A][_+1];(e>0||A!==0)&&(h.push(E,C,P),T+=3),(t>0||A!==r-1)&&(h.push(C,D,P),T+=3)}c.addGroup(g,T,0),g+=T}function R(S){let I=x,T=new ve,p=new F,_=0,A=S===!0?e:t,E=S===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),x++;let C=x;for(let D=0;D<=s;D++){let O=D/s*l+a,H=Math.cos(O),Y=Math.sin(O);p.x=A*Y,p.y=m*E,p.z=A*H,u.push(p.x,p.y,p.z),d.push(0,E,0),T.x=H*.5+.5,T.y=Y*.5*E+.5,f.push(T.x,T.y),x++}for(let D=0;D<s;D++){let P=I+D,O=C+D;S===!0?h.push(O,O+1,P):h.push(O+1,O,P),_+=3}c.addGroup(g,_,S===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},br=class i extends zt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var on=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ve:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],o=[],a=new F,l=new ht;for(let f=0;f<=e;f++){let x=f/e;s[f]=this.getTangentAt(x,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(tt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,x))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(tt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Es=class extends on{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ve){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qa=class extends Es{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Pu=new F,Lu=new F,ic=new qc,sc=new qc,rc=new qc,vi=class extends on{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Lu.subVectors(s[0],s[1]).add(s[0]),c=Lu);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Pu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Pu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),x<1e-4&&(x=b),m<1e-4&&(m=b),ic.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,b,m),sc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,b,m),rc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,b,m)}else this.curveType==="catmullrom"&&(ic.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),sc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),rc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ic.calc(l),sc.calc(l),rc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Du(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Gp(i,e){let t=1-i;return t*t*e}function Vp(i,e){return 2*(1-i)*i*e}function Wp(i,e){return i*i*e}function nr(i,e,t,n){return Gp(i,e)+Vp(i,t)+Wp(i,n)}function qp(i,e){let t=1-i;return t*t*t*e}function $p(i,e){let t=1-i;return 3*t*t*i*e}function Xp(i,e){return 3*(1-i)*i*i*e}function Yp(i,e){return i*i*i*e}function ir(i,e,t,n,s){return qp(i,e)+$p(i,t)+Xp(i,n)+Yp(i,s)}var _r=class extends on{constructor(e=new ve,t=new ve,n=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ir(e,s.x,r.x,o.x,a.x),ir(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eo=class extends on{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ir(e,s.x,r.x,o.x,a.x),ir(e,s.y,r.y,o.y,a.y),ir(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vr=class extends on{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends on{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yr=class extends on{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(nr(e,s.x,r.x,o.x),nr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mr=class extends on{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(nr(e,s.x,r.x,o.x),nr(e,s.y,r.y,o.y),nr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wr=class extends on{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Du(a,l.x,c.x,h.x,u.x),Du(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},no=Object.freeze({__proto__:null,ArcCurve:Qa,CatmullRomCurve3:vi,CubicBezierCurve:_r,CubicBezierCurve3:eo,EllipseCurve:Es,LineCurve:vr,LineCurve3:to,QuadraticBezierCurve:yr,QuadraticBezierCurve3:Mr,SplineCurve:wr}),io=class extends on{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new no[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new no[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Bi=class extends io{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new vr(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new yr(this.currentPoint.clone(),new ve(e,t),new ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new _r(this.currentPoint.clone(),new ve(e,t),new ve(n,s),new ve(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new wr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Es(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ts=class extends Bi{constructor(e){super(e),this.uuid=ks(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Bi().fromJSON(s))}return this}};function Zp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Id(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=em(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let d=t;d<s;d+=t){let f=i[d],x=i[d+1];f<a&&(a=f),x<l&&(l=x),f>h&&(h=f),x>u&&(u=x)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Sr(r,o,t,a,l,c,0),o}function Id(i,e,t,n,s){let r;if(s===um(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Nu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Nu(o/n|0,i[o],i[o+1],r);return r&&As(r,r.next)&&(Tr(r),r=r.next),r}function Hi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(As(t,t.next)||vt(t.prev,t,t.next)===0)){if(Tr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Sr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&rm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Kp(i,n,s,r):Jp(i)){e.push(l.i,i.i,c.i),Tr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=jp(Hi(i),e),Sr(i,e,t,n,s,r,2)):o===2&&Qp(i,e,t,n,s,r):Sr(Hi(i),e,t,n,s,r,1);break}}}function Jp(i){let e=i.prev,t=i,n=i.next;if(vt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),x=n.next;for(;x!==e;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=f&&tr(s,a,r,l,o,c,x.x,x.y)&&vt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Kp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(vt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),x=Math.min(h,u,d),b=Math.max(a,l,c),m=Math.max(h,u,d),g=dc(f,x,e,t,n),y=dc(b,m,e,t,n),R=i.prevZ,S=i.nextZ;for(;R&&R.z>=g&&S&&S.z<=y;){if(R.x>=f&&R.x<=b&&R.y>=x&&R.y<=m&&R!==s&&R!==o&&tr(a,h,l,u,c,d,R.x,R.y)&&vt(R.prev,R,R.next)>=0||(R=R.prevZ,S.x>=f&&S.x<=b&&S.y>=x&&S.y<=m&&S!==s&&S!==o&&tr(a,h,l,u,c,d,S.x,S.y)&&vt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;R&&R.z>=g;){if(R.x>=f&&R.x<=b&&R.y>=x&&R.y<=m&&R!==s&&R!==o&&tr(a,h,l,u,c,d,R.x,R.y)&&vt(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;S&&S.z<=y;){if(S.x>=f&&S.x<=b&&S.y>=x&&S.y<=m&&S!==s&&S!==o&&tr(a,h,l,u,c,d,S.x,S.y)&&vt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function jp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!As(n,s)&&Ld(n,t,t.next,s)&&Er(n,s)&&Er(s,n)&&(e.push(n.i,t.i,s.i),Tr(t),Tr(t.next),t=i=s),t=t.next}while(t!==i);return Hi(t)}function Qp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&lm(o,a)){let l=Dd(o,a);o=Hi(o,o.next),l=Hi(l,l.next),Sr(o,e,t,n,s,r,0),Sr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function em(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Id(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(om(c))}s.sort(tm);for(let r=0;r<s.length;r++)t=nm(s[r],t);return t}function tm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function nm(i,e){let t=im(i,e);if(!t)return e;let n=Dd(t,i);return Hi(n,n.next),Hi(t,t.next)}function im(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(As(i,t))return t;do{if(As(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Pd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Er(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&sm(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function sm(i,e){return vt(i.prev,i,e.prev)<0&&vt(e.next,i,i.next)<0}function rm(i,e,t,n){let s=i;do s.z===0&&(s.z=dc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,am(s)}function am(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function dc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function om(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Pd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function tr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Pd(i,e,t,n,s,r,o,a)}function lm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!cm(i,e)&&(Er(i,e)&&Er(e,i)&&hm(i,e)&&(vt(i.prev,i,e.prev)||vt(i,e.prev,e))||As(i,e)&&vt(i.prev,i,i.next)>0&&vt(e.prev,e,e.next)>0)}function vt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function As(i,e){return i.x===e.x&&i.y===e.y}function Ld(i,e,t,n){let s=La(vt(i,e,t)),r=La(vt(i,e,n)),o=La(vt(t,n,i)),a=La(vt(t,n,e));return!!(s!==r&&o!==a||s===0&&Pa(i,t,e)||r===0&&Pa(i,n,e)||o===0&&Pa(t,i,n)||a===0&&Pa(t,e,n))}function Pa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function La(i){return i>0?1:i<0?-1:0}function cm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ld(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Er(i,e){return vt(i.prev,i,i.next)<0?vt(i,e,i.next)>=0&&vt(i,i.prev,e)>=0:vt(i,e,i.prev)<0||vt(i,i.next,e)<0}function hm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Dd(i,e){let t=fc(i.i,i.x,i.y),n=fc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Nu(i,e,t,n){let s=fc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Tr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function um(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var pc=class{static triangulate(e,t,n=2){return Zp(e,t,n)}},ki=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];zu(e),ku(n,e);let o=e.length;t.forEach(zu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,ku(n,t[l]);let a=pc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function zu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ku(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ar=class i extends Vt{constructor(e=new Ts([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:dm,R,S=!1,I,T,p,_;if(g){R=g.getSpacedPoints(h),S=!0,d=!1;let V=g.isCatmullRomCurve3?g.closed:!1;I=g.computeFrenetFrames(h,V),T=new F,p=new F,_=new F}d||(m=0,f=0,x=0,b=0);let A=a.extractPoints(c),E=A.shape,C=A.holes;!ki.isClockWise(E)&&(E=E.reverse());for(let V=0,re=C.length;V<re;V++){let oe=C[V];ki.isClockWise(oe)&&(C[V]=oe.reverse())}function P(V){let oe=10000000000000001e-36,ye=V[0];for(let pe=1;pe<=V.length;pe++){let Ge=pe%V.length,Fe=V[Ge],Ze=Fe.x-ye.x,je=Fe.y-ye.y,it=Ze*Ze+je*je,k=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(ye.x),Math.abs(ye.y)),_t=oe*k*k;if(it<=_t){V.splice(Ge,1),pe--;continue}ye=Fe}}P(E),C.forEach(P);let O=C.length,H=E;for(let V=0;V<O;V++){let re=C[V];E=E.concat(re)}function Y(V,re,oe){return re||Ve("ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(re,oe)}let z=E.length;function ee(V,re,oe){let ye,pe,Ge,Fe=V.x-re.x,Ze=V.y-re.y,je=oe.x-V.x,it=oe.y-V.y,k=Fe*Fe+Ze*Ze,_t=Fe*it-Ze*je;if(Math.abs(_t)>Number.EPSILON){let Je=Math.sqrt(k),ut=Math.sqrt(je*je+it*it),_e=re.x-Ze/Je,N=re.y+Fe/Je,G=oe.x-it/ut,K=oe.y+je/ut,M=((G-_e)*it-(K-N)*je)/(Fe*it-Ze*je);ye=_e+Fe*M-V.x,pe=N+Ze*M-V.y;let v=ye*ye+pe*pe;if(v<=2)return new ve(ye,pe);Ge=Math.sqrt(v/2)}else{let Je=!1;Fe>Number.EPSILON?je>Number.EPSILON&&(Je=!0):Fe<-Number.EPSILON?je<-Number.EPSILON&&(Je=!0):Math.sign(Ze)===Math.sign(it)&&(Je=!0),Je?(ye=-Ze,pe=Fe,Ge=Math.sqrt(k)):(ye=Fe,pe=Ze,Ge=Math.sqrt(k/2))}return new ve(ye/Ge,pe/Ge)}let $=[];for(let V=0,re=H.length,oe=re-1,ye=V+1;V<re;V++,oe++,ye++)oe===re&&(oe=0),ye===re&&(ye=0),$[V]=ee(H[V],H[oe],H[ye]);let ae=[],fe,Ee=$.concat();for(let V=0,re=O;V<re;V++){let oe=C[V];fe=[];for(let ye=0,pe=oe.length,Ge=pe-1,Fe=ye+1;ye<pe;ye++,Ge++,Fe++)Ge===pe&&(Ge=0),Fe===pe&&(Fe=0),fe[ye]=ee(oe[ye],oe[Ge],oe[Fe]);ae.push(fe),Ee=Ee.concat(fe)}let ke;if(m===0)ke=ki.triangulateShape(H,C);else{let V=[],re=[];for(let oe=0;oe<m;oe++){let ye=oe/m,pe=f*Math.cos(ye*Math.PI/2),Ge=x*Math.sin(ye*Math.PI/2)+b;for(let Fe=0,Ze=H.length;Fe<Ze;Fe++){let je=Y(H[Fe],$[Fe],Ge);ne(je.x,je.y,-pe),ye===0&&V.push(je)}for(let Fe=0,Ze=O;Fe<Ze;Fe++){let je=C[Fe];fe=ae[Fe];let it=[];for(let k=0,_t=je.length;k<_t;k++){let Je=Y(je[k],fe[k],Ge);ne(Je.x,Je.y,-pe),ye===0&&it.push(Je)}ye===0&&re.push(it)}}ke=ki.triangulateShape(V,re)}let te=ke.length,be=x+b;for(let V=0;V<z;V++){let re=d?Y(E[V],Ee[V],be):E[V];S?(p.copy(I.normals[0]).multiplyScalar(re.x),T.copy(I.binormals[0]).multiplyScalar(re.y),_.copy(R[0]).add(p).add(T),ne(_.x,_.y,_.z)):ne(re.x,re.y,0)}for(let V=1;V<=h;V++)for(let re=0;re<z;re++){let oe=d?Y(E[re],Ee[re],be):E[re];S?(p.copy(I.normals[V]).multiplyScalar(oe.x),T.copy(I.binormals[V]).multiplyScalar(oe.y),_.copy(R[V]).add(p).add(T),ne(_.x,_.y,_.z)):ne(oe.x,oe.y,u/h*V)}for(let V=m-1;V>=0;V--){let re=V/m,oe=f*Math.cos(re*Math.PI/2),ye=x*Math.sin(re*Math.PI/2)+b;for(let pe=0,Ge=H.length;pe<Ge;pe++){let Fe=Y(H[pe],$[pe],ye);ne(Fe.x,Fe.y,u+oe)}for(let pe=0,Ge=C.length;pe<Ge;pe++){let Fe=C[pe];fe=ae[pe];for(let Ze=0,je=Fe.length;Ze<je;Ze++){let it=Y(Fe[Ze],fe[Ze],ye);S?ne(it.x,it.y+R[h-1].y,R[h-1].x+oe):ne(it.x,it.y,u+oe)}}}Re(),Ue();function Re(){let V=s.length/3;if(d){let re=0,oe=z*re;for(let ye=0;ye<te;ye++){let pe=ke[ye];Se(pe[2]+oe,pe[1]+oe,pe[0]+oe)}re=h+m*2,oe=z*re;for(let ye=0;ye<te;ye++){let pe=ke[ye];Se(pe[0]+oe,pe[1]+oe,pe[2]+oe)}}else{for(let re=0;re<te;re++){let oe=ke[re];Se(oe[2],oe[1],oe[0])}for(let re=0;re<te;re++){let oe=ke[re];Se(oe[0]+z*h,oe[1]+z*h,oe[2]+z*h)}}n.addGroup(V,s.length/3-V,0)}function Ue(){let V=s.length/3,re=0;W(H,re),re+=H.length;for(let oe=0,ye=C.length;oe<ye;oe++){let pe=C[oe];W(pe,re),re+=pe.length}n.addGroup(V,s.length/3-V,1)}function W(V,re){let oe=V.length;for(;--oe>=0;){let ye=oe,pe=oe-1;pe<0&&(pe=V.length-1);for(let Ge=0,Fe=h+m*2;Ge<Fe;Ge++){let Ze=z*Ge,je=z*(Ge+1),it=re+ye+Ze,k=re+pe+Ze,_t=re+pe+je,Je=re+ye+je;ge(it,k,_t,Je)}}}function ne(V,re,oe){l.push(V),l.push(re),l.push(oe)}function Se(V,re,oe){Te(V),Te(re),Te(oe);let ye=s.length/3,pe=y.generateTopUV(n,s,ye-3,ye-2,ye-1);le(pe[0]),le(pe[1]),le(pe[2])}function ge(V,re,oe,ye){Te(V),Te(re),Te(ye),Te(re),Te(oe),Te(ye);let pe=s.length/3,Ge=y.generateSideWallUV(n,s,pe-6,pe-3,pe-2,pe-1);le(Ge[0]),le(Ge[1]),le(Ge[3]),le(Ge[1]),le(Ge[2]),le(Ge[3])}function Te(V){s.push(l[V*3+0]),s.push(l[V*3+1]),s.push(l[V*3+2])}function le(V){r.push(V.x),r.push(V.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return fm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new no[s.type]().fromJSON(s)),new i(n,e.options)}},dm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ve(r,o),new ve(a,l),new ve(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],x=e[s*3+2],b=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ve(o,1-l),new ve(c,1-u),new ve(d,1-x),new ve(b,1-g)]:[new ve(a,1-l),new ve(h,1-u),new ve(f,1-x),new ve(m,1-g)]}};function fm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Zt=class i extends Vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],x=[],b=[],m=[];for(let g=0;g<h;g++){let y=g*d-o;for(let R=0;R<c;R++){let S=R*u-r;x.push(S,-y,0),b.push(0,0,1),m.push(R/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let R=y+c*g,S=y+c*(g+1),I=y+1+c*(g+1),T=y+1+c*g;f.push(R,S,T),f.push(S,I,T)}this.setIndex(f),this.setAttribute("position",new pt(x,3)),this.setAttribute("normal",new pt(b,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Rs=class i extends Vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,d=new F,f=[],x=[],b=[],m=[];for(let g=0;g<=n;g++){let y=[],R=g/n,S=o+R*a,I=e*Math.cos(S),T=Math.sqrt(e*e-I*I),p=0;g===0&&o===0?p=.5/t:g===n&&l===Math.PI&&(p=-.5/t);for(let _=0;_<=t;_++){let A=_/t,E=s+A*r;u.x=-T*Math.cos(E),u.y=I,u.z=T*Math.sin(E),x.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),m.push(A+p,1-R),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let R=h[g][y+1],S=h[g][y],I=h[g+1][y],T=h[g+1][y+1];(g!==0||o>0)&&f.push(R,S,T),(g!==n-1||l<Math.PI)&&f.push(S,I,T)}this.setIndex(f),this.setAttribute("position",new pt(x,3)),this.setAttribute("normal",new pt(b,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cs=class i extends Vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new F,f=new F,x=new F;for(let b=0;b<=n;b++){let m=o+b/n*a;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),x.subVectors(f,d).normalize(),h.push(x.x,x.y,x.z),u.push(g/s),u.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=s;m++){let g=(s+1)*b+m-1,y=(s+1)*(b-1)+m-1,R=(s+1)*(b-1)+m,S=(s+1)*b+m;l.push(g,y,S),l.push(y,R,S)}this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Gi=class i extends Vt{constructor(e=new Mr(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new ve,h=new F,u=[],d=[],f=[],x=[];b(),this.setIndex(x),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(f,2));function b(){for(let R=0;R<t;R++)m(R);m(r===!1?t:0),y(),g()}function m(R){h=e.getPointAt(R/t,h);let S=o.normals[R],I=o.binormals[R];for(let T=0;T<=s;T++){let p=T/s*Math.PI*2,_=Math.sin(p),A=-Math.cos(p);l.x=A*S.x+_*I.x,l.y=A*S.y+_*I.y,l.z=A*S.z+_*I.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let R=1;R<=t;R++)for(let S=1;S<=s;S++){let I=(s+1)*(R-1)+(S-1),T=(s+1)*R+(S-1),p=(s+1)*R+S,_=(s+1)*(R-1)+S;x.push(I,T,_),x.push(T,p,_)}}function y(){for(let R=0;R<=t;R++)for(let S=0;S<=s;S++)c.x=R/t,c.y=S/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new no[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Yi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Uu(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Uu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Wt(i){let e={};for(let t=0;t<i.length;t++){let n=Yi(i[t]);for(let s in n)e[s]=n[s]}return e}function Uu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function pm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $c(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var Nd={clone:Yi,merge:Wt},mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mm,this.fragmentShader=gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=pm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},so=class extends Hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gt=class extends Bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$r,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Rr=class extends gt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Cr=class extends Bn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$r,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=_o,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ro=class extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ao=class extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Da(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var yi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oo=class extends yi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lc,endingEnd:lc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case cc:r=e,a=2*t-n;break;case hc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cc:o=e,l=2*n-t;break;case hc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-t)/(s-t),b=x*x,m=b*x,g=-d*m+2*d*b-d*x,y=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*x+1,R=(-1-f)*m+(1.5+f)*b+.5*x,S=f*m-f*b;for(let I=0;I!==a;++I)r[I]=g*o[h+I]+y*o[c+I]+R*o[l+I]+S*o[u+I];return r}},lo=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},co=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ho=class extends yi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(n-t)/(s-t),b=1-x;for(let m=0;m!==a;++m)r[m]=o[c+m]*b+o[l+m]*x;return r}let d=a*2,f=e-1;for(let x=0;x!==a;++x){let b=o[c+x],m=o[l+x],g=f*d+x*2,y=u[g],R=u[g+1],S=e*d+x*2,I=h[S],T=h[S+1],p=bm(n,t,y,I,s);r[x]=zd(p,b,R,T,m)}return r}};function zd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function xm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function bm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=zd(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=xm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fs(t,this.TimeBufferType),this.values=fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fs(e.times,Array),values:fs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Da(e.settings)&&(n.settings={inTangents:fs(e.settings.inTangents,Array),outTangents:fs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ho(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case sr:t=this.InterpolantFactoryMethodDiscrete;break;case Xa:t=this.InterpolantFactoryMethodLinear;break;case Ua:t=this.InterpolantFactoryMethodSmooth;break;case oc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return Ua;case this.InterpolantFactoryMethodBezier:return oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Da(this.settings)&&(Fu(this.settings.inTangents,e),Fu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Da(this.settings)&&(Ou(this.settings.inTangents,e),Ou(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ve("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&bp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ua,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let b=t[u+x];if(b!==t[d+x]||b!==t[f+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Da(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ou(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=Xa;var Mi=class extends ln{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=sr;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};uo.prototype.ValueTypeName="color";var fo=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};fo.prototype.ValueTypeName="number";var po=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Un.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ir=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new po(this.times,this.values,this.getValueSize(),e)}};Ir.prototype.ValueTypeName="quaternion";Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends ln{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="string";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=sr;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};mo.prototype.ValueTypeName="vector";var go=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kd=new go,xo=class{constructor(e){this.manager=e!==void 0?e:kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Is=class extends Tt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Pr=class extends Is{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ac=new ht,Bu=new F,Hu=new F,Lr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=Qt,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _i,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bu),Hu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ac.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ac,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===bs||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(ac)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Na=new F,za=new Un,Dn=new F,Dr=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Na,za,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,za,Dn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Na,za,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,za,Dn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},xi=new F,Gu=new ve,Vu=new ve,Gt=class extends Dr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ya*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ya*2*Math.atan(Math.tan(Nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xi.x,xi.y).multiplyScalar(-e/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-e/xi.z)}getViewSize(e,t){return this.getViewBounds(e,Gu,Vu),t.subVectors(Vu,Gu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var mc=class extends Lr{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0}},Sn=class extends Is{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new mc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Nr=class extends Dr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gc=class extends Lr{constructor(){super(new Nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zr=class extends Is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new gc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ps=-90,ms=1,Ps=class extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gt(ps,ms,e,t);s.layers=this.layers,this.add(s);let r=new Gt(ps,ms,e,t);r.layers=this.layers,this.add(r);let o=new Gt(ps,ms,e,t);o.layers=this.layers,this.add(o);let a=new Gt(ps,ms,e,t);a.layers=this.layers,this.add(a);let l=new Gt(ps,ms,e,t);l.layers=this.layers,this.add(l);let c=new Gt(ps,ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},bo=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Xc="\\[\\]\\.:\\/",_m=new RegExp("["+Xc+"]","g"),Yc="[^"+Xc+"]",vm="[^"+Xc.replace("\\.","")+"]",ym=/((?:WC+[\/:])*)/.source.replace("WC",Yc),Mm=/(WCOD+)?/.source.replace("WCOD",vm),wm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yc),Sm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yc),Em=new RegExp("^"+ym+Mm+wm+Sm+"$"),Tm=["material","materials","bones","map"],ka=["__proto__","constructor","prototype"],xc=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_m,"")}static parseTrackName(e){let t=Em.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(ka.includes(n)||ka.includes(t.objectIndex)||ka.includes(s)||ka.includes(r)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=xc;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p_=new Float32Array(1);var Wu=new ht,kr=class{constructor(e,t,n=0,s=1/0){this.ray=new ws(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ve("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wu),this}intersectObject(e,t=!0,n=[]){return bc(e,this,n,t),n.sort(qu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)bc(e[s],this,n,t);return n.sort(qu),n}};function qu(i,e){return i.distance-e.distance}function bc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)bc(r[o],e,t,!0)}}var _c=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Zc(i,e,t,n){let s=Am(n);switch(t){case Uc:return i*e;case So:return i*e/s.components*s.byteLength;case Eo:return i*e/s.components*s.byteLength;case Ti:return i*e*2/s.components*s.byteLength;case To:return i*e*2/s.components*s.byteLength;case Fc:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case Ao:return i*e*4/s.components*s.byteLength;case Br:case Hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gr:case Vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Co:case Po:return Math.max(i,16)*Math.max(e,8)/4;case Ro:case Io:return Math.max(i,8)*Math.max(e,8)/2;case Lo:case Do:case zo:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case No:case Wr:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Bo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case qo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $o:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Jo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case jo:case Qo:case el:return Math.ceil(i/4)*Math.ceil(e/4)*16;case tl:case nl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case qr:case il:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Am(i){switch(i){case Qt:case Dc:return{byteLength:1,components:1};case zs:case Nc:case Tn:return{byteLength:2,components:1};case Mo:case wo:return{byteLength:2,components:4};case En:case yo:case cn:return{byteLength:4,components:1};case zc:case kc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function rf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Cm(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let x=1;x<d.length;x++){let b=d[f],m=d[x];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++f,d[f]=m)}d.length=f+1;for(let x=0,b=d.length;x<b;x++){let m=d[x];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pm=`#ifdef USE_ALPHAHASH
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
#endif`,Lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,km=`#ifdef USE_AOMAP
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
#endif`,Um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fm=`#ifdef USE_BATCHING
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
#endif`,Om=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vm=`#ifdef USE_IRIDESCENCE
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
#endif`,Wm=`#ifdef USE_BUMPMAP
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
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qm=`#define PI 3.141592653589793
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
} // validated`,e0=`vec3 transformedNormal = objectNormal;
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
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r0="gl_FragColor = linearToOutputTexel( gl_FragColor );",a0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g0=`#ifdef USE_GRADIENTMAP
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
}`,x0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,y0=`#ifdef USE_ANISOTROPY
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
#endif`,M0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T0=`PhysicalMaterial material;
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
#endif`,A0=`uniform sampler2D dfgLUT;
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
}`,R0=`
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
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
#endif`,I0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,L0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,O0=`#if defined( USE_POINTS_UV )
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
#endif`,B0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V0=`#if defined( USE_MORPHCOLORS )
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
#endif`,W0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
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
#endif`,$0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,j0=`#ifdef USE_NORMALMAP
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
#endif`,eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pg=`float getShadowMask() {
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
}`,mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gg=`#ifdef USE_SKINNING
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
#endif`,xg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,_g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wg=`#ifdef USE_TRANSMISSION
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
#endif`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ig=`uniform sampler2D t2D;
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`uniform float backgroundBlurriness;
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`#include <common>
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
}`,kg=`#if DEPTH_PACKING == 3200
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
}`,Ug=`#define DISTANCE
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
}`,Fg=`#define DISTANCE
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`uniform float scale;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Vg=`#include <common>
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
}`,Wg=`uniform vec3 diffuse;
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
}`,qg=`#define LAMBERT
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
}`,$g=`#define LAMBERT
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
}`,Xg=`#define MATCAP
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
}`,Yg=`#define MATCAP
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
}`,Zg=`#define NORMAL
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
}`,Jg=`#define NORMAL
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
}`,Kg=`#define PHONG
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
}`,jg=`#define PHONG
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
}`,Qg=`#define STANDARD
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
}`,ex=`#define STANDARD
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
}`,tx=`#define TOON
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
}`,nx=`#define TOON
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
}`,ix=`uniform float size;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ax=`uniform vec3 color;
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
}`,ox=`uniform float rotation;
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
}`,lx=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Im,alphahash_pars_fragment:Pm,alphamap_fragment:Lm,alphamap_pars_fragment:Dm,alphatest_fragment:Nm,alphatest_pars_fragment:zm,aomap_fragment:km,aomap_pars_fragment:Um,batching_pars_vertex:Fm,batching_vertex:Om,begin_vertex:Bm,beginnormal_vertex:Hm,bsdfs:Gm,iridescence_fragment:Vm,bumpmap_pars_fragment:Wm,clipping_planes_fragment:qm,clipping_planes_pars_fragment:$m,clipping_planes_pars_vertex:Xm,clipping_planes_vertex:Ym,color_fragment:Zm,color_pars_fragment:Jm,color_pars_vertex:Km,color_vertex:jm,common:Qm,defaultnormal_vertex:e0,displacementmap_pars_vertex:t0,displacementmap_vertex:n0,emissivemap_fragment:i0,emissivemap_pars_fragment:s0,colorspace_fragment:r0,colorspace_pars_fragment:a0,envmap_fragment:o0,envmap_common_pars_fragment:l0,envmap_pars_fragment:c0,envmap_pars_vertex:h0,envmap_physical_pars_fragment:y0,envmap_vertex:u0,fog_vertex:d0,fog_pars_vertex:f0,fog_fragment:p0,fog_pars_fragment:m0,gradientmap_pars_fragment:g0,lightmap_pars_fragment:x0,lights_lambert_fragment:b0,lights_lambert_pars_fragment:_0,lights_pars_begin:v0,lights_toon_fragment:M0,lights_toon_pars_fragment:w0,lights_phong_fragment:S0,lights_phong_pars_fragment:E0,lights_physical_fragment:T0,lights_physical_pars_fragment:A0,lights_fragment_begin:R0,lights_fragment_maps:C0,lights_fragment_end:I0,lightprobes_pars_fragment:P0,logdepthbuf_fragment:L0,logdepthbuf_pars_fragment:D0,logdepthbuf_pars_vertex:N0,logdepthbuf_vertex:z0,map_fragment:k0,map_pars_fragment:U0,map_particle_fragment:F0,map_particle_pars_fragment:O0,metalnessmap_fragment:B0,metalnessmap_pars_fragment:H0,morphinstance_vertex:G0,morphcolor_vertex:V0,morphnormal_vertex:W0,morphtarget_pars_vertex:q0,morphtarget_vertex:$0,normal_fragment_begin:X0,normal_fragment_maps:Y0,normal_pars_fragment:Z0,normal_pars_vertex:J0,normal_vertex:K0,normalmap_pars_fragment:j0,clearcoat_normal_fragment_begin:Q0,clearcoat_normal_fragment_maps:eg,clearcoat_pars_fragment:tg,iridescence_pars_fragment:ng,opaque_fragment:ig,packing:sg,premultiplied_alpha_fragment:rg,project_vertex:ag,dithering_fragment:og,dithering_pars_fragment:lg,roughnessmap_fragment:cg,roughnessmap_pars_fragment:hg,shadowmap_pars_fragment:ug,shadowmap_pars_vertex:dg,shadowmap_vertex:fg,shadowmask_pars_fragment:pg,skinbase_vertex:mg,skinning_pars_vertex:gg,skinning_vertex:xg,skinnormal_vertex:bg,specularmap_fragment:_g,specularmap_pars_fragment:vg,tonemapping_fragment:yg,tonemapping_pars_fragment:Mg,transmission_fragment:wg,transmission_pars_fragment:Sg,uv_pars_fragment:Eg,uv_pars_vertex:Tg,uv_vertex:Ag,worldpos_vertex:Rg,background_vert:Cg,background_frag:Ig,backgroundCube_vert:Pg,backgroundCube_frag:Lg,cube_vert:Dg,cube_frag:Ng,depth_vert:zg,depth_frag:kg,distance_vert:Ug,distance_frag:Fg,equirect_vert:Og,equirect_frag:Bg,linedashed_vert:Hg,linedashed_frag:Gg,meshbasic_vert:Vg,meshbasic_frag:Wg,meshlambert_vert:qg,meshlambert_frag:$g,meshmatcap_vert:Xg,meshmatcap_frag:Yg,meshnormal_vert:Zg,meshnormal_frag:Jg,meshphong_vert:Kg,meshphong_frag:jg,meshphysical_vert:Qg,meshphysical_frag:ex,meshtoon_vert:tx,meshtoon_frag:nx,points_vert:ix,points_frag:sx,shadow_vert:rx,shadow_frag:ax,sprite_vert:ox,sprite_frag:lx},Zr=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new mr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jt(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:Wi});r.uniforms.tEquirect.value=t;let o=new wt(s,r),a=t.minFilter;return t.minFilter===$i&&(t.minFilter=Xt),new Ps(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ol=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ps(1,10,null),this._boxMesh=new wt(new jt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ri||e.mapping===Ei?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ud(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ud(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ll(i,e,t){return new Zr(i,{minFilter:$i,generateMipmaps:e,type:Tn,colorSpace:rr,depthBuffer:t})}function Os(i,e,t){return new Hn({name:i,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:kt,blending:Wi,depthTest:!1,depthWrite:!1})}function Ud(i){return Os(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fd(i){return Os(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cx=256,Od=256,hx=512,jc=class{constructor(e){this._cubeMapGenerator=new ol(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(sl(6/r),16),cx),a=Math.min(2*o,Od),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ll(o,!1,!1),n.texture.minFilter=Xt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ux());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ri||e.mapping===Ei?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sl(s),Od),hx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ll(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ux(){return Os("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},qn={basic:{uniforms:Wt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Wt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Wt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Wt([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Wt([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Wt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Wt([Pe.points,Pe.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Wt([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Wt([Pe.common,Pe.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Wt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Wt([Pe.sprite,Pe.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:Wt([Pe.common,Pe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:Wt([Pe.lights,Pe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};qn.physical={uniforms:Wt([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var rl={r:0,b:0,g:0},dx=new ht,af=new Ye;af.set(-1,0,0,0,1,0,0,0,1);function fx(i,e,t,n,s,r){let o=new Xe(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,x=null;function b(I){let T=I.isScene===!0?I.background:null;if(T&&T.isTexture){let p=T.mapping;(p===ri||p===Ei||p===Fr||p===Or)&&I.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(I):T=e.get(T)}return T}function m(I){let T=I.background,p=f.get(I);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(I,p));let _=I.backgroundBlurriness;if(p.texture!==T||p.version!==T.pmremVersion||p.blurriness!==_){let A=T.image;if(!(A&&(T.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;x===null&&(x=new jc(i)),p.renderTarget=x.fromTexture(T,_,p.renderTarget),p.texture!==T&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),T.addEventListener("dispose",p.onTextureDispose),p.texture=T),p.version=T.pmremVersion,p.blurriness=_}return p.renderTarget.texture}function g(I){let T=!1,p=b(I);p===null?R(o,a):p&&p.isColor&&(R(p,1),T=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(I,T){let p=b(T);p&&p.isCubeTexture?(c===void 0&&(c=new wt(new jt(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Yi(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dx.makeRotationFromEuler(T.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(af),c.material.toneMapped=rt.getTransfer(p.colorSpace)!==ct,(h!==p||u!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new wt(new Zt(2,2),new Hn({name:"BackgroundMaterial",uniforms:Yi(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=rt.getTransfer(p.colorSpace)!==ct,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function R(I,T){I.getRGB(rl,$c(i)),t.buffers.color.setClear(rl.r,rl.g,rl.b,T,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(I,T=1){o.set(I),a=T,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(I){a=I,R(o,a)},render:g,addToRenderList:y,dispose:S}}function px(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(C,D,P,O,H){let Y=!1,z=u(C,O,P,D);r!==z&&(r=z,c(r.object)),Y=f(C,O,P,H),Y&&x(C,O,P,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,S(C,D,P,O),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,D,P,O){let H=O.wireframe===!0,Y=n[D.id];Y===void 0&&(Y={},n[D.id]=Y);let z=C.isInstancedMesh===!0?C.id:0,ee=Y[z];ee===void 0&&(ee={},Y[z]=ee);let $=ee[P.id];$===void 0&&($={},ee[P.id]=$);let ae=$[H];return ae===void 0&&(ae=d(l()),$[H]=ae),ae}function d(C){let D=[],P=[],O=[];for(let H=0;H<t;H++)D[H]=0,P[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:O,object:C,attributes:{},index:null}}function f(C,D,P,O){let H=r.attributes,Y=D.attributes,z=0,ee=P.getAttributes();for(let $ in ee)if(ee[$].location>=0){let fe=H[$],Ee=Y[$];if(Ee===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(Ee=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(Ee=C.instanceColor)),fe===void 0||fe.attribute!==Ee||Ee&&fe.data!==Ee.data)return!0;z++}return r.attributesNum!==z||r.index!==O}function x(C,D,P,O){let H={},Y=D.attributes,z=0,ee=P.getAttributes();for(let $ in ee)if(ee[$].location>=0){let fe=Y[$];fe===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(fe=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(fe=C.instanceColor));let Ee={};Ee.attribute=fe,fe&&fe.data&&(Ee.data=fe.data),H[$]=Ee,z++}r.attributes=H,r.attributesNum=z,r.index=O}function b(){let C=r.newAttributes;for(let D=0,P=C.length;D<P;D++)C[D]=0}function m(C){g(C,0)}function g(C,D){let P=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;P[C]=1,O[C]===0&&(i.enableVertexAttribArray(C),O[C]=1),H[C]!==D&&(i.vertexAttribDivisor(C,D),H[C]=D)}function y(){let C=r.newAttributes,D=r.enabledAttributes;for(let P=0,O=D.length;P<O;P++)D[P]!==C[P]&&(i.disableVertexAttribArray(P),D[P]=0)}function R(C,D,P,O,H,Y,z){z===!0?i.vertexAttribIPointer(C,D,P,H,Y):i.vertexAttribPointer(C,D,P,O,H,Y)}function S(C,D,P,O){b();let H=O.attributes,Y=P.getAttributes(),z=D.defaultAttributeValues;for(let ee in Y){let $=Y[ee];if($.location>=0){let ae=H[ee];if(ae===void 0&&(ee==="instanceMatrix"&&C.instanceMatrix&&(ae=C.instanceMatrix),ee==="instanceColor"&&C.instanceColor&&(ae=C.instanceColor)),ae!==void 0){let fe=ae.normalized,Ee=ae.itemSize,ke=e.get(ae);if(ke===void 0)continue;let te=ke.buffer,be=ke.type,Re=ke.bytesPerElement,Ue=be===i.INT||be===i.UNSIGNED_INT||ae.gpuType===yo;if(ae.isInterleavedBufferAttribute){let W=ae.data,ne=W.isInterleavedBuffer===!0?W.stride:W.itemSize,Se=ae.offset;if(W.isInstancedInterleavedBuffer||W.isInstancedBufferAttribute){for(let ge=0;ge<$.locationSize;ge++)g($.location+ge,W.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ge=0;ge<$.locationSize;ge++)m($.location+ge);i.bindBuffer(i.ARRAY_BUFFER,te);for(let ge=0;ge<$.locationSize;ge++)R($.location+ge,Ee/$.locationSize,be,fe,ne*Re,(Se+Ee/$.locationSize*ge)*Re,Ue)}else{if(ae.isInstancedBufferAttribute){for(let W=0;W<$.locationSize;W++)g($.location+W,ae.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let W=0;W<$.locationSize;W++)m($.location+W);i.bindBuffer(i.ARRAY_BUFFER,te);for(let W=0;W<$.locationSize;W++)R($.location+W,Ee/$.locationSize,be,fe,Ee*Re,Ee/$.locationSize*W*Re,Ue)}}else if(z!==void 0){let fe=z[ee];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv($.location,fe);break;case 3:i.vertexAttrib3fv($.location,fe);break;case 4:i.vertexAttrib4fv($.location,fe);break;default:i.vertexAttrib1fv($.location,fe)}}}}y()}function I(){A();for(let C in n){let D=n[C];for(let P in D){let O=D[P];for(let H in O){let Y=O[H];for(let z in Y)h(Y[z].object),delete Y[z];delete O[H]}}delete n[C]}}function T(C){if(n[C.id]===void 0)return;let D=n[C.id];for(let P in D){let O=D[P];for(let H in O){let Y=O[H];for(let z in Y)h(Y[z].object),delete Y[z];delete O[H]}}delete n[C.id]}function p(C){for(let D in n){let P=n[D];for(let O in P){let H=P[O];if(H[C.id]===void 0)continue;let Y=H[C.id];for(let z in Y)h(Y[z].object),delete Y[z];delete H[C.id]}}}function _(C){for(let D in n){let P=n[D],O=C.isInstancedMesh===!0?C.id:0,H=P[O];if(H!==void 0){for(let Y in H){let z=H[Y];for(let ee in z)h(z[ee].object),delete z[ee];delete H[Y]}delete P[O],Object.keys(P).length===0&&delete n[D]}}}function A(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:E,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfObject:_,releaseStatesOfProgram:p,initAttributes:b,enableAttribute:m,disableUnusedAttributes:y}}function mx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function gx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==An&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let _=p===Tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Qt&&p!==cn&&!_&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:R,maxFragmentUniforms:S,maxSamples:I,samples:T}}function xx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Mn,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,R=y*4,S=g.clippingState||null;l.value=S,S=h(x,d,R,f);for(let I=0;I!==R;++I)S[I]=t[I];g.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,x){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=l.value,x!==!0||m===null){let g=f+b*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let R=0,S=f;R!==b;++R,S+=4)o.copy(u[R]).applyMatrix4(y,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var Bd=256,bx=3,_x=20,of=256,lf=16,vx=3,yx=new F,Mx=new Xe,Fs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ol(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=yx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(Mx));let m=new Ps(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=x,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bd,sl(e))}_fromTexture(e,t){e.mapping===ri||e.mapping===Ei?this._setSize(e.image.length===0?Bd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ll(e,!1,!1),n=Math.log2(e)-bx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ll(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=wx(),this._integrationMaterial=Sx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/lf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-vx)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(of*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ex());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function wx(){return Os("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${of}u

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
	`)}function Sx(){return Os("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lf}},`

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
	`)}function Ex(){return Os("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_x}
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
	`)}function Tx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Fr||f===Or)if(e.has(d)){let x=e.get(d).texture;return a(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let b=new Zr(x.height);return b.fromEquirectangularTexture(i,d),e.set(d,b),d.addEventListener("dispose",c),a(b.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===Fr||f===Or,b=f===ri||f===Ei;if(x||b){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Fs(i)),m=x?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return x&&y&&y.height>0||b&&y&&l(y)?(n===null&&(n=new Fs(i)),m=x?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===Fr?d.mapping=ri:f===Or&&(d.mapping=Ei),d}function l(d){let f=0,x=6;for(let b=0;b<x;b++)d[b]!==void 0&&f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Ax(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&dn("WebGLRenderer: "+n+" extension not supported."),s}}}function Rx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let b=r.get(x);b&&(e.remove(b),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),t.memory.geometries++),b}function h(x){let b=x.attributes;for(let m in b)e.update(b[m],i.ARRAY_BUFFER)}function u(x){let b=x.index,m=x.attributes.position,g=0;if(m===void 0)return;let y=b!==null?b.count:m.count-1,R=m.count>=65535?ur:hr,S=new R(Math.ceil(y/3)*6,1),I=S.array;if(b!==null){let p=b.array;g=b.version;for(let _=0,A=0;_<y;_+=3){let E=p[_+0],C=p[_+1],D=p[_+2];I[A++]=E,I[A++]=C,I[A++]=C,I[A++]=D,I[A++]=D,I[A++]=E}}else{g=m.version;for(let p=0,_=0;p<y;p+=3){let A=p+0,E=p+1,C=p+2;I[_++]=A,I[_++]=E,I[_++]=E,I[_++]=C,I[_++]=C,I[_++]=A}}S.version=g;let T=r.get(x);T&&e.remove(T),r.set(x,S)}function d(x){let b=r.get(x);if(b){let m=x.index;m!==null&&b.version<m.version&&u(x)}else u(x);return r.get(x)}function f(){for(let x in s){let b=s[x].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Cx(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let b=0;for(let m=0;m<f;m++)b+=d[m];t.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ix(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ve("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Px(i,e,t){let n=new WeakMap,s=new mt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let A=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],R=0;f===!0&&(R=1),x===!0&&(R=2),b===!0&&(R=3);let S=a.attributes.position.count*R,I=1;S>e.maxTextureSize&&(I=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let T=new Float32Array(S*I*4*u),p=new lr(T,S,I,u);p.type=cn,p.needsUpdate=!0;let _=R*4;for(let E=0;E<u;E++){let C=m[E],D=g[E],P=y[E],O=S*I*4*E;for(let H=0;H<C.count;H++){let Y=H*_;f===!0&&(s.fromBufferAttribute(C,H),T[O+Y+0]=s.x,T[O+Y+1]=s.y,T[O+Y+2]=s.z,T[O+Y+3]=0),x===!0&&(s.fromBufferAttribute(D,H),T[O+Y+4]=s.x,T[O+Y+5]=s.y,T[O+Y+6]=s.z,T[O+Y+7]=0),b===!0&&(s.fromBufferAttribute(P,H),T[O+Y+8]=s.x,T[O+Y+9]=s.y,T[O+Y+10]=s.z,T[O+Y+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:p,size:new ve(S,I)},n.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let x=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Lx(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Dx={[Ec]:"LINEAR_TONE_MAPPING",[Tc]:"REINHARD_TONE_MAPPING",[Ac]:"CINEON_TONE_MAPPING",[Ur]:"ACES_FILMIC_TONE_MAPPING",[Cc]:"AGX_TONE_MAPPING",[Ic]:"NEUTRAL_TONE_MAPPING",[Rc]:"CUSTOM_TONE_MAPPING"};function Nx(i,e,t,n,s,r){let o=new an(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Vt;h.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new pt([0,2,0,0,2,0],2));let u=new so({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new wt(h,u),f=new Nr(-1,1,1,-1,0,1),x=null,b=null,m=!1,g,y=null,R=[],S=!1,I=performance.now();this.setSize=function(T,p){o.setSize(T,p),a!==null&&a.setSize(T,p),l!==null&&l.setSize(T,p);for(let _=0;_<R.length;_++){let A=R[_];A.setSize&&A.setSize(T,p)}},this.setEffects=function(T){R=T,S=R.length>0&&R[0].isRenderPass===!0;let p=o.width,_=o.height;R.length>0&&a===null&&(a=new an(p,_,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new an(p,_,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&R.some(E=>E.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new si(p,_),r===!0&&(c.format=Vn,c.type=Xi)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let E=0;E<R.length;E++){let C=R[E];C.setSize&&C.setSize(p,_),A&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,p){if(m||T.toneMapping===Gn&&R.length===0)return!1;if(y=p,p!==null){let _=p.width,A=p.height;(o.width!==_||o.height!==A)&&this.setSize(_,A)}return S===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=Gn,!0},this.hasRenderPass=function(){return S},this.end=function(T){T.toneMapping=g,m=!0;let p=performance.now(),_=(p-I)/1e3;I=p;let A=o,E=a;for(let C=0;C<R.length;C++){let D=R[C];D.enabled!==!1&&(D.render(T,E,A,_),D.needsSwap!==!1&&(A=E,E=E===a?l:a))}if(x!==T.outputColorSpace||b!==T.toneMapping){x=T.outputColorSpace,b=T.toneMapping,u.defines={},rt.getTransfer(x)===ct&&(u.defines.SRGB_TRANSFER="");let C=Dx[b];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,T.setRenderTarget(y),T.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var cf=new Yt,hf=new si(1,1),uf=new gr(1),df=new lr,ff=new Ka,pf=new mr,Hd=[],Gd=[],Vd=new Float32Array(16),Wd=new Float32Array(9),qd=new Float32Array(4);function Bs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Hd[s];if(r===void 0&&(r=new Float32Array(s),Hd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function It(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Pt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function hl(i,e){let t=Gd[e];t===void 0&&(t=new Int32Array(e),Gd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2fv(this.addr,e),Pt(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;i.uniform3fv(this.addr,e),Pt(t,e)}}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4fv(this.addr,e),Pt(t,e)}}function Ox(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;qd.set(n),i.uniformMatrix2fv(this.addr,!1,qd),Pt(t,n)}}function Bx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;Wd.set(n),i.uniformMatrix3fv(this.addr,!1,Wd),Pt(t,n)}}function Hx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;Vd.set(n),i.uniformMatrix4fv(this.addr,!1,Vd),Pt(t,n)}}function Gx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2iv(this.addr,e),Pt(t,e)}}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3iv(this.addr,e),Pt(t,e)}}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4iv(this.addr,e),Pt(t,e)}}function $x(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2uiv(this.addr,e),Pt(t,e)}}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3uiv(this.addr,e),Pt(t,e)}}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4uiv(this.addr,e),Pt(t,e)}}function ul(i){return i.version===0&&(i.compareFunction=Hc,i.needsUpdate=!0),i}function Jx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ul(hf):r=cf,t.setTexture2D(e||r,s)}function Kx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ff,s)}function jx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ul(uf):r=pf,t.setTextureCube(e||r,s)}function Qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||df,s)}function eb(i){switch(i){case 5126:return zx;case 35664:return kx;case 35665:return Ux;case 35666:return Fx;case 35674:return Ox;case 35675:return Bx;case 35676:return Hx;case 5124:case 35670:return Gx;case 35667:case 35671:return Vx;case 35668:case 35672:return Wx;case 35669:case 35673:return qx;case 5125:return $x;case 36294:return Xx;case 36295:return Yx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return Qx}}function tb(i,e){i.uniform1fv(this.addr,e)}function nb(i,e){let t=Bs(e,this.size,2);i.uniform2fv(this.addr,t)}function ib(i,e){let t=Bs(e,this.size,3);i.uniform3fv(this.addr,t)}function sb(i,e){let t=Bs(e,this.size,4);i.uniform4fv(this.addr,t)}function rb(i,e){let t=Bs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ab(i,e){let t=Bs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ob(i,e){let t=Bs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function lb(i,e){i.uniform1iv(this.addr,e)}function cb(i,e){i.uniform2iv(this.addr,e)}function hb(i,e){i.uniform3iv(this.addr,e)}function ub(i,e){i.uniform4iv(this.addr,e)}function db(i,e){i.uniform1uiv(this.addr,e)}function fb(i,e){i.uniform2uiv(this.addr,e)}function pb(i,e){i.uniform3uiv(this.addr,e)}function mb(i,e){i.uniform4uiv(this.addr,e)}function gb(i,e,t){let n=this.cache,s=e.length,r=hl(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ul(hf):o=cf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function xb(i,e,t){let n=this.cache,s=e.length,r=hl(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ff,r[o])}function bb(i,e,t){let n=this.cache,s=e.length,r=hl(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ul(uf):o=pf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function _b(i,e,t){let n=this.cache,s=e.length,r=hl(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||df,r[o])}function vb(i){switch(i){case 5126:return tb;case 35664:return nb;case 35665:return ib;case 35666:return sb;case 35674:return rb;case 35675:return ab;case 35676:return ob;case 5124:case 35670:return lb;case 35667:case 35671:return cb;case 35668:case 35672:return hb;case 35669:case 35673:return ub;case 5125:return db;case 36294:return fb;case 36295:return pb;case 36296:return mb;case 35678:case 36198:case 36298:case 36306:case 35682:return gb;case 35679:case 36299:case 36307:return xb;case 35680:case 36300:case 36308:case 36293:return bb;case 36289:case 36303:case 36311:case 36292:return _b}}var Qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=eb(t.type)}},eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vb(t.type)}},th=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Jc=/(\w+)(\])?(\[|\.)?/g;function $d(i,e){i.seq.push(e),i.map[e.id]=e}function yb(i,e,t){let n=i.name,s=n.length;for(Jc.lastIndex=0;;){let r=Jc.exec(n),o=Jc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){$d(t,c===void 0?new Qc(a,i,e):new eh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new th(a),$d(t,u)),t=u}}}var Us=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);yb(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Xd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Mb=37297,wb=0;function Sb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Yd=new Ye;function Eb(i){rt._getMatrix(Yd,rt.workingColorSpace,i);let e=`mat3( ${Yd.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case ar:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Sb(i.getShaderSource(e),a)}else return r}function Tb(i,e){let t=Eb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ab={[Ec]:"Linear",[Tc]:"Reinhard",[Ac]:"Cineon",[Ur]:"ACESFilmic",[Cc]:"AgX",[Ic]:"Neutral",[Rc]:"Custom"};function Rb(i,e){let t=Ab[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var al=new F;function Cb(){rt.getLuminanceCoefficients(al);let i=al.x.toFixed(4),e=al.y.toFixed(4),t=al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ib(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function Pb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Lb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Yr(i){return i!==""}function Jd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Kd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Db=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(i){return i.replace(Db,Nb)}function Nb(i,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nh(t)}var zb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jd(i){return i.replace(zb,kb)}function kb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Ub={[Vi]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};function Fb(i){return Ub[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ob={[Ei]:"ENVMAP_MODE_REFRACTION"};function Bb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ob[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hb={[_o]:"ENVMAP_BLENDING_MULTIPLY",[fd]:"ENVMAP_BLENDING_MIX",[pd]:"ENVMAP_BLENDING_ADD"};function Gb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Hb[i.combine]||"ENVMAP_BLENDING_NONE"}function Vb(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Fb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Bb(t),u=Gb(t),d=Ib(t),f=Pb(r),x=s.createProgram(),b,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Yr).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Yr).join(`
`),m.length>0&&(m+=`
`)):(b=[Qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),m=[Qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gn?"#define TONE_MAPPING":"",t.toneMapping!==Gn?et.tonemapping_pars_fragment:"",t.toneMapping!==Gn?Rb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Tb("linearToOutputTexel",t.outputColorSpace),Cb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yr).join(`
`)),o=nh(o),o=Jd(o,t),o=Kd(o,t),a=nh(a),a=Jd(a,t),a=Kd(a,t),o=jd(o),a=jd(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+b+o,R=g+m+a,S=Xd(s,s.VERTEX_SHADER,y),I=Xd(s,s.FRAGMENT_SHADER,R);s.attachShader(x,S),s.attachShader(x,I),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(E){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(I)||"",O=C.trim(),H=D.trim(),Y=P.trim(),z=!0,ee=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,I);else{let $=Zd(s,S,"vertex"),ae=Zd(s,I,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+$+`
`+ae)}else O!==""?qe("WebGLProgram: Program Info Log:",O):(H===""||Y==="")&&(ee=!1);ee&&(E.diagnostics={runnable:z,programLog:O,vertexShader:{log:H,prefix:b},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(S),s.deleteShader(I),p=new Us(s,x),_=Lb(s,x)}let p;this.getUniforms=function(){return p===void 0&&T(this),p};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(x,Mb)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=I,this}var Wb=0,ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sh(e),t.set(e,n)),n}},sh=class{constructor(e){this.id=Wb++,this.code=e,this.usedTimes=0}};function qb(i){return i===Ti||i===Wr||i===qr}function $b(i,e,t,n,s,r){let o=new ys,a=new ih,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,_,A,E,C,D){let P=E.fog,O=C.geometry,H=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?E.environment:null,Y=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=e.get(p.envMap||H,Y),ee=d[p.type],$=n.precision;p.precision!==null&&($=n.getMaxPrecision(p.precision),$!==p.precision&&qe("WebGLProgram.getParameters:",p.precision,"not supported, using",$,"instead."));let ae=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,fe=ae!==void 0?ae.length:0,Ee=0;O.morphAttributes.position!==void 0&&(Ee=1),O.morphAttributes.normal!==void 0&&(Ee=2),O.morphAttributes.color!==void 0&&(Ee=3);let ke,te,be,Re;if(ee){let Ie=qn[ee];ke=Ie.vertexShader,te=Ie.fragmentShader}else{ke=p.vertexShader,te=p.fragmentShader;let Ie=a.getVertexShaderStage(p),Qe=a.getFragmentShaderStage(p);a.update(p,Ie,Qe),be=Ie.id,Re=Qe.id}let Ue=i.getRenderTarget(),W=i.state.buffers.depth.getReversed(),ne=C.isInstancedMesh===!0,Se=C.isBatchedMesh===!0,ge=!!p.map,Te=!!p.matcap,le=!!z,V=le&&z.isPMREMTexture===!0,re=!!p.aoMap,oe=!!p.lightMap,ye=!!p.bumpMap&&p.wireframe===!1,pe=!!p.normalMap,Ge=!!p.displacementMap,Fe=!!p.emissiveMap,Ze=!!p.metalnessMap,je=!!p.roughnessMap,it=p.anisotropy>0,k=p.clearcoat>0,_t=p.diffuseRoughness>0,Je=p.dispersion>0,ut=p.retroreflectivity>0,_e=p.iridescence>0,N=p.sheen>0,G=p.transmission>0,K=it&&!!p.anisotropyMap,M=k&&!!p.clearcoatMap,v=k&&!!p.clearcoatNormalMap,B=k&&!!p.clearcoatRoughnessMap,J=_t&&!!p.diffuseRoughnessMap,X=_e&&!!p.iridescenceMap,he=_e&&!!p.iridescenceThicknessMap,me=N&&!!p.sheenColorMap,ie=N&&!!p.sheenRoughnessMap,se=!!p.specularMap,de=!!p.specularColorMap,De=!!p.specularIntensityMap,L=G&&!!p.transmissionMap,j=G&&!!p.thicknessMap,ce=!!p.gradientMap,xe=!!p.alphaMap,Ae=p.alphaTest>0,Ce=!!p.alphaHash,We=!!p.extensions,ue=Gn;p.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(ue=i.toneMapping);let Ke=V?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Be={shaderID:ee,shaderType:p.type,shaderName:p.name,vertexShader:ke,fragmentShader:te,defines:p.defines,customVertexShaderID:be,customFragmentShaderID:Re,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:$,batching:Se,batchingColor:Se&&C._colorsTexture!==null,instancing:ne,instancingColor:ne&&C.instanceColor!==null,instancingMorph:ne&&C.morphTexture!==null,outputColorSpace:Ue===null?i.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:ge,matcap:Te,envMap:le,envMapMode:le&&z.mapping,envMapPMREM:V,envMapMaxLod:V?Ke.length-1:null,envMapSize:V?Ke[0].width:null,aoMap:re,lightMap:oe,bumpMap:ye,normalMap:pe,displacementMap:Ge,emissiveMap:Fe,normalMapObjectSpace:pe&&p.normalMapType===xd,normalMapTangentSpace:pe&&p.normalMapType===$r,packedNormalMap:pe&&p.normalMapType===$r&&qb(p.normalMap.format),metalnessMap:Ze,roughnessMap:je,anisotropy:it,anisotropyMap:K,clearcoat:k,clearcoatMap:M,clearcoatNormalMap:v,clearcoatRoughnessMap:B,diffuseRoughness:_t,diffuseRoughnessMap:J,dispersion:Je,retroreflection:ut,iridescence:_e,iridescenceMap:X,iridescenceThicknessMap:he,sheen:N,sheenColorMap:me,sheenRoughnessMap:ie,specularMap:se,specularColorMap:de,specularIntensityMap:De,transmission:G,transmissionMap:L,thicknessMap:j,gradientMap:ce,opaque:p.transparent===!1&&p.blending===Ds&&p.alphaToCoverage===!1,alphaMap:xe,alphaTest:Ae,alphaHash:Ce,combine:p.combine,mapUv:ge&&f(p.map.channel),aoMapUv:re&&f(p.aoMap.channel),lightMapUv:oe&&f(p.lightMap.channel),bumpMapUv:ye&&f(p.bumpMap.channel),normalMapUv:pe&&f(p.normalMap.channel),displacementMapUv:Ge&&f(p.displacementMap.channel),emissiveMapUv:Fe&&f(p.emissiveMap.channel),metalnessMapUv:Ze&&f(p.metalnessMap.channel),roughnessMapUv:je&&f(p.roughnessMap.channel),anisotropyMapUv:K&&f(p.anisotropyMap.channel),clearcoatMapUv:M&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:X&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:me&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:ie&&f(p.sheenRoughnessMap.channel),specularMapUv:se&&f(p.specularMap.channel),specularColorMapUv:de&&f(p.specularColorMap.channel),specularIntensityMapUv:De&&f(p.specularIntensityMap.channel),transmissionMapUv:L&&f(p.transmissionMap.channel),thicknessMapUv:j&&f(p.thicknessMap.channel),alphaMapUv:xe&&f(p.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(pe||it),vertexNormals:!!O.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!O.attributes.uv&&(ge||xe),fog:!!P,useFog:p.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||O.attributes.normal===void 0&&pe===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:W,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Ee,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:ge&&p.map.isVideoTexture===!0&&rt.getTransfer(p.map.colorSpace)===ct,decodeVideoTextureEmissive:Fe&&p.emissiveMap.isVideoTexture===!0&&rt.getTransfer(p.emissiveMap.colorSpace)===ct,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===fn,flipSided:p.side===kt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:We&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&p.extensions.multiDraw===!0||Se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function b(p){let _=[];if(p.shaderID?_.push(p.shaderID):(_.push(p.customVertexShaderID),_.push(p.customFragmentShaderID)),p.defines!==void 0)for(let A in p.defines)_.push(A),_.push(p.defines[A]);return p.isRawShaderMaterial===!1&&(m(_,p),g(_,p)),_.push(p.customProgramCacheKey),_.join()}function m(p,_){p.push(_.precision),p.push(_.outputColorSpace),p.push(_.envMapMode),p.push(_.envMapPMREM),p.push(_.envMapMaxLod),p.push(_.envMapSize),p.push(_.mapUv),p.push(_.alphaMapUv),p.push(_.lightMapUv),p.push(_.aoMapUv),p.push(_.bumpMapUv),p.push(_.normalMapUv),p.push(_.displacementMapUv),p.push(_.emissiveMapUv),p.push(_.metalnessMapUv),p.push(_.roughnessMapUv),p.push(_.anisotropyMapUv),p.push(_.clearcoatMapUv),p.push(_.clearcoatNormalMapUv),p.push(_.clearcoatRoughnessMapUv),p.push(_.diffuseRoughnessMapUv),p.push(_.iridescenceMapUv),p.push(_.iridescenceThicknessMapUv),p.push(_.sheenColorMapUv),p.push(_.sheenRoughnessMapUv),p.push(_.specularMapUv),p.push(_.specularColorMapUv),p.push(_.specularIntensityMapUv),p.push(_.transmissionMapUv),p.push(_.thicknessMapUv),p.push(_.combine),p.push(_.fogExp2),p.push(_.sizeAttenuation),p.push(_.morphTargetsCount),p.push(_.numSunLights),p.push(_.numDirLights),p.push(_.numPointLights),p.push(_.numSpotLights),p.push(_.numSpotLightMaps),p.push(_.numHemiLights),p.push(_.numRectAreaLights),p.push(_.numSunLightShadows),p.push(_.numDirLightShadows),p.push(_.numPointLightShadows),p.push(_.numSpotLightShadows),p.push(_.numSpotLightShadowsWithMaps),p.push(_.numLightProbeGrids),p.push(_.shadowMapType),p.push(_.toneMapping),p.push(_.numClippingPlanes),p.push(_.numClipIntersection),p.push(_.depthPacking)}function g(p,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function y(p){let _=d[p.type],A;if(_){let E=qn[_];A=Nd.clone(E.uniforms)}else A=p.uniforms;return A}function R(p,_){let A=h.get(_);return A!==void 0?++A.usedTimes:(A=new Vb(i,_,p,s),c.push(A),h.set(_,A)),A}function S(p){if(--p.usedTimes===0){let _=c.indexOf(p);c[_]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function I(p){a.remove(p)}function T(){a.dispose()}return{getParameters:x,getProgramCacheKey:b,getUniforms:y,acquireProgram:R,releaseProgram:S,releaseShaderCache:I,programs:c,dispose:T}}function Xb(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Yb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ef(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function tf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,x,b,m,g){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:x,materialVariant:o(d),groupOrder:b,renderOrder:d.renderOrder,z:m,group:g},i[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=x,y.materialVariant=o(d),y.groupOrder=b,y.renderOrder=d.renderOrder,y.z=m,y.group=g),e++,y}function l(d,f,x,b,m,g,y){y.reversedDepth===!0&&(m=-m);let R=a(d,f,x,b,m,g);x.transmission>0?n.push(R):x.transparent===!0?s.push(R):t.push(R)}function c(d,f,x,b,m,g){let y=a(d,f,x,b,m,g);x.transmission>0?n.unshift(y):x.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,f){t.length>1&&t.sort(d||Yb),n.length>1&&n.sort(f||ef),s.length>1&&s.sort(f||ef)}function u(){for(let d=e,f=i.length;d<f;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Zb(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new tf,i.set(n,[o])):s>=r.length?(o=new tf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Jb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Xe};break;case"SpotLight":t={position:new F,direction:new F,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Kb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var jb=0;function Qb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function e1(i){let e=new Jb,t=Kb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new ht,o=new ht;function a(c){let h=0,u=0,d=0,f=0,x=0,b=0,m=0,g=0,y=0,R=0,S=0,I=0,T=0,p=0,_=0,A=0;c.sort(Qb);for(let C=0,D=c.length;C<D;C++){let P=c[C],O=P.color,H=P.intensity,Y=P.distance,z=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ti?z=P.shadow.map.texture:z=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=O.r*H,u+=O.g*H,d+=O.b*H;else if(P.isSunLight){let ee=e.get(P);if(ee.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,ae=t.get(P);ae.shadowIntensity=$.intensity,ae.shadowBias=$.bias,ae.shadowNormalBias=$.normalBias,ae.shadowRadius=$.radius,ae.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[x]=ae,n.sunShadowMap[x]=z;let fe=$.getViewportCount();for(let Ee=0;Ee<fe;Ee++)n.sunShadowMatrix[b+Ee]=$.getMatrix(Ee),n.sunShadowCascade[b+Ee]=$._cascadeData[Ee];b+=fe,x++}n.sun[f]=ee,f++}else if(P.isDirectionalLight){let ee=e.get(P);if(ee.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,ae=t.get(P);ae.shadowIntensity=$.intensity,ae.shadowBias=$.bias,ae.shadowNormalBias=$.normalBias,ae.shadowRadius=$.radius,ae.shadowMapSize=$.mapSize,n.directionalShadow[m]=ae,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=P.shadow.matrix,I++}n.directional[m]=ee,m++}else if(P.isSpotLight){let ee=e.get(P);ee.position.setFromMatrixPosition(P.matrixWorld),ee.color.copy(O).multiplyScalar(H),ee.distance=Y,ee.coneCos=Math.cos(P.angle),ee.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),ee.decay=P.decay,n.spot[y]=ee;let $=P.shadow;if(P.map&&(n.spotLightMap[_]=P.map,_++,$.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[y]=$.matrix,P.castShadow){let ae=t.get(P);ae.shadowIntensity=$.intensity,ae.shadowBias=$.bias,ae.shadowNormalBias=$.normalBias,ae.shadowRadius=$.radius,ae.shadowMapSize=$.mapSize,n.spotShadow[y]=ae,n.spotShadowMap[y]=z,p++}y++}else if(P.isRectAreaLight){let ee=e.get(P);ee.color.copy(O).multiplyScalar(H),ee.halfWidth.set(P.width*.5,0,0),ee.halfHeight.set(0,P.height*.5,0),n.rectArea[R]=ee,R++}else if(P.isPointLight){let ee=e.get(P);if(ee.color.copy(P.color).multiplyScalar(P.intensity),ee.distance=P.distance,ee.decay=P.decay,P.castShadow){let $=P.shadow,ae=t.get(P);ae.shadowIntensity=$.intensity,ae.shadowBias=$.bias,ae.shadowNormalBias=$.normalBias,ae.shadowRadius=$.radius,ae.shadowMapSize=$.mapSize,ae.shadowCameraNear=$.camera.near,ae.shadowCameraFar=$.camera.far,n.pointShadow[g]=ae,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=P.shadow.matrix,T++}n.point[g]=ee,g++}else if(P.isHemisphereLight){let ee=e.get(P);ee.skyColor.copy(P.color).multiplyScalar(H),ee.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[S]=ee,S++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.sunLength!==f||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==y||E.rectAreaLength!==R||E.hemiLength!==S||E.numSunShadows!==x||E.numDirectionalShadows!==I||E.numPointShadows!==T||E.numSpotShadows!==p||E.numSpotMaps!==_)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=R,n.point.length=g,n.hemi.length=S,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+_-A,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=A,E.sunLength=f,E.directionalLength=m,E.pointLength=g,E.spotLength=y,E.rectAreaLength=R,E.hemiLength=S,E.numSunShadows=x,E.numDirectionalShadows=I,E.numPointShadows=T,E.numSpotShadows=p,E.numSpotMaps=_,n.version=jb++)}function l(c,h){let u=0,d=0,f=0,x=0,b=0,m=0,g=h.matrixWorldInverse;for(let y=0,R=c.length;y<R;y++){let S=c[y];if(S.isSunLight){let I=n.sun[u];I.direction.setFromMatrixPosition(S.matrixWorld),I.direction.transformDirection(g),u++}else if(S.isDirectionalLight){let I=n.directional[d];I.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(g),d++}else if(S.isSpotLight){let I=n.spot[x];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(g),I.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(g),x++}else if(S.isRectAreaLight){let I=n.rectArea[b];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),I.halfWidth.set(S.width*.5,0,0),I.halfHeight.set(0,S.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),b++}else if(S.isPointLight){let I=n.point[f];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let I=n.hemi[m];I.direction.setFromMatrixPosition(S.matrixWorld),I.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function nf(i){let e=new e1(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function t1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new nf(i),e.set(s,[a])):r>=o.length?(a=new nf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var n1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i1=`uniform sampler2D shadow_pass;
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
}`,s1=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],r1=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],sf=new ht,Xr=new F,Kc=new F;function a1(i,e,t){let n=new _i,s=new ve,r=new ve,o=new mt,a=new ro,l=new ao,c={},h=t.maxTextureSize,u={[Si]:kt,[kt]:Si,[fn]:fn},d=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:n1,fragmentShader:i1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Vt;x.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new wt(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vi;let g=this.type;this.render=function(T,p,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Yu&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vi);let A=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Wi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=g!==this.type;P&&p.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(H=>H.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,H=T.length;O<H;O++){let Y=T[O],z=Y.shadow;if(z===void 0){qe("WebGLShadowMap:",Y,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let ee=z.getFrameExtents();s.multiply(ee),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,z.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=$,z.map===null||P===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ls){if(Y.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new an(s.x,s.y,{format:Ti,type:Tn,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),z.map.texture.name=Y.name+".shadowMap",z.map.depthTexture=new si(s.x,s.y,cn),z.map.depthTexture.name=Y.name+".shadowMapDepth",z.map.depthTexture.format=zn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=yt,z.map.depthTexture.magFilter=yt}else Y.isPointLight?(z.map=new Zr(s.x),z.map.depthTexture=new gr(s.x,En)):(z.map=new an(s.x,s.y),z.map.depthTexture=new si(s.x,s.y,En)),z.map.depthTexture.name=Y.name+".shadowMap",z.map.depthTexture.format=zn,this.type===Vi?(z.map.depthTexture.compareFunction=$?Bc:Oc,z.map.depthTexture.minFilter=Xt,z.map.depthTexture.magFilter=Xt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=yt,z.map.depthTexture.magFilter=yt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let ae=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();Y.isPointLight!==!0&&z.updateMatrices(Y,_);let fe=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:_.layers;for(let Ee=0;Ee<ae;Ee++){let ke=z.getCamera(Ee);if(Y.isPointLight){let te=z.camera,be=z.matrix,Re=Y.distance||te.far;Re!==te.far&&(te.far=Re,te.updateProjectionMatrix()),Xr.setFromMatrixPosition(Y.matrixWorld),te.position.copy(Xr),Kc.copy(te.position),Kc.add(s1[Ee]),te.up.copy(r1[Ee]),te.lookAt(Kc),te.updateMatrixWorld(),be.makeTranslation(-Xr.x,-Xr.y,-Xr.z),sf.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),z._frustum.setFromProjectionMatrix(sf,te.coordinateSystem,te.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Ee),i.clear();else{Ee===0&&(i.setRenderTarget(z.map),i.clear());let te=z.getViewport(Ee);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),D.viewport(o)}n=z.getFrustum(Ee),S(p,_,ke,Y,fe,this.type)}z.isPointLightShadow!==!0&&this.type===Ls&&y(z,_),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(A,E,C)};function y(T,p){let _=e.update(b);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new an(s.x,s.y,{format:Ti,type:Tn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(p,null,_,d,b,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(p,null,_,f,b,null)}function R(T,p,_,A){let E=null,C=_.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)E=C;else if(E=_.isPointLight===!0?l:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let D=E.uuid,P=p.uuid,O=c[D];O===void 0&&(O={},c[D]=O);let H=O[P];H===void 0&&(H=E.clone(),O[P]=H,p.addEventListener("dispose",I)),E=H}if(E.visible=p.visible,E.wireframe=p.wireframe,A===Ls?E.side=p.shadowSide!==null?p.shadowSide:p.side:E.side=p.shadowSide!==null?p.shadowSide:u[p.side],E.alphaMap=p.alphaMap,E.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,E.map=p.map,E.clipShadows=p.clipShadows,E.clippingPlanes=p.clippingPlanes,E.clipIntersection=p.clipIntersection,E.displacementMap=p.displacementMap,E.displacementScale=p.displacementScale,E.displacementBias=p.displacementBias,E.wireframeLinewidth=p.wireframeLinewidth,E.linewidth=p.linewidth,_.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=i.properties.get(E);D.light=_}return E}function S(T,p,_,A,E,C){if(T.visible===!1)return;if(T.layers.test(E)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&C===Ls)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,T.matrixWorld);let O=e.update(T),H=T.material;if(Array.isArray(H)){let Y=O.groups;for(let z=0,ee=Y.length;z<ee;z++){let $=Y[z],ae=H[$.materialIndex];if(ae&&ae.visible){let fe=R(T,ae,A,C);T.onBeforeShadow(i,T,p,_,O,fe,$),i.renderBufferDirect(_,null,O,fe,T,$),T.onAfterShadow(i,T,p,_,O,fe,$)}}}else if(H.visible){let Y=R(T,H,A,C);T.onBeforeShadow(i,T,p,_,O,Y,null),i.renderBufferDirect(_,null,O,Y,T,null),T.onAfterShadow(i,T,p,_,O,Y,null)}}let P=T.children;for(let O=0,H=P.length;O<H;O++)S(P[O],p,_,A,E,C)}function I(T){T.target.removeEventListener("dispose",I);for(let _ in c){let A=c[_],E=T.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function o1(i,e){function t(){let L=!1,j=new mt,ce=null,xe=new mt(0,0,0,0);return{setMask:function(Ae){ce!==Ae&&!L&&(i.colorMask(Ae,Ae,Ae,Ae),ce=Ae)},setLocked:function(Ae){L=Ae},setClear:function(Ae,Ce,We,ue,Ke){Ke===!0&&(Ae*=ue,Ce*=ue,We*=ue),j.set(Ae,Ce,We,ue),xe.equals(j)===!1&&(i.clearColor(Ae,Ce,We,ue),xe.copy(j))},reset:function(){L=!1,ce=null,xe.set(-1,0,0,0)}}}function n(){let L=!1,j=!1,ce=null,xe=null,Ae=null;return{setReversed:function(Ce){if(j!==Ce){let We=e.get("EXT_clip_control");Ce?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),j=Ce;let ue=Ae;Ae=null,this.setClear(ue)}},getReversed:function(){return j},setTest:function(Ce){Ce?W(i.DEPTH_TEST):ne(i.DEPTH_TEST)},setMask:function(Ce){ce!==Ce&&!L&&(i.depthMask(Ce),ce=Ce)},setFunc:function(Ce){if(j&&(Ce=Rd[Ce]),xe!==Ce){switch(Ce){case Oa:i.depthFunc(i.NEVER);break;case Ba:i.depthFunc(i.ALWAYS);break;case Ha:i.depthFunc(i.LESS);break;case xs:i.depthFunc(i.LEQUAL);break;case Ga:i.depthFunc(i.EQUAL);break;case Va:i.depthFunc(i.GEQUAL);break;case Wa:i.depthFunc(i.GREATER);break;case qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=Ce}},setLocked:function(Ce){L=Ce},setClear:function(Ce){Ae!==Ce&&(Ae=Ce,j&&(Ce=1-Ce),i.clearDepth(Ce))},reset:function(){L=!1,ce=null,xe=null,Ae=null,j=!1}}}function s(){let L=!1,j=null,ce=null,xe=null,Ae=null,Ce=null,We=null,ue=null,Ke=null;return{setTest:function(Be){L||(Be?W(i.STENCIL_TEST):ne(i.STENCIL_TEST))},setMask:function(Be){j!==Be&&!L&&(i.stencilMask(Be),j=Be)},setFunc:function(Be,Ie,Qe){(ce!==Be||xe!==Ie||Ae!==Qe)&&(i.stencilFunc(Be,Ie,Qe),ce=Be,xe=Ie,Ae=Qe)},setOp:function(Be,Ie,Qe){(Ce!==Be||We!==Ie||ue!==Qe)&&(i.stencilOp(Be,Ie,Qe),Ce=Be,We=Ie,ue=Qe)},setLocked:function(Be){L=Be},setClear:function(Be){Ke!==Be&&(i.clearStencil(Be),Ke=Be)},reset:function(){L=!1,j=null,ce=null,xe=null,Ae=null,Ce=null,We=null,ue=null,Ke=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,x=[],b=null,m=!1,g=null,y=null,R=null,S=null,I=null,T=null,p=null,_=new Xe(0,0,0),A=0,E=!1,C=null,D=null,P=null,O=null,H=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ee=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec($)[1]),z=ee>=1):$.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),z=ee>=2);let ae=null,fe={},Ee=i.getParameter(i.SCISSOR_BOX),ke=i.getParameter(i.VIEWPORT),te=new mt().fromArray(Ee),be=new mt().fromArray(ke);function Re(L,j,ce,xe){let Ae=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(L,Ce),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<ce;We++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(j+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Ce}let Ue={};Ue[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),Ue[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ue[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(i.DEPTH_TEST),o.setFunc(xs),pe(!1),Ge(vc),W(i.CULL_FACE),oe(Wi);function W(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function ne(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Se(L,j){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===j&&d[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),d[i.DRAW_FRAMEBUFFER]=j,d[i.READ_FRAMEBUFFER]=j,!0):d[L]===j?!1:(i.bindFramebuffer(L,j),d[L]=j,!0)}function ge(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function Te(L,j){let ce=x,xe=!1;if(L){ce=f.get(j),ce===void 0&&(ce=[],f.set(j,ce));let Ae=L.textures;if(ce.length!==Ae.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,We=Ae.length;Ce<We;Ce++)ce[Ce]=i.COLOR_ATTACHMENT0+Ce;ce.length=Ae.length,xe=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,xe=!0);xe&&i.drawBuffers(ce)}function le(L){return b!==L?(i.useProgram(L),b=L,!0):!1}let V={[qi]:i.FUNC_ADD,[Ju]:i.FUNC_SUBTRACT,[Ku]:i.FUNC_REVERSE_SUBTRACT};V[ju]=i.MIN,V[Qu]=i.MAX;let re={[ed]:i.ZERO,[td]:i.ONE,[nd]:i.SRC_COLOR,[wc]:i.SRC_ALPHA,[ld]:i.SRC_ALPHA_SATURATE,[ad]:i.DST_COLOR,[sd]:i.DST_ALPHA,[id]:i.ONE_MINUS_SRC_COLOR,[Sc]:i.ONE_MINUS_SRC_ALPHA,[od]:i.ONE_MINUS_DST_COLOR,[rd]:i.ONE_MINUS_DST_ALPHA,[cd]:i.CONSTANT_COLOR,[hd]:i.ONE_MINUS_CONSTANT_COLOR,[ud]:i.CONSTANT_ALPHA,[dd]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(L,j,ce,xe,Ae,Ce,We,ue,Ke,Be){if(L===Wi){m===!0&&(ne(i.BLEND),m=!1);return}if(m===!1&&(W(i.BLEND),m=!0),L!==Zu){if(L!==g||Be!==E){if((y!==qi||I!==qi)&&(i.blendEquation(i.FUNC_ADD),y=qi,I=qi),Be)switch(L){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ns:i.blendFunc(i.ONE,i.ONE);break;case yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",L);break}else switch(L){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yc:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mc:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",L);break}R=null,S=null,T=null,p=null,_.set(0,0,0),A=0,g=L,E=Be}return}Ae=Ae||j,Ce=Ce||ce,We=We||xe,(j!==y||Ae!==I)&&(i.blendEquationSeparate(V[j],V[Ae]),y=j,I=Ae),(ce!==R||xe!==S||Ce!==T||We!==p)&&(i.blendFuncSeparate(re[ce],re[xe],re[Ce],re[We]),R=ce,S=xe,T=Ce,p=We),(ue.equals(_)===!1||Ke!==A)&&(i.blendColor(ue.r,ue.g,ue.b,Ke),_.copy(ue),A=Ke),g=L,E=!1}function ye(L,j){L.side===fn?ne(i.CULL_FACE):W(i.CULL_FACE);let ce=L.side===kt;j&&(ce=!ce),pe(ce),L.blending===Ds&&L.transparent===!1?oe(Wi):oe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let xe=L.stencilWrite;a.setTest(xe),xe&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ze(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(L){C!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),C=L)}function Ge(L){L!==$u?(W(i.CULL_FACE),L!==D&&(L===vc?i.cullFace(i.BACK):L===Xu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ne(i.CULL_FACE),D=L}function Fe(L){L!==P&&(z&&i.lineWidth(L),P=L)}function Ze(L,j,ce){L?(W(i.POLYGON_OFFSET_FILL),(O!==j||H!==ce)&&(O=j,H=ce,o.getReversed()&&(j=-j,ce=-ce),i.polygonOffset(j,ce))):ne(i.POLYGON_OFFSET_FILL)}function je(L){L?W(i.SCISSOR_TEST):ne(i.SCISSOR_TEST)}function it(L){L===void 0&&(L=i.TEXTURE0+Y-1),ae!==L&&(i.activeTexture(L),ae=L)}function k(L,j,ce){ce===void 0&&(ae===null?ce=i.TEXTURE0+Y-1:ce=ae);let xe=fe[ce];xe===void 0&&(xe={type:void 0,texture:void 0},fe[ce]=xe),(xe.type!==L||xe.texture!==j)&&(ae!==ce&&(i.activeTexture(ce),ae=ce),i.bindTexture(L,j||Ue[L]),xe.type=L,xe.texture=j)}function _t(){let L=fe[ae];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Je(){try{i.compressedTexImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function ut(){try{i.compressedTexImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function _e(){try{i.texSubImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function N(){try{i.texSubImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function G(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function K(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function M(){try{i.texStorage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function v(){try{i.texStorage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function B(){try{i.texImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function J(){try{i.texImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function X(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function he(L,j){u[L]!==j&&(i.pixelStorei(L,j),u[L]=j)}function me(L){te.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),te.copy(L))}function ie(L){be.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),be.copy(L))}function se(L,j){let ce=c.get(j);ce===void 0&&(ce=new WeakMap,c.set(j,ce));let xe=ce.get(L);xe===void 0&&(xe=i.getUniformBlockIndex(j,L.name),i.uniformBlockBinding(j,xe,xe),ce.set(L,xe))}function de(L,j,ce){let Ae=c.get(j).get(L);l[Ae]!==ce&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ae,ce),l[Ae]=ce)}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ae=null,fe={},d={},l={},f=new WeakMap,x=[],b=null,m=!1,g=null,y=null,R=null,S=null,I=null,T=null,p=null,_=new Xe(0,0,0),A=0,E=!1,C=null,D=null,P=null,O=null,H=null,te.set(0,0,i.canvas.width,i.canvas.height),be.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:W,disable:ne,bindFramebuffer:Se,getBoundFramebuffer:ge,drawBuffers:Te,useProgram:le,setBlending:oe,setMaterial:ye,setFlipSided:pe,setCullFace:Ge,setLineWidth:Fe,setPolygonOffset:Ze,setScissorTest:je,activeTexture:it,bindTexture:k,unbindTexture:_t,compressedTexImage2D:Je,compressedTexImage3D:ut,texImage2D:B,texImage3D:J,pixelStorei:he,getParameter:X,updateUBOMapping:se,uniformBlockBinding:de,texStorage2D:M,texStorage3D:v,texSubImage2D:_e,texSubImage3D:N,compressedTexSubImage2D:G,compressedTexSubImage3D:K,scissor:me,viewport:ie,reset:De}}function l1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,h=new WeakMap,u=new Set,d,f=new WeakMap,x=new Set,b=new FinalizationRegistry(M=>x.delete(M)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(M,v){return m?new OffscreenCanvas(M,v):or("canvas")}function y(M,v,B){let J=1,X=K(M);if((X.width>B||X.height>B)&&(J=B/Math.max(X.width,X.height)),J<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let he=Math.floor(J*X.width),me=Math.floor(J*X.height);d===void 0&&(d=g(he,me));let ie=v?g(he,me):d;return ie.width=he,ie.height=me,ie.getContext("2d").drawImage(M,0,0,he,me),qe("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+he+"x"+me+")."),ie}else return"data"in M&&qe("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),M;return M}function R(M){return M.type===cn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:M.generateMipmaps}function S(M){i.generateMipmap(M)}function I(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(M,v,B,J,X,he=!1){if(M!==null){if(i[M]!==void 0)return i[M];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let me;J&&(me=e.get("EXT_texture_norm16"),me||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=v;if(v===i.RED&&(B===i.FLOAT&&(ie=i.R32F),B===i.HALF_FLOAT&&(ie=i.R16F),B===i.UNSIGNED_BYTE&&(ie=i.R8),B===i.UNSIGNED_SHORT&&me&&(ie=me.R16_EXT),B===i.SHORT&&me&&(ie=me.R16_SNORM_EXT)),v===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(ie=i.R8UI),B===i.UNSIGNED_SHORT&&(ie=i.R16UI),B===i.UNSIGNED_INT&&(ie=i.R32UI),B===i.BYTE&&(ie=i.R8I),B===i.SHORT&&(ie=i.R16I),B===i.INT&&(ie=i.R32I)),v===i.RG&&(B===i.FLOAT&&(ie=i.RG32F),B===i.HALF_FLOAT&&(ie=i.RG16F),B===i.UNSIGNED_BYTE&&(ie=i.RG8),B===i.UNSIGNED_SHORT&&me&&(ie=me.RG16_EXT),B===i.SHORT&&me&&(ie=me.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(ie=i.RG8UI),B===i.UNSIGNED_SHORT&&(ie=i.RG16UI),B===i.UNSIGNED_INT&&(ie=i.RG32UI),B===i.BYTE&&(ie=i.RG8I),B===i.SHORT&&(ie=i.RG16I),B===i.INT&&(ie=i.RG32I)),v===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),B===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),B===i.UNSIGNED_INT&&(ie=i.RGB32UI),B===i.BYTE&&(ie=i.RGB8I),B===i.SHORT&&(ie=i.RGB16I),B===i.INT&&(ie=i.RGB32I)),v===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),B===i.UNSIGNED_INT&&(ie=i.RGBA32UI),B===i.BYTE&&(ie=i.RGBA8I),B===i.SHORT&&(ie=i.RGBA16I),B===i.INT&&(ie=i.RGBA32I)),v===i.RGB&&(B===i.UNSIGNED_SHORT&&me&&(ie=me.RGB16_EXT),B===i.SHORT&&me&&(ie=me.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),v===i.RGBA){let se=he?ar:rt.getTransfer(X);B===i.FLOAT&&(ie=i.RGBA32F),B===i.HALF_FLOAT&&(ie=i.RGBA16F),B===i.UNSIGNED_BYTE&&(ie=se===ct?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&me&&(ie=me.RGBA16_EXT),B===i.SHORT&&me&&(ie=me.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function p(M,v){let B;return M?v===null||v===En||v===Xi?B=i.DEPTH24_STENCIL8:v===cn?B=i.DEPTH32F_STENCIL8:v===zs&&(B=i.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===En||v===Xi?B=i.DEPTH_COMPONENT24:v===cn?B=i.DEPTH_COMPONENT32F:v===zs&&(B=i.DEPTH_COMPONENT16),B}function _(M,v){return R(M)===!0||M.isFramebufferTexture&&M.minFilter!==yt&&M.minFilter!==Xt?Math.log2(Math.max(v.width,v.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?v.mipmaps.length:1}function A(M){let v=new WeakRef(M);n.get(M).__ref=v,x.add(v),b.register(M,v,v)}function E(M){let v=n.get(M).__ref;v!==void 0&&(x.delete(v),b.unregister(v))}function C(M){P(M.target)}function D(M){O(M.target)}function P(M){M.removeEventListener("dispose",C),E(M),Y(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&u.delete(M)}function O(M){M.removeEventListener("dispose",D),E(M),ee(M)}function H(){for(let M of x){let v=M.deref();v!==void 0&&(v.isRenderTarget===!0?O(v):P(v))}x.clear(),u.clear()}function Y(M){let v=n.get(M);if(v.__webglInit===void 0)return;let B=M.source,J=f.get(B);if(J){let X=J[v.__cacheKey];X.usedTimes--,X.usedTimes===0&&z(M),Object.keys(J).length===0&&f.delete(B)}n.remove(M)}function z(M){let v=n.get(M);i.deleteTexture(v.__webglTexture);let B=M.source,J=f.get(B);delete J[v.__cacheKey],o.memory.textures--}function ee(M){let v=n.get(M);v.__depthDisposeCallback&&v.__depthDisposeCallback();let B=M.depthTexture;if(B&&B.renderTarget===M&&P(B),M.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(v.__webglFramebuffer[X]))for(let he=0;he<v.__webglFramebuffer[X].length;he++)i.deleteFramebuffer(v.__webglFramebuffer[X][he]);else i.deleteFramebuffer(v.__webglFramebuffer[X]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[X])}else{if(Array.isArray(v.__webglFramebuffer))for(let X=0;X<v.__webglFramebuffer.length;X++)i.deleteFramebuffer(v.__webglFramebuffer[X]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let X=0;X<v.__webglColorRenderbuffer.length;X++)v.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[X]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let J=M.textures;for(let X=0,he=J.length;X<he;X++){let me=n.get(J[X]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),o.memory.textures--),n.remove(J[X])}n.remove(M)}let $=0;function ae(){$=0}function fe(){return $}function Ee(M){$=M}function ke(){let M=$;return M>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,M}function te(M){let v=[];return v.push(M.wrapS),v.push(M.wrapT),v.push(M.wrapR||0),v.push(M.magFilter),v.push(M.minFilter),v.push(M.anisotropy),v.push(M.internalFormat),v.push(M.format),v.push(M.type),v.push(M.generateMipmaps),v.push(M.mipmapsAutoUpdate),v.push(M.premultiplyAlpha),v.push(M.flipY),v.push(M.unpackAlignment),v.push(M.colorSpace),v.join()}function be(M,v){let B=n.get(M);if(M.isVideoTexture&&N(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&B.__version!==M.version){let J=M.image;if(J===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(B,M,v);return}}else M.isExternalTexture&&(B.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+v)}function Re(M,v){let B=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&B.__version!==M.version){oe(B,M,v);return}else M.isExternalTexture&&(B.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+v)}function Ue(M,v){let B=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&B.__version!==M.version){oe(B,M,v);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+v)}function W(M,v){let B=n.get(M);if(M.version>0&&B.__version!==M.version){ye(B,M,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+v)}let ne={[Ui]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[$a]:i.MIRRORED_REPEAT},Se={[yt]:i.NEAREST,[vo]:i.NEAREST_MIPMAP_NEAREST,[Lc]:i.NEAREST_MIPMAP_LINEAR,[Xt]:i.LINEAR,[md]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},ge={[_d]:i.NEVER,[Hc]:i.ALWAYS,[vd]:i.LESS,[Oc]:i.LEQUAL,[yd]:i.EQUAL,[Bc]:i.GEQUAL,[Md]:i.GREATER,[wd]:i.NOTEQUAL};function Te(M,v){let B=v.magFilter,J=v.minFilter;if(v.type===cn&&v.format!==zn&&v.format!==Vn&&e.has("OES_texture_float_linear")===!1&&((B!==yt||J!==yt&&J!==vo)&&dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=yt,J=J!==yt&&J!==Xt&&v.mipmaps.length>0?vo:yt),i.texParameteri(M,i.TEXTURE_WRAP_S,ne[v.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,ne[v.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,ne[v.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,Se[B]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,Se[J]),v.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,ge[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===yt||v.minFilter!==Lc&&v.minFilter!==$i||v.type===cn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(M,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function le(M,v){let B=!1;M.__webglInit===void 0&&(M.__webglInit=!0,v.addEventListener("dispose",C),A(v));let J=v.source,X=f.get(J);X===void 0&&(X={},f.set(J,X));let he=te(v);if(he!==M.__cacheKey){X[he]===void 0&&(X[he]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),X[he].usedTimes++;let me=X[M.__cacheKey];me!==void 0&&(X[M.__cacheKey].usedTimes--,me.usedTimes===0&&z(v)),M.__cacheKey=he,M.__webglTexture=X[he].texture}return B}function V(M,v,B){return Math.floor(Math.floor(M/B)/v)}function re(M,v,B,J){let he=M.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,B,J,v.data);else{he.sort((De,L)=>De.start-L.start);let me=0;for(let De=1;De<he.length;De++){let L=he[me],j=he[De],ce=L.start+L.count,xe=V(j.start,v.width,4),Ae=V(L.start,v.width,4);j.start<=ce+1&&xe===Ae&&V(j.start+j.count-1,v.width,4)===xe?L.count=Math.max(L.count,j.start+j.count-L.start):(++me,he[me]=j)}he.length=me+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),de=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let De=0,L=he.length;De<L;De++){let j=he[De],ce=Math.floor(j.start/4),xe=Math.ceil(j.count/4),Ae=ce%v.width,Ce=Math.floor(ce/v.width),We=xe,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(i.TEXTURE_2D,0,Ae,Ce,We,ue,B,J,v.data)}M.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,de)}}function oe(M,v,B){let J=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(J=i.TEXTURE_3D);let X=le(M,v),he=v.source;t.bindTexture(J,M.__webglTexture,i.TEXTURE0+B);let me=n.get(he);if(he.version!==me.__version||X===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ue=rt.getPrimaries(rt.workingColorSpace),Ke=v.colorSpace===Rn?null:rt.getPrimaries(v.colorSpace),Be=v.colorSpace===Rn||ue===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let se=y(v.image,!1,s.maxTextureSize);se=G(v,se);let de=r.convert(v.format,v.colorSpace),De=r.convert(v.type),L=T(v.internalFormat,de,De,v.normalized,v.colorSpace,v.isVideoTexture);Te(J,v);let j,ce=v.mipmaps,xe=v.isVideoTexture!==!0,Ae=me.__version===void 0||X===!0,Ce=he.dataReady,We=_(v,se);if(v.isDepthTexture)L=p(v.format===Vn,v.type),Ae&&(xe?t.texStorage2D(i.TEXTURE_2D,1,L,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,L,se.width,se.height,0,de,De,null));else if(v.isDataTexture)if(ce.length>0){xe&&Ae&&t.texStorage2D(i.TEXTURE_2D,We,L,ce[0].width,ce[0].height);for(let ue=0,Ke=ce.length;ue<Ke;ue++)j=ce[ue],xe?Ce&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,j.width,j.height,de,De,j.data):t.texImage2D(i.TEXTURE_2D,ue,L,j.width,j.height,0,de,De,j.data);v.generateMipmaps=!1}else xe?(Ae&&t.texStorage2D(i.TEXTURE_2D,We,L,se.width,se.height),Ce&&re(v,se,de,De)):t.texImage2D(i.TEXTURE_2D,0,L,se.width,se.height,0,de,De,se.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){xe&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,L,ce[0].width,ce[0].height,se.depth);for(let ue=0,Ke=ce.length;ue<Ke;ue++)if(j=ce[ue],v.format!==An)if(de!==null)if(xe){if(Ce)if(v.layerUpdates.size>0){let Be=Zc(j.width,j.height,v.format,v.type);for(let Ie of v.layerUpdates){let Qe=j.data.subarray(Ie*Be/j.data.BYTES_PER_ELEMENT,(Ie+1)*Be/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Ie,j.width,j.height,1,de,Qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,j.width,j.height,se.depth,de,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,L,j.width,j.height,se.depth,0,j.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,j.width,j.height,se.depth,de,De,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,L,j.width,j.height,se.depth,0,de,De,j.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{xe&&Ae&&t.texStorage2D(i.TEXTURE_2D,We,L,ce[0].width,ce[0].height);for(let ue=0,Ke=ce.length;ue<Ke;ue++)j=ce[ue],v.format!==An?de!==null?xe?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,j.width,j.height,de,j.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,L,j.width,j.height,0,j.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Ce&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,j.width,j.height,de,De,j.data):t.texImage2D(i.TEXTURE_2D,ue,L,j.width,j.height,0,de,De,j.data)}else if(v.isDataArrayTexture)if(xe){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,L,se.width,se.height,se.depth),Ce)if(v.layerUpdates.size>0){let ue=Zc(se.width,se.height,v.format,v.type);for(let Ke of v.layerUpdates){let Be=se.data.subarray(Ke*ue/se.data.BYTES_PER_ELEMENT,(Ke+1)*ue/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,se.width,se.height,1,de,De,Be)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,de,De,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,se.width,se.height,se.depth,0,de,De,se.data);else if(v.isData3DTexture)xe?(Ae&&t.texStorage3D(i.TEXTURE_3D,We,L,se.width,se.height,se.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,de,De,se.data)):t.texImage3D(i.TEXTURE_3D,0,L,se.width,se.height,se.depth,0,de,De,se.data);else if(v.isFramebufferTexture){if(Ae)if(xe)t.texStorage2D(i.TEXTURE_2D,We,L,se.width,se.height);else{let ue=se.width,Ke=se.height;for(let Be=0;Be<We;Be++)t.texImage2D(i.TEXTURE_2D,Be,L,ue,Ke,0,de,De,null),ue>>=1,Ke>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ue=i.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==ue){ue.appendChild(se),u.add(v),ue.onpaint=Qe=>{let St=Qe.changedElements;for(let mn of u)St.includes(mn.image)&&(mn.needsUpdate=!0)},ue.requestPaint();return}let Ke;try{Ke=ue.getElementImageDefaultSize(se)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;ue.requestPaint();return}let Be=Math.ceil(Ke.width),Ie=Math.ceil(Ke.height);if(Be===0||Ie===0)return;(Ae||M.__width!==Be||M.__height!==Ie)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Be,Ie,0,i.RGBA,i.UNSIGNED_BYTE,null),M.__width=Be,M.__height=Ie),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,se,{width:Be,height:Ie}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ce.length>0){if(xe&&Ae){let ue=K(ce[0]);t.texStorage2D(i.TEXTURE_2D,We,L,ue.width,ue.height)}for(let ue=0,Ke=ce.length;ue<Ke;ue++)j=ce[ue],xe?Ce&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,de,De,j):t.texImage2D(i.TEXTURE_2D,ue,L,de,De,j);v.generateMipmaps=!1}else if(xe){if(Ae){let ue=K(se);t.texStorage2D(i.TEXTURE_2D,We,L,ue.width,ue.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,De,se)}else t.texImage2D(i.TEXTURE_2D,0,L,de,De,se);R(v)&&v.mipmapsAutoUpdate===!0&&S(J),me.__version=he.version,v.onUpdate&&v.onUpdate(v)}M.__version=v.version}function ye(M,v,B){if(v.image.length!==6)return;let J=le(M,v),X=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+B);let he=n.get(X);if(X.version!==he.__version||J===!0){t.activeTexture(i.TEXTURE0+B);let me=rt.getPrimaries(rt.workingColorSpace),ie=v.colorSpace===Rn?null:rt.getPrimaries(v.colorSpace),se=v.colorSpace===Rn||me===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let de=v.isCompressedTexture||v.image[0].isCompressedTexture,De=v.image[0]&&v.image[0].isDataTexture,L=[];for(let Ie=0;Ie<6;Ie++)!de&&!De?L[Ie]=y(v.image[Ie],!0,s.maxCubemapSize):L[Ie]=De?v.image[Ie].image:v.image[Ie],L[Ie]=G(v,L[Ie]);let j=L[0],ce=r.convert(v.format,v.colorSpace),xe=r.convert(v.type),Ae=T(v.internalFormat,ce,xe,v.normalized,v.colorSpace),Ce=v.isVideoTexture!==!0,We=he.__version===void 0||J===!0,ue=X.dataReady,Ke=_(v,j);Te(i.TEXTURE_CUBE_MAP,v);let Be;if(v.isDepthTexture){if(Ae=p(v.format===Vn,v.type),We)if(Ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,j.width,j.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ae,j.width,j.height,0,ce,xe,null)}else if(de){Ce&&We&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Ae,j.width,j.height);for(let Ie=0;Ie<6;Ie++){Be=L[Ie].mipmaps;for(let Qe=0;Qe<Be.length;Qe++){let St=Be[Qe];v.format!==An?ce!==null?Ce?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Qe,0,0,St.width,St.height,ce,St.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Qe,Ae,St.width,St.height,0,St.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Qe,0,0,St.width,St.height,ce,xe,St.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Qe,Ae,St.width,St.height,0,ce,xe,St.data)}}}else{if(Be=v.mipmaps,Ce&&We){Be.length>0&&Ke++;let Ie=K(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Ae,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(De){Ce?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,L[Ie].width,L[Ie].height,ce,xe,L[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ae,L[Ie].width,L[Ie].height,0,ce,xe,L[Ie].data);for(let Qe=0;Qe<Be.length;Qe++){let mn=Be[Qe].image[Ie].image;Ce?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Qe+1,0,0,mn.width,mn.height,ce,xe,mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Qe+1,Ae,mn.width,mn.height,0,ce,xe,mn.data)}}else{Ce?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,ce,xe,L[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ae,ce,xe,L[Ie]);for(let Qe=0;Qe<Be.length;Qe++){let St=Be[Qe];Ce?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Qe+1,0,0,ce,xe,St.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Qe+1,Ae,ce,xe,St.image[Ie])}}}R(v)&&v.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),he.__version=X.version,v.onUpdate&&v.onUpdate(v)}M.__version=v.version}function pe(M,v,B,J,X,he){let me=r.convert(B.format,B.colorSpace),ie=r.convert(B.type),se=T(B.internalFormat,me,ie,B.normalized,B.colorSpace),de=n.get(v),De=n.get(B);if(De.__renderTarget=v,!de.__hasExternalTextures){let L=Math.max(1,v.width>>he),j=Math.max(1,v.height>>he);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?t.texImage3D(X,he,se,L,j,v.depth,0,me,ie,null):t.texImage2D(X,he,se,L,j,0,me,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,M),_e(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,X,De.__webglTexture,0,ut(v)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,X,De.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(M,v,B){if(i.bindRenderbuffer(i.RENDERBUFFER,M),v.depthBuffer){let J=v.depthTexture,X=J&&J.isDepthTexture?J.type:null,he=p(v.stencilBuffer,X),me=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(v),he,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(v),he,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,he,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,M)}else{let J=v.textures;for(let X=0;X<J.length;X++){let he=J[X],me=r.convert(he.format,he.colorSpace),ie=r.convert(he.type),se=T(he.internalFormat,me,ie,he.normalized,he.colorSpace);_e(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(v),se,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(v),se,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,se,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(M,v,B){let J=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,M),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=n.get(v.depthTexture);X.__renderTarget=v;let he=J?v.depthTexture.image[0]:v.depthTexture.image;(!X.__webglTexture||he.width!==v.width||he.height!==v.height)&&(he.width=v.width,he.height=v.height,v.depthTexture.needsUpdate=!0),J?W(v.depthTexture,0):be(v.depthTexture,0);let me=X.__webglTexture,ie=ut(v),se=J?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,de=v.depthTexture.format===Vn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===zn)_e(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,se,me,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,de,se,me,0);else if(v.depthTexture.format===Vn)_e(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,se,me,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,de,se,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(M){let v=n.get(M),B=M.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==M.depthTexture){let J=M.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),J){let X=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,J.removeEventListener("dispose",X)};J.addEventListener("dispose",X),v.__depthDisposeCallback=X}v.__boundDepthTexture=J}if(M.depthTexture&&!v.__autoAllocateDepthBuffer)if(B)for(let J=0;J<6;J++)Fe(v.__webglFramebuffer[J],M,J);else M.texture.mipmaps.length>0?Fe(v.__webglFramebuffer[0],M,0):Fe(v.__webglFramebuffer,M,0);else if(B){v.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[J]),v.__webglDepthbuffer[J]===void 0)v.__webglDepthbuffer[J]=i.createRenderbuffer(),Ge(v.__webglDepthbuffer[J],M,!1);else{let X=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=v.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,he)}}else if(M.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ge(v.__webglDepthbuffer,M,!1);else{let X=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(M,v,B){let J=n.get(M);v!==void 0&&pe(J.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ze(M)}function it(M){let v=M.texture,B=n.get(M),J=n.get(v);M.addEventListener("dispose",D),A(M);let X=M.textures,he=M.isWebGLCubeRenderTarget===!0,me=X.length>1;if(me||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=v.version,o.memory.textures++),he){B.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(v.mipmaps.length>0){B.__webglFramebuffer[ie]=[];for(let se=0;se<v.mipmaps.length;se++)B.__webglFramebuffer[ie][se]=i.createFramebuffer()}else B.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(v.mipmaps.length>0){B.__webglFramebuffer=[];for(let ie=0;ie<v.mipmaps.length;ie++)B.__webglFramebuffer[ie]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(me)for(let ie=0,se=X.length;ie<se;ie++){let de=n.get(X[ie]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),o.memory.textures++)}if(M.samples>0&&_e(M)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ie=0;ie<X.length;ie++){let se=X[ie];B.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[ie]);let de=r.convert(se.format,se.colorSpace),De=r.convert(se.type),L=T(se.internalFormat,de,De,se.normalized,se.colorSpace,M.isXRRenderTarget===!0),j=ut(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,L,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,B.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Ge(B.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Te(i.TEXTURE_CUBE_MAP,v);for(let ie=0;ie<6;ie++)if(v.mipmaps.length>0)for(let se=0;se<v.mipmaps.length;se++)pe(B.__webglFramebuffer[ie][se],M,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else pe(B.__webglFramebuffer[ie],M,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);R(v)?S(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(me){for(let ie=0,se=X.length;ie<se;ie++){let de=X[ie],De=n.get(de),L=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(L=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,De.__webglTexture),Te(L,de),pe(B.__webglFramebuffer,M,de,i.COLOR_ATTACHMENT0+ie,L,0),R(de)&&S(L)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(ie=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,J.__webglTexture),Te(ie,v),v.mipmaps.length>0)for(let se=0;se<v.mipmaps.length;se++)pe(B.__webglFramebuffer[se],M,v,i.COLOR_ATTACHMENT0,ie,se);else pe(B.__webglFramebuffer,M,v,i.COLOR_ATTACHMENT0,ie,0);R(v)?S(ie):v.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}M.depthBuffer&&Ze(M)}function k(M){let v=M.textures;for(let B=0,J=v.length;B<J;B++){let X=v[B];if(R(X)&&X.mipmapsAutoUpdate===!0){let he=I(M),me=n.get(X).__webglTexture;t.bindTexture(he,me),S(he),t.unbindTexture()}}}let _t=[];function Je(M){if(M.samples>0){if(_e(M)===!1){let v=M.textures,B=M.width,J=M.height,X=i.COLOR_BUFFER_BIT,he=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(M),ie=v.length>1;if(ie)for(let de=0;de<v.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let de=0;de<v.length;de++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[de]);let De=n.get(v[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,De,0)}i.blitFramebuffer(0,0,B,J,0,0,B,J,X,i.NEAREST),l===!0&&(_t.length=0,_t.push(i.COLOR_ATTACHMENT0+de),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&_t.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let de=0;de<v.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,me.__webglColorRenderbuffer[de]);let De=n.get(v[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,De,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&l){let v=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ut(M){return Math.min(s.maxSamples,M.samples)}function _e(M){let v=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function N(M){let v=o.render.frame;h.get(M)!==v&&(h.set(M,v),M.update())}function G(M,v){let B=M.colorSpace,J=M.format,X=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||B!==rr&&B!==Rn&&(rt.getTransfer(B)===ct?(J!==An||X!==Qt)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",B)),v}function K(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=ke,this.resetTextureUnits=ae,this.getTextureUnits=fe,this.setTextureUnits=Ee,this.setTexture2D=be,this.setTexture2DArray=Re,this.setTexture3D=Ue,this.setTextureCube=W,this.rebindTextures=je,this.setupRenderTarget=it,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=_e,this.dispose=H}function c1(i,e){function t(n,s=Rn){let r,o=rt.getTransfer(s);if(n===Qt)return i.UNSIGNED_BYTE;if(n===Mo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dc)return i.BYTE;if(n===Nc)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===yo)return i.INT;if(n===En)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===Uc)return i.ALPHA;if(n===Fc)return i.RGB;if(n===An)return i.RGBA;if(n===zn)return i.DEPTH_COMPONENT;if(n===Vn)return i.DEPTH_STENCIL;if(n===So)return i.RED;if(n===Eo)return i.RED_INTEGER;if(n===Ti)return i.RG;if(n===To)return i.RG_INTEGER;if(n===Ao)return i.RGBA_INTEGER;if(n===Br||n===Hr||n===Gr||n===Vr)if(o===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ro||n===Co||n===Io||n===Po)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lo||n===Do||n===No||n===zo||n===ko||n===Wr||n===Uo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lo||n===Do)return o===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===No)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===zo)return r.COMPRESSED_R11_EAC;if(n===ko)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Wr)return r.COMPRESSED_RG11_EAC;if(n===Uo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fo||n===Oo||n===Bo||n===Ho||n===Go||n===Vo||n===Wo||n===qo||n===$o||n===Xo||n===Yo||n===Zo||n===Jo||n===Ko)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fo)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oo)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bo)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ho)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Go)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vo)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wo)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qo)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$o)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xo)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yo)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zo)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jo)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ko)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jo||n===Qo||n===el)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===jo)return o===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tl||n===nl||n===qr||n===il)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var h1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u1=`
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

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Hn({vertexShader:h1,fragmentShader:u1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new Zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ah=class extends kn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,b=typeof XRWebGLBinding<"u",m=new rh,g={},y=t.getContextAttributes(),R=null,S=null,I=[],T=[],p=new ve,_=null,A=null,E=new Gt;E.viewport=new mt;let C=new Gt;C.viewport=new mt;let D=[E,C],P=new bo,O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let be=I[te];return be===void 0&&(be=new Ms,I[te]=be),be.getTargetRaySpace()},this.getControllerGrip=function(te){let be=I[te];return be===void 0&&(be=new Ms,I[te]=be),be.getGripSpace()},this.getHand=function(te){let be=I[te];return be===void 0&&(be=new Ms,I[te]=be),be.getHandSpace()};function Y(te){let be=T.indexOf(te.inputSource);if(be===-1)return;let Re=I[be];Re!==void 0&&(Re.update(te.inputSource,te.frame,c||o),Re.dispatchEvent({type:te.type,data:te.inputSource}))}function z(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",ee);for(let te=0;te<I.length;te++){let be=T[te];be!==null&&(T[te]=null,I[te].disconnect(be))}O=null,H=null,m.reset();for(let te in g)delete g[te];if(e.setRenderTarget(R),f=null,d=null,u=null,s=null,S=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(p.width,p.height,!1),A!==null){let te=A.camera;te.fov=A.fov,te.zoom=A.zoom,te.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",z),s.addEventListener("inputsourceschange",ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(p),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Ue=null,W=null;y.depth&&(W=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=y.stencil?Vn:zn,Ue=y.stencil?Xi:En);let ne={colorFormat:t.RGBA8,depthFormat:W,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ne),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new an(d.textureWidth,d.textureHeight,{format:An,type:Qt,depthTexture:new si(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Re={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new an(f.framebufferWidth,f.framebufferHeight,{format:An,type:Qt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ke.setContext(s),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(te){for(let be=0;be<te.removed.length;be++){let Re=te.removed[be],Ue=T.indexOf(Re);Ue>=0&&(T[Ue]=null,I[Ue].disconnect(Re))}for(let be=0;be<te.added.length;be++){let Re=te.added[be],Ue=T.indexOf(Re);if(Ue===-1){for(let ne=0;ne<I.length;ne++)if(ne>=T.length){T.push(Re),Ue=ne;break}else if(T[ne]===null){T[ne]=Re,Ue=ne;break}if(Ue===-1)break}let W=I[Ue];W&&W.connect(Re)}}function $(te,be){be===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(be.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let be=te.near,Re=te.far;m.texture!==null&&(m.depthNear>0&&(be=m.depthNear),m.depthFar>0&&(Re=m.depthFar)),P.near=C.near=E.near=be,P.far=C.far=E.far=Re,(O!==P.near||H!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,H=P.far),P.layers.mask=te.layers.mask|6,E.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let Ue=te.parent,W=P.cameras;$(P,Ue);for(let ne=0;ne<W.length;ne++)$(W[ne],Ue);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&te.isPerspectiveCamera&&(A={camera:te,fov:te.fov,zoom:te.zoom}),ae(te,P,Ue)};function ae(te,be,Re){Re===null?te.matrix.copy(be.matrixWorld):(te.matrix.copy(Re.matrixWorld),te.matrix.invert(),te.matrix.multiply(be.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(be.projectionMatrix),te.projectionMatrixInverse.copy(be.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Ya*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(te){l=te,d!==null&&(d.fixedFoveation=te),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=te)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(te){return g[te]};let fe=null;function Ee(te,be){if(h=be.getViewerPose(c||o),x=be,h!==null){let Re=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Ue=!1;Re.length!==P.cameras.length&&(P.cameras.length=0,Ue=!0);for(let ge=0;ge<Re.length;ge++){let Te=Re[ge],le=null;if(f!==null)le=f.getViewport(Te);else{let re=u.getViewSubImage(d,Te);le=re.viewport,ge===0&&(e.setRenderTargetTextures(S,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(S))}let V=D[ge];V===void 0&&(V=new Gt,V.layers.enable(ge),V.viewport=new mt,D[ge]=V),V.matrix.fromArray(Te.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(Te.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(le.x,le.y,le.width,le.height),ge===0&&(P.matrix.copy(V.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ue===!0&&P.cameras.push(V)}let W=s.enabledFeatures;if(W&&W.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let ge=u.getDepthInformation(Re[0]);ge&&ge.isValid&&ge.texture&&m.init(ge,s.renderState)}if(W&&W.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let ge=0;ge<Re.length;ge++){let Te=Re[ge].camera;if(Te){let le=g[Te];le||(le=new xr,g[Te]=le);let V=u.getCameraImage(Te);le.sourceTexture=V}}}}for(let Re=0;Re<I.length;Re++){let Ue=T[Re],W=I[Re];Ue!==null&&W!==void 0&&W.update(Ue,be,c||o)}fe&&fe(te,be),be.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:be}),x=null}let ke=new rf;ke.setAnimationLoop(Ee),this.setAnimationLoop=function(te){fe=te},this.dispose=function(){}}},d1=new ht,mf=new Ye;mf.set(-1,0,0,0,1,0,0,0,1);function f1(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,$c(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,R,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),b(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,R):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===kt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===kt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),R=y.envMap,S=y.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(d1.makeRotationFromEuler(S)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(mf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,R){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=R*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===kt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function b(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p1(i,e,t,n){let s={},r={};function o(y,R){let S=R.program;n.uniformBlockBinding(y,S,s[y.id])}function a(y,R){let S=s[y.id];S===void 0&&(x(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",m));let I=R.program;n.updateUBOMapping(y,I);let T=e.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let R=i.createBuffer(),S=y.__size,I=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,S,I),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(y){let R=s[y.id],S=y.uniforms,I=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let T=0,p=S.length;T<p;T++){let _=S[T];if(Array.isArray(_))for(let A=0,E=_.length;A<E;A++)h(_[A],T,A,I);else h(_,T,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,R,S,I){if(d(y,R,S,I)===!0){let T=y.__offset,p=y.value;if(Array.isArray(p)){let _=0;for(let A=0;A<p.length;A++){let E=p[A],C=b(E,!0);u(E,y.__data,_),_+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,y.__data)}}function u(y,R,S){typeof y=="number"||typeof y=="boolean"?R[S]=y:y.isMatrix3?(R[S]=y.elements[0],R[S+1]=y.elements[1],R[S+2]=y.elements[2],R[S+3]=0,R[S+4]=y.elements[3],R[S+5]=y.elements[4],R[S+6]=y.elements[5],R[S+7]=0,R[S+8]=y.elements[6],R[S+9]=y.elements[7],R[S+10]=y.elements[8],R[S+11]=0):ArrayBuffer.isView(y)?R.set(y.subarray(0,R.length-S),S):y.toArray(R,S)}function d(y,R,S,I){let T=y.value,p=R+"_"+S;if(Array.isArray(T)){I[p]===void 0&&(I[p]=[]);let _=I[p],A=!1;for(let E=0;E<T.length;E++)f(T[E],_,E)===!0&&(A=!0);return A}return f(T,I,p)}function f(y,R,S){if(R[S]===void 0)return typeof y=="number"||typeof y=="boolean"?R[S]=y:ArrayBuffer.isView(y)?R[S]=y.slice():R[S]=y.clone(),!0;{let I=R[S];if(typeof y=="number"||typeof y=="boolean"){if(I!==y)return R[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(I.equals(y)===!1)return I.copy(y),!0}}return!1}function x(y){let R=y.uniforms,S=0,I=16;for(let p=0,_=R.length;p<_;p++){let A=Array.isArray(R[p])?R[p]:[R[p]];for(let E=0,C=A.length;E<C;E++){let D=A[E],P=Array.isArray(D.value)?D.value:[D.value],O=Array.isArray(R[p])||Array.isArray(D.value),H=S;for(let z=0,ee=P.length;z<ee;z++){let $=P[z],ae=b($,O),fe=S%I,Ee=fe%ae.boundary,ke=fe+Ee;S+=Ee,ke!==0&&I-ke<ae.storage&&(S+=I-ke),z===0&&(H=S),S+=ae.storage}let Y=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new Y((S-H)/Float32Array.BYTES_PER_ELEMENT),D.__offset=H}}let T=S%I;return T>0&&(S+=I-T),y.__size=S,y.__cache={},this}function b(y,R){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",y),R===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(y){let R=y.target;R.removeEventListener("dispose",m),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var m1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wn=null;function g1(){return Wn===null&&(Wn=new dr(m1,16,16,Ti,Tn),Wn.name="DFG_LUT",Wn.minFilter=Xt,Wn.magFilter=Xt,Wn.wrapS=Nn,Wn.wrapT=Nn,Wn.generateMipmaps=!1,Wn.needsUpdate=!0),Wn}var cl=class{constructor(e={}){let{canvas:t=Ed(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Qt}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let b=f,m=new Set([Ao,To,Eo]),g=new Set([Qt,En,zs,Xi,Mo,wo]),y=new Uint32Array(4),R=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,T=null,p=[],_=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,D=null,P=null,O=null,H=null;this._outputColorSpace=Nt;let Y=0,z=0,ee=null,$=-1,ae=null,fe=new mt,Ee=new mt,ke=null,te=new Xe(0),be=0,Re=t.width,Ue=t.height,W=1,ne=null,Se=null,ge=new mt(0,0,Re,Ue),Te=new mt(0,0,Re,Ue),le=!1,V=new _i,re=new ja,oe=!1,ye=!1,pe=new ht,Ge=new F,Fe=new mt,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function it(){return ee===null?W:1}let k=n;function _t(w,U){return t.getContext(w,U)}let Je,ut,_e,N,G,K,M,v,B,J,X,he,me,ie,se,de,De,L,j,ce,xe,Ae,Ce;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),k===null){let U="webgl2";if(k=_t(U,w),k===null)throw _t(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(w){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),Ve("WebGLRenderer: "+w.message),w}function We(){Je=new Ax(k),Je.init(),xe=new c1(k,Je),ut=new gx(k,Je,e,xe),_e=new o1(k,Je),ut.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),P=k.createFramebuffer(),O=k.createFramebuffer(),H=k.createFramebuffer(),N=new Ix(k),G=new Xb,K=new l1(k,Je,_e,G,ut,xe,N),M=new Tx(E),v=new Cm(k),Ae=new px(k,v),B=new Rx(k,v,N,Ae),J=new Lx(k,B,v,Ae,N),L=new Px(k,ut,K),se=new xx(G),X=new $b(E,M,Je,ut,Ae,se),he=new f1(E,G),me=new Zb,ie=new t1(Je),De=new fx(E,M,_e,J,x,l),de=new a1(E,J,ut),Ce=new p1(k,N,ut,_e),j=new mx(k,Je,N),ce=new Cx(k,Je,N),N.programs=X.programs,E.capabilities=ut,E.extensions=Je,E.properties=G,E.renderLists=me,E.shadowMap=de,E.state=_e,E.info=N}b!==Qt&&(A=new Nx(b,t.width,t.height,a,s,r));let ue=new ah(E,k);this.xr=ue,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let w=Je.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Je.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w===void 0||w===W||(W=w,this.setSize(Re,Ue,!1))},this.getSize=function(w){return w.set(Re,Ue)},this.setSize=function(w,U,Q=!0){if(ue.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=w,Ue=U,t.width=Math.floor(w*W),t.height=Math.floor(U*W),Q===!0&&(t.style.width=w+"px",t.style.height=U+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(Re*W,Ue*W).floor()},this.setDrawingBufferSize=function(w,U,Q){Re=w,Ue=U,W=Q,t.width=Math.floor(w*Q),t.height=Math.floor(U*Q),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(b===Qt){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(fe)},this.getViewport=function(w){return w.copy(ge)},this.setViewport=function(w,U,Q,q){w.isVector4?ge.set(w.x,w.y,w.z,w.w):ge.set(w,U,Q,q),_e.viewport(fe.copy(ge).multiplyScalar(it()).round())},this.getScissor=function(w){return w.copy(Te)},this.setScissor=function(w,U,Q,q){w.isVector4?Te.set(w.x,w.y,w.z,w.w):Te.set(w,U,Q,q),_e.scissor(Ee.copy(Te).multiplyScalar(it()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(w){_e.setScissorTest(le=w)},this.setOpaqueSort=function(w){ne=w},this.setTransparentSort=function(w){Se=w},this.getClearColor=function(w){return w.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,Q=!0){let q=0;if(w){let Z=!1;if(ee!==null){let Me=ee.texture.format;Z=m.has(Me)}if(Z){let Me=ee.texture.type,Ne=g.has(Me),we=De.getClearColor(),Le=De.getClearAlpha(),He=we.r,$e=we.g,st=we.b;Ne?(y[0]=He,y[1]=$e,y[2]=st,y[3]=Le,k.clearBufferuiv(k.COLOR,0,y)):(R[0]=He,R[1]=$e,R[2]=st,R[3]=Le,k.clearBufferiv(k.COLOR,0,R))}else q|=k.COLOR_BUFFER_BIT}U&&(q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),D=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),A!==null&&A.dispose(),De.dispose(),me.dispose(),ie.dispose(),K.dispose(),G.dispose(),M.dispose(),J.dispose(),B.dispose(),Ae.dispose(),Ce.dispose(),X.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",yh),ue.removeEventListener("sessionend",Mh),Ai.stop()};function Ke(w){w.preventDefault(),Vc("WebGLRenderer: Context Lost."),C=!0}function Be(){Vc("WebGLRenderer: Context Restored."),C=!1;let w=N.autoReset,U=de.enabled,Q=de.autoUpdate,q=de.needsUpdate,Z=de.type;We(),N.autoReset=w,de.enabled=U,de.autoUpdate=Q,de.needsUpdate=q,de.type=Z}function Ie(w){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Qe(w){let U=w.target;U.removeEventListener("dispose",Qe),St(U)}function St(w){mn(w),G.remove(w)}function mn(w){let U=G.get(w).programs;U!==void 0&&(U.forEach(function(Q){X.releaseProgram(Q)}),(w.isShaderMaterial||w.isNodeMaterial)&&X.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,Q,q,Z,Me){U===null&&(U=Ze);let Ne=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,we=zf(w,U,Q,q,Z);_e.setMaterial(q,Ne);let Le=Q.index,He=1;if(q.wireframe===!0){if(Le=B.getWireframeAttribute(Q),Le===void 0)return;He=2}let $e=Q.drawRange,st=Q.attributes.position,Oe=$e.start*He,nt=($e.start+$e.count)*He;Me!==null&&(Oe=Math.max(Oe,Me.start*He),nt=Math.min(nt,(Me.start+Me.count)*He)),Le!==null?(Oe=Math.max(Oe,0),nt=Math.min(nt,Le.count)):st!=null&&(Oe=Math.max(Oe,0),nt=Math.min(nt,st.count));let Mt=nt-Oe;if(Mt<0||Mt===1/0)return;Ae.setup(Z,q,we,Q,Le);let ft,dt=j;if(Le!==null&&(ft=v.get(Le),dt=ce,dt.setIndex(ft)),Z.isMesh)q.wireframe===!0?(_e.setLineWidth(q.wireframeLinewidth*it()),dt.setMode(k.LINES)):dt.setMode(k.TRIANGLES);else if(Z.isLine){let Ut=q.linewidth;Ut===void 0&&(Ut=1),_e.setLineWidth(Ut*it()),Z.isLineSegments?dt.setMode(k.LINES):Z.isLineLoop?dt.setMode(k.LINE_LOOP):dt.setMode(k.LINE_STRIP)}else Z.isPoints?dt.setMode(k.POINTS):Z.isSprite&&dt.setMode(k.TRIANGLES);if(Z.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))dt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ut=Z._multiDrawStarts,ze=Z._multiDrawCounts,$t=Z._multiDrawCount,lt=Le?v.get(Le).bytesPerElement:1,Ri=G.get(q).currentProgram.getUniforms();for(let Ft=0;Ft<$t;Ft++)Ri.setValue(k,"_gl_DrawID",Ft),dt.render(Ut[Ft]/lt,ze[Ft])}else if(Z.isInstancedMesh)dt.renderInstances(Oe,Mt,Z.count);else if(Q.isInstancedBufferGeometry){let Ut=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ze=Math.min(Q.instanceCount,Ut);dt.renderInstances(Oe,Mt,ze)}else dt.render(Oe,Mt)};function vh(w,U,Q,q){D!==null&&w.isNodeMaterial&&D.setObject(q,w),oe===!0&&se.setState(w,Q,!1),w.transparent===!0&&w.side===fn&&w.forceSinglePass===!1?(w.side=kt,w.needsUpdate=!0,Vs(w,U,q),w.side=Si,w.needsUpdate=!0,Vs(w,U,q),w.side=fn):Vs(w,U,q)}this.compile=function(w,U,Q=null){Q===null&&(Q=w),D!==null&&D.renderStart(w,U,Q),T=ie.get(Q),T.init(U),_.push(T),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(U.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),w!==Q&&w.traverseVisible(function(Z){Z.isLight&&Z.layers.test(U.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),T.setupLights(),D!==null&&D.updateLights(T.state.lightsArray),ye=this.localClippingEnabled,oe=se.init(this.clippingPlanes,ye),oe===!0&&se.setGlobalState(this.clippingPlanes,U),D!==null&&de.render(T.state.shadowsArray,Q,U);let q=new Set;return w.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Me=Z.material;if(Me)if(Array.isArray(Me))for(let Ne=0;Ne<Me.length;Ne++){let we=Me[Ne];vh(we,Q,U,Z),q.add(we)}else vh(Me,Q,U,Z),q.add(Me)}),T=_.pop(),D!==null&&D.renderEnd(),q},this.compileAsync=function(w,U,Q=null){let q=this.compile(w,U,Q);return new Promise(Z=>{function Me(){if(q.forEach(function(Ne){let Le=G.get(Ne).currentProgram;(Le===void 0||Le.isReady())&&q.delete(Ne)}),q.size===0){Z(w);return}setTimeout(Me,10)}Je.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let vl=null;function Df(w){vl&&vl(w)}function yh(){Ai.stop()}function Mh(){Ai.start()}let Ai=new rf;Ai.setAnimationLoop(Df),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(w){vl=w,ue.setAnimationLoop(w),w===null?Ai.stop():Ai.start()},ue.addEventListener("sessionstart",yh),ue.addEventListener("sessionend",Mh),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(w,U);let Q=ue.enabled===!0&&ue.isPresenting===!0,q=A!==null&&(ee===null||Q)&&A.begin(E,ee);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(U),U=ue.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,U,ee),T=ie.get(w,_.length),T.init(U),T.state.textureUnits=K.getTextureUnits(),_.push(T),pe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?re.setFromArrayCamera(U):V.setFromProjectionMatrix(pe,un,U.reversedDepth),ye=this.localClippingEnabled,oe=se.init(this.clippingPlanes,ye),I=me.get(w,p.length),I.init(),p.push(I),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Ne=E.xr.getDepthSensingMesh();Ne!==null&&yl(Ne,U,-1/0,E.sortObjects)}yl(w,U,0,E.sortObjects),I.finish(),D!==null&&D.updateLights(T.state.lightsArray),E.sortObjects===!0&&I.sort(ne,Se),je=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,je&&De.addToRenderList(I,w),this.info.autoReset===!0&&this.info.reset(),oe===!0&&se.beginShadows();let Z=T.state.shadowsArray;if(de.render(Z,w,U),oe===!0&&se.endShadows(),(q&&A.hasRenderPass())===!1){let Ne=I.opaque,we=I.transmissive;if(T.setupLights(),U.isArrayCamera){let Le=U.cameras;if(we.length>0)for(let He=0,$e=Le.length;He<$e;He++){let st=Le[He];Sh(Ne,we,w,st)}je&&De.render(w);for(let He=0,$e=Le.length;He<$e;He++){let st=Le[He];wh(I,w,st,st.viewport)}}else we.length>0&&Sh(Ne,we,w,U),je&&De.render(w),wh(I,w,U)}ee!==null&&z===0&&(K.updateMultisampleRenderTarget(ee),K.updateRenderTargetMipmap(ee)),q&&A.end(E),w.isScene===!0&&w.onAfterRender(E,w,U),Ae.resetDefaultState(),$=-1,ae=null,_.pop(),_.length>0?(T=_[_.length-1],K.setTextureUnits(T.state.textureUnits),oe===!0&&se.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,p.pop(),p.length>0?I=p[p.length-1]:I=null,D!==null&&D.renderEnd()};function yl(w,U,Q,q){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)Q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Ne=U.isArrayCamera?re:V;if(!w.frustumCulled||w.intersectsFrustum(Ne)){q&&Fe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(pe);let we=J.update(w),Le=w.material;Le.visible&&I.push(w,we,Le,Q,Fe.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){let Ne=U.isArrayCamera?re:V;if(!w.frustumCulled||w.intersectsFrustum(Ne)){let we=J.update(w),Le=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Fe.copy(w.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Fe.copy(we.boundingSphere.center)),Fe.applyMatrix4(w.matrixWorld).applyMatrix4(pe)),Array.isArray(Le)){let He=we.groups;for(let $e=0,st=He.length;$e<st;$e++){let Oe=He[$e],nt=Le[Oe.materialIndex];nt&&nt.visible&&I.push(w,we,nt,Q,Fe.z,Oe,U)}}else Le.visible&&I.push(w,we,Le,Q,Fe.z,null,U)}}}let Me=w.children;for(let Ne=0,we=Me.length;Ne<we;Ne++)yl(Me[Ne],U,Q,q)}function wh(w,U,Q,q){let{opaque:Z,transmissive:Me,transparent:Ne}=w;T.setupLightsView(Q),oe===!0&&se.setGlobalState(E.clippingPlanes,Q),q&&_e.viewport(fe.copy(q)),Z.length>0&&ea(Z,U,Q),Me.length>0&&ea(Me,U,Q),Ne.length>0&&ea(Ne,U,Q),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Sh(w,U,Q,q){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[q.id]===void 0){let Oe=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[q.id]=new an(1,1,{generateMipmaps:!0,type:Oe?Tn:Qt,minFilter:$i,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let Me=T.state.transmissionRenderTarget[q.id],Ne=q.viewport||fe;Me.setSize(Ne.z*E.transmissionResolutionScale,Ne.w*E.transmissionResolutionScale);let we=E.getRenderTarget(),Le=E.getActiveCubeFace(),He=E.getActiveMipmapLevel();E.setRenderTarget(Me),E.getClearColor(te),be=E.getClearAlpha(),be<1&&E.setClearColor(16777215,.5),E.clear(),je&&De.render(Q);let $e=E.toneMapping;E.toneMapping=Gn;let st=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),T.setupLightsView(q),oe===!0&&se.setGlobalState(E.clippingPlanes,q),ea(w,Q,q),K.updateMultisampleRenderTarget(Me),K.updateRenderTargetMipmap(Me),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let nt=0,Mt=U.length;nt<Mt;nt++){let ft=U[nt],{object:dt,geometry:Ut,material:ze,group:$t}=ft;if(ze.side===fn&&dt.layers.test(q.layers)){let lt=ze.side;ze.side=kt,ze.needsUpdate=!0,Eh(dt,Q,q,Ut,ze,$t),ze.side=lt,ze.needsUpdate=!0,Oe=!0}}Oe===!0&&(K.updateMultisampleRenderTarget(Me),K.updateRenderTargetMipmap(Me))}E.setRenderTarget(we,Le,He),E.setClearColor(te,be),st!==void 0&&(q.viewport=st),E.toneMapping=$e}function ea(w,U,Q){let q=U.isScene===!0?U.overrideMaterial:null;for(let Z=0,Me=w.length;Z<Me;Z++){let Ne=w[Z],{object:we,geometry:Le,group:He}=Ne,$e=Ne.material;$e.allowOverride===!0&&q!==null&&($e=q),we.layers.test(Q.layers)&&Eh(we,U,Q,Le,$e,He)}}function Eh(w,U,Q,q,Z,Me){D!==null&&Z.isNodeMaterial&&D.setObject(w,Z),w.onBeforeRender(E,U,Q,q,Z,Me),w.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Z.onBeforeRender(E,U,Q,q,w,Me),Z.transparent===!0&&Z.side===fn&&Z.forceSinglePass===!1?(Z.side=kt,Z.needsUpdate=!0,E.renderBufferDirect(Q,U,q,Z,w,Me),Z.side=Si,Z.needsUpdate=!0,E.renderBufferDirect(Q,U,q,Z,w,Me),Z.side=fn):E.renderBufferDirect(Q,U,q,Z,w,Me),w.onAfterRender(E,U,Q,q,Z,Me)}function Th(w){let U=0;for(let Q of w)Q.texture!==null&&U++;return U}function Vs(w,U,Q){U.isScene!==!0&&(U=Ze);let q=G.get(w),Z=T.state.lights,Me=T.state.shadowsArray,Ne=Z.state.version,we=X.getParameters(w,Z.state,Me,U,Q,T.state.lightProbeGridArray),Le=X.getProgramCacheKey(we),He=q.programs;q.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,q.fog=U.fog;let $e=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;q.envMap=M.get(w.envMap||q.environment,$e),q.envMapRotation=q.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,He===void 0&&(w.addEventListener("dispose",Qe),He=new Map,q.programs=He,q.programVariants=new Map);let st=He.get(Le);if(st!==void 0){if(q.currentProgram===st&&q.lightsStateVersion===Ne)return Rh(w,we),st}else we.uniforms=X.getUniforms(w),D!==null&&w.isNodeMaterial&&D.build(w,Q,we),w.onBeforeCompile(we,E),st=X.acquireProgram(we,Le),He.set(Le,st),q.uniforms=we.uniforms;let Oe=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Oe.clippingPlanes=se.uniform),Rh(w,we),q.needsLights=Uf(w),q.lightsStateVersion=Ne,q.needsLights&&(Oe.ambientLightColor.value=Z.state.ambient,Oe.sunLights.value=Z.state.sun,Oe.sunLightShadows.value=Z.state.sunShadow,Oe.directionalLights.value=Z.state.directional,Oe.directionalLightShadows.value=Z.state.directionalShadow,Oe.spotLights.value=Z.state.spot,Oe.spotLightShadows.value=Z.state.spotShadow,Oe.rectAreaLights.value=Z.state.rectArea,Oe.ltc_1.value=Z.state.rectAreaLTC1,Oe.ltc_2.value=Z.state.rectAreaLTC2,Oe.pointLights.value=Z.state.point,Oe.pointLightShadows.value=Z.state.pointShadow,Oe.hemisphereLights.value=Z.state.hemi,Oe.sunShadowMatrix.value=Z.state.sunShadowMatrix,Oe.sunShadowCascade.value=Z.state.sunShadowCascade,Oe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Oe.spotLightMatrix.value=Z.state.spotLightMatrix,Oe.spotLightMap.value=Z.state.spotLightMap,Oe.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=Th(T.state.lightProbeGridArray),q.currentProgram=st,q.uniformsList=null,st}function Nf(w,U,Q,q,Z){let Me=G.get(w),Ne=Me.currentProgram.id+","+q+","+Z,we=Me.programVariants.get(Ne);return we===void 0?(we=Vs(w,U,Q),Me.programVariants.set(Ne,we)):(Me.currentProgram=we,Me.uniformsList=null,Me.outputColorSpace=q,Me.toneMapping=Z),we}function Ah(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=Us.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Rh(w,U){let Q=G.get(w);Q.outputColorSpace=U.outputColorSpace,Q.batching=U.batching,Q.batchingColor=U.batchingColor,Q.instancing=U.instancing,Q.instancingColor=U.instancingColor,Q.instancingMorph=U.instancingMorph,Q.skinning=U.skinning,Q.morphTargets=U.morphTargets,Q.morphNormals=U.morphNormals,Q.morphColors=U.morphColors,Q.morphTargetsCount=U.morphTargetsCount,Q.numClippingPlanes=U.numClippingPlanes,Q.numIntersection=U.numClipIntersection,Q.vertexAlphas=U.vertexAlphas,Q.vertexTangents=U.vertexTangents,Q.toneMapping=U.toneMapping}function zf(w,U,Q,q,Z){U.isScene!==!0&&(U=Ze),K.resetTextureUnits();let Me=U.fog,Ne=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?U.environment:null,we=ee===null?E.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:rt.workingColorSpace,Le=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,He=M.get(q.envMap||Ne,Le),$e=q.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,st=!!Q.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Oe=!!Q.morphAttributes.position,nt=!!Q.morphAttributes.normal,Mt=!!Q.morphAttributes.color,ft=Gn;q.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ft=E.toneMapping);let dt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ut=dt!==void 0?dt.length:0,ze=G.get(q),$t=T.state.lights;if(oe===!0&&(ye===!0||w!==ae)){let xt=w===ae&&q.id===$;se.setState(q,w,xt)}let lt=!1,Ri=!1;q.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==$t.state.version||Z.isBatchedMesh&&ze.batching===!1||!Z.isBatchedMesh&&ze.batching===!0||Z.isBatchedMesh&&ze.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&ze.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&ze.instancing===!1||!Z.isInstancedMesh&&ze.instancing===!0||Z.isSkinnedMesh&&ze.skinning===!1||!Z.isSkinnedMesh&&ze.skinning===!0||Z.isInstancedMesh&&ze.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&ze.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&ze.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&ze.instancingMorph===!1&&Z.morphTexture!==null||ze.envMap!==He||q.fog===!0&&ze.fog!==Me||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==se.numPlanes||ze.numIntersection!==se.numIntersection)||ze.vertexAlphas!==$e||ze.vertexTangents!==st||ze.morphTargets!==Oe||ze.morphNormals!==nt||ze.morphColors!==Mt||ze.morphTargetsCount!==Ut||ze.numLightProbeGrids!==Th(T.state.lightProbeGridArray)?lt=!0:(ze.outputColorSpace!==we||ze.toneMapping!==ft)&&(Ri=!0):(lt=!0,ze.__version=q.version);let Ft=ze.currentProgram;(lt===!0||Ri===!0)&&(Ft=Ri===!0?Nf(q,U,Z,we,ft):Vs(q,U,Z),D&&q.isNodeMaterial&&D.onUpdateProgram(q,Ft,ze));let ta=!1,li=!1,Ci=!1,at=Ft.getUniforms(),Lt=ze.uniforms;if(_e.useProgram(Ft.program)&&(ta=!0,li=!0,Ci=!0),q.id!==$&&($=q.id,li=!0),ta||ae!==w){_e.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),at.setValue(k,"projectionMatrix",w.projectionMatrix),at.setValue(k,"viewMatrix",w.matrixWorldInverse);let At=at.map.cameraPosition;At!==void 0&&At.setValue(k,Ge.setFromMatrixPosition(w.matrixWorld)),ut.logarithmicDepthBuffer&&at.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&at.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),ae!==w&&(ae=w,li=!0,Ci=!0)}if(ze.needsLights&&($t.state.sunShadowMap.length>0&&at.setValue(k,"sunShadowMap",$t.state.sunShadowMap,K),$t.state.directionalShadowMap.length>0&&at.setValue(k,"directionalShadowMap",$t.state.directionalShadowMap,K),$t.state.spotShadowMap.length>0&&at.setValue(k,"spotShadowMap",$t.state.spotShadowMap,K),$t.state.pointShadowMap.length>0&&at.setValue(k,"pointShadowMap",$t.state.pointShadowMap,K)),Z.isSkinnedMesh){at.setOptional(k,Z,"bindMatrix"),at.setOptional(k,Z,"bindMatrixInverse");let xt=Z.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),at.setValue(k,"boneTexture",xt.boneTexture,K))}Z.isBatchedMesh&&(at.setOptional(k,Z,"batchingTexture"),at.setValue(k,"batchingTexture",Z._matricesTexture,K),at.setOptional(k,Z,"batchingIdTexture"),at.setValue(k,"batchingIdTexture",Z._indirectTexture,K),at.setOptional(k,Z,"batchingColorTexture"),Z._colorsTexture!==null&&at.setValue(k,"batchingColorTexture",Z._colorsTexture,K));let gn=Q.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&L.update(Z,Q,Ft),(li||ze.receiveShadow!==Z.receiveShadow)&&(ze.receiveShadow=Z.receiveShadow,at.setValue(k,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&U.environment!==null&&(Lt.envMapIntensity.value=U.environmentIntensity),Lt.dfgLUT!==void 0&&(Lt.dfgLUT.value=g1()),li){if(at.setValue(k,"toneMappingExposure",E.toneMappingExposure),ze.needsLights&&kf(Lt,Ci),Me&&q.fog===!0&&he.refreshFogUniforms(Lt,Me),he.refreshMaterialUniforms(Lt,q,W,Ue,T.state.transmissionRenderTarget[w.id]),ze.needsLights&&ze.numLightProbeGrids>0){let xt=S,At=0;for(let Cn of T.state.lightProbeGridArray)Cn.texture!==null&&(xt.textures[At]=Cn.texture,xt.min[At]=Cn.boundingBox.min,xt.max[At]=Cn.boundingBox.max,xt.resolution[At]=Cn.resolution,xt.intensity[At]=Cn.intensity,At++);for(let Cn in xt)xt[Cn].length=At;Lt.probesSH.value=xt.textures,Lt.probesMin.value=xt.min,Lt.probesMax.value=xt.max,Lt.probesResolution.value=xt.resolution,Lt.probesIntensity.value=xt.intensity}Us.upload(k,Ah(ze),Lt,K)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Us.upload(k,Ah(ze),Lt,K),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&at.setValue(k,"center",Z.center),at.setValue(k,"modelViewMatrix",Z.modelViewMatrix),at.setValue(k,"normalMatrix",Z.normalMatrix),at.setValue(k,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let xt=q.uniformsGroups;for(let At=0,Cn=xt.length;At<Cn;At++){let Ih=xt[At];Ce.update(Ih,Ft),Ce.bind(Ih,Ft)}}return Ft}function kf(w,U){w.ambientLightColor.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Uf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(w,U,Q){let q=G.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),G.get(w.texture).__webglTexture=U,G.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Q,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){let Q=G.get(w);Q.__webglFramebuffer=U,Q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,Q=0){ee=w,Y=U,z=Q;let q=null,Z=!1,Me=!1;if(w){let we=G.get(w);if(we.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(k.FRAMEBUFFER,we.__webglFramebuffer),fe.copy(w.viewport),Ee.copy(w.scissor),ke=w.scissorTest,_e.viewport(fe),_e.scissor(Ee),_e.setScissorTest(ke),$=-1;return}else if(we.__webglFramebuffer===void 0)K.setupRenderTarget(w);else if(we.__hasExternalTextures)K.rebindTextures(w,G.get(w.texture).__webglTexture,G.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let $e=w.depthTexture;if(we.__boundDepthTexture!==$e){if($e!==null&&G.has($e)&&(w.width!==$e.image.width||w.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");K.setupDepthRenderbuffer(w)}}let Le=w.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Me=!0);let He=G.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(He[U])?q=He[U][Q]:q=He[U],Z=!0):w.samples>0&&K.useMultisampledRTT(w)===!1?q=G.get(w).__webglMultisampledFramebuffer:Array.isArray(He)?q=He[Q]:q=He,fe.copy(w.viewport),Ee.copy(w.scissor),ke=w.scissorTest}else fe.copy(ge).multiplyScalar(W).round(),Ee.copy(Te).multiplyScalar(W).round(),ke=le;if(Q!==0&&(q=P),_e.bindFramebuffer(k.FRAMEBUFFER,q)&&_e.drawBuffers(w,q),_e.viewport(fe),_e.scissor(Ee),_e.setScissorTest(ke),Z){let we=G.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,we.__webglTexture,Q)}else if(Me){let we=U;for(let Le=0;Le<w.textures.length;Le++){let He=G.get(w.textures[Le]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Le,He.__webglTexture,Q,we)}}else if(w!==null&&Q!==0){let we=G.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,we.__webglTexture,Q)}$=-1};function Ch(w){let U=G.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=ut.textureFormatReadable(w.format),U.__typeReadable=ut.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,Q,q,Z,Me,Ne,we=0){if(!(w&&w.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=G.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ne!==void 0&&(Le=Le[Ne]),Array.isArray(Le)&&(Le=Le[0]),Le){let He=_e.getBoundFramebuffer(k.READ_FRAMEBUFFER);_e.bindFramebuffer(k.READ_FRAMEBUFFER,Le);try{let $e=w.textures[we],st=$e.format,Oe=$e.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+we);let nt=Ch($e);if(nt.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-q&&Q>=0&&Q<=w.height-Z&&k.readPixels(U,Q,q,Z,xe.convert(st),xe.convert(Oe),Me)}finally{_e.bindFramebuffer(k.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(w,U,Q,q,Z,Me,Ne,we=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=G.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ne!==void 0&&(Le=Le[Ne]),Array.isArray(Le)&&(Le=Le[0]),Le)if(U>=0&&U<=w.width-q&&Q>=0&&Q<=w.height-Z){let He=_e.getBoundFramebuffer(k.READ_FRAMEBUFFER);_e.bindFramebuffer(k.READ_FRAMEBUFFER,Le);let $e=w.textures[we],st=$e.format,Oe=$e.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+we);let nt=Ch($e);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Mt),k.bufferData(k.PIXEL_PACK_BUFFER,Me.byteLength,k.STREAM_READ),k.readPixels(U,Q,q,Z,xe.convert(st),xe.convert(Oe),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(k.READ_FRAMEBUFFER,He);let ft=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Ad(k,ft,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Mt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Me),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Mt),k.deleteSync(ft),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,Q=0){let q=Math.pow(2,-Q),Z=Math.floor(w.image.width*q),Me=Math.floor(w.image.height*q),Ne=U!==null?U.x:0,we=U!==null?U.y:0;K.setTexture2D(w,0),_e.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Q,0,0,Ne,we,Z,Me),_e.unbindTexture()},this.copyTextureToTexture=function(w,U,Q=null,q=null,Z=0,Me=0){let Ne,we,Le,He,$e,st,Oe,nt,Mt,ft=w.isCompressedTexture?w.mipmaps[Me]:w.image;if(Q!==null)Ne=Q.max.x-Q.min.x,we=Q.max.y-Q.min.y,Le=Q.isBox3?Q.max.z-Q.min.z:1,He=Q.min.x,$e=Q.min.y,st=Q.isBox3?Q.min.z:0;else{let at=Math.pow(2,-Z);Ne=Math.floor(w.width*at),we=Math.floor(w.height*at),w.isDataArrayTexture?Le=ft.depth:w.isData3DTexture?Le=Math.floor(ft.depth*at):Le=1,He=0,$e=0,st=0}q!==null?(Oe=q.x,nt=q.y,Mt=q.z):(Oe=0,nt=0,Mt=0);let dt=xe.convert(U.format),Ut=xe.convert(U.type),ze;U.isData3DTexture?(K.setTexture3D(U,0),ze=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(K.setTexture2DArray(U,0),ze=k.TEXTURE_2D_ARRAY):(K.setTexture2D(U,0),ze=k.TEXTURE_2D),_e.activeTexture(k.TEXTURE0),_e.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),_e.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),_e.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);let $t=_e.getParameter(k.UNPACK_ROW_LENGTH),lt=_e.getParameter(k.UNPACK_IMAGE_HEIGHT),Ri=_e.getParameter(k.UNPACK_SKIP_PIXELS),Ft=_e.getParameter(k.UNPACK_SKIP_ROWS),ta=_e.getParameter(k.UNPACK_SKIP_IMAGES);_e.pixelStorei(k.UNPACK_ROW_LENGTH,ft.width),_e.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ft.height),_e.pixelStorei(k.UNPACK_SKIP_PIXELS,He),_e.pixelStorei(k.UNPACK_SKIP_ROWS,$e),_e.pixelStorei(k.UNPACK_SKIP_IMAGES,st);let li=w.isDataArrayTexture||w.isData3DTexture,Ci=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let at=G.get(w),Lt=G.get(U),gn=G.get(at.__renderTarget),xt=G.get(Lt.__renderTarget);_e.bindFramebuffer(k.READ_FRAMEBUFFER,gn.__webglFramebuffer),_e.bindFramebuffer(k.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let At=0;At<Le;At++)li&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,G.get(w).__webglTexture,Z,st+At),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,G.get(U).__webglTexture,Me,Mt+At)),k.blitFramebuffer(He,$e,He+Ne,$e+we,Oe,nt,Oe+Ne,nt+we,k.DEPTH_BUFFER_BIT,k.NEAREST);_e.bindFramebuffer(k.READ_FRAMEBUFFER,null),_e.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Z!==0||w.isRenderTargetTexture||G.has(w)){let at=G.get(w),Lt=G.get(U);_e.bindFramebuffer(k.READ_FRAMEBUFFER,O),_e.bindFramebuffer(k.DRAW_FRAMEBUFFER,H);for(let gn=0;gn<Le;gn++)li?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,at.__webglTexture,Z,st+gn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,at.__webglTexture,Z),Ci?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Lt.__webglTexture,Me,Mt+gn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Lt.__webglTexture,Me),Z!==0?k.blitFramebuffer(He,$e,He+Ne,$e+we,Oe,nt,Oe+Ne,nt+we,k.COLOR_BUFFER_BIT,k.NEAREST):Ci?k.copyTexSubImage3D(ze,Me,Oe,nt,Mt+gn,He,$e,Ne,we):k.copyTexSubImage2D(ze,Me,Oe,nt,He,$e,Ne,we);_e.bindFramebuffer(k.READ_FRAMEBUFFER,null),_e.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ci?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(ze,Me,Oe,nt,Mt,Ne,we,Le,dt,Ut,ft.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(ze,Me,Oe,nt,Mt,ft.width,ft.height,Le,dt,ft.data):k.texSubImage3D(ze,Me,Oe,nt,Mt,Ne,we,Le,dt,Ut,ft):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Me,Oe,nt,Ne,we,dt,Ut,ft.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Me,Oe,nt,ft.width,ft.height,dt,ft.data):k.texSubImage2D(k.TEXTURE_2D,Me,Oe,nt,Ne,we,dt,Ut,ft);_e.pixelStorei(k.UNPACK_ROW_LENGTH,$t),_e.pixelStorei(k.UNPACK_IMAGE_HEIGHT,lt),_e.pixelStorei(k.UNPACK_SKIP_PIXELS,Ri),_e.pixelStorei(k.UNPACK_SKIP_ROWS,Ft),_e.pixelStorei(k.UNPACK_SKIP_IMAGES,ta),Me===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&k.generateMipmap(ze),_e.unbindTexture()},this.initRenderTarget=function(w){G.get(w).__webglFramebuffer===void 0&&K.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?K.setTextureCube(w,0):w.isData3DTexture?K.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?K.setTexture2DArray(w,0):K.setTexture2D(w,0),_e.unbindTexture()},this.resetState=function(){Y=0,z=0,ee=null,_e.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var Jr=new F;function pn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Jr.copy(e),Jr[n]=0,Jr.normalize();let c=.5*o/(o+a),h=1-Jr.angleTo(i)/l;return Math.sign(Jr[t])===1?h*c:a/(o+a)+c+c*(1-h)}var qt=class i extends jt{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new F,c=new F,h=new F(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,x=u.length/6,b=new F,m=.5/o;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/x)){case 0:b.set(1,0,0),f[y+0]=pn(b,c,"z","y",r,n),f[y+1]=1-pn(b,c,"y","z",r,t);break;case 1:b.set(-1,0,0),f[y+0]=1-pn(b,c,"z","y",r,n),f[y+1]=1-pn(b,c,"y","z",r,t);break;case 2:b.set(0,1,0),f[y+0]=1-pn(b,c,"x","z",r,e),f[y+1]=pn(b,c,"z","x",r,n);break;case 3:b.set(0,-1,0),f[y+0]=1-pn(b,c,"x","z",r,e),f[y+1]=1-pn(b,c,"z","x",r,n);break;case 4:b.set(0,0,1),f[y+0]=1-pn(b,c,"x","y",r,e),f[y+1]=1-pn(b,c,"y","x",r,t);break;case 5:b.set(0,0,-1),f[y+0]=pn(b,c,"x","y",r,e),f[y+1]=1-pn(b,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var dl=class extends Fi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new jt;e.deleteAttribute("uv");let t=new gt({side:kt}),n=new gt,s=new Sn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new wt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new bi(e,n,6),a=new Tt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new wt(e,Hs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new wt(e,Hs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new wt(e,Hs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new wt(e,Hs(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new wt(e,Hs(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new wt(e,Hs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Hs(i){return new Cr({color:0,emissive:16777215,emissiveIntensity:i})}var gf={Katze:'<path fill="#f0a143" d="M14 22L18 6 30 15H42L54 6 58 22Q64 50 36 56Q8 50 14 22Z"/><path d="M28 40q4 5 8 0q4 5 8 0M36 36v4M8 34l12 2M8 44l12-3M64 34l-12 2M64 44l-12-3"/><circle cx="26" cy="29" r="3" fill="#14181f"/><circle cx="46" cy="29" r="3" fill="#14181f"/>',Donut:'<circle cx="36" cy="32" r="25" fill="#e8b57a"/><path fill="#ef7fa7" d="M36 10c14 0 22 9 22 21s-5 10-8 15-7 3-14 6-10-3-16-5-6-8-6-16 8-21 22-21Z"/><circle cx="36" cy="32" r="8" fill="#fff"/><path d="M22 22l5 3M46 18l-3 5M52 34l-5 1M20 38l5-1M40 48l1-5M30 47l-1-4" stroke="#fff"/>',Krone:'<path fill="#f2c14b" d="M8 50L6 18 22 32 36 10 50 32 66 18 64 50Z"/><path d="M9 43h54"/><circle cx="36" cy="36" r="4" fill="#d2402b"/><circle cx="20" cy="38" r="3" fill="#3f7fd0"/><circle cx="52" cy="38" r="3" fill="#3f7fd0"/>'},oh={lunten:'<path d="M8 28q21-16 42 0t42 0M8 50q21 16 42 0t42 0M8 72q21-16 42 0t42 0"/>',krakel:'<path d="M52 47a6 6 0 0 1 8 7a13 13 0 0 1-24 3a21 21 0 0 1 17-30a28 28 0 0 1 30 28a34 34 0 0 1-68 2q-1-10-8-14M38 90v8M64 90v8"/>',hoer:'<path d="M12 18h56v36H40L26 68V54H12Z"/><path d="M78 36h12v32H78v12L64 68H50"/>',flug:'<path d="M10 88Q24 22 66 24" stroke-dasharray="9 9"/><path d="M76 6l5 15 15 5-15 5-5 15-5-15-15-5 15-5Z" fill="currentColor"/>',frosch:'<path d="M16 74Q4 48 24 42Q18 18 36 20Q48 22 46 36h8Q52 22 64 20Q82 18 76 42Q96 48 84 74Q50 92 16 74Z"/><circle cx="35" cy="32" r="3" fill="currentColor"/><circle cx="65" cy="32" r="3" fill="currentColor"/><path d="M32 58q18 14 36 0"/>',knopf:'<ellipse cx="50" cy="66" rx="42" ry="16"/><path d="M20 60V42q0-16 30-16t30 16v18q0 14-30 14T20 60Z"/><ellipse cx="50" cy="41" rx="30" ry="12"/>',heuler:'<path d="M10 38h16L54 16v68L26 62H10Z"/><path d="M66 36q10 14 0 28M78 26q18 24 0 48"/>'},lh=(i,e="")=>`<svg class="zeichen ${e}" viewBox="0 0 100 100" aria-hidden="true">${oh[i]}</svg>`,Kr=i=>`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`,Gs=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),xf=i=>{let e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstElementChild};var Zi=3.7,ai=2.56,$n=1.6,Jt=1.1,pl=.08,b1=i=>(i-1)*(Jt+pl),_1=i=>(.5-i)*(Jt+pl),bf={2:[3,5],3:[3,5,7],4:[0,5,6,10],5:[0,3,5,6,10],6:[0,3,4,5,6,10],7:[0,2,3,5,6,8,10]},Ji=Math.PI*2;function hh(i,e,t){let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d"),i,e),n}function en(i,e,t){let n=new Oi(hh(i,e,t));return n.colorSpace=Nt,n.anisotropy=4,n}var ch=(i,e,t,n,s,r)=>{i.beginPath(),i.roundRect(e,t,n,s,r)};function tn(i,e,t,n,s,r,o="Titel",a){i.font=`${o==="Titel"?800:600} ${s}px ${o}, "Arial Narrow", sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillStyle=r,i.fillText(e,t,n,a)}function _f(i,e,t,n,s,r,o=5){let a=document.createElementNS("http://www.w3.org/2000/svg","svg");a.innerHTML=oh[e],i.save(),i.translate(t-s/2,n-s/2),i.scale(s/100,s/100),i.strokeStyle=i.fillStyle=r,i.lineWidth=o,i.lineCap=i.lineJoin="round";for(let l of a.children){let c=u=>Number(l.getAttribute(u)),h;l.tagName==="path"?h=new Path2D(l.getAttribute("d")):(h=new Path2D,h.ellipse(c("cx"),c("cy"),c("r")||c("rx"),c("r")||c("ry"),0,0,Ji)),i.setLineDash((l.getAttribute("stroke-dasharray")||"").split(" ").filter(Boolean).map(Number)),l.getAttribute("fill")==="currentColor"&&i.fill(h),i.stroke(h)}i.restore()}function vf(i,e,t,n=40,s="#f3b51d",r="#17191f"){i.fillStyle=s,i.fillRect(0,0,e,t),i.fillStyle=r;for(let o=-t;o<e+t;o+=n*2)i.beginPath(),i.moveTo(o,t),i.lineTo(o+t,0),i.lineTo(o+t+n,0),i.lineTo(o+n,t),i.fill()}function fl(i,e,t,n,s){let r=Dt.zufall(n*7);for(let o=0;o<n;o++){i.strokeStyle=r()<.5?`rgba(255,255,255,${s*r()})`:`rgba(0,0,0,${s*r()})`,i.lineWidth=.6+r();let a=r()*e,l=r()*t,c=r()*.5-.25,h=10+r()*e*.25;i.beginPath(),i.moveTo(a,l),i.lineTo(a+Math.cos(c)*h,l+Math.sin(c)*h),i.stroke()}}var v1=["abcdef","bc","abged","abgcd","fgbc","afgcd","afgedc","abc","abcdefg","abcdfg"],y1={a:[0,0,1,0],b:[1,0,1,1],c:[1,1,1,2],d:[0,2,1,2],e:[0,1,0,2],f:[0,0,0,1],g:[0,1,1,1]};function M1(i,e,t,n,s){i.fillStyle="#080405",i.fillRect(0,0,e,t);let r=`${Math.floor(n/60)}${String(n%60).padStart(2,"0")}`.padStart(4," "),o=s?"#ff3a22":"#ff7a1c",a=e*.15,l=t*.33,c=t*.17,h=[.07,.29,.56,.78];i.lineCap="round",i.lineWidth=e*.028;let u=(d,f,x)=>{let[b,m,g,y]=y1[f],R=(p,_)=>d+p*a+(2-_)*l*.06,S=e*.02,I=Math.sign(g-b)*S,T=Math.sign(y-m)*S;i.strokeStyle=x?o:"rgba(255,110,40,.07)",i.shadowColor=o,i.shadowBlur=x?e*.035:0,i.beginPath(),i.moveTo(R(b,m)+I,c+m*l+T),i.lineTo(R(g,y)-I,c+y*l-T),i.stroke()};[...r].forEach((d,f)=>{for(let x of"abcdefg")u(e*h[f],x,d!==" "&&v1[d].includes(x))}),i.shadowBlur=e*.03,i.fillStyle=o;for(let d of[.38,.64])i.beginPath(),i.arc(e*.51,t*d,e*.017,0,Ji),i.fill();i.shadowBlur=0}var ml=class{constructor(e,{leinwand:t=!1}={}){this.leinwand=t,this.flaeche=e,this.uhren=[],this.anim=new Set,this.zeit=0,this.lebt=!0,this.yaw=this.zielYaw=-.5,this.pitch=this.zielPitch=.22,this.schwung=0,this.selbst=0,this.lage={x:0,y:0,s:1},this.zielLage={x:0,y:0,s:1},this.nah=0,this.zielNah=0,this.nahPlatz=0,this.wackel=0,this.rest=1;let n=this.r=new cl({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.toneMapping=Ur,n.toneMappingExposure=1.02,t&&(n.shadowMap.enabled=!0,n.shadowMap.type=Vi);let s=this.szene=new Fi,r=new Fs(n);this.umgebung=r.fromScene(new dl,.04),s.environment=this.umgebung.texture,s.environmentIntensity=.4,r.dispose(),this.kam=new Gt(30,1,.1,60),s.add(new Pr("#a9c4ff","#2a1a14",.45));let o=new zr("#fff0d8",2.5);o.position.set(3.5,5.5,6),s.add(o),t&&(o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:2,far:16}),o.shadow.bias=-6e-4,o.shadow.normalBias=.02,o.shadow.radius=3);let a=new Sn("#4f8dff",26,14);a.position.set(-5,1.5,1.5),s.add(a);let l=new Sn("#ff3f8a",5,6);l.position.set(4.5,-1.5,-2.5),s.add(l),this.traeger=new Ct,this.kipp=new Ct,this.bombe=new Ct,this.traeger.add(this.kipp),this.kipp.add(this.bombe),s.add(this.traeger),this.stoffe(),this.koerper(),this.aufsatz(),this.funken(),t&&this.podest(),this.groesse(),this.beob=new ResizeObserver(()=>this.groesse()),this.beob.observe(e.parentElement),this.letzte=performance.now();let c=h=>{this.lebt&&(this.raf=requestAnimationFrame(c),this.bild(h))};this.raf=requestAnimationFrame(c)}stoffe(){let e=en(256,256,(n,s,r)=>{n.fillStyle="#8d8d8d",n.fillRect(0,0,s,r);let o=Dt.zufall(3);for(let a=0;a<2600;a++){let l=90+o()*110|0;n.fillStyle=`rgba(${l},${l},${l},.35)`,n.beginPath(),n.arc(o()*s,o()*r,1+o()*3.2,0,Ji),n.fill()}});e.colorSpace=Rn,e.wrapS=e.wrapT=Ui,e.repeat.set(2,2);let t=n=>new gt(n);this.m={lack:t({color:"#7c1f22",metalness:.55,roughness:.62,roughnessMap:e,bumpMap:e,bumpScale:.7}),stahl:t({color:"#aab4c2",metalness:.95,roughness:.34,roughnessMap:e}),dunkel:t({color:"#1b2030",metalness:.75,roughness:.5}),messing:t({color:"#e0a83c",metalness:1,roughness:.27}),schwarz:t({color:"#0b0d13",metalness:.2,roughness:.75}),gummi:t({color:"#15171d",metalness:0,roughness:.55}),glas:new Rr({color:"#dff0ff",metalness:0,roughness:.06,transparent:!0,opacity:.22,clearcoat:1,depthWrite:!1})}}netz(e,t,n=0,s=0,r=0,o=this.bombe){let a=new wt(e,t);return a.position.set(n,s,r),this.leinwand&&(a.castShadow=!0,a.receiveShadow=!0),o.add(a),a}koerper(){let e=this.m;this.netz(new qt(Zi,ai,$n,4,.13),e.lack);let t=new qt(Zi-.3,.1,.1,2,.03),n=new qt(.1,ai-.3,.1,2,.03),s=new qt(.1,.1,$n-.3,2,.03),r=new qt(.3,.3,.3,4,.07);for(let u of[-1,1])for(let d of[-1,1]){this.netz(t,e.stahl,0,u*(ai/2-.03),d*($n/2-.03)),this.netz(n,e.stahl,u*(Zi/2-.03),0,d*($n/2-.03)),this.netz(s,e.stahl,u*(Zi/2-.03),d*(ai/2-.03),0);for(let f of[-1,1])this.netz(r,e.messing,u*(Zi/2-.09),d*(ai/2-.09),f*($n/2-.09))}let o=[];for(let u of[-1,1])for(let d=0;d<4;d++)for(let f=0;f<3;f++)o.push([(d-1.5)*(Jt+pl),(f-1)*(Jt+pl),u*($n/2+.012),"z"]);for(let u of[-1,1])for(let d of[-1,1])for(let f of[-1,1])o.push([u*(Zi/2+.012),d*(ai/2-.3),f*($n/2-.2),"x"]);let a=new zt(.036,.042,.03,10),l=new bi(a,e.stahl,o.length),c=new Tt;o.forEach(([u,d,f,x],b)=>{c.position.set(u,d,f),c.rotation.set(x==="z"?Math.PI/2:0,0,x==="x"?Math.PI/2:0),c.updateMatrix(),l.setMatrixAt(b,c.matrix)}),this.bombe.add(l);for(let u of[-1,1])for(let d of[-1,1])this.netz(new zt(.15,.18,.12,20),e.gummi,u*1.45,-ai/2-.05,d*.5);let h=this.netz(new Zt(1.9,.66),new gt({map:en(768,256,(u,d,f)=>{u.fillStyle="#e9dfc4",u.fillRect(0,0,d,f),tn(u,"Bitte nicht umdrehen",d/2,f*.36,78,"#1a1d26"),tn(u,"Sie haben sie umgedreht, oder?",d/2,f*.7,44,"#8f2420","Eng")}),roughness:.8}),0,-ai/2-.006,0);h.rotation.x=Math.PI/2,this.wechsel=new Ct,this.bombe.add(this.wechsel)}aufsatz(){let e=this.m,t=ai/2,n=(u,d,f)=>new gt({roughness:.6,map:en(512,256,(x,b,m)=>{x.fillStyle=u,x.fillRect(0,0,b,m),x.fillStyle=d,x.fillRect(0,0,b,18),x.fillRect(0,m-18,b,18);for(let g of[b*.25,b*.75])x.save(),x.translate(g,m/2),x.rotate(Math.PI/2),tn(x,f,0,0,74,d,"Titel",m*.8),x.restore()})}),s=n("#c3202b","#ffd36a","WUMMS"),r=new gt({color:"#e9d9b0",roughness:.85}),o=new zt(.17,.17,1.5,24),a=new Ct;a.position.set(-.72,t+.2,0),this.bombe.add(a);for(let[u,d]of[[0,-.36],[0,0],[0,.36],[.31,-.18],[.31,.18]]){let f=this.netz(o,[s,r,r],0,u,d,a);f.rotation.z=Math.PI/2,f.rotation.x=u*9+d*5}for(let u of[-.42,.42]){let d=new vi([[0,-.18,-.55],[0,.12,-.56],[0,.47,-.3],[0,.51,0],[0,.47,.3],[0,.12,.56],[0,-.18,.55]].map(f=>new F(...f)));this.netz(new Gi(d,30,.035,8),e.gummi,u,0,0,a)}this.raketen=[],[["#2f86ea","#f4f0e2","JENA",.55,-.2,.95],["#f4f0e2","#d8262f","2027",1,.22,1.15],["#2fae5c","#ffe08a","ZISCH",1.42,-.18,.85]].forEach(([u,d,f,x,b,m])=>{this.netz(new zt(.2,.22,.36,24),e.dunkel,x,t+.18,b),this.netz(new Cs(.2,.025,8,28),e.messing,x,t+.36,b).rotation.x=Math.PI/2;let g=new Ct;g.position.set(x,t+.24,b),this.bombe.add(g),this.netz(new zt(.15,.15,m,24),[n(u,d,f),r,r],0,m/2,0,g),this.netz(new br(.2,.36,24),new gt({color:d,roughness:.45,metalness:.1}),0,m+.18,0,g),this.raketen.push(g),g.userData.heim=g.position.clone()});let l=(u,d)=>this.netz(new Gi(new vi(d.map(f=>new F(...f))),40,.032,8),new gt({color:u,roughness:.38})),c=$n/2;l("#ffc12e",[[.02,t+.2,.3],[.2,t+.42,.5],[.32,t+.2,c+.04],[.3,t-.02,c+.09],[.3,t-.16,c+.02]]),l("#2f86ea",[[.02,t+.18,.05],[.24,t+.5,.35],[.16,t+.22,c+.05],[.14,t,c+.1],[.16,t-.16,c+.02]]),l("#2fae5c",[[1.42,t+.06,-.3],[1.5,t+.2,-.62],[1.5,t+.06,-c-.06],[1.2,t-.02,-c-.09],[.9,t-.12,-c-.02]]),l("#e5402c",[[-1.46,t+.2,-.2],[-1.68,t+.34,-.36],[-1.76,t+.1,-c+.1],[-1.6,t,-c-.08],[-1.2,t-.12,-c-.02]]),l("#f7f3e6",[[-1.46,t+.2,.2],[-1.75,t+.36,.36],[-1.92,t+.05,.3],[-1.92,t-.12,.24],[-1.86,t-.24,.24]]),this.schnur=new vi([[-.72,t+.62,0],[-.78,t+.95,.05],[-.45,t+1.2,.12],[-.05,t+.98,.2],[-.2,t+.72,.34],[-.62,t+.86,.46],[-1,t+1.18,.36],[-1.42,t+1.3,.1],[-1.7,t+1.05,-.05]].map(u=>new F(...u)));let h=en(64,64,u=>{u.fillStyle="#d9c39a",u.fillRect(0,0,64,64),u.strokeStyle="#6b5433",u.lineWidth=9;for(let d=-64;d<128;d+=26)u.beginPath(),u.moveTo(d,64),u.lineTo(d+64,0),u.stroke()});h.wrapS=h.wrapT=Ui,h.repeat.set(30,1),this.schnurN=160,this.lunte=this.netz(new Gi(this.schnur,this.schnurN,.042,8),new gt({map:h,roughness:.95})),this.glut=this.netz(new Rs(.06,12,8),new wn({color:"#fff2b0"})),this.glut.castShadow=!1,this.glutLicht=new Sn("#ff9a2e",0,5),this.bombe.add(this.glutLicht)}schein(){return this._schein??=en(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"#fff"),t.addColorStop(.25,"rgba(255,255,255,.8)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64)})}punkte(e,t,n){let s=new Vt;s.setAttribute("position",new Kt(new Float32Array(e*3).fill(999),3)),s.setAttribute("color",new Kt(new Float32Array(e*3),3));let r=new pr(s,new Ss({size:t,map:this.schein(),vertexColors:!0,transparent:!0,blending:Ns,depthWrite:!1}));return r.frustumCulled=!1,n.add(r),{p:r,t:Array.from({length:e},()=>({l:0})),i:0}}funken(){this.fk=this.punkte(this.leinwand?90:40,.09,this.bombe),this.brennt=!1}podest(){let e=new Ct;e.position.y=-2.35,this.szene.add(e),this.podestG=e;let t=this.netz(new zt(2.7,2.9,.22,72),new gt({color:"#0c1228",metalness:.55,roughness:.5,envMapIntensity:.25}),0,0,0,e);t.castShadow=!1,this.ring=this.netz(new Cs(2.62,.035,10,96),new wn({color:"#ffc53d"}),0,.12,0,e),this.ring.rotation.x=Math.PI/2,this.ring.castShadow=!1;let n=this.netz(new zt(1.5,2.4,1.5,48,1,!0),new wn({transparent:!0,opacity:.16,side:fn,depthWrite:!1,blending:Ns,map:en(8,128,(s,r,o)=>{let a=s.createLinearGradient(0,0,0,o);a.addColorStop(0,"#000"),a.addColorStop(1,"#ffb43b"),s.fillStyle=a,s.fillRect(0,0,r,o)})}),0,.85,0,e);n.castShadow=n.receiveShadow=!1}runde(e){this.leere(),this.typen=e.typen;let t=this.m;this.module=[],this.ziele=[];let n=bf[e.typen.length]||bf[7],s=new Set([1,...n]),r=(()=>{let l=Jt/2,c=Jt/2-.09,h=new Ts,u=new Bi;return h.moveTo(-l,-l),h.lineTo(l,-l),h.lineTo(l,l),h.lineTo(-l,l),h.closePath(),u.moveTo(-c,-c),u.lineTo(-c,c),u.lineTo(c,c),u.lineTo(c,-c),u.closePath(),h.holes.push(u),new Ar(h,{depth:.09,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2})})();this.platzGruppe=l=>{let c=new Ct,h=l>5,u=l%6;return c.position.set((h?-1:1)*b1(u%3),_1(Math.floor(u/3)),(h?-1:1)*($n/2)),c.rotation.y=h?Math.PI:0,this.wechsel.add(c),c},this.bauUhr(this.platzGruppe(1),r,e.fehler||0),e.typen.forEach((l,c)=>{let h=this.platzGruppe(n[c]),u=Dt.module.find(x=>x.id===l),d={i:c,typ:l,platz:n[c],g:h,fertig:!1,klappen:[]};this.netz(r,t.stahl,0,0,0,h),d.led=this.netz(new Rs(.042,14,10),new gt({color:"#3a0d0a",emissive:"#ff3a22",emissiveIntensity:1.4,roughness:.3}),Jt/2-.045,Jt/2-.045,.1,h),d.led.castShadow=!1;let f=Jt-.18;if(this.leinwand){d.innen=this.netz(new Zt(f,f),new gt({color:"#0b120e",emissive:"#ffffff",emissiveIntensity:0,emissiveMap:this.gutTextur(),roughness:.6}),0,0,.012,h);let x=hh(512,512,(b,m,g)=>this.maleKlappe(b,m,g,l,u));for(let b of[-1,1]){let m=new Ct;m.position.set(b*f/2,0,.07),h.add(m);let g=new Oi(x);g.colorSpace=Nt,g.anisotropy=4,g.repeat.set(.5,1),g.offset.set(b<0?0:.5,0);let y=new gt({map:g,metalness:.7,roughness:.42,bumpMap:g,bumpScale:.8});this.netz(new jt(f/2-.006,f,.035),[t.stahl,t.stahl,t.stahl,t.stahl,y,t.stahl],-b*f/4,0,0,m),d.klappen.push({angel:m,s:b})}}else{d.tafel=new gt({map:en(384,384,(b,m,g)=>this.maleTafel(b,m,g,l,u,!1)),roughness:.42,metalness:.25,emissive:"#ffffff",emissiveIntensity:.22}),d.tafel.emissiveMap=d.tafel.map;let x=this.netz(new jt(f,f,.05),[t.dunkel,t.dunkel,t.dunkel,t.dunkel,d.tafel,t.dunkel],0,0,.035,h);x.userData.i=c,this.ziele.push(x)}this.module.push(d)});let o=[this.dekoGitter,this.dekoSchild,this.dekoStreifen],a=0;for(let l=0;l<12;l++)if(!s.has(l)){let c=this.platzGruppe(l);o[(a+++l)%3].call(this,c)}this.merkmale(e.M),e.fertig?.forEach((l,c)=>{l&&this.fertig(c,!0)})}leere(){this.wechsel.traverse(e=>{e.isMesh&&(e.geometry.dispose(),(Array.isArray(e.material)?e.material:[e.material]).forEach(t=>{Object.values(this.m).includes(t)||(t.map?.dispose(),t.dispose())}))}),this.wechsel.clear()}gutTextur(){return this._gut??=en(256,256,(e,t,n)=>{let s=e.createRadialGradient(t/2,n/2,10,t/2,n/2,t*.7);s.addColorStop(0,"#2fe07a"),s.addColorStop(1,"#06361c"),e.fillStyle=s,e.fillRect(0,0,t,n),e.strokeStyle="#f2fff6",e.lineWidth=30,e.lineCap=e.lineJoin="round",e.beginPath(),e.moveTo(66,134),e.lineTo(112,180),e.lineTo(194,78),e.stroke()})}maleKlappe(e,t,n,s,r){let o=e.createLinearGradient(0,0,t,n);o.addColorStop(0,"#9aa5b5"),o.addColorStop(.5,"#c6ced9"),o.addColorStop(1,"#818c9d"),e.fillStyle=o,e.fillRect(0,0,t,n),fl(e,t,n,90,.22),e.save(),e.beginPath(),e.rect(0,0,t,58),e.rect(0,n-58,t,58),e.clip(),vf(e,t,n,34),e.restore(),_f(e,s,t/2,n*.43,210,"#1b2233",6.5),tn(e,r.name,t/2,n*.755,74,"#1b2233","Titel",t*.9),e.fillStyle="rgba(0,0,0,.55)",e.fillRect(t/2-3,0,6,n)}maleTafel(e,t,n,s,r,o){let a=e.createLinearGradient(0,0,0,n);a.addColorStop(0,o?"#1c7a44":"#f8ecca"),a.addColorStop(1,o?"#0c3f22":"#dcc792"),e.fillStyle=a,e.fillRect(0,0,t,n);let l=o?"#dfffe9":"#1d2436";e.fillStyle=o?"#0a2f1a":"#1d2436",e.fillRect(0,0,t,84),tn(e,r.name,t/2,45,62,o?"#8ff0b2":"#ffc53d","Titel",t*.92),o?(e.strokeStyle=l,e.lineWidth=34,e.lineCap=e.lineJoin="round",e.beginPath(),e.moveTo(t*.27,n*.62),e.lineTo(t*.44,n*.77),e.lineTo(t*.74,n*.42),e.stroke()):_f(e,s,t/2,n*.61,210,l,6)}bauUhr(e,t,n){let s=this.m;this.netz(t,s.messing,0,0,0,e),this.netz(new Zt(Jt-.16,Jt-.16),s.schwarz,0,0,.01,e),this.uhrC=hh(384,224,()=>{}),this.uhrT=new Oi(this.uhrC),this.uhrT.colorSpace=Nt;let r=this.netz(new qt(.88,.52,.06,3,.03),s.dunkel,0,.17,.04,e);r.castShadow=!1;let o=this.netz(new Zt(.8,.46),new wn({map:this.uhrT,toneMapped:!1}),0,.17,.0725,e);o.castShadow=!1,this.uhrLicht=new Sn("#ff6a1c",1.6,2.2),this.uhrLicht.position.set(0,.17,.5),e.add(this.uhrLicht),this.uhrS=-1,this.uhr(this.uhrWert??300),this.sicher=[0,1,2].map(a=>{let l=(a-1)*.29,c=new Ct;c.position.set(l,-.29,.08),e.add(c);for(let u of[-.13,.13])this.netz(new zt(.072,.072,.08,18),s.messing,0,u,0,c);this.netz(new zt(.06,.06,.2,18,1,!0),s.glas,0,0,0,c).castShadow=!1;let h=this.netz(new zt(.014,.014,.2,8),new wn({color:"#ffd98a"}),0,0,0,c);return h.castShadow=!1,{q:c,draht:h}}),this.fehler(n,!0)}dekoGitter(e){let t=this.m;this.netz(new qt(Jt-.05,Jt-.05,.05,2,.02),t.dunkel,0,0,.02,e);let n=new qt(.8,.055,.05,2,.02);for(let s=0;s<6;s++)this.netz(n,t.stahl,0,-.33+s*.132,.055,e).rotation.x=.5}dekoTafel(e,t){this.netz(new qt(Jt-.05,Jt-.05,.05,2,.02),this.m.stahl,0,0,.02,e),this.netz(new Zt(.9,.9),new gt({map:en(384,384,t),roughness:.55,metalness:.25}),0,0,.047,e).castShadow=!1}dekoSchild(e){this.dekoTafel(e,(t,n,s)=>{t.fillStyle="#f3b51d",t.fillRect(0,0,n,s),t.strokeStyle="#17191f",t.lineWidth=14,ch(t,14,14,n-28,s-28,26),t.stroke(),tn(t,"WUMMS",n/2,132,118,"#17191f","Titel",n*.82),tn(t,"3000",n/2,232,118,"#17191f"),tn(t,"nicht im Wohnzimmer",n/2,318,38,"#17191f","Eng"),fl(t,n,s,40,.3)})}dekoStreifen(e){this.dekoTafel(e,(t,n,s)=>{vf(t,n,s,44),t.fillStyle="#e9dfc4",ch(t,40,120,n-80,144,10),t.fill(),tn(t,"Hier ist nichts",n/2,172,54,"#17191f"),tn(t,"Ehrlich.",n/2,226,38,"#8f2420","Eng"),fl(t,n,s,40,.3)})}merkmale(e){let t=this.m,n=h=>{let u=new Ct;return u.position.x=h*Zi/2,u.rotation.y=h*Math.PI/2,this.wechsel.add(u),u},s=n(1),r=n(-1);this.netz(new qt(1.24,.6,.05,2,.02),t.messing,0,.64,.02,s),this.netz(new Zt(1.16,.52),new gt({metalness:.35,roughness:.45,map:en(640,288,(h,u,d)=>{let f=h.createLinearGradient(0,0,u,d);f.addColorStop(0,"#dfe4ea"),f.addColorStop(.5,"#ffffff"),f.addColorStop(1,"#c9d0d8"),h.fillStyle=f,h.fillRect(0,0,u,d),fl(h,u,d,50,.16),tn(h,"SERIENNUMMER",u/2,52,46,"#8f2420","Eng"),tn(h,e.serie,u/2,176,176,"#11151f","Titel",u*.94)})}),0,.64,.05,s).castShadow=!1,Dt.schilder.forEach((h,u)=>{let d=e.schilder[h],f=(u%2?1:-1)*.32,x=-.16-Math.floor(u/2)*.5;this.netz(new qt(.6,.42,.09,3,.03),t.dunkel,f,x,.035,s);let b=en(256,170,(m,g,y)=>{if(m.fillStyle=d?"#ffcf4a":"#20242e",m.fillRect(0,0,g,y),d){let R=m.createRadialGradient(g/2,y/2,10,g/2,y/2,g*.6);R.addColorStop(0,"#fff6cf"),R.addColorStop(1,"rgba(255,190,40,0)"),m.fillStyle=R,m.fillRect(0,0,g,y)}tn(m,h,g/2,y/2+6,118,d?"#3a1d00":"#59606f","Titel",g*.88)});this.netz(new Zt(.52,.345),d?new wn({map:b,toneMapped:!1}):new gt({map:b,roughness:.3}),f,x,.083,s).castShadow=!1}),this.netz(new qt(1.28,1.02,.06,3,.03),t.dunkel,0,.5,.01,r),this.netz(new Zt(1.18,.92),t.schwarz,0,.5,.045,r).castShadow=!1;let o=new gt({roughness:.38,metalness:.45,map:en(256,256,(h,u,d)=>{h.fillStyle="#1b1d24",h.fillRect(0,0,u,d),h.fillStyle="#d98b22",h.fillRect(0,0,u,d*.3);for(let f of[.25,.75])h.save(),h.translate(u*f,d*.65),h.rotate(-Math.PI/2),tn(h,"ZAPP",0,0,54,"#ffc53d"),h.restore()})});for(let h=0;h<4;h++){let u=(h-1.5)*.28;for(let d of[.07,.93])this.netz(new qt(.2,.05,.12,2,.015),t.stahl,u,d,.08,r);h>=e.batterien||(this.netz(new zt(.115,.115,.7,24),[o,t.stahl,t.messing],u,.48,.13,r).rotation.y=-Math.PI/4,this.netz(new zt(.045,.045,.07,16),t.stahl,u,.86,.13,r))}let a=new gt({transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}),l=this.netz(new Zt(1.06,.92),a,0,-.62,.02,r);l.rotation.z=.09,l.castShadow=!1,l.visible=!1;let c=new Image;c.onload=()=>{this.lebt&&(a.map=en(720,620,(h,u,d)=>{h.lineJoin="round",h.fillStyle="#fff",ch(h,12,12,u-24,d-24,90),h.fill(),h.drawImage(c,60,40,u-120,(u-120)*62/72)}),a.needsUpdate=!0,l.visible=!0)},c.src="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="620" viewBox="0 0 72 62" fill="none" stroke="#14181f" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round">${gf[e.aufkleber]}</svg>`)}spiele(e,t,n){let s={t:0,dauer:e,f:t,fertig:n};return this.anim.add(s),t(0),s}uhr(e,t=e<=30){this.uhrWert=e,!(!this.uhrC||e===this.uhrS&&t===this.uhrE)&&(this.uhrS=e,this.uhrE=t,M1(this.uhrC.getContext("2d"),384,224,e,t),this.uhrT.needsUpdate=!0,this.uhrLicht&&(this.uhrLicht.color.set(t?"#ff2a12":"#ff6a1c"),this.uhrLicht.intensity=t?4:1.6))}fertig(e,t){let n=this.module?.[e];if(!(!n||n.fertig))if(n.fertig=!0,n.led.material.color.set("#0c3a1e"),n.led.material.emissive.set("#3dff8a"),n.led.material.emissiveIntensity=2.2,this.leinwand){let s=r=>{let o=t?1:r<.7?1.12*Math.sin(r/.7*Math.PI/2):1.12-.12*Math.sin((r-.7)/.3*Math.PI/2);n.klappen.forEach(({angel:a,s:l})=>{a.rotation.y=l*1.95*o}),n.innen.material.emissiveIntensity=1.25*Math.min(1,o)};t?s(1):this.spiele(.55,s)}else{let s=Dt.module.find(r=>r.id===n.typ);n.tafel.map.dispose(),n.tafel.map=n.tafel.emissiveMap=en(384,384,(r,o,a)=>this.maleTafel(r,o,a,n.typ,s,!0)),n.tafel.needsUpdate=!0}}fehler(e,t){this.sicher?.forEach((n,s)=>{let r=s<e;r&&n.draht.visible&&!t&&(this.wackel=1,this.spritz()),n.draht.visible=!r})}spritz(){for(let e=0;e<24;e++)this.funke(this.fk,new F((e%3-1)*.29,.3,$n/2+.15),2.6,.7,"#ffcf6a")}zuend(e,t=1){this.brennt=e,this.rest=Math.max(.02,Math.min(1,t));let n=Math.max(1,Math.round(this.rest*this.schnurN));this.lunte.geometry.setDrawRange(0,n*8*6),this.glut.visible=e,this.glutLicht.visible=e;let s=this.schnur.getPoint(n/this.schnurN);this.glut.position.copy(s),this.glutLicht.position.copy(s)}funke(e,t,n,s,r){let o=e.t[e.i=(e.i+1)%e.t.length],a=Math.random()*Ji,l=Math.random()*2-1,c=Math.sqrt(1-l*l),h=n*(.4+Math.random()*.6);Object.assign(o,{x:t.x,y:t.y,z:t.z,vx:Math.cos(a)*c*h,vy:l*h+n*.25,vz:Math.sin(a)*c*h,l:s,a:s,f:(this._f??=new Map).get(r)||(this._f.set(r,new Xe(r)),this._f.get(r))})}rechne(e,t,n,s=1){let r=e.p.geometry.attributes.position,o=e.p.geometry.attributes.color;e.t.forEach((a,l)=>{if(a.l<=0){a.l>-1&&(r.setXYZ(l,999,999,999),a.l=-1);return}a.l-=t,a.vy-=n*t;let c=Math.pow(s,t*60);a.vx*=c,a.vy*=c,a.vz*=c,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t;let h=Math.max(0,a.l/a.a);r.setXYZ(l,a.x,a.y,a.z),o.setXYZ(l,a.f.r*h,a.f.g*h,a.f.b*h*h)}),r.needsUpdate=o.needsUpdate=!0}knall(){this.zuend(!1),this.traeger.visible=!1;let e=260,t=this.m,n=this.traeger.position.clone(),s=new bi(new jt(.24,.17,.025),new gt({color:"#fff",metalness:.6,roughness:.5}),e),r=new Tt,o=["#7c1f22","#aab4c2","#e0a83c","#c3202b","#1b2030","#f3b51d"],a=Array.from({length:e},(f,x)=>{s.setColorAt(x,new Xe(o[x%6]));let b=Math.random()*Ji,m=Math.random()*2-.8,g=3+Math.random()*9;return{p:new F((Math.random()-.5)*3,(Math.random()-.5)*2,(Math.random()-.5)*1.4).add(n),v:new F(Math.cos(b)*g*.8,m*g*.6+1.5,Math.sin(b)*g*.45-1),d:new F(Math.random()*9,Math.random()*9,Math.random()*9),s:.3+Math.random()**3*1.7}});s.frustumCulled=!1,this.szene.add(s);let l=this.punkte(700,1.7,this.szene),c=this.punkte(260,.16,this.szene),h=new Sn("#ffb04a",900,40);h.position.copy(n).z+=2,this.szene.add(h);for(let f=0;f<700;f++)this.funke(l,n,9,.6+Math.random()*1.3,["#ffb03a","#ff5a1a","#c92a0c","#ffe9a8"][f%4]);for(let f=0;f<260;f++)this.funke(c,n,13,1+Math.random()*2,"#ffc766");this.wackel=3;let u=0,d=5;this.knallTeile=[s,l.p,c.p,h],this.spiele(d,f=>{let x=Math.min(.05,(f-u)*d);u=f,x&&(h.intensity*=Math.pow(.9,x*60),this.rechne(l,x,-.6,.94),this.rechne(c,x,4,.985),a.forEach((b,m)=>{b.v.y-=6.5*x,b.p.addScaledVector(b.v,x),b.p.y<-2.15&&(b.p.y=-2.15,b.v.y*=-.35,b.v.x*=.7,b.v.z*=.7,b.d.multiplyScalar(.6)),r.position.copy(b.p),r.rotation.set(b.d.x*f*2,b.d.y*f*2,b.d.z*f*2),r.scale.setScalar(b.s),r.updateMatrix(),s.setMatrixAt(m,r.matrix)}),s.instanceMatrix.needsUpdate=!0)})}sieg(){this.zuend(!1),this.schweif=this.punkte(160,.22,this.bombe),this.raketen.forEach((e,t)=>setTimeout(()=>{if(!this.lebt||!this.schweif)return;let n=0;this.spiele(2.2,s=>{e.position.y=e.userData.heim.y+14*s*s;let r=e.position.clone();if(s>n&&s<.95)for(let o=0;o<3;o++)this.funke(this.schweif,r,.7,.8,"#ffd27a");n=s},()=>{e.visible=!1})},250+t*420))}ganz(){this.anim.clear(),this.traeger.visible=!0,this.knallTeile?.forEach(e=>this.szene.remove(e)),this.knallTeile=null,this.schweif&&(this.bombe.remove(this.schweif.p),this.schweif=null),this.raketen.forEach(e=>{e.position.copy(e.userData.heim),e.visible=!0}),this.wackel=0,this.nah=this.zielNah=0,this.zuend(!1,1)}dreh(e,t,n){this.zielYaw=e,this.zielPitch=Math.max(-1.25,Math.min(1.25,t)),n&&(this.yaw=this.zielYaw,this.pitch=this.zielPitch)}schieb(e,t){this.zielYaw+=e,this.dreh(this.zielYaw,this.zielPitch+t)}platz(e){return this.module[e].platz}schau(e,t){let n=this.platz(e)>5?Math.PI:0,s=Math.round((this.zielYaw-n)/Ji)*Ji+n;this.dreh(s,0),this.zielNah=t?1:0;let r=this.module[e].g.position;this.nahOrt=new F((n?-1:1)*r.x,r.y,0)}weg(){this.zielNah=0}treffer(e,t){let n=this.flaeche.getBoundingClientRect(),s=new kr;s.setFromCamera(new ve((e-n.left)/n.width*2-1,1-(t-n.top)/n.height*2),this.kam);let r=s.intersectObject(this.bombe,!0).find(o=>o.object.isMesh);return r&&r.object.userData.i!==void 0?r.object.userData.i:-1}groesse(){let e=this.flaeche.parentElement,t=Math.max(1,e.clientWidth),n=Math.max(1,e.clientHeight),s=Math.min(devicePixelRatio||1,this.leinwand?1.5:2,Math.sqrt((this.leinwand?32e5:16e5)/(t*n)))*[1,.85,.72,.6,.5][this.stufe||0];this.r.setPixelRatio(s),this.r.setSize(t,n,!1),this.kam.aspect=t/n;let r=this.kam.fov*Math.PI/360,o=Math.atan(Math.tan(r)*this.kam.aspect);this.abstand=this.leinwand?9.6:Math.max(2.35/Math.tan(o),2.9/Math.tan(r)),this.kam.updateProjectionMatrix()}sparen(e){if(this.stufe>=2&&this.leinwand&&(this.r.shadowMap.needsUpdate=(this.takt=(this.takt||0)+1)%3===0),this.fest||e>250||e<1)return;let t=this.probe??={n:0,s:0};if(t.s+=e,++t.n<70)return;let n=t.s/t.n;if(this.probe=null,n<21){this.zuletzt=n;return}let s=this.stufe||0;if(s===0&&(this.vorher=n),s>=2&&n>this.vorher*.9){this.stufe=0,this.fest=!0,this.r.shadowMap.autoUpdate=!0,this.groesse();return}if(s>=(this.leinwand?4:2)){this.fest=!0;return}this.stufe=s+1,this.stufe>=2&&(this.r.shadowMap.autoUpdate=!1),this.groesse()}bild(e){let t=e-this.letzte,n=Math.max(0,Math.min(.05,t/1e3));this.letzte=e,this.sparen(t),this.zeit+=n;let s=1-Math.pow(6e-4,n),r=1-Math.pow(.02,n);this.selbst&&(this.zielYaw+=this.selbst*n),this.yaw+=(this.zielYaw-this.yaw)*s,this.pitch+=(this.zielPitch-this.pitch)*s,this.nah+=(this.zielNah-this.nah)*s;for(let f of["x","y","s"])this.lage[f]+=(this.zielLage[f]-this.lage[f])*r;let o=this.leinwand?Math.sin(this.zeit*1.3)*.04:0;this.traeger.position.set(this.lage.x,this.lage.y+o-(this.leinwand?0:.32)*(1-this.nah),0),this.traeger.scale.setScalar(this.lage.s),this.kipp.rotation.x=this.pitch,this.bombe.rotation.y=this.yaw,this.podestG&&(this.podestG.position.x=this.lage.x,this.podestG.position.y=-2.4*this.lage.s+this.lage.y,this.podestG.scale.setScalar(this.lage.s));for(let f of this.anim)f.t=Math.min(1,f.t+n/f.dauer),f.f(f.t),f.t>=1&&(this.anim.delete(f),f.fertig?.());if(this.brennt){let f=this.glut.position;for(let x=0;x<(this.leinwand?2:1);x++)this.funke(this.fk,f,1.5,.45,Math.random()<.5?"#ffd27a":"#ff8a2a");this.glutLicht.intensity=5+Math.random()*5,this.glut.scale.setScalar(.8+Math.random()*.6)}this.rechne(this.fk,n,3.2),this.schweif&&this.rechne(this.schweif,n,1);let a=.5+.5*Math.sin(this.zeit*5);this.module?.forEach(f=>{f.fertig||(f.led.material.emissiveIntensity=.5+1.8*a)}),this.wackel=Math.max(0,this.wackel-n*1.9);let l=this.wackel*this.wackel*.06,c=()=>(Math.random()-.5)*l,h=this.nahOrt,u=this.nah,d=this.abstand*(1-u)+3.1*u;this.kam.position.set((h?h.x*u:0)+c(),(this.leinwand?.75:.1)*(1-u)+(h?h.y*u:0)+c(),d+(u?.8*u:0)),this.kam.lookAt((h?h.x*u:0)+c(),(h?h.y*u:0)+(this.leinwand?.12:0)*(1-u),0),this.r.render(this.szene,this.kam)}ende(){this.lebt=!1,cancelAnimationFrame(this.raf),this.beob.disconnect(),this.leere(),this.szene.traverse(e=>{e.geometry?.dispose?.()}),this.umgebung.dispose(),this.r.dispose(),this.r.forceContextLoss()}};var yf=["#ffc53d","#ff4d3a","#3fb4ff","#8ee04a","#ff5fae","#b98cff"],uh=i=>i[Math.floor(Math.random()*i.length)],gl=class{constructor(e,t){this.ton=t,this.bild=document.createElement("canvas"),this.feuer=document.createElement("canvas"),this.bild.className="stadt",this.feuer.className="feuer",e.append(this.feuer,this.bild),this.g=this.feuer.getContext("2d"),this.teile=[],this.raketen=[],this.art="fern",this.naechste=0,this.alt=0,this.lebt=!0,this.beob=new ResizeObserver(()=>this.mass()),this.beob.observe(e),this.mass();let n=s=>{this.lebt&&(this.raf=requestAnimationFrame(n),this.zeichne(s))};this.raf=requestAnimationFrame(n)}mass(){let e=this.bild.parentElement,t=this.B=Math.max(1,e.clientWidth),n=this.H=Math.max(1,e.clientHeight),s=this.f=Math.min(1,1400/t);this.feuer.width=t*s,this.feuer.height=n*s,this.g.setTransform(s,0,0,s,0,0),this.bild.width=t,this.bild.height=n,this.stadt(this.bild.getContext("2d"),t,n)}stadt(e,t,n){let s=Dt.zufall(2026),r=n/1080,o=n;e.clearRect(0,0,t,n);let a=(b,m,g,y,R)=>{e.beginPath(),e.moveTo(0,o);let S=I=>n*b-m*r*(Math.sin(I/t*5.2+y)*.6+Math.sin(I/t*11+y*2)*.25+Math.sin(I/t*2.3+y)*.6);for(let I=0;I<=t;I+=8)e.lineTo(I,S(I));e.lineTo(t,o),e.closePath(),e.fillStyle=g,e.fill();for(let I=0;I<R;I++){let T=s()*t,p=S(T)+14*r+s()*90*r;e.fillStyle=`rgba(255,${190+s()*50|0},120,${.25+s()*.5})`,e.fillRect(T,p,2.2*r,2.2*r)}return S},l=a(.6,80,"#131d45",.4,30);a(.68,55,"#0e1739",2.1,90);{let b=t*.86,m=l(b)+4*r;e.fillStyle="#131d45",e.fillRect(b,m-46*r,15*r,50*r),e.beginPath(),e.moveTo(b-3*r,m-46*r),e.lineTo(b+7.5*r,m-66*r),e.lineTo(b+18*r,m-46*r),e.fill(),e.fillStyle="#ffc97a",e.fillRect(b+6*r,m-36*r,3*r,5*r)}let c=(b,m,g,y,R,S,I,T=3.4)=>{for(let p=b+R*.6;p<b+g-T*r;p+=R)for(let _=m+S*.6;_<m+y-T*r;_+=S)s()<I&&(e.fillStyle=s()<.15?"#bcd6ff":`rgba(255,${196+s()*40|0},${110+s()*40|0},${.55+s()*.45})`,e.fillRect(p,_,T*r,T*1.35*r))},h=(b,m,g,y,R)=>{b*=r,m*=r,g*=r;let S=o-g;e.fillStyle=y,e.fillRect(b,S,m,g),R&&(e.beginPath(),e.moveTo(b-4*r,S),e.lineTo(b+m*.5,S-R*r),e.lineTo(b+m+4*r,S),e.fill()),c(b,S,m,g,13*r,18*r,.42)},u=t/r,d="#0a1030",f="#060a20";for(let b=-20;b<u;){let m=50+s()*80;h(b,m,150+s()*90,d,s()<.7?22+s()*26:0),b+=m+2}{let b=u*.155*r,m=118*r,g=610*r,y=o-g,R=e.createLinearGradient(b,0,b+m,0);R.addColorStop(0,"#0c1436"),R.addColorStop(.35,"#2a3c7c"),R.addColorStop(1,"#090f2a"),e.fillStyle=R,e.fillRect(b,y,m,g),e.beginPath(),e.ellipse(b+m/2,y,m/2,9*r,0,0,7),e.fill();for(let S=0;S<27;S++){let I=y+(18+S*21)*r;for(let T=0;T<11;T++){let p=(T+.5)/11*Math.PI,_=b+m/2-Math.cos(p)*m/2*.95;s()<.62&&(e.fillStyle=`rgba(255,${200+s()*40|0},130,${(.35+s()*.65)*(.35+.65*Math.sin(p))})`,e.fillRect(_-3.4*r*Math.sin(p),I,6.8*r*Math.sin(p),9*r))}}e.fillStyle="#1a2653",e.fillRect(b+m*.18,y-26*r,m*.64,22*r),e.fillStyle="#ffcf6a",e.fillRect(b+m*.2,y-18*r,m*.6,7*r),e.fillStyle="#1a2653",e.fillRect(b+m*.48,y-92*r,4*r,68*r),e.fillStyle="#ff4a4a",e.beginPath(),e.arc(b+m*.5,y-94*r,4.5*r,0,7),e.fill()}{let b=u*.29*r,m=o-330*r;e.fillStyle="#0c1335",e.fillRect(b,m,62*r,330*r),e.fillRect(b+50*r,o-215*r,190*r,215*r),e.beginPath(),e.moveTo(b+50*r,o-214*r),e.lineTo(b+78*r,o-300*r),e.lineTo(b+222*r,o-300*r),e.lineTo(b+246*r,o-214*r),e.fill(),e.beginPath(),e.moveTo(b-4*r,m),e.quadraticCurveTo(b+2*r,m-40*r,b+20*r,m-46*r),e.lineTo(b+20*r,m-72*r),e.quadraticCurveTo(b+31*r,m-92*r,b+31*r,m-140*r),e.quadraticCurveTo(b+31*r,m-92*r,b+42*r,m-72*r),e.lineTo(b+42*r,m-46*r),e.quadraticCurveTo(b+60*r,m-40*r,b+66*r,m),e.fill(),e.fillStyle="#ffd98a",e.beginPath(),e.arc(b+31*r,m+44*r,12*r,0,7),e.fill(),e.strokeStyle="#0c1335",e.lineWidth=2*r,e.beginPath(),e.moveTo(b+31*r,m+44*r),e.lineTo(b+31*r,m+35*r),e.moveTo(b+31*r,m+44*r),e.lineTo(b+28*r,m+37*r),e.stroke();for(let g=0;g<5;g++){let y=b+(86+g*32)*r;e.fillStyle="rgba(255,200,110,.75)",e.beginPath(),e.moveTo(y-6*r,o-80*r),e.lineTo(y-6*r,o-150*r),e.quadraticCurveTo(y,o-172*r,y+6*r,o-150*r),e.lineTo(y+6*r,o-80*r),e.fill()}}{let b=u*.76*r,m=84*r,g=330*r;e.fillStyle="#0d1538",e.fillRect(b,o-g,m,g),c(b,o-g,m,g,11*r,15*r,.6),e.fillStyle="#7fb4ff",e.fillRect(b+6*r,o-g+5*r,m-12*r,4*r);let y=u*.9*r;e.fillStyle="#17214d",e.beginPath(),e.arc(y,o-150*r,92*r,Math.PI,0),e.fill(),e.fillRect(y-92*r,o-150*r,184*r,150*r);let R=e.createLinearGradient(y-92*r,0,y+92*r,0);R.addColorStop(0,"rgba(120,170,255,.05)"),R.addColorStop(.35,"rgba(150,190,255,.35)"),R.addColorStop(1,"rgba(120,170,255,0)"),e.fillStyle=R,e.beginPath(),e.arc(y,o-150*r,92*r,Math.PI,0),e.fill();for(let S=0;S<9;S++)e.fillStyle="#ffcf80",e.fillRect(y+(-78+S*18)*r,o-120*r,8*r,34*r)}for(let b=-30;b<u;){let m=60+s()*100;h(b,m,40+s()*80,f,20+s()*34),b+=m+4}let x=e.createLinearGradient(0,n*.72,0,n);x.addColorStop(0,"rgba(5,8,26,0)"),x.addColorStop(1,"rgba(5,8,26,.72)"),e.globalCompositeOperation="source-atop",e.fillStyle=x,e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}zeig(e){this.art=e,this.naechste=0,this.bis=e==="sieg"?performance.now()+22e3:e==="knall"?performance.now()+2500:1/0,e==="spiel"&&(this.raketen=[])}platz(e){let t=e.fern,n=t?34:230,s=uh(yf),r=Math.random()<.4?uh(yf):s,o=uh(["kugel","kugel","ring","palme","doppel"]),a=(t?.38:1.9)*this.H/900;for(let l=0;l<n&&this.teile.length<2200;l++){let c=l/n*Math.PI*2+Math.random()*.1,h=(o==="ring"?3.6:o==="doppel"?l%2?4:2:Math.sqrt(Math.random())*4.4)*a;this.teile.push({x:e.x,y:e.y,vx:Math.cos(c)*h,vy:Math.sin(c)*h-(o==="palme"?1.3*a:0),l:1,a:(o==="palme"?.008:.013)*(t?1.3:1),f:l%2?s:r,d:t?1.4:4.6})}if(!t){let l=this.g,c=190*this.H/1080,h=l.createRadialGradient(e.x,e.y,0,e.x,e.y,c);h.addColorStop(0,"#fffbe8"),h.addColorStop(.15,s+"aa"),h.addColorStop(1,s+"00"),l.globalAlpha=1,l.fillStyle=h,l.fillRect(e.x-c,e.y-c,c*2,c*2)}t||this.ton?.peng?.(.24)}zeichne(e){let t=this.g,{B:n,H:s}=this,r=Math.max(0,Math.min(3,(e-this.alt)/16.7));if(this.alt=e,this.art!=="spiel"&&e>this.naechste&&e<this.bis){let o=this.art==="sieg";for(let a=0;a<(o?2:1);a++){let l=n*(.08+Math.random()*.84);this.raketen.push({x:l,y:s*(o?.9:.66),vx:(Math.random()-.5)*(o?1.6:.4),vy:-s/(o?60:150)*(.8+Math.random()*.35),z:e+(o?720:620)+Math.random()*260,fern:!o})}this.naechste=e+(o?430:1500+Math.random()*1800)}if(!this.teile.length&&!this.raketen.length){this.leer||(t.clearRect(0,0,n,s),this.leer=!0);return}this.leer=!1,t.globalCompositeOperation="destination-out",t.globalAlpha=(this.nr=(this.nr||0)+1)%6?.05:.36,t.fillStyle="#000",t.fillRect(0,0,n,s),t.globalCompositeOperation="source-over",t.lineCap="round",this.raketen=this.raketen.filter(o=>(o.x+=o.vx*r,o.y+=o.vy*r,o.vy*=.992,e>o.z?(this.platz(o),!1):(t.globalAlpha=.8,t.strokeStyle="#ffe2a0",t.lineWidth=o.fern?1.2:2.6,t.beginPath(),t.moveTo(o.x,o.y),t.lineTo(o.x-o.vx*5,o.y-o.vy*5),t.stroke(),!0))),this.teile=this.teile.filter(o=>(o.x+=o.vx*r,o.y+=o.vy*r,o.vx*=.982,o.vy=o.vy*.982+.032*r,o.l-=o.a*r,o.l<=0?!1:(t.globalAlpha=Math.min(1,o.l*1.6),t.strokeStyle=o.l>.93?"#fff":o.f,t.lineWidth=o.d,t.beginPath(),t.moveTo(o.x,o.y),t.lineTo(o.x-o.vx*6,o.y-o.vy*6),t.stroke(),!0))),t.globalAlpha=1,t.globalCompositeOperation="source-over"}ende(){this.lebt=!1,cancelAnimationFrame(this.raf),this.beob.disconnect(),this.bild.remove(),this.feuer.remove()}};var w1=i=>i[Math.floor(Math.random()*i.length)],dh=i=>Dt.stufen.find(e=>e.id===i),Mf=i=>Dt.module.find(e=>e.id===i).name,S1=()=>new Proxy({},{get:(i,e)=>e in i?i[e]:()=>{},set:(i,e,t)=>(i[e]=t,!0)});function E1(i){let{ton:e}=i,t=xf('<div class="bombe leinwand"><div class="himmel"></div><div class="buehne"><canvas></canvas></div><div class="blitz"></div><div class="hud"></div><div class="spruch" role="status"></div></div>');i.root.append(t);let n=W=>t.querySelector(W),s=n(".hud"),r=new gl(n(".himmel"),e),o;try{o=new ml(n(".buehne canvas"),{leinwand:!0})}catch(W){console.error(W),o=S1()}let a={phase:"wahl",runde:1,siege:0,knaller:0,extra:!1,stufe:"einstieg",dran:null,seiten:{},...i.gemerkt?.()},l=null,c=-1,h=-1,u=0,d=0,f=!0,x=0,b=0,m=()=>i.spieler(),g=()=>m().filter(W=>W.online!==!1),y=W=>m().find(ne=>ne.id===W),R=()=>{l=ou.runde(Dt.zufall(a.seed),a.stufe)},S=()=>{let{phase:W,runde:ne,siege:Se,knaller:ge,extra:Te,stufe:le,dran:V,seiten:re,seed:oe,rn:ye,fertig:pe,fehler:Ge,rest:Fe,voll:Ze,sieg:je,warum:it,grund:k}=a;i.merk?.({phase:W,runde:ne,siege:Se,knaller:ge,extra:Te,stufe:le,dran:V,seiten:re,seed:oe,rn:ye,fertig:pe,fehler:Ge,rest:Fe,voll:Ze,sieg:je,warum:it,grund:k})},I=()=>{S(),te(),i.neu()};a.seed!==void 0&&(R(),(a.phase==="spiel"||a.phase==="zaehl")&&(a.phase="pause",a.grund="Die Leinwand wurde neu geladen."));let T=W=>{let ne=m(),Se=ne.findIndex(ge=>ge.id===W);for(let ge=1;ge<=ne.length;ge++){let Te=ne[(Se+ge+ne.length)%ne.length];if(Te.online!==!1)return Te.id}return null};function p(W){if(!l)return;let ne=l.module.map(re=>re.typ),Se=m(),ge=Se.findIndex(re=>re.id===a.dran),Te=[...Se.slice(ge+1),...Se.slice(0,Math.max(0,ge))].filter(re=>re.id!==a.dran&&re.online!==!1).map(re=>re.id);if(W&&(a.seiten={}),delete a.seiten[a.dran],!Te.length)return;if(W){let re=Math.max(ne.length,Te.length);for(let oe=0;oe<re;oe++){let ye=Te[(oe+a.runde)%Te.length],pe=ne[oe%ne.length];(a.seiten[ye]??=[]).includes(pe)||a.seiten[ye].push(pe)}return}let le=re=>Te.filter(oe=>a.seiten[oe]?.includes(re)).length,V=()=>Te.slice().sort((re,oe)=>(a.seiten[re]?.length||0)-(a.seiten[oe]?.length||0))[0];for(let re of Te)a.seiten[re]?.length||(a.seiten[re]=[ne.slice().sort((oe,ye)=>le(oe)-le(ye))[0]]);for(let re of ne)le(re)||a.seiten[V()].push(re)}function _(){a.phase="wahl",l=null,delete a.seed,o.ganz(),r.zeig("fern"),(!y(a.dran)||y(a.dran).online===!1)&&(a.dran=T(a.dran)),A(),I()}function A(){o.runde({typen:Dt.module.map(W=>W.id),M:{serie:"JE4-NA7",batterien:3,schilder:{HUI:!0,ZACK:!0},aufkleber:"Katze"},fertig:[]}),o.uhrWert=300,o.uhrS=-1,o.uhr(300,!1),o.zuend(!0,1)}function E(W){g().length&&(a.stufe=W,(!y(a.dran)||y(a.dran).online===!1)&&(a.dran=T(a.dran)),a.seed=Math.floor(Math.random()*2**31),a.rn=Date.now(),R(),a.fertig=l.module.map(()=>!1),a.fehler=0,a.voll=a.rest=(dh(W).zeit+(a.extra?120:0))*1e3,a.phase="bereit",c=-1,p(!0),e.wusch(),o.ganz(),C(),r.zeig("fern"),I())}function C(){o.uhrWert=Math.ceil(a.rest/1e3),o.runde({typen:l.module.map(W=>W.typ),M:l.M,fertig:a.fertig,fehler:a.fehler}),h=-1,z()}function D(){if(a.phase!=="bereit"&&a.phase!=="pause")return;if(g().length<2){ae("Ihr braucht mindestens zwei Handys.",!0);return}if(y(a.dran)?.online===!1){ae(`Das Handy von ${y(a.dran).name} fehlt.`,!0);return}a.phase==="bereit"&&(o.selbst=0,o.dreh(Math.round((o.zielYaw||0)/(2*Math.PI))*2*Math.PI-.38,.2)),a.phase="zaehl",a.grund="",r.zeig("spiel");let W=3;I(),clearInterval(d);let ne=()=>{let Se=n(".drei");Se&&(Se.textContent=W,Se.style.animation="none",Se.offsetWidth,Se.style.animation=""),e.ton(W?440:880,.18,{typ:"square",laut:.12})};ne(),d=setInterval(()=>{if(--W>0){ne();return}clearInterval(d),e.ton(880,.5,{typ:"square",laut:.14}),a.phase="spiel",u=performance.now(),I()},900)}function P(W=""){a.phase!=="spiel"&&a.phase!=="zaehl"||(Y(),!(a.phase!=="spiel"&&a.phase!=="zaehl")&&(clearInterval(d),a.phase="pause",a.grund=W,I()))}function O(){if(!l||a.phase==="ende")return;let W=T(a.dran);!W||W===a.dran||(a.phase!=="bereit"&&P(),a.dran=W,p(a.phase==="bereit"),c=-1,I())}function H(W,ne){a.phase="ende",a.sieg=W,a.warum=ne,a[W?"siege":"knaller"]++,a.runde++;let Se=a.dran;a.dran=T(Se),a.warDran=Se;let ge=a.rn;n(".spruch").className="spruch",i.spieler().forEach(Te=>i.direkt(Te.id,{t:"ende",sieg:W})),t.classList.remove("eng"),W?(e.sieg(),o.zielPitch=.12,o.zielLage={x:0,y:-.02,s:.56},o.sieg(),setTimeout(()=>f&&a.phase==="ende"&&r.zeig("sieg"),900)):(e.peng(.9),e.rausch(2.6,.7,260),e.ton(70,1.6,{typ:"sawtooth",laut:.4,zu:24}),setTimeout(()=>f&&e.peng(.5),260),o.knall(),t.classList.add("knall"),setTimeout(()=>t.classList.remove("knall"),1700)),S(),te(!0),i.neu(),setTimeout(()=>{f&&a.phase==="ende"&&a.rn===ge&&te()},W?1700:1900)}function Y(){if(!f||a.phase!=="spiel")return;let W=performance.now();if(a.rest-=W-u,u=W,a.rest<=0){a.rest=0,z(),H(!1,"Die Zeit ist abgelaufen.");return}z(),W-x>2e3&&(x=W,m().forEach(ne=>ne.online!==!1&&i.direkt(ne.id,{t:"uhr",rest:a.rest,rn:a.rn}))),W-b>3e3&&(b=W,S())}function z(){let W=Math.ceil(a.rest/1e3);if(o.zuend(a.phase!=="ende",a.rest/(a.voll||1)),W===h)return;h=W,o.uhr(W,W<=30);let ne=n(".uhr b");ne&&(ne.textContent=Kr(W));let Se=W<=30&&a.phase==="spiel";t.classList.toggle("eng",Se),a.phase==="spiel"&&(e.tick(Se),W<=10&&e.ton(W%2?660:880,.12,{typ:"square",laut:.08}))}let ee=setInterval(Y,80),$=0;function ae(W,ne){let Se=n(".spruch");Se.textContent=W,Se.className="spruch da"+(ne?" rot":""),clearTimeout($),$=setTimeout(()=>{Se.className="spruch"},3200)}let fe=(W,ne="froh")=>{try{return`<span class="figur" style="--f:${W.farbe||"#ffc53d"}">${Yn(W.obst,ne)}</span>`}catch{return`<span class="figur punktf" style="--f:${W.farbe||"#ffc53d"}"></span>`}},Ee=()=>`<ul class="seitenliste">${m().filter(W=>W.id!==a.dran&&a.seiten[W.id]).map(W=>`<li class="${W.online===!1?"fort":""}">${fe(W)}<b>${Gs(W.name)}</b><span>${a.seiten[W.id].map(ne=>`${lh(ne)}${Mf(ne)}`).join("</span><span>")}</span></li>`).join("")}</ul>`,ke=()=>`<div class="sicherungen" role="img" aria-label="${3-a.fehler} von 3 Sicherungen \xFCbrig">${[0,1,2].map(W=>`<i class="${W<a.fehler?"durch":""}"></i>`).join("")}</div>`;function te(W){let ne=y(a.dran),Se=a.phase,ge=ne?Gs(ne.name):"";if(t.dataset.phase=Se,o.selbst=Se==="wahl"||Se==="bereit"?.28:0,Se!=="ende"&&(o.zielLage=Se==="wahl"?{x:1.95,y:.6,s:.62}:Se==="bereit"?{x:-1.85,y:-.08,s:.8}:{x:0,y:-.1,s:.85}),W){s.innerHTML="";return}if(Se==="wahl")s.innerHTML=`<div class="wahl"><h1 class="titel">F\xFCnf vor <em>Wumms</em></h1><p class="lage">Die Bombe tickt mitten im Wohnzimmer. Eine Person kann sie bedienen, alle anderen haben die Anleitung auf dem Handy. Redet miteinander.</p>
        <p class="stand">${ne?`Als N\xE4chstes entsch\xE4rft <b>${ge}</b>`:"Verbindet eure Handys"}${a.siege+a.knaller?`<span>${a.siege} gerettet, ${a.knaller} geknallt</span>`:""}</p></div>
        <div class="stufen">${Dt.stufen.map((Te,le)=>`<button type="button" data-stufe="${Te.id}"><i class="staerke">${"<u></u>".repeat(le+1)}</i><b class="titel">${Te.name}</b><span>${Te.was}</span><small>${Te.module} Module, ${Kr(Te.zeit+(a.extra?120:0))}</small></button>`).join("")}</div>
        <div class="unten"><button type="button" data-tu="extra" aria-pressed="${a.extra}"><i class="haken"></i>2 Minuten mehr Zeit</button><button type="button" data-tu="zurueck">Andere Spiele</button></div>`;else if(Se==="bereit")s.innerHTML=`<div class="ansage"><p class="klein">Runde ${a.runde}, ${dh(a.stufe).name}</p><h2 class="titel">${ne?fe(ne,"denkt"):""}${ge} entsch\xE4rft</h2>${Ee()}<div class="knoepfe"><button type="button" class="haupt" data-tu="los">Countdown starten</button><button type="button" data-tu="ersatz">Jemand anderes</button><button type="button" data-tu="wahl">Zur\xFCck</button></div></div>`;else if(Se==="ende"){let Te=l?a.fertig.filter(V=>!V).length:0,le=y(a.warDran);s.innerHTML=`<div class="ergebnis ${a.sieg?"gut":"schlecht"}"><h2 class="titel">${a.sieg?"Wohnzimmer gerettet":"Wumms!"}</h2><p>${a.sieg?`${Kr(Math.ceil(a.rest/1e3))} \xFCbrig, ${["keine Sicherung","eine Sicherung","zwei Sicherungen"][a.fehler]} verloren${le?`. Gute H\xE4nde, ${Gs(le.name)}`:""}.`:`${a.warum} ${Te===1?"Ein Modul war":Te+" Module waren"} noch offen.`}</p><p class="klein">${ne?`Als N\xE4chstes entsch\xE4rft <b>${ge}</b>, die Seiten wandern weiter.`:""}</p><div class="knoepfe"><button type="button" class="haupt" data-tu="nochmal">N\xE4chste Runde</button><button type="button" data-tu="wahl">Andere Stufe</button></div></div>`}else s.innerHTML=`<div class="oben"><div class="uhr"><b>${Kr(Math.ceil(a.rest/1e3))}</b>${ke()}</div><div class="amwerk">${ne?fe(ne,"denkt"):""}<div><b class="titel">${ge}</b><span>entsch\xE4rft</span></div></div></div>
        <div class="fuss">${l.module.map((Te,le)=>`<div class="mstand ${a.fertig[le]?"fertig":""} ${c===le?"blick":""}">${lh(Te.typ)}<b>${Mf(Te.typ)}</b><small>${m().filter(V=>a.seiten[V.id]?.includes(Te.typ)).map(V=>Gs(V.name)).join(", ")||"niemand"}</small></div>`).join("")}</div>
        ${Se==="zaehl"?'<div class="drei titel">3</div>':""}${Se==="pause"?`<div class="pausiert"><h2 class="titel">Pause</h2><p>${Gs(a.grund||"Die Uhr steht.")}</p><div class="knoepfe"><button type="button" class="haupt" data-tu="los">Weiter</button><button type="button" data-tu="ersatz">Jemand anderes \xFCbernimmt</button><button type="button" data-tu="wahl">Runde abbrechen</button></div></div>`:'<button type="button" class="pausek" data-tu="pause">Pause</button>'}`}let be={los:D,pause:()=>P(),ersatz:O,wahl:_,nochmal:()=>E(a.stufe),extra:()=>{a.extra=!a.extra,I()},zurueck:()=>i.zurueck()};s.addEventListener("click",W=>{let ne=W.target.closest("button");ne&&(e.start(),e.klick(),ne.dataset.stufe?E(ne.dataset.stufe):be[ne.dataset.tu]?.())});let Re=W=>{if(!W.target.closest?.("button,input")&&(W.key===" "||W.key==="Enter")){let ne={bereit:D,spiel:P,pause:D,ende:be.nochmal}[a.phase];ne&&(W.preventDefault(),ne())}};addEventListener("keydown",Re);let Ue=W=>{let ne=y(W);return!!ne&&(ne.host||!g().some(Se=>Se.host))};return y(a.dran)||(a.dran=T(null)),document.fonts.load("800 40px Titel").then(()=>document.fonts.load("600 40px Eng")).catch(()=>{}).then(()=>{f&&(l?(C(),a.phase==="ende"?(o.zuend(!1),r.zeig("fern")):r.zeig(a.phase==="bereit"?"fern":"spiel")):A(),te())}),te(),i.neu(),{nachricht(W,ne){let Se=W===a.dran;if(ne.t==="dreh"){Se&&["zaehl","spiel"].includes(a.phase)&&c<0&&o.dreh(+ne.y||0,+ne.p||0);return}if(ne.t==="blick"){Se&&l&&["zaehl","spiel","pause"].includes(a.phase)&&(c=l.module[ne.i]?ne.i:-1,c>=0&&o.schau(c,!1),te());return}if(ne.t==="gut"||ne.t==="fehler"){if(!Se||ne.rn!==a.rn||a.phase!=="spiel"||a.fertig[ne.i]!==!1||(Y(),a.phase!=="spiel"))return;if(ne.t==="gut"){if(a.fertig[ne.i]=!0,o.fertig(ne.i),a.fertig.every(Boolean)){H(!0);return}e.gut(),ae(w1(["Eins weniger.","L\xE4uft bei euch.","Die Bombe schmollt.","Sauber."]))}else{if(a.fehler++,e.falsch(),e.rausch(.3,.35,3200),o.fehler(a.fehler),t.classList.remove("autsch"),t.offsetWidth,t.classList.add("autsch"),m().forEach(ge=>i.direkt(ge.id,{t:"fehler"})),a.fehler>=3){H(!1,"Die dritte Sicherung ist durch.");return}ae(`${String(ne.warum||"").slice(0,80)} Noch ${3-a.fehler} ${a.fehler===2?"Sicherung":"Sicherungen"}.`,!0)}I();return}if(ne.t==="stufe"&&Ue(W)&&["wahl","ende"].includes(a.phase)&&dh(ne.id))E(ne.id);else if(ne.t==="tu"&&be[ne.was]){let ge=Ue(W)||Se&&["los","pause","nochmal"].includes(ne.was)||ne.was==="pause",Te={extra:["wahl"],nochmal:["ende"],wahl:["bereit","pause","ende"],ersatz:["bereit","pause"],los:["bereit","pause"],pause:["spiel","zaehl"],zurueck:["wahl"]}[ne.was].includes(a.phase);ge&&Te&&be[ne.was]()}},sicht(W){let ne=y(a.dran),Se=W===a.dran,ge={phase:a.phase,runde:a.runde,siege:a.siege,knaller:a.knaller,extra:a.extra,stufe:a.stufe,stufen:Dt.stufen.map(({id:Te,name:le,was:V,module:re,zeit:oe})=>({id:Te,name:le,was:V,module:re,zeit:oe})),darf:Ue(W),am:Se,dran:ne?{name:ne.name,farbe:ne.farbe}:null,zuWenig:g().length<2};return a.phase==="ende"?{...ge,sieg:a.sieg,warum:a.warum,rest:a.rest}:!l||a.phase==="wahl"?ge:(Object.assign(ge,{rn:a.rn,rest:a.rest,laeuft:a.phase==="spiel",fehler:a.fehler,grund:a.grund,geloest:a.fertig.filter(Boolean).length,zahl:l.module.length}),Se?a.phase==="bereit"?ge:{...ge,M:l.M,fertig:a.fertig,module:l.module.map(({typ:Te,a:le,loesung:V})=>({typ:Te,a:le,loesung:V})),dreh:[o.zielYaw,o.zielPitch]}:{...ge,seiten:a.seiten[W]||[]})},leute(){y(a.dran)?y(a.dran).online===!1&&(["spiel","zaehl"].includes(a.phase)?P(`Das Handy von ${y(a.dran).name} ist weg.`):a.phase==="wahl"&&(a.dran=T(a.dran))):(l&&["spiel","zaehl","pause","bereit"].includes(a.phase)&&P("Wer entsch\xE4rft hat, ist weg."),a.dran=T(null)),l&&a.phase!=="ende"&&p(!1),S(),(a.phase!=="ende"||s.innerHTML)&&te(),i.neu()},ende(){f=!1,clearInterval(ee),clearInterval(d),removeEventListener("keydown",Re),o.ende(),r.ende(),t.remove()},_:{G:a,get R(){return l},b3:o}}}var wf={id:"bombe",name:"F\xFCnf vor Wumms",start:E1};var Sf={quiz:au,bombe:wf},oi=i=>document.querySelector(i),Tf=Sl?"silvester-test":"silvester-show",bl=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),T1=()=>{try{let i=JSON.parse(localStorage.getItem(Tf));return i&&Date.now()-i.zeit<14*36e5?i:null}catch{return null}},ot=T1()||{code:kh(),spieler:[],spiel:null,merk:{}},xl=new URLSearchParams(location.search).get("raum");xl&&/^[A-Z2-9]{6}$/.test(xl)&&xl!==ot.code&&Object.assign(ot,{code:xl,spieler:[],spiel:null,merk:{}});ot.spieler.forEach(i=>{i.online=!1,i.letzt=0});var jr=()=>{try{localStorage.setItem(Tf,JSON.stringify({...ot,zeit:Date.now()}))}catch{}},nn=null,fh=null,ph=new URL("h/",location.href.split(/[?#]/)[0]).href+"#"+ot.code+(globalThis.SHOW_PW?"."+globalThis.SHOW_PW:"");function Af(i){let e=Nh(0,"M");e.addData(ph),e.make();let t=e.getModuleCount(),n="";for(let s=0;s<t;s++)for(let r=0;r<t;r++)e.isDark(s,r)&&(n+=`M${r} ${s}h1v1h-1Z`);return`<svg viewBox="-2 -2 ${t+4} ${t+4}" style="width:${i}px" shape-rendering="crispEdges" role="img" aria-label="QR-Code zum Mitspielen"><path fill="#fff" d="M-2-2h${t+4}v${t+4}h-${t+4}Z"/><path fill="#060a1c" d="${n}"/></svg>`}var A1=()=>ph.replace(/^https?:\/\//,"").replace(/\/?#.*/,""),mh=oi("#lobby .buehne");mh.innerHTML=`<div class="grund"></div><section class="links"><h1 class="titel">Silvester<br><em>Show</em></h1><div class="qr">${Af(430)}</div><p>Handykamera drauf halten<br><b>${bl(A1())}</b>, Code <b class="code">${ot.code}</b>${globalThis.SHOW_PW?`<br><small>Ohne QR-Code: Passwort ${bl(globalThis.SHOW_PW)}</small>`:""}</p></section><section class="rechts"><div class="leute"></div><div class="spiele"><button type="button" data-spiel="quiz"><span class="bild">${["apfel","zitrone","blaubeere"].map((i,e)=>Yn(i,["froh","buzz","froh"][e])).join("")}</span><b class="titel">Obsthof Duell</b><span>Quizshow \xFCber 2026: raten, sch\xE4tzen, einf\xE4rben, buzzern</span></button><button type="button" data-spiel="bombe"><span class="bild"><svg viewBox="0 0 200 150"><path d="M118 44Q132 14 158 26" fill="none" stroke="#d9b26a" stroke-width="7"/><path d="M158 26l-4-20 11 13 15-10-7 16 16 8-19 2-3 17-8-15-17 5Z" fill="#ffc53d"/><circle cx="92" cy="92" r="52" fill="#1b2136" stroke="#5a6a92" stroke-width="5"/><path d="M92 40l18-10 20 13-7 19Z" fill="#5a6a92"/><path d="M60 78q8-18 25-22" stroke="#9db4dc" stroke-width="8" stroke-linecap="round" fill="none"/><rect x="58" y="88" width="68" height="28" rx="5" fill="#050807"/><text x="92" y="110" text-anchor="middle" font-family="Titel" font-weight="800" font-size="25" fill="#ff5a3c">00:05</text></svg></span><b class="titel">F\xFCnf vor Wumms</b><span>Einer entsch\xE4rft am Handy, die anderen haben das Handbuch</span></button></div></section>`;var Rf=()=>{let i=Math.min(innerWidth/1920,innerHeight/1080);mh.style.transform=`translate(-50%,-50%) scale(${i})`};addEventListener("resize",Rf);Rf();var Ef="";function gh(){let i=ot.spieler.length?ot.spieler.map(e=>`<div class="gast ${e.online?"":"weg"}" style="--p:${Xn(e.obst)}">${Yn(e.obst,e.online?"froh":"denkt")}<b class="titel">${bl(e.name)}</b>${e.host?"<small>Spielleitung</small>":e.online?"":"<small>offline</small>"}<button type="button" data-raus="${e.id}" aria-label="${bl(e.name)} entfernen">\xD7</button></div>`).join(""):"<p>Noch niemand da. Der Erste, der scannt, darf sich das Obst aussuchen.</p>";i!==Ef&&(Ef=i,mh.querySelector(".leute").innerHTML=i)}document.addEventListener("click",i=>{let e=i.target.closest("[data-spiel],[data-raus],[data-menue]");if(!e)return;di.start(),e.dataset.spiel&&_l(e.dataset.spiel),e.dataset.raus&&(ot.spieler=ot.spieler.filter(n=>n.id!==e.dataset.raus),_h());let t=e.dataset.menue;t==="ton"&&(di.schalte(),oi("[data-menue=ton]").textContent=di.an?"Ton an":"Ton aus"),t==="qr"&&xh(),t==="voll"&&Cf(),t==="lobby"&&bh()});var Cf=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{});function xh(){let i=oi("#qr");i.hidden=!i.hidden,i.hidden||(i.innerHTML=`<div>${Af(620)}<p class="titel">Code ${ot.code}</p></div>`)}oi("#qr").addEventListener("click",xh);addEventListener("keydown",i=>{i.ctrlKey||i.metaKey||((i.key==="q"||i.key==="Q")&&xh(),(i.key==="v"||i.key==="V")&&Cf(),(i.key==="m"||i.key==="M")&&oi("[data-menue=ton]").click())});addEventListener("pointerdown",()=>di.start());var R1=(i,e)=>({root:e,ton:di,spieler:()=>ot.spieler.map(({letzt:t,...n})=>({...n,farbe:Xn(n.obst)})),neu:Qr,direkt:(t,n)=>fh?.direkt(t,{spiel:i,d:n}),merk:t=>{ot.merk[i]=t,jr()},gemerkt:()=>ot.merk[i]||null,zurueck:bh});function _l(i,e){if(nn&&If(),!Sf[i])return;ot.spiel=i;let t=document.createElement("div");t.id="spiel",document.body.append(t),oi("#lobby").hidden=!0,document.body.dataset.spiel=i,e||di.wusch(),nn=Sf[i].start(R1(i,t)),nn.id=i,jr(),Qr()}function If(){try{nn?.ende()}catch(i){console.error(i)}nn=null,oi("#spiel")?.remove(),delete document.body.dataset.spiel}function bh(){If(),ot.spiel=null,oi("#lobby").hidden=!1,gh(),jr(),Qr()}function Qr(){fh?.neu(()=>ot.spieler.map(i=>i.id))}function _h(){jr(),gh(),nn?.leute?.(),Qr()}function C1(i,e){let t=ot.spieler.find(r=>r.id===i),n=e.person,s=!1;if(!t){if(!n?.name||ot.spieler.length>=9)return;t={id:i,name:"",obst:null,host:!1,online:!0},ot.spieler.push(t),s=!0,di.dazu()}if(t.letzt=Date.now(),t.online||(t.online=!0,s=!0),n&&n.stand!==t.stand){t.stand=n.stand,s=!0,t.name=String(n.name||"").trim().slice(0,14)||"Gast";let r=o=>!ot.spieler.some(a=>a!==t&&a.obst===o);t.obst=ia.some(o=>o.id===n.obst)&&r(n.obst)?n.obst:t.obst&&r(t.obst)?t.obst:(ia.find(o=>r(o.id))||ia[0]).id,t.host=!!n.host&&!ot.spieler.some(o=>o!==t&&o.host&&o.online),t.host&&ot.spieler.forEach(o=>{o!==t&&(o.host=!1)})}s&&_h()}setInterval(()=>{let i=!1;for(let e of ot.spieler)e.online&&Date.now()-e.letzt>11e3&&(e.online=!1,i=!0);i&&_h()},2e3);function Pf(i){let e=ot.spieler.find(n=>n.id===i);if(!e)return{raus:!0};let t=null;if(nn?.sicht)try{t=nn.sicht(i)}catch(n){console.error(n)}return{ich:{name:e.name,obst:e.obst,host:e.host},belegt:ot.spieler.filter(n=>n!==e).map(n=>n.obst),leiter:ot.spieler.find(n=>n.host)?.name||null,leute:ot.spieler.map(n=>({name:n.name,obst:n.obst,online:n.online})),spiel:nn?.id||null,d:t}}function I1(i,e,t){if(!e)return;let n=ot.spieler.find(s=>s.id===i);if(e.rahmen){if(!n?.host)return;e.rahmen==="spiel"&&_l(e.id),e.rahmen==="lobby"&&bh();return}nn&&e.spiel===nn.id&&nn.nachricht&&nn.nachricht(i,e.d,t)}var P1=(i,e)=>{let t=oi("#netz");t.className=i?e>1?"gut":"halb":"weg",t.textContent=i?"":"Kein Internet. Der Laptop verbindet sich neu.",t.title=i?`${e} von 2 Verbindungen`:"keine Verbindung"},L1,Lf=async()=>{try{document.visibilityState==="visible"&&(L1=await navigator.wakeLock?.request("screen"))}catch{}};document.addEventListener("visibilitychange",Lf);Lf();gh();jr();ot.spiel&&_l(ot.spiel,!0);fh=await Uh({code:ot.code,sicht:Pf,nachricht:I1,puls:C1,status:P1});Qr();window.SHOW={sichtFuer:Pf,get zustand(){return ot},get spiel(){return nn},starte:_l,link:ph};
