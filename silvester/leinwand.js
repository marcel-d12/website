var nr=function(i,e){let r=i,s=Xr[e],o=null,a=0,l=null,c=[],h={},u=function(p,v){a=r*4+17,o=(function(E){let S=new Array(E);for(let C=0;C<E;C+=1){S[C]=new Array(E);for(let k=0;k<E;k+=1)S[C][k]=null}return S})(a),d(0,0),d(a-7,0),d(0,a-7),b(),g(),x(p,v),r>=7&&m(p),l==null&&(l=w(r,s,c)),_(l,v)},d=function(p,v){for(let E=-1;E<=7;E+=1)if(!(p+E<=-1||a<=p+E))for(let S=-1;S<=7;S+=1)v+S<=-1||a<=v+S||(0<=E&&E<=6&&(S==0||S==6)||0<=S&&S<=6&&(E==0||E==6)||2<=E&&E<=4&&2<=S&&S<=4?o[p+E][v+S]=!0:o[p+E][v+S]=!1)},f=function(){let p=0,v=0;for(let E=0;E<8;E+=1){u(!0,E);let S=mi.getLostPoint(h);(E==0||p>S)&&(p=S,v=E)}return v},g=function(){for(let p=8;p<a-8;p+=1)o[p][6]==null&&(o[p][6]=p%2==0);for(let p=8;p<a-8;p+=1)o[6][p]==null&&(o[6][p]=p%2==0)},b=function(){let p=mi.getPatternPosition(r);for(let v=0;v<p.length;v+=1)for(let E=0;E<p.length;E+=1){let S=p[v],C=p[E];if(o[S][C]==null)for(let k=-2;k<=2;k+=1)for(let L=-2;L<=2;L+=1)k==-2||k==2||L==-2||L==2||k==0&&L==0?o[S+k][C+L]=!0:o[S+k][C+L]=!1}},m=function(p){let v=mi.getBCHTypeNumber(r);for(let E=0;E<18;E+=1){let S=!p&&(v>>E&1)==1;o[Math.floor(E/3)][E%3+a-8-3]=S}for(let E=0;E<18;E+=1){let S=!p&&(v>>E&1)==1;o[E%3+a-8-3][Math.floor(E/3)]=S}},x=function(p,v){let E=s<<3|v,S=mi.getBCHTypeInfo(E);for(let C=0;C<15;C+=1){let k=!p&&(S>>C&1)==1;C<6?o[C][8]=k:C<8?o[C+1][8]=k:o[a-15+C][8]=k}for(let C=0;C<15;C+=1){let k=!p&&(S>>C&1)==1;C<8?o[8][a-C-1]=k:C<9?o[8][15-C-1+1]=k:o[8][15-C-1]=k}o[a-8][8]=!p},_=function(p,v){let E=-1,S=a-1,C=7,k=0,L=mi.getMaskFunction(v);for(let F=a-1;F>0;F-=2)for(F==6&&(F-=1);;){for(let H=0;H<2;H+=1)if(o[S][F-H]==null){let X=!1;k<p.length&&(X=(p[k]>>>C&1)==1),L(S,F-H)&&(X=!X),o[S][F-H]=X,C-=1,C==-1&&(k+=1,C=7)}if(S+=E,S<0||a<=S){S-=E,E=-E;break}}},A=function(p,v){let E=0,S=0,C=0,k=new Array(v.length),L=new Array(v.length);for(let z=0;z<v.length;z+=1){let Y=v[z].dataCount,Z=v[z].totalCount-Y;S=Math.max(S,Y),C=Math.max(C,Z),k[z]=new Array(Y);for(let He=0;He<k[z].length;He+=1)k[z][He]=255&p.getBuffer()[He+E];E+=Y;let se=mi.getErrorCorrectPolynomial(Z),ye=Qr(k[z],se.getLength()-1).mod(se);L[z]=new Array(se.getLength()-1);for(let He=0;He<L[z].length;He+=1){let K=He+ye.getLength()-L[z].length;L[z][He]=K>=0?ye.getAt(K):0}}let F=0;for(let z=0;z<v.length;z+=1)F+=v[z].totalCount;let H=new Array(F),X=0;for(let z=0;z<S;z+=1)for(let Y=0;Y<v.length;Y+=1)z<k[Y].length&&(H[X]=k[Y][z],X+=1);for(let z=0;z<C;z+=1)for(let Y=0;Y<v.length;Y+=1)z<L[Y].length&&(H[X]=L[Y][z],X+=1);return H},w=function(p,v,E){let S=Eh.getRSBlocks(p,v),C=Ah();for(let L=0;L<E.length;L+=1){let F=E[L];C.put(F.getMode(),4),C.put(F.getLength(),mi.getLengthInBits(F.getMode(),p)),F.write(C)}let k=0;for(let L=0;L<S.length;L+=1)k+=S[L].dataCount;if(C.getLengthInBits()>k*8)throw"code length overflow. ("+C.getLengthInBits()+">"+k*8+")";for(C.getLengthInBits()+4<=k*8&&C.put(0,4);C.getLengthInBits()%8!=0;)C.putBit(!1);for(;!(C.getLengthInBits()>=k*8||(C.put(236,8),C.getLengthInBits()>=k*8));)C.put(17,8);return A(C,S)};h.addData=function(p,v){v=v||"Byte";let E=null;switch(v){case"Numeric":E=Sf(p);break;case"Alphanumeric":E=Tf(p);break;case"Byte":E=Ef(p);break;case"Kanji":E=Af(p);break;default:throw"mode:"+v}c.push(E),l=null},h.isDark=function(p,v){if(p<0||a<=p||v<0||a<=v)throw p+","+v;return o[p][v]},h.getModuleCount=function(){return a},h.make=function(){if(r<1){let p=1;for(;p<40;p++){let v=Eh.getRSBlocks(p,s),E=Ah();for(let C=0;C<c.length;C++){let k=c[C];E.put(k.getMode(),4),E.put(k.getLength(),mi.getLengthInBits(k.getMode(),p)),k.write(E)}let S=0;for(let C=0;C<v.length;C++)S+=v[C].dataCount;if(E.getLengthInBits()<=S*8)break}r=p}u(!1,f())},h.createTableTag=function(p,v){p=p||2,v=typeof v>"u"?p*4:v;let E="";E+='<table style="',E+=" border-width: 0px; border-style: none;",E+=" border-collapse: collapse;",E+=" padding: 0px; margin: "+v+"px;",E+='">',E+="<tbody>";for(let S=0;S<h.getModuleCount();S+=1){E+="<tr>";for(let C=0;C<h.getModuleCount();C+=1)E+='<td style="',E+=" border-width: 0px; border-style: none;",E+=" border-collapse: collapse;",E+=" padding: 0px; margin: 0px;",E+=" width: "+p+"px;",E+=" height: "+p+"px;",E+=" background-color: ",E+=h.isDark(S,C)?"#000000":"#ffffff",E+=";",E+='"/>';E+="</tr>"}return E+="</tbody>",E+="</table>",E},h.createSvgTag=function(p,v,E,S){let C={};typeof arguments[0]=="object"&&(C=arguments[0],p=C.cellSize,v=C.margin,E=C.alt,S=C.title),p=p||2,v=typeof v>"u"?p*4:v,E=typeof E=="string"?{text:E}:E||{},E.text=E.text||null,E.id=E.text?E.id||"qrcode-description":null,S=typeof S=="string"?{text:S}:S||{},S.text=S.text||null,S.id=S.text?S.id||"qrcode-title":null;let k=h.getModuleCount()*p+v*2,L,F,H,X,z="",Y;for(Y="l"+p+",0 0,"+p+" -"+p+",0 0,-"+p+"z ",z+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',z+=C.scalable?"":' width="'+k+'px" height="'+k+'px"',z+=' viewBox="0 0 '+k+" "+k+'" ',z+=' preserveAspectRatio="xMinYMin meet"',z+=S.text||E.text?' role="img" aria-labelledby="'+R([S.id,E.id].join(" ").trim())+'"':"",z+=">",z+=S.text?'<title id="'+R(S.id)+'">'+R(S.text)+"</title>":"",z+=E.text?'<description id="'+R(E.id)+'">'+R(E.text)+"</description>":"",z+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',z+='<path d="',H=0;H<h.getModuleCount();H+=1)for(X=H*p+v,L=0;L<h.getModuleCount();L+=1)h.isDark(H,L)&&(F=L*p+v,z+="M"+F+","+X+Y);return z+='" stroke="transparent" fill="black"/>',z+="</svg>",z},h.createDataURL=function(p,v){p=p||2,v=typeof v>"u"?p*4:v;let E=h.getModuleCount()*p+v*2,S=v,C=E-v;return Pf(E,E,function(k,L){if(S<=k&&k<C&&S<=L&&L<C){let F=Math.floor((k-S)/p),H=Math.floor((L-S)/p);return h.isDark(H,F)?0:1}else return 1})},h.createImgTag=function(p,v,E){p=p||2,v=typeof v>"u"?p*4:v;let S=h.getModuleCount()*p+v*2,C="";return C+="<img",C+=' src="',C+=h.createDataURL(p,v),C+='"',C+=' width="',C+=S,C+='"',C+=' height="',C+=S,C+='"',E&&(C+=' alt="',C+=R(E),C+='"'),C+="/>",C};let R=function(p){let v="";for(let E=0;E<p.length;E+=1){let S=p.charAt(E);switch(S){case"<":v+="&lt;";break;case">":v+="&gt;";break;case"&":v+="&amp;";break;case'"':v+="&quot;";break;default:v+=S;break}}return v},T=function(p){p=typeof p>"u"?2:p;let E=h.getModuleCount()*1+p*2,S=p,C=E-p,k,L,F,H,X,z={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},Y={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},Z="";for(k=0;k<E;k+=2){for(F=Math.floor((k-S)/1),H=Math.floor((k+1-S)/1),L=0;L<E;L+=1)X="\u2588",S<=L&&L<C&&S<=k&&k<C&&h.isDark(F,Math.floor((L-S)/1))&&(X=" "),S<=L&&L<C&&S<=k+1&&k+1<C&&h.isDark(H,Math.floor((L-S)/1))?X+=" ":X+="\u2588",Z+=p<1&&k+1>=C?Y[X]:z[X];Z+=`
`}return E%2&&p>0?Z.substring(0,Z.length-E-1)+Array(E+1).join("\u2580"):Z.substring(0,Z.length-1)};return h.createASCII=function(p,v){if(p=p||1,p<2)return T(v);p-=1,v=typeof v>"u"?p*2:v;let E=h.getModuleCount()*p+v*2,S=v,C=E-v,k,L,F,H,X=Array(p+1).join("\u2588\u2588"),z=Array(p+1).join("  "),Y="",Z="";for(k=0;k<E;k+=1){for(F=Math.floor((k-S)/p),Z="",L=0;L<E;L+=1)H=1,S<=L&&L<C&&S<=k&&k<C&&h.isDark(F,Math.floor((L-S)/p))&&(H=0),Z+=H?X:z;for(F=0;F<p;F+=1)Y+=Z+`
`}return Y.substring(0,Y.length-1)},h.renderTo2dContext=function(p,v){v=v||2;let E=h.getModuleCount();for(let S=0;S<E;S++)for(let C=0;C<E;C++)p.fillStyle=h.isDark(S,C)?"black":"white",p.fillRect(C*v,S*v,v,v)},h};nr.stringToBytes=function(i){let e=[];for(let t=0;t<i.length;t+=1){let n=i.charCodeAt(t);e.push(n&255)}return e};nr.createStringToBytes=function(i,e){let t=(function(){let r=Cf(i),s=function(){let l=r.read();if(l==-1)throw"eof";return l},o=0,a={};for(;;){let l=r.read();if(l==-1)break;let c=s(),h=s(),u=s(),d=String.fromCharCode(l<<8|c),f=h<<8|u;a[d]=f,o+=1}if(o!=e)throw o+" != "+e;return a})(),n=63;return function(r){let s=[];for(let o=0;o<r.length;o+=1){let a=r.charCodeAt(o);if(a<128)s.push(a);else{let l=t[r.charAt(o)];typeof l=="number"?(l&255)==l?s.push(l):(s.push(l>>>8),s.push(l&255)):s.push(n)}}return s}};var Wt={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Xr={L:1,M:0,Q:3,H:2},pi={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},mi=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,t=7973,n=21522,r={},s=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return r.getBCHTypeInfo=function(o){let a=o<<10;for(;s(a)-s(e)>=0;)a^=e<<s(a)-s(e);return(o<<10|a)^n},r.getBCHTypeNumber=function(o){let a=o<<12;for(;s(a)-s(t)>=0;)a^=t<<s(a)-s(t);return o<<12|a},r.getPatternPosition=function(o){return i[o-1]},r.getMaskFunction=function(o){switch(o){case pi.PATTERN000:return function(a,l){return(a+l)%2==0};case pi.PATTERN001:return function(a,l){return a%2==0};case pi.PATTERN010:return function(a,l){return l%3==0};case pi.PATTERN011:return function(a,l){return(a+l)%3==0};case pi.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case pi.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case pi.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case pi.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+o}},r.getErrorCorrectPolynomial=function(o){let a=Qr([1],0);for(let l=0;l<o;l+=1)a=a.multiply(Qr([1,gi.gexp(l)],0));return a},r.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case Wt.MODE_NUMBER:return 10;case Wt.MODE_ALPHA_NUM:return 9;case Wt.MODE_8BIT_BYTE:return 8;case Wt.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case Wt.MODE_NUMBER:return 12;case Wt.MODE_ALPHA_NUM:return 11;case Wt.MODE_8BIT_BYTE:return 16;case Wt.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case Wt.MODE_NUMBER:return 14;case Wt.MODE_ALPHA_NUM:return 13;case Wt.MODE_8BIT_BYTE:return 16;case Wt.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},r.getLostPoint=function(o){let a=o.getModuleCount(),l=0;for(let u=0;u<a;u+=1)for(let d=0;d<a;d+=1){let f=0,g=o.isDark(u,d);for(let b=-1;b<=1;b+=1)if(!(u+b<0||a<=u+b))for(let m=-1;m<=1;m+=1)d+m<0||a<=d+m||b==0&&m==0||g==o.isDark(u+b,d+m)&&(f+=1);f>5&&(l+=3+f-5)}for(let u=0;u<a-1;u+=1)for(let d=0;d<a-1;d+=1){let f=0;o.isDark(u,d)&&(f+=1),o.isDark(u+1,d)&&(f+=1),o.isDark(u,d+1)&&(f+=1),o.isDark(u+1,d+1)&&(f+=1),(f==0||f==4)&&(l+=3)}for(let u=0;u<a;u+=1)for(let d=0;d<a-6;d+=1)o.isDark(u,d)&&!o.isDark(u,d+1)&&o.isDark(u,d+2)&&o.isDark(u,d+3)&&o.isDark(u,d+4)&&!o.isDark(u,d+5)&&o.isDark(u,d+6)&&(l+=40);for(let u=0;u<a;u+=1)for(let d=0;d<a-6;d+=1)o.isDark(d,u)&&!o.isDark(d+1,u)&&o.isDark(d+2,u)&&o.isDark(d+3,u)&&o.isDark(d+4,u)&&!o.isDark(d+5,u)&&o.isDark(d+6,u)&&(l+=40);let c=0;for(let u=0;u<a;u+=1)for(let d=0;d<a;d+=1)o.isDark(d,u)&&(c+=1);let h=Math.abs(100*c/a/a-50)/5;return l+=h*10,l},r})(),gi=(function(){let i=new Array(256),e=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)e[i[n]]=n;let t={};return t.glog=function(n){if(n<1)throw"glog("+n+")";return e[n]},t.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},t})(),Qr=function(i,e){if(typeof i.length>"u")throw i.length+"/"+e;let t=(function(){let r=0;for(;r<i.length&&i[r]==0;)r+=1;let s=new Array(i.length-r+e);for(let o=0;o<i.length-r;o+=1)s[o]=i[o+r];return s})(),n={};return n.getAt=function(r){return t[r]},n.getLength=function(){return t.length},n.multiply=function(r){let s=new Array(n.getLength()+r.getLength()-1);for(let o=0;o<n.getLength();o+=1)for(let a=0;a<r.getLength();a+=1)s[o+a]^=gi.gexp(gi.glog(n.getAt(o))+gi.glog(r.getAt(a)));return Qr(s,0)},n.mod=function(r){if(n.getLength()-r.getLength()<0)return n;let s=gi.glog(n.getAt(0))-gi.glog(r.getAt(0)),o=new Array(n.getLength());for(let a=0;a<n.getLength();a+=1)o[a]=n.getAt(a);for(let a=0;a<r.getLength();a+=1)o[a]^=gi.gexp(gi.glog(r.getAt(a))+s);return Qr(o,0).mod(r)},n},Eh=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],e=function(r,s){let o={};return o.totalCount=r,o.dataCount=s,o},t={},n=function(r,s){switch(s){case Xr.L:return i[(r-1)*4+0];case Xr.M:return i[(r-1)*4+1];case Xr.Q:return i[(r-1)*4+2];case Xr.H:return i[(r-1)*4+3];default:return}};return t.getRSBlocks=function(r,s){let o=n(r,s);if(typeof o>"u")throw"bad rs block @ typeNumber:"+r+"/errorCorrectionLevel:"+s;let a=o.length/3,l=[];for(let c=0;c<a;c+=1){let h=o[c*3+0],u=o[c*3+1],d=o[c*3+2];for(let f=0;f<h;f+=1)l.push(e(u,d))}return l},t})(),Ah=function(){let i=[],e=0,t={};return t.getBuffer=function(){return i},t.getAt=function(n){let r=Math.floor(n/8);return(i[r]>>>7-n%8&1)==1},t.put=function(n,r){for(let s=0;s<r;s+=1)t.putBit((n>>>r-s-1&1)==1)},t.getLengthInBits=function(){return e},t.putBit=function(n){let r=Math.floor(e/8);i.length<=r&&i.push(0),n&&(i[r]|=128>>>e%8),e+=1},t},Sf=function(i){let e=Wt.MODE_NUMBER,t=i,n={};n.getMode=function(){return e},n.getLength=function(o){return t.length},n.write=function(o){let a=t,l=0;for(;l+2<a.length;)o.put(r(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?o.put(r(a.substring(l,l+1)),4):a.length-l==2&&o.put(r(a.substring(l,l+2)),7))};let r=function(o){let a=0;for(let l=0;l<o.length;l+=1)a=a*10+s(o.charAt(l));return a},s=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return n},Tf=function(i){let e=Wt.MODE_ALPHA_NUM,t=i,n={};n.getMode=function(){return e},n.getLength=function(s){return t.length},n.write=function(s){let o=t,a=0;for(;a+1<o.length;)s.put(r(o.charAt(a))*45+r(o.charAt(a+1)),11),a+=2;a<o.length&&s.put(r(o.charAt(a)),6)};let r=function(s){if("0"<=s&&s<="9")return s.charCodeAt(0)-48;if("A"<=s&&s<="Z")return s.charCodeAt(0)-65+10;switch(s){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+s}};return n},Ef=function(i){let e=Wt.MODE_8BIT_BYTE,t=i,n=nr.stringToBytes(i),r={};return r.getMode=function(){return e},r.getLength=function(s){return n.length},r.write=function(s){for(let o=0;o<n.length;o+=1)s.put(n[o],8)},r},Af=function(i){let e=Wt.MODE_KANJI,t=i,n=nr.stringToBytes;(function(o,a){let l=n(o);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("\u53CB",38726);let r=n(i),s={};return s.getMode=function(){return e},s.getLength=function(o){return~~(r.length/2)},s.write=function(o){let a=r,l=0;for(;l+1<a.length;){let c=(255&a[l])<<8|255&a[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),o.put(c,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},s},Rh=function(){let i=[],e={};return e.writeByte=function(t){i.push(t&255)},e.writeShort=function(t){e.writeByte(t),e.writeByte(t>>>8)},e.writeBytes=function(t,n,r){n=n||0,r=r||t.length;for(let s=0;s<r;s+=1)e.writeByte(t[s+n])},e.writeString=function(t){for(let n=0;n<t.length;n+=1)e.writeByte(t.charCodeAt(n))},e.toByteArray=function(){return i},e.toString=function(){let t="";t+="[";for(let n=0;n<i.length;n+=1)n>0&&(t+=","),t+=i[n];return t+="]",t},e},Rf=function(){let i=0,e=0,t=0,n="",r={},s=function(a){n+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return r.writeByte=function(a){for(i=i<<8|a&255,e+=8,t+=1;e>=6;)s(i>>>e-6),e-=6},r.flush=function(){if(e>0&&(s(i<<6-e),i=0,e=0),t%3!=0){let a=3-t%3;for(let l=0;l<a;l+=1)n+="="}},r.toString=function(){return n},r},Cf=function(i){let e=i,t=0,n=0,r=0,s={};s.read=function(){for(;r<8;){if(t>=e.length){if(r==0)return-1;throw"unexpected end of file./"+r}let l=e.charAt(t);if(t+=1,l=="=")return r=0,-1;if(l.match(/^\s$/))continue;n=n<<6|o(l.charCodeAt(0)),r+=6}let a=n>>>r-8&255;return r-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return s},If=function(i,e){let t=i,n=e,r=new Array(i*e),s={};s.setPixel=function(c,h,u){r[h*t+c]=u},s.write=function(c){c.writeString("GIF87a"),c.writeShort(t),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(t),c.writeShort(n),c.writeByte(0);let h=2,u=a(h);c.writeByte(h);let d=0;for(;u.length-d>255;)c.writeByte(255),c.writeBytes(u,d,255),d+=255;c.writeByte(u.length-d),c.writeBytes(u,d,u.length-d),c.writeByte(0),c.writeString(";")};let o=function(c){let h=c,u=0,d=0,f={};return f.write=function(g,b){if(g>>>b)throw"length over";for(;u+b>=8;)h.writeByte(255&(g<<u|d)),b-=8-u,g>>>=8-u,d=0,u=0;d=g<<u|d,u=u+b},f.flush=function(){u>0&&h.writeByte(d)},f},a=function(c){let h=1<<c,u=(1<<c)+1,d=c+1,f=l();for(let _=0;_<h;_+=1)f.add(String.fromCharCode(_));f.add(String.fromCharCode(h)),f.add(String.fromCharCode(u));let g=Rh(),b=o(g);b.write(h,d);let m=0,x=String.fromCharCode(r[m]);for(m+=1;m<r.length;){let _=String.fromCharCode(r[m]);m+=1,f.contains(x+_)?x=x+_:(b.write(f.indexOf(x),d),f.size()<4095&&(f.size()==1<<d&&(d+=1),f.add(x+_)),x=_)}return b.write(f.indexOf(x),d),b.write(u,d),b.flush(),g.toByteArray()},l=function(){let c={},h=0,u={};return u.add=function(d){if(u.contains(d))throw"dup key:"+d;c[d]=h,h+=1},u.size=function(){return h},u.indexOf=function(d){return c[d]},u.contains=function(d){return typeof c[d]<"u"},u};return s},Pf=function(i,e,t){let n=If(i,e);for(let a=0;a<e;a+=1)for(let l=0;l<i;l+=1)n.setPixel(l,a,t(l,a));let r=Rh();n.write(r);let s=Rf(),o=r.toByteArray();for(let a=0;a<o.length;a+=1)s.writeByte(o[a]);return s.flush(),"data:image/gif;base64,"+s},Ch=nr,p2=nr.stringToBytes;var Lf=["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt"],ra=new TextEncoder,kf=new TextDecoder,Ih=(i=10)=>Array.from(crypto.getRandomValues(new Uint8Array(i)),e=>"abcdefghijkmnpqrstuvwxyz23456789"[e%32]).join(""),Ph=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),i=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[i%32]).join(""),_l=class{constructor(e,t,n,r){Object.assign(this,{url:e,thema:t,an:n,status:r,offen:!1,warte:500,zu:!1}),this.verbinde()}verbinde(){if(this.zu)return;clearTimeout(this.neu),this.puffer=new Uint8Array(0);let e;try{e=new WebSocket(this.url,"mqtt")}catch{this.spaeter();return}this.w=e,e.binaryType="arraybuffer",this.wache=setTimeout(()=>{this.offen||e.close()},8e3),e.onopen=()=>{let t=this.text("ohs"+Ih(14));e.send(this.paket(16,[...this.text("MQTT"),4,2,0,25,...t]))},e.onmessage=t=>{this.w===e&&this.lies(new Uint8Array(t.data))},e.onclose=()=>{this.w===e&&(this.w=null,this.aus(),this.spaeter())},e.onerror=()=>{}}spaeter(){this.zu||(clearTimeout(this.neu),this.neu=setTimeout(()=>this.verbinde(),this.warte),this.warte=Math.min(8e3,this.warte*1.7))}aus(){clearInterval(this.puls),clearTimeout(this.wache),this.offen&&(this.offen=!1,this.status())}text(e){let t=ra.encode(e);return[t.length>>8,t.length&255,...t]}paket(e,t){let n=[],r=t.length;do{let o=r%128;r=Math.floor(r/128),r&&(o|=128),n.push(o)}while(r);let s=new Uint8Array(1+n.length+t.length);return s[0]=e,s.set(n,1),s.set(t,1+n.length),s}lies(e){let t=new Uint8Array(this.puffer.length+e.length);t.set(this.puffer),t.set(e,this.puffer.length);let n=0;for(;!(t.length-n<2);){let r=0,s=1,o=n+1,a;do{if(o>=t.length){this.puffer=t.slice(n);return}a=t[o++],r+=(a&127)*s,s*=128}while(a&128);if(t.length<o+r)break;this.nimm(t[n]>>4,t.subarray(o,o+r)),n=o+r}this.puffer=t.slice(n)}nimm(e,t){if(this.zuletzt=Date.now(),e===2){if(t[1]!==0){this.w?.close();return}clearTimeout(this.wache),this.warte=500,this.offen=!0,this.w.send(this.paket(130,[0,1,...this.text(this.thema),0])),clearInterval(this.puls),this.puls=setInterval(()=>{Date.now()-this.zuletzt>24e3?this.w?.close():this.w?.send(new Uint8Array([192,0]))},9e3),this.status()}else if(e===3){let n=t[0]<<8|t[1];this.an(t.slice(2+n))}}sende(e,t){if(!this.offen||this.w?.readyState!==1)return!1;let n=this.text(e),r=new Uint8Array(n.length+t.length);return r.set(n),r.set(t,n.length),this.w.send(this.paket(48,r)),!0}schliess(){this.zu=!0,clearTimeout(this.neu),clearInterval(this.puls),clearTimeout(this.wache),this.w?.close()}};async function Df(i){let e=await crypto.subtle.importKey("raw",ra.encode("obsthof-"+i),"PBKDF2",!1,["deriveBits"]),t=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:ra.encode("silvester-2026"),iterations:6e4},e,384));return{key:await crypto.subtle.importKey("raw",t.slice(0,32),"AES-GCM",!1,["encrypt","decrypt"]),thema:"ohs26/"+Array.from(t.slice(32),n=>n.toString(16).padStart(2,"0")).join("")}}async function Nf(i,e,t,n){let{key:r,thema:s}=await Df(i),o=Ih(8),a=new Map,l=0,c=[],h=async d=>{try{let f=JSON.parse(kf.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:d.slice(0,12)},r,d.slice(12)))),g=a.get(f.v)||new Set;if(g.has(f.n))return;if(g.add(f.n),g.size>400){for(let b of g)if(g.delete(b),g.size<200)break}a.set(f.v,g),t(f.d,f.v)}catch{}},u=()=>n(c.some(d=>d.offen),c.filter(d=>d.offen).length);return c=Lf.map(d=>new _l(d,s+e,h,u)),{async sende(d,f){let g=crypto.getRandomValues(new Uint8Array(12)),b=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:g},r,ra.encode(JSON.stringify({v:o,n:++l,d:f})))),m=new Uint8Array(12+b.length);return m.set(g),m.set(b,12),c.map(x=>x.sende(s+d,m)).some(Boolean)},wecke(){c.forEach(d=>{!d.offen&&!d.zu&&(d.warte=500,d.w||d.verbinde())})},schliess(){c.forEach(d=>d.schliess())}}}async function Lh({code:i,sicht:e,nachricht:t,puls:n,status:r}){let s=Date.now(),o=new Map,a=await Nf(i,"/l",h=>{if(!h||!h.pid)return;let u=o.get(h.pid);if((!u||u.sitzung!==h.sitzung)&&o.set(h.pid,{sitzung:h.sitzung,n:new Set}),n(h.pid,h),h.t==="puls"){h.rev!==s?l(h.pid):a.sende("/h/"+h.pid,{t:"da"});return}if(h.t==="fluechtig"){t(h.pid,h.d,!0);return}if(h.t==="tun"){a.sende("/h/"+h.pid,{t:"ok",n:h.n});let d=o.get(h.pid).n;if(d.has(h.n))return;d.add(h.n),t(h.pid,h.d,!1)}},r),l=h=>a.sende("/h/"+h,{t:"sicht",rev:s,d:e(h)}),c=!1;return{neu(h){s=Math.max(s+1,Date.now()),!c&&(c=!0,queueMicrotask(()=>{c=!1,(typeof h=="function"?h():h).forEach(l)}))},direkt(h,u){a.sende("/h/"+h,{t:"direkt",d:u})},schliess:a.schliess}}var xi={an:!0,ctx:null,aus:null,start(){let i=window.AudioContext||window.webkitAudioContext;if(i){if(!this.ctx){this.ctx=new i,this.aus=this.ctx.createGain();let e=this.ctx.createDynamicsCompressor();this.aus.connect(e).connect(this.ctx.destination)}this.aus.gain.value=this.an?.8:0,this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{})}},schalte(){return this.an=!this.an,this.start(),this.an},ton(i,e=.12,{typ:t="sine",laut:n=.2,wann:r=0,zu:s=i}={}){if(!this.ctx||!this.an)return;let o=this.ctx.currentTime+r,a=this.ctx.createOscillator(),l=this.ctx.createGain();a.type=t,a.frequency.setValueAtTime(i,o),a.frequency.exponentialRampToValueAtTime(Math.max(20,s),o+e),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(n,o+.012),l.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(l).connect(this.aus),a.start(o),a.stop(o+e+.02)},rausch(i,e,t,n=0){if(!this.ctx||!this.an)return;let r=this.ctx.currentTime+n,s=Math.floor(this.ctx.sampleRate*i),o=this.ctx.createBuffer(1,s,this.ctx.sampleRate),a=o.getChannelData(0);for(let u=0;u<s;u++)a[u]=(Math.random()*2-1)*(1-u/s)**2.5;let l=this.ctx.createBufferSource(),c=this.ctx.createBiquadFilter(),h=this.ctx.createGain();l.buffer=o,c.type="lowpass",c.frequency.value=t,h.gain.value=e,l.connect(c).connect(h).connect(this.aus),l.start(r)},klick(){this.ton(900,.04,{typ:"square",laut:.05,zu:500})},tick(i){this.ton(i?1500:1e3,.035,{typ:"triangle",laut:i?.16:.08})},gut(){[523,659,784,1047].forEach((i,e)=>this.ton(i,.18,{typ:"triangle",laut:.24,wann:e*.07}))},falsch(){this.ton(196,.5,{typ:"sawtooth",laut:.2,zu:80}),this.ton(147,.5,{typ:"sawtooth",laut:.16,zu:60})},buzz(){this.ton(330,.16,{typ:"square",laut:.18}),this.ton(660,.34,{typ:"square",laut:.14,wann:.09})},dazu(){this.ton(440,.1,{typ:"triangle"}),this.ton(660,.16,{typ:"triangle",wann:.08})},wusch(){this.rausch(.35,.18,2400)},trommel(i=1.6){for(let e=0;e<i;e+=.06)this.rausch(.05,.05+.18*e/i,900+900*e/i,e)},sieg(){[523,523,659,784,659,784,1047].forEach((i,e)=>{this.ton(i,e===6?.8:.18,{typ:"triangle",laut:.26,wann:e*.15}),this.ton(i/2,e===6?.8:.18,{typ:"sawtooth",laut:.07,wann:e*.15})})},peng(i=.35){this.rausch(.7,i,500+Math.random()*700),this.rausch(.5,i*.35,6e3,.12)}};var ir=(i,e,t=0,n=1)=>`<path transform="translate(${i} ${e}) rotate(${t}) scale(${n})" d="M0 0C6-22 34-32 58-22C48 2 22 12 0 0Z" fill="#3fae52" stroke="#1c6b34" stroke-width="4"/><path transform="translate(${i} ${e}) rotate(${t}) scale(${n})" d="M4-2Q26-14 46-18" fill="none" stroke="#1c6b34" stroke-width="3"/>`,yl=i=>`<path d="${i}" fill="none" stroke="#6b4226" stroke-width="9" stroke-linecap="round"/>`,Yr={apfel:{name:"Apfel",farbe:"#ff4254",dunkel:"#a80f2c",k:"M100 62C122 40 178 44 182 98C186 148 142 188 120 186C110 185 108 180 100 180C92 180 90 185 80 186C58 188 14 148 18 98C22 44 78 40 100 62Z",oben:yl("M100 62Q98 38 110 22")+ir(104,44,0,.95),y:0},orange:{name:"Orange",farbe:"#ff9a2e",dunkel:"#c45a00",k:"M100 34A78 78 0 1 1 99.900 34Z",oben:ir(100,38,-8,1)+'<g fill="#c45a00" opacity=".45"><circle cx="46" cy="138" r="3.500"/><circle cx="60" cy="160" r="3.500"/><circle cx="150" cy="150" r="3.500"/><circle cx="160" cy="126" r="3.500"/><circle cx="138" cy="170" r="3.500"/><circle cx="38" cy="112" r="3"/></g>',y:2},zitrone:{name:"Zitrone",farbe:"#ffdc33",dunkel:"#c79a00",k:"M100 36C142 34 168 66 172 96C184 102 192 112 186 122C180 130 168 128 162 138C146 170 122 180 96 180C56 180 32 154 28 124C16 118 8 108 14 98C20 90 32 92 38 82C50 52 72 38 100 36Z",oben:ir(112,40,-14,.9),y:2},limette:{name:"Limette",farbe:"#45d16c",dunkel:"#128040",k:"M100 34A78 76 0 1 1 99.900 34Z",oben:'<path d="M88 36q12 12 24 0l-4-12h-16Z" fill="#6b4226"/>'+ir(106,30,12,.85)+'<g fill="none" stroke="#b7ffca" stroke-width="5" stroke-linecap="round" opacity=".55"><path d="M42 78Q28 108 40 138"/></g>',y:2},blaubeere:{name:"Blaubeere",farbe:"#4a93ff",dunkel:"#1746a8",k:"M100 38A76 74 0 1 1 99.900 38Z",oben:'<path d="M62 50L70 22L88 36L100 14L112 36L130 22L138 50Q100 72 62 50Z" fill="#1c4fb8" stroke="#12347d" stroke-width="5" stroke-linejoin="round"/>',y:6},pflaume:{name:"Pflaume",farbe:"#a767ff",dunkel:"#5a22ad",k:"M100 30C150 26 178 72 172 118C166 162 134 186 100 186C66 186 34 162 28 118C22 72 50 26 100 30Z",oben:yl("M100 32Q96 20 104 8")+ir(102,26,10,.85)+'<path d="M100 34Q74 70 82 74" fill="none" stroke="#5a22ad" stroke-width="5" opacity=".6"/>',y:4},himbeere:{name:"Himbeere",farbe:"#ff64b4",dunkel:"#b01468",k:"M100 48C140 34 178 58 172 104C166 150 128 190 100 190C72 190 34 150 28 104C22 58 60 34 100 48Z",oben:'<path d="M100 52L58 58L74 38L52 20L88 26L100 6L112 26L148 20L126 38L142 58Z" fill="#3fae52" stroke="#1c6b34" stroke-width="5" stroke-linejoin="round"/><g fill="none" stroke="#b01468" stroke-width="4" opacity=".5"><path d="M40 92a16 16 0 0 1 24-8M34 128a16 16 0 0 1 20-14M58 160a16 16 0 0 1 18-14M136 84a16 16 0 0 1 24 8M146 114a16 16 0 0 1 20 12M124 148a16 16 0 0 1 20 10"/></g>',y:6},birne:{name:"Birne",farbe:"#c5e34f",dunkel:"#7a9a10",k:"M100 28C126 28 132 54 138 78C146 100 176 112 172 146C168 176 134 188 100 188C66 188 32 176 28 146C24 112 54 100 62 78C68 54 74 28 100 28Z",oben:yl("M100 30Q98 16 108 6")+ir(104,20,14,.8),y:18}},sa=Object.entries(Yr).map(([i,e])=>({id:i,name:e.name,farbe:e.farbe})),Kn=i=>(Yr[i]||Yr.apfel).farbe,zf=0;function jn(i,e="normal"){let t=Yr[i]||Yr.apfel,n="o"+ ++zf,r=104+t.y,s=a=>({froh:`<path d="M${a-14} ${r+3}Q${a} ${r-17} ${a+14} ${r+3}" fill="none" stroke="#1a1330" stroke-width="8" stroke-linecap="round"/>`,traurig:`<ellipse cx="${a}" cy="${r}" rx="15" ry="16" fill="#fff"/><circle cx="${a}" cy="${r+6}" r="8" fill="#1a1330"/><path d="M${a-18} ${r-(a<100?12:22)}L${a+18} ${r-(a<100?22:12)}" stroke="#1a1330" stroke-width="7" stroke-linecap="round"/>`,buzz:`<circle cx="${a}" cy="${r-2}" r="20" fill="#fff"/><circle cx="${a}" cy="${r-2}" r="8" fill="#1a1330"/>`,denkt:`<ellipse cx="${a}" cy="${r}" rx="15" ry="17" fill="#fff"/><circle cx="${a+5}" cy="${r-8}" r="8" fill="#1a1330"/>`})[e]||`<ellipse cx="${a}" cy="${r}" rx="15" ry="17" fill="#fff"/><circle cx="${a+2}" cy="${r+1}" r="8.500" fill="#1a1330"/><circle cx="${a+5}" cy="${r-3}" r="3" fill="#fff"/>`,o={froh:`<path d="M74 ${r+22}Q100 ${r+30} 126 ${r+22}Q122 ${r+58} 100 ${r+58}Q78 ${r+58} 74 ${r+22}Z" fill="#5c0f2a" stroke="#1a1330" stroke-width="5" stroke-linejoin="round"/><path d="M86 ${r+51}Q100 ${r+38} 114 ${r+51}Q100 ${r+60} 86 ${r+51}Z" fill="#ff7b93"/>`,traurig:`<path d="M80 ${r+44}Q100 ${r+24} 120 ${r+44}" fill="none" stroke="#1a1330" stroke-width="7" stroke-linecap="round"/><path d="M54 ${r+18}q-8 14 0 18q8-4 0-18Z" fill="#7fd0ff"/>`,buzz:`<ellipse cx="100" cy="${r+40}" rx="14" ry="17" fill="#5c0f2a" stroke="#1a1330" stroke-width="5"/>`,denkt:`<path d="M88 ${r+38}Q102 ${r+32} 114 ${r+36}" fill="none" stroke="#1a1330" stroke-width="7" stroke-linecap="round"/>`}[e]||`<path d="M80 ${r+28}Q100 ${r+46} 120 ${r+28}" fill="none" stroke="#1a1330" stroke-width="7" stroke-linecap="round"/>`;return`<svg class="obst" viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="${n}" cx=".34" cy=".26" r=".95"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".25" stop-color="#fff" stop-opacity=".12"/><stop offset=".6" stop-color="${t.dunkel}" stop-opacity="0"/><stop offset="1" stop-color="${t.dunkel}" stop-opacity=".95"/></radialGradient></defs>
    <path d="${t.k}" fill="${t.farbe}"/><path d="${t.k}" fill="url(#${n})" stroke="${t.dunkel}" stroke-width="5"/>${t.oben}${s(74)}${s(126)}${o}</svg>`}var Di=[{name:"Runde 1",kategorien:[{name:"Farbenblind",icon:"eule",fragen:[{typ:"farbe",motiv:"eule",frage:"Sie wei\xDF genau, dass du heute noch nicht ge\xFCbt hast. Welche Farbe hat die Duolingo-Eule?",wert:"#58cc02",antwort:"Duolingo-Gr\xFCn",text:"Duolingo nennt den Ton \u201EFeather Green\u201C. Und jetzt weiter mit der Spanisch-Lektion.",punkte:100},{typ:"farbe",motiv:"oger",frage:"\u201ERaus aus meinem Sumpf!\u201C Welche Farbe hat Shrek?",wert:"#a9b83a",antwort:"Shrek-Gr\xFCn, eher Olive",text:"Oger sind wie Zwiebeln: Sie haben Schichten. Farbwert nach Bildern gesch\xE4tzt.",punkte:200},{typ:"farbe",motiv:"kleid",frage:"2015 stritt das ganze Internet \xFCber dieses Kleid. Welche Farbe hat der Stoff in echt?",wert:"#2a3a9a",antwort:"K\xF6nigsblau",text:"Blau und schwarz, nicht wei\xDF und gold. Verkauft hat es die britische Marke Roman Originals. Farbwert gesch\xE4tzt.",punkte:300},{typ:"farbe",motiv:"grimasse",frage:"2023 tranken alle seinen Shake und lagen danach regungslos am Boden. Welche Farbe hat Grimace von McDonald\u2019s?",wert:"#7a4aa0",antwort:"Grimace-Lila",text:"Aus dem \u201EGrimace Shake\u201C machte TikTok ein Horror-Meme. Farbwert nach Bildern gesch\xE4tzt.",punkte:500}]},{name:"Daumenpeilung",icon:"daumen",fragen:[{typ:"schaetz",frage:"In K\xF6ln-Weidenpesch steht eine Bahnschranke, \xFCber die das halbe Internet gelacht hat. Wie viele Zentimeter misst sie?",ziel:46,einheit:"Zentimeter",antwort:"46 Zentimeter",text:"Die Schranke hebt und senkt sich mehrmals am Tag an einem Gleis\xFCbergang. Laut den K\xF6lner Verkehrs-Betrieben ist sie keine Panne, sondern ein Platzhalter: Sie soll wachsen, sobald dort ein Radweg kommt.",bild:"schranke",punkte:100},{typ:"schaetz",frage:"Bei der Fu\xDFball-WM gab es zum ersten Mal 104 Spiele. Wie viele Tore fielen insgesamt?",ziel:308,einheit:"Tore",antwort:"308 Tore",text:"Das sind fast drei pro Spiel. Der alte Rekord von Katar 2022 mit 172 Toren fiel schon in der Vorrunde, damals waren es aber auch 40 Spiele weniger.",bild:"tor",punkte:200},{typ:"schaetz",frage:"Marcel Paul aus Hessen fuhr in Tirol mit einem umgebauten Bobby-Car ohne Motor einen Berg hinunter. Wie schnell wurde er, in Kilometern pro Stunde?",ziel:149.875,einheit:"km/h",antwort:"149,875 km/h",text:"Sein alter Rekord ohne Motor lag bei gut 130 km/h. Diesmal schlug er sogar seine eigene Bestmarke mit Elektromotor. Gebremst wird mit gew\xF6hnlichen Hallenturnschuhen.",bild:"bobbycar",punkte:300},{typ:"schaetz",frage:"Vier Menschen flogen mit Artemis 2 um den Mond. Wie viele Kilometer waren sie h\xF6chstens von der Erde entfernt?",ziel:406771,einheit:"Kilometer",antwort:"406.771 Kilometer",text:"So weit weg war noch nie ein Mensch. Der alte Rekord geh\xF6rte seit 1970 Apollo 13, also ausgerechnet der Mission mit dem Problem. Ein Problem hatte Artemis 2 auch: Die Toilette streikte.",bild:"mondflug",punkte:500}]},{name:"Wahr oder erfunden",icon:"lupe",fragen:[{typ:"wahr",frage:"Rund 50 Schafe laufen in Unterfranken in einen Penny-Markt und bleiben 20 Minuten an der Kasse. Penny verzichtet auf eine Rechnung und \xFCbernimmt eine Patenschaft f\xFCr die Herde.",opt:["Wahr","Erfunden"],ok:0,antwort:"Wahr",text:"Passiert in Burgsinn. Die Schafe hatten sich beim Weiterziehen von der Herde getrennt. Penny versprach Unterst\xFCtzung f\xFCr ein Jahr, unter anderem mit Futter, und warb danach mit \u201EErstm\xE4\xE4\xE4h zu Penny\u201C.",bild:"einkauf",punkte:100},{typ:"wahr",frage:"Das \xF6sterreichische Wort des Jahres 2026 lautet \u201ESchnitzelgate\u201C.",opt:["Wahr","Erfunden"],ok:1,antwort:"Erfunden",text:"Gewonnen hat \u201ESchlapfenradius\u201C: eine Strecke, die so kurz ist, dass man sie in Hausschuhen schafft. Jugendwort wurde \u201EOaschbude\u201C, Spruch des Jahres \u201EBist du deppat!\u201C.",bild:"schnitzel",punkte:200},{typ:"wahr",frage:"Ein Stromkabel zwischen Wales und Irland wurde umgeplant, weil es sonst durch das Grab von Dobby aus \u201EHarry Potter\u201C gef\xFChrt h\xE4tte.",opt:["Wahr","Erfunden"],ok:0,antwort:"Wahr",text:"Am Strand von Freshwater West wurde Dobbys Tod gedreht, seitdem legen Fans dort bemalte Steine ab. Die neue Strecke f\xFChrt daf\xFCr nah an \xDCberresten aus der Bronzezeit vorbei.",bild:"socke",punkte:300},{typ:"wahr",frage:"Bei Olympia lief ein Wolfshund mit den Langl\xE4uferinnen ins Ziel. Der Lauf musste danach wiederholt werden.",opt:["Wahr","Erfunden"],ok:1,antwort:"Erfunden",text:"Den Hund gab es wirklich, nur wiederholt wurde nichts. Nazgul, zwei Jahre alt, hatte zu Hause selbst zwei T\xFCren ge\xF6ffnet und spurtete dann in Tesero die Zielgerade hinunter.",bild:"wolfshund",punkte:500}]},{name:"Sportschau",icon:"tor",fragen:[{typ:"offen",frage:"Sechzehntelfinale, Elfmeterschie\xDFen, Schluss: Gegen wen flog Deutschland aus der Fu\xDFball-WM?",opt:["Ecuador","Paraguay","Elfenbeink\xFCste","Kap Verde"],ok:1,antwort:"Paraguay",text:"Nach 120 Minuten stand es 1:1, im Elfmeterschie\xDFen 3:4. Dabei hatte das Turnier mit einem 7:1 gegen Cura\xE7ao begonnen.",bild:"koffer",bildAuf:"paraguay",punkte:100},{typ:"offen",frage:"Das WM-Finale hatte zum ersten Mal eine Halbzeitshow. Wer stand dort neben Madonna, Shakira und BTS auf der B\xFChne?",opt:["Die Minions","Die Teletubbies","Die Schl\xFCmpfe","Die Muppets"],ok:3,antwort:"Die Muppets",text:"Kermit, Miss Piggy und das Kr\xFCmelmonster machten beim Schluss mit. Kritik gab es, weil die Pause daf\xFCr deutlich l\xE4nger wurde als die \xFCblichen 15 Minuten.",bild:"buehne",bildAuf:"muppet",punkte:200},{typ:"offen",frage:"Welche Sportart war bei den Winterspielen in Italien zum ersten Mal olympisch?",opt:["Eisklettern","Skij\xF6ring","Skibergsteigen","Winterschwimmen"],ok:2,antwort:"Skibergsteigen",text:"Beim Sprint geht es mit Fellen unter den Ski den Hang hoch, ein St\xFCck zu Fu\xDF weiter und dann in Abfahrt zur\xFCck. Gelaufen wurde in Bormio.",bild:"medaille",bildAuf:"skiberg",punkte:300},{typ:"offen",frage:"Die deutsche Springreit-Equipe holte bei der Heim-WM in Aachen Gold. Wann war ihr das zuletzt gelungen?",opt:["2006","2010","2014","2018"],ok:1,antwort:"2010",text:"16 Jahre hat es gedauert, damals gewann das Team in Lexington in den USA. In Aachen ritten Marcus Ehning, Sophie Hinners, Daniel Deu\xDFer und Richard Vogel vor rund 40.000 Menschen unter Flutlicht.",bild:"pferd",punkte:500}]},{name:"Jena & Umgebung",icon:"kuppel",fragen:[{typ:"offen",frage:"Welchen Titel bekam die Uni Jena im Oktober, zum ersten Mal \xFCberhaupt eine Hochschule in Th\xFCringen?",opt:["UNESCO-Universit\xE4t","Bundesuniversit\xE4t","Exzellenzuniversit\xE4t","Europ\xE4ische Reformuniversit\xE4t"],ok:2,antwort:"Exzellenzuniversit\xE4t",text:"Ab 2027 geh\xF6rt Jena damit zu 15 gef\xF6rderten Standorten in Deutschland. Neu dabei sind auch K\xF6ln und Freiburg.",bild:"uni",punkte:100},{typ:"offen",frage:"Guinness meldete einen Rekord aus Th\xFCringen: Was hat Tommy Schmidt aus rund 65.000 Legosteinen gebaut?",opt:["Den JenTower","Eine Bratwurst im Br\xF6tchen","Einen Wartburg 353","Einen Klo\xDF mit So\xDFe"],ok:1,antwort:"Eine Bratwurst im Br\xF6tchen",text:"Zwei Meter lang, mit einem Streifen Senf obendrauf. Der Bau dauerte sechs Monate, und Schmidt musste so planen, dass die Wurst durch seine Terrassent\xFCr passt.",bild:"steine",bildAuf:"bratwurst",punkte:200},{typ:"offen",frage:"Freitag, der 13., in Rudolstadt: Eine Frau meldet ein Krokodil im Bach. Womit pr\xFCft der Polizist, ob es lebt?",opt:["Mit einer Th\xFCringer Bratwurst","Mit einem Zollstock","Mit der Hupe des Streifenwagens","Mit einem Blasrohr"],ok:1,antwort:"Mit einem Zollstock",text:"Er stupste es an, und es war eine t\xE4uschend echte Attrappe. W\xE4hrend des Einsatzes l\xF6ste sie sich vom Ufer, schwamm davon und wurde ein paar Stunden sp\xE4ter prompt noch einmal gemeldet.",bild:"krokodil",bildAuf:"zollstock",punkte:300},{typ:"offen",frage:"Zum 100. Geburtstag bekam das Planetarium Jena eine neue Soundanlage. Wo steckt die gleiche Technik drin?",opt:["In der Elbphilharmonie","Im Berghain","Im Bayreuther Festspielhaus","In der Sphere in Las Vegas"],ok:3,antwort:"In der Sphere in Las Vegas",text:"Mehr als 1.000 Lautsprecher sitzen jetzt rund um die Kuppel. Die Idee hinter der Technik kommt nach Angaben des Hauses sogar aus der Nachbarschaft, von dem Erfurter Helmut Oellers.",bild:"kuppel",punkte:500}]},{name:"Silvester",icon:"uhr",fragen:[{typ:"offen",frage:"Wie hei\xDFt der Butler in \u201EDinner for One\u201C?",opt:["Jeeves","James","Alfred","Winterbottom"],ok:1,antwort:"James",text:"Mr. Winterbottom ist einer der vier G\xE4ste, die gar nicht da sind.",bild:"butler",punkte:100},{typ:"offen",frage:"In Spanien isst man um Mitternacht zu jedem Glockenschlag etwas. Was?",opt:["Eine Olive","Eine Weintraube","Eine Mandel","Einen Churro"],ok:1,antwort:"Eine Weintraube",text:"Zw\xF6lf Schl\xE4ge, zw\xF6lf Trauben. Wer mitkommt, hat Gl\xFCck im neuen Jahr.",bild:"uhr",bildAuf:"trauben",punkte:200},{typ:"offen",frage:"Den wievielten Geburtstag feiert Miss Sophie?",opt:["Den 80.","Den 85.","Den 90.","Den 99."],ok:2,antwort:"Den 90.",text:"The same procedure as every year. Ihre vier Freunde sind da l\xE4ngst tot.",bild:"torte",punkte:300},{typ:"offen",frage:"Warum hei\xDFt Silvester eigentlich Silvester?",opt:["Nach einem Papst","Nach dem lateinischen Wort f\xFCr Wald","Nach einem Feuerwerker","Nach einem r\xF6mischen Gott"],ok:0,antwort:"Nach einem Papst",text:"Papst Silvester I. starb am 31. Dezember 335. Sein Name kommt vom lateinischen Wort f\xFCr Wald, wer das sagt, war also nah dran.",bild:"kalender",bildAuf:"papst",punkte:500}]}]},{name:"Runde 2",kategorien:[{name:"Farbenrausch",icon:"palette",fragen:[{typ:"farbe",motiv:"magenta",frage:"Nur hier liefen alle 104 WM-Spiele live. Welche Farbe hat der Sender?",wert:"#e20074",antwort:"Magenta der Telekom",text:"44 Partien gab es bei MagentaTV exklusiv, 60 auch bei ARD und ZDF.",punkte:100},{typ:"farbe",motiv:"raumanzug",frage:"In diesem Anzug startete die Crew von Artemis 2 zum Mond. Welche Farbe hat er?",wert:"#ff5a14",antwort:"Leuchtendes Orange",text:"Damit man die Crew nach der Landung im Meer schnell findet. Spitzname: K\xFCrbisanzug. Der Farbwert ist nach Fotos gesch\xE4tzt.",punkte:200},{typ:"farbe",motiv:"wolke",frage:"Pantone k\xFCrte \u201ECloud Dancer\u201C zur Farbe des Jahres 2026. Trefft sie genau!",wert:"#f0eee9",antwort:"Cloud Dancer, ein sanftes Wei\xDF",text:"Ja, die Farbe des Jahres war Wei\xDF. Aber eben nicht ganz.",punkte:300},{typ:"farbe",motiv:"farbeimer",frage:"Seit Dezember steht die Pantone-Farbe f\xFCr 2027 fest: \u201EAqua Splash\u201C. Wie sieht sie aus?",wert:"#85ced1",antwort:"Aqua Splash, ein helles Blaugr\xFCn",text:"So streichen wir also 2027. Pantone-Nummer 14-4812.",punkte:500}]},{name:"Meme-Palette",icon:"bohne",fragen:[{typ:"farbe",motiv:"bohne",frage:"Ganz sch\xF6n \u201Esus\u201C. Welche Farbe hat der verd\xE4chtigste Mitspieler aus \u201EAmong Us\u201C?",wert:"#c51111",antwort:"Among-Us-Rot",text:"Red sus. Das ist die Farbe aus dem Spiel.",punkte:100},{typ:"farbe",motiv:"holz",frage:"Tung Tung Tung Sahur: der Holzklotz mit Schl\xE4ger aus der \u201EItalian Brainrot\u201C-Welle. Welche Farbe hat er?",wert:"#b98146",antwort:"Holzbraun",text:"Sein Name ahmt die Trommel nach, die in Indonesien im Ramadan zum Essen vor Sonnenaufgang weckt. Farbwert gesch\xE4tzt.",punkte:200},{typ:"farbe",motiv:"zoepfe",frage:"Zur WM stritt das Netz um das Sorgerecht f\xFCr Hatsune Miku. Welche Farbe haben ihre Z\xF6pfe?",wert:"#39c5bb",antwort:"Miku-T\xFCrkis",text:"Miku ist eine virtuelle S\xE4ngerin aus Japan, ihre Stimme kommt aus dem Computer. Farbwert nach Bildern gesch\xE4tzt.",punkte:300},{typ:"farbe",motiv:"tiger",frage:"Sein Film gewann 2026 zwei Oscars, er selbst schielt nur. Welche Farbe hat der Tiger aus \u201EKPop Demon Hunters\u201C?",wert:"#3a8fd6",antwort:"Leuchtendes Blau",text:"Er hei\xDFt Derpy, sein Vorbild ist koreanische Volkskunst. Farbwert nach Bildern gesch\xE4tzt.",punkte:500}]},{name:"\xDCber den Daumen",icon:"daumen",fragen:[{typ:"schaetz",frage:"Sarah Engels sang f\xFCr Deutschland beim ESC in Wien. Auf welchem Platz landete sie?",ziel:23,einheit:"Platz",antwort:"23. Platz",text:"Gewonnen hat Dara mit \u201EBangaranga\u201C f\xFCr Bulgarien, mit 516 Punkten.",bild:"herzmikro",punkte:100},{typ:"schaetz",frage:"F\xFCr die L\xE4ufer unter euch: Sabastian Sawe rannte in London den ersten offiziellen Marathon unter zwei Stunden. Wie viele Sekunden brauchte er im Schnitt pro Kilometer?",ziel:170,einheit:"Sekunden pro Kilometer",antwort:"170 Sekunden pro Kilometer",text:"Das ist ein Schnitt von 2:50 Minuten pro Kilometer, 42 Mal hintereinander. Sawe kam nach 1:59:30 Stunden ins Ziel und verbesserte den Weltrekord um 65 Sekunden.",bild:"schuh",punkte:200},{typ:"schaetz",frage:"50 Jahre nach dem Film \u201ERocky\u201C trafen sich in Philadelphia Menschen im grauen Jogginganzug zum Weltrekord. Wie viele Rockys z\xE4hlte Guinness?",ziel:570,einheit:"Rockys",antwort:"570 Rockys",text:"N\xF6tig waren nur 250. Ein paar Leute flogen vor der Z\xE4hlung raus, weil ihr Kost\xFCm nicht stimmte. Danach rannten alle zusammen die ber\xFChmten Museumsstufen hoch.",bild:"boxer",punkte:300},{typ:"schaetz",frage:"Wie viele Millionen Mal war GTA 6 schon vor dem Start vorbestellt?",ziel:32.5,einheit:"Millionen",antwort:"32,5 Millionen",text:"Am ersten Tag brachte es laut Hersteller 3,79 Milliarden Dollar ein.",bild:"gamepad",punkte:500}]},{name:"Echt jetzt?",icon:"lupe",fragen:[{typ:"wahr",frage:"Nach Jahrzehnten als Aktionsburger kam der McRib in Deutschland 2026 endlich dauerhaft auf die Karte von McDonald's.",opt:["Wahr","Erfunden"],ok:1,antwort:"Erfunden",text:"Andersherum: Nach 37 Jahren flog er aus dem festen Sortiment, der letzte Tag war der 27. Oktober. Als Aktion darf er laut McDonald's irgendwann wiederkommen.",bild:"burger",punkte:100},{typ:"wahr",frage:"In Bangladesch wurde ein B\xFCffel namens \u201EDonald Trump\u201C kurz vor dem Opferfest auf Anordnung der Regierung verschont und in den Zoo gebracht.",opt:["Wahr","Erfunden"],ok:0,antwort:"Wahr",text:"Der rund 700 Kilo schwere Albino-B\xFCffel hatte eine blonde Tolle und war im Netz ein Star. Der Innenminister lie\xDF dem K\xE4ufer das Geld erstatten.",bild:"bueffel",punkte:200},{typ:"wahr",frage:"Eine Beh\xF6rden-Hotline im US-Bundesstaat Washington bot Spanisch an. Wer die Taste dr\xFCckte, bekam eine KI-Stimme, die Englisch mit spanischem Akzent sprach.",opt:["Wahr","Erfunden"],ok:0,antwort:"Wahr",text:"Nur die Zahlen kamen auf Spanisch. Das lief monatelang so, bis ein TikTok-Video dar\xFCber fast zwei Millionen Mal angesehen wurde. Die Beh\xF6rde entschuldigte sich.",bild:"telefon",punkte:300},{typ:"wahr",frage:"Ein Ig-Nobelpreis ging an diese Erkenntnis: Menschen mit wenig Geld greifen eher in S\xFC\xDFigkeiten, die f\xFCr Kinder gedacht sind, als reiche Menschen.",opt:["Wahr","Erfunden"],ok:1,antwort:"Erfunden",text:"Es ist genau umgekehrt: In den ausgezeichneten Studien langten die Bessergestellten eher zu. Ein anderer Preis ging an Forscher, die 1.000 Unterhosen vergraben lie\xDFen, um zu sehen, wie gesund der Boden ist.",bild:"bonbon",punkte:500}]},{name:"Drei Hinweise",icon:"zahlen",fragen:[{typ:"hinweise",frage:"Welches Spiel?",hinweise:["Sein Vorg\xE4nger kam 2013 heraus. Danach wurde das Warten selbst zum Witz.","Am ersten Tag brachte es laut Hersteller 3,79 Milliarden Dollar ein, mehr als jedes andere Spiel zuvor.","Rockstar Games, Florida-Kulisse, und der Titel endet auf eine r\xF6mische Sechs."],antwort:"GTA 6 (Grand Theft Auto VI)",text:"32,5 Millionen Exemplare waren schon vor dem Start vorbestellt. Bei den Kritiken steht es auf Metacritic bei 99 von 100, gleichauf mit dem Rekord.",bild:"fragezeichen",bildAuf:"strand",punkte:100},{typ:"hinweise",frage:"Welches Land?",hinweise:["Beim Eurovision Song Contest 2026 trat dieses Land zum ersten Mal seit 2022 wieder an.","Seit dem 1. Januar 2026 zahlt man dort mit dem Euro, als 21. Land.","Dara gewann f\xFCr dieses Land den ESC in Wien mit \u201EBangaranga\u201C."],antwort:"Bulgarien",text:"516 Punkte, der erste ESC-Sieg f\xFCr Bulgarien \xFCberhaupt. Deutschland landete mit Sarah Engels auf Platz 23 von 25, direkt vor Gastgeber \xD6sterreich.",bild:"fragezeichen",bildAuf:"bulgarien",punkte:200},{typ:"hinweise",frage:"Welches Wort?",hinweise:["36,5 Prozent stimmten bei einer Wahl daf\xFCr. \u201EPeak\u201C kam knapp dahinter auf Platz zwei.","W\xF6rtlich \xFCbersetzt hei\xDFt es Wut-K\xF6der.","Es ist das Jugendwort des Jahres und meint Beitr\xE4ge, die euch absichtlich auf die Palme bringen."],antwort:"Ragebait",text:"Rund eine Million Jugendliche stimmten laut Verlag ab. Dritter wurde \u201ECrashout\u201C, also v\xF6llig die Fassung verlieren. Das passt gut zusammen.",bild:"fragezeichen",bildAuf:"koeder",punkte:300},{typ:"hinweise",frage:"Welche Erfindung aus dem Labor?",hinweise:["Ihr Spitzname hei\xDFt \xFCbersetzt Kartoffel.","Ein Team aus Minnesota stellte sie vor. Sie w\xE4chst, kopiert ihr Erbgut und teilt sich, gilt aber selbst bei ihren Erbauern nicht als lebendig.","Sie besteht aus lauter unbelebten Bausteinen und ahmt den kleinsten Baustein des Lebens nach."],antwort:"K\xFCnstliche Zelle (\u201ESpudCell\u201C)",text:"Spud ist ein englisches Wort f\xFCr Kartoffel; Teamleiterin Kate Adamala spielt damit auf ihre polnischen Wurzeln an. F\xFCttern muss man die Zelle noch, und die Studie war im Sommer noch nicht von Fachkollegen begutachtet.",bild:"fragezeichen",bildAuf:"zelle",punkte:500}]},{name:"Querbeet",icon:"fragezeichen",fragen:[{typ:"offen",frage:"Warum wurde der Franzose Beno\xEEt Richaud beim olympischen Eiskunstlauf zum Internet-Star?",opt:["Er tanzte am Rand jede K\xFCr mit","Er wechselte st\xE4ndig die Teamjacke","Er strickte w\xE4hrend der Wettk\xE4mpfe","Er weinte bei jeder Wertung"],ok:1,antwort:"Er wechselte st\xE4ndig die Teamjacke",text:"Richaud betreute 16 L\xE4uferinnen und L\xE4ufer aus 13 L\xE4ndern. Also zog er sich am Eisrand immer wieder um, damit seine Jacke zum gerade startenden Land passte.",bild:"schlittschuh",punkte:100},{typ:"offen",frage:"Im Januar wurde ein Pinguin zum Meme: Er l\xE4sst seine Kolonie stehen und l\xE4uft allein los. Wohin?",opt:["Zum offenen Meer","In Richtung Berge","Zur Forschungsstation","Zum Kamerateam"],ok:1,antwort:"In Richtung Berge",text:"Der Ausschnitt stammt aus Werner Herzogs Doku \u201EBegegnungen am Ende der Welt\u201C von 2007. Das Netz taufte ihn den nihilistischen Pinguin.",bild:"pinguinfrage",bildAuf:"pinguin",punkte:200},{typ:"offen",frage:"Rodler Max Langenhan aus Friedrichroda dr\xFCckte am Morgen nach seinem Olympiasieg einen Anruf weg. Dran war der Bundeskanzler. Was schaute Langenhan gerade?",opt:["Ein Gratulationsvideo der Geissens","Die Wiederholung seines Siegs","Eine Folge \u201EBares f\xFCr Rares\u201C","Katzenvideos"],ok:0,antwort:"Ein Gratulationsvideo der Geissens",text:"Die Nummer war ihm unbekannt, und Carmen und Robert Geiss gingen vor. Seine Entschuldigung begann mit \u201ELieber Friedrich. \xC4hh, lieber Herr Merz\u201C. Die Nummer hat er inzwischen gespeichert.",bild:"handy",punkte:300},{typ:"sort",frage:"F\xFCr Fortgeschrittene: Was kam zuerst?",items:[{t:"Voyager 1 ist einen Lichttag entfernt",d:"2026-11-18"},{t:"Das Finale des ESC steigt in Wien",d:"2026-05-16"},{t:"Die Ig-Nobelpreise werden in Z\xFCrich verliehen",d:"2026-09-03"},{t:"Ein Meteorit schl\xE4gt in Koblenz ein Dach durch",d:"2026-03-08"},{t:"Das Planetarium Jena wird 100",d:"2026-07-18"}],antwort:"Reihenfolge siehe Leinwand",text:"Der Meteorit hinterlie\xDF ein fu\xDFballgro\xDFes Loch und landete in einem Schlafzimmer, verletzt wurde niemand. Die Ig-Nobelpreise wurden zum ersten Mal au\xDFerhalb der USA verliehen.",punkte:500}]}]}],kh={typ:"wahl",frage:"Was w\xE4hlte das Fachmagazin \u201EScience\u201C zum Durchbruch des Jahres 2026?",opt:["Den bemannten Flug um den Mond","Die k\xFCnstliche Zelle","KI in der Mathematik","Roboter, die schneller laufen als Menschen"],ok:2,antwort:"KI in der Mathematik",text:"KI-Systeme lieferten Hunderte Mathe-Arbeiten und sogar einen angeblichen Beweis der 167 Jahre alten Riemannschen Vermutung. Ob der stimmt, ist noch nicht unabh\xE4ngig gepr\xFCft.",thema:"Wissenschaft",bild:"kolben"};var Dh={typ:"farbe",motiv:"briefkasten",frage:"Probe: Welche Farbe hat ein deutscher Briefkasten?",wert:"#ffcc00",antwort:"Postgelb",text:"Jetzt wisst ihr, wie es geht."};var Ml='fill="var(--c)"',at="#141a2b",$t=`stroke="${at}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`,Sn=(i,e="")=>`<path d="${i}" ${Ml} ${$t} ${e}/><path d="${i}" fill="url(#mg)"/>`,Nh={eule:`${Sn("M52 96Q46 48 84 54Q116 26 150 26T216 54Q254 48 248 96Q262 262 150 268Q38 262 52 96Z")}<path d="M54 160Q14 176 30 236Q62 232 74 206ZM246 160Q286 176 270 236Q238 232 226 206Z" ${Ml} ${$t}/><path d="M54 160Q14 176 30 236Q62 232 74 206ZM246 160Q286 176 270 236Q238 232 226 206Z" fill="#000" opacity=".12"/>
    <circle cx="106" cy="112" r="44" fill="#fff" ${$t}/><circle cx="194" cy="112" r="44" fill="#fff" ${$t}/><circle cx="118" cy="116" r="21" fill="${at}"/><circle cx="182" cy="116" r="21" fill="${at}"/><circle cx="125" cy="108" r="7" fill="#fff"/><circle cx="189" cy="108" r="7" fill="#fff"/><path d="M58 74L134 92M242 74L166 92" stroke="${at}" stroke-width="13" stroke-linecap="round"/><path d="M128 146Q150 128 172 146Q166 176 150 180Q134 176 128 146Z" fill="#ffb020" ${$t}/><path d="M112 206q12 14 24 0M164 206q12 14 24 0M138 228q12 14 24 0" fill="none" stroke="#000" opacity=".28" stroke-width="7" stroke-linecap="round"/><path d="M104 266v14h28v-12M168 268v12h28v-14" fill="#ffb020" ${$t}/>`,oger:`<path d="M70 100Q38 92 30 58Q22 46 36 40Q52 38 54 56Q74 62 92 84ZM230 100Q262 92 270 58Q278 46 264 40Q248 38 246 56Q226 62 208 84Z" ${Ml} ${$t}/><path d="M50 250Q60 212 110 214H190Q240 212 250 250V290H50Z" fill="#e8dfc4" ${$t}/><path d="M92 222L112 290M208 222L188 290" stroke="#6b4a2a" stroke-width="20"/>${Sn("M66 124Q66 44 150 44T234 124Q252 180 226 210Q196 240 150 240T74 210Q48 180 66 124Z")}
    <path d="M86 112Q104 92 130 108M214 112Q196 92 170 108" fill="none" stroke="#4a3516" stroke-width="12" stroke-linecap="round"/><ellipse cx="110" cy="132" rx="19" ry="16" fill="#fff" stroke="${at}" stroke-width="5"/><ellipse cx="190" cy="132" rx="19" ry="16" fill="#fff" stroke="${at}" stroke-width="5"/><circle cx="114" cy="133" r="9" fill="#6b3e16"/><circle cx="186" cy="133" r="9" fill="#6b3e16"/><circle cx="114" cy="133" r="4" fill="#000"/><circle cx="186" cy="133" r="4" fill="#000"/><path d="M134 146Q118 178 138 178Q150 186 162 178Q182 178 166 146" fill="#000" fill-opacity=".09" stroke="${at}" stroke-width="5" stroke-linecap="round"/><path d="M96 196Q150 232 206 192Q176 208 150 206T96 196Z" fill="#5c1c22" stroke="${at}" stroke-width="5" stroke-linejoin="round"/><path d="M118 205l60-2-6 8q-26 6-50 0Z" fill="#fff6d8"/>`,kleid:`<path d="M106 26V62M194 26V62" stroke="${at}" stroke-width="9"/>${Sn("M100 58Q150 76 200 58L228 92L204 122L200 154Q236 214 238 278Q150 298 62 278Q64 214 100 154L96 122L72 92Z")}<path d="M99 142Q150 158 201 142L204 166Q150 180 96 166ZM84 192Q150 212 216 192L223 214Q150 234 77 214ZM70 240Q150 262 230 240L236 262Q150 284 64 262ZM100 58Q150 76 200 58L208 78Q150 98 92 78Z" fill="#171310"/><path d="M99 152q8 8 16 2t16 4 18 2 18-2 16-4 16-2M82 202q12 8 22 4t22 6 24 2 24-2 22-6 22-4M68 251q14 8 26 4t26 6 30 2 30-2 26-6 26-4M98 68q12 8 24 6t28 5 28-5 24-6" fill="none" stroke="#8d7a55" stroke-width="3" opacity=".9"/><text x="34" y="60" font-family="Titel" font-size="54" font-weight="800" fill="${at}" opacity=".5">?</text><text x="244" y="180" font-family="Titel" font-size="54" font-weight="800" fill="${at}" opacity=".5">?</text>`,grimasse:`${Sn("M150 28Q190 28 208 88Q222 128 256 164Q282 196 250 206Q256 262 208 274H92Q44 262 50 206Q18 196 44 164Q78 128 92 88Q110 28 150 28Z")}<ellipse cx="126" cy="94" rx="19" ry="22" fill="#fff" stroke="${at}" stroke-width="5"/><ellipse cx="174" cy="94" rx="19" ry="22" fill="#fff" stroke="${at}" stroke-width="5"/><circle cx="130" cy="97" r="9" fill="${at}"/><circle cx="170" cy="97" r="9" fill="${at}"/><path d="M106 72q16-14 32-6M194 72q-16-14-32-6" fill="none" stroke="${at}" stroke-width="8" stroke-linecap="round"/><path d="M96 134Q150 184 204 134Q196 176 150 180T96 134Z" fill="#5c1c3c" stroke="${at}" stroke-width="5" stroke-linejoin="round"/><path d="M124 168q26-14 52 0q-26 16-52 0Z" fill="#ff7f9d"/>
    <g transform="rotate(10 236 226)"><path d="M204 182h64l-9 84h-46Z" fill="#fff" stroke="${at}" stroke-width="5"/><path d="M208 206h56l-3 26h-50Z" fill="#ffc53d"/><path d="M198 182q0-26 38-26t38 26Z" fill="#fff" stroke="${at}" stroke-width="5"/><path d="M240 158l8-40" stroke="#ff4254" stroke-width="9" stroke-linecap="round"/></g>`,bohne:`${Sn("M206 138h34q16 0 16 18v64q0 18-16 18h-34Z")}${Sn("M70 118Q70 36 144 36T218 118V256Q218 274 200 274H176Q160 274 160 258V240H130V258Q130 274 114 274H88Q70 274 70 256Z")}<path d="M70 176V256Q70 274 88 274H114Q130 274 130 258V240H160V258Q160 274 176 274H200Q218 274 218 256V200Q150 236 70 176Z" fill="#000" opacity=".2"/><path d="M66 92Q66 68 92 68H156Q184 68 184 98T156 128H92Q66 128 66 104Z" fill="#7fc4dc" ${$t}/><path d="M88 82h62q18 0 18 14-40 10-86 0 0-10 6-14Z" fill="#e6fbff"/>`,holz:`<path d="M224 126L252 30Q262 14 276 26Q286 36 278 50L238 146Z" fill="#c3c8d2" ${$t}/>${Sn("M88 46Q150 20 212 46L216 232Q150 256 84 232Z")}<ellipse cx="150" cy="44" rx="62" ry="20" fill="#ece6da" ${$t}/><ellipse cx="150" cy="44" rx="40" ry="11" fill="none" stroke="#a39c8e" stroke-width="3"/><ellipse cx="150" cy="44" rx="20" ry="5" fill="none" stroke="#a39c8e" stroke-width="3"/><path d="M102 76v130M198 72v60M196 160v58M114 218v-24" stroke="#000" stroke-width="4" opacity=".22" stroke-linecap="round"/>
    <circle cx="122" cy="106" r="26" fill="#fff" stroke="${at}" stroke-width="5"/><circle cx="178" cy="106" r="26" fill="#fff" stroke="${at}" stroke-width="5"/><circle cx="124" cy="108" r="12" fill="${at}"/><circle cx="176" cy="108" r="12" fill="${at}"/><circle cx="128" cy="103" r="4" fill="#fff"/><circle cx="180" cy="103" r="4" fill="#fff"/><path d="M146 122Q138 152 150 154T156 122" fill="#000" fill-opacity=".12" stroke="${at}" stroke-width="5" stroke-linecap="round"/><path d="M114 176Q150 200 186 176" fill="none" stroke="${at}" stroke-width="8" stroke-linecap="round"/><path d="M84 158Q44 172 40 214M216 156Q250 158 246 122" fill="none" stroke="${at}" stroke-width="24" stroke-linecap="round"/><path d="M84 158Q44 172 40 214M216 156Q250 158 246 122" fill="none" stroke="var(--c)" stroke-width="13" stroke-linecap="round"/><path d="M116 242v36h-22M184 242v36h22" fill="none" stroke="${at}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`,zoepfe:`${Sn("M82 78Q14 82 22 170Q26 236 10 286Q64 280 72 214Q78 150 104 118Z")}${Sn("M218 78Q286 82 278 170Q274 236 290 286Q236 280 228 214Q222 150 196 118Z")}<path d="M96 250Q104 212 150 212T204 250V292H96Z" fill="#cfd6e2" ${$t}/><path d="M138 214h24l8 60-20 14-20-14Z" fill="#3b4256" stroke="${at}" stroke-width="4"/><path d="M84 104Q84 210 150 212T216 104Z" fill="#ffe2cf" ${$t}/>${Sn("M78 142Q66 40 150 36T222 142Q210 130 204 104Q196 132 178 140Q182 116 172 98Q160 134 128 142Q136 122 130 104Q116 138 78 142Z")}
    <path d="M70 66h26v36h-26ZM204 66h26v36h-26Z" fill="#1b2136" stroke="#ff4c8b" stroke-width="6"/><ellipse cx="118" cy="164" rx="13" ry="18" fill="#2b3350"/><ellipse cx="182" cy="164" rx="13" ry="18" fill="#2b3350"/><circle cx="122" cy="157" r="5" fill="#fff"/><circle cx="186" cy="157" r="5" fill="#fff"/><path d="M136 188q14 12 28 0" fill="none" stroke="${at}" stroke-width="5" stroke-linecap="round"/><path d="M88 178h16M196 178h16" stroke="#ff9db4" stroke-width="8" stroke-linecap="round"/><path d="M78 150q-6 26 18 36l22 6" fill="none" stroke="${at}" stroke-width="6"/><circle cx="120" cy="193" r="6" fill="#ff4c8b"/>`,tiger:`${Sn("M66 70Q46 24 84 28Q104 32 112 50H188Q196 32 216 28Q254 24 234 70Q270 116 256 176Q238 252 150 254T44 176Q30 116 66 70Z")}<path d="M150 46v30M122 50q4 20 12 26M178 50q-4 20-12 26M44 126q22 2 32 14M40 156q20-2 32 8M256 126q-22 2-32 14M260 156q-20-2-32 8M58 204q16-10 28-6M242 204q-16-10-28-6" fill="none" stroke="${at}" stroke-width="11" stroke-linecap="round"/><circle cx="104" cy="118" r="33" fill="#fff6a8" ${$t}/><circle cx="196" cy="118" r="33" fill="#fff6a8" ${$t}/><circle cx="96" cy="112" r="12" fill="${at}"/><circle cx="208" cy="124" r="12" fill="${at}"/><path d="M84 190Q86 156 150 156T216 190Q214 232 150 232T84 190Z" fill="#fff" ${$t}/><path d="M132 154Q150 142 168 154Q164 172 150 174T132 154Z" fill="#ff7f9d" stroke="${at}" stroke-width="5"/><path d="M96 190H204Q200 218 150 220T96 190Z" fill="#7a1530" stroke="${at}" stroke-width="5" stroke-linejoin="round"/><path d="M104 192h92v9H104Z" fill="#fff"/><path d="M112 192l8 18 8-18ZM172 192l8 18 8-18Z" fill="#fff" stroke="${at}" stroke-width="3"/><g transform="translate(150 34) scale(.82)"><path d="M-22-6h44l-7-26h-30Z" fill="${at}"/><path d="M-34-6h68" stroke="${at}" stroke-width="8" stroke-linecap="round"/><path d="M0-6q-24 6-20 26 20 14 40 0 4-20-20-26Z" fill="${at}"/><circle cx="6" cy="6" r="4" fill="#fff"/><path d="M20 8l18 5-18 6Z" fill="#ffc53d"/></g>`};var rr=i=>`<path d="${i}" fill="url(#mg)"/>`,Uf='<defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs>',hn='fill="var(--c)"',nt="#141a2b",Uh={briefkasten:`<path d="M118 250h64v40h-64Z" fill="#596175"/><path d="M60 70Q60 40 90 40H210Q240 40 240 70V252H60Z" ${hn} stroke="${nt}" stroke-width="6"/>${rr("M60 70Q60 40 90 40H210Q240 40 240 70V252H60Z")}<path d="M84 74h132v26H84Z" fill="${nt}"/><path d="M78 66h144v14H78Z" ${hn} stroke="${nt}" stroke-width="4"/><path d="M96 132h108v72H96Z" fill="#fff" stroke="${nt}" stroke-width="4"/><path d="M108 148h84M108 164h84M108 180h52" stroke="#8a93a6" stroke-width="6"/><path d="M196 222h26" stroke="${nt}" stroke-width="6" stroke-linecap="round"/>`,musik:`<circle cx="150" cy="150" r="118" ${hn} stroke="${nt}" stroke-width="6"/><circle cx="150" cy="150" r="118" fill="url(#mg)"/><g fill="none" stroke="${nt}" stroke-linecap="round"><path d="M84 116Q156 92 222 130" stroke-width="22"/><path d="M92 156Q154 138 208 168" stroke-width="18"/><path d="M100 194Q152 180 196 204" stroke-width="15"/></g>`,magenta:`<path d="M30 46h240v164H30Z" fill="${nt}" stroke="#3a4664" stroke-width="8"/><path d="M44 60h212v136H44Z" ${hn}/><path d="M44 60h212v136H44Z" fill="url(#mg)"/><path d="M104 84h92v34h-14q0-18-18-18h-3v52q0 12 14 12v10h-50v-10q14 0 14-12v-52h-3q-18 0-18 18h-14Z" fill="#fff"/><path d="M108 210h84l12 34H96Z" fill="#3a4664"/><circle cx="238" cy="230" r="34" fill="#fff" stroke="${nt}" stroke-width="5"/><path d="M238 214l15 11-6 18h-18l-6-18Z" fill="${nt}"/><path d="M238 214v-16M253 225l16-6M247 243l10 14M229 243l-10 14M223 225l-16-6" stroke="${nt}" stroke-width="4"/>`,raumanzug:`<path d="M62 290Q58 196 104 178H196Q242 196 238 290Z" ${hn} stroke="${nt}" stroke-width="6"/>${rr("M62 290Q58 196 104 178H196Q242 196 238 290Z")}<path d="M96 206L88 290M204 206L212 290" stroke="${nt}" stroke-width="4" opacity=".6"/><path d="M106 172h88v18h-88Z" fill="#9aa4b8" stroke="${nt}" stroke-width="5"/><circle cx="150" cy="106" r="76" ${hn} stroke="${nt}" stroke-width="6"/><circle cx="150" cy="106" r="76" fill="url(#mg)"/><path d="M90 104Q92 60 150 60T210 104Q208 154 150 154T90 104Z" fill="#101a3a" stroke="${nt}" stroke-width="5"/><path d="M108 84Q124 70 146 70" stroke="#9fd0ff" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="176" cy="122" r="16" fill="#dfe3ea"/><circle cx="170" cy="118" r="4" fill="#aab2c2"/><circle cx="181" cy="127" r="3" fill="#aab2c2"/><path d="M118 216h64v32h-64Z" fill="#dfe6f2" stroke="${nt}" stroke-width="4"/><circle cx="132" cy="232" r="6" fill="#d3164f"/><circle cx="150" cy="232" r="6" fill="#2f7fe0"/><circle cx="168" cy="232" r="6" fill="#35d07f"/>`,wolke:`<path d="M84 214Q34 214 34 168Q34 126 78 124Q84 66 144 66Q194 66 208 114Q266 112 266 166Q266 214 214 214Z" ${hn} stroke="${nt}" stroke-width="6"/>${rr("M84 214Q34 214 34 168Q34 126 78 124Q84 66 144 66Q194 66 208 114Q266 112 266 166Q266 214 214 214Z")}<path d="M112 160q8-12 16 0M170 160q8-12 16 0" fill="none" stroke="${nt}" stroke-width="6" stroke-linecap="round"/><path d="M134 180q15 14 30 0" fill="none" stroke="${nt}" stroke-width="6" stroke-linecap="round"/><path d="M104 220l-18 44M196 220l20 42" stroke="${nt}" stroke-width="7" stroke-linecap="round"/><path d="M76 266q12-12 24-2M206 264q14-8 24 2" fill="none" stroke="#d3164f" stroke-width="10" stroke-linecap="round"/><path d="M252 60q14-14 14 6v26m0 0a9 7 0 1 1-1-2" fill="none" stroke="#9db4dc" stroke-width="6"/>`,bobbycar:`<path d="M34 188Q30 150 66 146L108 140Q120 96 160 98L176 138Q196 152 230 150Q268 152 270 190L262 212H44Z" ${hn} stroke="${nt}" stroke-width="6" stroke-linejoin="round"/>${rr("M34 188Q30 150 66 146L108 140Q120 96 160 98L176 138Q196 152 230 150Q268 152 270 190L262 212H44Z")}<path d="M206 150L190 96" stroke="${nt}" stroke-width="9" stroke-linecap="round"/><path d="M170 100Q190 78 214 92" fill="none" stroke="${nt}" stroke-width="13" stroke-linecap="round"/><path d="M238 170h22v14h-24Z" fill="#ffe9a8" stroke="${nt}" stroke-width="4"/><circle cx="84" cy="214" r="34" fill="${nt}"/><circle cx="84" cy="214" r="15" fill="#fff"/><circle cx="222" cy="214" r="34" fill="${nt}"/><circle cx="222" cy="214" r="15" fill="#fff"/><path d="M8 122h36M2 150h24M12 94h44" stroke="#9db4dc" stroke-width="7" stroke-linecap="round"/>`,einkauf:`<path d="M66 104H234L250 280H50Z" ${hn} stroke="${nt}" stroke-width="6" stroke-linejoin="round"/>${rr("M66 104H234L250 280H50Z")}<path d="M112 104V74Q112 44 150 44T188 74V104" fill="none" stroke="${nt}" stroke-width="9"/><g transform="translate(150 196)"><path d="M-54 6q-10-34 22-36q8-20 32-12q26-10 34 12q32 2 22 36q-4 26-32 24q-24 12-46 0q-28 2-32-24Z" fill="#f4f1ea" stroke="${nt}" stroke-width="5"/><path d="M-20-14q20-14 40 0q6 40-20 44q-26-4-20-44Z" fill="#3b3550"/><circle cx="-8" cy="0" r="5" fill="#fff"/><circle cx="8" cy="0" r="5" fill="#fff"/><circle cx="-8" cy="1" r="2.500" fill="${nt}"/><circle cx="8" cy="1" r="2.500" fill="${nt}"/><path d="M-22-10l-16-4M22-10l16-4" stroke="#3b3550" stroke-width="9" stroke-linecap="round"/><path d="M-20 30v16M20 30v16" stroke="#3b3550" stroke-width="8" stroke-linecap="round"/></g>`,schallplatte:`<circle cx="150" cy="150" r="120" ${hn} stroke="${nt}" stroke-width="6"/><g fill="none" stroke="${nt}" opacity=".35" stroke-width="3"><circle cx="150" cy="150" r="104"/><circle cx="150" cy="150" r="90"/><circle cx="150" cy="150" r="76"/><circle cx="150" cy="150" r="62"/></g><path d="M150 150L70 62A120 120 0 0 1 128 32ZM150 150l80 88a120 120 0 0 1-58 30Z" fill="#fff" opacity=".28"/><circle cx="150" cy="150" r="44" fill="#fff" opacity=".85" stroke="${nt}" stroke-width="4"/><circle cx="150" cy="150" r="7" fill="${nt}"/><path d="M150 118v18M122 134l15 8M178 134l-15 8M122 168l16-9M178 168l-16-9M150 182v-18" stroke="${nt}" stroke-width="4" stroke-linecap="round"/><path d="M262 40l6 16 16 6-16 6-6 16-6-16-16-6 16-6Z" fill="#fff"/>`,farbeimer:`<path d="M64 108Q60 20 150 20T236 108" fill="none" stroke="#9aa4b8" stroke-width="8"/><path d="M56 104H244L228 272Q150 292 72 272Z" fill="#c9d1de" stroke="${nt}" stroke-width="6"/><path d="M56 104H244L228 272Q150 292 72 272Z" fill="url(#mg)"/><ellipse cx="150" cy="104" rx="95" ry="26" ${hn} stroke="${nt}" stroke-width="6"/><path d="M60 112Q74 130 92 128V176Q100 190 108 176V131Q130 134 150 132V206Q160 224 170 206V130Q208 128 240 112L236 160Q214 170 210 150V128Z" ${hn}/><path d="M92 222h116v36H92Z" fill="#fff" stroke="${nt}" stroke-width="4"/><text x="150" y="250" text-anchor="middle" font-family="Titel" font-weight="800" font-size="30" fill="${nt}">2027</text>`,trikot:`<path d="M100 40L46 62L16 132L62 152L72 128V272H228V128L238 152L284 132L254 62L200 40Q150 80 100 40Z" ${hn} stroke="${nt}" stroke-width="6" stroke-linejoin="round"/>${rr("M100 40L46 62L16 132L62 152L72 128V272H228V128L238 152L284 132L254 62L200 40Q150 80 100 40Z")}<path d="M100 40Q150 80 200 40" fill="none" stroke="#ffc53d" stroke-width="10"/><path d="M20 128L62 146M280 128L238 146" stroke="#ffc53d" stroke-width="9"/><text x="150" y="222" text-anchor="middle" font-family="Titel" font-weight="800" font-size="104" fill="#ffc53d">26</text>`};Object.assign(Uh,Nh);var Ni=(i,e)=>`<svg class="motiv" viewBox="0 0 300 300" style="--c:${e}" aria-hidden="true">${Uf}${Uh[i]}</svg>`,Ff=i=>(i/=255,i<=.04045?i/12.92:((i+.055)/1.055)**2.4),Of=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16));function zh(i){let[e,t,n]=Of(i).map(Ff),r=Math.cbrt(.4122214708*e+.5363325363*t+.0514459929*n),s=Math.cbrt(.2119034982*e+.6806995451*t+.1073969566*n),o=Math.cbrt(.0883024619*e+.2817188376*t+.6299787005*n);return[.2104542553*r+.793617785*s-.0040720468*o,1.9779984951*r-2.428592205*s+.4505937099*o,.0259040371*r+.7827717662*s-.808675766*o]}function Fh(i,e){let t=zh(i),n=zh(e),r=Math.hypot((t[0]-n[0])*.9,(t[1]-n[1])*1.6,(t[2]-n[2])*1.6);return Math.max(0,Math.round(1e3*Math.exp(-((r/.24)**1.15)))/10)}var ze="#141a2b",fe=`stroke="${ze}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`,Ee=`stroke="${ze}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`,Oh=i=>`<path d="M52 34v244" stroke="#8a93a6" stroke-width="12" stroke-linecap="round"/><g ${fe}>${i.map((e,t)=>`<path d="M58 ${50+t*52}q52-22 104 0t104 0v52q-52 22-104 0t-104 0Z" fill="${e}"/>`).join("")}</g>`,Bh=(i,e,t)=>`<g transform="translate(${i} ${e}) scale(${t/50})"><circle r="50" fill="#fff" ${fe}/><path d="M0-20l19 14-7 22h-24l-7-22Z" fill="${ze}"/><path d="M0-20v-28M19-6l27-8M12 16l16 24M-12 16l-16 24M-19-6l-27-8" stroke="${ze}" stroke-width="5"/><path d="M-16-47q16 12 32 0l-16-3ZM46-20q-8 18 4 28ZM-46-20q8 18-4 28Z" fill="${ze}"/></g>`,wl={schranke:`<path d="M0 252h300" stroke="#7b869c" stroke-width="10"/><path d="M20 268h260M20 284h260" stroke="#8b6b46" stroke-width="7" stroke-dasharray="22 14"/><g transform="translate(36 -8) scale(.96 1)"><path d="M96 90H286V210H96Q70 210 74 178Q80 96 96 90Z" fill="#d8232f" ${fe}/><path d="M100 108h42v42H86Q92 116 100 108ZM160 108h50v42h-50ZM226 108h50v42h-50Z" fill="#bfe6ff" ${Ee}/><path d="M80 176H286v12H78Z" fill="#fff"/><circle cx="130" cy="216" r="18" fill="${ze}"/><circle cx="240" cy="216" r="18" fill="${ze}"/></g><path d="M28 196h18v58H28Z" fill="#c9d1de" ${Ee}/><path d="M36 202h58v12H36Z" fill="#fff" ${Ee}/><path d="M50 202h12v12H50ZM74 202h12v12H74Z" fill="#d8232f"/><path d="M36 182v-14M94 182v-14M36 175h58" stroke="${ze}" stroke-width="4"/><text x="52" y="152" text-anchor="middle" font-family="Titel" font-weight="800" font-size="26" fill="${ze}">? cm</text>`,tor:`<path d="M26 236V70H274V236" fill="none" stroke="#fff" stroke-width="14" stroke-linejoin="round"/><path d="M26 236V70H274V236" fill="none" stroke="${ze}" stroke-width="3" opacity=".5"/><path d="M50 70v160M80 70v160M110 70v160M140 70v160M170 70v160M200 70v160M230 70v160M256 70v160M30 100h240M30 130h240M30 160h240M30 190h240M30 218h240" stroke="#5a6a8a" stroke-width="2.500"/><path d="M0 238h300v62H0Z" fill="#3aa655"/><path d="M0 238h300" stroke="${ze}" stroke-width="4"/>${Bh(168,158,46)}<path d="M80 250l44-52M104 268l34-46" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`,mondflug:`<path d="M0 0h300v300H0Z" fill="#0b1434"/><g fill="#fff"><circle cx="40" cy="40" r="3"/><circle cx="110" cy="24" r="2"/><circle cx="170" cy="250" r="3"/><circle cx="270" cy="200" r="2.500"/><circle cx="130" cy="80" r="2"/><circle cx="256" cy="270" r="3"/></g><circle cx="74" cy="220" r="58" fill="#2f86e8" ${fe}/><path d="M36 196q26-26 48-14t10 26-34 20-24-32ZM92 236q22-10 32 6-10 24-28 26-14-16-4-32Z" fill="#4cc36a"/><circle cx="226" cy="76" r="34" fill="#d9dee8" ${fe}/><circle cx="216" cy="68" r="8" fill="#aeb6c6"/><circle cx="236" cy="86" r="6" fill="#aeb6c6"/><path d="M106 172Q150 20 246 30Q300 60 262 116Q200 170 132 214" fill="none" stroke="#ffc53d" stroke-width="5" stroke-dasharray="4 13" stroke-linecap="round"/><g transform="translate(160 86) rotate(38)"><path d="M-16 14L-9-16H9L16 14Z" fill="#fff" ${Ee}/><path d="M-13 14h26v16h-26Z" fill="#9aa4b8" ${Ee}/><path d="M-44 18h28v9h-28ZM16 18h28v9h-28Z" fill="#6fa8ff" ${Ee}/></g>`,schnitzel:`<ellipse cx="150" cy="170" rx="134" ry="92" fill="#fff" ${fe}/><ellipse cx="150" cy="166" rx="106" ry="68" fill="#e6ebf4"/><path d="M58 160Q54 112 104 118Q130 92 170 108Q222 98 238 140Q254 188 206 200Q170 226 128 208Q66 214 58 160Z" fill="#d9913a" ${fe}/><path d="M84 150q12-10 22 0M130 134q14-8 24 2M182 142q14-6 22 6M100 182q14 8 26-2M160 180q14 10 28-2" fill="none" stroke="#a8601c" stroke-width="6" stroke-linecap="round"/><circle cx="198" cy="116" r="28" fill="#ffe14a" ${fe}/><circle cx="198" cy="116" r="19" fill="#fff6b8"/><path d="M198 98v36M182 107l32 18M182 125l32-18" stroke="#ffd21a" stroke-width="4"/><path d="M70 206q-14-20 6-28 0 16 14 18-4 12-20 10Z" fill="#4cc36a" ${Ee}/>`,socke:`<path d="M0 226Q80 196 150 212T300 204V300H0Z" fill="#e2c891" ${fe}/><path d="M0 178q40-14 80 0t80 0 80 0 60-4v32q-70 12-140 6T0 226Z" fill="#4aa3df" opacity=".85"/><path d="M112 226Q104 130 150 126T190 226Z" fill="#9aa4b8" ${fe}/><path d="M132 152h36M126 172h48" stroke="${ze}" stroke-width="5"/><g transform="translate(206 92) rotate(12)"><path d="M-22-62H22V6Q22 18 34 24Q56 36 44 56Q30 68 8 54L-14 38Q-22 30-22 14Z" fill="#ff5a6b" ${fe}/><path d="M-22-62H22v18H-22ZM-22-26H22v14H-22Z" fill="#fff" ${Ee}/></g><circle cx="70" cy="244" r="16" fill="#b9c2d2" ${Ee}/><circle cx="98" cy="254" r="12" fill="#8a93a6" ${Ee}/><circle cx="214" cy="248" r="17" fill="#b9c2d2" ${Ee}/><path d="M0 280Q60 262 120 280T300 272" fill="none" stroke="${ze}" stroke-width="10"/><path d="M0 280Q60 262 120 280T300 272" fill="none" stroke="#ffc53d" stroke-width="4" stroke-dasharray="14 10"/>`,wolfshund:`<path d="M0 238h300v62H0Z" fill="#fff"/><path d="M0 238h300" ${Ee}/><path d="M0 262h300M0 278h300" stroke="#b9cdea" stroke-width="5"/><path d="M62 160Q30 150 22 112" fill="none" stroke="#6b7488" stroke-width="20" stroke-linecap="round"/><path d="M58 150Q60 130 96 132H178Q196 128 200 104L206 62L224 84Q262 92 282 118Q278 136 248 134Q236 138 232 160Q228 196 196 198L204 240H184L170 198H112L92 240H72L84 190Q58 184 58 150Z" fill="#8d97ab" ${fe}/><path d="M110 196Q150 206 196 196Q224 188 230 160L210 150Q190 176 110 176Z" fill="#dfe5ef"/><circle cx="236" cy="106" r="6" fill="${ze}"/><circle cx="281" cy="117" r="7" fill="${ze}"/><path d="M250 132q2 20 14 18t4-20Z" fill="#ff7f9d" ${Ee}/><path d="M188 134h48v34h-48Z" fill="#fff" ${Ee} transform="rotate(-6 212 150)"/><text x="212" y="162" text-anchor="middle" font-family="Titel" font-weight="800" font-size="30" fill="${ze}">?</text>`,koffer:`<path d="M112 92V62q0-14 14-14h48q14 0 14 14v30" fill="none" stroke="${ze}" stroke-width="13"/><rect x="38" y="90" width="224" height="160" rx="20" fill="#a86a35" ${fe}/><path d="M78 90v160M222 90v160" stroke="#6b3e16" stroke-width="16"/><g transform="rotate(-8 150 170)"><path d="M104 136h92v22h-92Z" fill="#111"/><path d="M104 158h92v22h-92Z" fill="#dd1c2a"/><path d="M104 180h92v22h-92Z" fill="#ffc53d"/><path d="M104 136h92v66h-92Z" fill="none" ${Ee}/></g><path d="M56 250v14M244 250v14" stroke="${ze}" stroke-width="14" stroke-linecap="round"/>${Bh(246,238,30)}<path d="M40 60q-8 14 0 20t10-4-10-16ZM262 40q-8 14 0 20t10-4-10-16Z" fill="#6fc0ff" ${Ee}/>`,paraguay:Oh(["#d8232f","#fff","#1f4bb5"]).replace("</g>",'</g><circle cx="162" cy="128" r="18" fill="#fff" stroke="#2f9e52" stroke-width="6"/><path d="M162 118l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z" fill="#ffc53d"/>'),buehne:`<path d="M20 0L120 250H20ZM280 0L180 250H280Z" fill="#ffe28a" opacity=".55"/><path d="M0 236h300v64H0Z" fill="#7a1f6d" ${fe}/><path d="M20 236l14 64M80 236l8 64M150 236v64M220 236l-8 64M280 236l-14 64" stroke="${ze}" stroke-width="3" opacity=".5"/><path d="M150 130v106M116 238h68" stroke="${ze}" stroke-width="10" stroke-linecap="round"/><g transform="rotate(20 150 96)"><path d="M134 96h32l-6 62h-20Z" fill="#3a4664" ${Ee}/><circle cx="150" cy="72" r="34" fill="#c9d1de" ${fe}/><path d="M122 60l54 26M122 84l54-26M150 40v64" stroke="#7b869c" stroke-width="4"/></g><path d="M60 60l5 13 13 5-13 5-5 13-5-13-13-5 13-5ZM236 96l5 13 13 5-13 5-5 13-5-13-13-5 13-5Z" fill="#ff5fae" ${Ee}/>`,muppet:`<path d="M102 300Q110 214 150 210T198 300Z" fill="#74c043" ${fe}/><path d="M92 226l22 22 14-26 22 28 22-28 14 26 22-22-14-20H106Z" fill="#a6dd5a" ${Ee}/><path d="M50 146Q56 78 150 78T250 146Q250 172 220 178L150 190L80 178Q50 172 50 146Z" fill="#74c043" ${fe}/><path d="M56 144Q150 172 244 144Q242 196 150 214T56 144Z" fill="#d8232f" ${fe}/><path d="M90 186Q150 172 210 186Q190 206 150 208T90 186Z" fill="#ff8fa3"/><circle cx="108" cy="76" r="31" fill="#fff" ${fe}/><circle cx="192" cy="76" r="31" fill="#fff" ${fe}/><path d="M94 80h28M108 68v24M178 80h28M192 68v24" stroke="${ze}" stroke-width="8" stroke-linecap="round"/><path d="M24 40l5 12 12 5-12 5-5 12-5-12-12-5 12-5ZM270 44l5 12 12 5-12 5-5 12-5-12-12-5 12-5Z" fill="#ffc53d"/>`,medaille:`<path d="M80 20h50l34 92-38 22ZM220 20h-50l-34 92 38 22Z" fill="#2f7fe0" ${fe}/><path d="M96 20h16l38 100-10 8ZM204 20h-16l-38 100 10 8Z" fill="#fff"/><circle cx="150" cy="194" r="80" fill="#ffc53d" ${fe}/><circle cx="150" cy="194" r="60" fill="#ffd977" stroke="#b77a12" stroke-width="4"/><g stroke="#fff" stroke-width="9" stroke-linecap="round"><path d="M150 150v88M112 172l76 44M112 216l76-44"/></g><g stroke="#fff" stroke-width="6" stroke-linecap="round"><path d="M138 160l12 10 12-10M138 228l12-10 12 10M112 188l14-4-2-14M188 188l-14-4 2-14M112 200l14 4-2 14M188 200l-14 4 2 14"/></g>`,skiberg:`<path d="M0 300L120 60L176 158L206 110L300 300Z" fill="#7f90b5" ${fe}/><path d="M120 60L84 132l24-10 16 16 20-20 14 8ZM206 110l-20 32 18-4 12 12 12-6Z" fill="#fff" ${Ee}/><path d="M0 300L190 190L300 300Z" fill="#fff" ${fe}/><g ${fe}><path d="M96 262L226 186" stroke-width="10"/><path d="M150 214L136 168l28-22" stroke-width="16" fill="none"/><path d="M150 214l34-14-4-30" fill="none" stroke-width="14"/><path d="M128 158l16-40 34 4 8 42Z" fill="#ff7a1c"/><path d="M122 122l22-6 2 34-22 4Z" fill="#2f7fe0"/></g><circle cx="170" cy="100" r="19" fill="#ffd2b0" ${fe}/><path d="M150 98q0-24 22-22t18 20Z" fill="#d8232f" ${Ee}/><path d="M176 130l32 14 10 48" fill="none" stroke="${ze}" stroke-width="7" stroke-linecap="round"/><path d="M210 140l22 60" stroke="#ffc53d" stroke-width="5"/>`,pferd:`<path d="M20 262h260M44 262V150M256 262V150" stroke="${ze}" stroke-width="10" stroke-linecap="round"/><g ${Ee}><path d="M44 196h212v16H44Z" fill="#fff"/><path d="M44 226h212v16H44Z" fill="#fff"/></g><path d="M72 197h34v14H72ZM140 197h34v14h-34ZM208 197h34v14h-34ZM60 227h34v14H60ZM128 227h34v14h-34ZM196 227h34v14h-34Z" fill="#d8232f"/><path d="M40 120Q18 124 12 160Q34 158 54 132Z" fill="#4a2a12" ${fe}/><path d="M48 126Q60 92 106 98L158 96Q180 88 194 58L206 34L216 50Q244 60 258 88Q256 104 240 102L222 92Q216 122 200 136L228 146L248 176L236 184L212 162L176 154Q138 162 104 152L74 178L42 196L36 184L62 162Q44 148 48 126Z" fill="#a8622b" ${fe}/><path d="M206 40Q186 50 178 84Q172 96 158 96" fill="none" stroke="#4a2a12" stroke-width="12" stroke-linecap="round"/><circle cx="226" cy="70" r="5" fill="${ze}"/>`,uni:`<path d="M30 280V178H270V280Z" fill="#efe2c0" ${fe}/><path d="M18 182L62 142H238L282 182Z" fill="#c4553a" ${fe}/><path d="M120 280V96h60V280Z" fill="#f7eccf" ${fe}/><path d="M110 100L150 48L190 100Z" fill="#c4553a" ${fe}/><circle cx="150" cy="130" r="16" fill="#fff" ${Ee}/><path d="M150 120v10l7 5" stroke="${ze}" stroke-width="4" fill="none"/><path d="M136 280v-44q14-18 28 0v44Z" fill="#6b3e16" ${Ee}/><g fill="#6fa8ff" ${Ee}><path d="M48 204h22v30H48ZM84 204h22v30H84ZM194 204h22v30h-22ZM230 204h22v30h-22Z"/></g><g transform="translate(208 62) rotate(12)"><path d="M-64 0L0-26L64 0L0 26Z" fill="${ze}"/><path d="M-34 14V38Q0 56 34 38V14L0 28Z" fill="#27355f" ${Ee}/><path d="M48 6v36" stroke="#ffc53d" stroke-width="6"/><circle cx="48" cy="48" r="8" fill="#ffc53d"/></g>`,steine:["#d8232f|40|180","#ffc53d|150|180","#2f7fe0|95|116","#4cc36a|205|116","#ff7a1c|150|52"].map(i=>{let[e,t,n]=i.split("|").map((r,s)=>s?+r:r);return`<g transform="translate(${t-20} ${n})"><path d="M12-16h28V4H12ZM62-16h28V4H62Z" fill="${e}" ${fe}/><rect width="102" height="62" rx="5" fill="${e}" ${fe}/><path d="M8 10h84" stroke="#fff" stroke-width="7" opacity=".45" stroke-linecap="round"/></g>`}).join("")+`<path d="M0 252h300" stroke="${ze}" stroke-width="6"/>`,bratwurst:`<path d="M34 170Q30 120 92 118H208Q270 120 266 170Q264 226 206 230H94Q36 226 34 170Z" fill="#e0a052" ${fe}/><path d="M50 150Q60 130 96 130H204Q240 130 250 150Z" fill="#f6cd86"/><path d="M6 158Q0 130 30 130Q150 178 270 130Q300 130 294 158Q240 204 150 204T6 158Z" fill="#a8501f" ${fe}/><path d="M56 160l18 18M96 170l16 20M138 176l12 22M182 174l8 20M224 164l4 18" stroke="#5c2408" stroke-width="7" stroke-linecap="round"/><path d="M40 146q22 24 44 10t44 14 46 0 44-8 42-18" fill="none" stroke="#ffd21a" stroke-width="11" stroke-linecap="round"/><g fill="#d8232f" ${Ee}><path d="M70 62h18v14H70ZM100 50h18v26h-18Z"/><rect x="60" y="74" width="68" height="28" rx="4"/></g><g fill="#2f7fe0" ${Ee}><path d="M182 60h16v14h-16ZM208 60h16v14h-16Z"/><rect x="172" y="72" width="62" height="28" rx="4"/></g>`,krokodil:`<path d="M0 190q38-16 75 0t75 0 75 0 75 0V300H0Z" fill="#4aa3df"/><path d="M20 196Q36 150 96 156Q110 128 132 130T158 156L268 164Q292 168 286 186Q250 206 160 208H60Q30 212 20 196Z" fill="#4c9a3c" ${fe}/><path d="M50 160l10-18 12 16 12-18 12 16" fill="#3a7a2c" ${Ee}/><circle cx="136" cy="146" r="13" fill="#fff6a8" ${Ee}/><path d="M136 137v18" stroke="${ze}" stroke-width="6" stroke-linecap="round"/><path d="M170 180H284" stroke="${ze}" stroke-width="5"/><path d="M176 180l8 14 8-14 8 14 8-14 8 14 8-14 8 14 8-14 8 14 8-14" fill="#fff" ${Ee}/><circle cx="272" cy="168" r="4" fill="${ze}"/><path d="M0 212q38-16 75 0t75 0 75 0 75 0M0 250q38-16 75 0t75 0 75 0 75 0" fill="none" stroke="#fff" stroke-width="7" opacity=".7"/><path d="M40 190V96M54 190V70M262 150V88" stroke="#3a7a2c" stroke-width="7" stroke-linecap="round"/><path d="M54 70V44M40 96V74" stroke="#7a4a1c" stroke-width="14" stroke-linecap="round"/>`,zollstock:`<g ${fe}><path d="M30 214L96 60l22 9L52 224Z" fill="#ffd21a"/><path d="M96 60l22-2 58 152-22 9Z" fill="#ffc53d"/><path d="M154 218l-1-20L222 52l22 9L176 212Z" fill="#ffd21a"/></g><path d="M50 196l10 4M60 172l16 7M70 148l10 4M80 124l16 7M90 100l10 4M116 92l-10 4M126 118l-16 6M136 144l-10 4M146 170l-16 6M178 172l-10-4M188 148l-16-7M200 124l-10-4M210 100l-16-7M220 76l-10-4" stroke="${ze}" stroke-width="4"/><circle cx="107" cy="68" r="6" fill="${ze}"/><circle cx="165" cy="206" r="6" fill="${ze}"/><path d="M196 262q0-28 30-28h20q16-20 28 0 18 6 12 28Z" fill="#4c9a3c" ${fe}/><circle cx="248" cy="238" r="6" fill="#fff"/><path d="M212 252h60" stroke="${ze}" stroke-width="4"/>`,kuppel:`<path d="M0 0h300v300H0Z" fill="#0f1b45"/><g fill="#ffe9a8"><circle cx="50" cy="50" r="4"/><circle cx="110" cy="30" r="3"/><circle cx="200" cy="44" r="4"/><circle cx="260" cy="80" r="3"/><circle cx="24" cy="110" r="3"/></g><path d="M50 210A100 100 0 0 1 250 210Z" fill="#dfe6f2" ${fe}/><path d="M150 110V210M96 126Q82 166 82 210M204 126Q218 166 218 210M62 162H238" stroke="#8a97b5" stroke-width="4" fill="none"/><path d="M34 210H266V262H34Z" fill="#c4b48e" ${fe}/><path d="M56 224v38M82 224v38M108 224v38M192 224v38M218 224v38M244 224v38" stroke="#8a7a54" stroke-width="8"/><path d="M130 262v-34h40v34Z" fill="#ffcf6a" ${Ee}/><path d="M262 110q18 20 0 44M278 96q30 34 0 72M38 110q-18 20 0 44M22 96q-30 34 0 72" fill="none" stroke="#ff5fae" stroke-width="8" stroke-linecap="round"/><path d="M0 262h300v38H0Z" fill="#1f3a2c"/>`,butler:`<path d="M92 300V236Q92 206 150 206T208 236V300Z" fill="${ze}"/><path d="M126 208L150 262L174 208Z" fill="#fff" ${Ee}/><path d="M128 220l22 10 22-10v24l-22-8-22 8Z" fill="#111" stroke="#fff" stroke-width="2"/><path d="M102 116Q102 60 150 60T198 116Q198 194 150 198T102 116Z" fill="#ffd9bd" ${fe}/><path d="M100 112Q96 70 122 60Q112 84 114 112ZM200 112Q204 70 178 60Q188 84 186 112Z" fill="#b9bfcc" ${Ee}/><circle cx="132" cy="122" r="6" fill="${ze}"/><circle cx="168" cy="122" r="6" fill="${ze}"/><path d="M122 104l18 4M178 104l-18 4" stroke="${ze}" stroke-width="6" stroke-linecap="round"/><path d="M150 126q-10 22 2 24" fill="none" ${Ee}/><path d="M130 160q20 10 40 0l-6 10h-28Z" fill="#b9bfcc" ${Ee}/><path d="M206 250Q250 240 246 180" fill="none" stroke="${ze}" stroke-width="26" stroke-linecap="round"/><path d="M196 168h96" stroke="#aab5c8" stroke-width="12" stroke-linecap="round"/><path d="M206 160Q208 112 244 112T282 160Z" fill="#dfe6f2" ${fe}/><circle cx="244" cy="106" r="8" fill="#ffc53d" ${Ee}/>`,uhr:`<path d="M60 300V120L150 30L240 120V300Z" fill="#e9d9b0" ${fe}/><path d="M40 128L150 18L260 128" fill="none" stroke="#c4553a" stroke-width="18" stroke-linejoin="round" stroke-linecap="round"/><circle cx="150" cy="168" r="66" fill="#fff" ${fe}/><path d="M150 114v10M150 212v10M96 168h10M194 168h10M112 130l7 7M188 130l-7 7M112 206l7-7M188 206l-7-7" stroke="${ze}" stroke-width="7" stroke-linecap="round"/><path d="M146 168V136M154 168V122" stroke="#d3164f" stroke-width="8" stroke-linecap="round"/><circle cx="150" cy="168" r="9" fill="${ze}"/><path d="M118 300v-36q32-34 64 0v36Z" fill="#6b3e16" ${Ee}/><path d="M24 70l6 15 15 6-15 6-6 15-6-15-15-6 15-6ZM272 60l6 15 15 6-15 6-6 15-6-15-15-6 15-6Z" fill="#ffc53d"/>`,trauben:`<path d="M150 70Q146 40 168 22" fill="none" stroke="#7a4a1c" stroke-width="11" stroke-linecap="round"/><path d="M154 62Q196 22 244 52Q232 98 176 90Z" fill="#4cc36a" ${fe}/>${[[96,104],[138,98],[180,106],[216,118],[112,144],[154,142],[196,152],[130,184],[172,186],[148,224],[186,226],[164,262]].map(([i,e])=>`<circle cx="${i-8}" cy="${e}" r="25" fill="#7bc142" ${fe}/><circle cx="${i-16}" cy="${e-8}" r="6" fill="#fff" opacity=".8"/>`).join("")}`,torte:`<ellipse cx="150" cy="262" rx="126" ry="24" fill="#fff" ${fe}/><path d="M50 170H250V250Q150 276 50 250Z" fill="#ff9dc0" ${fe}/><path d="M50 170H250V196q-14 18-28 0-14 22-30 0-12 18-28 0-14 24-30 0-14 18-28 0-14 20-30 0-12 16-26 0Z" fill="#fff" ${Ee}/><path d="M84 112H216V170H84Z" fill="#ffc8dc" ${fe}/><path d="M84 112H216v18q-14 16-26 0-14 18-28 0-12 16-24 0-14 18-28 0-12 14-26 0Z" fill="#fff" ${Ee}/><text x="150" y="104" text-anchor="middle" font-family="Titel" font-weight="800" font-size="78" fill="#d3164f" stroke="${ze}" stroke-width="7" paint-order="stroke">??</text><path d="M116 26q-9 12 0 18t9-6-9-12ZM186 26q-9 12 0 18t9-6-9-12Z" fill="#ffc53d" ${Ee}/>`,kalender:`<rect x="44" y="56" width="212" height="216" rx="18" fill="#fff" ${fe}/><path d="M44 108V74q0-18 18-18H238q18 0 18 18v34Z" fill="#d3164f" ${fe}/><path d="M96 34v40M204 34v40" stroke="${ze}" stroke-width="13" stroke-linecap="round"/><text x="150" y="98" text-anchor="middle" font-family="Titel" font-weight="800" font-size="34" fill="#fff">DEZ</text><text x="146" y="232" text-anchor="middle" font-family="Titel" font-weight="800" font-size="128" fill="${ze}">31</text><path d="M214 272l42-42v24q0 18-18 18Z" fill="#c9d1de" ${Ee}/>`,papst:`<path d="M86 300Q92 232 150 230T214 300Z" fill="#fff" ${fe}/><path d="M102 150H198Q200 232 150 236T102 150Z" fill="#ffd9bd" ${fe}/><path d="M104 184Q110 246 150 250T196 184Q176 206 150 204T104 184Z" fill="#e6ebf4" ${Ee}/><circle cx="130" cy="170" r="6" fill="${ze}"/><circle cx="170" cy="170" r="6" fill="${ze}"/><path d="M92 152Q84 72 150 18Q216 72 208 152Q150 168 92 152Z" fill="#fff" ${fe}/><path d="M92 130Q150 146 208 130L208 152Q150 168 92 152ZM141 30h18V140h-18Z" fill="#ffc53d" ${Ee}/><path d="M126 76h48v14h-48Z" fill="#ffc53d" ${Ee}/><path d="M252 300V94" stroke="#b77a12" stroke-width="11"/><path d="M252 94q-34-10-20-44t44-10 0 48-24-18" fill="none" stroke="#ffc53d" stroke-width="12" stroke-linecap="round"/>`,herzmikro:`<path d="M150 270Q30 190 40 104Q48 48 100 52Q136 56 150 92Q164 56 200 52Q252 48 260 104Q270 190 150 270Z" fill="#ff3d74" ${fe}/><path d="M66 104q4-24 28-24" stroke="#fff" stroke-width="11" stroke-linecap="round" fill="none" opacity=".8"/><g transform="rotate(28 160 160)"><path d="M144 146h32l-7 92h-18Z" fill="#27355f" ${fe}/><circle cx="160" cy="118" r="36" fill="#dfe6f2" ${fe}/><path d="M130 106l60 24M130 130l60-24M160 82v72" stroke="#7b869c" stroke-width="4"/></g><path d="M24 24l5 13 13 5-13 5-5 13-5-13-13-5 13-5ZM272 214l5 13 13 5-13 5-5 13-5-13-13-5 13-5Z" fill="#ffc53d" ${Ee}/>`,schuh:`<path d="M20 214Q16 128 44 104Q66 126 92 110L116 86Q152 140 214 154Q276 164 278 208Z" fill="#ff7a1c" ${fe}/><path d="M14 208H282Q288 244 256 246H40Q10 244 14 208Z" fill="#fff" ${fe}/><path d="M118 92l-26 24M136 116l-26 22M156 134l-24 20" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M52 180Q110 200 150 164Q172 176 200 178" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/><path d="M12 70h70M2 42h50M26 270h100M160 270h60" stroke="#5f77ad" stroke-width="8" stroke-linecap="round"/><g transform="translate(232 72)"><circle r="42" fill="#fff" ${fe}/><path d="M-9-56h18v14H-9Z" fill="${ze}"/><path d="M0 0V-26M0 0l16 10" stroke="#d3164f" stroke-width="7" stroke-linecap="round"/></g>`,boxer:`<path d="M84 214Q34 168 52 104Q70 44 146 40Q232 40 246 108Q254 164 214 196L210 226H92Z" fill="#d8232f" ${fe}/><path d="M78 62Q62 32 34 50Q8 84 44 132Q70 142 82 116" fill="#d8232f" ${fe}/><path d="M100 76q22-18 56-16" stroke="#fff" stroke-width="13" stroke-linecap="round" fill="none" opacity=".7"/><path d="M84 224H216V276H84Z" fill="#fff" ${fe}/><path d="M84 242H216" stroke="#d8232f" stroke-width="12"/><path d="M262 40l10 20M284 74l-18 6M242 18l0 18" stroke="#ffc53d" stroke-width="9" stroke-linecap="round"/>`,gamepad:`<path d="M84 96H216Q262 96 276 178Q286 246 250 250Q226 250 200 206H100Q74 250 50 250Q14 246 24 178Q38 96 84 96Z" fill="#27355f" ${fe}/><path d="M150 96Q146 56 190 50" fill="none" stroke="${ze}" stroke-width="8"/><path d="M78 126h20v18h18v20H98v18H78v-18H60v-20h18Z" fill="#dfe6f2" ${Ee}/><circle cx="212" cy="128" r="12" fill="#ffc53d" ${Ee}/><circle cx="212" cy="176" r="12" fill="#4cc36a" ${Ee}/><circle cx="188" cy="152" r="12" fill="#ff5fae" ${Ee}/><circle cx="236" cy="152" r="12" fill="#6fa8ff" ${Ee}/><circle cx="122" cy="194" r="17" fill="#53659a" ${Ee}/><circle cx="178" cy="194" r="17" fill="#53659a" ${Ee}/><path d="M138 128h24" stroke="#dfe6f2" stroke-width="8" stroke-linecap="round"/>`,burger:`<path d="M30 138Q34 48 150 46T270 138Z" fill="#e0a052" ${fe}/><path d="M92 82l12-6M136 68l14 0M184 76l12 6M116 106l12-4M170 104l14 2M220 110l8 6" stroke="#fff2cf" stroke-width="8" stroke-linecap="round"/><path d="M22 148q16 20 32 0t32 0 32 0 32 0 32 0 32 0 32 0 32 0v14H22Z" fill="#4cc36a" ${Ee}/><path d="M26 160H274Q280 200 262 204H38Q20 200 26 160Z" fill="#7a3a16" ${fe}/><path d="M60 162q4 34 12 0M120 162q6 44 16 0M196 162q6 38 14 0" fill="#c22a12" stroke="#c22a12" stroke-width="8"/><path d="M96 158h40v-14H96ZM170 158h34v-14h-34Z" fill="#fff" ${Ee}/><path d="M32 208H268Q266 252 222 252H78Q34 252 32 208Z" fill="#e0a052" ${fe}/>`,bueffel:`<path d="M52 300Q60 220 150 218T250 300Z" fill="#4a4452" ${fe}/><path d="M96 128Q30 130 22 58Q58 92 112 90ZM204 128Q270 130 278 58Q242 92 188 90Z" fill="#cfc4a8" ${fe}/><path d="M90 116Q90 78 150 78T210 116Q216 170 196 226Q180 256 150 256T104 226Q84 170 90 116Z" fill="#6a6274" ${fe}/><path d="M108 212Q112 190 150 190T192 212Q192 250 150 250T108 212Z" fill="#8f8799" ${Ee}/><circle cx="134" cy="216" r="6" fill="${ze}"/><circle cx="166" cy="216" r="6" fill="${ze}"/><circle cx="122" cy="146" r="9" fill="#fff" ${Ee}/><circle cx="178" cy="146" r="9" fill="#fff" ${Ee}/><circle cx="123" cy="147" r="4" fill="${ze}"/><circle cx="177" cy="147" r="4" fill="${ze}"/><path d="M86 106Q80 52 140 46Q214 34 226 74Q236 88 216 112Q200 92 156 98Q116 100 86 106Z" fill="#ffd35c" ${fe}/><path d="M100 92Q130 58 204 68M108 78Q140 54 190 56" fill="none" stroke="#c98f14" stroke-width="5" stroke-linecap="round"/>`,telefon:`<path d="M56 250Q50 162 104 146H196Q250 162 244 250Z" fill="#d3164f" ${fe}/><circle cx="150" cy="202" r="38" fill="#fff" ${fe}/><g fill="${ze}"><circle cx="150" cy="178" r="6"/><circle cx="171" cy="190" r="6"/><circle cx="171" cy="214" r="6"/><circle cx="150" cy="226" r="6"/><circle cx="129" cy="214" r="6"/><circle cx="129" cy="190" r="6"/></g><path d="M34 132Q30 88 150 86T266 132Q266 152 240 152T212 126Q150 114 88 126Q86 152 60 152T34 132Z" fill="#ff3d74" ${fe}/><path d="M112 20h132q16 0 16 14v26q0 14-16 14h-86l-22 18 4-18h-28q-16 0-16-14V34q0-14 16-14Z" fill="#fff" ${Ee}/><text x="180" y="60" text-anchor="middle" font-family="Titel" font-weight="800" font-size="36" fill="${ze}">\xBFHello?</text>`,bonbon:`<path d="M92 120L30 74Q18 110 34 126Q12 138 20 176L92 176ZM208 176L270 222Q282 186 266 170Q288 158 280 120L208 120Z" fill="#ff9dc0" ${fe}/><circle cx="150" cy="148" r="70" fill="#ff3d74" ${fe}/><path d="M150 78Q196 112 166 148T190 206M104 96Q142 128 116 160T144 218" fill="none" stroke="#fff" stroke-width="17" stroke-linecap="round"/><path d="M104 126q8-20 26-28" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none" opacity=".7"/><circle cx="72" cy="258" r="18" fill="#ffc53d" ${Ee}/><circle cx="228" cy="50" r="18" fill="#6fa8ff" ${Ee}/><circle cx="232" cy="262" r="13" fill="#4cc36a" ${Ee}/>`,fragezeichen:`<path d="M44 92L150 40L256 92V214L150 270L44 214Z" fill="#8b3fd6" ${fe}/><path d="M44 92L150 146L256 92M150 146V270" fill="none" ${fe}/><path d="M44 92L150 146V270L44 214Z" fill="#000" opacity=".16"/><text x="98" y="216" text-anchor="middle" font-family="Titel" font-weight="800" font-size="92" fill="#ffc53d" transform="skewY(26) translate(0 -48)">?</text><text x="204" y="216" text-anchor="middle" font-family="Titel" font-weight="800" font-size="92" fill="#ffc53d" transform="skewY(-26) translate(0 98)">?</text><path d="M34 30l5 13 13 5-13 5-5 13-5-13-13-5 13-5ZM268 24l5 13 13 5-13 5-5 13-5-13-13-5 13-5Z" fill="#ffc53d"/>`,strand:`<defs><linearGradient id="ab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a2fb8"/><stop offset=".55" stop-color="#ff5f8f"/><stop offset="1" stop-color="#ffc36a"/></linearGradient></defs><path d="M0 0h300v220H0Z" fill="url(#ab)"/><circle cx="170" cy="150" r="58" fill="#ffe28a"/><path d="M0 196h300v104H0Z" fill="#2a1650"/><path d="M0 214h300M0 240h300" stroke="#ff5f8f" stroke-width="3" opacity=".6"/><g fill="${ze}"><path d="M60 300Q70 180 52 84l14-2Q90 180 82 300Z"/><path d="M58 88Q20 60-6 96Q30 84 58 92Q22 100 14 136Q40 108 60 94Q62 124 88 138Q82 104 64 90Q96 90 118 116Q112 76 64 84Q84 50 112 56Q82 32 58 80Q46 44 14 46Q48 58 58 88Z"/></g><path d="M118 268Q120 246 146 244L168 220H224L248 244Q284 246 286 268V278H118Z" fill="#ff5fae" ${fe}/><path d="M160 244l14-16h18v16ZM200 244v-16h20l14 16Z" fill="#bfe6ff" ${Ee}/><circle cx="156" cy="278" r="16" fill="${ze}"/><circle cx="250" cy="278" r="16" fill="${ze}"/><circle cx="156" cy="278" r="7" fill="#fff"/><circle cx="250" cy="278" r="7" fill="#fff"/>`,bulgarien:Oh(["#fff","#2f9e52","#d8232f"]),koeder:`<path d="M150 0V96" stroke="${ze}" stroke-width="6"/><circle cx="150" cy="104" r="12" fill="none" ${fe}/><path d="M150 116V214Q150 262 192 262T232 214" fill="none" stroke="#7b869c" stroke-width="17" stroke-linecap="round"/><path d="M232 200l-24 24 34 8Z" fill="#7b869c" ${Ee}/><circle cx="118" cy="176" r="74" fill="#ff5a3c" ${fe}/><path d="M72 142l36 18M164 142l-36 18" stroke="${ze}" stroke-width="12" stroke-linecap="round"/><circle cx="96" cy="172" r="9" fill="${ze}"/><circle cx="140" cy="172" r="9" fill="${ze}"/><path d="M84 216Q118 188 152 216Z" fill="#fff" ${fe}/><path d="M34 84q-14-12 0-24t0-24M66 66q-14-12 0-24t0-24" fill="none" stroke="#9aa4b8" stroke-width="9" stroke-linecap="round"/>`,zelle:`<path d="M36 156Q26 60 124 44Q220 26 258 104Q286 186 226 242Q150 290 80 246Q42 220 36 156Z" fill="#7fe0c4" ${fe}/><path d="M60 156Q54 78 130 66Q212 52 238 112Q256 178 210 222Q150 258 94 226Q64 206 60 156Z" fill="#c9fff0" opacity=".75"/><circle cx="156" cy="146" r="46" fill="#8b3fd6" ${fe}/><path d="M138 124q36 10 0 24t36 20M174 124q-36 10 0 24t-36 20" fill="none" stroke="#ffc53d" stroke-width="6" stroke-linecap="round"/><path d="M82 176q14-20 34-8t-4 24-30-16ZM196 206q8-20 26-10t-8 24-18-14ZM98 104q12-14 24-4t-6 16-18-12Z" fill="#ff7a1c" ${Ee}/><circle cx="214" cy="112" r="9" fill="#2f7fe0"/><circle cx="110" cy="220" r="8" fill="#2f7fe0"/><circle cx="72" cy="142" r="7" fill="#2f7fe0"/>`,schlittschuh:`<path d="M84 30H164L176 124Q182 150 226 156Q262 164 260 208H80Z" fill="#fff" ${fe}/><path d="M84 30H164l3 22H84Z" fill="#c9d1de" ${Ee}/><path d="M168 74l-26 6M172 98l-26 8M178 122l-26 14M196 140l-18 20" stroke="#2f7fe0" stroke-width="8" stroke-linecap="round"/><path d="M80 208H262v14H80Z" fill="#7a4a1c" ${Ee}/><path d="M106 222v22M230 222v22" stroke="#7b869c" stroke-width="14"/><path d="M60 248H258Q282 248 284 226" fill="none" stroke="#aab5c8" stroke-width="13" stroke-linecap="round"/><path d="M0 268h300v32H0Z" fill="#d9f1ff"/><path d="M24 286q80-22 150 0" fill="none" stroke="#7fb4e0" stroke-width="5" stroke-linecap="round"/><path d="M36 60l6 14 14 6-14 6-6 14-6-14-14-6 14-6ZM248 64l6 14 14 6-14 6-6 14-6-14-14-6 14-6Z" fill="#6fc0ff"/>`,handy:`<g transform="rotate(-10 150 150)"><rect x="92" y="28" width="116" height="236" rx="22" fill="${ze}"/><rect x="102" y="46" width="96" height="198" rx="10" fill="#1f55b8"/><circle cx="150" cy="96" r="26" fill="#ffd9bd" ${Ee}/><path d="M118 158Q120 126 150 126T182 158Z" fill="#53659a" ${Ee}/><text x="150" y="184" text-anchor="middle" font-family="Titel" font-weight="800" font-size="22" fill="#fff">KANZLER</text><circle cx="124" cy="216" r="17" fill="#ff4d5e"/><circle cx="178" cy="216" r="17" fill="#35d07f"/><path d="M116 219q8-8 16 0M170 219q8-8 16 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g><path d="M52 90q-20 40 0 84M30 74q-28 58 0 116M250 90q20 40 0 84M272 74q28 58 0 116" fill="none" stroke="#ffc53d" stroke-width="10" stroke-linecap="round"/>`,pinguinfrage:`<path d="M0 0h300v300H0Z" fill="#bfe0f5"/><path d="M0 192Q150 172 300 192V300H0Z" fill="#fff" ${Ee}/><path d="M36 268l12-6M62 252l12-6M44 246l12-5M88 238l10-5" stroke="#9db4dc" stroke-width="7" stroke-linecap="round"/><path d="M120 236Q104 172 126 142Q132 108 158 110T186 146Q202 184 184 236Q152 254 120 236Z" fill="${ze}"/><path d="M168 236Q150 180 168 146Q176 150 180 160Q190 200 178 234Z" fill="#fff"/><path d="M180 130l22 5-20 9Z" fill="#ff7a1c" ${Ee}/><circle cx="168" cy="130" r="8" fill="#fff"/><circle cx="170" cy="130" r="4" fill="${ze}"/><path d="M130 166Q104 190 110 218" fill="none" stroke="${ze}" stroke-width="14" stroke-linecap="round"/><path d="M130 244h20M160 244h22" stroke="#ff7a1c" stroke-width="10" stroke-linecap="round"/><text x="232" y="92" text-anchor="middle" font-family="Titel" font-weight="800" font-size="84" fill="#d3164f">?</text><text x="66" y="112" text-anchor="middle" font-family="Titel" font-weight="800" font-size="60" fill="#5f77ad">?</text>`,zahlen:`<g transform="translate(82 86)"><circle r="52" fill="#d3164f" ${fe}/><text y="24" text-anchor="middle" font-family="Titel" font-weight="800" font-size="70" fill="#fff" stroke="${ze}" stroke-width="8" paint-order="stroke">1</text></g><g transform="translate(214 132)"><circle r="52" fill="#ff7a1c" ${fe}/><text y="24" text-anchor="middle" font-family="Titel" font-weight="800" font-size="70" fill="#fff" stroke="${ze}" stroke-width="8" paint-order="stroke">2</text></g><g transform="translate(104 220)"><circle r="52" fill="#2f7fe0" ${fe}/><text y="24" text-anchor="middle" font-family="Titel" font-weight="800" font-size="70" fill="#fff" stroke="${ze}" stroke-width="8" paint-order="stroke">3</text></g>`,pinguin:`<path d="M0 0h300v300H0Z" fill="#bfe0f5"/><path d="M96 190L190 74L240 134L268 104L330 200Z" fill="#8fa9cc" ${Ee}/><path d="M190 74l-26 34 18-4 12 14 14-14ZM268 104l-14 18 12 2 10 8Z" fill="#fff"/><path d="M0 192Q150 172 300 192V300H0Z" fill="#fff" ${Ee}/><path d="M36 268l12-6M62 252l12-6M44 246l12-5M88 238l10-5" stroke="#9db4dc" stroke-width="7" stroke-linecap="round"/><path d="M120 236Q104 172 126 142Q132 108 158 110T186 146Q202 184 184 236Q152 254 120 236Z" fill="${ze}"/><path d="M168 236Q150 180 168 146Q176 150 180 160Q190 200 178 234Z" fill="#fff"/><path d="M180 130l22 5-20 9Z" fill="#ff7a1c" ${Ee}/><circle cx="168" cy="130" r="8" fill="#fff"/><circle cx="170" cy="130" r="4" fill="${ze}"/><path d="M130 166Q104 190 110 218" fill="none" stroke="${ze}" stroke-width="14" stroke-linecap="round"/><path d="M130 244h20M160 244h22" stroke="#ff7a1c" stroke-width="10" stroke-linecap="round"/>`,kolben:`<path d="M122 30H178M130 32V116L56 238Q44 268 78 270H222Q256 268 244 238L170 116V32" fill="#eef5ff" ${fe}/><path d="M98 172H202L240 238Q248 264 222 266H78Q52 264 60 238Z" fill="#8b3fd6"/><circle cx="118" cy="224" r="13" fill="#c99bff"/><circle cx="168" cy="204" r="9" fill="#c99bff"/><circle cx="190" cy="240" r="11" fill="#c99bff"/><circle cx="150" cy="142" r="8" fill="#c99bff"/><path d="M130 32V116L56 238Q44 268 78 270H222Q256 268 244 238L170 116V32" fill="none" ${fe}/><path d="M226 40l7 18 18 7-18 7-7 18-7-18-18-7 18-7ZM64 70l6 15 15 6-15 6-6 15-6-15-15-6 15-6Z" fill="#ffc53d" ${Ee}/>`,palette:`<path d="M150 40Q272 40 274 142Q272 194 212 186Q176 182 182 216Q190 262 138 260Q28 250 28 148Q32 42 150 40Z" fill="#e8cfa0" ${fe}/><circle cx="92" cy="112" r="22" fill="#d8232f" ${Ee}/><circle cx="150" cy="84" r="22" fill="#ffc53d" ${Ee}/><circle cx="212" cy="112" r="22" fill="#4cc36a" ${Ee}/><circle cx="76" cy="172" r="22" fill="#2f7fe0" ${Ee}/><circle cx="118" cy="216" r="20" fill="#8b3fd6" ${Ee}/>`,daumen:`<path d="M116 132L142 38Q176 34 174 76L166 118H238Q264 122 256 148Q262 170 246 178Q250 202 232 208Q232 238 204 238H124Z" fill="#ffd9bd" ${fe}/><path d="M40 126H116V244H40Z" fill="#2f7fe0" ${fe}/><path d="M246 178h-36M232 208h-26" ${Ee}/>`,lupe:`<path d="M186 186L266 266" stroke="${ze}" stroke-width="40" stroke-linecap="round"/><path d="M190 190L264 264" stroke="#ff7a1c" stroke-width="26" stroke-linecap="round"/><circle cx="126" cy="126" r="88" fill="#dff3ff" ${fe} stroke-width="14"/><text x="124" y="172" text-anchor="middle" font-family="Titel" font-weight="800" font-size="136" fill="#d3164f">?</text>`},Sl={bobbycar:"#d8121f",einkauf:"#cd1719",eule:"#58cc02",briefkasten:"#ffcc00"},S2=[...Object.keys(wl),...Object.keys(Sl)],Tl=i=>wl[i]?`<svg class="bild" viewBox="0 0 300 300" aria-hidden="true">${wl[i]}</svg>`:Sl[i]?Ni(i,Sl[i]):"";var ei={offen:30,wahr:25,wahl:25,schaetz:40,farbe:45,sort:45,hinweise:60,buzz:12,einsatz:40},ti=["wahr","wahl","schaetz","farbe","sort"],Hh=i=>Math.round(i/10)*10,sr=i=>Math.round(i/2),Vh=i=>{if(i==="finale")return kh;if(i==="probe")return{...Dh,punkte:0};let[e,t,n]=i.split(".").map(Number);return Di[e].kategorien[t].fragen[n]},El=i=>i==="finale"?"Finale":i==="probe"?"Probelauf":Di[i.split(".")[0]].kategorien[i.split(".")[1]].name;function Al(i,e,t,n){let r={},s=Object.fromEntries(t.map(c=>[c.id,0])),o=c=>c.leute.filter(h=>e[h]!==void 0),a=c=>c.reduce((h,u)=>h+u,0)/c.length;for(let[c,h]of Object.entries(e)){if((i.typ==="wahr"||i.typ==="wahl")&&(r[c]={zeige:i.opt[h],gut:h===i.ok,q:h===i.ok?1:0}),i.typ==="farbe"){let u=Fh(h,i.wert);r[c]={zeige:`${String(u).replace(".",",")} %`,farbe:h,q:u,gut:u>=80}}if(i.typ==="schaetz"&&(r[c]={zeige:Number(h).toLocaleString("de-DE",{maximumFractionDigits:3}),q:Math.abs(h-i.ziel)}),i.typ==="sort"){let u=i.items.map((f,g)=>[f.d,g]).sort((f,g)=>f[0]<g[0]?-1:1).map(f=>f[1]),d=h.filter((f,g)=>f===u[g]).length;r[c]={zeige:`${d} von ${u.length} richtig`,q:d===u.length?1:d*2>=u.length?.5:0,gut:d===u.length}}}if(i.typ==="wahr"||i.typ==="wahl"||i.typ==="sort")for(let c of t){let h=o(c);h.length&&(s[c.id]=Hh(n*a(h.map(u=>r[u].q))))}if(i.typ==="farbe"||i.typ==="schaetz"){let c=i.typ==="schaetz"?1:-1,h=t.filter(f=>o(f).length).map(f=>({id:f.id,q:a(o(f).map(g=>r[g].q))})).sort((f,g)=>c*(f.q-g.q)),u=(f,g)=>Math.abs(f-g)<1e-9,d=0;h.forEach((f,g)=>{g&&!u(f.q,h[g-1].q)&&(d=g),f.platz=d}),h.forEach(f=>{s[f.id]=f.platz===0?n:f.platz===1&&h.length>=3?sr(n):0}),i.typ==="farbe"&&h.length>=3&&h.forEach(f=>{u(f.q,h[h.length-1].q)&&f.platz>=2&&(s[f.id]=-sr(n))}),i.typ==="schaetz"&&t.forEach(f=>f.leute.forEach(g=>{r[g]&&(r[g].gut=s[f.id]===n&&n>0)})),s.schnitt=Object.fromEntries(h.map(f=>[f.id,f.q]))}let l=s.schnitt||{};return delete s.schnitt,{plus:s,spieler:r,schnitt:l}}var Gh=(i,e)=>Hh(i*[1,.6,.3][Math.min(e,2)]);var Ut=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Wh=[["Team Rot","#ff3d55"],["Team Blau","#2f8bff"],["Team Gr\xFCn","#2fd06c"]],Bf=["Januar","Februar","M\xE4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],$h=i=>`${Number(i.slice(8))}. ${Bf[Number(i.slice(5,7))-1]}`,Hf=i=>(i>0?"+":i<0?"\u2212":"")+Math.abs(i);function Vf(i){let e=i.root;e.className="quiz",e.innerHTML='<div class="buehne"><div class="grund"></div><div class="oben"></div><div class="mitte"></div><div class="karte"></div><div class="unten"></div><div class="konfetti"></div></div>';let t=I=>e.querySelector(I),n=t(".buehne"),r=()=>{let I=Math.min(e.clientWidth/1920,e.clientHeight/1080);n.style.transform=`translate(-50%,-50%) scale(${I})`};addEventListener("resize",r),r();let s=()=>i.spieler().filter(I=>!I.host),o={phase:"wahl",modus:"einzeln",teams:[],brett:0,weg:[],dran:0,frage:null,antworten:{},bis:0,tipp:!1,hinweis:0,buzz:null,gesperrt:[],ergebnis:null,einsatz:{},zurueck:null},a={...o,...i.gemerkt()||{}};a.rest&&(a.bis=Date.now()+a.rest);let l=0,c=0,h={},u={},d=0,f=I=>a.teams.find(O=>O.id===I),g=I=>a.teams.find(O=>O.leute.includes(I)),b=()=>a.frage?Vh(a.frage):null,m=()=>{let I=b();return I?I.typ==="hinweise"?Gh(I.punkte,a.hinweis):a.tipp?sr(I.punkte):I.punkte:0},x=()=>a.bis?Math.max(0,a.bis-Date.now()):0,_=I=>{a.bis=I?Date.now()+I*1e3:0},A=()=>{a.zurueck=JSON.stringify({...a,zurueck:null})},w=(I,O)=>{let V=f(I);V&&O&&(V.punkte+=O)},R=()=>{i.merk({...a,zurueck:null,rest:x()}),xe(),i.neu()};function T(){let I=s(),O=new Map(a.teams.flatMap(V=>V.leute.map(ne=>[ne,V.punkte])));if(a.modus==="einzeln")a.teams=I.map(V=>({id:"t"+V.id,name:V.name,farbe:Kn(V.obst),leute:[V.id],punkte:a.phase==="wahl"?0:O.get(V.id)||0}));else{let V=Number(a.modus),ne=I.map(ue=>ue.id).sort(()=>Math.random()-.5);a.teams=Array.from({length:V},(ue,Ue)=>({id:"g"+Ue,name:Wh[Ue][0],farbe:Wh[Ue][1],leute:ne.filter((be,Ce)=>Ce%V===Ue),punkte:0}))}}function p(){let I=s();if(a.phase==="wahl"&&a.modus==="einzeln")T();else{for(let V of I)g(V.id)||(a.modus==="einzeln"?a.teams.push({id:"t"+V.id,name:V.name,farbe:Kn(V.obst),leute:[V.id],punkte:0}):a.teams.slice().sort((ne,ue)=>ne.leute.length-ue.leute.length)[0].leute.push(V.id));let O=new Set(I.map(V=>V.id));if(a.teams.forEach(V=>{V.leute=V.leute.filter(ne=>O.has(ne))}),a.modus==="einzeln"){let V=a.teams[a.dran]?.id;a.teams=a.teams.filter(ne=>ne.leute.length),a.dran=Math.max(0,a.teams.findIndex(ne=>ne.id===V))}}for(let O of a.teams)if(a.modus==="einzeln"){let V=I.find(ne=>ne.id===O.leute[0]);V&&(O.name=V.name,O.farbe=Kn(V.obst))}xe(),i.neu(),L()}function v(I){A(),Object.assign(a,{frage:I,antworten:{},tipp:!1,hinweis:0,buzz:null,gesperrt:[],ergebnis:null});let O=b();a.phase=O.typ==="hinweise"?"buzzer":"frage",_(ei[O.typ]),i.ton.wusch(),i.ton.dazu(),R()}let E=()=>{a.teams.length&&(a.dran=(a.dran+1)%a.teams.length)};function S(){let I=b();if(!(!I||a.ergebnis)){if(clearTimeout(d),d=0,a.bis=0,a.frage==="finale"){let O=Al(I,a.antworten,a.teams,0);O.plus={};for(let V of a.teams){let ne=V.leute.filter(Ue=>a.antworten[Ue]!==void 0),ue=ne.length?ne.filter(Ue=>O.spieler[Ue].gut).length/ne.length:0;O.plus[V.id]=Math.round(C(V)*(2*ue-1)/10)*10}a.ergebnis=O}else a.ergebnis=Al(I,a.antworten,a.teams,I.punkte);for(let[O,V]of Object.entries(a.ergebnis.plus))w(O,V);a.phase="loesung",I.typ==="farbe"?(i.ton.trommel(1.1),setTimeout(()=>i.ton.gut(),1150)):i.ton.gut(),R()}}let C=I=>{let O=I.leute.map(V=>a.einsatz[V]).filter(V=>V!==void 0);return O.length?Math.round(O.reduce((V,ne)=>V+ne,0)/O.length/10)*10:0},k=I=>Math.max(500,I?.punkte||0);function L(){let I=s().filter(O=>O.online);!I.length||d||(a.phase==="frage"&&ti.includes(b()?.typ)&&I.every(O=>a.antworten[O.id]!==void 0)&&(d=setTimeout(()=>{d=0,a.phase==="frage"&&!a.ergebnis&&S()},900)),a.phase==="einsatz"&&I.every(O=>a.einsatz[O.id]!==void 0)&&(d=setTimeout(()=>{d=0,a.phase==="einsatz"&&F()},900)))}function F(){clearTimeout(d),d=0,Object.assign(a,{frage:"finale",antworten:{},ergebnis:null,phase:"frage"}),_(30),i.ton.wusch(),R()}function H(I,O){A();let V=m(),ne=b(),ue=a.phase==="frage";if(O){let Ue=ue||ne.typ==="hinweise"?V:sr(V);w(I,Ue),a.ergebnis={plus:{...a.ergebnis?.plus||{},[I]:(a.ergebnis?.plus?.[I]||0)+Ue},spieler:{},wer:I},a.phase="loesung",a.bis=0,i.ton.gut()}else{let Ue=-sr(V);w(I,Ue),a.ergebnis={plus:{...a.ergebnis?.plus||{},[I]:(a.ergebnis?.plus?.[I]||0)+Ue},spieler:{}},a.gesperrt.push(I),a.buzz=null,i.ton.falsch(),a.teams.filter(be=>be.leute.length).every(be=>a.gesperrt.includes(be.id))?(a.phase="loesung",a.bis=0):(a.phase="buzzer",_(ne.typ==="hinweise"?40:ei.buzz))}R()}function X(){let I=a.phase,O=b();if(I==="wahl"){a.teams.length&&(a.phase="brett",a.dran=Math.floor(Math.random()*a.teams.length),i.ton.sieg(),R());return}if(I==="frage"){ti.includes(O.typ)&&S();return}if(I==="buzzer"){O.typ==="hinweise"&&a.hinweis<2?(a.hinweis++,_(ei.hinweise),i.ton.wusch()):(a.phase="loesung",a.bis=0,a.ergebnis=a.ergebnis||{plus:{},spieler:{}}),R();return}if(I==="loesung"){if(a.frage==="finale"){a.phase="ende",a.frage=null,i.ton.trommel(1.6),setTimeout(()=>{i.ton.sieg(),ae()},1700),R();return}a.frage!=="probe"&&(a.weg.push(a.frage),E()),a.frage=null,a.ergebnis=null,a.phase="brett",a.phase==="brett"&&a.weg.filter(V=>V.startsWith(a.brett+".")).length>=24&&(a.phase="pause"),R();return}if(I==="pause"){a.brett===0?(a.brett=1,a.phase="brett",i.ton.sieg()):z(),R();return}I==="einsatz"&&F()}function z(){A(),a.einsatz={},a.phase="einsatz",a.frage=null,a.ergebnis=null,_(ei.einsatz),i.ton.trommel(1)}function Y(I){switch(I.a){case"modus":a.phase==="wahl"&&(a.modus=I.v,T(),R());break;case"feld":a.phase==="brett"&&!a.weg.includes(I.id)&&v(I.id);break;case"probe":(a.phase==="wahl"||a.phase==="brett")&&(a.phase==="wahl"&&(a.teams.length||T(),a.phase="brett"),v("probe"));break;case"weiter":X();break;case"aufloesen":a.phase==="frage"&&ti.includes(b().typ)?S():["frage","buzzer","gebuzzt"].includes(a.phase)&&(A(),a.phase="loesung",a.bis=0,a.buzz=null,a.ergebnis=a.ergebnis||{plus:{},spieler:{}},R());break;case"richtig":case"falsch":{let O=I.a==="richtig";a.phase==="frage"&&b().typ==="offen"?H(a.teams[a.dran].id,O):a.phase==="gebuzzt"&&H(g(a.buzz)?.id,O);break}case"tipp":b()?.typ==="offen"&&!a.tipp&&a.phase!=="loesung"&&(a.tipp=!0,a.bis&&_(20),i.ton.wusch(),R());break;case"punkte":A(),w(I.team,I.d),R();break;case"dran":a.dran=Math.max(0,a.teams.findIndex(O=>O.id===I.team)),R();break;case"brett":(a.phase==="brett"||a.phase==="pause")&&(A(),a.brett=I.v,a.phase="brett",R());break;case"finale":(a.phase==="brett"||a.phase==="pause")&&(z(),R());break;case"zeit":a.bis&&(a.bis+=15e3,R());break;case"undo":a.zurueck&&(clearTimeout(d),d=0,a={...JSON.parse(a.zurueck),zurueck:null},a.bis=0,R());break;case"neu":a={...o,weg:[],antworten:{},gesperrt:[],einsatz:{}},T(),R();break;case"ende":i.zurueck();break;default:}}let Z=(I,O)=>I.typ==="farbe"?/^#[0-9a-f]{6}$/i.test(O):I.typ==="schaetz"?Number.isFinite(O):I.typ==="sort"?Array.isArray(O)&&O.length===I.items.length:Number.isInteger(O)&&O>=0&&O<I.opt.length;function se(I,O){let V=i.spieler().find(ue=>ue.id===I);if(!V||!O)return;if(V.host){Y(O);return}let ne=g(I);if(ne){if(O.a==="feld"&&a.phase==="brett"&&a.teams[a.dran]===ne&&!a.weg.includes(O.id)&&/^\d\.\d\.\d$/.test(O.id)&&O.id.startsWith(a.brett+".")&&v(O.id),O.a==="buzz"&&a.phase==="buzzer"&&!a.gesperrt.includes(ne.id)&&(a.buzz=I,a.phase="gebuzzt",_(ei.buzz),i.ton.buzz(),R()),O.a==="antwort"&&a.phase==="frage"&&O.id===a.frage&&ti.includes(b().typ)&&Z(b(),O.v)){let ue=a.antworten[I]===void 0;a.antworten[I]=O.v,ue&&i.ton.tick(!0),R(),L()}O.a==="einsatz"&&a.phase==="einsatz"&&Number.isFinite(O.v)&&(a.einsatz[I]=Math.max(0,Math.min(k(ne),Math.round(O.v/10)*10)),i.ton.tick(!0),R(),L())}}function me(I){let O=i.spieler().find(Ce=>Ce.id===I),V=g(I),ne=b(),ue=!!O?.host,Ue=a.phase==="loesung",be={phase:a.phase,host:ue,rest:x(),dran:a.teams[a.dran]?{id:a.teams[a.dran].id,name:a.teams[a.dran].name}:null,modus:a.modus,brett:a.brett,runde:Di[a.brett].name,teams:a.teams.map(Ce=>({id:Ce.id,name:Ce.name,farbe:Ce.farbe,punkte:Ce.punkte})),ich:V?{team:V.id,name:V.name,farbe:V.farbe,punkte:V.punkte,dran:a.teams[a.dran]===V,gesperrt:a.gesperrt.includes(V.id),plus:a.ergebnis?.plus?.[V.id]||0,grenze:k(V)}:null};if(a.phase==="brett"&&(ue||be.ich?.dran)&&(be.tafel=Di[a.brett].kategorien.map((Ce,N)=>({name:Ce.name,felder:Ce.fragen.map((gt,We)=>({id:`${a.brett}.${N}.${We}`,p:gt.punkte,weg:a.weg.includes(`${a.brett}.${N}.${We}`)}))}))),ne&&(be.frage={id:a.frage,typ:ne.typ,kat:El(a.frage),wert:a.frage==="finale"?0:m(),text:ne.frage,motiv:ne.motiv,bild:a.phase==="loesung"&&ne.bildAuf||ne.bild,einheit:ne.einheit,opt:ne.typ==="offen"&&!a.tipp&&!ue?null:ne.opt,items:ne.items?.map(Ce=>Ce.t),tipp:a.tipp,hinweise:ne.hinweise?.slice(0,ue?3:a.hinweis+1),hinweis:a.hinweis},be.meine=a.antworten[I],be.alleTippen=ti.includes(ne.typ),ue&&(be.loesung=ne.typ==="sort"?ne.items.slice().sort((Ce,N)=>Ce.d<N.d?-1:1).map(Ce=>`${$h(Ce.d)}: ${Ce.t}`).join(" \u2192 "):ne.antwort,be.hintergrund=ne.text,be.fertig=Object.keys(a.antworten).length,be.gesamt=s().filter(Ce=>Ce.online).length),Ue&&(be.loesung=ne.typ==="sort"?null:ne.antwort,be.mein=a.ergebnis?.spieler?.[I],ne.typ==="farbe"&&(be.echt=ne.wert))),a.phase==="gebuzzt"){let Ce=i.spieler().find(N=>N.id===a.buzz);be.buzz={ich:a.buzz===I,name:Ce?.name||"?"}}return a.phase==="einsatz"&&(be.einsatz=a.einsatz[I],ue&&(be.fertig=Object.keys(a.einsatz).length,be.gesamt=s().filter(Ce=>Ce.online).length)),a.phase==="ende"&&V&&(be.platz=1+a.teams.filter(Ce=>Ce.punkte>V.punkte).length),be}let ye=(I,O,V=O)=>{h[I]!==V&&(h[I]=V,t(I).innerHTML=O)},He='<svg viewBox="0 0 60 90"><path d="M36 2L6 50H26L18 88L54 34H33Z"/></svg>',K=`<div class="logo"><span class="titel a">Obsthof</span><i>${He}</i><span class="titel b">Duell</span></div>`;function xe(){let I=i.spieler().find(N=>N.host),O=b(),V=a.teams[a.dran],ne=a.phase==="loesung",ue=ne&&O?.typ==="farbe";n.dataset.phase=a.phase,n.classList.toggle("frageoffen",!!O||a.phase==="einsatz"||a.phase==="wahl"||a.phase==="ende"),n.classList.toggle("farbeauf",ue);let Ue=a.buzz?g(a.buzz):null,be=a.phase==="gebuzzt"?"da":a.phase==="buzzer"?"frei":"",Ce=a.phase==="wahl"||a.phase==="ende"||a.phase==="einsatz"||a.phase==="pause"||a.phase==="loesung"?"":a.phase==="gebuzzt"?`<div class="pille" style="--f:${Ue?.farbe}">${Ut(i.spieler().find(N=>N.id===a.buzz)?.name||"")} hat gebuzzert</div>`:a.phase==="buzzer"?'<div class="pille" style="--f:#ffc53d">Buzzer frei!</div>':O&&ti.includes(O.typ)?'<div class="pille" style="--f:#ffc53d">Alle am Handy</div>':V?`<div class="pille" style="--f:${V.farbe}">${Ut(V.name)} ist dran</div>`:"";ye(".oben",`<div class="host" ${I?`style="--f:${Kn(I.obst)}"`:""}>${I?`<div class="figur">${jn(I.obst,a.phase==="ende"?"froh":"normal")}</div><b>${Ut(I.name)}</b><small>Spielleitung</small>`:"<small>Noch keine Spielleitung.<br>Am Handy \u201EIch moderiere\u201C antippen.</small>"}</div>
      ${ue?`<div class="echt"><span class="titel">Richtige Farbe</span>${Ni(O.motiv,O.wert)}</div>`:K}
      <div class="rechts"><div class="lampe ${be}">${He}<b class="titel">Buzz</b></div>${Ce}</div>`),a.phase!=="wahl"&&a.phase!=="ende"?ye(".mitte",`<div class="tafel ${a.phase==="brett"?"":"still"}">${Di[a.brett].kategorien.map((N,gt)=>`<div class="spalte" style="--i:${gt}"><div class="kopf">${N.icon?`<i>${!["eule","bohne"].includes(N.icon)&&Tl(N.icon)||Ni(N.icon,"#aab3c4")}</i>`:""}<span>${Ut(N.name)}</span></div>${N.fragen.map((We,tt)=>{let de=`${a.brett}.${gt}.${tt}`;return`<button type="button" class="feld titel ${a.weg.includes(de)?"weg":""}" data-id="${de}">${a.weg.includes(de)?"":We.punkte}</button>`}).join("")}</div>`).join("")}</div>`,`b${a.brett}|${a.weg.join()}|${a.phase==="brett"}`):ye(".mitte",""),Ne(O,ne,ue),Le(O,ne,ue)}function Ne(I,O,V){let ne="";if(a.phase==="wahl"){let ue=(Ue,be,Ce)=>`<button type="button" class="modus ${a.modus===Ue?"an":""}" data-modus="${Ue}"><b class="titel">${be}</b><span>${Ce}</span></button>`;ne=`<div class="fenster breit"><h2 class="titel">Wie wollt ihr spielen?</h2><div class="modi">${ue("einzeln","Jeder f\xFCr sich","F\xFCnf Leute, f\xFCnf Konten")}${ue("2","Zwei Teams","Ausgelost, Schnitt z\xE4hlt")}${ue("3","Drei Teams","Ausgelost, Schnitt z\xE4hlt")}</div>
      <p>Zwei Runden mit je 24 Feldern, danach das Finale. Ihr tippt, sch\xE4tzt, f\xE4rbt und buzzert am Handy.</p><div class="knoepfe"><button type="button" class="knopf" data-a="weiter">Los geht\u2019s</button><button type="button" class="knopf leise" data-a="probe">Erst eine Probefarbe</button></div></div>`}else if(a.phase==="pause")ne=`<div class="fenster"><h2 class="titel">${a.brett===0?"Runde 1 ist durch":"Alle Felder weg"}</h2>${j()}<div class="knoepfe"><button type="button" class="knopf" data-a="weiter">${a.brett===0?"Weiter mit Runde 2":"Zum Finale"}</button></div></div>`;else if(a.phase==="einsatz")ne='<div class="fenster"><div class="zeile"><span class="marke">Finale</span><span class="marke gold">Alles oder nichts</span></div><h2 class="titel">Thema: Wissenschaft</h2><p class="gross">Setzt am Handy, bevor ihr die Frage seht. Richtig: Einsatz dazu. Falsch: Einsatz weg.</p><div class="balken"><i></i></div></div>';else if(a.phase==="ende")ne=`<div class="fenster ende"><h2 class="titel">${W()}</h2>${j()}<div class="knoepfe"><button type="button" class="knopf" data-a="neu">Neue Partie</button><button type="button" class="knopf leise" data-a="ende">Zur Spielauswahl</button></div></div>`;else if(I&&!V){let ue=I.frage.length,Ue=ue>170?38:ue>110?44:ue>70?50:58,be=O?I.ok:-1,Ce=I.opt&&(I.typ!=="offen"||a.tipp)?`<div class="optionen ${I.opt.length===2?"zwei":""}">${I.opt.map((We,tt)=>`<div class="${O?tt===be?"ok":"nein":""}"><b class="titel">${I.opt.length===2?"":"ABCD"[tt]}</b>${Ut(We)}</div>`).join("")}</div>`:"",N=I.typ==="sort"?`<ol class="sort ${O?"auf":""}">${(O?I.items.slice().sort((We,tt)=>We.d<tt.d?-1:1):I.items).map(We=>`<li>${O?`<b>${$h(We.d)}</b>`:""}${Ut(We.t)}</li>`).join("")}</ol>`:"",gt=I.hinweise?`<ol class="hinweise">${I.hinweise.slice(0,O?3:a.hinweis+1).map((We,tt)=>`<li class="${tt===a.hinweis&&!O?"neu":""}">${Ut(We)}</li>`).join("")}</ol>`:"";ne=`<div class="fenster ${I.typ} ${I.bild?"mitbild":""} ${I.opt?.length>2&&a.tipp?"mittipp":""}"><div class="zeile"><span class="marke">${Ut(El(a.frage))}</span><span class="marke gold">${a.frage==="finale"?"Euer Einsatz":a.frage==="probe"?"Ohne Punkte":`${O?I.punkte:m()} Punkte`}</span></div>
        <div class="inhalt">${I.typ==="farbe"?`<div class="grau">${Ni(I.motiv,"#aab3c4")}</div>`:I.bild?`<div class="grau foto" data-b="${O&&I.bildAuf?"neu":""}">${Tl(O&&I.bildAuf||I.bild)}</div>`:""}<div><p class="frage" style="font-size:${Ue}px">${Ut(I.frage)}</p>${gt}${Ce}${N}</div></div>
        ${O?`<div class="antwort">${I.typ==="sort"?"":`<span class="titel">${Ut(I.antwort)}</span>`}<p>${Ut(I.text)}</p></div>`:'<div class="balken"><i></i></div>'}</div>`}else V&&(ne=`<div class="farbtext"><b class="titel">${Ut(I.antwort)}</b><p>${Ut(I.text)}</p></div>`);ye(".karte",ne),h.balken=t(".balken i")}let Ve=()=>a.teams.slice().sort((I,O)=>O.punkte-I.punkte),W=()=>{let I=Ve();return I.filter(V=>V.punkte===I[0]?.punkte).length>1?"Unentschieden!":`${Ut(I[0]?.name||"")} gewinnt!`},j=()=>`<ol class="rang">${Ve().map((I,O,V)=>`<li style="--f:${I.farbe}"><b class="titel">${V.findIndex(ne=>ne.punkte===I.punkte)+1}</b><span class="leute">${I.leute.map(ne=>jn(i.spieler().find(ue=>ue.id===ne)?.obst,O===0?"froh":"normal")).join("")}</span><span>${Ut(I.name)}</span><b class="titel">${I.punkte}</b></li>`).join("")}</ol>`;function Le(I,O,V){if(a.phase==="ende"){ye(".unten","");return}let ne=ti.includes(I?.typ),ue=Math.max(1,s().length),Ue=a.teams.filter(be=>be.leute.length).map(be=>{let Ce=a.ergebnis?.plus?.[be.id],N=a.phase==="brett"||a.phase==="frage"&&I?.typ==="offen"?a.teams[a.dran]===be:!1,gt=a.ergebnis&&(Ce||O&&ne);return`<div class="team" style="--f:${be.farbe};--n:${be.leute.length}">${gt?`<div class="plus"><b class="titel ${Ce>0?"gut":Ce<0?"schlecht":""}">${Hf(Ce||0)}</b>${V&&be.leute.length>1&&a.ergebnis.schnitt?.[be.id]!==void 0?`<span>Schnitt ${a.ergebnis.schnitt[be.id].toFixed(1).replace(".",",")} %</span>`:""}</div>`:""}<div class="karten">${be.leute.map(We=>{let tt=i.spieler().find(Qe=>Qe.id===We);if(!tt)return"";let de=a.ergebnis?.spieler?.[We],bt=a.phase==="einsatz"?a.einsatz[We]!==void 0:a.antworten[We]!==void 0,Ze=a.buzz===We&&!O?"buzz":O?Ce>0?"froh":Ce<0?"traurig":"normal":(ne||a.phase==="einsatz")&&!bt||N?"denkt":"normal";return`<div class="spieler ${N?"aktiv":""} ${a.buzz===We&&!O?"buzzt":""} ${tt.online?"":"weg"} ${a.gesperrt.includes(be.id)&&!O?"gesperrt":""}" style="--p:${Kn(tt.obst)}">${V?`<div class="versuch">${de?Ni(I.motiv,de.farbe):"<i>keine Farbe</i>"}<b>${de?de.zeige+" Treffer":""}</b></div>`:O&&de?`<div class="tipp ${de.gut?"gut":""}">${Ut(de.zeige)}</div>`:""}
          <span class="punkte titel" data-t="${be.id}">${u[be.id]??be.punkte}</span>${(ne||a.phase==="einsatz")&&!O?`<span class="haken ${bt?"an":""}">${bt?"\u2713":""}</span>`:""}<div class="figur">${jn(tt.obst,Ze)}</div><b class="name">${Ut(tt.name)}</b>${tt.online?"":"<small>Handy weg</small>"}</div>`}).join("")}</div></div>`}).join("");ye(".unten",Ue||'<p class="leer">Noch niemand da. QR-Code scannen, Namen eingeben, fertig.</p>'),t(".unten").style.setProperty("--n",ue),Ae(O&&V?1300:150)}let pe=0;function Ae(I){clearInterval(pe);let O=performance.now()+I;pe=setInterval(()=>{if(performance.now()<O)return;let V=!1;for(let ne of a.teams){let ue=u[ne.id]??ne.punkte,Ue=ne.punkte-ue,be=Math.abs(Ue)<8?ne.punkte:ue+Math.sign(Ue)*Math.max(8,Math.round(Math.abs(Ue)/6));u[ne.id]=be,be!==ne.punkte&&(V=!0),e.querySelectorAll(`.punkte[data-t="${ne.id}"]`).forEach(Ce=>{Ce.textContent=be})}V||clearInterval(pe)},40)}function ae(){t(".konfetti").innerHTML=Array.from({length:130},(I,O)=>`<i style="left:${Math.random()*100}%;background:${["#ff4254","#ffc53d","#45d16c","#4a93ff","#ff64b4","#a767ff"][O%6]};animation-delay:${Math.random()*1.6}s;animation-duration:${2.6+Math.random()*2.4}s"></i>`).join(""),setTimeout(()=>{let I=t(".konfetti");I&&(I.innerHTML="")},8e3)}l=setInterval(()=>{if(!a.bis){document.body.classList.remove("knapp");return}let I=x(),O=(a.phase==="einsatz"?ei.einsatz:a.phase==="gebuzzt"||a.phase==="buzzer"&&b()?.typ!=="hinweise"?ei.buzz:ei[b()?.typ]||30)*1e3,V=h.balken;V&&(V.style.transform=`scaleX(${Math.min(1,I/O)})`,V.classList.toggle("rot",I<6e3));let ne=Math.ceil(I/1e3);ne!==c&&(c=ne,ne<=5&&ne>0&&i.ton.tick(!0)),I<=0&&(a.bis=0,a.phase==="frage"&&ti.includes(b().typ)?S():a.phase==="einsatz"?F():(i.ton.ton(220,.5,{typ:"square",laut:.12}),R()))},100);let G=I=>{let O=I.target.closest("[data-id],[data-a],[data-modus]");O&&(i.ton.start(),O.dataset.id?Y({a:"feld",id:O.dataset.id}):O.dataset.modus?Y({a:"modus",v:O.dataset.modus}):Y({a:O.dataset.a}))},ee=I=>{if(I.target.closest?.("input")||I.ctrlKey||I.metaKey||I.repeat)return;let O={" ":"weiter",ArrowRight:"weiter",r:"richtig",f:"falsch",t:"tipp",a:"aufloesen",z:"undo"}[I.key.length===1?I.key.toLowerCase():I.key];O&&(I.preventDefault(),i.ton.start(),Y({a:O}))};return e.addEventListener("click",G),addEventListener("keydown",ee),p(),{nachricht:se,sicht:me,leute:p,ende(){clearInterval(l),clearInterval(pe),clearTimeout(d),removeEventListener("resize",r),removeEventListener("keydown",ee),e.removeEventListener("click",G)},get stand(){return a}}}var qh={id:"quiz",name:"Obsthof Duell",was:"Quizshow \xFCber 2026: raten, sch\xE4tzen, einf\xE4rben, buzzern",start:Vf};var Ft=(()=>{let i=ae=>()=>{ae=ae+1831565813|0;let G=Math.imul(ae^ae>>>15,1|ae);return G=G+Math.imul(G^G>>>7,61|G)^G,((G^G>>>14)>>>0)/4294967296},e=(ae,G)=>{ae=ae.slice();for(let ee=ae.length-1;ee>0;ee--){let I=Math.floor(G()*(ee+1));[ae[ee],ae[I]]=[ae[I],ae[ee]]}return ae},t=i(20261231),n=[{id:"lunten",name:"Luntensalat",seite:2},{id:"krakel",name:"Krakelfeld",seite:3},{id:"hoer",name:"H\xF6rfehler",seite:4},{id:"flug",name:"Flugbahn",seite:5},{id:"frosch",name:"Wetterfrosch",seite:6},{id:"knopf",name:"Der Knopf",seite:7},{id:"heuler",name:"Heulerchor",seite:8}],r=[{id:"einstieg",name:"Wunderkerze",was:"\xDCben",module:2,zeit:420,pool:["lunten","krakel","heuler"]},{id:"leicht",name:"Knallfrosch",was:"Leicht",module:3,zeit:360,pool:null},{id:"mittel",name:"Rakete",was:"Mittel",module:5,zeit:450,pool:null},{id:"schwer",name:"Gro\xDFfeuerwerk",was:"Schwer",module:7,zeit:480,pool:null}],s=["HUI","OHA","PUH","ZACK"],o=["Katze","Donut","Krone"],a={farben:["rot","gelb","blau","gr\xFCn","wei\xDF","lila"],muster:["glatt","gestreift","gepunktet"],enden:["Knoten","Schleife","Quaste"],regeln:[{frage:"Ist die letzte Ziffer der Seriennummer gerade?",merkmal:"gerade",ja:{attr:"muster",werte:["gestreift"],text:"alle gestreiften"},nein:{attr:"muster",werte:["gepunktet"],text:"alle gepunkteten"}},{frage:"Hat das Pult 3 oder mehr Batterien?",merkmal:"batterien3",ja:{attr:"farbe",werte:["rot","gelb"],text:"alle roten und alle gelben"},nein:{attr:"farbe",werte:["blau","gr\xFCn"],text:"alle blauen und alle gr\xFCnen"}},{frage:"Leuchtet das Schild OHA?",merkmal:"OHA",ja:{attr:"ende",werte:["Schleife"],text:"alle mit Schleife"},nein:{attr:"ende",werte:["Knoten"],text:"alle mit Knoten"}},{frage:null,merkmal:null,ja:{attr:"muster",werte:["glatt"],text:"alle glatten"}},{frage:null,merkmal:null,ja:{attr:"ende",werte:["Quaste"],text:"alle mit Quaste"}}]},l=ae=>`<path d="${ae}"/>`,c=ae=>`<path d="${ae}" fill="currentColor"/>`,h=(ae,G,ee)=>`<circle cx="${ae}" cy="${G}" r="${ee}" fill="currentColor" stroke="none"/>`,u=(ae,G,ee)=>`<circle cx="${ae}" cy="${G}" r="${ee}"/>`,d=ae=>`<g transform="translate(100 0) scale(-1 1)">${ae}</g>`,f=l("M50 45a5 5 0 0 1 7 6a11 11 0 0 1-20 3a18 18 0 0 1 14-26a24 24 0 0 1 26 24a30 30 0 0 1-60 2q-1-9-7-12"),g=l("M50 12L90 84L10 84Z"),b=l("M27 56a16 16 0 0 1 1-31a22 22 0 0 1 42-3a17 17 0 0 1 5 34Z"),m=l("M30 18c20-13 48-2 54 22s-10 48-36 48S8 72 12 49S18 27 30 18Z")+h(37,42,5)+h(60,40,5),x=l("M14 50q28-36 56 0q-28 36-56 0Z")+l("M70 50L88 32V68Z")+h(30,46,4.5)+l("M46 40v20")+l("M55 43v14"),_=l("M22 42h46v24q0 20-23 20t-23-20Z")+l("M68 48q18-1 16 13t-18 12")+l("M37 32q-7-9 0-19")+l("M54 32q-7-9 0-19"),A=l("M50 28C40 44 14 50 16 70c2 18 26 20 34 4c8 16 32 14 34-4c2-20-24-26-34-42Z"),w=l("M22 14H78L22 86H78Z"),R=l("M12 52q4-38 38-38t38 38Z")+l("M39 52v26q0 10 11 10t11-10V52"),T=u(50,60,27)+h(50,53,6)+l("M36 68h28")+c("M46 68h12v6q0 6-6 6t-6-6Z"),p=l("M50 6v12M50 82v12M6 50h12M82 50h12M19 19l8 8M73 73l8 8M81 19l-8 8M27 73l-8 8")+u(50,50,25),v=[[f+l("M38 86v9M62 86v9"),f+l("M34 84v11M50 86v9M66 84v11")],[g+l("M30 62q20-22 40 0q-20 20-40 0Z")+h(50,61,6),g+l("M30 58q20 18 40 0M36 65l-4 6M50 68v7M64 65l4 6")],[b+l("M38 68v18M60 68v18"),b+l("M30 68v18M49 68v18M68 68v18")],[l("M26 12v20q0 18 24 18t24-18V12M50 12v66")+u(50,86,8),l("M20 12v20q0 18 30 18t30-18V12M40 12v37M60 12v37M50 50v28")+u(50,86,8)],[m+l("M34 60q14 16 28 0"),m+l("M34 70q14-16 28 0")],[x,d(x)],[_,d(_)],[A+l("M50 28V6M41 14h18"),A+l("M50 28V20")+u(50,13,7)],[w+c("M22 14H78L50 50Z"),w+c("M50 50L22 86H78Z")],[R+h(32,41,5)+h(50,28,5)+h(67,41,5),R+l("M33 50V24M50 50V17M67 50V24")],[T+l("M50 32V12M36 36L28 18M64 36L72 18"),T+l("M50 32V10M40 34L35 13M60 34L65 13M31 39L18 24M69 39L82 24")],[p+l("M40 40h20v20h-20Z"),p+l("M50 37L63 60H37Z")]],E=e(Array.from({length:98},(ae,G)=>G+1),t).slice(0,24),S={vokale:["A","E","U"],zeichen:e(v.flatMap((ae,G)=>ae.map((ee,I)=>({id:`k${G}${"ab"[I]}`,paar:G,svg:ee}))),t).map((ae,G)=>({...ae,wumms:E[G]}))},C=[["MEHR","MEER"],["SEID","SEIT"],["WAHR","WAR"],["LEHRE","LEERE"],["WIEDER","WIDER"],["VIEL","FIEL"],["ISST","IST"],["MAHLEN","MALEN"],["STADT","STATT"],["LIED","LID"]],k=["NOCHMAL","WARTE","WIE BITTE","MOMENT","NEIN","NICHTS","STOPP","DAS DA"],L=[...C.flat(),...k].sort((ae,G)=>ae.localeCompare(G,"de")),F={};C.forEach(([ae,G])=>{F[ae]=G,F[G]=ae});let H=ae=>{for(;;){let G=e(L,t);if(L.every((ee,I)=>G[I]!==ee&&G[I]!==F[ee]&&(!ae||G[I]!==ae[I])))return G}},X=H(null),z=H(X),Y={woerter:L,zwilling:F,tabelle:Object.fromEntries(L.map((ae,G)=>[ae,{an:X[G],aus:z[G]}])),runden:3},Z=["PALME","KOMET","HEULER","VULKAN","KREISEL","FONT\xC4NE","PFAU","KUGEL","REGEN"],se=(()=>{for(;;){let ae=e([...Z,...Z,...Z,...Z],t),G=Array.from({length:6},(ee,I)=>ae.slice(I*6,I*6+6));if(G.every((ee,I)=>ee.every((O,V)=>O!==ee[V+1]&&(I===5||O!==G[I+1][V]))))return G}})(),me={effekte:Z,karte:se,spalten:["A","B","C","D","E","F"],farben:["rot","gelb","blau","gr\xFCn"],formen:{rot:"Dreieck",gelb:"Kreis",blau:"Quadrat",gr\u00FCn:"Raute"},richtung:{gerade:{rot:"hoch",gelb:"links",blau:"runter",gr\u00FCn:"rechts"},ungerade:{rot:"rechts",gelb:"runter",blau:"hoch",gr\u00FCn:"links"}},schritt:{hoch:[0,-1],runter:[0,1],links:[-1,0],rechts:[1,0]}},ye={kompass:["N","NO","O","SO","S","SW","W","NW"],stufen:["A","B","C","D","E","F"],windzeilen:[{von:1,bis:3,name:"schwach (1 bis 3)"},{von:4,bis:6,name:"kr\xE4ftig (4 bis 6)"},{von:7,bis:9,name:"st\xFCrmisch (7 bis 9)"}],tempspalten:[{von:-9,bis:-1,name:"unter 0 Grad"},{von:0,bis:4,name:"0 bis 4 Grad"},{von:5,bis:12,name:"5 Grad und mehr"}],tabelle:[["D","A","F"],["B","E","C"],["F","C","A"]],drehungFrost:4,drehungSonst:2},He=[{text:"Die letzte Ziffer ist eine 3.",gilt:ae=>ae%10===3},{text:"Beide Ziffern sind gleich, also 00, 11, 22, 33, 44 oder 55.",gilt:ae=>ae%11===0},{text:"Die letzte Ziffer ist eine 8.",gilt:ae=>ae%10===8},{text:"Beide Ziffern ergeben zusammen 7, zum Beispiel 25.",gilt:ae=>Math.floor(ae/10)+ae%10===7},{text:"Die letzte Ziffer ist eine 0.",gilt:ae=>ae%10===0},{text:"Beide Ziffern ergeben zusammen 10, zum Beispiel 46.",gilt:ae=>Math.floor(ae/10)+ae%10===10},{text:"Die letzte Ziffer ist eine 5.",gilt:ae=>ae%10===5},{text:"Die letzte Ziffer ist um genau eins gr\xF6\xDFer als die erste, zum Beispiel 34.",gilt:ae=>ae%10===Math.floor(ae/10)+1}],K=["BLOSS NICHT","NA GUT","SP\xC4TER","JETZT ABER","WER, ICH?","KEKS"],xe=["rot","gelb","blau","wei\xDF"],Ne=(()=>{for(;;){let ae=e([1,2,3,4,5,6,7,8,1,2,3,4,5,6,7,8,1,2,3,4,5,6,7,8],t),G=K.map((ee,I)=>ae.slice(I*4,I*4+4));if(G.every(ee=>new Set(ee).size===4))return G}})(),Ve={aufschriften:K,farben:xe,tabelle:Ne,zeitpunkte:He,schild:"HUI"},W=e([[1,2,3,4,5],[5,4,3,2,1],[1,5,1,5,1],[5,1,5,1,5],[2,2,2,2,5],[4,4,4,4,1],[1,3,5,3,1],[5,3,1,3,5],[1,3,3,5,5],[5,3,3,1,1],[2,5,3,1,4],[4,1,3,5,2]],t),j=["PIUUU","WIIIH","FUMP","KRSCH","D\xD6NG","HUIII"],Le=(()=>{for(;;){let ae=o.map(()=>e([...j,...j],t)),G=W.map((ee,I)=>ae.map(O=>O[I]));if(G.every(ee=>new Set(ee).size===3))return{melodien:W,laute:j,tabelle:G}}})(),pe={module:n,stufen:r,schilder:s,aufkleber:o,lunten:a,krakel:S,hoer:Y,flug:me,frosch:ye,knopf:Ve,heuler:Le},Ae=7;for(let ae of JSON.stringify(pe))Ae=Math.imul(Ae,31)+ae.charCodeAt(0)>>>0;return pe.ausgabe=Ae.toString(36).toUpperCase().slice(-4),pe.zufall=i,pe.mische=e,pe})();var Zh=(i=>{let e=(l,c,h)=>c+Math.floor(l()*(h-c+1)),t=(l,c)=>c[Math.floor(l()*c.length)];function n(l){let c="BCDFGHKLMPRSTVWXZ".split(""),h=i.krakel.vokale,u=[t(l,c),t(l,c),t(l,c),t(l,c)];return l()<.5&&(u[e(l,0,3)]=t(l,h)),{serie:`${u[0]}${u[1]}${e(l,1,9)}-${u[2]}${u[3]}${e(l,0,9)}`,batterien:e(l,1,4),schilder:Object.fromEntries(i.schilder.map(d=>[d,l()<.5])),aufkleber:t(l,i.aufkleber)}}let s={gerade:l=>Number(l.serie.slice(-1))%2===0,batterien3:l=>l.batterien>=3,OHA:l=>l.schilder.OHA},o={lunten:{neu(l,c,h){let u=i.lunten,d=h?4:e(l,5,6),f=[];for(;f.length<d;){let g={farbe:t(l,u.farben),muster:t(l,u.muster),ende:t(l,u.enden)};f.some(b=>b.farbe===g.farbe&&b.muster===g.muster&&b.ende===g.ende)||f.push(g)}return{kabel:f}},loese(l,c){let h=l.kabel.map((u,d)=>({...u,i:d}));for(let u of i.lunten.regeln){let d=!u.merkmal||s[u.merkmal](c)?u.ja:u.nein,f=h.filter(g=>!d.werte.includes(g[d.attr]));if(f.length&&(h=f),h.length===1)break}return h[h.length-1].i}},krakel:{neu(l){let c=i.krakel.zeichen,h=[];if(l()<.6){let u=e(l,0,11);h.push(...c.filter(d=>d.paar===u))}for(;h.length<4;){let u=t(l,c);h.includes(u)||h.push(u)}return{tasten:i.mische(h,l).map(u=>u.id)}},loese(l,c){let h=d=>i.krakel.zeichen.find(f=>f.id===d).wumms,u=l.tasten.slice().sort((d,f)=>h(d)-h(f));return i.krakel.vokale.some(d=>c.serie.includes(d))?u.reverse():u}},hoer:{neu(l){let c=i.hoer;return{runden:i.mische(c.woerter,l).slice(0,c.runden).map(u=>{let d=l()<.5?"an":"aus",f=c.tabelle[u][d],g=new Set([f,c.tabelle[u][d==="an"?"aus":"an"]]);for(c.zwilling[f]&&g.add(c.zwilling[f]),c.zwilling[u]&&l()<.6&&g.add(c.zwilling[u]);g.size<6;)g.add(t(l,c.woerter));return{wort:u,lampe:d,tasten:i.mische([...g],l)}})}},loese:l=>l.runden.map(c=>i.hoer.tabelle[c.wort][c.lampe])},flug:{fliege(l,c,h){let[u,d]=l;for(let f of c){let[g,b]=i.flug.schritt[i.flug.richtung[h][f]];if(u+=g,d+=b,u<0||d<0||u>5||d>5)return null}return i.flug.karte[d][u]},neu(l,c){let h=c.batterien%2?"ungerade":"gerade",u=c.batterien%2?"gerade":"ungerade";for(;;){let d=[e(l,0,5),e(l,0,5)],f=Array.from({length:5},()=>t(l,i.flug.farben)),g=this.fliege(d,f,h);if(!(!g||new Set(f).size<3||this.fliege(d,f,u)===g||i.flug.karte[d[1]][d[0]]===g))return{start:i.flug.spalten[d[0]]+(d[1]+1),folge:f,tasten:i.mische(i.flug.effekte,l)}}},loese(l,c){return this.fliege([i.flug.spalten.indexOf(l.start[0]),Number(l.start[1])-1],l.folge,c.batterien%2?"ungerade":"gerade")}},frosch:{neu:l=>({pfeil:t(l,i.frosch.kompass),wind:e(l,1,9),grad:e(l,-9,12)}),loese(l,c){let h=i.frosch,u=(f,g)=>g>=f.von&&g<=f.bis,d=l.grad<0?h.drehungFrost:h.drehungSonst;return{neigung:(l.wind+c.batterien)%10,richtung:h.kompass[(h.kompass.indexOf(l.pfeil)+d)%8],wumms:h.tabelle[h.windzeilen.findIndex(f=>u(f,l.wind))][h.tempspalten.findIndex(f=>u(f,l.grad))]}}},knopf:{neu:l=>({farbe:t(l,i.knopf.farben),text:t(l,i.knopf.aufschriften)}),loese(l,c){let h=i.knopf,u=h.tabelle[h.aufschriften.indexOf(l.text)][h.farben.indexOf(l.farbe)];return c.schilder[h.schild]&&(u=u%8+1),Array.from({length:60},(d,f)=>f).filter(h.zeitpunkte[u-1].gilt)}},heuler:{neu:l=>({melodie:t(l,i.heuler.melodien),tasten:i.mische(i.heuler.laute,l)}),loese:(l,c)=>i.heuler.tabelle[i.heuler.melodien.indexOf(l.melodie)][i.aufkleber.indexOf(c.aufkleber)]}};function a(l,c){let h=i.stufen.find(f=>f.id===c),u=n(l),d=i.mische(h.pool||i.module.map(f=>f.id),l).slice(0,h.module);return{stufe:h,M:u,module:d.map(f=>{let g=o[f].neu(l,u,c==="einstieg");return{typ:f,a:g,loesung:o[f].loese(g,u)}})}}return{merkmale:n,spiele:o,runde:a}})(Ft);var Lu=0,pc=1,ku=2;var Xi=1,Du=2,zr=3,Ri=0,Ht=1,_n=2,Qi=0,Ur=1,Fr=2,mc=3,gc=4,Nu=5;var Yi=100,zu=101,Uu=102,Fu=103,Ou=104,Bu=200,Hu=201,Vu=202,Gu=203,xc=204,bc=205,Wu=206,$u=207,qu=208,Zu=209,Xu=210,Qu=211,Yu=212,Ju=213,Ku=214,Fa=0,Oa=1,Ba=2,yr=3,Ha=4,Va=5,Ga=6,Wa=7,bo=0,ju=1,ed=2,Zn=0,vc=1,_c=2,yc=3,Os=4,Mc=5,wc=6,Sc=7;var Tc=300,hi=301,Ci=302,Bs=303,Hs=304,Vi=1e3,On=1001,$a=1002,Et=1003,vo=1004;var Ec=1005;var jt=1006,td=1007;var Ji=1008;var an=1009,Ac=1010,Rc=1011,Or=1012,_o=1013,Ln=1014,gn=1015,kn=1016,yo=1017,Mo=1018,Ki=1020,Cc=35902,Ic=35899,Pc=1021,Lc=1022,Dn=1023,Bn=1026,Xn=1027,wo=1028,So=1029,Ii=1030,To=1031;var Eo=1033,Vs=33776,Gs=33777,Ws=33778,$s=33779,Ao=35840,Ro=35841,Co=35842,Io=35843,Po=36196,Lo=37492,ko=37496,Do=37488,No=37489,qs=37490,zo=37491,Uo=37808,Fo=37809,Oo=37810,Bo=37811,Ho=37812,Vo=37813,Go=37814,Wo=37815,$o=37816,qo=37817,Zo=37818,Xo=37819,Qo=37820,Yo=37821,Jo=36492,Ko=36494,jo=36495,el=36283,tl=36284,Zs=36285,nl=36286;var as=2300,qa=2301,za=2302,tc=2303,nc=2400,ic=2401,rc=2402;var nd=3200;var Xs=0,id=1,Nn="",Ot="srgb",os="srgb-linear",ls="linear",pt="srgb";var Ua=7680;var rd=519,sd=512,ad=513,od=514,kc=515,ld=516,cd=517,Dc=518,Nc=519,hd=35044;var zc="300 es",bn=2e3,Mr=2001;function Gf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Wf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wf.Float16Array=Float16Array);function $f(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function cs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ud(){let i=cs("canvas");return i.style.display="block",i}var Xh={},wr=null;function Uc(...i){let e="THREE."+i.shift();wr?wr("log",e,...i):console.log(e,...i)}function dd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=dd(i);let e="THREE."+i.shift();if(wr)wr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=dd(i);let e="THREE."+i.shift();if(wr)wr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function vn(...i){let e=i.join(" ");e in Xh||(Xh[e]=!0,Je(...i))}function fd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var pd={[Fa]:Fa,[Ba]:Ga,[Ha]:Ha,[yr]:Va,[Oa]:Oa,[Ga]:Ba,[Wa]:Wa,[Va]:yr},Hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Rl=Math.PI/180,Za=180/Math.PI;function Br(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function qf(i,e){return(i%e+e)%e}function Cl(i,e,t){return(1-t)*i+t*e}function il(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Fc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Xf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],d=s[o+0],f=s[o+1],g=s[o+2],b=s[o+3];if(u!==b||l!==d||c!==f||h!==g){let m=l*d+c*f+h*g+u*b;m<0&&(d=-d,f=-f,g=-g,b=-b,m=-m);let x=1-a;if(m<.9995){let _=Math.acos(m),A=Math.sin(_);x=Math.sin(x*_)/A,a=Math.sin(a*_)/A,l=l*x+d*a,c=c*x+f*a,h=h*x+g*a,u=u*x+b*a}else{l=l*x+d*a,c=c*x+f*a,h=h*x+g*a,u=u*x+b*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),d=l(n/2),f=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Il.copy(this).projectOnVector(e),this.sub(Il)}reflect(e){return this.sub(Il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Il=new B,Qh=new Vn,et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],b=r[0],m=r[3],x=r[6],_=r[1],A=r[4],w=r[7],R=r[2],T=r[5],p=r[8];return s[0]=o*b+a*_+l*R,s[3]=o*m+a*A+l*T,s[6]=o*x+a*w+l*p,s[1]=c*b+h*_+u*R,s[4]=c*m+h*A+u*T,s[7]=c*x+h*w+u*p,s[2]=d*b+f*_+g*R,s[5]=d*m+f*A+g*T,s[8]=d*x+f*w+g*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,g=t*u+n*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=u*b,e[1]=(r*c-h*n)*b,e[2]=(a*n-r*o)*b,e[3]=d*b,e[4]=(h*t-r*l)*b,e[5]=(r*s-a*t)*b,e[6]=f*b,e[7]=(n*l-c*t)*b,e[8]=(o*t-n*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pl.makeScale(e,t)),this}rotate(e){return vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pl.makeRotation(-e)),this}translate(e,t){return vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pl=new et,Yh=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jh=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qf(){let i={enabled:!0,workingColorSpace:os,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===pt&&(r.r=oi(r.r),r.g=oi(r.g),r.b=oi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(r.r=_r(r.r),r.g=_r(r.g),r.b=_r(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Nn?ls:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[os]:{primaries:e,whitePoint:n,transfer:ls,toXYZ:Yh,fromXYZ:Jh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Yh,fromXYZ:Jh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),i}var ht=Qf();function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ar,Xa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ar===void 0&&(ar=cs("canvas")),ar.width=e.width,ar.height=e.height;let r=ar.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ar}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=oi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(oi(t[n]/255)*255):t[n]=oi(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yf=0,Sr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Br(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ll(r[o].image)):s.push(Ll(r[o]))}else s=Ll(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var Jf=0,kl=new B,en=class i extends Hn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=On,r=On,s=jt,o=Ji,a=Dn,l=an,c=i.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Br(),this.name="",this.source=new Sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kl).x}get height(){return this.source.getSize(kl).y}get depth(){return this.source.getSize(kl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vi:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case $a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vi:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case $a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Tc;en.DEFAULT_ANISOTROPY=1;var yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ot(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],b=l[2],m=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,w=(f+1)/2,R=(x+1)/2,T=(h+d)/4,p=(u+b)/4,v=(g+m)/4;return A>w&&A>R?A<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(A),r=T/n,s=p/n):w>R?w<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),n=T/r,s=v/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=p/s,r=v/s),this.set(n,r,s,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-b)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qa=class extends Hn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new en({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Sr(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends Qa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hs=class extends en{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Et,this.minFilter=Et,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ya=class extends en{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Et,this.minFilter=Et,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var mt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,o,a,l,c,h,u,d,f,g,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,h,u,d,f,g,b,m)}set(e,t,n,r,s,o,a,l,c,h,u,d,f,g,b,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=r,x[1]=s,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=g,x[11]=b,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/or.setFromMatrixColumn(e,0).length(),s=1/or.setFromMatrixColumn(e,1).length(),o=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,b=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-b*c,t[9]=-a*l,t[2]=b-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,b=c*u;t[0]=d+b*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=b+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,b=c*u;t[0]=d-b*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=b-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,b=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+b,t[1]=l*u,t[5]=b*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,b=a*c;t[0]=l*h,t[4]=b-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-b*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,b=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+b,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kf,e,jf)}lookAt(e,t,n){let r=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),bi.crossVectors(n,un),bi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),bi.crossVectors(n,un)),bi.normalize(),aa.crossVectors(un,bi),r[0]=bi.x,r[4]=aa.x,r[8]=un.x,r[1]=bi.y,r[5]=aa.y,r[9]=un.y,r[2]=bi.z,r[6]=aa.z,r[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],b=n[6],m=n[10],x=n[14],_=n[3],A=n[7],w=n[11],R=n[15],T=r[0],p=r[4],v=r[8],E=r[12],S=r[1],C=r[5],k=r[9],L=r[13],F=r[2],H=r[6],X=r[10],z=r[14],Y=r[3],Z=r[7],se=r[11],me=r[15];return s[0]=o*T+a*S+l*F+c*Y,s[4]=o*p+a*C+l*H+c*Z,s[8]=o*v+a*k+l*X+c*se,s[12]=o*E+a*L+l*z+c*me,s[1]=h*T+u*S+d*F+f*Y,s[5]=h*p+u*C+d*H+f*Z,s[9]=h*v+u*k+d*X+f*se,s[13]=h*E+u*L+d*z+f*me,s[2]=g*T+b*S+m*F+x*Y,s[6]=g*p+b*C+m*H+x*Z,s[10]=g*v+b*k+m*X+x*se,s[14]=g*E+b*L+m*z+x*me,s[3]=_*T+A*S+w*F+R*Y,s[7]=_*p+A*C+w*H+R*Z,s[11]=_*v+A*k+w*X+R*se,s[15]=_*E+A*L+w*z+R*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],b=e[7],m=e[11],x=e[15],_=l*f-c*d,A=a*f-c*u,w=a*d-l*u,R=o*f-c*h,T=o*d-l*h,p=o*u-a*h;return t*(b*_-m*A+x*w)-n*(g*_-m*R+x*T)+r*(g*A-b*R+x*p)-s*(g*w-b*T+m*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(s*h-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],b=e[13],m=e[14],x=e[15],_=t*a-n*o,A=t*l-r*o,w=t*c-s*o,R=n*l-r*a,T=n*c-s*a,p=r*c-s*l,v=h*b-u*g,E=h*m-d*g,S=h*x-f*g,C=u*m-d*b,k=u*x-f*b,L=d*x-f*m,F=_*L-A*k+w*C+R*S-T*E+p*v;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/F;return e[0]=(a*L-l*k+c*C)*H,e[1]=(r*k-n*L-s*C)*H,e[2]=(b*p-m*T+x*R)*H,e[3]=(d*T-u*p-f*R)*H,e[4]=(l*S-o*L-c*E)*H,e[5]=(t*L-r*S+s*E)*H,e[6]=(m*w-g*p-x*A)*H,e[7]=(h*p-d*w+f*A)*H,e[8]=(o*k-a*S+c*v)*H,e[9]=(n*S-t*k-s*v)*H,e[10]=(g*T-b*w+x*_)*H,e[11]=(u*w-h*T-f*_)*H,e[12]=(a*E-o*C-l*v)*H,e[13]=(t*C-n*E+r*v)*H,e[14]=(b*A-g*R-m*_)*H,e[15]=(h*R-u*A+d*_)*H,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,g=s*u,b=o*h,m=o*u,x=a*u,_=l*c,A=l*h,w=l*u,R=n.x,T=n.y,p=n.z;return r[0]=(1-(b+x))*R,r[1]=(f+w)*R,r[2]=(g-A)*R,r[3]=0,r[4]=(f-w)*T,r[5]=(1-(d+x))*T,r[6]=(m+_)*T,r[7]=0,r[8]=(g+A)*p,r[9]=(m-_)*p,r[10]=(1-(d+b))*p,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=or.set(r[0],r[1],r[2]).length(),a=or.set(r[4],r[5],r[6]).length(),l=or.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Tn.copy(this);let c=1/o,h=1/a,u=1/l;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,t.setFromRotationMatrix(Tn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,r,s,o,a=bn,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),g,b;if(l)g=s/(o-s),b=o*s/(o-s);else if(a===bn)g=-(o+s)/(o-s),b=-2*o*s/(o-s);else if(a===Mr)g=-o/(o-s),b=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=bn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),g,b;if(l)g=1/(o-s),b=o/(o-s);else if(a===bn)g=-2/(o-s),b=-(o+s)/(o-s);else if(a===Mr)g=-1/(o-s),b=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new B,Tn=new mt,Kf=new B(0,0,0),jf=new B(1,1,1),bi=new B,aa=new B,un=new B,Kh=new mt,jh=new Vn,Gn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jh.setFromEuler(this),this.setFromQuaternion(jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ep=0,eu=new B,lr=new Vn,ni=new mt,oa=new B,Jr=new B,tp=new B,np=new Vn,tu=new B(1,0,0),nu=new B(0,1,0),iu=new B(0,0,1),ru={type:"added"},ip={type:"removed"},cr={type:"childadded",child:null},Dl={type:"childremoved",child:null},Nl=!0,zl=!0,Pt=class i extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Gn,n=new Vn,r=new B(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new mt},normalMatrix:{value:new et}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=Nl,this.matrixWorldAutoUpdate=zl,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.multiply(lr),this}rotateOnWorldAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.premultiply(lr),this}rotateX(e){return this.rotateOnAxis(tu,e)}rotateY(e){return this.rotateOnAxis(nu,e)}rotateZ(e){return this.rotateOnAxis(iu,e)}translateOnAxis(e,t){return eu.copy(e).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tu,e)}translateY(e){return this.translateOnAxis(nu,e)}translateZ(e){return this.translateOnAxis(iu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oa.copy(e):oa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Jr,oa,this.up):ni.lookAt(oa,Jr,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),lr.setFromRotationMatrix(ni),this.quaternion.premultiply(lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ru),cr.child=e,this.dispatchEvent(cr),cr.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ip),Dl.child=e,this.dispatchEvent(Dl),Dl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ru),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,e,tp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,np,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zl=e}};Pt.DEFAULT_UP=new B(0,1,0);var kt=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},rp={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),x=this._getHandJoint(c,b);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rp)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},zi={h:0,s:0,l:0};function Ul(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ht.workingColorSpace){if(e=qf(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ul(o,s,e+1/3),this.g=Ul(o,s,e),this.b=Ul(o,s,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=Ot){function n(s){s!==void 0&&parseFloat(s)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=md[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return ht.workingToColorSpace(Zt.copy(this),e),Math.round(ot(Zt.r*255,0,255))*65536+Math.round(ot(Zt.g*255,0,255))*256+Math.round(ot(Zt.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(Zt.copy(this),t);let n=Zt.r,r=Zt.g,s=Zt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=Ot){ht.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,r=Zt.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(En),this.setHSL(En.h+e,En.s+t,En.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(En),e.getHSL(zi),En.s===0&&(En.h=zi.h),zi.s===0&&(zi.h=En.h);let n=Cl(En.h,zi.h,t),r=Cl(En.s,zi.s,t),s=Cl(En.l,zi.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new je;je.NAMES=md;var Gi=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},An=new B,ii=new B,Fl=new B,ri=new B,hr=new B,ur=new B,su=new B,Ol=new B,Bl=new B,Hl=new B,Vl=new yt,Gl=new yt,Wl=new yt,us=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),An.subVectors(e,t),r.cross(An);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){An.subVectors(r,t),ii.subVectors(n,t),Fl.subVectors(e,t);let o=An.dot(An),a=An.dot(ii),l=An.dot(Fl),c=ii.dot(ii),h=ii.dot(Fl),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ri.x),l.addScaledVector(o,ri.y),l.addScaledVector(a,ri.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Vl.setScalar(0),Gl.setScalar(0),Wl.setScalar(0),Vl.fromBufferAttribute(e,t),Gl.fromBufferAttribute(e,n),Wl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Vl,s.x),o.addScaledVector(Gl,s.y),o.addScaledVector(Wl,s.z),o}static isFrontFacing(e,t,n,r){return An.subVectors(n,t),ii.subVectors(e,t),An.cross(ii).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),An.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;hr.subVectors(r,n),ur.subVectors(s,n),Ol.subVectors(e,n);let l=hr.dot(Ol),c=ur.dot(Ol);if(l<=0&&c<=0)return t.copy(n);Bl.subVectors(e,r);let h=hr.dot(Bl),u=ur.dot(Bl);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(hr,o);Hl.subVectors(e,s);let f=hr.dot(Hl),g=ur.dot(Hl);if(g>=0&&f<=g)return t.copy(s);let b=f*c-l*g;if(b<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ur,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return su.subVectors(s,r),a=(u-h)/(u-h+(f-g)),t.copy(r).addScaledVector(su,a);let x=1/(m+b+d);return o=b*x,a=d*x,t.copy(n).addScaledVector(hr,o).addScaledVector(ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Rn):Rn.fromBufferAttribute(s,o),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Kr),ca.subVectors(this.max,Kr),dr.subVectors(e.a,Kr),fr.subVectors(e.b,Kr),pr.subVectors(e.c,Kr),!$l(sp,dr,fr,pr,ca)))return!1;vi.subVectors(fr,dr),_i.subVectors(pr,fr),Ui.subVectors(dr,pr);let t=[0,-vi.z,vi.y,0,-_i.z,_i.y,0,-Ui.z,Ui.y,vi.z,0,-vi.x,_i.z,0,-_i.x,Ui.z,0,-Ui.x,-vi.y,vi.x,0,-_i.y,_i.x,0,-Ui.y,Ui.x,0];return $l(t,dr,fr,pr,ca)?(ha.crossVectors(vi,_i),t=[ha.x,ha.y,ha.z],$l(t,dr,fr,pr,ca)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},si=[new B,new B,new B,new B,new B,new B,new B,new B],Rn=new B,la=new Wn,dr=new B,fr=new B,pr=new B,vi=new B,_i=new B,Ui=new B,Kr=new B,ca=new B,ha=new B,Fi=new B,sp=[1,0,0,0,1,0,0,0,1];function $l(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Fi.fromArray(i,s);let a=r.x*Math.abs(Fi.x)+r.y*Math.abs(Fi.y)+r.z*Math.abs(Fi.z),l=e.dot(Fi),c=t.dot(Fi),h=n.dot(Fi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var It=new B,ua=new ve,ap=0,rn=class extends Hn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ap++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hd,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=e!==void 0?Fc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ua.fromBufferAttribute(this,t),ua.applyMatrix3(e),this.setXY(t,ua.x,ua.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xf(e,this.array)}};var ds=class extends rn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var fs=class extends rn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends rn{constructor(e,t,n){super(new Float32Array(e),t,n)}},op=new Wn,jr=new B,ql=new B,li=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):op.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jr.subVectors(e,this.center);let t=jr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(jr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jr.copy(e.center).add(ql)),this.expandByPoint(jr.copy(e.center).sub(ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lp=0,xn=new mt,Zl=new Pt,mr=new B,dn=new Wn,es=new Wn,Un=new B,da=new B,fa=new B,Qt=class i extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gf(e)?fs:ds)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new et().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return Zl.lookAt(e),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];dn.setFromBufferAttribute(s),this.morphTargetsRelative?(da.addVectors(this.boundingBox.min,dn.min),fa.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(da),this.boundingBox.expandByPoint(fa)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];es.setFromBufferAttribute(a),this.morphTargetsRelative?(da.addVectors(dn.min,es.min),fa.addVectors(dn.max,es.max),dn.expandByPoint(da),dn.expandByPoint(fa)):(dn.expandByPoint(es.min),dn.expandByPoint(es.max))}dn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Un.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Un));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Un.fromBufferAttribute(a,c),l&&(mr.fromBufferAttribute(e,c),Un.add(mr)),r=Math.max(r,n.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new B,l[E]=new B;let h=new B,u=new B,d=new B,f=new ve,g=new ve,b=new ve,m=new B,x=new B;function _(E,S,C){c[E]=c[S]=c[C]=1,h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,C),f.fromBufferAttribute(s,E),g.fromBufferAttribute(s,S),b.fromBufferAttribute(s,C),u.sub(h),d.sub(h),g.sub(f),b.sub(f);let k=1/(g.x*b.y-b.x*g.y);isFinite(k)&&(m.copy(u).multiplyScalar(b.y).addScaledVector(d,-g.y).multiplyScalar(k),x.copy(d).multiplyScalar(g.x).addScaledVector(u,-b.x).multiplyScalar(k),a[E].add(m),a[S].add(m),a[C].add(m),l[E].add(x),l[S].add(x),l[C].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let E=0,S=A.length;E<S;++E){let C=A[E],k=C.start,L=C.count;for(let F=k,H=Math.min(e.count,k+L);F<H;F+=3)_(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let w=new B,R=new B,T=new B,p=new B;function v(E){T.fromBufferAttribute(r,E),p.copy(T);let S=a[E];w.copy(S),w.sub(T.multiplyScalar(T.dot(S))).normalize(),w.lengthSq()===0&&(Math.abs(p.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(p,w).normalize()),R.crossVectors(p,S);let k=R.dot(l[E])<0?-1:1;o.setXYZW(E,w.x,w.y,w.z,k)}for(let E=0,S=n.count;E<S;++E)c[E]&&v(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let r=new B,s=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,b),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Un.fromBufferAttribute(e,t),Un.normalize(),e.setXYZ(t,Un.x,Un.y,Un.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let b=0,m=l.length;b<m;b++){a.isInterleavedBufferAttribute?f=l[b]*a.data.stride+a.offset:f=l[b]*h;for(let x=0;x<h;x++)d[g++]=c[f++]}return new rn(d,h,u)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Xl=new B,cp=new B,hp=new et,Cn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Xl.subVectors(n,t).cross(cp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Xl),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hp.getNormalMatrix(e),r=this.coplanarPoint(Xl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},up=0,$n=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Br(),this.name="",this.type="Material",this.blending=Ur,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xc,this.blendDst=bc,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ua,this.stencilZFail=Ua,this.stencilZPass=Ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Cn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ai=new B,Ql=new B,pa=new B,ma=new B,Ar=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ql.copy(e).add(t).multiplyScalar(.5),pa.copy(t).sub(e).normalize(),ma.copy(this.origin).sub(Ql);let s=e.distanceTo(t)*.5,o=-this.direction.dot(pa),a=ma.dot(this.direction),l=-ma.dot(pa),c=ma.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let b=1/h;u*=b,d*=b,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ql).addScaledVector(pa,d),f}intersectSphere(e,t){if(e.radius<0)return null;ai.subVectors(e.center,this.origin);let n=ai.dot(this.direction),r=ai.dot(ai)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,g=t.x-o.x,b=t.y-o.y,m=t.z-o.z,x=n.x-o.x,_=n.y-o.y,A=n.z-o.z,w=Math.abs(l),R=Math.abs(c),T=Math.abs(h),p,v,E,S,C,k,L,F,H,X,z,Y;if(w>=R&&w>=T?(E=l,k=u,H=g,Y=x,l>=0?(p=c,v=h,S=d,C=f,L=b,F=m,X=_,z=A):(p=h,v=c,S=f,C=d,L=m,F=b,X=A,z=_)):R>=T?(E=c,k=d,H=b,Y=_,c>=0?(p=h,v=l,S=f,C=u,L=m,F=g,X=A,z=x):(p=l,v=h,S=u,C=f,L=g,F=m,X=x,z=A)):(E=h,k=f,H=m,Y=A,h>=0?(p=l,v=c,S=u,C=d,L=g,F=b,X=x,z=_):(p=c,v=l,S=d,C=u,L=b,F=g,X=_,z=x)),E===0)return null;let Z=p/E,se=v/E,me=1/E,ye=S-Z*k,He=C-se*k,K=L-Z*H,xe=F-se*H,Ne=X-Z*Y,Ve=z-se*Y,W=Ne*xe-Ve*K,j=ye*Ve-He*Ne,Le=K*He-xe*ye;if(r){if(W<0||j<0||Le<0)return null}else if((W<0||j<0||Le<0)&&(W>0||j>0||Le>0))return null;let pe=W+j+Le;if(pe===0)return null;let Ae=me*(W*k+j*H+Le*Y);return(pe>0?Ae<0:Ae>0)?null:this.at(Ae/pe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},In=class extends $n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},au=new mt,Oi=new Ar,ga=new li,ou=new B,xa=new B,ba=new B,va=new B,lu=new B,cu=new B,hu=new B,_a=new ve,ya=new ve,Ma=new ve,Yl=new yt,wa=new yt,uu=new B,Sa=new B,Rt=class extends Pt{constructor(e=new Qt,t=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],a=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(o&&l){wa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Yl.fromBufferAttribute(o[c],t),a?wa.addScaledVector(Yl,u):wa.addScaledVector(Yl.sub(n),u))}n.add(wa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),Oi.copy(e.ray).recast(e.near),!(ga.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(ga,ou)===null||Oi.origin.distanceToSquared(ou)>(e.far-e.near)**2))&&(au.copy(s).invert(),Oi.copy(e.ray).applyMatrix4(au),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Oi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,b=d.length;g<b;g++){let m=d[g],x=o[m.materialIndex],_=Math.max(m.start,f.start),A=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let w=_,R=A;w<R;w+=3){let T=a.getX(w),p=a.getX(w+1),v=a.getX(w+2);r=Ta(this,x,e,n,c,h,u,T,p,v),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),b=Math.min(a.count,f.start+f.count);for(let m=g,x=b;m<x;m+=3){let _=a.getX(m),A=a.getX(m+1),w=a.getX(m+2);r=Ta(this,o,e,n,c,h,u,_,A,w),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,b=d.length;g<b;g++){let m=d[g],x=o[m.materialIndex],_=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let w=_,R=A;w<R;w+=3){let T=w,p=w+1,v=w+2;r=Ta(this,x,e,n,c,h,u,T,p,v),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let m=g,x=b;m<x;m+=3){let _=m,A=m+1,w=m+2;r=Ta(this,o,e,n,c,h,u,_,A,w),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function dp(i,e,t,n,r,s,o,a){let l;if(e.side===Ht?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Ri,a),l===null)return null;Sa.copy(a),Sa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Sa);return c<t.near||c>t.far?null:{distance:c,point:Sa.clone(),object:i}}function Ta(i,e,t,n,r,s,o,a,l,c){i.getVertexAttribute("position",a,xa),i.getVertexAttribute("position",l,ba),i.getVertexAttribute("position",c,va);let h=dp(i,e,t,n,xa,ba,va,uu);if(h){let u=new B;us.getBarycoord(uu,xa,ba,va,u),r&&(i.getVertexAttribute("uv",a,_a),i.getVertexAttribute("uv",l,ya),i.getVertexAttribute("uv",c,Ma),h.uv=new ve().addScaledVector(_a,u.x).addScaledVector(ya,u.y).addScaledVector(Ma,u.z)),s&&(i.getVertexAttribute("uv1",a,_a),i.getVertexAttribute("uv1",l,ya),i.getVertexAttribute("uv1",c,Ma),h.uv1=new ve().addScaledVector(_a,u.x).addScaledVector(ya,u.y).addScaledVector(Ma,u.z)),o&&(i.getVertexAttribute("normal",a,lu),i.getVertexAttribute("normal",l,cu),i.getVertexAttribute("normal",c,hu),h.normal=new B().addScaledVector(lu,u.x).addScaledVector(cu,u.y).addScaledVector(hu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new B,materialIndex:0};us.getNormal(xa,ba,va,d.normal),h.face=d,h.barycoord=u}return h}var ps=class extends en{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Et,h=Et,u,d){super(null,o,a,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ms=class extends rn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gr=new mt,du=new mt,Ea=[],fu=new Wn,fp=new mt,ts=new Rt,ns=new li,Mi=class extends Rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,fp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),fu.copy(e.boundingBox).applyMatrix4(gr),this.boundingBox.union(fu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),ns.copy(e.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(ns)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ts.geometry=this.geometry,ts.material=this.material,ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ns.copy(this.boundingSphere),ns.applyMatrix4(n),e.ray.intersectsSphere(ns)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,gr),du.multiplyMatrices(n,gr),ts.matrixWorld=du,ts.raycast(e,Ea);for(let o=0,a=Ea.length;o<a;o++){let l=Ea[o];l.instanceId=s,l.object=this,t.push(l)}Ea.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ps(new Float32Array(r*this.count),r,this.count,wo,gn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Bi=new li,pp=new ve(.5,.5),Aa=new B,wi=class{constructor(e=new Cn,t=new Cn,n=new Cn,r=new Cn,s=new Cn,o=new Cn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bn,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],b=s[9],m=s[10],x=s[11],_=s[12],A=s[13],w=s[14],R=s[15];if(r[0].setComponents(c-o,f-h,x-g,R-_).normalize(),r[1].setComponents(c+o,f+h,x+g,R+_).normalize(),r[2].setComponents(c+a,f+u,x+b,R+A).normalize(),r[3].setComponents(c-a,f-u,x-b,R-A).normalize(),n)r[4].setComponents(l,d,m,w).normalize(),r[5].setComponents(c-l,f-d,x-m,R-w).normalize();else if(r[4].setComponents(c-l,f-d,x-m,R-w).normalize(),t===bn)r[5].setComponents(c+l,f+d,x+m,R+w).normalize();else if(t===Mr)r[5].setComponents(l,d,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(e){Bi.center.set(0,0,0);let t=pp.distanceTo(e.center);return Bi.radius=.7071067811865476+t,Bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Aa.x=r.normal.x>0?e.max.x:e.min.x,Aa.y=r.normal.y>0?e.max.y:e.min.y,Aa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Aa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pu=new mt,Ja=class i{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];pu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new wi),n[r].setFromProjectionMatrix(pu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new wi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Rr=class extends $n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mu=new mt,sc=new Ar,Ra=new li,Ca=new B,gs=class extends Pt{constructor(e=new Qt,t=new Rr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(r),Ra.radius+=s,e.ray.intersectsSphere(Ra)===!1)return;mu.copy(r).invert(),sc.copy(e.ray).applyMatrix4(mu);let a=s/r.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,b=f;g<b;g++){let m=c.getX(g);Ca.fromBufferAttribute(u,m),gu(Ca,m,l,r,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,b=f;g<b;g++)Ca.fromBufferAttribute(u,g),gu(Ca,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function gu(i,e,t,n,r,s,o){let a=sc.distanceSqToPoint(i);if(a<t){let l=new B;sc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var xs=class extends en{constructor(e=[],t=hi,n,r,s,o,a,l,c,h){super(e,t,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wi=class extends en{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ci=class extends en{constructor(e,t,n=Ln,r,s,o,a=Et,l=Et,c,h=Bn,u=1){if(h!==Bn&&h!==Xn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},bs=class extends ci{constructor(e,t=Ln,n=hi,r,s,o=Et,a=Et,l,c=Bn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,r,s,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},vs=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},sn=class i extends Qt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(u,2));function g(b,m,x,_,A,w,R,T,p,v,E){let S=w/p,C=R/v,k=w/2,L=R/2,F=T/2,H=p+1,X=v+1,z=0,Y=0,Z=new B;for(let se=0;se<X;se++){let me=se*C-L;for(let ye=0;ye<H;ye++){let He=ye*S-k;Z[b]=He*_,Z[m]=me*A,Z[x]=F,c.push(Z.x,Z.y,Z.z),Z[b]=0,Z[m]=0,Z[x]=T>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(ye/p),u.push(1-se/v),z+=1}}for(let se=0;se<v;se++)for(let me=0;me<p;me++){let ye=d+me+H*se,He=d+me+H*(se+1),K=d+(me+1)+H*(se+1),xe=d+(me+1)+H*se;l.push(ye,He,xe),l.push(He,K,xe),Y+=6}a.addGroup(f,Y,E),f+=Y,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Bt=class i extends Qt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],f=[],g=0,b=[],m=n/2,x=0;_(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(f,2));function _(){let w=new B,R=new B,T=0,p=(t-e)/n;for(let v=0;v<=s;v++){let E=[],S=v/s,C=S*(t-e)+e;for(let k=0;k<=r;k++){let L=k/r,F=L*l+a,H=Math.sin(F),X=Math.cos(F);R.x=C*H,R.y=-S*n+m,R.z=C*X,u.push(R.x,R.y,R.z),w.set(H,p,X).normalize(),d.push(w.x,w.y,w.z),f.push(L,1-S),E.push(g++)}b.push(E)}for(let v=0;v<r;v++)for(let E=0;E<s;E++){let S=b[E][v],C=b[E+1][v],k=b[E+1][v+1],L=b[E][v+1];(e>0||E!==0)&&(h.push(S,C,L),T+=3),(t>0||E!==s-1)&&(h.push(C,k,L),T+=3)}c.addGroup(x,T,0),x+=T}function A(w){let R=g,T=new ve,p=new B,v=0,E=w===!0?e:t,S=w===!0?1:-1;for(let k=1;k<=r;k++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;let C=g;for(let k=0;k<=r;k++){let F=k/r*l+a,H=Math.cos(F),X=Math.sin(F);p.x=E*X,p.y=m*S,p.z=E*H,u.push(p.x,p.y,p.z),d.push(0,S,0),T.x=H*.5+.5,T.y=X*.5*S+.5,f.push(T.x,T.y),g++}for(let k=0;k<r;k++){let L=R+k,F=C+k;w===!0?h.push(F,F+1,L):h.push(F+1,F,L),v+=3}c.addGroup(x,v,w===!0?1:2),x+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_s=class i extends Bt{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let h=n[r],d=n[r+1]-h,f=(o-h)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ve:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],s=[],o=[],a=new B,l=new mt;for(let f=0;f<=e;f++){let g=f/e;r[f]=this.getTangentAt(g,new B)}s[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ot(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(ot(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Cr=class extends pn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ve){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ka=class extends Cr{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Oc(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,r(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var xu=new B,bu=new B,Jl=new Oc,Kl=new Oc,jl=new Oc,Si=class extends pn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(bu.subVectors(r[0],r[1]).add(r[0]),c=bu);let u=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(xu.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=xu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),Jl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,b,m),Kl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,b,m),jl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,b,m)}else this.curveType==="catmullrom"&&(Jl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Kl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),jl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Jl.calc(l),Kl.calc(l),jl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new B().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vu(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function mp(i,e){let t=1-i;return t*t*e}function gp(i,e){return 2*(1-i)*i*e}function xp(i,e){return i*i*e}function rs(i,e,t,n){return mp(i,e)+gp(i,t)+xp(i,n)}function bp(i,e){let t=1-i;return t*t*t*e}function vp(i,e){let t=1-i;return 3*t*t*i*e}function _p(i,e){return 3*(1-i)*i*i*e}function yp(i,e){return i*i*i*e}function ss(i,e,t,n,r){return bp(i,e)+vp(i,t)+_p(i,n)+yp(i,r)}var ys=class extends pn{constructor(e=new ve,t=new ve,n=new ve,r=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ve){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ss(e,r.x,s.x,o.x,a.x),ss(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ja=class extends pn{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ss(e,r.x,s.x,o.x,a.x),ss(e,r.y,s.y,o.y,a.y),ss(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ms=class extends pn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends pn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ws=class extends pn{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(rs(e,r.x,s.x,o.x),rs(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ss=class extends pn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(rs(e,r.x,s.x,o.x),rs(e,r.y,s.y,o.y),rs(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ts=class extends pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(vu(a,l.x,c.x,h.x,u.x),vu(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ve().fromArray(r))}return this}},to=Object.freeze({__proto__:null,ArcCurve:Ka,CatmullRomCurve3:Si,CubicBezierCurve:ys,CubicBezierCurve3:ja,EllipseCurve:Cr,LineCurve:Ms,LineCurve3:eo,QuadraticBezierCurve:ws,QuadraticBezierCurve3:Ss,SplineCurve:Ts}),no=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new to[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new to[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},$i=class extends no{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ms(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new ws(this.currentPoint.clone(),new ve(e,t),new ve(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new ys(this.currentPoint.clone(),new ve(e,t),new ve(n,r),new ve(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ts(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new Cr(e,t,n,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ir=class extends $i{constructor(e){super(e),this.uuid=Br(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new $i().fromJSON(r))}return this}};function Mp(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=gd(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=Ap(i,e,s,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let d=t;d<r;d+=t){let f=i[d],g=i[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Es(s,o,t,a,l,c,0),o}function gd(i,e,t,n,r){let s;if(r===Fp(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=_u(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=_u(o/n|0,i[o],i[o+1],s);return s&&Pr(s,s.next)&&(Rs(s),s=s.next),s}function qi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Pr(t,t.next)||Tt(t.prev,t,t.next)===0)){if(Rs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Es(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Lp(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?Sp(i,n,r,s):wp(i)){e.push(l.i,i.i,c.i),Rs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Tp(qi(i),e),Es(i,e,t,n,r,s,2)):o===2&&Ep(i,e,t,n,r,s):Es(qi(i),e,t,n,r,s,1);break}}}function wp(i){let e=i.prev,t=i,n=i.next;if(Tt(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(r,s,o),u=Math.min(a,l,c),d=Math.max(r,s,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&is(r,a,s,l,o,c,g.x,g.y)&&Tt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Sp(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Tt(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),b=Math.max(a,l,c),m=Math.max(h,u,d),x=ac(f,g,e,t,n),_=ac(b,m,e,t,n),A=i.prevZ,w=i.nextZ;for(;A&&A.z>=x&&w&&w.z<=_;){if(A.x>=f&&A.x<=b&&A.y>=g&&A.y<=m&&A!==r&&A!==o&&is(a,h,l,u,c,d,A.x,A.y)&&Tt(A.prev,A,A.next)>=0||(A=A.prevZ,w.x>=f&&w.x<=b&&w.y>=g&&w.y<=m&&w!==r&&w!==o&&is(a,h,l,u,c,d,w.x,w.y)&&Tt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;A&&A.z>=x;){if(A.x>=f&&A.x<=b&&A.y>=g&&A.y<=m&&A!==r&&A!==o&&is(a,h,l,u,c,d,A.x,A.y)&&Tt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;w&&w.z<=_;){if(w.x>=f&&w.x<=b&&w.y>=g&&w.y<=m&&w!==r&&w!==o&&is(a,h,l,u,c,d,w.x,w.y)&&Tt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Tp(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Pr(n,r)&&bd(n,t,t.next,r)&&As(n,r)&&As(r,n)&&(e.push(n.i,t.i,r.i),Rs(t),Rs(t.next),t=i=r),t=t.next}while(t!==i);return qi(t)}function Ep(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Np(o,a)){let l=vd(o,a);o=qi(o,o.next),l=qi(l,l.next),Es(o,e,t,n,r,s,0),Es(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Ap(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=gd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Dp(c))}r.sort(Rp);for(let s=0;s<r.length;s++)t=Cp(r[s],t);return t}function Rp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Cp(i,e){let t=Ip(i,e);if(!t)return e;let n=vd(t,i);return qi(n,n.next),qi(t,t.next)}function Ip(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Pr(i,t))return t;do{if(Pr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&xd(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);As(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Pp(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Pp(i,e){return Tt(i.prev,i,e.prev)<0&&Tt(e.next,i,i.next)<0}function Lp(i,e,t,n){let r=i;do r.z===0&&(r.z=ac(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,kp(r)}function kp(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function ac(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Dp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function xd(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function is(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&xd(i,e,t,n,r,s,o,a)}function Np(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!zp(i,e)&&(As(i,e)&&As(e,i)&&Up(i,e)&&(Tt(i.prev,i,e.prev)||Tt(i,e.prev,e))||Pr(i,e)&&Tt(i.prev,i,i.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Pr(i,e){return i.x===e.x&&i.y===e.y}function bd(i,e,t,n){let r=Pa(Tt(i,e,t)),s=Pa(Tt(i,e,n)),o=Pa(Tt(t,n,i)),a=Pa(Tt(t,n,e));return!!(r!==s&&o!==a||r===0&&Ia(i,t,e)||s===0&&Ia(i,n,e)||o===0&&Ia(t,i,n)||a===0&&Ia(t,e,n))}function Ia(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Pa(i){return i>0?1:i<0?-1:0}function zp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&bd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function As(i,e){return Tt(i.prev,i,i.next)<0?Tt(i,e,i.next)>=0&&Tt(i,i.prev,e)>=0:Tt(i,e,i.prev)<0||Tt(i,i.next,e)<0}function Up(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function vd(i,e){let t=oc(i.i,i.x,i.y),n=oc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function _u(i,e,t,n){let r=oc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Rs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function oc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fp(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var lc=class{static triangulate(e,t,n=2){return Mp(e,t,n)}},Hi=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];yu(e),Mu(n,e);let o=e.length;t.forEach(yu);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Mu(n,t[l]);let a=lc.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function yu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Mu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Cs=class i extends Qt{constructor(e=new Ir([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new _t(r,3)),this.setAttribute("uv",new _t(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Op,A,w=!1,R,T,p,v;if(x){A=x.getSpacedPoints(h),w=!0,d=!1;let G=x.isCatmullRomCurve3?x.closed:!1;R=x.computeFrenetFrames(h,G),T=new B,p=new B,v=new B}d||(m=0,f=0,g=0,b=0);let E=a.extractPoints(c),S=E.shape,C=E.holes;!Hi.isClockWise(S)&&(S=S.reverse());for(let G=0,ee=C.length;G<ee;G++){let I=C[G];Hi.isClockWise(I)&&(C[G]=I.reverse())}function L(G){let I=10000000000000001e-36,O=G[0];for(let V=1;V<=G.length;V++){let ne=V%G.length,ue=G[ne],Ue=ue.x-O.x,be=ue.y-O.y,Ce=Ue*Ue+be*be,N=Math.max(Math.abs(ue.x),Math.abs(ue.y),Math.abs(O.x),Math.abs(O.y)),gt=I*N*N;if(Ce<=gt){G.splice(ne,1),V--;continue}O=ue}}L(S),C.forEach(L);let F=C.length,H=S;for(let G=0;G<F;G++){let ee=C[G];S=S.concat(ee)}function X(G,ee,I){return ee||Xe("ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(ee,I)}let z=S.length;function Y(G,ee,I){let O,V,ne,ue=G.x-ee.x,Ue=G.y-ee.y,be=I.x-G.x,Ce=I.y-G.y,N=ue*ue+Ue*Ue,gt=ue*Ce-Ue*be;if(Math.abs(gt)>Number.EPSILON){let We=Math.sqrt(N),tt=Math.sqrt(be*be+Ce*Ce),de=ee.x-Ue/We,bt=ee.y+ue/We,Ze=I.x-Ce/tt,Qe=I.y+be/tt,P=((Ze-de)*Ce-(Qe-bt)*be)/(ue*Ce-Ue*be);O=de+ue*P-G.x,V=bt+Ue*P-G.y;let y=O*O+V*V;if(y<=2)return new ve(O,V);ne=Math.sqrt(y/2)}else{let We=!1;ue>Number.EPSILON?be>Number.EPSILON&&(We=!0):ue<-Number.EPSILON?be<-Number.EPSILON&&(We=!0):Math.sign(Ue)===Math.sign(Ce)&&(We=!0),We?(O=-Ue,V=ue,ne=Math.sqrt(N)):(O=ue,V=Ue,ne=Math.sqrt(N/2))}return new ve(O/ne,V/ne)}let Z=[];for(let G=0,ee=H.length,I=ee-1,O=G+1;G<ee;G++,I++,O++)I===ee&&(I=0),O===ee&&(O=0),Z[G]=Y(H[G],H[I],H[O]);let se=[],me,ye=Z.concat();for(let G=0,ee=F;G<ee;G++){let I=C[G];me=[];for(let O=0,V=I.length,ne=V-1,ue=O+1;O<V;O++,ne++,ue++)ne===V&&(ne=0),ue===V&&(ue=0),me[O]=Y(I[O],I[ne],I[ue]);se.push(me),ye=ye.concat(me)}let He;if(m===0)He=Hi.triangulateShape(H,C);else{let G=[],ee=[];for(let I=0;I<m;I++){let O=I/m,V=f*Math.cos(O*Math.PI/2),ne=g*Math.sin(O*Math.PI/2)+b;for(let ue=0,Ue=H.length;ue<Ue;ue++){let be=X(H[ue],Z[ue],ne);j(be.x,be.y,-V),O===0&&G.push(be)}for(let ue=0,Ue=F;ue<Ue;ue++){let be=C[ue];me=se[ue];let Ce=[];for(let N=0,gt=be.length;N<gt;N++){let We=X(be[N],me[N],ne);j(We.x,We.y,-V),O===0&&Ce.push(We)}O===0&&ee.push(Ce)}}He=Hi.triangulateShape(G,ee)}let K=He.length,xe=g+b;for(let G=0;G<z;G++){let ee=d?X(S[G],ye[G],xe):S[G];w?(p.copy(R.normals[0]).multiplyScalar(ee.x),T.copy(R.binormals[0]).multiplyScalar(ee.y),v.copy(A[0]).add(p).add(T),j(v.x,v.y,v.z)):j(ee.x,ee.y,0)}for(let G=1;G<=h;G++)for(let ee=0;ee<z;ee++){let I=d?X(S[ee],ye[ee],xe):S[ee];w?(p.copy(R.normals[G]).multiplyScalar(I.x),T.copy(R.binormals[G]).multiplyScalar(I.y),v.copy(A[G]).add(p).add(T),j(v.x,v.y,v.z)):j(I.x,I.y,u/h*G)}for(let G=m-1;G>=0;G--){let ee=G/m,I=f*Math.cos(ee*Math.PI/2),O=g*Math.sin(ee*Math.PI/2)+b;for(let V=0,ne=H.length;V<ne;V++){let ue=X(H[V],Z[V],O);j(ue.x,ue.y,u+I)}for(let V=0,ne=C.length;V<ne;V++){let ue=C[V];me=se[V];for(let Ue=0,be=ue.length;Ue<be;Ue++){let Ce=X(ue[Ue],me[Ue],O);w?j(Ce.x,Ce.y+A[h-1].y,A[h-1].x+I):j(Ce.x,Ce.y,u+I)}}}Ne(),Ve();function Ne(){let G=r.length/3;if(d){let ee=0,I=z*ee;for(let O=0;O<K;O++){let V=He[O];Le(V[2]+I,V[1]+I,V[0]+I)}ee=h+m*2,I=z*ee;for(let O=0;O<K;O++){let V=He[O];Le(V[0]+I,V[1]+I,V[2]+I)}}else{for(let ee=0;ee<K;ee++){let I=He[ee];Le(I[2],I[1],I[0])}for(let ee=0;ee<K;ee++){let I=He[ee];Le(I[0]+z*h,I[1]+z*h,I[2]+z*h)}}n.addGroup(G,r.length/3-G,0)}function Ve(){let G=r.length/3,ee=0;W(H,ee),ee+=H.length;for(let I=0,O=C.length;I<O;I++){let V=C[I];W(V,ee),ee+=V.length}n.addGroup(G,r.length/3-G,1)}function W(G,ee){let I=G.length;for(;--I>=0;){let O=I,V=I-1;V<0&&(V=G.length-1);for(let ne=0,ue=h+m*2;ne<ue;ne++){let Ue=z*ne,be=z*(ne+1),Ce=ee+O+Ue,N=ee+V+Ue,gt=ee+V+be,We=ee+O+be;pe(Ce,N,gt,We)}}}function j(G,ee,I){l.push(G),l.push(ee),l.push(I)}function Le(G,ee,I){Ae(G),Ae(ee),Ae(I);let O=r.length/3,V=_.generateTopUV(n,r,O-3,O-2,O-1);ae(V[0]),ae(V[1]),ae(V[2])}function pe(G,ee,I,O){Ae(G),Ae(ee),Ae(O),Ae(ee),Ae(I),Ae(O);let V=r.length/3,ne=_.generateSideWallUV(n,r,V-6,V-3,V-2,V-1);ae(ne[0]),ae(ne[1]),ae(ne[3]),ae(ne[1]),ae(ne[2]),ae(ne[3])}function Ae(G){r.push(l[G*3+0]),r.push(l[G*3+1]),r.push(l[G*3+2])}function ae(G){s.push(G.x),s.push(G.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Bp(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new to[r.type]().fromJSON(r)),new i(n,e.options)}},Op={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],h=e[r*3+1];return[new ve(s,o),new ve(a,l),new ve(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[r*3],f=e[r*3+1],g=e[r*3+2],b=e[s*3],m=e[s*3+1],x=e[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ve(o,1-l),new ve(c,1-u),new ve(d,1-g),new ve(b,1-x)]:[new ve(a,1-l),new ve(h,1-u),new ve(f,1-g),new ve(m,1-x)]}};function Bp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var tn=class i extends Qt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],b=[],m=[];for(let x=0;x<h;x++){let _=x*d-o;for(let A=0;A<c;A++){let w=A*u-s;g.push(w,-_,0),b.push(0,0,1),m.push(A/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<a;_++){let A=_+c*x,w=_+c*(x+1),R=_+1+c*(x+1),T=_+1+c*x;f.push(A,w,T),f.push(w,R,T)}this.setIndex(f),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(b,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Lr=class i extends Qt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,d=new B,f=[],g=[],b=[],m=[];for(let x=0;x<=n;x++){let _=[],A=x/n,w=o+A*a,R=e*Math.cos(w),T=Math.sqrt(e*e-R*R),p=0;x===0&&o===0?p=.5/t:x===n&&l===Math.PI&&(p=-.5/t);for(let v=0;v<=t;v++){let E=v/t,S=r+E*s;u.x=-T*Math.cos(S),u.y=R,u.z=T*Math.sin(S),g.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),m.push(E+p,1-A),_.push(c++)}h.push(_)}for(let x=0;x<n;x++)for(let _=0;_<t;_++){let A=h[x][_+1],w=h[x][_],R=h[x+1][_],T=h[x+1][_+1];(x!==0||o>0)&&f.push(A,w,T),(x!==n-1||l<Math.PI)&&f.push(w,R,T)}this.setIndex(f),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(b,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var kr=class i extends Qt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],h=[],u=[],d=new B,f=new B,g=new B;for(let b=0;b<=n;b++){let m=o+b/n*a;for(let x=0;x<=r;x++){let _=x/r*s;f.x=(e+t*Math.cos(m))*Math.cos(_),f.y=(e+t*Math.cos(m))*Math.sin(_),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(x/r),u.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=r;m++){let x=(r+1)*b+m-1,_=(r+1)*(b-1)+m-1,A=(r+1)*(b-1)+m,w=(r+1)*b+m;l.push(x,_,w),l.push(_,A,w)}this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Zi=class i extends Qt{constructor(e=new Ss(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,l=new B,c=new ve,h=new B,u=[],d=[],f=[],g=[];b(),this.setIndex(g),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(f,2));function b(){for(let A=0;A<t;A++)m(A);m(s===!1?t:0),_(),x()}function m(A){h=e.getPointAt(A/t,h);let w=o.normals[A],R=o.binormals[A];for(let T=0;T<=r;T++){let p=T/r*Math.PI*2,v=Math.sin(p),E=-Math.cos(p);l.x=E*w.x+v*R.x,l.y=E*w.y+v*R.y,l.z=E*w.z+v*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function x(){for(let A=1;A<=t;A++)for(let w=1;w<=r;w++){let R=(r+1)*(A-1)+(w-1),T=(r+1)*A+(w-1),p=(r+1)*A+w,v=(r+1)*(A-1)+w;g.push(R,T,v),g.push(T,p,v)}}function _(){for(let A=0;A<=t;A++)for(let w=0;w<=r;w++)c.x=A/t,c.y=w/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new to[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ji(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(wu(r))r.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(wu(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Yt(i){let e={};for(let t=0;t<i.length;t++){let n=ji(i[t]);for(let r in n)e[r]=n[r]}return e}function wu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var _d={clone:ji,merge:Yt},Vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends $n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vp,this.fragmentShader=Gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=Hp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(r.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(r.value);break;case"v3":this.uniforms[n].value=new B().fromArray(r.value);break;case"v4":this.uniforms[n].value=new yt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new et().fromArray(r.value);break;case"m4":this.uniforms[n].value=new mt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},io=class extends qn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Mt=class extends $n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xs,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Is=class extends Mt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return vn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){vn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ps=class extends $n{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xs,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=bo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ro=class extends $n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},so=class extends $n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function La(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ti=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ao=class extends Ti{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case ic:s=e,a=2*t-n;break;case rc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ic:o=e,l=2*n-t;break;case rc:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(r-t),b=g*g,m=b*g,x=-d*m+2*d*b-d*g,_=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*g+1,A=(-1-f)*m+(1.5+f)*b+.5*g,w=f*m-f*b;for(let R=0;R!==a;++R)s[R]=x*o[h+R]+_*o[c+R]+A*o[l+R]+w*o[u+R];return s}},oo=class extends Ti{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},lo=class extends Ti{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},co=class extends Ti{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(r-t),b=1-g;for(let m=0;m!==a;++m)s[m]=o[c+m]*b+o[l+m]*g;return s}let d=a*2,f=e-1;for(let g=0;g!==a;++g){let b=o[c+g],m=o[l+g],x=f*d+g*2,_=u[x],A=u[x+1],w=e*d+g*2,R=h[w],T=h[w+1],p=$p(n,t,_,R,r);s[g]=yd(p,b,A,T,m)}return s}};function yd(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function Wp(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function $p(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){let a=yd(s,e,t,n,r)-i;if(Math.abs(a)<1e-10)break;let l=Wp(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var mn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xr(t,this.TimeBufferType),this.values=xr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xr(e.times,Array),values:xr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),La(e.settings)&&(n.settings={inTangents:xr(e.settings.inTangents,Array),outTangents:xr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new co(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case as:t=this.InterpolantFactoryMethodDiscrete;break;case qa:t=this.InterpolantFactoryMethodLinear;break;case za:t=this.InterpolantFactoryMethodSmooth;break;case tc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return as;case this.InterpolantFactoryMethodLinear:return qa;case this.InterpolantFactoryMethodSmooth:return za;case this.InterpolantFactoryMethodBezier:return tc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;La(this.settings)&&(Su(this.settings.inTangents,e),Su(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;La(this.settings)&&(Tu(this.settings.inTangents,e),Tu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Xe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&$f(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===za,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let b=t[u+g];if(b!==t[d+g]||b!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,La(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Su(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Tu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=qa;var Ei=class extends mn{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=as;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends mn{constructor(e,t,n,r){super(e,t,n,r)}};ho.prototype.ValueTypeName="color";var uo=class extends mn{constructor(e,t,n,r){super(e,t,n,r)}};uo.prototype.ValueTypeName="number";var fo=class extends Ti{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)Vn.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ls=class extends mn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new fo(this.times,this.values,this.getValueSize(),e)}};Ls.prototype.ValueTypeName="quaternion";Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends mn{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=as;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends mn{constructor(e,t,n,r){super(e,t,n,r)}};po.prototype.ValueTypeName="vector";var mo=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Md=new mo,go=class{constructor(e){this.manager=e!==void 0?e:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};go.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dr=class extends Pt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ks=class extends Dr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ec=new mt,Eu=new B,Au=new B,Ds=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wi,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eu),Au.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Au),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ec,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Mr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ka=new B,Da=new Vn,Fn=new B,Ns=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ka,Da,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,Da,Fn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ka,Da,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,Da,Fn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},yi=new B,Ru=new ve,Cu=new ve,Xt=class extends Ns{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Za*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(Rl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yi.x,yi.y).multiplyScalar(-e/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-e/yi.z)}getViewSize(e,t){return this.getViewBounds(e,Ru,Cu),t.subVectors(Cu,Ru)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rl*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var cc=class extends Ds{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0}},Pn=class extends Dr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new cc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},zs=class extends Ns{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hc=class extends Ds{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Us=class extends Dr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new hc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var br=-90,vr=1,Nr=class extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Xt(br,vr,e,t);r.layers=this.layers,this.add(r);let s=new Xt(br,vr,e,t);s.layers=this.layers,this.add(s);let o=new Xt(br,vr,e,t);o.layers=this.layers,this.add(o);let a=new Xt(br,vr,e,t);a.layers=this.layers,this.add(a);let l=new Xt(br,vr,e,t);l.layers=this.layers,this.add(l);let c=new Xt(br,vr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===bn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xo=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Hc="\\[\\]\\.:\\/",qp=new RegExp("["+Hc+"]","g"),Vc="[^"+Hc+"]",Zp="[^"+Hc.replace("\\.","")+"]",Xp=/((?:WC+[\/:])*)/.source.replace("WC",Vc),Qp=/(WCOD+)?/.source.replace("WCOD",Zp),Yp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vc),Jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vc),Kp=new RegExp("^"+Xp+Qp+Yp+Jp+"$"),jp=["material","materials","bones","map"],Na=["__proto__","constructor","prototype"],uc=class{constructor(e,t,n){let r=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qp,"")}static parseTrackName(e){let t=Kp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);jp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(Na.includes(n)||Na.includes(t.objectIndex)||Na.includes(r)||Na.includes(s)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=uc;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F2=new Float32Array(1);var Iu=new mt,Fs=class{constructor(e,t,n=0,r=1/0){this.ray=new Ar(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Xe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Iu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Iu),this}intersectObject(e,t=!0,n=[]){return dc(e,this,n,t),n.sort(Pu),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)dc(e[r],this,n,t);return n.sort(Pu),n}};function Pu(i,e){return i.distance-e.distance}function dc(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)dc(s[o],e,t,!0)}}var fc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};function Gc(i,e,t,n){let r=e0(n);switch(t){case Pc:return i*e;case wo:return i*e/r.components*r.byteLength;case So:return i*e/r.components*r.byteLength;case Ii:return i*e*2/r.components*r.byteLength;case To:return i*e*2/r.components*r.byteLength;case Lc:return i*e*3/r.components*r.byteLength;case Dn:return i*e*4/r.components*r.byteLength;case Eo:return i*e*4/r.components*r.byteLength;case Vs:case Gs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ws:case $s:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ro:case Io:return Math.max(i,16)*Math.max(e,8)/4;case Ao:case Co:return Math.max(i,8)*Math.max(e,8)/2;case Po:case Lo:case Do:case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ko:case qs:case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Go:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $o:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case qo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Yo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Jo:case Ko:case jo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case el:case tl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Zs:case nl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function e0(i){switch(i){case an:case Ac:return{byteLength:1,components:1};case Or:case Rc:case kn:return{byteLength:2,components:1};case yo:case Mo:return{byteLength:2,components:4};case Ln:case _o:case gn:return{byteLength:4,components:1};case Cc:case Ic:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wd(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function n0(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(r);let f=0;for(let g=1;g<d.length;g++){let b=d[f],m=d[g];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++f,d[f]=m)}d.length=f+1;for(let g=0,b=d.length;g<b;g++){let m=d[g];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:s,remove:o,update:a}}var i0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r0=`#ifdef USE_ALPHAHASH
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
#endif`,s0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c0=`#ifdef USE_AOMAP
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
#endif`,h0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u0=`#ifdef USE_BATCHING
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
#endif`,d0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g0=`#ifdef USE_IRIDESCENCE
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
#endif`,x0=`#ifdef USE_BUMPMAP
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,E0=`#define PI 3.141592653589793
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
} // validated`,A0=`vec3 transformedNormal = objectNormal;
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
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L0="gl_FragColor = linearToOutputTexel( gl_FragColor );",k0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G0=`#ifdef USE_GRADIENTMAP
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
}`,W0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,X0=`#ifdef USE_ANISOTROPY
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
#endif`,Q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j0=`PhysicalMaterial material;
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
#endif`,em=`uniform sampler2D dfgLUT;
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
}`,tm=`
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
#endif`,nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,im=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dm=`#if defined( USE_POINTS_UV )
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
#endif`,fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gm=`#if defined( USE_MORPHCOLORS )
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
#endif`,xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`#ifdef USE_MORPHTARGETS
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
#endif`,vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ym=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tm=`#ifdef USE_NORMALMAP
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
#endif`,Em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,km=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hm=`float getShadowMask() {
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
}`,Vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gm=`#ifdef USE_SKINNING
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
#endif`,Wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$m=`#ifdef USE_SKINNING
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
#endif`,qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ym=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ig=`uniform sampler2D t2D;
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`uniform float backgroundBlurriness;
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`#include <common>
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
}`,cg=`#if DEPTH_PACKING == 3200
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
}`,hg=`#define DISTANCE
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
}`,ug=`#define DISTANCE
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`uniform float scale;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,xg=`uniform vec3 diffuse;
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
}`,bg=`#define LAMBERT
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
}`,vg=`#define LAMBERT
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
}`,_g=`#define MATCAP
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
}`,yg=`#define MATCAP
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
}`,Mg=`#define NORMAL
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
}`,wg=`#define NORMAL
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
}`,Sg=`#define PHONG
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
}`,Tg=`#define PHONG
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
}`,Eg=`#define STANDARD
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
}`,Ag=`#define STANDARD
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
}`,Rg=`#define TOON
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
}`,Cg=`#define TOON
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
}`,Ig=`uniform float size;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,kg=`uniform vec3 color;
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
}`,Dg=`uniform float rotation;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:i0,alphahash_pars_fragment:r0,alphamap_fragment:s0,alphamap_pars_fragment:a0,alphatest_fragment:o0,alphatest_pars_fragment:l0,aomap_fragment:c0,aomap_pars_fragment:h0,batching_pars_vertex:u0,batching_vertex:d0,begin_vertex:f0,beginnormal_vertex:p0,bsdfs:m0,iridescence_fragment:g0,bumpmap_pars_fragment:x0,clipping_planes_fragment:b0,clipping_planes_pars_fragment:v0,clipping_planes_pars_vertex:_0,clipping_planes_vertex:y0,color_fragment:M0,color_pars_fragment:w0,color_pars_vertex:S0,color_vertex:T0,common:E0,defaultnormal_vertex:A0,displacementmap_pars_vertex:R0,displacementmap_vertex:C0,emissivemap_fragment:I0,emissivemap_pars_fragment:P0,colorspace_fragment:L0,colorspace_pars_fragment:k0,envmap_fragment:D0,envmap_common_pars_fragment:N0,envmap_pars_fragment:z0,envmap_pars_vertex:U0,envmap_physical_pars_fragment:X0,envmap_vertex:F0,fog_vertex:O0,fog_pars_vertex:B0,fog_fragment:H0,fog_pars_fragment:V0,gradientmap_pars_fragment:G0,lightmap_pars_fragment:W0,lights_lambert_fragment:$0,lights_lambert_pars_fragment:q0,lights_pars_begin:Z0,lights_toon_fragment:Q0,lights_toon_pars_fragment:Y0,lights_phong_fragment:J0,lights_phong_pars_fragment:K0,lights_physical_fragment:j0,lights_physical_pars_fragment:em,lights_fragment_begin:tm,lights_fragment_maps:nm,lights_fragment_end:im,lightprobes_pars_fragment:rm,logdepthbuf_fragment:sm,logdepthbuf_pars_fragment:am,logdepthbuf_pars_vertex:om,logdepthbuf_vertex:lm,map_fragment:cm,map_pars_fragment:hm,map_particle_fragment:um,map_particle_pars_fragment:dm,metalnessmap_fragment:fm,metalnessmap_pars_fragment:pm,morphinstance_vertex:mm,morphcolor_vertex:gm,morphnormal_vertex:xm,morphtarget_pars_vertex:bm,morphtarget_vertex:vm,normal_fragment_begin:_m,normal_fragment_maps:ym,normal_pars_fragment:Mm,normal_pars_vertex:wm,normal_vertex:Sm,normalmap_pars_fragment:Tm,clearcoat_normal_fragment_begin:Em,clearcoat_normal_fragment_maps:Am,clearcoat_pars_fragment:Rm,iridescence_pars_fragment:Cm,opaque_fragment:Im,packing:Pm,premultiplied_alpha_fragment:Lm,project_vertex:km,dithering_fragment:Dm,dithering_pars_fragment:Nm,roughnessmap_fragment:zm,roughnessmap_pars_fragment:Um,shadowmap_pars_fragment:Fm,shadowmap_pars_vertex:Om,shadowmap_vertex:Bm,shadowmask_pars_fragment:Hm,skinbase_vertex:Vm,skinning_pars_vertex:Gm,skinning_vertex:Wm,skinnormal_vertex:$m,specularmap_fragment:qm,specularmap_pars_fragment:Zm,tonemapping_fragment:Xm,tonemapping_pars_fragment:Qm,transmission_fragment:Ym,transmission_pars_fragment:Jm,uv_pars_fragment:Km,uv_pars_vertex:jm,uv_vertex:eg,worldpos_vertex:tg,background_vert:ng,background_frag:ig,backgroundCube_vert:rg,backgroundCube_frag:sg,cube_vert:ag,cube_frag:og,depth_vert:lg,depth_frag:cg,distance_vert:hg,distance_frag:ug,equirect_vert:dg,equirect_frag:fg,linedashed_vert:pg,linedashed_frag:mg,meshbasic_vert:gg,meshbasic_frag:xg,meshlambert_vert:bg,meshlambert_frag:vg,meshmatcap_vert:_g,meshmatcap_frag:yg,meshnormal_vert:Mg,meshnormal_frag:wg,meshphong_vert:Sg,meshphong_frag:Tg,meshphysical_vert:Eg,meshphysical_frag:Ag,meshtoon_vert:Rg,meshtoon_frag:Cg,points_vert:Ig,points_frag:Pg,shadow_vert:Lg,shadow_frag:kg,sprite_vert:Dg,sprite_frag:Ng},Js=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new xs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new sn(5,5,5),s=new qn({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:Qi});s.uniforms.tEquirect.value=t;let o=new Rt(r,s),a=t.minFilter;return t.minFilter===Ji&&(t.minFilter=jt),new Nr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},al=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Nr(1,10,null),this._boxMesh=new Rt(new sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===hi||e.mapping===Ci?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ol(i,e,t){return new Js(i,{minFilter:Ji,generateMipmaps:e,type:kn,colorSpace:os,depthBuffer:t})}function Gr(i,e,t){return new qn({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Ht,blending:Qi,depthTest:!1,depthWrite:!1})}function wd(i){return Gr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sd(i){return Gr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var zg=256,Td=256,Ug=512,qc=class{constructor(e){this._cubeMapGenerator=new al(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(il(6/s),16),zg),a=Math.min(2*o,Td),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ol(o,!1,!1),n.texture.minFilter=jt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Fg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===hi||e.mapping===Ci?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(il(r),Td),Ug);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ol(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Fg(){return Gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ke={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Yn={basic:{uniforms:Yt([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Yt([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Yt([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Yt([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Yt([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new je(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Yt([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Yt([ke.points,ke.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Yt([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Yt([ke.common,ke.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Yt([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Yt([ke.sprite,ke.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:Yt([ke.common,ke.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:Yt([ke.lights,ke.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Yn.physical={uniforms:Yt([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var rl={r:0,b:0,g:0},Og=new mt,$d=new et;$d.set(-1,0,0,0,1,0,0,0,1);function Bg(i,e,t,n,r,s){let o=new je(0),a=r===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function b(R){let T=R.isScene===!0?R.background:null;if(T&&T.isTexture){let p=T.mapping;(p===hi||p===Ci||p===Bs||p===Hs)&&R.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(R):T=e.get(T)}return T}function m(R){let T=R.background,p=f.get(R);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(R,p));let v=R.backgroundBlurriness;if(p.texture!==T||p.version!==T.pmremVersion||p.blurriness!==v){let E=T.image;if(!(E&&(T.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;g===null&&(g=new qc(i)),p.renderTarget=g.fromTexture(T,v,p.renderTarget),p.texture!==T&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),T.addEventListener("dispose",p.onTextureDispose),p.texture=T),p.version=T.pmremVersion,p.blurriness=v}return p.renderTarget.texture}function x(R){let T=!1,p=b(R);p===null?A(o,a):p&&p.isColor&&(A(p,1),T=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,s):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(R,T){let p=b(T);p&&p.isCubeTexture?(c===void 0&&(c=new Rt(new sn(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:ji(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Og.makeRotationFromEuler(T.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($d),c.material.toneMapped=ht.getTransfer(p.colorSpace)!==pt,(h!==p||u!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Rt(new tn(2,2),new qn({name:"BackgroundMaterial",uniforms:ji(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ht.getTransfer(p.colorSpace)!==pt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function A(R,T){R.getRGB(rl,Bc(i)),t.buffers.color.setClear(rl.r,rl.g,rl.b,T,s)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(R,T=1){o.set(R),a=T,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(R){a=R,A(o,a)},render:x,addToRenderList:_,dispose:w}}function Hg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,o=!1;function a(C,k,L,F,H){let X=!1,z=u(C,F,L,k);s!==z&&(s=z,c(s.object)),X=f(C,F,L,H),X&&g(C,F,L,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,w(C,k,L,F),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,k,L,F){let H=F.wireframe===!0,X=n[k.id];X===void 0&&(X={},n[k.id]=X);let z=C.isInstancedMesh===!0?C.id:0,Y=X[z];Y===void 0&&(Y={},X[z]=Y);let Z=Y[L.id];Z===void 0&&(Z={},Y[L.id]=Z);let se=Z[H];return se===void 0&&(se=d(l()),Z[H]=se),se}function d(C){let k=[],L=[],F=[];for(let H=0;H<t;H++)k[H]=0,L[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:L,attributeDivisors:F,object:C,attributes:{},index:null}}function f(C,k,L,F){let H=s.attributes,X=k.attributes,z=0,Y=L.getAttributes();for(let Z in Y)if(Y[Z].location>=0){let me=H[Z],ye=X[Z];if(ye===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(ye=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(ye=C.instanceColor)),me===void 0||me.attribute!==ye||ye&&me.data!==ye.data)return!0;z++}return s.attributesNum!==z||s.index!==F}function g(C,k,L,F){let H={},X=k.attributes,z=0,Y=L.getAttributes();for(let Z in Y)if(Y[Z].location>=0){let me=X[Z];me===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(me=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(me=C.instanceColor));let ye={};ye.attribute=me,me&&me.data&&(ye.data=me.data),H[Z]=ye,z++}s.attributes=H,s.attributesNum=z,s.index=F}function b(){let C=s.newAttributes;for(let k=0,L=C.length;k<L;k++)C[k]=0}function m(C){x(C,0)}function x(C,k){let L=s.newAttributes,F=s.enabledAttributes,H=s.attributeDivisors;L[C]=1,F[C]===0&&(i.enableVertexAttribArray(C),F[C]=1),H[C]!==k&&(i.vertexAttribDivisor(C,k),H[C]=k)}function _(){let C=s.newAttributes,k=s.enabledAttributes;for(let L=0,F=k.length;L<F;L++)k[L]!==C[L]&&(i.disableVertexAttribArray(L),k[L]=0)}function A(C,k,L,F,H,X,z){z===!0?i.vertexAttribIPointer(C,k,L,H,X):i.vertexAttribPointer(C,k,L,F,H,X)}function w(C,k,L,F){b();let H=F.attributes,X=L.getAttributes(),z=k.defaultAttributeValues;for(let Y in X){let Z=X[Y];if(Z.location>=0){let se=H[Y];if(se===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(se=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(se=C.instanceColor)),se!==void 0){let me=se.normalized,ye=se.itemSize,He=e.get(se);if(He===void 0)continue;let K=He.buffer,xe=He.type,Ne=He.bytesPerElement,Ve=xe===i.INT||xe===i.UNSIGNED_INT||se.gpuType===_o;if(se.isInterleavedBufferAttribute){let W=se.data,j=W.isInterleavedBuffer===!0?W.stride:W.itemSize,Le=se.offset;if(W.isInstancedInterleavedBuffer||W.isInstancedBufferAttribute){for(let pe=0;pe<Z.locationSize;pe++)x(Z.location+pe,W.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let pe=0;pe<Z.locationSize;pe++)m(Z.location+pe);i.bindBuffer(i.ARRAY_BUFFER,K);for(let pe=0;pe<Z.locationSize;pe++)A(Z.location+pe,ye/Z.locationSize,xe,me,j*Ne,(Le+ye/Z.locationSize*pe)*Ne,Ve)}else{if(se.isInstancedBufferAttribute){for(let W=0;W<Z.locationSize;W++)x(Z.location+W,se.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let W=0;W<Z.locationSize;W++)m(Z.location+W);i.bindBuffer(i.ARRAY_BUFFER,K);for(let W=0;W<Z.locationSize;W++)A(Z.location+W,ye/Z.locationSize,xe,me,ye*Ne,ye/Z.locationSize*W*Ne,Ve)}}else if(z!==void 0){let me=z[Y];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(Z.location,me);break;case 3:i.vertexAttrib3fv(Z.location,me);break;case 4:i.vertexAttrib4fv(Z.location,me);break;default:i.vertexAttrib1fv(Z.location,me)}}}}_()}function R(){E();for(let C in n){let k=n[C];for(let L in k){let F=k[L];for(let H in F){let X=F[H];for(let z in X)h(X[z].object),delete X[z];delete F[H]}}delete n[C]}}function T(C){if(n[C.id]===void 0)return;let k=n[C.id];for(let L in k){let F=k[L];for(let H in F){let X=F[H];for(let z in X)h(X[z].object),delete X[z];delete F[H]}}delete n[C.id]}function p(C){for(let k in n){let L=n[k];for(let F in L){let H=L[F];if(H[C.id]===void 0)continue;let X=H[C.id];for(let z in X)h(X[z].object),delete X[z];delete H[C.id]}}}function v(C){for(let k in n){let L=n[k],F=C.isInstancedMesh===!0?C.id:0,H=L[F];if(H!==void 0){for(let X in H){let z=H[X];for(let Y in z)h(z[Y].object),delete z[Y];delete H[X]}delete L[F],Object.keys(L).length===0&&delete n[k]}}}function E(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:v,releaseStatesOfProgram:p,initAttributes:b,enableAttribute:m,disableUnusedAttributes:_}}function Vg(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Gg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(p){return!(p!==Dn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let v=p===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==an&&p!==gn&&!v&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:w,maxSamples:R,samples:T}}function Wg(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Cn,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||r;return r=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,x=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let _=s?0:n,A=_*4,w=x.clippingState||null;l.value=w,w=h(g,d,A,f);for(let R=0;R!==A;++R)w[R]=t[R];x.clippingState=w,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=l.value,g!==!0||m===null){let x=f+b*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<x)&&(m=new Float32Array(x));for(let A=0,w=f;A!==b;++A,w+=4)o.copy(u[A]).applyMatrix4(_,a),o.normal.toArray(m,w),m[w+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var Ed=256,$g=3,qg=20,qd=256,Zd=16,Zg=3,Xg=new B,Qg=new je,Vr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new al(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=Xg}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(Qg));let m=new Nr(n,r,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ed,il(e))}_fromTexture(e,t){e.mapping===hi||e.mapping===Ci?this._setSize(e.image.length===0?Ed:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ol(e,!1,!1),n=Math.log2(e)-$g;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ol(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Yg(),this._integrationMaterial=Jg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Zd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Zg)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(qd*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Kg());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function Yg(){return Gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qd}u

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
	`)}function Jg(){return Gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zd}},`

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
	`)}function Kg(){return Gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qg}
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
	`)}function jg(i){let e=new WeakMap,t=new WeakMap,n=null;function r(d,f=!1){return d==null?null:f?o(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===Bs||f===Hs)if(e.has(d)){let g=e.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let b=new Js(g.height);return b.fromEquirectangularTexture(i,d),e.set(d,b),d.addEventListener("dispose",c),a(b.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Bs||f===Hs,b=f===hi||f===Ci;if(g||b){let m=t.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Vr(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return g&&_&&_.height>0||b&&_&&l(_)?(n===null&&(n=new Vr(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===Bs?d.mapping=hi:f===Hs&&(d.mapping=Ci),d}function l(d){let f=0,g=6;for(let b=0;b<g;b++)d[b]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:u}}function e1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&vn("WebGLRenderer: "+n+" extension not supported."),r}}}function t1(i,e,t,n){let r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);let b=s.get(g);b&&(e.remove(b),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,b){return r[b.id]!==void 0||(b.addEventListener("dispose",a),r[b.id]=new WeakRef(b),o.register(b,b.id,b),t.memory.geometries++),b}function h(g){let b=g.attributes;for(let m in b)e.update(b[m],i.ARRAY_BUFFER)}function u(g){let b=g.index,m=g.attributes.position,x=0;if(m===void 0)return;let _=b!==null?b.count:m.count-1,A=m.count>=65535?fs:ds,w=new A(Math.ceil(_/3)*6,1),R=w.array;if(b!==null){let p=b.array;x=b.version;for(let v=0,E=0;v<_;v+=3){let S=p[v+0],C=p[v+1],k=p[v+2];R[E++]=S,R[E++]=C,R[E++]=C,R[E++]=k,R[E++]=k,R[E++]=S}}else{x=m.version;for(let p=0,v=0;p<_;p+=3){let E=p+0,S=p+1,C=p+2;R[v++]=E,R[v++]=S,R[v++]=S,R[v++]=C,R[v++]=C,R[v++]=E}}w.version=x;let T=s.get(g);T&&e.remove(T),s.set(g,w)}function d(g){let b=s.get(g);if(b){let m=g.index;m!==null&&b.version<m.version&&u(g)}else u(g);return s.get(g)}function f(){for(let g in r){let b=r[g].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function n1(i,e,t){let n;function r(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,s,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,s,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,u,0,f);let b=0;for(let m=0;m<f;m++)b+=d[m];t.update(b,n,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function i1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:Xe("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function r1(i,e,t){let n=new WeakMap,r=new yt;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let E=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],A=0;f===!0&&(A=1),g===!0&&(A=2),b===!0&&(A=3);let w=a.attributes.position.count*A,R=1;w>e.maxTextureSize&&(R=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let T=new Float32Array(w*R*4*u),p=new hs(T,w,R,u);p.type=gn,p.needsUpdate=!0;let v=A*4;for(let S=0;S<u;S++){let C=m[S],k=x[S],L=_[S],F=w*R*4*S;for(let H=0;H<C.count;H++){let X=H*v;f===!0&&(r.fromBufferAttribute(C,H),T[F+X+0]=r.x,T[F+X+1]=r.y,T[F+X+2]=r.z,T[F+X+3]=0),g===!0&&(r.fromBufferAttribute(k,H),T[F+X+4]=r.x,T[F+X+5]=r.y,T[F+X+6]=r.z,T[F+X+7]=0),b===!0&&(r.fromBufferAttribute(L,H),T[F+X+8]=r.x,T[F+X+9]=r.y,T[F+X+10]=r.z,T[F+X+11]=L.itemSize===4?r.w:1)}}d={count:u,texture:p,size:new ve(w,R)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function s1(i,e,t,n,r){let s=new WeakMap;function o(c){let h=r.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var a1={[vc]:"LINEAR_TONE_MAPPING",[_c]:"REINHARD_TONE_MAPPING",[yc]:"CINEON_TONE_MAPPING",[Os]:"ACES_FILMIC_TONE_MAPPING",[wc]:"AGX_TONE_MAPPING",[Sc]:"NEUTRAL_TONE_MAPPING",[Mc]:"CUSTOM_TONE_MAPPING"};function o1(i,e,t,n,r,s){let o=new fn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Qt;h.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _t([0,2,0,0,2,0],2));let u=new io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Rt(h,u),f=new zs(-1,1,1,-1,0,1),g=null,b=null,m=!1,x,_=null,A=[],w=!1,R=performance.now();this.setSize=function(T,p){o.setSize(T,p),a!==null&&a.setSize(T,p),l!==null&&l.setSize(T,p);for(let v=0;v<A.length;v++){let E=A[v];E.setSize&&E.setSize(T,p)}},this.setEffects=function(T){A=T,w=A.length>0&&A[0].isRenderPass===!0;let p=o.width,v=o.height;A.length>0&&a===null&&(a=new fn(p,v,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new fn(p,v,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let E=r===!0&&A.some(S=>S.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new ci(p,v),s===!0&&(c.format=Xn,c.type=Ki)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let S=0;S<A.length;S++){let C=A[S];C.setSize&&C.setSize(p,v),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,p){if(m||T.toneMapping===Zn&&A.length===0)return!1;if(_=p,p!==null){let v=p.width,E=p.height;(o.width!==v||o.height!==E)&&this.setSize(v,E)}return w===!1&&T.setRenderTarget(o),x=T.toneMapping,T.toneMapping=Zn,!0},this.hasRenderPass=function(){return w},this.end=function(T){T.toneMapping=x,m=!0;let p=performance.now(),v=(p-R)/1e3;R=p;let E=o,S=a;for(let C=0;C<A.length;C++){let k=A[C];k.enabled!==!1&&(k.render(T,S,E,v),k.needsSwap!==!1&&(E=S,S=S===a?l:a))}if(g!==T.outputColorSpace||b!==T.toneMapping){g=T.outputColorSpace,b=T.toneMapping,u.defines={},ht.getTransfer(g)===pt&&(u.defines.SRGB_TRANSFER="");let C=a1[b];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=E.texture,T.setRenderTarget(_),T.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Xd=new en,Qd=new ci(1,1),Yd=new bs(1),Jd=new hs,Kd=new Ya,jd=new xs,Ad=[],Rd=[],Cd=new Float32Array(16),Id=new Float32Array(9),Pd=new Float32Array(4);function Wr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Ad[r];if(s===void 0&&(s=new Float32Array(r),Ad[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function cl(i,e){let t=Rd[e];t===void 0&&(t=new Int32Array(e),Rd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function l1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function c1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),Nt(t,e)}}function h1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),Nt(t,e)}}function u1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),Nt(t,e)}}function d1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Pd.set(n),i.uniformMatrix2fv(this.addr,!1,Pd),Nt(t,n)}}function f1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Id.set(n),i.uniformMatrix3fv(this.addr,!1,Id),Nt(t,n)}}function p1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Cd.set(n),i.uniformMatrix4fv(this.addr,!1,Cd),Nt(t,n)}}function m1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function g1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),Nt(t,e)}}function x1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),Nt(t,e)}}function b1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),Nt(t,e)}}function v1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),Nt(t,e)}}function y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),Nt(t,e)}}function M1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),Nt(t,e)}}function hl(i){return i.version===0&&(i.compareFunction=Nc,i.needsUpdate=!0),i}function w1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=hl(Qd):s=Xd,t.setTexture2D(e||s,r)}function S1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Kd,r)}function T1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=hl(Yd):s=jd,t.setTextureCube(e||s,r)}function E1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Jd,r)}function A1(i){switch(i){case 5126:return l1;case 35664:return c1;case 35665:return h1;case 35666:return u1;case 35674:return d1;case 35675:return f1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return x1;case 35669:case 35673:return b1;case 5125:return v1;case 36294:return _1;case 36295:return y1;case 36296:return M1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return S1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return E1}}function R1(i,e){i.uniform1fv(this.addr,e)}function C1(i,e){let t=Wr(e,this.size,2);i.uniform2fv(this.addr,t)}function I1(i,e){let t=Wr(e,this.size,3);i.uniform3fv(this.addr,t)}function P1(i,e){let t=Wr(e,this.size,4);i.uniform4fv(this.addr,t)}function L1(i,e){let t=Wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function k1(i,e){let t=Wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function D1(i,e){let t=Wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function N1(i,e){i.uniform1iv(this.addr,e)}function z1(i,e){i.uniform2iv(this.addr,e)}function U1(i,e){i.uniform3iv(this.addr,e)}function F1(i,e){i.uniform4iv(this.addr,e)}function O1(i,e){i.uniform1uiv(this.addr,e)}function B1(i,e){i.uniform2uiv(this.addr,e)}function H1(i,e){i.uniform3uiv(this.addr,e)}function V1(i,e){i.uniform4uiv(this.addr,e)}function G1(i,e,t){let n=this.cache,r=e.length,s=cl(t,r);Dt(n,s)||(i.uniform1iv(this.addr,s),Nt(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=hl(Qd):o=Xd;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function W1(i,e,t){let n=this.cache,r=e.length,s=cl(t,r);Dt(n,s)||(i.uniform1iv(this.addr,s),Nt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Kd,s[o])}function $1(i,e,t){let n=this.cache,r=e.length,s=cl(t,r);Dt(n,s)||(i.uniform1iv(this.addr,s),Nt(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=hl(Yd):o=jd;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function q1(i,e,t){let n=this.cache,r=e.length,s=cl(t,r);Dt(n,s)||(i.uniform1iv(this.addr,s),Nt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Jd,s[o])}function Z1(i){switch(i){case 5126:return R1;case 35664:return C1;case 35665:return I1;case 35666:return P1;case 35674:return L1;case 35675:return k1;case 35676:return D1;case 5124:case 35670:return N1;case 35667:case 35671:return z1;case 35668:case 35672:return U1;case 35669:case 35673:return F1;case 5125:return O1;case 36294:return B1;case 36295:return H1;case 36296:return V1;case 35678:case 36198:case 36298:case 36306:case 35682:return G1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return $1;case 36289:case 36303:case 36311:case 36292:return q1}}var Zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=A1(t.type)}},Xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Z1(t.type)}},Qc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Wc=/(\w+)(\])?(\[|\.)?/g;function Ld(i,e){i.seq.push(e),i.map[e.id]=e}function X1(i,e,t){let n=i.name,r=n.length;for(Wc.lastIndex=0;;){let s=Wc.exec(n),o=Wc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Ld(t,c===void 0?new Zc(a,i,e):new Xc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Qc(a),Ld(t,u)),t=u}}}var Hr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);X1(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function kd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Q1=37297,Y1=0;function J1(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Dd=new et;function K1(i){ht._getMatrix(Dd,ht.workingColorSpace,i);let e=`mat3( ${Dd.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case ls:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Nd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+J1(i.getShaderSource(e),a)}else return s}function j1(i,e){let t=K1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ex={[vc]:"Linear",[_c]:"Reinhard",[yc]:"Cineon",[Os]:"ACESFilmic",[wc]:"AgX",[Sc]:"Neutral",[Mc]:"Custom"};function tx(i,e){let t=ex[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sl=new B;function nx(){ht.getLuminanceCoefficients(sl);let i=sl.x.toFixed(4),e=sl.y.toFixed(4),t=sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ix(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function rx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function sx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ys(i){return i!==""}function zd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ud(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ax=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(i){return i.replace(ax,ox)}function ox(i,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yc(t)}var lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fd(i){return i.replace(lx,cx)}function cx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Od(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var hx={[Xi]:"SHADOWMAP_TYPE_PCF",[zr]:"SHADOWMAP_TYPE_VSM"};function ux(i){return hx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dx={[Ci]:"ENVMAP_MODE_REFRACTION"};function fx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":dx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var px={[bo]:"ENVMAP_BLENDING_MULTIPLY",[ju]:"ENVMAP_BLENDING_MIX",[ed]:"ENVMAP_BLENDING_ADD"};function mx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":px[i.combine]||"ENVMAP_BLENDING_NONE"}function gx(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ux(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fx(t),u=mx(t),d=ix(t),f=rx(s),g=r.createProgram(),b,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ys).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ys).join(`
`),m.length>0&&(m+=`
`)):(b=[Od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),m=[Od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zn?"#define TONE_MAPPING":"",t.toneMapping!==Zn?st.tonemapping_pars_fragment:"",t.toneMapping!==Zn?tx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,j1("linearToOutputTexel",t.outputColorSpace),nx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ys).join(`
`)),o=Yc(o),o=zd(o,t),o=Ud(o,t),a=Yc(a),a=zd(a,t),a=Ud(a,t),o=Fd(o),a=Fd(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=x+b+o,A=x+m+a,w=kd(r,r.VERTEX_SHADER,_),R=kd(r,r.FRAGMENT_SHADER,A);r.attachShader(g,w),r.attachShader(g,R),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function T(S){if(i.debug.checkShaderErrors){let C=r.getProgramInfoLog(g)||"",k=r.getShaderInfoLog(w)||"",L=r.getShaderInfoLog(R)||"",F=C.trim(),H=k.trim(),X=L.trim(),z=!0,Y=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,w,R);else{let Z=Nd(r,w,"vertex"),se=Nd(r,R,"fragment");Xe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+F+`
`+Z+`
`+se)}else F!==""?Je("WebGLProgram: Program Info Log:",F):(H===""||X==="")&&(Y=!1);Y&&(S.diagnostics={runnable:z,programLog:F,vertexShader:{log:H,prefix:b},fragmentShader:{log:X,prefix:m}})}r.deleteShader(w),r.deleteShader(R),p=new Hr(r,g),v=sx(r,g)}let p;this.getUniforms=function(){return p===void 0&&T(this),p};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(g,Q1)),E},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=R,this}var xx=0,Jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Kc(e),t.set(e,n)),n}},Kc=class{constructor(e){this.id=xx++,this.code=e,this.usedTimes=0}};function bx(i){return i===Ii||i===qs||i===Zs}function vx(i,e,t,n,r,s){let o=new Tr,a=new Jc,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function g(p,v,E,S,C,k){let L=S.fog,F=C.geometry,H=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?S.environment:null,X=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=e.get(p.envMap||H,X),Y=d[p.type],Z=n.precision;p.precision!==null&&(Z=n.getMaxPrecision(p.precision),Z!==p.precision&&Je("WebGLProgram.getParameters:",p.precision,"not supported, using",Z,"instead."));let se=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,me=se!==void 0?se.length:0,ye=0;F.morphAttributes.position!==void 0&&(ye=1),F.morphAttributes.normal!==void 0&&(ye=2),F.morphAttributes.color!==void 0&&(ye=3);let He,K,xe,Ne;if(Y){let Pe=Yn[Y];He=Pe.vertexShader,K=Pe.fragmentShader}else{He=p.vertexShader,K=p.fragmentShader;let Pe=a.getVertexShaderStage(p),rt=a.getFragmentShaderStage(p);a.update(p,Pe,rt),xe=Pe.id,Ne=rt.id}let Ve=i.getRenderTarget(),W=i.state.buffers.depth.getReversed(),j=C.isInstancedMesh===!0,Le=C.isBatchedMesh===!0,pe=!!p.map,Ae=!!p.matcap,ae=!!z,G=ae&&z.isPMREMTexture===!0,ee=!!p.aoMap,I=!!p.lightMap,O=!!p.bumpMap&&p.wireframe===!1,V=!!p.normalMap,ne=!!p.displacementMap,ue=!!p.emissiveMap,Ue=!!p.metalnessMap,be=!!p.roughnessMap,Ce=p.anisotropy>0,N=p.clearcoat>0,gt=p.diffuseRoughness>0,We=p.dispersion>0,tt=p.retroreflectivity>0,de=p.iridescence>0,bt=p.sheen>0,Ze=p.transmission>0,Qe=Ce&&!!p.anisotropyMap,P=N&&!!p.clearcoatMap,y=N&&!!p.clearcoatNormalMap,$=N&&!!p.clearcoatRoughnessMap,le=gt&&!!p.diffuseRoughnessMap,oe=de&&!!p.iridescenceMap,_e=de&&!!p.iridescenceThicknessMap,we=bt&&!!p.sheenColorMap,ie=bt&&!!p.sheenRoughnessMap,re=!!p.specularMap,Me=!!p.specularColorMap,Fe=!!p.specularIntensityMap,D=Ze&&!!p.transmissionMap,te=Ze&&!!p.thicknessMap,ce=!!p.gradientMap,ge=!!p.alphaMap,Re=p.alphaTest>0,Ie=!!p.alphaHash,Ye=!!p.extensions,he=Zn;p.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(he=i.toneMapping);let it=G?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,$e={shaderID:Y,shaderType:p.type,shaderName:p.name,vertexShader:He,fragmentShader:K,defines:p.defines,customVertexShaderID:xe,customFragmentShaderID:Ne,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:Z,batching:Le,batchingColor:Le&&C._colorsTexture!==null,instancing:j,instancingColor:j&&C.instanceColor!==null,instancingMorph:j&&C.morphTexture!==null,outputColorSpace:Ve===null?i.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:pe,matcap:Ae,envMap:ae,envMapMode:ae&&z.mapping,envMapPMREM:G,envMapMaxLod:G?it.length-1:null,envMapSize:G?it[0].width:null,aoMap:ee,lightMap:I,bumpMap:O,normalMap:V,displacementMap:ne,emissiveMap:ue,normalMapObjectSpace:V&&p.normalMapType===id,normalMapTangentSpace:V&&p.normalMapType===Xs,packedNormalMap:V&&p.normalMapType===Xs&&bx(p.normalMap.format),metalnessMap:Ue,roughnessMap:be,anisotropy:Ce,anisotropyMap:Qe,clearcoat:N,clearcoatMap:P,clearcoatNormalMap:y,clearcoatRoughnessMap:$,diffuseRoughness:gt,diffuseRoughnessMap:le,dispersion:We,retroreflection:tt,iridescence:de,iridescenceMap:oe,iridescenceThicknessMap:_e,sheen:bt,sheenColorMap:we,sheenRoughnessMap:ie,specularMap:re,specularColorMap:Me,specularIntensityMap:Fe,transmission:Ze,transmissionMap:D,thicknessMap:te,gradientMap:ce,opaque:p.transparent===!1&&p.blending===Ur&&p.alphaToCoverage===!1,alphaMap:ge,alphaTest:Re,alphaHash:Ie,combine:p.combine,mapUv:pe&&f(p.map.channel),aoMapUv:ee&&f(p.aoMap.channel),lightMapUv:I&&f(p.lightMap.channel),bumpMapUv:O&&f(p.bumpMap.channel),normalMapUv:V&&f(p.normalMap.channel),displacementMapUv:ne&&f(p.displacementMap.channel),emissiveMapUv:ue&&f(p.emissiveMap.channel),metalnessMapUv:Ue&&f(p.metalnessMap.channel),roughnessMapUv:be&&f(p.roughnessMap.channel),anisotropyMapUv:Qe&&f(p.anisotropyMap.channel),clearcoatMapUv:P&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:we&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:ie&&f(p.sheenRoughnessMap.channel),specularMapUv:re&&f(p.specularMap.channel),specularColorMapUv:Me&&f(p.specularColorMap.channel),specularIntensityMapUv:Fe&&f(p.specularIntensityMap.channel),transmissionMapUv:D&&f(p.transmissionMap.channel),thicknessMapUv:te&&f(p.thicknessMap.channel),alphaMapUv:ge&&f(p.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(V||Ce),vertexNormals:!!F.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!F.attributes.uv&&(pe||ge),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||F.attributes.normal===void 0&&V===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:W,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:ye,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:pe&&p.map.isVideoTexture===!0&&ht.getTransfer(p.map.colorSpace)===pt,decodeVideoTextureEmissive:ue&&p.emissiveMap.isVideoTexture===!0&&ht.getTransfer(p.emissiveMap.colorSpace)===pt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===_n,flipSided:p.side===Ht,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ye&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&p.extensions.multiDraw===!0||Le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function b(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let E in p.defines)v.push(E),v.push(p.defines[E]);return p.isRawShaderMaterial===!1&&(m(v,p),x(v,p)),v.push(p.customProgramCacheKey),v.join()}function m(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapPMREM),p.push(v.envMapMaxLod),p.push(v.envMapSize),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.diffuseRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.numSunLights),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numSunLightShadows),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbeGrids),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function x(p,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function _(p){let v=d[p.type],E;if(v){let S=Yn[v];E=_d.clone(S.uniforms)}else E=p.uniforms;return E}function A(p,v){let E=h.get(v);return E!==void 0?++E.usedTimes:(E=new gx(i,v,p,r),c.push(E),h.set(v,E)),E}function w(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function R(p){a.remove(p)}function T(){a.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:_,acquireProgram:A,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:T}}function _x(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function yx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Bd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Hd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,b,m,x){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:b,renderOrder:d.renderOrder,z:m,group:x},i[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=g,_.materialVariant=o(d),_.groupOrder=b,_.renderOrder=d.renderOrder,_.z=m,_.group=x),e++,_}function l(d,f,g,b,m,x,_){_.reversedDepth===!0&&(m=-m);let A=a(d,f,g,b,m,x);g.transmission>0?n.push(A):g.transparent===!0?r.push(A):t.push(A)}function c(d,f,g,b,m,x){let _=a(d,f,g,b,m,x);g.transmission>0?n.unshift(_):g.transparent===!0?r.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||yx),n.length>1&&n.sort(f||Bd),r.length>1&&r.sort(f||Bd)}function u(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:u,sort:h}}function Mx(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Hd,i.set(n,[o])):r>=s.length?(o=new Hd,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function wx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new je};break;case"SpotLight":t={position:new B,direction:new B,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function Sx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Tx=0;function Ex(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ax(i){let e=new wx,t=Sx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new B,s=new mt,o=new mt;function a(c){let h=0,u=0,d=0,f=0,g=0,b=0,m=0,x=0,_=0,A=0,w=0,R=0,T=0,p=0,v=0,E=0;c.sort(Ex);for(let C=0,k=c.length;C<k;C++){let L=c[C],F=L.color,H=L.intensity,X=L.distance,z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ii?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=F.r*H,u+=F.g*H,d+=F.b*H;else if(L.isSunLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,se=t.get(L);se.shadowIntensity=Z.intensity,se.shadowBias=Z.bias,se.shadowNormalBias=Z.normalBias,se.shadowRadius=Z.radius,se.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[g]=se,n.sunShadowMap[g]=z;let me=Z.getViewportCount();for(let ye=0;ye<me;ye++)n.sunShadowMatrix[b+ye]=Z.getMatrix(ye),n.sunShadowCascade[b+ye]=Z._cascadeData[ye];b+=me,g++}n.sun[f]=Y,f++}else if(L.isDirectionalLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,se=t.get(L);se.shadowIntensity=Z.intensity,se.shadowBias=Z.bias,se.shadowNormalBias=Z.normalBias,se.shadowRadius=Z.radius,se.shadowMapSize=Z.mapSize,n.directionalShadow[m]=se,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=L.shadow.matrix,R++}n.directional[m]=Y,m++}else if(L.isSpotLight){let Y=e.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(F).multiplyScalar(H),Y.distance=X,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[_]=Y;let Z=L.shadow;if(L.map&&(n.spotLightMap[v]=L.map,v++,Z.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[_]=Z.matrix,L.castShadow){let se=t.get(L);se.shadowIntensity=Z.intensity,se.shadowBias=Z.bias,se.shadowNormalBias=Z.normalBias,se.shadowRadius=Z.radius,se.shadowMapSize=Z.mapSize,n.spotShadow[_]=se,n.spotShadowMap[_]=z,p++}_++}else if(L.isRectAreaLight){let Y=e.get(L);Y.color.copy(F).multiplyScalar(H),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[A]=Y,A++}else if(L.isPointLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let Z=L.shadow,se=t.get(L);se.shadowIntensity=Z.intensity,se.shadowBias=Z.bias,se.shadowNormalBias=Z.normalBias,se.shadowRadius=Z.radius,se.shadowMapSize=Z.mapSize,se.shadowCameraNear=Z.camera.near,se.shadowCameraFar=Z.camera.far,n.pointShadow[x]=se,n.pointShadowMap[x]=z,n.pointShadowMatrix[x]=L.shadow.matrix,T++}n.point[x]=Y,x++}else if(L.isHemisphereLight){let Y=e.get(L);Y.skyColor.copy(L.color).multiplyScalar(H),Y.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[w]=Y,w++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let S=n.hash;(S.sunLength!==f||S.directionalLength!==m||S.pointLength!==x||S.spotLength!==_||S.rectAreaLength!==A||S.hemiLength!==w||S.numSunShadows!==g||S.numDirectionalShadows!==R||S.numPointShadows!==T||S.numSpotShadows!==p||S.numSpotMaps!==v)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=A,n.point.length=x,n.hemi.length=w,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+v-E,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=E,S.sunLength=f,S.directionalLength=m,S.pointLength=x,S.spotLength=_,S.rectAreaLength=A,S.hemiLength=w,S.numSunShadows=g,S.numDirectionalShadows=R,S.numPointShadows=T,S.numSpotShadows=p,S.numSpotMaps=v,n.version=Tx++)}function l(c,h){let u=0,d=0,f=0,g=0,b=0,m=0,x=h.matrixWorldInverse;for(let _=0,A=c.length;_<A;_++){let w=c[_];if(w.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(x),u++}else if(w.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(x),d++}else if(w.isSpotLight){let R=n.spot[g];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(x),g++}else if(w.isRectAreaLight){let R=n.rectArea[b];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(x),o.identity(),s.copy(w.matrixWorld),s.premultiply(x),o.extractRotation(s),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),b++}else if(w.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(x),f++}else if(w.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function Vd(i){let e=new Ax(i),t=[],n=[],r=[];function s(u){h.camera=u,t.length=0,n.length=0,r.length=0}function o(u){u.isLightProbeGrid?r.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),r.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Rx(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Vd(i),e.set(r,[a])):s>=o.length?(a=new Vd(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ix=`uniform sampler2D shadow_pass;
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
}`,Px=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Lx=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Gd=new mt,Qs=new B,$c=new B;function kx(i,e,t){let n=new wi,r=new ve,s=new ve,o=new yt,a=new ro,l=new so,c={},h=t.maxTextureSize,u={[Ri]:Ht,[Ht]:Ri,[_n]:_n},d=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:Cx,fragmentShader:Ix}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Qt;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Rt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xi;let x=this.type;this.render=function(T,p,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Du&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xi);let E=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Qi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let L=x!==this.type;L&&p.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(H=>H.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,H=T.length;F<H;F++){let X=T[F],z=X.shadow;if(z===void 0){Je("WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let Y=z.getFrameExtents();r.multiply(Y),s.copy(z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Y.x),r.x=s.x*Y.x,z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Y.y),r.y=s.y*Y.y,z.mapSize.y=s.y));let Z=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Z,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===zr){if(X.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new fn(r.x,r.y,{format:Ii,type:kn,minFilter:jt,magFilter:jt,generateMipmaps:!1}),z.map.texture.name=X.name+".shadowMap",z.map.depthTexture=new ci(r.x,r.y,gn),z.map.depthTexture.name=X.name+".shadowMapDepth",z.map.depthTexture.format=Bn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Et,z.map.depthTexture.magFilter=Et}else X.isPointLight?(z.map=new Js(r.x),z.map.depthTexture=new bs(r.x,Ln)):(z.map=new fn(r.x,r.y),z.map.depthTexture=new ci(r.x,r.y,Ln)),z.map.depthTexture.name=X.name+".shadowMap",z.map.depthTexture.format=Bn,this.type===Xi?(z.map.depthTexture.compareFunction=Z?Dc:kc,z.map.depthTexture.minFilter=jt,z.map.depthTexture.magFilter=jt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Et,z.map.depthTexture.magFilter=Et);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);let se=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();X.isPointLight!==!0&&z.updateMatrices(X,v);let me=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:v.layers;for(let ye=0;ye<se;ye++){let He=z.getCamera(ye);if(X.isPointLight){let K=z.camera,xe=z.matrix,Ne=X.distance||K.far;Ne!==K.far&&(K.far=Ne,K.updateProjectionMatrix()),Qs.setFromMatrixPosition(X.matrixWorld),K.position.copy(Qs),$c.copy(K.position),$c.add(Px[ye]),K.up.copy(Lx[ye]),K.lookAt($c),K.updateMatrixWorld(),xe.makeTranslation(-Qs.x,-Qs.y,-Qs.z),Gd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Gd,K.coordinateSystem,K.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ye),i.clear();else{ye===0&&(i.setRenderTarget(z.map),i.clear());let K=z.getViewport(ye);o.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),k.viewport(o)}n=z.getFrustum(ye),w(p,v,He,X,me,this.type)}z.isPointLightShadow!==!0&&this.type===zr&&_(z,v),z.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(E,S,C)};function _(T,p){let v=e.update(b);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new fn(r.x,r.y,{format:Ii,type:kn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(p,null,v,d,b,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(p,null,v,f,b,null)}function A(T,p,v,E){let S=null,C=v.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)S=C;else if(S=v.isPointLight===!0?l:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let k=S.uuid,L=p.uuid,F=c[k];F===void 0&&(F={},c[k]=F);let H=F[L];H===void 0&&(H=S.clone(),F[L]=H,p.addEventListener("dispose",R)),S=H}if(S.visible=p.visible,S.wireframe=p.wireframe,E===zr?S.side=p.shadowSide!==null?p.shadowSide:p.side:S.side=p.shadowSide!==null?p.shadowSide:u[p.side],S.alphaMap=p.alphaMap,S.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,S.map=p.map,S.clipShadows=p.clipShadows,S.clippingPlanes=p.clippingPlanes,S.clipIntersection=p.clipIntersection,S.displacementMap=p.displacementMap,S.displacementScale=p.displacementScale,S.displacementBias=p.displacementBias,S.wireframeLinewidth=p.wireframeLinewidth,S.linewidth=p.linewidth,v.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let k=i.properties.get(S);k.light=v}return S}function w(T,p,v,E,S,C){if(T.visible===!1)return;if(T.layers.test(S)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&C===zr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,T.matrixWorld);let F=e.update(T),H=T.material;if(Array.isArray(H)){let X=F.groups;for(let z=0,Y=X.length;z<Y;z++){let Z=X[z],se=H[Z.materialIndex];if(se&&se.visible){let me=A(T,se,E,C);T.onBeforeShadow(i,T,p,v,F,me,Z),i.renderBufferDirect(v,null,F,me,T,Z),T.onAfterShadow(i,T,p,v,F,me,Z)}}}else if(H.visible){let X=A(T,H,E,C);T.onBeforeShadow(i,T,p,v,F,X,null),i.renderBufferDirect(v,null,F,X,T,null),T.onAfterShadow(i,T,p,v,F,X,null)}}let L=T.children;for(let F=0,H=L.length;F<H;F++)w(L[F],p,v,E,S,C)}function R(T){T.target.removeEventListener("dispose",R);for(let v in c){let E=c[v],S=T.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}function Dx(i,e){function t(){let D=!1,te=new yt,ce=null,ge=new yt(0,0,0,0);return{setMask:function(Re){ce!==Re&&!D&&(i.colorMask(Re,Re,Re,Re),ce=Re)},setLocked:function(Re){D=Re},setClear:function(Re,Ie,Ye,he,it){it===!0&&(Re*=he,Ie*=he,Ye*=he),te.set(Re,Ie,Ye,he),ge.equals(te)===!1&&(i.clearColor(Re,Ie,Ye,he),ge.copy(te))},reset:function(){D=!1,ce=null,ge.set(-1,0,0,0)}}}function n(){let D=!1,te=!1,ce=null,ge=null,Re=null;return{setReversed:function(Ie){if(te!==Ie){let Ye=e.get("EXT_clip_control");Ie?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),te=Ie;let he=Re;Re=null,this.setClear(he)}},getReversed:function(){return te},setTest:function(Ie){Ie?W(i.DEPTH_TEST):j(i.DEPTH_TEST)},setMask:function(Ie){ce!==Ie&&!D&&(i.depthMask(Ie),ce=Ie)},setFunc:function(Ie){if(te&&(Ie=pd[Ie]),ge!==Ie){switch(Ie){case Fa:i.depthFunc(i.NEVER);break;case Oa:i.depthFunc(i.ALWAYS);break;case Ba:i.depthFunc(i.LESS);break;case yr:i.depthFunc(i.LEQUAL);break;case Ha:i.depthFunc(i.EQUAL);break;case Va:i.depthFunc(i.GEQUAL);break;case Ga:i.depthFunc(i.GREATER);break;case Wa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Ie}},setLocked:function(Ie){D=Ie},setClear:function(Ie){Re!==Ie&&(Re=Ie,te&&(Ie=1-Ie),i.clearDepth(Ie))},reset:function(){D=!1,ce=null,ge=null,Re=null,te=!1}}}function r(){let D=!1,te=null,ce=null,ge=null,Re=null,Ie=null,Ye=null,he=null,it=null;return{setTest:function($e){D||($e?W(i.STENCIL_TEST):j(i.STENCIL_TEST))},setMask:function($e){te!==$e&&!D&&(i.stencilMask($e),te=$e)},setFunc:function($e,Pe,rt){(ce!==$e||ge!==Pe||Re!==rt)&&(i.stencilFunc($e,Pe,rt),ce=$e,ge=Pe,Re=rt)},setOp:function($e,Pe,rt){(Ie!==$e||Ye!==Pe||he!==rt)&&(i.stencilOp($e,Pe,rt),Ie=$e,Ye=Pe,he=rt)},setLocked:function($e){D=$e},setClear:function($e){it!==$e&&(i.clearStencil($e),it=$e)},reset:function(){D=!1,te=null,ce=null,ge=null,Re=null,Ie=null,Ye=null,he=null,it=null}}}let s=new t,o=new n,a=new r,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],b=null,m=!1,x=null,_=null,A=null,w=null,R=null,T=null,p=null,v=new je(0,0,0),E=0,S=!1,C=null,k=null,L=null,F=null,H=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Y=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(Z)[1]),z=Y>=1):Z.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),z=Y>=2);let se=null,me={},ye=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),K=new yt().fromArray(ye),xe=new yt().fromArray(He);function Ne(D,te,ce,ge){let Re=new Uint8Array(4),Ie=i.createTexture();i.bindTexture(D,Ie),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<ce;Ye++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,Re):i.texImage2D(te+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Re);return Ie}let Ve={};Ve[i.TEXTURE_2D]=Ne(i.TEXTURE_2D,i.TEXTURE_2D,1),Ve[i.TEXTURE_CUBE_MAP]=Ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[i.TEXTURE_2D_ARRAY]=Ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ve[i.TEXTURE_3D]=Ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(i.DEPTH_TEST),o.setFunc(yr),V(!1),ne(pc),W(i.CULL_FACE),I(Qi);function W(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function j(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Le(D,te){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===te&&d[i.READ_FRAMEBUFFER]===te?!1:(i.bindFramebuffer(i.FRAMEBUFFER,te),d[i.DRAW_FRAMEBUFFER]=te,d[i.READ_FRAMEBUFFER]=te,!0):d[D]===te?!1:(i.bindFramebuffer(D,te),d[D]=te,!0)}function pe(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function Ae(D,te){let ce=g,ge=!1;if(D){ce=f.get(te),ce===void 0&&(ce=[],f.set(te,ce));let Re=D.textures;if(ce.length!==Re.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let Ie=0,Ye=Re.length;Ie<Ye;Ie++)ce[Ie]=i.COLOR_ATTACHMENT0+Ie;ce.length=Re.length,ge=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,ge=!0);ge&&i.drawBuffers(ce)}function ae(D){return b!==D?(i.useProgram(D),b=D,!0):!1}let G={[Yi]:i.FUNC_ADD,[zu]:i.FUNC_SUBTRACT,[Uu]:i.FUNC_REVERSE_SUBTRACT};G[Fu]=i.MIN,G[Ou]=i.MAX;let ee={[Bu]:i.ZERO,[Hu]:i.ONE,[Vu]:i.SRC_COLOR,[xc]:i.SRC_ALPHA,[Xu]:i.SRC_ALPHA_SATURATE,[qu]:i.DST_COLOR,[Wu]:i.DST_ALPHA,[Gu]:i.ONE_MINUS_SRC_COLOR,[bc]:i.ONE_MINUS_SRC_ALPHA,[Zu]:i.ONE_MINUS_DST_COLOR,[$u]:i.ONE_MINUS_DST_ALPHA,[Qu]:i.CONSTANT_COLOR,[Yu]:i.ONE_MINUS_CONSTANT_COLOR,[Ju]:i.CONSTANT_ALPHA,[Ku]:i.ONE_MINUS_CONSTANT_ALPHA};function I(D,te,ce,ge,Re,Ie,Ye,he,it,$e){if(D===Qi){m===!0&&(j(i.BLEND),m=!1);return}if(m===!1&&(W(i.BLEND),m=!0),D!==Nu){if(D!==x||$e!==S){if((_!==Yi||R!==Yi)&&(i.blendEquation(i.FUNC_ADD),_=Yi,R=Yi),$e)switch(D){case Ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fr:i.blendFunc(i.ONE,i.ONE);break;case mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",D);break}else switch(D){case Ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mc:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gc:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",D);break}A=null,w=null,T=null,p=null,v.set(0,0,0),E=0,x=D,S=$e}return}Re=Re||te,Ie=Ie||ce,Ye=Ye||ge,(te!==_||Re!==R)&&(i.blendEquationSeparate(G[te],G[Re]),_=te,R=Re),(ce!==A||ge!==w||Ie!==T||Ye!==p)&&(i.blendFuncSeparate(ee[ce],ee[ge],ee[Ie],ee[Ye]),A=ce,w=ge,T=Ie,p=Ye),(he.equals(v)===!1||it!==E)&&(i.blendColor(he.r,he.g,he.b,it),v.copy(he),E=it),x=D,S=!1}function O(D,te){D.side===_n?j(i.CULL_FACE):W(i.CULL_FACE);let ce=D.side===Ht;te&&(ce=!ce),V(ce),D.blending===Ur&&D.transparent===!1?I(Qi):I(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let ge=D.stencilWrite;a.setTest(ge),ge&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ue(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):j(i.SAMPLE_ALPHA_TO_COVERAGE)}function V(D){C!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),C=D)}function ne(D){D!==Lu?(W(i.CULL_FACE),D!==k&&(D===pc?i.cullFace(i.BACK):D===ku?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):j(i.CULL_FACE),k=D}function ue(D){D!==L&&(z&&i.lineWidth(D),L=D)}function Ue(D,te,ce){D?(W(i.POLYGON_OFFSET_FILL),(F!==te||H!==ce)&&(F=te,H=ce,o.getReversed()&&(te=-te,ce=-ce),i.polygonOffset(te,ce))):j(i.POLYGON_OFFSET_FILL)}function be(D){D?W(i.SCISSOR_TEST):j(i.SCISSOR_TEST)}function Ce(D){D===void 0&&(D=i.TEXTURE0+X-1),se!==D&&(i.activeTexture(D),se=D)}function N(D,te,ce){ce===void 0&&(se===null?ce=i.TEXTURE0+X-1:ce=se);let ge=me[ce];ge===void 0&&(ge={type:void 0,texture:void 0},me[ce]=ge),(ge.type!==D||ge.texture!==te)&&(se!==ce&&(i.activeTexture(ce),se=ce),i.bindTexture(D,te||Ve[D]),ge.type=D,ge.texture=te)}function gt(){let D=me[se];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function We(){try{i.compressedTexImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function tt(){try{i.compressedTexImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function de(){try{i.texSubImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function bt(){try{i.texSubImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function Ze(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function Qe(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function P(){try{i.texStorage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function y(){try{i.texStorage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function $(){try{i.texImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function le(){try{i.texImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function oe(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function _e(D,te){u[D]!==te&&(i.pixelStorei(D,te),u[D]=te)}function we(D){K.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function ie(D){xe.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),xe.copy(D))}function re(D,te){let ce=c.get(te);ce===void 0&&(ce=new WeakMap,c.set(te,ce));let ge=ce.get(D);ge===void 0&&(ge=i.getUniformBlockIndex(te,D.name),i.uniformBlockBinding(te,ge,ge),ce.set(D,ge))}function Me(D,te,ce){let Re=c.get(te).get(D);l[Re]!==ce&&(i.bindBufferBase(i.UNIFORM_BUFFER,Re,ce),l[Re]=ce)}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},se=null,me={},d={},l={},f=new WeakMap,g=[],b=null,m=!1,x=null,_=null,A=null,w=null,R=null,T=null,p=null,v=new je(0,0,0),E=0,S=!1,C=null,k=null,L=null,F=null,H=null,K.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:W,disable:j,bindFramebuffer:Le,getBoundFramebuffer:pe,drawBuffers:Ae,useProgram:ae,setBlending:I,setMaterial:O,setFlipSided:V,setCullFace:ne,setLineWidth:ue,setPolygonOffset:Ue,setScissorTest:be,activeTexture:Ce,bindTexture:N,unbindTexture:gt,compressedTexImage2D:We,compressedTexImage3D:tt,texImage2D:$,texImage3D:le,pixelStorei:_e,getParameter:oe,updateUBOMapping:re,uniformBlockBinding:Me,texStorage2D:P,texStorage3D:y,texSubImage2D:de,texSubImage3D:bt,compressedTexSubImage2D:Ze,compressedTexSubImage3D:Qe,scissor:we,viewport:ie,reset:Fe}}function Nx(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,b=new FinalizationRegistry(P=>g.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,y){return m?new OffscreenCanvas(P,y):cs("canvas")}function _(P,y,$){let le=1,oe=Qe(P);if((oe.width>$||oe.height>$)&&(le=$/Math.max(oe.width,oe.height)),le<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let _e=Math.floor(le*oe.width),we=Math.floor(le*oe.height);d===void 0&&(d=x(_e,we));let ie=y?x(_e,we):d;return ie.width=_e,ie.height=we,ie.getContext("2d").drawImage(P,0,0,_e,we),Je("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+_e+"x"+we+")."),ie}else return"data"in P&&Je("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),P;return P}function A(P){return P.type===gn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function w(P){i.generateMipmap(P)}function R(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(P,y,$,le,oe,_e=!1){if(P!==null){if(i[P]!==void 0)return i[P];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let we;le&&(we=e.get("EXT_texture_norm16"),we||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=y;if(y===i.RED&&($===i.FLOAT&&(ie=i.R32F),$===i.HALF_FLOAT&&(ie=i.R16F),$===i.UNSIGNED_BYTE&&(ie=i.R8),$===i.UNSIGNED_SHORT&&we&&(ie=we.R16_EXT),$===i.SHORT&&we&&(ie=we.R16_SNORM_EXT)),y===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.R8UI),$===i.UNSIGNED_SHORT&&(ie=i.R16UI),$===i.UNSIGNED_INT&&(ie=i.R32UI),$===i.BYTE&&(ie=i.R8I),$===i.SHORT&&(ie=i.R16I),$===i.INT&&(ie=i.R32I)),y===i.RG&&($===i.FLOAT&&(ie=i.RG32F),$===i.HALF_FLOAT&&(ie=i.RG16F),$===i.UNSIGNED_BYTE&&(ie=i.RG8),$===i.UNSIGNED_SHORT&&we&&(ie=we.RG16_EXT),$===i.SHORT&&we&&(ie=we.RG16_SNORM_EXT)),y===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.RG8UI),$===i.UNSIGNED_SHORT&&(ie=i.RG16UI),$===i.UNSIGNED_INT&&(ie=i.RG32UI),$===i.BYTE&&(ie=i.RG8I),$===i.SHORT&&(ie=i.RG16I),$===i.INT&&(ie=i.RG32I)),y===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),$===i.UNSIGNED_INT&&(ie=i.RGB32UI),$===i.BYTE&&(ie=i.RGB8I),$===i.SHORT&&(ie=i.RGB16I),$===i.INT&&(ie=i.RGB32I)),y===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),$===i.UNSIGNED_INT&&(ie=i.RGBA32UI),$===i.BYTE&&(ie=i.RGBA8I),$===i.SHORT&&(ie=i.RGBA16I),$===i.INT&&(ie=i.RGBA32I)),y===i.RGB&&($===i.UNSIGNED_SHORT&&we&&(ie=we.RGB16_EXT),$===i.SHORT&&we&&(ie=we.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),y===i.RGBA){let re=_e?ls:ht.getTransfer(oe);$===i.FLOAT&&(ie=i.RGBA32F),$===i.HALF_FLOAT&&(ie=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ie=re===pt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&we&&(ie=we.RGBA16_EXT),$===i.SHORT&&we&&(ie=we.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function p(P,y){let $;return P?y===null||y===Ln||y===Ki?$=i.DEPTH24_STENCIL8:y===gn?$=i.DEPTH32F_STENCIL8:y===Or&&($=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ln||y===Ki?$=i.DEPTH_COMPONENT24:y===gn?$=i.DEPTH_COMPONENT32F:y===Or&&($=i.DEPTH_COMPONENT16),$}function v(P,y){return A(P)===!0||P.isFramebufferTexture&&P.minFilter!==Et&&P.minFilter!==jt?Math.log2(Math.max(y.width,y.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?y.mipmaps.length:1}function E(P){let y=new WeakRef(P);n.get(P).__ref=y,g.add(y),b.register(P,y,y)}function S(P){let y=n.get(P).__ref;y!==void 0&&(g.delete(y),b.unregister(y))}function C(P){L(P.target)}function k(P){F(P.target)}function L(P){P.removeEventListener("dispose",C),S(P),X(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function F(P){P.removeEventListener("dispose",k),S(P),Y(P)}function H(){for(let P of g){let y=P.deref();y!==void 0&&(y.isRenderTarget===!0?F(y):L(y))}g.clear(),u.clear()}function X(P){let y=n.get(P);if(y.__webglInit===void 0)return;let $=P.source,le=f.get($);if(le){let oe=le[y.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&z(P),Object.keys(le).length===0&&f.delete($)}n.remove(P)}function z(P){let y=n.get(P);i.deleteTexture(y.__webglTexture);let $=P.source,le=f.get($);delete le[y.__cacheKey],o.memory.textures--}function Y(P){let y=n.get(P);y.__depthDisposeCallback&&y.__depthDisposeCallback();let $=P.depthTexture;if($&&$.renderTarget===P&&L($),P.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(y.__webglFramebuffer[oe]))for(let _e=0;_e<y.__webglFramebuffer[oe].length;_e++)i.deleteFramebuffer(y.__webglFramebuffer[oe][_e]);else i.deleteFramebuffer(y.__webglFramebuffer[oe]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[oe])}else{if(Array.isArray(y.__webglFramebuffer))for(let oe=0;oe<y.__webglFramebuffer.length;oe++)i.deleteFramebuffer(y.__webglFramebuffer[oe]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let oe=0;oe<y.__webglColorRenderbuffer.length;oe++)y.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[oe]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let le=P.textures;for(let oe=0,_e=le.length;oe<_e;oe++){let we=n.get(le[oe]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),o.memory.textures--),n.remove(le[oe])}n.remove(P)}let Z=0;function se(){Z=0}function me(){return Z}function ye(P){Z=P}function He(){let P=Z;return P>=r.maxTextures&&Je("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),Z+=1,P}function K(P){let y=[];return y.push(P.wrapS),y.push(P.wrapT),y.push(P.wrapR||0),y.push(P.magFilter),y.push(P.minFilter),y.push(P.anisotropy),y.push(P.internalFormat),y.push(P.format),y.push(P.type),y.push(P.generateMipmaps),y.push(P.mipmapsAutoUpdate),y.push(P.premultiplyAlpha),y.push(P.flipY),y.push(P.unpackAlignment),y.push(P.colorSpace),y.join()}function xe(P,y){let $=n.get(P);if(P.isVideoTexture&&bt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&$.__version!==P.version){let le=P.image;if(le===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{I($,P,y);return}}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+y)}function Ne(P,y){let $=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){I($,P,y);return}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+y)}function Ve(P,y){let $=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){I($,P,y);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+y)}function W(P,y){let $=n.get(P);if(P.version>0&&$.__version!==P.version){O($,P,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+y)}let j={[Vi]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[$a]:i.MIRRORED_REPEAT},Le={[Et]:i.NEAREST,[vo]:i.NEAREST_MIPMAP_NEAREST,[Ec]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[td]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},pe={[sd]:i.NEVER,[Nc]:i.ALWAYS,[ad]:i.LESS,[kc]:i.LEQUAL,[od]:i.EQUAL,[Dc]:i.GEQUAL,[ld]:i.GREATER,[cd]:i.NOTEQUAL};function Ae(P,y){let $=y.magFilter,le=y.minFilter;if(y.type===gn&&y.format!==Bn&&y.format!==Xn&&e.has("OES_texture_float_linear")===!1&&(($!==Et||le!==Et&&le!==vo)&&vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=Et,le=le!==Et&&le!==jt&&y.mipmaps.length>0?vo:Et),i.texParameteri(P,i.TEXTURE_WRAP_S,j[y.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,j[y.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,j[y.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Le[$]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Le[le]),y.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,pe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Et||y.minFilter!==Ec&&y.minFilter!==Ji||y.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ae(P,y){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,y.addEventListener("dispose",C),E(y));let le=y.source,oe=f.get(le);oe===void 0&&(oe={},f.set(le,oe));let _e=K(y);if(_e!==P.__cacheKey){oe[_e]===void 0&&(oe[_e]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),oe[_e].usedTimes++;let we=oe[P.__cacheKey];we!==void 0&&(oe[P.__cacheKey].usedTimes--,we.usedTimes===0&&z(y)),P.__cacheKey=_e,P.__webglTexture=oe[_e].texture}return $}function G(P,y,$){return Math.floor(Math.floor(P/$)/y)}function ee(P,y,$,le){let _e=P.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,$,le,y.data);else{_e.sort((Fe,D)=>Fe.start-D.start);let we=0;for(let Fe=1;Fe<_e.length;Fe++){let D=_e[we],te=_e[Fe],ce=D.start+D.count,ge=G(te.start,y.width,4),Re=G(D.start,y.width,4);te.start<=ce+1&&ge===Re&&G(te.start+te.count-1,y.width,4)===ge?D.count=Math.max(D.count,te.start+te.count-D.start):(++we,_e[we]=te)}_e.length=we+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Fe=0,D=_e.length;Fe<D;Fe++){let te=_e[Fe],ce=Math.floor(te.start/4),ge=Math.ceil(te.count/4),Re=ce%y.width,Ie=Math.floor(ce/y.width),Ye=ge,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(i.TEXTURE_2D,0,Re,Ie,Ye,he,$,le,y.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function I(P,y,$){let le=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(le=i.TEXTURE_3D);let oe=ae(P,y),_e=y.source;t.bindTexture(le,P.__webglTexture,i.TEXTURE0+$);let we=n.get(_e);if(_e.version!==we.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let he=ht.getPrimaries(ht.workingColorSpace),it=y.colorSpace===Nn?null:ht.getPrimaries(y.colorSpace),$e=y.colorSpace===Nn||he===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let re=_(y.image,!1,r.maxTextureSize);re=Ze(y,re);let Me=s.convert(y.format,y.colorSpace),Fe=s.convert(y.type),D=T(y.internalFormat,Me,Fe,y.normalized,y.colorSpace,y.isVideoTexture);Ae(le,y);let te,ce=y.mipmaps,ge=y.isVideoTexture!==!0,Re=we.__version===void 0||oe===!0,Ie=_e.dataReady,Ye=v(y,re);if(y.isDepthTexture)D=p(y.format===Xn,y.type),Re&&(ge?t.texStorage2D(i.TEXTURE_2D,1,D,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,D,re.width,re.height,0,Me,Fe,null));else if(y.isDataTexture)if(ce.length>0){ge&&Re&&t.texStorage2D(i.TEXTURE_2D,Ye,D,ce[0].width,ce[0].height);for(let he=0,it=ce.length;he<it;he++)te=ce[he],ge?Ie&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,te.width,te.height,Me,Fe,te.data):t.texImage2D(i.TEXTURE_2D,he,D,te.width,te.height,0,Me,Fe,te.data);y.generateMipmaps=!1}else ge?(Re&&t.texStorage2D(i.TEXTURE_2D,Ye,D,re.width,re.height),Ie&&ee(y,re,Me,Fe)):t.texImage2D(i.TEXTURE_2D,0,D,re.width,re.height,0,Me,Fe,re.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ge&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,D,ce[0].width,ce[0].height,re.depth);for(let he=0,it=ce.length;he<it;he++)if(te=ce[he],y.format!==Dn)if(Me!==null)if(ge){if(Ie)if(y.layerUpdates.size>0){let $e=Gc(te.width,te.height,y.format,y.type);for(let Pe of y.layerUpdates){let rt=te.data.subarray(Pe*$e/te.data.BYTES_PER_ELEMENT,(Pe+1)*$e/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Pe,te.width,te.height,1,Me,rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,te.width,te.height,re.depth,Me,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,D,te.width,te.height,re.depth,0,te.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,te.width,te.height,re.depth,Me,Fe,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,D,te.width,te.height,re.depth,0,Me,Fe,te.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ge&&Re&&t.texStorage2D(i.TEXTURE_2D,Ye,D,ce[0].width,ce[0].height);for(let he=0,it=ce.length;he<it;he++)te=ce[he],y.format!==Dn?Me!==null?ge?Ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,te.width,te.height,Me,te.data):t.compressedTexImage2D(i.TEXTURE_2D,he,D,te.width,te.height,0,te.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Ie&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,te.width,te.height,Me,Fe,te.data):t.texImage2D(i.TEXTURE_2D,he,D,te.width,te.height,0,Me,Fe,te.data)}else if(y.isDataArrayTexture)if(ge){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,D,re.width,re.height,re.depth),Ie)if(y.layerUpdates.size>0){let he=Gc(re.width,re.height,y.format,y.type);for(let it of y.layerUpdates){let $e=re.data.subarray(it*he/re.data.BYTES_PER_ELEMENT,(it+1)*he/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,re.width,re.height,1,Me,Fe,$e)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Me,Fe,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,re.width,re.height,re.depth,0,Me,Fe,re.data);else if(y.isData3DTexture)ge?(Re&&t.texStorage3D(i.TEXTURE_3D,Ye,D,re.width,re.height,re.depth),Ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Me,Fe,re.data)):t.texImage3D(i.TEXTURE_3D,0,D,re.width,re.height,re.depth,0,Me,Fe,re.data);else if(y.isFramebufferTexture){if(Re)if(ge)t.texStorage2D(i.TEXTURE_2D,Ye,D,re.width,re.height);else{let he=re.width,it=re.height;for(let $e=0;$e<Ye;$e++)t.texImage2D(i.TEXTURE_2D,$e,D,he,it,0,Me,Fe,null),he>>=1,it>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let he=i.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==he){he.appendChild(re),u.add(y),he.onpaint=rt=>{let Ct=rt.changedElements;for(let Mn of u)Ct.includes(Mn.image)&&(Mn.needsUpdate=!0)},he.requestPaint();return}let it;try{it=he.getElementImageDefaultSize(re)}catch(rt){if(rt.name!=="InvalidStateError")throw rt;he.requestPaint();return}let $e=Math.ceil(it.width),Pe=Math.ceil(it.height);if($e===0||Pe===0)return;(Re||P.__width!==$e||P.__height!==Pe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$e,Pe,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=$e,P.__height=Pe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,re,{width:$e,height:Pe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ce.length>0){if(ge&&Re){let he=Qe(ce[0]);t.texStorage2D(i.TEXTURE_2D,Ye,D,he.width,he.height)}for(let he=0,it=ce.length;he<it;he++)te=ce[he],ge?Ie&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Me,Fe,te):t.texImage2D(i.TEXTURE_2D,he,D,Me,Fe,te);y.generateMipmaps=!1}else if(ge){if(Re){let he=Qe(re);t.texStorage2D(i.TEXTURE_2D,Ye,D,he.width,he.height)}Ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Fe,re)}else t.texImage2D(i.TEXTURE_2D,0,D,Me,Fe,re);A(y)&&y.mipmapsAutoUpdate===!0&&w(le),we.__version=_e.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function O(P,y,$){if(y.image.length!==6)return;let le=ae(P,y),oe=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+$);let _e=n.get(oe);if(oe.version!==_e.__version||le===!0){t.activeTexture(i.TEXTURE0+$);let we=ht.getPrimaries(ht.workingColorSpace),ie=y.colorSpace===Nn?null:ht.getPrimaries(y.colorSpace),re=y.colorSpace===Nn||we===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Me=y.isCompressedTexture||y.image[0].isCompressedTexture,Fe=y.image[0]&&y.image[0].isDataTexture,D=[];for(let Pe=0;Pe<6;Pe++)!Me&&!Fe?D[Pe]=_(y.image[Pe],!0,r.maxCubemapSize):D[Pe]=Fe?y.image[Pe].image:y.image[Pe],D[Pe]=Ze(y,D[Pe]);let te=D[0],ce=s.convert(y.format,y.colorSpace),ge=s.convert(y.type),Re=T(y.internalFormat,ce,ge,y.normalized,y.colorSpace),Ie=y.isVideoTexture!==!0,Ye=_e.__version===void 0||le===!0,he=oe.dataReady,it=v(y,te);Ae(i.TEXTURE_CUBE_MAP,y);let $e;if(y.isDepthTexture){if(Re=p(y.format===Xn,y.type),Ye)if(Ie)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Re,te.width,te.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Re,te.width,te.height,0,ce,ge,null)}else if(Me){Ie&&Ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,it,Re,te.width,te.height);for(let Pe=0;Pe<6;Pe++){$e=D[Pe].mipmaps;for(let rt=0;rt<$e.length;rt++){let Ct=$e[rt];y.format!==Dn?ce!==null?Ie?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,rt,0,0,Ct.width,Ct.height,ce,Ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,rt,Re,Ct.width,Ct.height,0,Ct.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,rt,0,0,Ct.width,Ct.height,ce,ge,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,rt,Re,Ct.width,Ct.height,0,ce,ge,Ct.data)}}}else{if($e=y.mipmaps,Ie&&Ye){$e.length>0&&it++;let Pe=Qe(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,it,Re,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(Fe){Ie?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,D[Pe].width,D[Pe].height,ce,ge,D[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Re,D[Pe].width,D[Pe].height,0,ce,ge,D[Pe].data);for(let rt=0;rt<$e.length;rt++){let Mn=$e[rt].image[Pe].image;Ie?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,rt+1,0,0,Mn.width,Mn.height,ce,ge,Mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,rt+1,Re,Mn.width,Mn.height,0,ce,ge,Mn.data)}}else{Ie?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,ce,ge,D[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Re,ce,ge,D[Pe]);for(let rt=0;rt<$e.length;rt++){let Ct=$e[rt];Ie?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,rt+1,0,0,ce,ge,Ct.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,rt+1,Re,ce,ge,Ct.image[Pe])}}}A(y)&&y.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),_e.__version=oe.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function V(P,y,$,le,oe,_e){let we=s.convert($.format,$.colorSpace),ie=s.convert($.type),re=T($.internalFormat,we,ie,$.normalized,$.colorSpace),Me=n.get(y),Fe=n.get($);if(Fe.__renderTarget=y,!Me.__hasExternalTextures){let D=Math.max(1,y.width>>_e),te=Math.max(1,y.height>>_e);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,_e,re,D,te,y.depth,0,we,ie,null):t.texImage2D(oe,_e,re,D,te,0,we,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),de(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,oe,Fe.__webglTexture,0,tt(y)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,oe,Fe.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(P,y,$){if(i.bindRenderbuffer(i.RENDERBUFFER,P),y.depthBuffer){let le=y.depthTexture,oe=le&&le.isDepthTexture?le.type:null,_e=p(y.stencilBuffer,oe),we=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt(y),_e,y.width,y.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt(y),_e,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,_e,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,P)}else{let le=y.textures;for(let oe=0;oe<le.length;oe++){let _e=le[oe],we=s.convert(_e.format,_e.colorSpace),ie=s.convert(_e.type),re=T(_e.internalFormat,we,ie,_e.normalized,_e.colorSpace);de(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt(y),re,y.width,y.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt(y),re,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,re,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(P,y,$){let le=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=n.get(y.depthTexture);oe.__renderTarget=y;let _e=le?y.depthTexture.image[0]:y.depthTexture.image;(!oe.__webglTexture||_e.width!==y.width||_e.height!==y.height)&&(_e.width=y.width,_e.height=y.height,y.depthTexture.needsUpdate=!0),le?W(y.depthTexture,0):xe(y.depthTexture,0);let we=oe.__webglTexture,ie=tt(y),re=le?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Me=y.depthTexture.format===Xn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Bn)de(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,re,we,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Me,re,we,0);else if(y.depthTexture.format===Xn)de(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,re,we,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Me,re,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ue(P){let y=n.get(P),$=P.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==P.depthTexture){let le=P.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),le){let oe=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,le.removeEventListener("dispose",oe)};le.addEventListener("dispose",oe),y.__depthDisposeCallback=oe}y.__boundDepthTexture=le}if(P.depthTexture&&!y.__autoAllocateDepthBuffer)if($)for(let le=0;le<6;le++)ue(y.__webglFramebuffer[le],P,le);else P.texture.mipmaps.length>0?ue(y.__webglFramebuffer[0],P,0):ue(y.__webglFramebuffer,P,0);else if($){y.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[le]),y.__webglDepthbuffer[le]===void 0)y.__webglDepthbuffer[le]=i.createRenderbuffer(),ne(y.__webglDepthbuffer[le],P,!1);else{let oe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=y.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,_e)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ne(y.__webglDepthbuffer,P,!1);else{let oe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(P,y,$){let le=n.get(P);y!==void 0&&V(le.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Ue(P)}function Ce(P){let y=P.texture,$=n.get(P),le=n.get(y);P.addEventListener("dispose",k),E(P);let oe=P.textures,_e=P.isWebGLCubeRenderTarget===!0,we=oe.length>1;if(we||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=y.version,o.memory.textures++),_e){$.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(y.mipmaps.length>0){$.__webglFramebuffer[ie]=[];for(let re=0;re<y.mipmaps.length;re++)$.__webglFramebuffer[ie][re]=i.createFramebuffer()}else $.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(y.mipmaps.length>0){$.__webglFramebuffer=[];for(let ie=0;ie<y.mipmaps.length;ie++)$.__webglFramebuffer[ie]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(we)for(let ie=0,re=oe.length;ie<re;ie++){let Me=n.get(oe[ie]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&de(P)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ie=0;ie<oe.length;ie++){let re=oe[ie];$.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[ie]);let Me=s.convert(re.format,re.colorSpace),Fe=s.convert(re.type),D=T(re.internalFormat,Me,Fe,re.normalized,re.colorSpace,P.isXRRenderTarget===!0),te=tt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,D,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,$.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),ne($.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),Ae(i.TEXTURE_CUBE_MAP,y);for(let ie=0;ie<6;ie++)if(y.mipmaps.length>0)for(let re=0;re<y.mipmaps.length;re++)V($.__webglFramebuffer[ie][re],P,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,re);else V($.__webglFramebuffer[ie],P,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);A(y)?w(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(we){for(let ie=0,re=oe.length;ie<re;ie++){let Me=oe[ie],Fe=n.get(Me),D=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(D=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Fe.__webglTexture),Ae(D,Me),V($.__webglFramebuffer,P,Me,i.COLOR_ATTACHMENT0+ie,D,0),A(Me)&&w(D)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ie=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,le.__webglTexture),Ae(ie,y),y.mipmaps.length>0)for(let re=0;re<y.mipmaps.length;re++)V($.__webglFramebuffer[re],P,y,i.COLOR_ATTACHMENT0,ie,re);else V($.__webglFramebuffer,P,y,i.COLOR_ATTACHMENT0,ie,0);A(y)?w(ie):y.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Ue(P)}function N(P){let y=P.textures;for(let $=0,le=y.length;$<le;$++){let oe=y[$];if(A(oe)&&oe.mipmapsAutoUpdate===!0){let _e=R(P),we=n.get(oe).__webglTexture;t.bindTexture(_e,we),w(_e),t.unbindTexture()}}}let gt=[];function We(P){if(P.samples>0){if(de(P)===!1){let y=P.textures,$=P.width,le=P.height,oe=i.COLOR_BUFFER_BIT,_e=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(P),ie=y.length>1;if(ie)for(let Me=0;Me<y.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Me=0;Me<y.length;Me++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Me]);let Fe=n.get(y[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,$,le,0,0,$,le,oe,i.NEAREST),l===!0&&(gt.length=0,gt.push(i.COLOR_ATTACHMENT0+Me),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&gt.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Me=0;Me<y.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,we.__webglColorRenderbuffer[Me]);let Fe=n.get(y[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function tt(P){return Math.min(r.maxSamples,P.samples)}function de(P){let y=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function bt(P){let y=o.render.frame;h.get(P)!==y&&(h.set(P,y),P.update())}function Ze(P,y){let $=P.colorSpace,le=P.format,oe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||$!==os&&$!==Nn&&(ht.getTransfer($)===pt?(le!==Dn||oe!==an)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",$)),y}function Qe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=He,this.resetTextureUnits=se,this.getTextureUnits=me,this.setTextureUnits=ye,this.setTexture2D=xe,this.setTexture2DArray=Ne,this.setTexture3D=Ve,this.setTextureCube=W,this.rebindTextures=be,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=V,this.useMultisampledRTT=de,this.dispose=H}function zx(i,e){function t(n,r=Nn){let s,o=ht.getTransfer(r);if(n===an)return i.UNSIGNED_BYTE;if(n===yo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ic)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ac)return i.BYTE;if(n===Rc)return i.SHORT;if(n===Or)return i.UNSIGNED_SHORT;if(n===_o)return i.INT;if(n===Ln)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===Pc)return i.ALPHA;if(n===Lc)return i.RGB;if(n===Dn)return i.RGBA;if(n===Bn)return i.DEPTH_COMPONENT;if(n===Xn)return i.DEPTH_STENCIL;if(n===wo)return i.RED;if(n===So)return i.RED_INTEGER;if(n===Ii)return i.RG;if(n===To)return i.RG_INTEGER;if(n===Eo)return i.RGBA_INTEGER;if(n===Vs||n===Gs||n===Ws||n===$s)if(o===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Vs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Gs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ws)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$s)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Vs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Gs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ws)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$s)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ao||n===Ro||n===Co||n===Io)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ao)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ro)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Co)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Io)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Po||n===Lo||n===ko||n===Do||n===No||n===qs||n===zo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Po||n===Lo)return o===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ko)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Do)return s.COMPRESSED_R11_EAC;if(n===No)return s.COMPRESSED_SIGNED_R11_EAC;if(n===qs)return s.COMPRESSED_RG11_EAC;if(n===zo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Uo||n===Fo||n===Oo||n===Bo||n===Ho||n===Vo||n===Go||n===Wo||n===$o||n===qo||n===Zo||n===Xo||n===Qo||n===Yo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Uo)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fo)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oo)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bo)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ho)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vo)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Go)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wo)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$o)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qo)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zo)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xo)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qo)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yo)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jo||n===Ko||n===jo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Jo)return o===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ko)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===el||n===tl||n===Zs||n===nl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===el)return s.COMPRESSED_RED_RGTC1_EXT;if(n===tl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zs)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ux=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fx=`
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

}`,jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new vs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new qn({vertexShader:Ux,fragmentShader:Fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eh=class extends Hn{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,b=typeof XRWebGLBinding<"u",m=new jc,x={},_=t.getContextAttributes(),A=null,w=null,R=[],T=[],p=new ve,v=null,E=null,S=new Xt;S.viewport=new yt;let C=new Xt;C.viewport=new yt;let k=[S,C],L=new xo,F=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let xe=R[K];return xe===void 0&&(xe=new Er,R[K]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(K){let xe=R[K];return xe===void 0&&(xe=new Er,R[K]=xe),xe.getGripSpace()},this.getHand=function(K){let xe=R[K];return xe===void 0&&(xe=new Er,R[K]=xe),xe.getHandSpace()};function X(K){let xe=T.indexOf(K.inputSource);if(xe===-1)return;let Ne=R[xe];Ne!==void 0&&(Ne.update(K.inputSource,K.frame,c||o),Ne.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",Y);for(let K=0;K<R.length;K++){let xe=T[K];xe!==null&&(T[K]=null,R[K].disconnect(xe))}F=null,H=null,m.reset();for(let K in x)delete x[K];if(e.setRenderTarget(A),f=null,d=null,u=null,r=null,w=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(p.width,p.height,!1),E!==null){let K=E.camera;K.fov=E.fov,K.zoom=E.zoom,K.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",z),r.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(p),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,Ve=null,W=null;_.depth&&(W=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=_.stencil?Xn:Bn,Ve=_.stencil?Ki:Ln);let j={colorFormat:t.RGBA8,depthFormat:W,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(j),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new fn(d.textureWidth,d.textureHeight,{format:Dn,type:an,depthTexture:new ci(d.textureWidth,d.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ne={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,Ne),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new fn(f.framebufferWidth,f.framebufferHeight,{format:Dn,type:an,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),He.setContext(r),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(K){for(let xe=0;xe<K.removed.length;xe++){let Ne=K.removed[xe],Ve=T.indexOf(Ne);Ve>=0&&(T[Ve]=null,R[Ve].disconnect(Ne))}for(let xe=0;xe<K.added.length;xe++){let Ne=K.added[xe],Ve=T.indexOf(Ne);if(Ve===-1){for(let j=0;j<R.length;j++)if(j>=T.length){T.push(Ne),Ve=j;break}else if(T[j]===null){T[j]=Ne,Ve=j;break}if(Ve===-1)break}let W=R[Ve];W&&W.connect(Ne)}}function Z(K,xe){xe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(xe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let xe=K.near,Ne=K.far;m.texture!==null&&(m.depthNear>0&&(xe=m.depthNear),m.depthFar>0&&(Ne=m.depthFar)),L.near=C.near=S.near=xe,L.far=C.far=S.far=Ne,(F!==L.near||H!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,H=L.far),L.layers.mask=K.layers.mask|6,S.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;let Ve=K.parent,W=L.cameras;Z(L,Ve);for(let j=0;j<W.length;j++)Z(W[j],Ve);L.projectionMatrix.copy(S.projectionMatrix),L.projectionMatrixInverse.copy(S.projectionMatrixInverse),E===null&&K.isPerspectiveCamera&&(E={camera:K,fov:K.fov,zoom:K.zoom}),se(K,L,Ve)};function se(K,xe,Ne){Ne===null?K.matrix.copy(xe.matrixWorld):(K.matrix.copy(Ne.matrixWorld),K.matrix.invert(),K.matrix.multiply(xe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(xe.projectionMatrix),K.projectionMatrixInverse.copy(xe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Za*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(K){return x[K]};let me=null;function ye(K,xe){if(h=xe.getViewerPose(c||o),g=xe,h!==null){let Ne=h.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let Ve=!1;Ne.length!==L.cameras.length&&(L.cameras.length=0,Ve=!0);for(let pe=0;pe<Ne.length;pe++){let Ae=Ne[pe],ae=null;if(f!==null)ae=f.getViewport(Ae);else{let ee=u.getViewSubImage(d,Ae);ae=ee.viewport,pe===0&&(e.setRenderTargetTextures(w,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(w))}let G=k[pe];G===void 0&&(G=new Xt,G.layers.enable(pe),G.viewport=new yt,k[pe]=G),G.matrix.fromArray(Ae.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(Ae.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(ae.x,ae.y,ae.width,ae.height),pe===0&&(L.matrix.copy(G.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ve===!0&&L.cameras.push(G)}let W=r.enabledFeatures;if(W&&W.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let pe=u.getDepthInformation(Ne[0]);pe&&pe.isValid&&pe.texture&&m.init(pe,r.renderState)}if(W&&W.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let pe=0;pe<Ne.length;pe++){let Ae=Ne[pe].camera;if(Ae){let ae=x[Ae];ae||(ae=new vs,x[Ae]=ae);let G=u.getCameraImage(Ae);ae.sourceTexture=G}}}}for(let Ne=0;Ne<R.length;Ne++){let Ve=T[Ne],W=R[Ne];Ve!==null&&W!==void 0&&W.update(Ve,xe,c||o)}me&&me(K,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),g=null}let He=new Wd;He.setAnimationLoop(ye),this.setAnimationLoop=function(K){me=K},this.dispose=function(){}}},Ox=new mt,ef=new et;ef.set(-1,0,0,0,1,0,0,0,1);function Bx(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Bc(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function r(m,x,_,A,w){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(m,x):x.isMeshLambertMaterial?(s(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(m,x),u(m,x)):x.isMeshPhongMaterial?(s(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(m,x),d(m,x),x.isMeshPhysicalMaterial&&f(m,x,w)):x.isMeshMatcapMaterial?(s(m,x),g(m,x)):x.isMeshDepthMaterial?s(m,x):x.isMeshDistanceMaterial?(s(m,x),b(m,x)):x.isMeshNormalMaterial?s(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,_,A):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Ht&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Ht&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let _=e.get(x),A=_.envMap,w=_.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Ox.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ef),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,_,A){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*_,m.scale.value=A*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,_){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Ht&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function b(m,x){let _=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Hx(i,e,t,n){let r={},s={};function o(_,A){let w=A.program;n.uniformBlockBinding(_,w,r[_.id])}function a(_,A){let w=r[_.id];w===void 0&&(g(_),w=l(_),r[_.id]=w,_.addEventListener("dispose",m));let R=A.program;n.updateUBOMapping(_,R);let T=e.render.frame;s[_.id]!==T&&(c(_),s[_.id]=T)}function l(_){let A=i.createBuffer(),w=_.__size,R=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,w,R),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(_){let A=r[_.id],w=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let T=0,p=w.length;T<p;T++){let v=w[T];if(Array.isArray(v))for(let E=0,S=v.length;E<S;E++)h(v[E],T,E,R);else h(v,T,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,A,w,R){if(d(_,A,w,R)===!0){let T=_.__offset,p=_.value;if(Array.isArray(p)){let v=0;for(let E=0;E<p.length;E++){let S=p[E],C=b(S,!0);u(S,_.__data,v),v+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,_.__data)}}function u(_,A,w){typeof _=="number"||typeof _=="boolean"?A[w]=_:_.isMatrix3?(A[w]=_.elements[0],A[w+1]=_.elements[1],A[w+2]=_.elements[2],A[w+3]=0,A[w+4]=_.elements[3],A[w+5]=_.elements[4],A[w+6]=_.elements[5],A[w+7]=0,A[w+8]=_.elements[6],A[w+9]=_.elements[7],A[w+10]=_.elements[8],A[w+11]=0):ArrayBuffer.isView(_)?A.set(_.subarray(0,A.length-w),w):_.toArray(A,w)}function d(_,A,w,R){let T=_.value,p=A+"_"+w;if(Array.isArray(T)){R[p]===void 0&&(R[p]=[]);let v=R[p],E=!1;for(let S=0;S<T.length;S++)f(T[S],v,S)===!0&&(E=!0);return E}return f(T,R,p)}function f(_,A,w){if(A[w]===void 0)return typeof _=="number"||typeof _=="boolean"?A[w]=_:ArrayBuffer.isView(_)?A[w]=_.slice():A[w]=_.clone(),!0;{let R=A[w];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return A[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function g(_){let A=_.uniforms,w=0,R=16;for(let p=0,v=A.length;p<v;p++){let E=Array.isArray(A[p])?A[p]:[A[p]];for(let S=0,C=E.length;S<C;S++){let k=E[S],L=Array.isArray(k.value)?k.value:[k.value],F=Array.isArray(A[p])||Array.isArray(k.value),H=w;for(let z=0,Y=L.length;z<Y;z++){let Z=L[z],se=b(Z,F),me=w%R,ye=me%se.boundary,He=me+ye;w+=ye,He!==0&&R-He<se.storage&&(w+=R-He),z===0&&(H=w),w+=se.storage}let X=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new X((w-H)/Float32Array.BYTES_PER_ELEMENT),k.__offset=H}}let T=w%R;return T>0&&(w+=R-T),_.__size=w,_.__cache={},this}function b(_,A){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=16,w.storage=48):_.isMatrix4?(w.boundary=16,w.storage=64):_.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",_),A===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(_){let A=_.target;A.removeEventListener("dispose",m),i.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function x(){for(let _ in r)i.deleteBuffer(r[_]);r={},s={}}return{bind:o,update:a,dispose:x}}var Vx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qn=null;function Gx(){return Qn===null&&(Qn=new ps(Vx,16,16,Ii,kn),Qn.name="DFG_LUT",Qn.minFilter=jt,Qn.magFilter=jt,Qn.wrapS=On,Qn.wrapT=On,Qn.generateMipmaps=!1,Qn.needsUpdate=!0),Qn}var ll=class{constructor(e={}){let{canvas:t=ud(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=an}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let b=f,m=new Set([Eo,To,So]),x=new Set([an,Ln,Or,Ki,yo,Mo]),_=new Uint32Array(4),A=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,T=null,p=[],v=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1,k=null,L=null,F=null,H=null;this._outputColorSpace=Ot;let X=0,z=0,Y=null,Z=-1,se=null,me=new yt,ye=new yt,He=null,K=new je(0),xe=0,Ne=t.width,Ve=t.height,W=1,j=null,Le=null,pe=new yt(0,0,Ne,Ve),Ae=new yt(0,0,Ne,Ve),ae=!1,G=new wi,ee=new Ja,I=!1,O=!1,V=new mt,ne=new B,ue=new yt,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Ce(){return Y===null?W:1}let N=n;function gt(M,U){return t.getContext(M,U)}let We,tt,de,bt,Ze,Qe,P,y,$,le,oe,_e,we,ie,re,Me,Fe,D,te,ce,ge,Re,Ie;try{let M={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),N===null){let U="webgl2";if(N=gt(U,M),N===null)throw gt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(M){throw t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),Xe("WebGLRenderer: "+M.message),M}function Ye(){We=new e1(N),We.init(),ge=new zx(N,We),tt=new Gg(N,We,e,ge),de=new Dx(N,We),tt.reversedDepthBuffer&&d&&de.buffers.depth.setReversed(!0),L=N.createFramebuffer(),F=N.createFramebuffer(),H=N.createFramebuffer(),bt=new i1(N),Ze=new _x,Qe=new Nx(N,We,de,Ze,tt,ge,bt),P=new jg(S),y=new n0(N),Re=new Hg(N,y),$=new t1(N,y,bt,Re),le=new s1(N,$,y,Re,bt),D=new r1(N,tt,Qe),re=new Wg(Ze),oe=new vx(S,P,We,tt,Re,re),_e=new Bx(S,Ze),we=new Mx,ie=new Rx(We),Fe=new Bg(S,P,de,le,g,l),Me=new kx(S,le,tt),Ie=new Hx(N,bt,tt,de),te=new Vg(N,We,bt),ce=new n1(N,We,bt),bt.programs=oe.programs,S.capabilities=tt,S.extensions=We,S.properties=Ze,S.renderLists=we,S.shadowMap=Me,S.state=de,S.info=bt}b!==an&&(E=new o1(b,t.width,t.height,a,r,s));let he=new eh(S,N);this.xr=he,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let M=We.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=We.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(M){M===void 0||M===W||(W=M,this.setSize(Ne,Ve,!1))},this.getSize=function(M){return M.set(Ne,Ve)},this.setSize=function(M,U,J=!0){if(he.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=M,Ve=U,t.width=Math.floor(M*W),t.height=Math.floor(U*W),J===!0&&(t.style.width=M+"px",t.style.height=U+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(Ne*W,Ve*W).floor()},this.setDrawingBufferSize=function(M,U,J){Ne=M,Ve=U,W=J,t.width=Math.floor(M*J),t.height=Math.floor(U*J),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,M,U)},this.setEffects=function(M){if(b===an){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let U=0;U<M.length;U++)if(M[U].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(me)},this.getViewport=function(M){return M.copy(pe)},this.setViewport=function(M,U,J,q){M.isVector4?pe.set(M.x,M.y,M.z,M.w):pe.set(M,U,J,q),de.viewport(me.copy(pe).multiplyScalar(Ce()).round())},this.getScissor=function(M){return M.copy(Ae)},this.setScissor=function(M,U,J,q){M.isVector4?Ae.set(M.x,M.y,M.z,M.w):Ae.set(M,U,J,q),de.scissor(ye.copy(Ae).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(M){de.setScissorTest(ae=M)},this.setOpaqueSort=function(M){j=M},this.setTransparentSort=function(M){Le=M},this.getClearColor=function(M){return M.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,J=!0){let q=0;if(M){let Q=!1;if(Y!==null){let Se=Y.texture.format;Q=m.has(Se)}if(Q){let Se=Y.texture.type,Oe=x.has(Se),Te=Fe.getClearColor(),De=Fe.getClearAlpha(),qe=Te.r,Ke=Te.g,ct=Te.b;Oe?(_[0]=qe,_[1]=Ke,_[2]=ct,_[3]=De,N.clearBufferuiv(N.COLOR,0,_)):(A[0]=qe,A[1]=Ke,A[2]=ct,A[3]=De,N.clearBufferiv(N.COLOR,0,A))}else q|=N.COLOR_BUFFER_BIT}U&&(q|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&N.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),k=M},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),E!==null&&E.dispose(),Fe.dispose(),we.dispose(),ie.dispose(),Qe.dispose(),Ze.dispose(),P.dispose(),le.dispose(),$.dispose(),Re.dispose(),Ie.dispose(),oe.dispose(),he.dispose(),he.removeEventListener("sessionstart",gh),he.removeEventListener("sessionend",xh),Pi.stop()};function it(M){M.preventDefault(),Uc("WebGLRenderer: Context Lost."),C=!0}function $e(){Uc("WebGLRenderer: Context Restored."),C=!1;let M=bt.autoReset,U=Me.enabled,J=Me.autoUpdate,q=Me.needsUpdate,Q=Me.type;Ye(),bt.autoReset=M,Me.enabled=U,Me.autoUpdate=J,Me.needsUpdate=q,Me.type=Q}function Pe(M){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function rt(M){let U=M.target;U.removeEventListener("dispose",rt),Ct(U)}function Ct(M){Mn(M),Ze.remove(M)}function Mn(M){let U=Ze.get(M).programs;U!==void 0&&(U.forEach(function(J){oe.releaseProgram(J)}),(M.isShaderMaterial||M.isNodeMaterial)&&oe.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,J,q,Q,Se){U===null&&(U=Ue);let Oe=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Te=yf(M,U,J,q,Q);de.setMaterial(q,Oe);let De=J.index,qe=1;if(q.wireframe===!0){if(De=$.getWireframeAttribute(J),De===void 0)return;qe=2}let Ke=J.drawRange,ct=J.attributes.position,Ge=Ke.start*qe,lt=(Ke.start+Ke.count)*qe;Se!==null&&(Ge=Math.max(Ge,Se.start*qe),lt=Math.min(lt,(Se.start+Se.count)*qe)),De!==null?(Ge=Math.max(Ge,0),lt=Math.min(lt,De.count)):ct!=null&&(Ge=Math.max(Ge,0),lt=Math.min(lt,ct.count));let At=lt-Ge;if(At<0||At===1/0)return;Re.setup(Q,q,Te,J,De);let vt,xt=te;if(De!==null&&(vt=y.get(De),xt=ce,xt.setIndex(vt)),Q.isMesh)q.wireframe===!0?(de.setLineWidth(q.wireframeLinewidth*Ce()),xt.setMode(N.LINES)):xt.setMode(N.TRIANGLES);else if(Q.isLine){let Vt=q.linewidth;Vt===void 0&&(Vt=1),de.setLineWidth(Vt*Ce()),Q.isLineSegments?xt.setMode(N.LINES):Q.isLineLoop?xt.setMode(N.LINE_LOOP):xt.setMode(N.LINE_STRIP)}else Q.isPoints?xt.setMode(N.POINTS):Q.isSprite&&xt.setMode(N.TRIANGLES);if(Q.isBatchedMesh)if(We.get("WEBGL_multi_draw"))xt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Vt=Q._multiDrawStarts,Be=Q._multiDrawCounts,Kt=Q._multiDrawCount,ft=De?y.get(De).bytesPerElement:1,Li=Ze.get(q).currentProgram.getUniforms();for(let Gt=0;Gt<Kt;Gt++)Li.setValue(N,"_gl_DrawID",Gt),xt.render(Vt[Gt]/ft,Be[Gt])}else if(Q.isInstancedMesh)xt.renderInstances(Ge,At,Q.count);else if(J.isInstancedBufferGeometry){let Vt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Be=Math.min(J.instanceCount,Vt);xt.renderInstances(Ge,At,Be)}else xt.render(Ge,At)};function mh(M,U,J,q){k!==null&&M.isNodeMaterial&&k.setObject(q,M),I===!0&&re.setState(M,J,!1),M.transparent===!0&&M.side===_n&&M.forceSinglePass===!1?(M.side=Ht,M.needsUpdate=!0,Zr(M,U,q),M.side=Ri,M.needsUpdate=!0,Zr(M,U,q),M.side=_n):Zr(M,U,q)}this.compile=function(M,U,J=null){J===null&&(J=M),k!==null&&k.renderStart(M,U,J),T=ie.get(J),T.init(U),v.push(T),J.traverseVisible(function(Q){Q.isLight&&Q.layers.test(U.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),M!==J&&M.traverseVisible(function(Q){Q.isLight&&Q.layers.test(U.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),T.setupLights(),k!==null&&k.updateLights(T.state.lightsArray),O=this.localClippingEnabled,I=re.init(this.clippingPlanes,O),I===!0&&re.setGlobalState(this.clippingPlanes,U),k!==null&&Me.render(T.state.shadowsArray,J,U);let q=new Set;return M.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Se=Q.material;if(Se)if(Array.isArray(Se))for(let Oe=0;Oe<Se.length;Oe++){let Te=Se[Oe];mh(Te,J,U,Q),q.add(Te)}else mh(Se,J,U,Q),q.add(Se)}),T=v.pop(),k!==null&&k.renderEnd(),q},this.compileAsync=function(M,U,J=null){let q=this.compile(M,U,J);return new Promise(Q=>{function Se(){if(q.forEach(function(Oe){let De=Ze.get(Oe).currentProgram;(De===void 0||De.isReady())&&q.delete(Oe)}),q.size===0){Q(M);return}setTimeout(Se,10)}We.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let bl=null;function vf(M){bl&&bl(M)}function gh(){Pi.stop()}function xh(){Pi.start()}let Pi=new Wd;Pi.setAnimationLoop(vf),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(M){bl=M,he.setAnimationLoop(M),M===null?Pi.stop():Pi.start()},he.addEventListener("sessionstart",gh),he.addEventListener("sessionend",xh),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;k!==null&&k.renderStart(M,U);let J=he.enabled===!0&&he.isPresenting===!0,q=E!==null&&(Y===null||J)&&E.begin(S,Y);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(U),U=he.getCamera()),M.isScene===!0&&M.onBeforeRender(S,M,U,Y),T=ie.get(M,v.length),T.init(U),T.state.textureUnits=Qe.getTextureUnits(),v.push(T),V.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ee.setFromArrayCamera(U):G.setFromProjectionMatrix(V,bn,U.reversedDepth),O=this.localClippingEnabled,I=re.init(this.clippingPlanes,O),R=we.get(M,p.length),R.init(),p.push(R),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Oe=S.xr.getDepthSensingMesh();Oe!==null&&vl(Oe,U,-1/0,S.sortObjects)}vl(M,U,0,S.sortObjects),R.finish(),k!==null&&k.updateLights(T.state.lightsArray),S.sortObjects===!0&&R.sort(j,Le),be=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,be&&Fe.addToRenderList(R,M),this.info.autoReset===!0&&this.info.reset(),I===!0&&re.beginShadows();let Q=T.state.shadowsArray;if(Me.render(Q,M,U),I===!0&&re.endShadows(),(q&&E.hasRenderPass())===!1){let Oe=R.opaque,Te=R.transmissive;if(T.setupLights(),U.isArrayCamera){let De=U.cameras;if(Te.length>0)for(let qe=0,Ke=De.length;qe<Ke;qe++){let ct=De[qe];vh(Oe,Te,M,ct)}be&&Fe.render(M);for(let qe=0,Ke=De.length;qe<Ke;qe++){let ct=De[qe];bh(R,M,ct,ct.viewport)}}else Te.length>0&&vh(Oe,Te,M,U),be&&Fe.render(M),bh(R,M,U)}Y!==null&&z===0&&(Qe.updateMultisampleRenderTarget(Y),Qe.updateRenderTargetMipmap(Y)),q&&E.end(S),M.isScene===!0&&M.onAfterRender(S,M,U),Re.resetDefaultState(),Z=-1,se=null,v.pop(),v.length>0?(T=v[v.length-1],Qe.setTextureUnits(T.state.textureUnits),I===!0&&re.setGlobalState(S.clippingPlanes,T.state.camera)):T=null,p.pop(),p.length>0?R=p[p.length-1]:R=null,k!==null&&k.renderEnd()};function vl(M,U,J,q){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)J=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){let Oe=U.isArrayCamera?ee:G;if(!M.frustumCulled||M.intersectsFrustum(Oe)){q&&ue.setFromMatrixPosition(M.matrixWorld).applyMatrix4(V);let Te=le.update(M),De=M.material;De.visible&&R.push(M,Te,De,J,ue.z,null,U)}}else if(M.isMesh||M.isLine||M.isPoints){let Oe=U.isArrayCamera?ee:G;if(!M.frustumCulled||M.intersectsFrustum(Oe)){let Te=le.update(M),De=M.material;if(q&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ue.copy(M.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),ue.copy(Te.boundingSphere.center)),ue.applyMatrix4(M.matrixWorld).applyMatrix4(V)),Array.isArray(De)){let qe=Te.groups;for(let Ke=0,ct=qe.length;Ke<ct;Ke++){let Ge=qe[Ke],lt=De[Ge.materialIndex];lt&&lt.visible&&R.push(M,Te,lt,J,ue.z,Ge,U)}}else De.visible&&R.push(M,Te,De,J,ue.z,null,U)}}}let Se=M.children;for(let Oe=0,Te=Se.length;Oe<Te;Oe++)vl(Se[Oe],U,J,q)}function bh(M,U,J,q){let{opaque:Q,transmissive:Se,transparent:Oe}=M;T.setupLightsView(J),I===!0&&re.setGlobalState(S.clippingPlanes,J),q&&de.viewport(me.copy(q)),Q.length>0&&na(Q,U,J),Se.length>0&&na(Se,U,J),Oe.length>0&&na(Oe,U,J),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function vh(M,U,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[q.id]===void 0){let Ge=We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[q.id]=new fn(1,1,{generateMipmaps:!0,type:Ge?kn:an,minFilter:Ji,samples:Math.max(4,tt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let Se=T.state.transmissionRenderTarget[q.id],Oe=q.viewport||me;Se.setSize(Oe.z*S.transmissionResolutionScale,Oe.w*S.transmissionResolutionScale);let Te=S.getRenderTarget(),De=S.getActiveCubeFace(),qe=S.getActiveMipmapLevel();S.setRenderTarget(Se),S.getClearColor(K),xe=S.getClearAlpha(),xe<1&&S.setClearColor(16777215,.5),S.clear(),be&&Fe.render(J);let Ke=S.toneMapping;S.toneMapping=Zn;let ct=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),T.setupLightsView(q),I===!0&&re.setGlobalState(S.clippingPlanes,q),na(M,J,q),Qe.updateMultisampleRenderTarget(Se),Qe.updateRenderTargetMipmap(Se),We.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let lt=0,At=U.length;lt<At;lt++){let vt=U[lt],{object:xt,geometry:Vt,material:Be,group:Kt}=vt;if(Be.side===_n&&xt.layers.test(q.layers)){let ft=Be.side;Be.side=Ht,Be.needsUpdate=!0,_h(xt,J,q,Vt,Be,Kt),Be.side=ft,Be.needsUpdate=!0,Ge=!0}}Ge===!0&&(Qe.updateMultisampleRenderTarget(Se),Qe.updateRenderTargetMipmap(Se))}S.setRenderTarget(Te,De,qe),S.setClearColor(K,xe),ct!==void 0&&(q.viewport=ct),S.toneMapping=Ke}function na(M,U,J){let q=U.isScene===!0?U.overrideMaterial:null;for(let Q=0,Se=M.length;Q<Se;Q++){let Oe=M[Q],{object:Te,geometry:De,group:qe}=Oe,Ke=Oe.material;Ke.allowOverride===!0&&q!==null&&(Ke=q),Te.layers.test(J.layers)&&_h(Te,U,J,De,Ke,qe)}}function _h(M,U,J,q,Q,Se){k!==null&&Q.isNodeMaterial&&k.setObject(M,Q),M.onBeforeRender(S,U,J,q,Q,Se),M.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),Q.onBeforeRender(S,U,J,q,M,Se),Q.transparent===!0&&Q.side===_n&&Q.forceSinglePass===!1?(Q.side=Ht,Q.needsUpdate=!0,S.renderBufferDirect(J,U,q,Q,M,Se),Q.side=Ri,Q.needsUpdate=!0,S.renderBufferDirect(J,U,q,Q,M,Se),Q.side=_n):S.renderBufferDirect(J,U,q,Q,M,Se),M.onAfterRender(S,U,J,q,Q,Se)}function yh(M){let U=0;for(let J of M)J.texture!==null&&U++;return U}function Zr(M,U,J){U.isScene!==!0&&(U=Ue);let q=Ze.get(M),Q=T.state.lights,Se=T.state.shadowsArray,Oe=Q.state.version,Te=oe.getParameters(M,Q.state,Se,U,J,T.state.lightProbeGridArray),De=oe.getProgramCacheKey(Te),qe=q.programs;q.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?U.environment:null,q.fog=U.fog;let Ke=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;q.envMap=P.get(M.envMap||q.environment,Ke),q.envMapRotation=q.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,qe===void 0&&(M.addEventListener("dispose",rt),qe=new Map,q.programs=qe,q.programVariants=new Map);let ct=qe.get(De);if(ct!==void 0){if(q.currentProgram===ct&&q.lightsStateVersion===Oe)return wh(M,Te),ct}else Te.uniforms=oe.getUniforms(M),k!==null&&M.isNodeMaterial&&k.build(M,J,Te),M.onBeforeCompile(Te,S),ct=oe.acquireProgram(Te,De),qe.set(De,ct),q.uniforms=Te.uniforms;let Ge=q.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ge.clippingPlanes=re.uniform),wh(M,Te),q.needsLights=wf(M),q.lightsStateVersion=Oe,q.needsLights&&(Ge.ambientLightColor.value=Q.state.ambient,Ge.sunLights.value=Q.state.sun,Ge.sunLightShadows.value=Q.state.sunShadow,Ge.directionalLights.value=Q.state.directional,Ge.directionalLightShadows.value=Q.state.directionalShadow,Ge.spotLights.value=Q.state.spot,Ge.spotLightShadows.value=Q.state.spotShadow,Ge.rectAreaLights.value=Q.state.rectArea,Ge.ltc_1.value=Q.state.rectAreaLTC1,Ge.ltc_2.value=Q.state.rectAreaLTC2,Ge.pointLights.value=Q.state.point,Ge.pointLightShadows.value=Q.state.pointShadow,Ge.hemisphereLights.value=Q.state.hemi,Ge.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ge.sunShadowCascade.value=Q.state.sunShadowCascade,Ge.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ge.spotLightMatrix.value=Q.state.spotLightMatrix,Ge.spotLightMap.value=Q.state.spotLightMap,Ge.pointShadowMatrix.value=Q.state.pointShadowMatrix),q.numLightProbeGrids=yh(T.state.lightProbeGridArray),q.currentProgram=ct,q.uniformsList=null,ct}function _f(M,U,J,q,Q){let Se=Ze.get(M),Oe=Se.currentProgram.id+","+q+","+Q,Te=Se.programVariants.get(Oe);return Te===void 0?(Te=Zr(M,U,J),Se.programVariants.set(Oe,Te)):(Se.currentProgram=Te,Se.uniformsList=null,Se.outputColorSpace=q,Se.toneMapping=Q),Te}function Mh(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=Hr.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function wh(M,U){let J=Ze.get(M);J.outputColorSpace=U.outputColorSpace,J.batching=U.batching,J.batchingColor=U.batchingColor,J.instancing=U.instancing,J.instancingColor=U.instancingColor,J.instancingMorph=U.instancingMorph,J.skinning=U.skinning,J.morphTargets=U.morphTargets,J.morphNormals=U.morphNormals,J.morphColors=U.morphColors,J.morphTargetsCount=U.morphTargetsCount,J.numClippingPlanes=U.numClippingPlanes,J.numIntersection=U.numClipIntersection,J.vertexAlphas=U.vertexAlphas,J.vertexTangents=U.vertexTangents,J.toneMapping=U.toneMapping}function yf(M,U,J,q,Q){U.isScene!==!0&&(U=Ue),Qe.resetTextureUnits();let Se=U.fog,Oe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?U.environment:null,Te=Y===null?S.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ht.workingColorSpace,De=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,qe=P.get(q.envMap||Oe,De),Ke=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ct=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ge=!!J.morphAttributes.position,lt=!!J.morphAttributes.normal,At=!!J.morphAttributes.color,vt=Zn;q.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(vt=S.toneMapping);let xt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Vt=xt!==void 0?xt.length:0,Be=Ze.get(q),Kt=T.state.lights;if(I===!0&&(O===!0||M!==se)){let wt=M===se&&q.id===Z;re.setState(q,M,wt)}let ft=!1,Li=!1;q.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==Kt.state.version||Q.isBatchedMesh&&Be.batching===!1||!Q.isBatchedMesh&&Be.batching===!0||Q.isBatchedMesh&&Be.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Be.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Be.instancing===!1||!Q.isInstancedMesh&&Be.instancing===!0||Q.isSkinnedMesh&&Be.skinning===!1||!Q.isSkinnedMesh&&Be.skinning===!0||Q.isInstancedMesh&&Be.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Be.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Be.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Be.instancingMorph===!1&&Q.morphTexture!==null||Be.envMap!==qe||q.fog===!0&&Be.fog!==Se||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==re.numPlanes||Be.numIntersection!==re.numIntersection)||Be.vertexAlphas!==Ke||Be.vertexTangents!==ct||Be.morphTargets!==Ge||Be.morphNormals!==lt||Be.morphColors!==At||Be.morphTargetsCount!==Vt||Be.numLightProbeGrids!==yh(T.state.lightProbeGridArray)?ft=!0:(Be.outputColorSpace!==Te||Be.toneMapping!==vt)&&(Li=!0):(ft=!0,Be.__version=q.version);let Gt=Be.currentProgram;(ft===!0||Li===!0)&&(Gt=Li===!0?_f(q,U,Q,Te,vt):Zr(q,U,Q),k&&q.isNodeMaterial&&k.onUpdateProgram(q,Gt,Be));let ia=!1,fi=!1,ki=!1,ut=Gt.getUniforms(),zt=Be.uniforms;if(de.useProgram(Gt.program)&&(ia=!0,fi=!0,ki=!0),q.id!==Z&&(Z=q.id,fi=!0),ia||se!==M){de.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ut.setValue(N,"projectionMatrix",M.projectionMatrix),ut.setValue(N,"viewMatrix",M.matrixWorldInverse);let Lt=ut.map.cameraPosition;Lt!==void 0&&Lt.setValue(N,ne.setFromMatrixPosition(M.matrixWorld)),tt.logarithmicDepthBuffer&&ut.setValue(N,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ut.setValue(N,"isOrthographic",M.isOrthographicCamera===!0),se!==M&&(se=M,fi=!0,ki=!0)}if(Be.needsLights&&(Kt.state.sunShadowMap.length>0&&ut.setValue(N,"sunShadowMap",Kt.state.sunShadowMap,Qe),Kt.state.directionalShadowMap.length>0&&ut.setValue(N,"directionalShadowMap",Kt.state.directionalShadowMap,Qe),Kt.state.spotShadowMap.length>0&&ut.setValue(N,"spotShadowMap",Kt.state.spotShadowMap,Qe),Kt.state.pointShadowMap.length>0&&ut.setValue(N,"pointShadowMap",Kt.state.pointShadowMap,Qe)),Q.isSkinnedMesh){ut.setOptional(N,Q,"bindMatrix"),ut.setOptional(N,Q,"bindMatrixInverse");let wt=Q.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),ut.setValue(N,"boneTexture",wt.boneTexture,Qe))}Q.isBatchedMesh&&(ut.setOptional(N,Q,"batchingTexture"),ut.setValue(N,"batchingTexture",Q._matricesTexture,Qe),ut.setOptional(N,Q,"batchingIdTexture"),ut.setValue(N,"batchingIdTexture",Q._indirectTexture,Qe),ut.setOptional(N,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ut.setValue(N,"batchingColorTexture",Q._colorsTexture,Qe));let wn=J.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&D.update(Q,J,Gt),(fi||Be.receiveShadow!==Q.receiveShadow)&&(Be.receiveShadow=Q.receiveShadow,ut.setValue(N,"receiveShadow",Q.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&U.environment!==null&&(zt.envMapIntensity.value=U.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=Gx()),fi){if(ut.setValue(N,"toneMappingExposure",S.toneMappingExposure),Be.needsLights&&Mf(zt,ki),Se&&q.fog===!0&&_e.refreshFogUniforms(zt,Se),_e.refreshMaterialUniforms(zt,q,W,Ve,T.state.transmissionRenderTarget[M.id]),Be.needsLights&&Be.numLightProbeGrids>0){let wt=w,Lt=0;for(let zn of T.state.lightProbeGridArray)zn.texture!==null&&(wt.textures[Lt]=zn.texture,wt.min[Lt]=zn.boundingBox.min,wt.max[Lt]=zn.boundingBox.max,wt.resolution[Lt]=zn.resolution,wt.intensity[Lt]=zn.intensity,Lt++);for(let zn in wt)wt[zn].length=Lt;zt.probesSH.value=wt.textures,zt.probesMin.value=wt.min,zt.probesMax.value=wt.max,zt.probesResolution.value=wt.resolution,zt.probesIntensity.value=wt.intensity}Hr.upload(N,Mh(Be),zt,Qe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Hr.upload(N,Mh(Be),zt,Qe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ut.setValue(N,"center",Q.center),ut.setValue(N,"modelViewMatrix",Q.modelViewMatrix),ut.setValue(N,"normalMatrix",Q.normalMatrix),ut.setValue(N,"modelMatrix",Q.matrixWorld),q.uniformsGroups!==void 0){let wt=q.uniformsGroups;for(let Lt=0,zn=wt.length;Lt<zn;Lt++){let Th=wt[Lt];Ie.update(Th,Gt),Ie.bind(Th,Gt)}}return Gt}function Mf(M,U){M.ambientLightColor.needsUpdate=U,M.sunLights.needsUpdate=U,M.sunLightShadows.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function wf(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(M,U,J){let q=Ze.get(M);q.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ze.get(M.texture).__webglTexture=U,Ze.get(M.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){let J=Ze.get(M);J.__webglFramebuffer=U,J.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,J=0){Y=M,X=U,z=J;let q=null,Q=!1,Se=!1;if(M){let Te=Ze.get(M);if(Te.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(N.FRAMEBUFFER,Te.__webglFramebuffer),me.copy(M.viewport),ye.copy(M.scissor),He=M.scissorTest,de.viewport(me),de.scissor(ye),de.setScissorTest(He),Z=-1;return}else if(Te.__webglFramebuffer===void 0)Qe.setupRenderTarget(M);else if(Te.__hasExternalTextures)Qe.rebindTextures(M,Ze.get(M.texture).__webglTexture,Ze.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ke=M.depthTexture;if(Te.__boundDepthTexture!==Ke){if(Ke!==null&&Ze.has(Ke)&&(M.width!==Ke.image.width||M.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(M)}}let De=M.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Se=!0);let qe=Ze.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(qe[U])?q=qe[U][J]:q=qe[U],Q=!0):M.samples>0&&Qe.useMultisampledRTT(M)===!1?q=Ze.get(M).__webglMultisampledFramebuffer:Array.isArray(qe)?q=qe[J]:q=qe,me.copy(M.viewport),ye.copy(M.scissor),He=M.scissorTest}else me.copy(pe).multiplyScalar(W).round(),ye.copy(Ae).multiplyScalar(W).round(),He=ae;if(J!==0&&(q=L),de.bindFramebuffer(N.FRAMEBUFFER,q)&&de.drawBuffers(M,q),de.viewport(me),de.scissor(ye),de.setScissorTest(He),Q){let Te=Ze.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,Te.__webglTexture,J)}else if(Se){let Te=U;for(let De=0;De<M.textures.length;De++){let qe=Ze.get(M.textures[De]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+De,qe.__webglTexture,J,Te)}}else if(M!==null&&J!==0){let Te=Ze.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Te.__webglTexture,J)}Z=-1};function Sh(M){let U=Ze.get(M);return(U.__readFormat!==M.format||U.__readType!==M.type)&&(U.__readFormat=M.format,U.__readType=M.type,U.__formatReadable=tt.textureFormatReadable(M.format),U.__typeReadable=tt.textureTypeReadable(M.type)),U}this.readRenderTargetPixels=function(M,U,J,q,Q,Se,Oe,Te=0){if(!(M&&M.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ze.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Oe!==void 0&&(De=De[Oe]),Array.isArray(De)&&(De=De[0]),De){let qe=de.getBoundFramebuffer(N.READ_FRAMEBUFFER);de.bindFramebuffer(N.READ_FRAMEBUFFER,De);try{let Ke=M.textures[Te],ct=Ke.format,Ge=Ke.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Te);let lt=Sh(Ke);if(lt.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-q&&J>=0&&J<=M.height-Q&&N.readPixels(U,J,q,Q,ge.convert(ct),ge.convert(Ge),Se)}finally{de.bindFramebuffer(N.READ_FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(M,U,J,q,Q,Se,Oe,Te=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ze.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Oe!==void 0&&(De=De[Oe]),Array.isArray(De)&&(De=De[0]),De)if(U>=0&&U<=M.width-q&&J>=0&&J<=M.height-Q){let qe=de.getBoundFramebuffer(N.READ_FRAMEBUFFER);de.bindFramebuffer(N.READ_FRAMEBUFFER,De);let Ke=M.textures[Te],ct=Ke.format,Ge=Ke.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Te);let lt=Sh(Ke);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,At),N.bufferData(N.PIXEL_PACK_BUFFER,Se.byteLength,N.STREAM_READ),N.readPixels(U,J,q,Q,ge.convert(ct),ge.convert(Ge),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(N.READ_FRAMEBUFFER,qe);let vt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await fd(N,vt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,At),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Se),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(At),N.deleteSync(vt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,J=0){let q=Math.pow(2,-J),Q=Math.floor(M.image.width*q),Se=Math.floor(M.image.height*q),Oe=U!==null?U.x:0,Te=U!==null?U.y:0;Qe.setTexture2D(M,0),de.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,J,0,0,Oe,Te,Q,Se),de.unbindTexture()},this.copyTextureToTexture=function(M,U,J=null,q=null,Q=0,Se=0){let Oe,Te,De,qe,Ke,ct,Ge,lt,At,vt=M.isCompressedTexture?M.mipmaps[Se]:M.image;if(J!==null)Oe=J.max.x-J.min.x,Te=J.max.y-J.min.y,De=J.isBox3?J.max.z-J.min.z:1,qe=J.min.x,Ke=J.min.y,ct=J.isBox3?J.min.z:0;else{let ut=Math.pow(2,-Q);Oe=Math.floor(M.width*ut),Te=Math.floor(M.height*ut),M.isDataArrayTexture?De=vt.depth:M.isData3DTexture?De=Math.floor(vt.depth*ut):De=1,qe=0,Ke=0,ct=0}q!==null?(Ge=q.x,lt=q.y,At=q.z):(Ge=0,lt=0,At=0);let xt=ge.convert(U.format),Vt=ge.convert(U.type),Be;U.isData3DTexture?(Qe.setTexture3D(U,0),Be=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Qe.setTexture2DArray(U,0),Be=N.TEXTURE_2D_ARRAY):(Qe.setTexture2D(U,0),Be=N.TEXTURE_2D),de.activeTexture(N.TEXTURE0),de.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),de.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),de.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);let Kt=de.getParameter(N.UNPACK_ROW_LENGTH),ft=de.getParameter(N.UNPACK_IMAGE_HEIGHT),Li=de.getParameter(N.UNPACK_SKIP_PIXELS),Gt=de.getParameter(N.UNPACK_SKIP_ROWS),ia=de.getParameter(N.UNPACK_SKIP_IMAGES);de.pixelStorei(N.UNPACK_ROW_LENGTH,vt.width),de.pixelStorei(N.UNPACK_IMAGE_HEIGHT,vt.height),de.pixelStorei(N.UNPACK_SKIP_PIXELS,qe),de.pixelStorei(N.UNPACK_SKIP_ROWS,Ke),de.pixelStorei(N.UNPACK_SKIP_IMAGES,ct);let fi=M.isDataArrayTexture||M.isData3DTexture,ki=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){let ut=Ze.get(M),zt=Ze.get(U),wn=Ze.get(ut.__renderTarget),wt=Ze.get(zt.__renderTarget);de.bindFramebuffer(N.READ_FRAMEBUFFER,wn.__webglFramebuffer),de.bindFramebuffer(N.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Lt=0;Lt<De;Lt++)fi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ze.get(M).__webglTexture,Q,ct+Lt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ze.get(U).__webglTexture,Se,At+Lt)),N.blitFramebuffer(qe,Ke,qe+Oe,Ke+Te,Ge,lt,Ge+Oe,lt+Te,N.DEPTH_BUFFER_BIT,N.NEAREST);de.bindFramebuffer(N.READ_FRAMEBUFFER,null),de.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Q!==0||M.isRenderTargetTexture||Ze.has(M)){let ut=Ze.get(M),zt=Ze.get(U);de.bindFramebuffer(N.READ_FRAMEBUFFER,F),de.bindFramebuffer(N.DRAW_FRAMEBUFFER,H);for(let wn=0;wn<De;wn++)fi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ut.__webglTexture,Q,ct+wn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ut.__webglTexture,Q),ki?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,zt.__webglTexture,Se,At+wn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,zt.__webglTexture,Se),Q!==0?N.blitFramebuffer(qe,Ke,qe+Oe,Ke+Te,Ge,lt,Ge+Oe,lt+Te,N.COLOR_BUFFER_BIT,N.NEAREST):ki?N.copyTexSubImage3D(Be,Se,Ge,lt,At+wn,qe,Ke,Oe,Te):N.copyTexSubImage2D(Be,Se,Ge,lt,qe,Ke,Oe,Te);de.bindFramebuffer(N.READ_FRAMEBUFFER,null),de.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ki?M.isDataTexture||M.isData3DTexture?N.texSubImage3D(Be,Se,Ge,lt,At,Oe,Te,De,xt,Vt,vt.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(Be,Se,Ge,lt,At,vt.width,vt.height,De,xt,vt.data):N.texSubImage3D(Be,Se,Ge,lt,At,Oe,Te,De,xt,Vt,vt):M.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Se,Ge,lt,Oe,Te,xt,Vt,vt.data):M.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Se,Ge,lt,vt.width,vt.height,xt,vt.data):N.texSubImage2D(N.TEXTURE_2D,Se,Ge,lt,Oe,Te,xt,Vt,vt);de.pixelStorei(N.UNPACK_ROW_LENGTH,Kt),de.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ft),de.pixelStorei(N.UNPACK_SKIP_PIXELS,Li),de.pixelStorei(N.UNPACK_SKIP_ROWS,Gt),de.pixelStorei(N.UNPACK_SKIP_IMAGES,ia),Se===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&N.generateMipmap(Be),de.unbindTexture()},this.initRenderTarget=function(M){Ze.get(M).__webglFramebuffer===void 0&&Qe.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Qe.setTextureCube(M,0):M.isData3DTexture?Qe.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Qe.setTexture2DArray(M,0):Qe.setTexture2D(M,0),de.unbindTexture()},this.resetState=function(){X=0,z=0,Y=null,de.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var Ks=new B;function yn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Ks.copy(e),Ks[n]=0,Ks.normalize();let c=.5*o/(o+a),h=1-Ks.angleTo(i)/l;return Math.sign(Ks[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Jt=class i extends sn{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new B,c=new B,h=new B(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,b=new B,m=.5/o;for(let x=0,_=0;x<u.length;x+=3,_+=2)switch(l.fromArray(u,x),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[x+0]=h.x*Math.sign(l.x)+c.x*s,u[x+1]=h.y*Math.sign(l.y)+c.y*s,u[x+2]=h.z*Math.sign(l.z)+c.z*s,d[x+0]=c.x,d[x+1]=c.y,d[x+2]=c.z,Math.floor(x/g)){case 0:b.set(1,0,0),f[_+0]=yn(b,c,"z","y",s,n),f[_+1]=1-yn(b,c,"y","z",s,t);break;case 1:b.set(-1,0,0),f[_+0]=1-yn(b,c,"z","y",s,n),f[_+1]=1-yn(b,c,"y","z",s,t);break;case 2:b.set(0,1,0),f[_+0]=1-yn(b,c,"x","z",s,e),f[_+1]=yn(b,c,"z","x",s,n);break;case 3:b.set(0,-1,0),f[_+0]=1-yn(b,c,"x","z",s,e),f[_+1]=1-yn(b,c,"z","x",s,n);break;case 4:b.set(0,0,1),f[_+0]=1-yn(b,c,"x","y",s,e),f[_+1]=1-yn(b,c,"y","x",s,t);break;case 5:b.set(0,0,-1),f[_+0]=yn(b,c,"x","y",s,e),f[_+1]=1-yn(b,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var ul=class extends Gi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new sn;e.deleteAttribute("uv");let t=new Mt({side:Ht}),n=new Mt,r=new Pn(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Rt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Mi(e,n,6),a=new Pt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Rt(e,$r(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Rt(e,$r(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Rt(e,$r(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Rt(e,$r(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Rt(e,$r(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Rt(e,$r(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function $r(i){return new Ps({color:0,emissive:16777215,emissiveIntensity:i})}var tf={Katze:'<path fill="#f0a143" d="M14 22L18 6 30 15H42L54 6 58 22Q64 50 36 56Q8 50 14 22Z"/><path d="M28 40q4 5 8 0q4 5 8 0M36 36v4M8 34l12 2M8 44l12-3M64 34l-12 2M64 44l-12-3"/><circle cx="26" cy="29" r="3" fill="#14181f"/><circle cx="46" cy="29" r="3" fill="#14181f"/>',Donut:'<circle cx="36" cy="32" r="25" fill="#e8b57a"/><path fill="#ef7fa7" d="M36 10c14 0 22 9 22 21s-5 10-8 15-7 3-14 6-10-3-16-5-6-8-6-16 8-21 22-21Z"/><circle cx="36" cy="32" r="8" fill="#fff"/><path d="M22 22l5 3M46 18l-3 5M52 34l-5 1M20 38l5-1M40 48l1-5M30 47l-1-4" stroke="#fff"/>',Krone:'<path fill="#f2c14b" d="M8 50L6 18 22 32 36 10 50 32 66 18 64 50Z"/><path d="M9 43h54"/><circle cx="36" cy="36" r="4" fill="#d2402b"/><circle cx="20" cy="38" r="3" fill="#3f7fd0"/><circle cx="52" cy="38" r="3" fill="#3f7fd0"/>'},th={lunten:'<path d="M8 28q21-16 42 0t42 0M8 50q21 16 42 0t42 0M8 72q21-16 42 0t42 0"/>',krakel:'<path d="M52 47a6 6 0 0 1 8 7a13 13 0 0 1-24 3a21 21 0 0 1 17-30a28 28 0 0 1 30 28a34 34 0 0 1-68 2q-1-10-8-14M38 90v8M64 90v8"/>',hoer:'<path d="M12 18h56v36H40L26 68V54H12Z"/><path d="M78 36h12v32H78v12L64 68H50"/>',flug:'<path d="M10 88Q24 22 66 24" stroke-dasharray="9 9"/><path d="M76 6l5 15 15 5-15 5-5 15-5-15-15-5 15-5Z" fill="currentColor"/>',frosch:'<path d="M16 74Q4 48 24 42Q18 18 36 20Q48 22 46 36h8Q52 22 64 20Q82 18 76 42Q96 48 84 74Q50 92 16 74Z"/><circle cx="35" cy="32" r="3" fill="currentColor"/><circle cx="65" cy="32" r="3" fill="currentColor"/><path d="M32 58q18 14 36 0"/>',knopf:'<ellipse cx="50" cy="66" rx="42" ry="16"/><path d="M20 60V42q0-16 30-16t30 16v18q0 14-30 14T20 60Z"/><ellipse cx="50" cy="41" rx="30" ry="12"/>',heuler:'<path d="M10 38h16L54 16v68L26 62H10Z"/><path d="M66 36q10 14 0 28M78 26q18 24 0 48"/>'},nh=(i,e="")=>`<svg class="zeichen ${e}" viewBox="0 0 100 100" aria-hidden="true">${th[i]}</svg>`,js=i=>`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`,qr=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),nf=i=>{let e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstElementChild};var er=3.7,ui=2.56,Jn=1.6,nn=1.1,fl=.08,$x=i=>(i-1)*(nn+fl),qx=i=>(.5-i)*(nn+fl),rf={2:[3,5],3:[3,5,7],4:[0,5,6,10],5:[0,3,5,6,10],6:[0,3,4,5,6,10],7:[0,2,3,5,6,8,10]},tr=Math.PI*2;function rh(i,e,t){let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d"),i,e),n}function on(i,e,t){let n=new Wi(rh(i,e,t));return n.colorSpace=Ot,n.anisotropy=4,n}var ih=(i,e,t,n,r,s)=>{i.beginPath(),i.roundRect(e,t,n,r,s)};function ln(i,e,t,n,r,s,o="Titel",a){i.font=`${o==="Titel"?800:600} ${r}px ${o}, "Arial Narrow", sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillStyle=s,i.fillText(e,t,n,a)}function sf(i,e,t,n,r,s,o=5){let a=document.createElementNS("http://www.w3.org/2000/svg","svg");a.innerHTML=th[e],i.save(),i.translate(t-r/2,n-r/2),i.scale(r/100,r/100),i.strokeStyle=i.fillStyle=s,i.lineWidth=o,i.lineCap=i.lineJoin="round";for(let l of a.children){let c=u=>Number(l.getAttribute(u)),h;l.tagName==="path"?h=new Path2D(l.getAttribute("d")):(h=new Path2D,h.ellipse(c("cx"),c("cy"),c("r")||c("rx"),c("r")||c("ry"),0,0,tr)),i.setLineDash((l.getAttribute("stroke-dasharray")||"").split(" ").filter(Boolean).map(Number)),l.getAttribute("fill")==="currentColor"&&i.fill(h),i.stroke(h)}i.restore()}function af(i,e,t,n=40,r="#f3b51d",s="#17191f"){i.fillStyle=r,i.fillRect(0,0,e,t),i.fillStyle=s;for(let o=-t;o<e+t;o+=n*2)i.beginPath(),i.moveTo(o,t),i.lineTo(o+t,0),i.lineTo(o+t+n,0),i.lineTo(o+n,t),i.fill()}function dl(i,e,t,n,r){let s=Ft.zufall(n*7);for(let o=0;o<n;o++){i.strokeStyle=s()<.5?`rgba(255,255,255,${r*s()})`:`rgba(0,0,0,${r*s()})`,i.lineWidth=.6+s();let a=s()*e,l=s()*t,c=s()*.5-.25,h=10+s()*e*.25;i.beginPath(),i.moveTo(a,l),i.lineTo(a+Math.cos(c)*h,l+Math.sin(c)*h),i.stroke()}}var Zx=["abcdef","bc","abged","abgcd","fgbc","afgcd","afgedc","abc","abcdefg","abcdfg"],Xx={a:[0,0,1,0],b:[1,0,1,1],c:[1,1,1,2],d:[0,2,1,2],e:[0,1,0,2],f:[0,0,0,1],g:[0,1,1,1]};function Qx(i,e,t,n,r){i.fillStyle="#080405",i.fillRect(0,0,e,t);let s=`${Math.floor(n/60)}${String(n%60).padStart(2,"0")}`.padStart(4," "),o=r?"#ff3a22":"#ff7a1c",a=e*.15,l=t*.33,c=t*.17,h=[.07,.29,.56,.78];i.lineCap="round",i.lineWidth=e*.028;let u=(d,f,g)=>{let[b,m,x,_]=Xx[f],A=(p,v)=>d+p*a+(2-v)*l*.06,w=e*.02,R=Math.sign(x-b)*w,T=Math.sign(_-m)*w;i.strokeStyle=g?o:"rgba(255,110,40,.07)",i.shadowColor=o,i.shadowBlur=g?e*.035:0,i.beginPath(),i.moveTo(A(b,m)+R,c+m*l+T),i.lineTo(A(x,_)-R,c+_*l-T),i.stroke()};[...s].forEach((d,f)=>{for(let g of"abcdefg")u(e*h[f],g,d!==" "&&Zx[d].includes(g))}),i.shadowBlur=e*.03,i.fillStyle=o;for(let d of[.38,.64])i.beginPath(),i.arc(e*.51,t*d,e*.017,0,tr),i.fill();i.shadowBlur=0}var pl=class{constructor(e,{leinwand:t=!1}={}){this.leinwand=t,this.flaeche=e,this.uhren=[],this.anim=new Set,this.zeit=0,this.lebt=!0,this.yaw=this.zielYaw=-.5,this.pitch=this.zielPitch=.22,this.schwung=0,this.selbst=0,this.lage={x:0,y:0,s:1},this.zielLage={x:0,y:0,s:1},this.nah=0,this.zielNah=0,this.nahPlatz=0,this.wackel=0,this.rest=1;let n=this.r=new ll({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.toneMapping=Os,n.toneMappingExposure=1.02,t&&(n.shadowMap.enabled=!0,n.shadowMap.type=Xi);let r=this.szene=new Gi,s=new Vr(n);this.umgebung=s.fromScene(new ul,.04),r.environment=this.umgebung.texture,r.environmentIntensity=.4,s.dispose(),this.kam=new Xt(30,1,.1,60),r.add(new ks("#a9c4ff","#2a1a14",.45));let o=new Us("#fff0d8",2.5);o.position.set(3.5,5.5,6),r.add(o),t&&(o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:2,far:16}),o.shadow.bias=-6e-4,o.shadow.normalBias=.02,o.shadow.radius=3);let a=new Pn("#4f8dff",26,14);a.position.set(-5,1.5,1.5),r.add(a);let l=new Pn("#ff3f8a",5,6);l.position.set(4.5,-1.5,-2.5),r.add(l),this.traeger=new kt,this.kipp=new kt,this.bombe=new kt,this.traeger.add(this.kipp),this.kipp.add(this.bombe),r.add(this.traeger),this.stoffe(),this.koerper(),this.aufsatz(),this.funken(),t&&this.podest(),this.groesse(),this.beob=new ResizeObserver(()=>this.groesse()),this.beob.observe(e.parentElement),this.letzte=performance.now();let c=h=>{this.lebt&&(this.raf=requestAnimationFrame(c),this.bild(h))};this.raf=requestAnimationFrame(c)}stoffe(){let e=on(256,256,(n,r,s)=>{n.fillStyle="#8d8d8d",n.fillRect(0,0,r,s);let o=Ft.zufall(3);for(let a=0;a<2600;a++){let l=90+o()*110|0;n.fillStyle=`rgba(${l},${l},${l},.35)`,n.beginPath(),n.arc(o()*r,o()*s,1+o()*3.2,0,tr),n.fill()}});e.colorSpace=Nn,e.wrapS=e.wrapT=Vi,e.repeat.set(2,2);let t=n=>new Mt(n);this.m={lack:t({color:"#7c1f22",metalness:.55,roughness:.62,roughnessMap:e,bumpMap:e,bumpScale:.7}),stahl:t({color:"#aab4c2",metalness:.95,roughness:.34,roughnessMap:e}),dunkel:t({color:"#1b2030",metalness:.75,roughness:.5}),messing:t({color:"#e0a83c",metalness:1,roughness:.27}),schwarz:t({color:"#0b0d13",metalness:.2,roughness:.75}),gummi:t({color:"#15171d",metalness:0,roughness:.55}),glas:new Is({color:"#dff0ff",metalness:0,roughness:.06,transparent:!0,opacity:.22,clearcoat:1,depthWrite:!1})}}netz(e,t,n=0,r=0,s=0,o=this.bombe){let a=new Rt(e,t);return a.position.set(n,r,s),this.leinwand&&(a.castShadow=!0,a.receiveShadow=!0),o.add(a),a}koerper(){let e=this.m;this.netz(new Jt(er,ui,Jn,4,.13),e.lack);let t=new Jt(er-.3,.1,.1,2,.03),n=new Jt(.1,ui-.3,.1,2,.03),r=new Jt(.1,.1,Jn-.3,2,.03),s=new Jt(.3,.3,.3,4,.07);for(let u of[-1,1])for(let d of[-1,1]){this.netz(t,e.stahl,0,u*(ui/2-.03),d*(Jn/2-.03)),this.netz(n,e.stahl,u*(er/2-.03),0,d*(Jn/2-.03)),this.netz(r,e.stahl,u*(er/2-.03),d*(ui/2-.03),0);for(let f of[-1,1])this.netz(s,e.messing,u*(er/2-.09),d*(ui/2-.09),f*(Jn/2-.09))}let o=[];for(let u of[-1,1])for(let d=0;d<4;d++)for(let f=0;f<3;f++)o.push([(d-1.5)*(nn+fl),(f-1)*(nn+fl),u*(Jn/2+.012),"z"]);for(let u of[-1,1])for(let d of[-1,1])for(let f of[-1,1])o.push([u*(er/2+.012),d*(ui/2-.3),f*(Jn/2-.2),"x"]);let a=new Bt(.036,.042,.03,10),l=new Mi(a,e.stahl,o.length),c=new Pt;o.forEach(([u,d,f,g],b)=>{c.position.set(u,d,f),c.rotation.set(g==="z"?Math.PI/2:0,0,g==="x"?Math.PI/2:0),c.updateMatrix(),l.setMatrixAt(b,c.matrix)}),this.bombe.add(l);for(let u of[-1,1])for(let d of[-1,1])this.netz(new Bt(.15,.18,.12,20),e.gummi,u*1.45,-ui/2-.05,d*.5);let h=this.netz(new tn(1.9,.66),new Mt({map:on(768,256,(u,d,f)=>{u.fillStyle="#e9dfc4",u.fillRect(0,0,d,f),ln(u,"Bitte nicht umdrehen",d/2,f*.36,78,"#1a1d26"),ln(u,"Sie haben sie umgedreht, oder?",d/2,f*.7,44,"#8f2420","Eng")}),roughness:.8}),0,-ui/2-.006,0);h.rotation.x=Math.PI/2,this.wechsel=new kt,this.bombe.add(this.wechsel)}aufsatz(){let e=this.m,t=ui/2,n=(u,d,f)=>new Mt({roughness:.6,map:on(512,256,(g,b,m)=>{g.fillStyle=u,g.fillRect(0,0,b,m),g.fillStyle=d,g.fillRect(0,0,b,18),g.fillRect(0,m-18,b,18);for(let x of[b*.25,b*.75])g.save(),g.translate(x,m/2),g.rotate(Math.PI/2),ln(g,f,0,0,74,d,"Titel",m*.8),g.restore()})}),r=n("#c3202b","#ffd36a","WUMMS"),s=new Mt({color:"#e9d9b0",roughness:.85}),o=new Bt(.17,.17,1.5,24),a=new kt;a.position.set(-.72,t+.2,0),this.bombe.add(a);for(let[u,d]of[[0,-.36],[0,0],[0,.36],[.31,-.18],[.31,.18]]){let f=this.netz(o,[r,s,s],0,u,d,a);f.rotation.z=Math.PI/2,f.rotation.x=u*9+d*5}for(let u of[-.42,.42]){let d=new Si([[0,-.18,-.55],[0,.12,-.56],[0,.47,-.3],[0,.51,0],[0,.47,.3],[0,.12,.56],[0,-.18,.55]].map(f=>new B(...f)));this.netz(new Zi(d,30,.035,8),e.gummi,u,0,0,a)}this.raketen=[],[["#2f86ea","#f4f0e2","JENA",.55,-.2,.95],["#f4f0e2","#d8262f","2027",1,.22,1.15],["#2fae5c","#ffe08a","ZISCH",1.42,-.18,.85]].forEach(([u,d,f,g,b,m])=>{this.netz(new Bt(.2,.22,.36,24),e.dunkel,g,t+.18,b),this.netz(new kr(.2,.025,8,28),e.messing,g,t+.36,b).rotation.x=Math.PI/2;let x=new kt;x.position.set(g,t+.24,b),this.bombe.add(x),this.netz(new Bt(.15,.15,m,24),[n(u,d,f),s,s],0,m/2,0,x),this.netz(new _s(.2,.36,24),new Mt({color:d,roughness:.45,metalness:.1}),0,m+.18,0,x),this.raketen.push(x),x.userData.heim=x.position.clone()});let l=(u,d)=>this.netz(new Zi(new Si(d.map(f=>new B(...f))),40,.032,8),new Mt({color:u,roughness:.38})),c=Jn/2;l("#ffc12e",[[.02,t+.2,.3],[.2,t+.42,.5],[.32,t+.2,c+.04],[.3,t-.02,c+.09],[.3,t-.16,c+.02]]),l("#2f86ea",[[.02,t+.18,.05],[.24,t+.5,.35],[.16,t+.22,c+.05],[.14,t,c+.1],[.16,t-.16,c+.02]]),l("#2fae5c",[[1.42,t+.06,-.3],[1.5,t+.2,-.62],[1.5,t+.06,-c-.06],[1.2,t-.02,-c-.09],[.9,t-.12,-c-.02]]),l("#e5402c",[[-1.46,t+.2,-.2],[-1.68,t+.34,-.36],[-1.76,t+.1,-c+.1],[-1.6,t,-c-.08],[-1.2,t-.12,-c-.02]]),l("#f7f3e6",[[-1.46,t+.2,.2],[-1.75,t+.36,.36],[-1.92,t+.05,.3],[-1.92,t-.12,.24],[-1.86,t-.24,.24]]),this.schnur=new Si([[-.72,t+.62,0],[-.78,t+.95,.05],[-.45,t+1.2,.12],[-.05,t+.98,.2],[-.2,t+.72,.34],[-.62,t+.86,.46],[-1,t+1.18,.36],[-1.42,t+1.3,.1],[-1.7,t+1.05,-.05]].map(u=>new B(...u)));let h=on(64,64,u=>{u.fillStyle="#d9c39a",u.fillRect(0,0,64,64),u.strokeStyle="#6b5433",u.lineWidth=9;for(let d=-64;d<128;d+=26)u.beginPath(),u.moveTo(d,64),u.lineTo(d+64,0),u.stroke()});h.wrapS=h.wrapT=Vi,h.repeat.set(30,1),this.schnurN=160,this.lunte=this.netz(new Zi(this.schnur,this.schnurN,.042,8),new Mt({map:h,roughness:.95})),this.glut=this.netz(new Lr(.06,12,8),new In({color:"#fff2b0"})),this.glut.castShadow=!1,this.glutLicht=new Pn("#ff9a2e",0,5),this.bombe.add(this.glutLicht)}schein(){return this._schein??=on(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"#fff"),t.addColorStop(.25,"rgba(255,255,255,.8)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64)})}punkte(e,t,n){let r=new Qt;r.setAttribute("position",new rn(new Float32Array(e*3).fill(999),3)),r.setAttribute("color",new rn(new Float32Array(e*3),3));let s=new gs(r,new Rr({size:t,map:this.schein(),vertexColors:!0,transparent:!0,blending:Fr,depthWrite:!1}));return s.frustumCulled=!1,n.add(s),{p:s,t:Array.from({length:e},()=>({l:0})),i:0}}funken(){this.fk=this.punkte(this.leinwand?90:40,.09,this.bombe),this.brennt=!1}podest(){let e=new kt;e.position.y=-2.35,this.szene.add(e),this.podestG=e;let t=this.netz(new Bt(2.7,2.9,.22,72),new Mt({color:"#0c1228",metalness:.55,roughness:.5,envMapIntensity:.25}),0,0,0,e);t.castShadow=!1,this.ring=this.netz(new kr(2.62,.035,10,96),new In({color:"#ffc53d"}),0,.12,0,e),this.ring.rotation.x=Math.PI/2,this.ring.castShadow=!1;let n=this.netz(new Bt(1.5,2.4,1.5,48,1,!0),new In({transparent:!0,opacity:.16,side:_n,depthWrite:!1,blending:Fr,map:on(8,128,(r,s,o)=>{let a=r.createLinearGradient(0,0,0,o);a.addColorStop(0,"#000"),a.addColorStop(1,"#ffb43b"),r.fillStyle=a,r.fillRect(0,0,s,o)})}),0,.85,0,e);n.castShadow=n.receiveShadow=!1}runde(e){this.leere(),this.typen=e.typen;let t=this.m;this.module=[],this.ziele=[];let n=rf[e.typen.length]||rf[7],r=new Set([1,...n]),s=(()=>{let l=nn/2,c=nn/2-.09,h=new Ir,u=new $i;return h.moveTo(-l,-l),h.lineTo(l,-l),h.lineTo(l,l),h.lineTo(-l,l),h.closePath(),u.moveTo(-c,-c),u.lineTo(-c,c),u.lineTo(c,c),u.lineTo(c,-c),u.closePath(),h.holes.push(u),new Cs(h,{depth:.09,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2})})();this.platzGruppe=l=>{let c=new kt,h=l>5,u=l%6;return c.position.set((h?-1:1)*$x(u%3),qx(Math.floor(u/3)),(h?-1:1)*(Jn/2)),c.rotation.y=h?Math.PI:0,this.wechsel.add(c),c},this.bauUhr(this.platzGruppe(1),s,e.fehler||0),e.typen.forEach((l,c)=>{let h=this.platzGruppe(n[c]),u=Ft.module.find(g=>g.id===l),d={i:c,typ:l,platz:n[c],g:h,fertig:!1,klappen:[]};this.netz(s,t.stahl,0,0,0,h),d.led=this.netz(new Lr(.042,14,10),new Mt({color:"#3a0d0a",emissive:"#ff3a22",emissiveIntensity:1.4,roughness:.3}),nn/2-.045,nn/2-.045,.1,h),d.led.castShadow=!1;let f=nn-.18;if(this.leinwand){d.innen=this.netz(new tn(f,f),new Mt({color:"#0b120e",emissive:"#ffffff",emissiveIntensity:0,emissiveMap:this.gutTextur(),roughness:.6}),0,0,.012,h);let g=rh(512,512,(b,m,x)=>this.maleKlappe(b,m,x,l,u));for(let b of[-1,1]){let m=new kt;m.position.set(b*f/2,0,.07),h.add(m);let x=new Wi(g);x.colorSpace=Ot,x.anisotropy=4,x.repeat.set(.5,1),x.offset.set(b<0?0:.5,0);let _=new Mt({map:x,metalness:.7,roughness:.42,bumpMap:x,bumpScale:.8});this.netz(new sn(f/2-.006,f,.035),[t.stahl,t.stahl,t.stahl,t.stahl,_,t.stahl],-b*f/4,0,0,m),d.klappen.push({angel:m,s:b})}}else{d.tafel=new Mt({map:on(384,384,(b,m,x)=>this.maleTafel(b,m,x,l,u,!1)),roughness:.42,metalness:.25,emissive:"#ffffff",emissiveIntensity:.22}),d.tafel.emissiveMap=d.tafel.map;let g=this.netz(new sn(f,f,.05),[t.dunkel,t.dunkel,t.dunkel,t.dunkel,d.tafel,t.dunkel],0,0,.035,h);g.userData.i=c,this.ziele.push(g)}this.module.push(d)});let o=[this.dekoGitter,this.dekoSchild,this.dekoStreifen],a=0;for(let l=0;l<12;l++)if(!r.has(l)){let c=this.platzGruppe(l);o[(a+++l)%3].call(this,c)}this.merkmale(e.M),e.fertig?.forEach((l,c)=>{l&&this.fertig(c,!0)})}leere(){this.wechsel.traverse(e=>{e.isMesh&&(e.geometry.dispose(),(Array.isArray(e.material)?e.material:[e.material]).forEach(t=>{Object.values(this.m).includes(t)||(t.map?.dispose(),t.dispose())}))}),this.wechsel.clear()}gutTextur(){return this._gut??=on(256,256,(e,t,n)=>{let r=e.createRadialGradient(t/2,n/2,10,t/2,n/2,t*.7);r.addColorStop(0,"#2fe07a"),r.addColorStop(1,"#06361c"),e.fillStyle=r,e.fillRect(0,0,t,n),e.strokeStyle="#f2fff6",e.lineWidth=30,e.lineCap=e.lineJoin="round",e.beginPath(),e.moveTo(66,134),e.lineTo(112,180),e.lineTo(194,78),e.stroke()})}maleKlappe(e,t,n,r,s){let o=e.createLinearGradient(0,0,t,n);o.addColorStop(0,"#9aa5b5"),o.addColorStop(.5,"#c6ced9"),o.addColorStop(1,"#818c9d"),e.fillStyle=o,e.fillRect(0,0,t,n),dl(e,t,n,90,.22),e.save(),e.beginPath(),e.rect(0,0,t,58),e.rect(0,n-58,t,58),e.clip(),af(e,t,n,34),e.restore(),sf(e,r,t/2,n*.43,210,"#1b2233",6.5),ln(e,s.name,t/2,n*.755,74,"#1b2233","Titel",t*.9),e.fillStyle="rgba(0,0,0,.55)",e.fillRect(t/2-3,0,6,n)}maleTafel(e,t,n,r,s,o){let a=e.createLinearGradient(0,0,0,n);a.addColorStop(0,o?"#1c7a44":"#f8ecca"),a.addColorStop(1,o?"#0c3f22":"#dcc792"),e.fillStyle=a,e.fillRect(0,0,t,n);let l=o?"#dfffe9":"#1d2436";e.fillStyle=o?"#0a2f1a":"#1d2436",e.fillRect(0,0,t,84),ln(e,s.name,t/2,45,62,o?"#8ff0b2":"#ffc53d","Titel",t*.92),o?(e.strokeStyle=l,e.lineWidth=34,e.lineCap=e.lineJoin="round",e.beginPath(),e.moveTo(t*.27,n*.62),e.lineTo(t*.44,n*.77),e.lineTo(t*.74,n*.42),e.stroke()):sf(e,r,t/2,n*.61,210,l,6)}bauUhr(e,t,n){let r=this.m;this.netz(t,r.messing,0,0,0,e),this.netz(new tn(nn-.16,nn-.16),r.schwarz,0,0,.01,e),this.uhrC=rh(384,224,()=>{}),this.uhrT=new Wi(this.uhrC),this.uhrT.colorSpace=Ot;let s=this.netz(new Jt(.88,.52,.06,3,.03),r.dunkel,0,.17,.04,e);s.castShadow=!1;let o=this.netz(new tn(.8,.46),new In({map:this.uhrT,toneMapped:!1}),0,.17,.0725,e);o.castShadow=!1,this.uhrLicht=new Pn("#ff6a1c",1.6,2.2),this.uhrLicht.position.set(0,.17,.5),e.add(this.uhrLicht),this.uhrS=-1,this.uhr(this.uhrWert??300),this.sicher=[0,1,2].map(a=>{let l=(a-1)*.29,c=new kt;c.position.set(l,-.29,.08),e.add(c);for(let u of[-.13,.13])this.netz(new Bt(.072,.072,.08,18),r.messing,0,u,0,c);this.netz(new Bt(.06,.06,.2,18,1,!0),r.glas,0,0,0,c).castShadow=!1;let h=this.netz(new Bt(.014,.014,.2,8),new In({color:"#ffd98a"}),0,0,0,c);return h.castShadow=!1,{q:c,draht:h}}),this.fehler(n,!0)}dekoGitter(e){let t=this.m;this.netz(new Jt(nn-.05,nn-.05,.05,2,.02),t.dunkel,0,0,.02,e);let n=new Jt(.8,.055,.05,2,.02);for(let r=0;r<6;r++)this.netz(n,t.stahl,0,-.33+r*.132,.055,e).rotation.x=.5}dekoTafel(e,t){this.netz(new Jt(nn-.05,nn-.05,.05,2,.02),this.m.stahl,0,0,.02,e),this.netz(new tn(.9,.9),new Mt({map:on(384,384,t),roughness:.55,metalness:.25}),0,0,.047,e).castShadow=!1}dekoSchild(e){this.dekoTafel(e,(t,n,r)=>{t.fillStyle="#f3b51d",t.fillRect(0,0,n,r),t.strokeStyle="#17191f",t.lineWidth=14,ih(t,14,14,n-28,r-28,26),t.stroke(),ln(t,"WUMMS",n/2,132,118,"#17191f","Titel",n*.82),ln(t,"3000",n/2,232,118,"#17191f"),ln(t,"nicht im Wohnzimmer",n/2,318,38,"#17191f","Eng"),dl(t,n,r,40,.3)})}dekoStreifen(e){this.dekoTafel(e,(t,n,r)=>{af(t,n,r,44),t.fillStyle="#e9dfc4",ih(t,40,120,n-80,144,10),t.fill(),ln(t,"Hier ist nichts",n/2,172,54,"#17191f"),ln(t,"Ehrlich.",n/2,226,38,"#8f2420","Eng"),dl(t,n,r,40,.3)})}merkmale(e){let t=this.m,n=h=>{let u=new kt;return u.position.x=h*er/2,u.rotation.y=h*Math.PI/2,this.wechsel.add(u),u},r=n(1),s=n(-1);this.netz(new Jt(1.24,.6,.05,2,.02),t.messing,0,.64,.02,r),this.netz(new tn(1.16,.52),new Mt({metalness:.35,roughness:.45,map:on(640,288,(h,u,d)=>{let f=h.createLinearGradient(0,0,u,d);f.addColorStop(0,"#dfe4ea"),f.addColorStop(.5,"#ffffff"),f.addColorStop(1,"#c9d0d8"),h.fillStyle=f,h.fillRect(0,0,u,d),dl(h,u,d,50,.16),ln(h,"SERIENNUMMER",u/2,52,46,"#8f2420","Eng"),ln(h,e.serie,u/2,176,176,"#11151f","Titel",u*.94)})}),0,.64,.05,r).castShadow=!1,Ft.schilder.forEach((h,u)=>{let d=e.schilder[h],f=(u%2?1:-1)*.32,g=-.16-Math.floor(u/2)*.5;this.netz(new Jt(.6,.42,.09,3,.03),t.dunkel,f,g,.035,r);let b=on(256,170,(m,x,_)=>{if(m.fillStyle=d?"#ffcf4a":"#20242e",m.fillRect(0,0,x,_),d){let A=m.createRadialGradient(x/2,_/2,10,x/2,_/2,x*.6);A.addColorStop(0,"#fff6cf"),A.addColorStop(1,"rgba(255,190,40,0)"),m.fillStyle=A,m.fillRect(0,0,x,_)}ln(m,h,x/2,_/2+6,118,d?"#3a1d00":"#59606f","Titel",x*.88)});this.netz(new tn(.52,.345),d?new In({map:b,toneMapped:!1}):new Mt({map:b,roughness:.3}),f,g,.083,r).castShadow=!1}),this.netz(new Jt(1.28,1.02,.06,3,.03),t.dunkel,0,.5,.01,s),this.netz(new tn(1.18,.92),t.schwarz,0,.5,.045,s).castShadow=!1;let o=new Mt({roughness:.38,metalness:.45,map:on(256,256,(h,u,d)=>{h.fillStyle="#1b1d24",h.fillRect(0,0,u,d),h.fillStyle="#d98b22",h.fillRect(0,0,u,d*.3);for(let f of[.25,.75])h.save(),h.translate(u*f,d*.65),h.rotate(-Math.PI/2),ln(h,"ZAPP",0,0,54,"#ffc53d"),h.restore()})});for(let h=0;h<4;h++){let u=(h-1.5)*.28;for(let d of[.07,.93])this.netz(new Jt(.2,.05,.12,2,.015),t.stahl,u,d,.08,s);h>=e.batterien||(this.netz(new Bt(.115,.115,.7,24),[o,t.stahl,t.messing],u,.48,.13,s).rotation.y=-Math.PI/4,this.netz(new Bt(.045,.045,.07,16),t.stahl,u,.86,.13,s))}let a=new Mt({transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}),l=this.netz(new tn(1.06,.92),a,0,-.62,.02,s);l.rotation.z=.09,l.castShadow=!1,l.visible=!1;let c=new Image;c.onload=()=>{this.lebt&&(a.map=on(720,620,(h,u,d)=>{h.lineJoin="round",h.fillStyle="#fff",ih(h,12,12,u-24,d-24,90),h.fill(),h.drawImage(c,60,40,u-120,(u-120)*62/72)}),a.needsUpdate=!0,l.visible=!0)},c.src="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="620" viewBox="0 0 72 62" fill="none" stroke="#14181f" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round">${tf[e.aufkleber]}</svg>`)}spiele(e,t,n){let r={t:0,dauer:e,f:t,fertig:n};return this.anim.add(r),t(0),r}uhr(e,t=e<=30){this.uhrWert=e,!(!this.uhrC||e===this.uhrS&&t===this.uhrE)&&(this.uhrS=e,this.uhrE=t,Qx(this.uhrC.getContext("2d"),384,224,e,t),this.uhrT.needsUpdate=!0,this.uhrLicht&&(this.uhrLicht.color.set(t?"#ff2a12":"#ff6a1c"),this.uhrLicht.intensity=t?4:1.6))}fertig(e,t){let n=this.module?.[e];if(!(!n||n.fertig))if(n.fertig=!0,n.led.material.color.set("#0c3a1e"),n.led.material.emissive.set("#3dff8a"),n.led.material.emissiveIntensity=2.2,this.leinwand){let r=s=>{let o=t?1:s<.7?1.12*Math.sin(s/.7*Math.PI/2):1.12-.12*Math.sin((s-.7)/.3*Math.PI/2);n.klappen.forEach(({angel:a,s:l})=>{a.rotation.y=l*1.95*o}),n.innen.material.emissiveIntensity=1.25*Math.min(1,o)};t?r(1):this.spiele(.55,r)}else{let r=Ft.module.find(s=>s.id===n.typ);n.tafel.map.dispose(),n.tafel.map=n.tafel.emissiveMap=on(384,384,(s,o,a)=>this.maleTafel(s,o,a,n.typ,r,!0)),n.tafel.needsUpdate=!0}}fehler(e,t){this.sicher?.forEach((n,r)=>{let s=r<e;s&&n.draht.visible&&!t&&(this.wackel=1,this.spritz()),n.draht.visible=!s})}spritz(){for(let e=0;e<24;e++)this.funke(this.fk,new B((e%3-1)*.29,.3,Jn/2+.15),2.6,.7,"#ffcf6a")}zuend(e,t=1){this.brennt=e,this.rest=Math.max(.02,Math.min(1,t));let n=Math.max(1,Math.round(this.rest*this.schnurN));this.lunte.geometry.setDrawRange(0,n*8*6),this.glut.visible=e,this.glutLicht.visible=e;let r=this.schnur.getPoint(n/this.schnurN);this.glut.position.copy(r),this.glutLicht.position.copy(r)}funke(e,t,n,r,s){let o=e.t[e.i=(e.i+1)%e.t.length],a=Math.random()*tr,l=Math.random()*2-1,c=Math.sqrt(1-l*l),h=n*(.4+Math.random()*.6);Object.assign(o,{x:t.x,y:t.y,z:t.z,vx:Math.cos(a)*c*h,vy:l*h+n*.25,vz:Math.sin(a)*c*h,l:r,a:r,f:(this._f??=new Map).get(s)||(this._f.set(s,new je(s)),this._f.get(s))})}rechne(e,t,n,r=1){let s=e.p.geometry.attributes.position,o=e.p.geometry.attributes.color;e.t.forEach((a,l)=>{if(a.l<=0){a.l>-1&&(s.setXYZ(l,999,999,999),a.l=-1);return}a.l-=t,a.vy-=n*t;let c=Math.pow(r,t*60);a.vx*=c,a.vy*=c,a.vz*=c,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t;let h=Math.max(0,a.l/a.a);s.setXYZ(l,a.x,a.y,a.z),o.setXYZ(l,a.f.r*h,a.f.g*h,a.f.b*h*h)}),s.needsUpdate=o.needsUpdate=!0}knall(){this.zuend(!1),this.traeger.visible=!1;let e=260,t=this.m,n=this.traeger.position.clone(),r=new Mi(new sn(.24,.17,.025),new Mt({color:"#fff",metalness:.6,roughness:.5}),e),s=new Pt,o=["#7c1f22","#aab4c2","#e0a83c","#c3202b","#1b2030","#f3b51d"],a=Array.from({length:e},(f,g)=>{r.setColorAt(g,new je(o[g%6]));let b=Math.random()*tr,m=Math.random()*2-.8,x=3+Math.random()*9;return{p:new B((Math.random()-.5)*3,(Math.random()-.5)*2,(Math.random()-.5)*1.4).add(n),v:new B(Math.cos(b)*x*.8,m*x*.6+1.5,Math.sin(b)*x*.45-1),d:new B(Math.random()*9,Math.random()*9,Math.random()*9),s:.3+Math.random()**3*1.7}});r.frustumCulled=!1,this.szene.add(r);let l=this.punkte(700,1.7,this.szene),c=this.punkte(260,.16,this.szene),h=new Pn("#ffb04a",900,40);h.position.copy(n).z+=2,this.szene.add(h);for(let f=0;f<700;f++)this.funke(l,n,9,.6+Math.random()*1.3,["#ffb03a","#ff5a1a","#c92a0c","#ffe9a8"][f%4]);for(let f=0;f<260;f++)this.funke(c,n,13,1+Math.random()*2,"#ffc766");this.wackel=3;let u=0,d=5;this.knallTeile=[r,l.p,c.p,h],this.spiele(d,f=>{let g=Math.min(.05,(f-u)*d);u=f,g&&(h.intensity*=Math.pow(.9,g*60),this.rechne(l,g,-.6,.94),this.rechne(c,g,4,.985),a.forEach((b,m)=>{b.v.y-=6.5*g,b.p.addScaledVector(b.v,g),b.p.y<-2.15&&(b.p.y=-2.15,b.v.y*=-.35,b.v.x*=.7,b.v.z*=.7,b.d.multiplyScalar(.6)),s.position.copy(b.p),s.rotation.set(b.d.x*f*2,b.d.y*f*2,b.d.z*f*2),s.scale.setScalar(b.s),s.updateMatrix(),r.setMatrixAt(m,s.matrix)}),r.instanceMatrix.needsUpdate=!0)})}sieg(){this.zuend(!1),this.schweif=this.punkte(160,.22,this.bombe),this.raketen.forEach((e,t)=>setTimeout(()=>{if(!this.lebt||!this.schweif)return;let n=0;this.spiele(2.2,r=>{e.position.y=e.userData.heim.y+14*r*r;let s=e.position.clone();if(r>n&&r<.95)for(let o=0;o<3;o++)this.funke(this.schweif,s,.7,.8,"#ffd27a");n=r},()=>{e.visible=!1})},250+t*420))}ganz(){this.anim.clear(),this.traeger.visible=!0,this.knallTeile?.forEach(e=>this.szene.remove(e)),this.knallTeile=null,this.schweif&&(this.bombe.remove(this.schweif.p),this.schweif=null),this.raketen.forEach(e=>{e.position.copy(e.userData.heim),e.visible=!0}),this.wackel=0,this.nah=this.zielNah=0,this.zuend(!1,1)}dreh(e,t,n){this.zielYaw=e,this.zielPitch=Math.max(-1.25,Math.min(1.25,t)),n&&(this.yaw=this.zielYaw,this.pitch=this.zielPitch)}schieb(e,t){this.zielYaw+=e,this.dreh(this.zielYaw,this.zielPitch+t)}platz(e){return this.module[e].platz}schau(e,t){let n=this.platz(e)>5?Math.PI:0,r=Math.round((this.zielYaw-n)/tr)*tr+n;this.dreh(r,0),this.zielNah=t?1:0;let s=this.module[e].g.position;this.nahOrt=new B((n?-1:1)*s.x,s.y,0)}weg(){this.zielNah=0}treffer(e,t){let n=this.flaeche.getBoundingClientRect(),r=new Fs;r.setFromCamera(new ve((e-n.left)/n.width*2-1,1-(t-n.top)/n.height*2),this.kam);let s=r.intersectObject(this.bombe,!0).find(o=>o.object.isMesh);return s&&s.object.userData.i!==void 0?s.object.userData.i:-1}groesse(){let e=this.flaeche.parentElement,t=Math.max(1,e.clientWidth),n=Math.max(1,e.clientHeight),r=Math.min(devicePixelRatio||1,this.leinwand?1.5:2,Math.sqrt((this.leinwand?32e5:16e5)/(t*n)))*[1,.85,.72,.6,.5][this.stufe||0];this.r.setPixelRatio(r),this.r.setSize(t,n,!1),this.kam.aspect=t/n;let s=this.kam.fov*Math.PI/360,o=Math.atan(Math.tan(s)*this.kam.aspect);this.abstand=this.leinwand?9.6:Math.max(2.35/Math.tan(o),2.9/Math.tan(s)),this.kam.updateProjectionMatrix()}sparen(e){if(this.stufe>=2&&this.leinwand&&(this.r.shadowMap.needsUpdate=(this.takt=(this.takt||0)+1)%3===0),this.fest||e>250||e<1)return;let t=this.probe??={n:0,s:0};if(t.s+=e,++t.n<70)return;let n=t.s/t.n;if(this.probe=null,n<21){this.zuletzt=n;return}let r=this.stufe||0;if(r===0&&(this.vorher=n),r>=2&&n>this.vorher*.9){this.stufe=0,this.fest=!0,this.r.shadowMap.autoUpdate=!0,this.groesse();return}if(r>=(this.leinwand?4:2)){this.fest=!0;return}this.stufe=r+1,this.stufe>=2&&(this.r.shadowMap.autoUpdate=!1),this.groesse()}bild(e){let t=e-this.letzte,n=Math.max(0,Math.min(.05,t/1e3));this.letzte=e,this.sparen(t),this.zeit+=n;let r=1-Math.pow(6e-4,n),s=1-Math.pow(.02,n);this.selbst&&(this.zielYaw+=this.selbst*n),this.yaw+=(this.zielYaw-this.yaw)*r,this.pitch+=(this.zielPitch-this.pitch)*r,this.nah+=(this.zielNah-this.nah)*r;for(let f of["x","y","s"])this.lage[f]+=(this.zielLage[f]-this.lage[f])*s;let o=this.leinwand?Math.sin(this.zeit*1.3)*.04:0;this.traeger.position.set(this.lage.x,this.lage.y+o-(this.leinwand?0:.32)*(1-this.nah),0),this.traeger.scale.setScalar(this.lage.s),this.kipp.rotation.x=this.pitch,this.bombe.rotation.y=this.yaw,this.podestG&&(this.podestG.position.x=this.lage.x,this.podestG.position.y=-2.4*this.lage.s+this.lage.y,this.podestG.scale.setScalar(this.lage.s));for(let f of this.anim)f.t=Math.min(1,f.t+n/f.dauer),f.f(f.t),f.t>=1&&(this.anim.delete(f),f.fertig?.());if(this.brennt){let f=this.glut.position;for(let g=0;g<(this.leinwand?2:1);g++)this.funke(this.fk,f,1.5,.45,Math.random()<.5?"#ffd27a":"#ff8a2a");this.glutLicht.intensity=5+Math.random()*5,this.glut.scale.setScalar(.8+Math.random()*.6)}this.rechne(this.fk,n,3.2),this.schweif&&this.rechne(this.schweif,n,1);let a=.5+.5*Math.sin(this.zeit*5);this.module?.forEach(f=>{f.fertig||(f.led.material.emissiveIntensity=.5+1.8*a)}),this.wackel=Math.max(0,this.wackel-n*1.9);let l=this.wackel*this.wackel*.06,c=()=>(Math.random()-.5)*l,h=this.nahOrt,u=this.nah,d=this.abstand*(1-u)+3.1*u;this.kam.position.set((h?h.x*u:0)+c(),(this.leinwand?.75:.1)*(1-u)+(h?h.y*u:0)+c(),d+(u?.8*u:0)),this.kam.lookAt((h?h.x*u:0)+c(),(h?h.y*u:0)+(this.leinwand?.12:0)*(1-u),0),this.r.render(this.szene,this.kam)}ende(){this.lebt=!1,cancelAnimationFrame(this.raf),this.beob.disconnect(),this.leere(),this.szene.traverse(e=>{e.geometry?.dispose?.()}),this.umgebung.dispose(),this.r.dispose(),this.r.forceContextLoss()}};var of=["#ffc53d","#ff4d3a","#3fb4ff","#8ee04a","#ff5fae","#b98cff"],sh=i=>i[Math.floor(Math.random()*i.length)],ml=class{constructor(e,t){this.ton=t,this.bild=document.createElement("canvas"),this.feuer=document.createElement("canvas"),this.bild.className="stadt",this.feuer.className="feuer",e.append(this.feuer,this.bild),this.g=this.feuer.getContext("2d"),this.teile=[],this.raketen=[],this.art="fern",this.naechste=0,this.alt=0,this.lebt=!0,this.beob=new ResizeObserver(()=>this.mass()),this.beob.observe(e),this.mass();let n=r=>{this.lebt&&(this.raf=requestAnimationFrame(n),this.zeichne(r))};this.raf=requestAnimationFrame(n)}mass(){let e=this.bild.parentElement,t=this.B=Math.max(1,e.clientWidth),n=this.H=Math.max(1,e.clientHeight),r=this.f=Math.min(1,1400/t);this.feuer.width=t*r,this.feuer.height=n*r,this.g.setTransform(r,0,0,r,0,0),this.bild.width=t,this.bild.height=n,this.stadt(this.bild.getContext("2d"),t,n)}stadt(e,t,n){let r=Ft.zufall(2026),s=n/1080,o=n;e.clearRect(0,0,t,n);let a=(b,m,x,_,A)=>{e.beginPath(),e.moveTo(0,o);let w=R=>n*b-m*s*(Math.sin(R/t*5.2+_)*.6+Math.sin(R/t*11+_*2)*.25+Math.sin(R/t*2.3+_)*.6);for(let R=0;R<=t;R+=8)e.lineTo(R,w(R));e.lineTo(t,o),e.closePath(),e.fillStyle=x,e.fill();for(let R=0;R<A;R++){let T=r()*t,p=w(T)+14*s+r()*90*s;e.fillStyle=`rgba(255,${190+r()*50|0},120,${.25+r()*.5})`,e.fillRect(T,p,2.2*s,2.2*s)}return w},l=a(.6,80,"#131d45",.4,30);a(.68,55,"#0e1739",2.1,90);{let b=t*.86,m=l(b)+4*s;e.fillStyle="#131d45",e.fillRect(b,m-46*s,15*s,50*s),e.beginPath(),e.moveTo(b-3*s,m-46*s),e.lineTo(b+7.5*s,m-66*s),e.lineTo(b+18*s,m-46*s),e.fill(),e.fillStyle="#ffc97a",e.fillRect(b+6*s,m-36*s,3*s,5*s)}let c=(b,m,x,_,A,w,R,T=3.4)=>{for(let p=b+A*.6;p<b+x-T*s;p+=A)for(let v=m+w*.6;v<m+_-T*s;v+=w)r()<R&&(e.fillStyle=r()<.15?"#bcd6ff":`rgba(255,${196+r()*40|0},${110+r()*40|0},${.55+r()*.45})`,e.fillRect(p,v,T*s,T*1.35*s))},h=(b,m,x,_,A)=>{b*=s,m*=s,x*=s;let w=o-x;e.fillStyle=_,e.fillRect(b,w,m,x),A&&(e.beginPath(),e.moveTo(b-4*s,w),e.lineTo(b+m*.5,w-A*s),e.lineTo(b+m+4*s,w),e.fill()),c(b,w,m,x,13*s,18*s,.42)},u=t/s,d="#0a1030",f="#060a20";for(let b=-20;b<u;){let m=50+r()*80;h(b,m,150+r()*90,d,r()<.7?22+r()*26:0),b+=m+2}{let b=u*.155*s,m=118*s,x=610*s,_=o-x,A=e.createLinearGradient(b,0,b+m,0);A.addColorStop(0,"#0c1436"),A.addColorStop(.35,"#2a3c7c"),A.addColorStop(1,"#090f2a"),e.fillStyle=A,e.fillRect(b,_,m,x),e.beginPath(),e.ellipse(b+m/2,_,m/2,9*s,0,0,7),e.fill();for(let w=0;w<27;w++){let R=_+(18+w*21)*s;for(let T=0;T<11;T++){let p=(T+.5)/11*Math.PI,v=b+m/2-Math.cos(p)*m/2*.95;r()<.62&&(e.fillStyle=`rgba(255,${200+r()*40|0},130,${(.35+r()*.65)*(.35+.65*Math.sin(p))})`,e.fillRect(v-3.4*s*Math.sin(p),R,6.8*s*Math.sin(p),9*s))}}e.fillStyle="#1a2653",e.fillRect(b+m*.18,_-26*s,m*.64,22*s),e.fillStyle="#ffcf6a",e.fillRect(b+m*.2,_-18*s,m*.6,7*s),e.fillStyle="#1a2653",e.fillRect(b+m*.48,_-92*s,4*s,68*s),e.fillStyle="#ff4a4a",e.beginPath(),e.arc(b+m*.5,_-94*s,4.5*s,0,7),e.fill()}{let b=u*.29*s,m=o-330*s;e.fillStyle="#0c1335",e.fillRect(b,m,62*s,330*s),e.fillRect(b+50*s,o-215*s,190*s,215*s),e.beginPath(),e.moveTo(b+50*s,o-214*s),e.lineTo(b+78*s,o-300*s),e.lineTo(b+222*s,o-300*s),e.lineTo(b+246*s,o-214*s),e.fill(),e.beginPath(),e.moveTo(b-4*s,m),e.quadraticCurveTo(b+2*s,m-40*s,b+20*s,m-46*s),e.lineTo(b+20*s,m-72*s),e.quadraticCurveTo(b+31*s,m-92*s,b+31*s,m-140*s),e.quadraticCurveTo(b+31*s,m-92*s,b+42*s,m-72*s),e.lineTo(b+42*s,m-46*s),e.quadraticCurveTo(b+60*s,m-40*s,b+66*s,m),e.fill(),e.fillStyle="#ffd98a",e.beginPath(),e.arc(b+31*s,m+44*s,12*s,0,7),e.fill(),e.strokeStyle="#0c1335",e.lineWidth=2*s,e.beginPath(),e.moveTo(b+31*s,m+44*s),e.lineTo(b+31*s,m+35*s),e.moveTo(b+31*s,m+44*s),e.lineTo(b+28*s,m+37*s),e.stroke();for(let x=0;x<5;x++){let _=b+(86+x*32)*s;e.fillStyle="rgba(255,200,110,.75)",e.beginPath(),e.moveTo(_-6*s,o-80*s),e.lineTo(_-6*s,o-150*s),e.quadraticCurveTo(_,o-172*s,_+6*s,o-150*s),e.lineTo(_+6*s,o-80*s),e.fill()}}{let b=u*.76*s,m=84*s,x=330*s;e.fillStyle="#0d1538",e.fillRect(b,o-x,m,x),c(b,o-x,m,x,11*s,15*s,.6),e.fillStyle="#7fb4ff",e.fillRect(b+6*s,o-x+5*s,m-12*s,4*s);let _=u*.9*s;e.fillStyle="#17214d",e.beginPath(),e.arc(_,o-150*s,92*s,Math.PI,0),e.fill(),e.fillRect(_-92*s,o-150*s,184*s,150*s);let A=e.createLinearGradient(_-92*s,0,_+92*s,0);A.addColorStop(0,"rgba(120,170,255,.05)"),A.addColorStop(.35,"rgba(150,190,255,.35)"),A.addColorStop(1,"rgba(120,170,255,0)"),e.fillStyle=A,e.beginPath(),e.arc(_,o-150*s,92*s,Math.PI,0),e.fill();for(let w=0;w<9;w++)e.fillStyle="#ffcf80",e.fillRect(_+(-78+w*18)*s,o-120*s,8*s,34*s)}for(let b=-30;b<u;){let m=60+r()*100;h(b,m,40+r()*80,f,20+r()*34),b+=m+4}let g=e.createLinearGradient(0,n*.72,0,n);g.addColorStop(0,"rgba(5,8,26,0)"),g.addColorStop(1,"rgba(5,8,26,.72)"),e.globalCompositeOperation="source-atop",e.fillStyle=g,e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}zeig(e){this.art=e,this.naechste=0,this.bis=e==="sieg"?performance.now()+22e3:e==="knall"?performance.now()+2500:1/0,e==="spiel"&&(this.raketen=[])}platz(e){let t=e.fern,n=t?34:230,r=sh(of),s=Math.random()<.4?sh(of):r,o=sh(["kugel","kugel","ring","palme","doppel"]),a=(t?.38:1.9)*this.H/900;for(let l=0;l<n&&this.teile.length<2200;l++){let c=l/n*Math.PI*2+Math.random()*.1,h=(o==="ring"?3.6:o==="doppel"?l%2?4:2:Math.sqrt(Math.random())*4.4)*a;this.teile.push({x:e.x,y:e.y,vx:Math.cos(c)*h,vy:Math.sin(c)*h-(o==="palme"?1.3*a:0),l:1,a:(o==="palme"?.008:.013)*(t?1.3:1),f:l%2?r:s,d:t?1.4:4.6})}if(!t){let l=this.g,c=190*this.H/1080,h=l.createRadialGradient(e.x,e.y,0,e.x,e.y,c);h.addColorStop(0,"#fffbe8"),h.addColorStop(.15,r+"aa"),h.addColorStop(1,r+"00"),l.globalAlpha=1,l.fillStyle=h,l.fillRect(e.x-c,e.y-c,c*2,c*2)}t||this.ton?.peng?.(.24)}zeichne(e){let t=this.g,{B:n,H:r}=this,s=Math.max(0,Math.min(3,(e-this.alt)/16.7));if(this.alt=e,this.art!=="spiel"&&e>this.naechste&&e<this.bis){let o=this.art==="sieg";for(let a=0;a<(o?2:1);a++){let l=n*(.08+Math.random()*.84);this.raketen.push({x:l,y:r*(o?.9:.66),vx:(Math.random()-.5)*(o?1.6:.4),vy:-r/(o?60:150)*(.8+Math.random()*.35),z:e+(o?720:620)+Math.random()*260,fern:!o})}this.naechste=e+(o?430:1500+Math.random()*1800)}if(!this.teile.length&&!this.raketen.length){this.leer||(t.clearRect(0,0,n,r),this.leer=!0);return}this.leer=!1,t.globalCompositeOperation="destination-out",t.globalAlpha=(this.nr=(this.nr||0)+1)%6?.05:.36,t.fillStyle="#000",t.fillRect(0,0,n,r),t.globalCompositeOperation="source-over",t.lineCap="round",this.raketen=this.raketen.filter(o=>(o.x+=o.vx*s,o.y+=o.vy*s,o.vy*=.992,e>o.z?(this.platz(o),!1):(t.globalAlpha=.8,t.strokeStyle="#ffe2a0",t.lineWidth=o.fern?1.2:2.6,t.beginPath(),t.moveTo(o.x,o.y),t.lineTo(o.x-o.vx*5,o.y-o.vy*5),t.stroke(),!0))),this.teile=this.teile.filter(o=>(o.x+=o.vx*s,o.y+=o.vy*s,o.vx*=.982,o.vy=o.vy*.982+.032*s,o.l-=o.a*s,o.l<=0?!1:(t.globalAlpha=Math.min(1,o.l*1.6),t.strokeStyle=o.l>.93?"#fff":o.f,t.lineWidth=o.d,t.beginPath(),t.moveTo(o.x,o.y),t.lineTo(o.x-o.vx*6,o.y-o.vy*6),t.stroke(),!0))),t.globalAlpha=1,t.globalCompositeOperation="source-over"}ende(){this.lebt=!1,cancelAnimationFrame(this.raf),this.beob.disconnect(),this.bild.remove(),this.feuer.remove()}};var Yx=i=>i[Math.floor(Math.random()*i.length)],ah=i=>Ft.stufen.find(e=>e.id===i),lf=i=>Ft.module.find(e=>e.id===i).name,Jx=()=>new Proxy({},{get:(i,e)=>e in i?i[e]:()=>{},set:(i,e,t)=>(i[e]=t,!0)});function Kx(i){let{ton:e}=i,t=nf('<div class="bombe leinwand"><div class="himmel"></div><div class="buehne"><canvas></canvas></div><div class="blitz"></div><div class="hud"></div><div class="spruch" role="status"></div></div>');i.root.append(t);let n=W=>t.querySelector(W),r=n(".hud"),s=new ml(n(".himmel"),e),o;try{o=new pl(n(".buehne canvas"),{leinwand:!0})}catch(W){console.error(W),o=Jx()}let a={phase:"wahl",runde:1,siege:0,knaller:0,extra:!1,stufe:"einstieg",dran:null,seiten:{},...i.gemerkt?.()},l=null,c=-1,h=-1,u=0,d=0,f=!0,g=0,b=0,m=()=>i.spieler(),x=()=>m().filter(W=>W.online!==!1),_=W=>m().find(j=>j.id===W),A=()=>{l=Zh.runde(Ft.zufall(a.seed),a.stufe)},w=()=>{let{phase:W,runde:j,siege:Le,knaller:pe,extra:Ae,stufe:ae,dran:G,seiten:ee,seed:I,rn:O,fertig:V,fehler:ne,rest:ue,voll:Ue,sieg:be,warum:Ce,grund:N}=a;i.merk?.({phase:W,runde:j,siege:Le,knaller:pe,extra:Ae,stufe:ae,dran:G,seiten:ee,seed:I,rn:O,fertig:V,fehler:ne,rest:ue,voll:Ue,sieg:be,warum:Ce,grund:N})},R=()=>{w(),K(),i.neu()};a.seed!==void 0&&(A(),(a.phase==="spiel"||a.phase==="zaehl")&&(a.phase="pause",a.grund="Die Leinwand wurde neu geladen."));let T=W=>{let j=m(),Le=j.findIndex(pe=>pe.id===W);for(let pe=1;pe<=j.length;pe++){let Ae=j[(Le+pe+j.length)%j.length];if(Ae.online!==!1)return Ae.id}return null};function p(W){if(!l)return;let j=l.module.map(ee=>ee.typ),Le=m(),pe=Le.findIndex(ee=>ee.id===a.dran),Ae=[...Le.slice(pe+1),...Le.slice(0,Math.max(0,pe))].filter(ee=>ee.id!==a.dran&&ee.online!==!1).map(ee=>ee.id);if(W&&(a.seiten={}),delete a.seiten[a.dran],!Ae.length)return;if(W){let ee=Math.max(j.length,Ae.length);for(let I=0;I<ee;I++){let O=Ae[(I+a.runde)%Ae.length],V=j[I%j.length];(a.seiten[O]??=[]).includes(V)||a.seiten[O].push(V)}return}let ae=ee=>Ae.filter(I=>a.seiten[I]?.includes(ee)).length,G=()=>Ae.slice().sort((ee,I)=>(a.seiten[ee]?.length||0)-(a.seiten[I]?.length||0))[0];for(let ee of Ae)a.seiten[ee]?.length||(a.seiten[ee]=[j.slice().sort((I,O)=>ae(I)-ae(O))[0]]);for(let ee of j)ae(ee)||a.seiten[G()].push(ee)}function v(){a.phase="wahl",l=null,delete a.seed,o.ganz(),s.zeig("fern"),(!_(a.dran)||_(a.dran).online===!1)&&(a.dran=T(a.dran)),E(),R()}function E(){o.runde({typen:Ft.module.map(W=>W.id),M:{serie:"JE4-NA7",batterien:3,schilder:{HUI:!0,ZACK:!0},aufkleber:"Katze"},fertig:[]}),o.uhrWert=300,o.uhrS=-1,o.uhr(300,!1),o.zuend(!0,1)}function S(W){x().length&&(a.stufe=W,(!_(a.dran)||_(a.dran).online===!1)&&(a.dran=T(a.dran)),a.seed=Math.floor(Math.random()*2**31),a.rn=Date.now(),A(),a.fertig=l.module.map(()=>!1),a.fehler=0,a.voll=a.rest=(ah(W).zeit+(a.extra?120:0))*1e3,a.phase="bereit",c=-1,p(!0),e.wusch(),o.ganz(),C(),s.zeig("fern"),R())}function C(){o.uhrWert=Math.ceil(a.rest/1e3),o.runde({typen:l.module.map(W=>W.typ),M:l.M,fertig:a.fertig,fehler:a.fehler}),h=-1,z()}function k(){if(a.phase!=="bereit"&&a.phase!=="pause")return;if(x().length<2){se("Ihr braucht mindestens zwei Handys.",!0);return}if(_(a.dran)?.online===!1){se(`Das Handy von ${_(a.dran).name} fehlt.`,!0);return}a.phase==="bereit"&&(o.selbst=0,o.dreh(Math.round((o.zielYaw||0)/(2*Math.PI))*2*Math.PI-.38,.2)),a.phase="zaehl",a.grund="",s.zeig("spiel");let W=3;R(),clearInterval(d);let j=()=>{let Le=n(".drei");Le&&(Le.textContent=W,Le.style.animation="none",Le.offsetWidth,Le.style.animation=""),e.ton(W?440:880,.18,{typ:"square",laut:.12})};j(),d=setInterval(()=>{if(--W>0){j();return}clearInterval(d),e.ton(880,.5,{typ:"square",laut:.14}),a.phase="spiel",u=performance.now(),R()},900)}function L(W=""){a.phase!=="spiel"&&a.phase!=="zaehl"||(X(),!(a.phase!=="spiel"&&a.phase!=="zaehl")&&(clearInterval(d),a.phase="pause",a.grund=W,R()))}function F(){if(!l||a.phase==="ende")return;let W=T(a.dran);!W||W===a.dran||(a.phase!=="bereit"&&L(),a.dran=W,p(a.phase==="bereit"),c=-1,R())}function H(W,j){a.phase="ende",a.sieg=W,a.warum=j,a[W?"siege":"knaller"]++,a.runde++;let Le=a.dran;a.dran=T(Le),a.warDran=Le;let pe=a.rn;n(".spruch").className="spruch",i.spieler().forEach(Ae=>i.direkt(Ae.id,{t:"ende",sieg:W})),t.classList.remove("eng"),W?(e.sieg(),o.zielPitch=.12,o.zielLage={x:0,y:-.02,s:.56},o.sieg(),setTimeout(()=>f&&a.phase==="ende"&&s.zeig("sieg"),900)):(e.peng(.9),e.rausch(2.6,.7,260),e.ton(70,1.6,{typ:"sawtooth",laut:.4,zu:24}),setTimeout(()=>f&&e.peng(.5),260),o.knall(),t.classList.add("knall"),setTimeout(()=>t.classList.remove("knall"),1700)),w(),K(!0),i.neu(),setTimeout(()=>{f&&a.phase==="ende"&&a.rn===pe&&K()},W?1700:1900)}function X(){if(!f||a.phase!=="spiel")return;let W=performance.now();if(a.rest-=W-u,u=W,a.rest<=0){a.rest=0,z(),H(!1,"Die Zeit ist abgelaufen.");return}z(),W-g>2e3&&(g=W,m().forEach(j=>j.online!==!1&&i.direkt(j.id,{t:"uhr",rest:a.rest,rn:a.rn}))),W-b>3e3&&(b=W,w())}function z(){let W=Math.ceil(a.rest/1e3);if(o.zuend(a.phase!=="ende",a.rest/(a.voll||1)),W===h)return;h=W,o.uhr(W,W<=30);let j=n(".uhr b");j&&(j.textContent=js(W));let Le=W<=30&&a.phase==="spiel";t.classList.toggle("eng",Le),a.phase==="spiel"&&(e.tick(Le),W<=10&&e.ton(W%2?660:880,.12,{typ:"square",laut:.08}))}let Y=setInterval(X,80),Z=0;function se(W,j){let Le=n(".spruch");Le.textContent=W,Le.className="spruch da"+(j?" rot":""),clearTimeout(Z),Z=setTimeout(()=>{Le.className="spruch"},3200)}let me=(W,j="froh")=>{try{return`<span class="figur" style="--f:${W.farbe||"#ffc53d"}">${jn(W.obst,j)}</span>`}catch{return`<span class="figur punktf" style="--f:${W.farbe||"#ffc53d"}"></span>`}},ye=()=>`<ul class="seitenliste">${m().filter(W=>W.id!==a.dran&&a.seiten[W.id]).map(W=>`<li class="${W.online===!1?"fort":""}">${me(W)}<b>${qr(W.name)}</b><span>${a.seiten[W.id].map(j=>`${nh(j)}${lf(j)}`).join("</span><span>")}</span></li>`).join("")}</ul>`,He=()=>`<div class="sicherungen" role="img" aria-label="${3-a.fehler} von 3 Sicherungen \xFCbrig">${[0,1,2].map(W=>`<i class="${W<a.fehler?"durch":""}"></i>`).join("")}</div>`;function K(W){let j=_(a.dran),Le=a.phase,pe=j?qr(j.name):"";if(t.dataset.phase=Le,o.selbst=Le==="wahl"||Le==="bereit"?.28:0,Le!=="ende"&&(o.zielLage=Le==="wahl"?{x:1.95,y:.6,s:.62}:Le==="bereit"?{x:-1.85,y:-.08,s:.8}:{x:0,y:-.1,s:.85}),W){r.innerHTML="";return}if(Le==="wahl")r.innerHTML=`<div class="wahl"><h1 class="titel">F\xFCnf vor <em>Wumms</em></h1><p class="lage">Die Bombe tickt mitten im Wohnzimmer. Eine Person kann sie bedienen, alle anderen haben die Anleitung auf dem Handy. Redet miteinander.</p>
        <p class="stand">${j?`Als N\xE4chstes entsch\xE4rft <b>${pe}</b>`:"Verbindet eure Handys"}${a.siege+a.knaller?`<span>${a.siege} gerettet, ${a.knaller} geknallt</span>`:""}</p></div>
        <div class="stufen">${Ft.stufen.map((Ae,ae)=>`<button type="button" data-stufe="${Ae.id}"><i class="staerke">${"<u></u>".repeat(ae+1)}</i><b class="titel">${Ae.name}</b><span>${Ae.was}</span><small>${Ae.module} Module, ${js(Ae.zeit+(a.extra?120:0))}</small></button>`).join("")}</div>
        <div class="unten"><button type="button" data-tu="extra" aria-pressed="${a.extra}"><i class="haken"></i>2 Minuten mehr Zeit</button><button type="button" data-tu="zurueck">Andere Spiele</button></div>`;else if(Le==="bereit")r.innerHTML=`<div class="ansage"><p class="klein">Runde ${a.runde}, ${ah(a.stufe).name}</p><h2 class="titel">${j?me(j,"denkt"):""}${pe} entsch\xE4rft</h2>${ye()}<div class="knoepfe"><button type="button" class="haupt" data-tu="los">Countdown starten</button><button type="button" data-tu="ersatz">Jemand anderes</button><button type="button" data-tu="wahl">Zur\xFCck</button></div></div>`;else if(Le==="ende"){let Ae=l?a.fertig.filter(G=>!G).length:0,ae=_(a.warDran);r.innerHTML=`<div class="ergebnis ${a.sieg?"gut":"schlecht"}"><h2 class="titel">${a.sieg?"Wohnzimmer gerettet":"Wumms!"}</h2><p>${a.sieg?`${js(Math.ceil(a.rest/1e3))} \xFCbrig, ${["keine Sicherung","eine Sicherung","zwei Sicherungen"][a.fehler]} verloren${ae?`. Gute H\xE4nde, ${qr(ae.name)}`:""}.`:`${a.warum} ${Ae===1?"Ein Modul war":Ae+" Module waren"} noch offen.`}</p><p class="klein">${j?`Als N\xE4chstes entsch\xE4rft <b>${pe}</b>, die Seiten wandern weiter.`:""}</p><div class="knoepfe"><button type="button" class="haupt" data-tu="nochmal">N\xE4chste Runde</button><button type="button" data-tu="wahl">Andere Stufe</button></div></div>`}else r.innerHTML=`<div class="oben"><div class="uhr"><b>${js(Math.ceil(a.rest/1e3))}</b>${He()}</div><div class="amwerk">${j?me(j,"denkt"):""}<div><b class="titel">${pe}</b><span>entsch\xE4rft</span></div></div></div>
        <div class="fuss">${l.module.map((Ae,ae)=>`<div class="mstand ${a.fertig[ae]?"fertig":""} ${c===ae?"blick":""}">${nh(Ae.typ)}<b>${lf(Ae.typ)}</b><small>${m().filter(G=>a.seiten[G.id]?.includes(Ae.typ)).map(G=>qr(G.name)).join(", ")||"niemand"}</small></div>`).join("")}</div>
        ${Le==="zaehl"?'<div class="drei titel">3</div>':""}${Le==="pause"?`<div class="pausiert"><h2 class="titel">Pause</h2><p>${qr(a.grund||"Die Uhr steht.")}</p><div class="knoepfe"><button type="button" class="haupt" data-tu="los">Weiter</button><button type="button" data-tu="ersatz">Jemand anderes \xFCbernimmt</button><button type="button" data-tu="wahl">Runde abbrechen</button></div></div>`:'<button type="button" class="pausek" data-tu="pause">Pause</button>'}`}let xe={los:k,pause:()=>L(),ersatz:F,wahl:v,nochmal:()=>S(a.stufe),extra:()=>{a.extra=!a.extra,R()},zurueck:()=>i.zurueck()};r.addEventListener("click",W=>{let j=W.target.closest("button");j&&(e.start(),e.klick(),j.dataset.stufe?S(j.dataset.stufe):xe[j.dataset.tu]?.())});let Ne=W=>{if(!W.target.closest?.("button,input")&&(W.key===" "||W.key==="Enter")){let j={bereit:k,spiel:L,pause:k,ende:xe.nochmal}[a.phase];j&&(W.preventDefault(),j())}};addEventListener("keydown",Ne);let Ve=W=>{let j=_(W);return!!j&&(j.host||!x().some(Le=>Le.host))};return _(a.dran)||(a.dran=T(null)),document.fonts.load("800 40px Titel").then(()=>document.fonts.load("600 40px Eng")).catch(()=>{}).then(()=>{f&&(l?(C(),a.phase==="ende"?(o.zuend(!1),s.zeig("fern")):s.zeig(a.phase==="bereit"?"fern":"spiel")):E(),K())}),K(),i.neu(),{nachricht(W,j){let Le=W===a.dran;if(j.t==="dreh"){Le&&["zaehl","spiel"].includes(a.phase)&&c<0&&o.dreh(+j.y||0,+j.p||0);return}if(j.t==="blick"){Le&&l&&["zaehl","spiel","pause"].includes(a.phase)&&(c=l.module[j.i]?j.i:-1,c>=0&&o.schau(c,!1),K());return}if(j.t==="gut"||j.t==="fehler"){if(!Le||j.rn!==a.rn||a.phase!=="spiel"||a.fertig[j.i]!==!1||(X(),a.phase!=="spiel"))return;if(j.t==="gut"){if(a.fertig[j.i]=!0,o.fertig(j.i),a.fertig.every(Boolean)){H(!0);return}e.gut(),se(Yx(["Eins weniger.","L\xE4uft bei euch.","Die Bombe schmollt.","Sauber."]))}else{if(a.fehler++,e.falsch(),e.rausch(.3,.35,3200),o.fehler(a.fehler),t.classList.remove("autsch"),t.offsetWidth,t.classList.add("autsch"),m().forEach(pe=>i.direkt(pe.id,{t:"fehler"})),a.fehler>=3){H(!1,"Die dritte Sicherung ist durch.");return}se(`${String(j.warum||"").slice(0,80)} Noch ${3-a.fehler} ${a.fehler===2?"Sicherung":"Sicherungen"}.`,!0)}R();return}if(j.t==="stufe"&&Ve(W)&&["wahl","ende"].includes(a.phase)&&ah(j.id))S(j.id);else if(j.t==="tu"&&xe[j.was]){let pe=Ve(W)||Le&&["los","pause","nochmal"].includes(j.was)||j.was==="pause",Ae={extra:["wahl"],nochmal:["ende"],wahl:["bereit","pause","ende"],ersatz:["bereit","pause"],los:["bereit","pause"],pause:["spiel","zaehl"],zurueck:["wahl"]}[j.was].includes(a.phase);pe&&Ae&&xe[j.was]()}},sicht(W){let j=_(a.dran),Le=W===a.dran,pe={phase:a.phase,runde:a.runde,siege:a.siege,knaller:a.knaller,extra:a.extra,stufe:a.stufe,stufen:Ft.stufen.map(({id:Ae,name:ae,was:G,module:ee,zeit:I})=>({id:Ae,name:ae,was:G,module:ee,zeit:I})),darf:Ve(W),am:Le,dran:j?{name:j.name,farbe:j.farbe}:null,zuWenig:x().length<2};return a.phase==="ende"?{...pe,sieg:a.sieg,warum:a.warum,rest:a.rest}:!l||a.phase==="wahl"?pe:(Object.assign(pe,{rn:a.rn,rest:a.rest,laeuft:a.phase==="spiel",fehler:a.fehler,grund:a.grund,geloest:a.fertig.filter(Boolean).length,zahl:l.module.length}),Le?a.phase==="bereit"?pe:{...pe,M:l.M,fertig:a.fertig,module:l.module.map(({typ:Ae,a:ae,loesung:G})=>({typ:Ae,a:ae,loesung:G})),dreh:[o.zielYaw,o.zielPitch]}:{...pe,seiten:a.seiten[W]||[]})},leute(){_(a.dran)?_(a.dran).online===!1&&(["spiel","zaehl"].includes(a.phase)?L(`Das Handy von ${_(a.dran).name} ist weg.`):a.phase==="wahl"&&(a.dran=T(a.dran))):(l&&["spiel","zaehl","pause","bereit"].includes(a.phase)&&L("Wer entsch\xE4rft hat, ist weg."),a.dran=T(null)),l&&a.phase!=="ende"&&p(!1),w(),(a.phase!=="ende"||r.innerHTML)&&K(),i.neu()},ende(){f=!1,clearInterval(Y),clearInterval(d),removeEventListener("keydown",Ne),o.ende(),s.ende(),t.remove()},_:{G:a,get R(){return l},b3:o}}}var cf={id:"bombe",name:"F\xFCnf vor Wumms",start:Kx};var hf={quiz:qh,bombe:cf},di=i=>document.querySelector(i),df="silvester-show",oh=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),jx=()=>{try{let i=JSON.parse(localStorage.getItem(df));return i&&Date.now()-i.zeit<14*36e5?i:null}catch{return null}},dt=jx()||{code:Ph(),spieler:[],spiel:null,merk:{}},gl=new URLSearchParams(location.search).get("raum");gl&&/^[A-Z2-9]{6}$/.test(gl)&&gl!==dt.code&&Object.assign(dt,{code:gl,spieler:[],spiel:null,merk:{}});dt.spieler.forEach(i=>{i.online=!1,i.letzt=0});var ea=()=>{try{localStorage.setItem(df,JSON.stringify({...dt,zeit:Date.now()}))}catch{}},cn=null,lh=null,ch=new URL("h/",location.href.split(/[?#]/)[0]).href+"#"+dt.code;function ff(i){let e=Ch(0,"M");e.addData(ch),e.make();let t=e.getModuleCount(),n="";for(let r=0;r<t;r++)for(let s=0;s<t;s++)e.isDark(r,s)&&(n+=`M${s} ${r}h1v1h-1Z`);return`<svg viewBox="-2 -2 ${t+4} ${t+4}" style="width:${i}px" shape-rendering="crispEdges" role="img" aria-label="QR-Code zum Mitspielen"><path fill="#fff" d="M-2-2h${t+4}v${t+4}h-${t+4}Z"/><path fill="#060a1c" d="${n}"/></svg>`}var e2=()=>ch.replace(/^https?:\/\//,"").replace(/\/?#.*/,""),hh=di("#lobby .buehne");hh.innerHTML=`<div class="grund"></div><section class="links"><h1 class="titel">Silvester<br><em>Show</em></h1><div class="qr">${ff(430)}</div><p>Handykamera drauf halten<br><b>${oh(e2())}</b>, Code <b class="code">${dt.code}</b></p></section><section class="rechts"><div class="leute"></div><div class="spiele"><button type="button" data-spiel="quiz"><span class="bild">${["apfel","zitrone","blaubeere"].map((i,e)=>jn(i,["froh","buzz","froh"][e])).join("")}</span><b class="titel">Obsthof Duell</b><span>Quizshow \xFCber 2026: raten, sch\xE4tzen, einf\xE4rben, buzzern</span></button><button type="button" data-spiel="bombe"><span class="bild"><svg viewBox="0 0 200 150"><path d="M118 44Q132 14 158 26" fill="none" stroke="#d9b26a" stroke-width="7"/><path d="M158 26l-4-20 11 13 15-10-7 16 16 8-19 2-3 17-8-15-17 5Z" fill="#ffc53d"/><circle cx="92" cy="92" r="52" fill="#1b2136" stroke="#5a6a92" stroke-width="5"/><path d="M92 40l18-10 20 13-7 19Z" fill="#5a6a92"/><path d="M60 78q8-18 25-22" stroke="#9db4dc" stroke-width="8" stroke-linecap="round" fill="none"/><rect x="58" y="88" width="68" height="28" rx="5" fill="#050807"/><text x="92" y="110" text-anchor="middle" font-family="Titel" font-weight="800" font-size="25" fill="#ff5a3c">00:05</text></svg></span><b class="titel">F\xFCnf vor Wumms</b><span>Einer entsch\xE4rft am Handy, die anderen haben das Handbuch</span></button></div></section>`;var pf=()=>{let i=Math.min(innerWidth/1920,innerHeight/1080);hh.style.transform=`translate(-50%,-50%) scale(${i})`};addEventListener("resize",pf);pf();var uf="";function uh(){let i=dt.spieler.length?dt.spieler.map(e=>`<div class="gast ${e.online?"":"weg"}" style="--p:${Kn(e.obst)}">${jn(e.obst,e.online?"froh":"denkt")}<b class="titel">${oh(e.name)}</b>${e.host?"<small>Spielleitung</small>":e.online?"":"<small>offline</small>"}<button type="button" data-raus="${e.id}" aria-label="${oh(e.name)} entfernen">\xD7</button></div>`).join(""):"<p>Noch niemand da. Der Erste, der scannt, darf sich das Obst aussuchen.</p>";i!==uf&&(uf=i,hh.querySelector(".leute").innerHTML=i)}document.addEventListener("click",i=>{let e=i.target.closest("[data-spiel],[data-raus],[data-menue]");if(!e)return;xi.start(),e.dataset.spiel&&xl(e.dataset.spiel),e.dataset.raus&&(dt.spieler=dt.spieler.filter(n=>n.id!==e.dataset.raus),ph());let t=e.dataset.menue;t==="ton"&&(xi.schalte(),di("[data-menue=ton]").textContent=xi.an?"Ton an":"Ton aus"),t==="qr"&&dh(),t==="voll"&&mf(),t==="lobby"&&fh()});var mf=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{});function dh(){let i=di("#qr");i.hidden=!i.hidden,i.hidden||(i.innerHTML=`<div>${ff(620)}<p class="titel">Code ${dt.code}</p></div>`)}di("#qr").addEventListener("click",dh);addEventListener("keydown",i=>{i.ctrlKey||i.metaKey||((i.key==="q"||i.key==="Q")&&dh(),(i.key==="v"||i.key==="V")&&mf(),(i.key==="m"||i.key==="M")&&di("[data-menue=ton]").click())});addEventListener("pointerdown",()=>xi.start());var t2=(i,e)=>({root:e,ton:xi,spieler:()=>dt.spieler.map(({letzt:t,...n})=>({...n,farbe:Kn(n.obst)})),neu:ta,direkt:(t,n)=>lh?.direkt(t,{spiel:i,d:n}),merk:t=>{dt.merk[i]=t,ea()},gemerkt:()=>dt.merk[i]||null,zurueck:fh});function xl(i,e){if(cn&&gf(),!hf[i])return;dt.spiel=i;let t=document.createElement("div");t.id="spiel",document.body.append(t),di("#lobby").hidden=!0,document.body.dataset.spiel=i,e||xi.wusch(),cn=hf[i].start(t2(i,t)),cn.id=i,ea(),ta()}function gf(){try{cn?.ende()}catch(i){console.error(i)}cn=null,di("#spiel")?.remove(),delete document.body.dataset.spiel}function fh(){gf(),dt.spiel=null,di("#lobby").hidden=!1,uh(),ea(),ta()}function ta(){lh?.neu(()=>dt.spieler.map(i=>i.id))}function ph(){ea(),uh(),cn?.leute?.(),ta()}function n2(i,e){let t=dt.spieler.find(s=>s.id===i),n=e.person,r=!1;if(!t){if(!n?.name||dt.spieler.length>=9)return;t={id:i,name:"",obst:null,host:!1,online:!0},dt.spieler.push(t),r=!0,xi.dazu()}if(t.letzt=Date.now(),t.online||(t.online=!0,r=!0),n&&n.stand!==t.stand){t.stand=n.stand,r=!0,t.name=String(n.name||"").trim().slice(0,14)||"Gast";let s=o=>!dt.spieler.some(a=>a!==t&&a.obst===o);t.obst=sa.some(o=>o.id===n.obst)&&s(n.obst)?n.obst:t.obst&&s(t.obst)?t.obst:(sa.find(o=>s(o.id))||sa[0]).id,t.host=!!n.host&&!dt.spieler.some(o=>o!==t&&o.host&&o.online),t.host&&dt.spieler.forEach(o=>{o!==t&&(o.host=!1)})}r&&ph()}setInterval(()=>{let i=!1;for(let e of dt.spieler)e.online&&Date.now()-e.letzt>11e3&&(e.online=!1,i=!0);i&&ph()},2e3);function xf(i){let e=dt.spieler.find(n=>n.id===i);if(!e)return{raus:!0};let t=null;if(cn?.sicht)try{t=cn.sicht(i)}catch(n){console.error(n)}return{ich:{name:e.name,obst:e.obst,host:e.host},belegt:dt.spieler.filter(n=>n!==e).map(n=>n.obst),leiter:dt.spieler.find(n=>n.host)?.name||null,leute:dt.spieler.map(n=>({name:n.name,obst:n.obst,online:n.online})),spiel:cn?.id||null,d:t}}function i2(i,e,t){if(!e)return;let n=dt.spieler.find(r=>r.id===i);if(e.rahmen){if(!n?.host)return;e.rahmen==="spiel"&&xl(e.id),e.rahmen==="lobby"&&fh();return}cn&&e.spiel===cn.id&&cn.nachricht&&cn.nachricht(i,e.d,t)}var r2=(i,e)=>{let t=di("#netz");t.className=i?e>1?"gut":"halb":"weg",t.textContent=i?"":"Kein Internet. Der Laptop verbindet sich neu.",t.title=i?`${e} von 2 Verbindungen`:"keine Verbindung"},s2,bf=async()=>{try{document.visibilityState==="visible"&&(s2=await navigator.wakeLock?.request("screen"))}catch{}};document.addEventListener("visibilitychange",bf);bf();uh();ea();dt.spiel&&xl(dt.spiel,!0);lh=await Lh({code:dt.code,sicht:xf,nachricht:i2,puls:n2,status:r2});ta();window.SHOW={sichtFuer:xf,get zustand(){return dt},get spiel(){return cn},starte:xl,link:ch};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
