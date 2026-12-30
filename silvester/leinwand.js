var Yi=function(i,e){let s=i,r=Hs[e],o=null,a=0,l=null,c=[],h={},u=function(p,_){a=s*4+17,o=(function(T){let S=new Array(T);for(let C=0;C<T;C+=1){S[C]=new Array(T);for(let D=0;D<T;D+=1)S[C][D]=null}return S})(a),d(0,0),d(a-7,0),d(0,a-7),b(),g(),x(p,_),s>=7&&m(p),l==null&&(l=w(s,r,c)),v(l,_)},d=function(p,_){for(let T=-1;T<=7;T+=1)if(!(p+T<=-1||a<=p+T))for(let S=-1;S<=7;S+=1)_+S<=-1||a<=_+S||(0<=T&&T<=6&&(S==0||S==6)||0<=S&&S<=6&&(T==0||T==6)||2<=T&&T<=4&&2<=S&&S<=4?o[p+T][_+S]=!0:o[p+T][_+S]=!1)},f=function(){let p=0,_=0;for(let T=0;T<8;T+=1){u(!0,T);let S=ci.getLostPoint(h);(T==0||p>S)&&(p=S,_=T)}return _},g=function(){for(let p=8;p<a-8;p+=1)o[p][6]==null&&(o[p][6]=p%2==0);for(let p=8;p<a-8;p+=1)o[6][p]==null&&(o[6][p]=p%2==0)},b=function(){let p=ci.getPatternPosition(s);for(let _=0;_<p.length;_+=1)for(let T=0;T<p.length;T+=1){let S=p[_],C=p[T];if(o[S][C]==null)for(let D=-2;D<=2;D+=1)for(let L=-2;L<=2;L+=1)D==-2||D==2||L==-2||L==2||D==0&&L==0?o[S+D][C+L]=!0:o[S+D][C+L]=!1}},m=function(p){let _=ci.getBCHTypeNumber(s);for(let T=0;T<18;T+=1){let S=!p&&(_>>T&1)==1;o[Math.floor(T/3)][T%3+a-8-3]=S}for(let T=0;T<18;T+=1){let S=!p&&(_>>T&1)==1;o[T%3+a-8-3][Math.floor(T/3)]=S}},x=function(p,_){let T=r<<3|_,S=ci.getBCHTypeInfo(T);for(let C=0;C<15;C+=1){let D=!p&&(S>>C&1)==1;C<6?o[C][8]=D:C<8?o[C+1][8]=D:o[a-15+C][8]=D}for(let C=0;C<15;C+=1){let D=!p&&(S>>C&1)==1;C<8?o[8][a-C-1]=D:C<9?o[8][15-C-1+1]=D:o[8][15-C-1]=D}o[a-8][8]=!p},v=function(p,_){let T=-1,S=a-1,C=7,D=0,L=ci.getMaskFunction(_);for(let F=a-1;F>0;F-=2)for(F==6&&(F-=1);;){for(let H=0;H<2;H+=1)if(o[S][F-H]==null){let Z=!1;D<p.length&&(Z=(p[D]>>>C&1)==1),L(S,F-H)&&(Z=!Z),o[S][F-H]=Z,C-=1,C==-1&&(D+=1,C=7)}if(S+=T,S<0||a<=S){S-=T,T=-T;break}}},A=function(p,_){let T=0,S=0,C=0,D=new Array(_.length),L=new Array(_.length);for(let U=0;U<_.length;U+=1){let J=_[U].dataCount,$=_[U].totalCount-J;S=Math.max(S,J),C=Math.max(C,$),D[U]=new Array(J);for(let Fe=0;Fe<D[U].length;Fe+=1)D[U][Fe]=255&p.getBuffer()[Fe+T];T+=J;let re=ci.getErrorCorrectPolynomial($),ve=Gs(D[U],re.getLength()-1).mod(re);L[U]=new Array(re.getLength()-1);for(let Fe=0;Fe<L[U].length;Fe+=1){let Q=Fe+ve.getLength()-L[U].length;L[U][Fe]=Q>=0?ve.getAt(Q):0}}let F=0;for(let U=0;U<_.length;U+=1)F+=_[U].totalCount;let H=new Array(F),Z=0;for(let U=0;U<S;U+=1)for(let J=0;J<_.length;J+=1)U<D[J].length&&(H[Z]=D[J][U],Z+=1);for(let U=0;U<C;U+=1)for(let J=0;J<_.length;J+=1)U<L[J].length&&(H[Z]=L[J][U],Z+=1);return H},w=function(p,_,T){let S=gh.getRSBlocks(p,_),C=xh();for(let L=0;L<T.length;L+=1){let F=T[L];C.put(F.getMode(),4),C.put(F.getLength(),ci.getLengthInBits(F.getMode(),p)),F.write(C)}let D=0;for(let L=0;L<S.length;L+=1)D+=S[L].dataCount;if(C.getLengthInBits()>D*8)throw"code length overflow. ("+C.getLengthInBits()+">"+D*8+")";for(C.getLengthInBits()+4<=D*8&&C.put(0,4);C.getLengthInBits()%8!=0;)C.putBit(!1);for(;!(C.getLengthInBits()>=D*8||(C.put(236,8),C.getLengthInBits()>=D*8));)C.put(17,8);return A(C,S)};h.addData=function(p,_){_=_||"Byte";let T=null;switch(_){case"Numeric":T=hf(p);break;case"Alphanumeric":T=uf(p);break;case"Byte":T=df(p);break;case"Kanji":T=ff(p);break;default:throw"mode:"+_}c.push(T),l=null},h.isDark=function(p,_){if(p<0||a<=p||_<0||a<=_)throw p+","+_;return o[p][_]},h.getModuleCount=function(){return a},h.make=function(){if(s<1){let p=1;for(;p<40;p++){let _=gh.getRSBlocks(p,r),T=xh();for(let C=0;C<c.length;C++){let D=c[C];T.put(D.getMode(),4),T.put(D.getLength(),ci.getLengthInBits(D.getMode(),p)),D.write(T)}let S=0;for(let C=0;C<_.length;C++)S+=_[C].dataCount;if(T.getLengthInBits()<=S*8)break}s=p}u(!1,f())},h.createTableTag=function(p,_){p=p||2,_=typeof _>"u"?p*4:_;let T="";T+='<table style="',T+=" border-width: 0px; border-style: none;",T+=" border-collapse: collapse;",T+=" padding: 0px; margin: "+_+"px;",T+='">',T+="<tbody>";for(let S=0;S<h.getModuleCount();S+=1){T+="<tr>";for(let C=0;C<h.getModuleCount();C+=1)T+='<td style="',T+=" border-width: 0px; border-style: none;",T+=" border-collapse: collapse;",T+=" padding: 0px; margin: 0px;",T+=" width: "+p+"px;",T+=" height: "+p+"px;",T+=" background-color: ",T+=h.isDark(S,C)?"#000000":"#ffffff",T+=";",T+='"/>';T+="</tr>"}return T+="</tbody>",T+="</table>",T},h.createSvgTag=function(p,_,T,S){let C={};typeof arguments[0]=="object"&&(C=arguments[0],p=C.cellSize,_=C.margin,T=C.alt,S=C.title),p=p||2,_=typeof _>"u"?p*4:_,T=typeof T=="string"?{text:T}:T||{},T.text=T.text||null,T.id=T.text?T.id||"qrcode-description":null,S=typeof S=="string"?{text:S}:S||{},S.text=S.text||null,S.id=S.text?S.id||"qrcode-title":null;let D=h.getModuleCount()*p+_*2,L,F,H,Z,U="",J;for(J="l"+p+",0 0,"+p+" -"+p+",0 0,-"+p+"z ",U+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',U+=C.scalable?"":' width="'+D+'px" height="'+D+'px"',U+=' viewBox="0 0 '+D+" "+D+'" ',U+=' preserveAspectRatio="xMinYMin meet"',U+=S.text||T.text?' role="img" aria-labelledby="'+R([S.id,T.id].join(" ").trim())+'"':"",U+=">",U+=S.text?'<title id="'+R(S.id)+'">'+R(S.text)+"</title>":"",U+=T.text?'<description id="'+R(T.id)+'">'+R(T.text)+"</description>":"",U+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',U+='<path d="',H=0;H<h.getModuleCount();H+=1)for(Z=H*p+_,L=0;L<h.getModuleCount();L+=1)h.isDark(H,L)&&(F=L*p+_,U+="M"+F+","+Z+J);return U+='" stroke="transparent" fill="black"/>',U+="</svg>",U},h.createDataURL=function(p,_){p=p||2,_=typeof _>"u"?p*4:_;let T=h.getModuleCount()*p+_*2,S=_,C=T-_;return xf(T,T,function(D,L){if(S<=D&&D<C&&S<=L&&L<C){let F=Math.floor((D-S)/p),H=Math.floor((L-S)/p);return h.isDark(H,F)?0:1}else return 1})},h.createImgTag=function(p,_,T){p=p||2,_=typeof _>"u"?p*4:_;let S=h.getModuleCount()*p+_*2,C="";return C+="<img",C+=' src="',C+=h.createDataURL(p,_),C+='"',C+=' width="',C+=S,C+='"',C+=' height="',C+=S,C+='"',T&&(C+=' alt="',C+=R(T),C+='"'),C+="/>",C};let R=function(p){let _="";for(let T=0;T<p.length;T+=1){let S=p.charAt(T);switch(S){case"<":_+="&lt;";break;case">":_+="&gt;";break;case"&":_+="&amp;";break;case'"':_+="&quot;";break;default:_+=S;break}}return _},E=function(p){p=typeof p>"u"?2:p;let T=h.getModuleCount()*1+p*2,S=p,C=T-p,D,L,F,H,Z,U={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},J={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},$="";for(D=0;D<T;D+=2){for(F=Math.floor((D-S)/1),H=Math.floor((D+1-S)/1),L=0;L<T;L+=1)Z="\u2588",S<=L&&L<C&&S<=D&&D<C&&h.isDark(F,Math.floor((L-S)/1))&&(Z=" "),S<=L&&L<C&&S<=D+1&&D+1<C&&h.isDark(H,Math.floor((L-S)/1))?Z+=" ":Z+="\u2588",$+=p<1&&D+1>=C?J[Z]:U[Z];$+=`
`}return T%2&&p>0?$.substring(0,$.length-T-1)+Array(T+1).join("\u2580"):$.substring(0,$.length-1)};return h.createASCII=function(p,_){if(p=p||1,p<2)return E(_);p-=1,_=typeof _>"u"?p*2:_;let T=h.getModuleCount()*p+_*2,S=_,C=T-_,D,L,F,H,Z=Array(p+1).join("\u2588\u2588"),U=Array(p+1).join("  "),J="",$="";for(D=0;D<T;D+=1){for(F=Math.floor((D-S)/p),$="",L=0;L<T;L+=1)H=1,S<=L&&L<C&&S<=D&&D<C&&h.isDark(F,Math.floor((L-S)/p))&&(H=0),$+=H?Z:U;for(F=0;F<p;F+=1)J+=$+`
`}return J.substring(0,J.length-1)},h.renderTo2dContext=function(p,_){_=_||2;let T=h.getModuleCount();for(let S=0;S<T;S++)for(let C=0;C<T;C++)p.fillStyle=h.isDark(S,C)?"black":"white",p.fillRect(C*_,S*_,_,_)},h};Yi.stringToBytes=function(i){let e=[];for(let t=0;t<i.length;t+=1){let n=i.charCodeAt(t);e.push(n&255)}return e};Yi.createStringToBytes=function(i,e){let t=(function(){let s=mf(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},o=0,a={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),u=r(),d=String.fromCharCode(l<<8|c),f=h<<8|u;a[d]=f,o+=1}if(o!=e)throw o+" != "+e;return a})(),n=63;return function(s){let r=[];for(let o=0;o<s.length;o+=1){let a=s.charCodeAt(o);if(a<128)r.push(a);else{let l=t[s.charAt(o)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var Bt={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Hs={L:1,M:0,Q:3,H:2},li={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},ci=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,t=7973,n=21522,s={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return s.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return(o<<10|a)^n},s.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return o<<12|a},s.getPatternPosition=function(o){return i[o-1]},s.getMaskFunction=function(o){switch(o){case li.PATTERN000:return function(a,l){return(a+l)%2==0};case li.PATTERN001:return function(a,l){return a%2==0};case li.PATTERN010:return function(a,l){return l%3==0};case li.PATTERN011:return function(a,l){return(a+l)%3==0};case li.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case li.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case li.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case li.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+o}},s.getErrorCorrectPolynomial=function(o){let a=Gs([1],0);for(let l=0;l<o;l+=1)a=a.multiply(Gs([1,hi.gexp(l)],0));return a},s.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case Bt.MODE_NUMBER:return 10;case Bt.MODE_ALPHA_NUM:return 9;case Bt.MODE_8BIT_BYTE:return 8;case Bt.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case Bt.MODE_NUMBER:return 12;case Bt.MODE_ALPHA_NUM:return 11;case Bt.MODE_8BIT_BYTE:return 16;case Bt.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case Bt.MODE_NUMBER:return 14;case Bt.MODE_ALPHA_NUM:return 13;case Bt.MODE_8BIT_BYTE:return 16;case Bt.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},s.getLostPoint=function(o){let a=o.getModuleCount(),l=0;for(let u=0;u<a;u+=1)for(let d=0;d<a;d+=1){let f=0,g=o.isDark(u,d);for(let b=-1;b<=1;b+=1)if(!(u+b<0||a<=u+b))for(let m=-1;m<=1;m+=1)d+m<0||a<=d+m||b==0&&m==0||g==o.isDark(u+b,d+m)&&(f+=1);f>5&&(l+=3+f-5)}for(let u=0;u<a-1;u+=1)for(let d=0;d<a-1;d+=1){let f=0;o.isDark(u,d)&&(f+=1),o.isDark(u+1,d)&&(f+=1),o.isDark(u,d+1)&&(f+=1),o.isDark(u+1,d+1)&&(f+=1),(f==0||f==4)&&(l+=3)}for(let u=0;u<a;u+=1)for(let d=0;d<a-6;d+=1)o.isDark(u,d)&&!o.isDark(u,d+1)&&o.isDark(u,d+2)&&o.isDark(u,d+3)&&o.isDark(u,d+4)&&!o.isDark(u,d+5)&&o.isDark(u,d+6)&&(l+=40);for(let u=0;u<a;u+=1)for(let d=0;d<a-6;d+=1)o.isDark(d,u)&&!o.isDark(d+1,u)&&o.isDark(d+2,u)&&o.isDark(d+3,u)&&o.isDark(d+4,u)&&!o.isDark(d+5,u)&&o.isDark(d+6,u)&&(l+=40);let c=0;for(let u=0;u<a;u+=1)for(let d=0;d<a;d+=1)o.isDark(d,u)&&(c+=1);let h=Math.abs(100*c/a/a-50)/5;return l+=h*10,l},s})(),hi=(function(){let i=new Array(256),e=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)e[i[n]]=n;let t={};return t.glog=function(n){if(n<1)throw"glog("+n+")";return e[n]},t.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},t})(),Gs=function(i,e){if(typeof i.length>"u")throw i.length+"/"+e;let t=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+e);for(let o=0;o<i.length-s;o+=1)r[o]=i[o+s];return r})(),n={};return n.getAt=function(s){return t[s]},n.getLength=function(){return t.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let o=0;o<n.getLength();o+=1)for(let a=0;a<s.getLength();a+=1)r[o+a]^=hi.gexp(hi.glog(n.getAt(o))+hi.glog(s.getAt(a)));return Gs(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=hi.glog(n.getAt(0))-hi.glog(s.getAt(0)),o=new Array(n.getLength());for(let a=0;a<n.getLength();a+=1)o[a]=n.getAt(a);for(let a=0;a<s.getLength();a+=1)o[a]^=hi.gexp(hi.glog(s.getAt(a))+r);return Gs(o,0).mod(s)},n},gh=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],e=function(s,r){let o={};return o.totalCount=s,o.dataCount=r,o},t={},n=function(s,r){switch(r){case Hs.L:return i[(s-1)*4+0];case Hs.M:return i[(s-1)*4+1];case Hs.Q:return i[(s-1)*4+2];case Hs.H:return i[(s-1)*4+3];default:return}};return t.getRSBlocks=function(s,r){let o=n(s,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let a=o.length/3,l=[];for(let c=0;c<a;c+=1){let h=o[c*3+0],u=o[c*3+1],d=o[c*3+2];for(let f=0;f<h;f+=1)l.push(e(u,d))}return l},t})(),xh=function(){let i=[],e=0,t={};return t.getBuffer=function(){return i},t.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},t.put=function(n,s){for(let r=0;r<s;r+=1)t.putBit((n>>>s-r-1&1)==1)},t.getLengthInBits=function(){return e},t.putBit=function(n){let s=Math.floor(e/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>e%8),e+=1},t},hf=function(i){let e=Bt.MODE_NUMBER,t=i,n={};n.getMode=function(){return e},n.getLength=function(o){return t.length},n.write=function(o){let a=t,l=0;for(;l+2<a.length;)o.put(s(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?o.put(s(a.substring(l,l+1)),4):a.length-l==2&&o.put(s(a.substring(l,l+2)),7))};let s=function(o){let a=0;for(let l=0;l<o.length;l+=1)a=a*10+r(o.charAt(l));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return n},uf=function(i){let e=Bt.MODE_ALPHA_NUM,t=i,n={};n.getMode=function(){return e},n.getLength=function(r){return t.length},n.write=function(r){let o=t,a=0;for(;a+1<o.length;)r.put(s(o.charAt(a))*45+s(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(s(o.charAt(a)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},df=function(i){let e=Bt.MODE_8BIT_BYTE,t=i,n=Yi.stringToBytes(i),s={};return s.getMode=function(){return e},s.getLength=function(r){return n.length},s.write=function(r){for(let o=0;o<n.length;o+=1)r.put(n[o],8)},s},ff=function(i){let e=Bt.MODE_KANJI,t=i,n=Yi.stringToBytes;(function(o,a){let l=n(o);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return e},r.getLength=function(o){return~~(s.length/2)},r.write=function(o){let a=s,l=0;for(;l+1<a.length;){let c=(255&a[l])<<8|255&a[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),o.put(c,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},r},bh=function(){let i=[],e={};return e.writeByte=function(t){i.push(t&255)},e.writeShort=function(t){e.writeByte(t),e.writeByte(t>>>8)},e.writeBytes=function(t,n,s){n=n||0,s=s||t.length;for(let r=0;r<s;r+=1)e.writeByte(t[r+n])},e.writeString=function(t){for(let n=0;n<t.length;n+=1)e.writeByte(t.charCodeAt(n))},e.toByteArray=function(){return i},e.toString=function(){let t="";t+="[";for(let n=0;n<i.length;n+=1)n>0&&(t+=","),t+=i[n];return t+="]",t},e},pf=function(){let i=0,e=0,t=0,n="",s={},r=function(a){n+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return s.writeByte=function(a){for(i=i<<8|a&255,e+=8,t+=1;e>=6;)r(i>>>e-6),e-=6},s.flush=function(){if(e>0&&(r(i<<6-e),i=0,e=0),t%3!=0){let a=3-t%3;for(let l=0;l<a;l+=1)n+="="}},s.toString=function(){return n},s},mf=function(i){let e=i,t=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(t>=e.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=e.charAt(t);if(t+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|o(l.charCodeAt(0)),s+=6}let a=n>>>s-8&255;return s-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},gf=function(i,e){let t=i,n=e,s=new Array(i*e),r={};r.setPixel=function(c,h,u){s[h*t+c]=u},r.write=function(c){c.writeString("GIF87a"),c.writeShort(t),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(t),c.writeShort(n),c.writeByte(0);let h=2,u=a(h);c.writeByte(h);let d=0;for(;u.length-d>255;)c.writeByte(255),c.writeBytes(u,d,255),d+=255;c.writeByte(u.length-d),c.writeBytes(u,d,u.length-d),c.writeByte(0),c.writeString(";")};let o=function(c){let h=c,u=0,d=0,f={};return f.write=function(g,b){if(g>>>b)throw"length over";for(;u+b>=8;)h.writeByte(255&(g<<u|d)),b-=8-u,g>>>=8-u,d=0,u=0;d=g<<u|d,u=u+b},f.flush=function(){u>0&&h.writeByte(d)},f},a=function(c){let h=1<<c,u=(1<<c)+1,d=c+1,f=l();for(let v=0;v<h;v+=1)f.add(String.fromCharCode(v));f.add(String.fromCharCode(h)),f.add(String.fromCharCode(u));let g=bh(),b=o(g);b.write(h,d);let m=0,x=String.fromCharCode(s[m]);for(m+=1;m<s.length;){let v=String.fromCharCode(s[m]);m+=1,f.contains(x+v)?x=x+v:(b.write(f.indexOf(x),d),f.size()<4095&&(f.size()==1<<d&&(d+=1),f.add(x+v)),x=v)}return b.write(f.indexOf(x),d),b.write(u,d),b.flush(),g.toByteArray()},l=function(){let c={},h=0,u={};return u.add=function(d){if(u.contains(d))throw"dup key:"+d;c[d]=h,h+=1},u.size=function(){return h},u.indexOf=function(d){return c[d]},u.contains=function(d){return typeof c[d]<"u"},u};return r},xf=function(i,e,t){let n=gf(i,e);for(let a=0;a<e;a+=1)for(let l=0;l<i;l+=1)n.setPixel(l,a,t(l,a));let s=bh();n.write(s);let r=pf(),o=s.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r},_h=Yi,t1=Yi.stringToBytes;var bf=["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt"],Kr=new TextEncoder,_f=new TextDecoder,vh=(i=10)=>Array.from(crypto.getRandomValues(new Uint8Array(i)),e=>"abcdefghijkmnpqrstuvwxyz23456789"[e%32]).join(""),yh=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),i=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[i%32]).join(""),pl=class{constructor(e,t,n,s){Object.assign(this,{url:e,thema:t,an:n,status:s,offen:!1,warte:500,zu:!1}),this.verbinde()}verbinde(){if(this.zu)return;clearTimeout(this.neu),this.puffer=new Uint8Array(0);let e;try{e=new WebSocket(this.url,"mqtt")}catch{this.spaeter();return}this.w=e,e.binaryType="arraybuffer",this.wache=setTimeout(()=>{this.offen||e.close()},8e3),e.onopen=()=>{let t=this.text("ohs"+vh(14));e.send(this.paket(16,[...this.text("MQTT"),4,2,0,25,...t]))},e.onmessage=t=>{this.w===e&&this.lies(new Uint8Array(t.data))},e.onclose=()=>{this.w===e&&(this.w=null,this.aus(),this.spaeter())},e.onerror=()=>{}}spaeter(){this.zu||(clearTimeout(this.neu),this.neu=setTimeout(()=>this.verbinde(),this.warte),this.warte=Math.min(8e3,this.warte*1.7))}aus(){clearInterval(this.puls),clearTimeout(this.wache),this.offen&&(this.offen=!1,this.status())}text(e){let t=Kr.encode(e);return[t.length>>8,t.length&255,...t]}paket(e,t){let n=[],s=t.length;do{let o=s%128;s=Math.floor(s/128),s&&(o|=128),n.push(o)}while(s);let r=new Uint8Array(1+n.length+t.length);return r[0]=e,r.set(n,1),r.set(t,1+n.length),r}lies(e){let t=new Uint8Array(this.puffer.length+e.length);t.set(this.puffer),t.set(e,this.puffer.length);let n=0;for(;!(t.length-n<2);){let s=0,r=1,o=n+1,a;do{if(o>=t.length){this.puffer=t.slice(n);return}a=t[o++],s+=(a&127)*r,r*=128}while(a&128);if(t.length<o+s)break;this.nimm(t[n]>>4,t.subarray(o,o+s)),n=o+s}this.puffer=t.slice(n)}nimm(e,t){if(this.zuletzt=Date.now(),e===2){if(t[1]!==0){this.w?.close();return}clearTimeout(this.wache),this.warte=500,this.offen=!0,this.w.send(this.paket(130,[0,1,...this.text(this.thema),0])),clearInterval(this.puls),this.puls=setInterval(()=>{Date.now()-this.zuletzt>24e3?this.w?.close():this.w?.send(new Uint8Array([192,0]))},9e3),this.status()}else if(e===3){let n=t[0]<<8|t[1];this.an(t.slice(2+n))}}sende(e,t){if(!this.offen||this.w?.readyState!==1)return!1;let n=this.text(e),s=new Uint8Array(n.length+t.length);return s.set(n),s.set(t,n.length),this.w.send(this.paket(48,s)),!0}schliess(){this.zu=!0,clearTimeout(this.neu),clearInterval(this.puls),clearTimeout(this.wache),this.w?.close()}};async function vf(i){let e=await crypto.subtle.importKey("raw",Kr.encode("obsthof-"+i),"PBKDF2",!1,["deriveBits"]),t=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:Kr.encode("silvester-2026"),iterations:6e4},e,384));return{key:await crypto.subtle.importKey("raw",t.slice(0,32),"AES-GCM",!1,["encrypt","decrypt"]),thema:"ohs26/"+Array.from(t.slice(32),n=>n.toString(16).padStart(2,"0")).join("")}}async function yf(i,e,t,n){let{key:s,thema:r}=await vf(i),o=vh(8),a=new Map,l=0,c=[],h=async d=>{try{let f=JSON.parse(_f.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:d.slice(0,12)},s,d.slice(12)))),g=a.get(f.v)||new Set;if(g.has(f.n))return;if(g.add(f.n),g.size>400){for(let b of g)if(g.delete(b),g.size<200)break}a.set(f.v,g),t(f.d,f.v)}catch{}},u=()=>n(c.some(d=>d.offen),c.filter(d=>d.offen).length);return c=bf.map(d=>new pl(d,r+e,h,u)),{async sende(d,f){let g=crypto.getRandomValues(new Uint8Array(12)),b=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:g},s,Kr.encode(JSON.stringify({v:o,n:++l,d:f})))),m=new Uint8Array(12+b.length);return m.set(g),m.set(b,12),c.map(x=>x.sende(r+d,m)).some(Boolean)},wecke(){c.forEach(d=>{!d.offen&&!d.zu&&(d.warte=500,d.w||d.verbinde())})},schliess(){c.forEach(d=>d.schliess())}}}async function Mh({code:i,sicht:e,nachricht:t,puls:n,status:s}){let r=Date.now(),o=new Map,a=await yf(i,"/l",h=>{if(!h||!h.pid)return;let u=o.get(h.pid);if((!u||u.sitzung!==h.sitzung)&&o.set(h.pid,{sitzung:h.sitzung,n:new Set}),n(h.pid,h),h.t==="puls"){h.rev!==r?l(h.pid):a.sende("/h/"+h.pid,{t:"da"});return}if(h.t==="fluechtig"){t(h.pid,h.d,!0);return}if(h.t==="tun"){a.sende("/h/"+h.pid,{t:"ok",n:h.n});let d=o.get(h.pid).n;if(d.has(h.n))return;d.add(h.n),t(h.pid,h.d,!1)}},s),l=h=>a.sende("/h/"+h,{t:"sicht",rev:r,d:e(h)}),c=!1;return{neu(h){r=Math.max(r+1,Date.now()),!c&&(c=!0,queueMicrotask(()=>{c=!1,(typeof h=="function"?h():h).forEach(l)}))},direkt(h,u){a.sende("/h/"+h,{t:"direkt",d:u})},schliess:a.schliess}}var ui={an:!0,ctx:null,aus:null,start(){let i=window.AudioContext||window.webkitAudioContext;if(i){if(!this.ctx){this.ctx=new i,this.aus=this.ctx.createGain();let e=this.ctx.createDynamicsCompressor();this.aus.connect(e).connect(this.ctx.destination)}this.aus.gain.value=this.an?.8:0,this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{})}},schalte(){return this.an=!this.an,this.start(),this.an},ton(i,e=.12,{typ:t="sine",laut:n=.2,wann:s=0,zu:r=i}={}){if(!this.ctx||!this.an)return;let o=this.ctx.currentTime+s,a=this.ctx.createOscillator(),l=this.ctx.createGain();a.type=t,a.frequency.setValueAtTime(i,o),a.frequency.exponentialRampToValueAtTime(Math.max(20,r),o+e),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(n,o+.012),l.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(l).connect(this.aus),a.start(o),a.stop(o+e+.02)},rausch(i,e,t,n=0){if(!this.ctx||!this.an)return;let s=this.ctx.currentTime+n,r=Math.floor(this.ctx.sampleRate*i),o=this.ctx.createBuffer(1,r,this.ctx.sampleRate),a=o.getChannelData(0);for(let u=0;u<r;u++)a[u]=(Math.random()*2-1)*(1-u/r)**2.5;let l=this.ctx.createBufferSource(),c=this.ctx.createBiquadFilter(),h=this.ctx.createGain();l.buffer=o,c.type="lowpass",c.frequency.value=t,h.gain.value=e,l.connect(c).connect(h).connect(this.aus),l.start(s)},klick(){this.ton(900,.04,{typ:"square",laut:.05,zu:500})},tick(i){this.ton(i?1500:1e3,.035,{typ:"triangle",laut:i?.16:.08})},gut(){[523,659,784,1047].forEach((i,e)=>this.ton(i,.18,{typ:"triangle",laut:.24,wann:e*.07}))},falsch(){this.ton(196,.5,{typ:"sawtooth",laut:.2,zu:80}),this.ton(147,.5,{typ:"sawtooth",laut:.16,zu:60})},buzz(){this.ton(330,.16,{typ:"square",laut:.18}),this.ton(660,.34,{typ:"square",laut:.14,wann:.09})},dazu(){this.ton(440,.1,{typ:"triangle"}),this.ton(660,.16,{typ:"triangle",wann:.08})},wusch(){this.rausch(.35,.18,2400)},trommel(i=1.6){for(let e=0;e<i;e+=.06)this.rausch(.05,.05+.18*e/i,900+900*e/i,e)},sieg(){[523,523,659,784,659,784,1047].forEach((i,e)=>{this.ton(i,e===6?.8:.18,{typ:"triangle",laut:.26,wann:e*.15}),this.ton(i/2,e===6?.8:.18,{typ:"sawtooth",laut:.07,wann:e*.15})})},peng(i=.35){this.rausch(.7,i,500+Math.random()*700),this.rausch(.5,i*.35,6e3,.12)}};var Ji=(i,e,t=0,n=1)=>`<path transform="translate(${i} ${e}) rotate(${t}) scale(${n})" d="M0 0C6-22 34-32 58-22C48 2 22 12 0 0Z" fill="#3fae52" stroke="#1c6b34" stroke-width="4"/><path transform="translate(${i} ${e}) rotate(${t}) scale(${n})" d="M4-2Q26-14 46-18" fill="none" stroke="#1c6b34" stroke-width="3"/>`,ml=i=>`<path d="${i}" fill="none" stroke="#6b4226" stroke-width="9" stroke-linecap="round"/>`,Vs={apfel:{name:"Apfel",farbe:"#ff4254",dunkel:"#a80f2c",k:"M100 62C122 40 178 44 182 98C186 148 142 188 120 186C110 185 108 180 100 180C92 180 90 185 80 186C58 188 14 148 18 98C22 44 78 40 100 62Z",oben:ml("M100 62Q98 38 110 22")+Ji(104,44,0,.95),y:0},orange:{name:"Orange",farbe:"#ff9a2e",dunkel:"#c45a00",k:"M100 34A78 78 0 1 1 99.900 34Z",oben:Ji(100,38,-8,1)+'<g fill="#c45a00" opacity=".45"><circle cx="46" cy="138" r="3.500"/><circle cx="60" cy="160" r="3.500"/><circle cx="150" cy="150" r="3.500"/><circle cx="160" cy="126" r="3.500"/><circle cx="138" cy="170" r="3.500"/><circle cx="38" cy="112" r="3"/></g>',y:2},zitrone:{name:"Zitrone",farbe:"#ffdc33",dunkel:"#c79a00",k:"M100 36C142 34 168 66 172 96C184 102 192 112 186 122C180 130 168 128 162 138C146 170 122 180 96 180C56 180 32 154 28 124C16 118 8 108 14 98C20 90 32 92 38 82C50 52 72 38 100 36Z",oben:Ji(112,40,-14,.9),y:2},limette:{name:"Limette",farbe:"#45d16c",dunkel:"#128040",k:"M100 34A78 76 0 1 1 99.900 34Z",oben:'<path d="M88 36q12 12 24 0l-4-12h-16Z" fill="#6b4226"/>'+Ji(106,30,12,.85)+'<g fill="none" stroke="#b7ffca" stroke-width="5" stroke-linecap="round" opacity=".55"><path d="M42 78Q28 108 40 138"/></g>',y:2},blaubeere:{name:"Blaubeere",farbe:"#4a93ff",dunkel:"#1746a8",k:"M100 38A76 74 0 1 1 99.900 38Z",oben:'<path d="M62 50L70 22L88 36L100 14L112 36L130 22L138 50Q100 72 62 50Z" fill="#1c4fb8" stroke="#12347d" stroke-width="5" stroke-linejoin="round"/>',y:6},pflaume:{name:"Pflaume",farbe:"#a767ff",dunkel:"#5a22ad",k:"M100 30C150 26 178 72 172 118C166 162 134 186 100 186C66 186 34 162 28 118C22 72 50 26 100 30Z",oben:ml("M100 32Q96 20 104 8")+Ji(102,26,10,.85)+'<path d="M100 34Q74 70 82 74" fill="none" stroke="#5a22ad" stroke-width="5" opacity=".6"/>',y:4},himbeere:{name:"Himbeere",farbe:"#ff64b4",dunkel:"#b01468",k:"M100 48C140 34 178 58 172 104C166 150 128 190 100 190C72 190 34 150 28 104C22 58 60 34 100 48Z",oben:'<path d="M100 52L58 58L74 38L52 20L88 26L100 6L112 26L148 20L126 38L142 58Z" fill="#3fae52" stroke="#1c6b34" stroke-width="5" stroke-linejoin="round"/><g fill="none" stroke="#b01468" stroke-width="4" opacity=".5"><path d="M40 92a16 16 0 0 1 24-8M34 128a16 16 0 0 1 20-14M58 160a16 16 0 0 1 18-14M136 84a16 16 0 0 1 24 8M146 114a16 16 0 0 1 20 12M124 148a16 16 0 0 1 20 10"/></g>',y:6},birne:{name:"Birne",farbe:"#c5e34f",dunkel:"#7a9a10",k:"M100 28C126 28 132 54 138 78C146 100 176 112 172 146C168 176 134 188 100 188C66 188 32 176 28 146C24 112 54 100 62 78C68 54 74 28 100 28Z",oben:ml("M100 30Q98 16 108 6")+Ji(104,20,14,.8),y:18}},Qr=Object.entries(Vs).map(([i,e])=>({id:i,name:e.name,farbe:e.farbe})),Xn=i=>(Vs[i]||Vs.apfel).farbe,Mf=0;function $n(i,e="normal"){let t=Vs[i]||Vs.apfel,n="o"+ ++Mf,s=104+t.y,r=a=>({froh:`<path d="M${a-14} ${s+3}Q${a} ${s-17} ${a+14} ${s+3}" fill="none" stroke="#1a1330" stroke-width="8" stroke-linecap="round"/>`,traurig:`<ellipse cx="${a}" cy="${s}" rx="15" ry="16" fill="#fff"/><circle cx="${a}" cy="${s+6}" r="8" fill="#1a1330"/><path d="M${a-18} ${s-(a<100?12:22)}L${a+18} ${s-(a<100?22:12)}" stroke="#1a1330" stroke-width="7" stroke-linecap="round"/>`,buzz:`<circle cx="${a}" cy="${s-2}" r="20" fill="#fff"/><circle cx="${a}" cy="${s-2}" r="8" fill="#1a1330"/>`,denkt:`<ellipse cx="${a}" cy="${s}" rx="15" ry="17" fill="#fff"/><circle cx="${a+5}" cy="${s-8}" r="8" fill="#1a1330"/>`})[e]||`<ellipse cx="${a}" cy="${s}" rx="15" ry="17" fill="#fff"/><circle cx="${a+2}" cy="${s+1}" r="8.500" fill="#1a1330"/><circle cx="${a+5}" cy="${s-3}" r="3" fill="#fff"/>`,o={froh:`<path d="M74 ${s+22}Q100 ${s+30} 126 ${s+22}Q122 ${s+58} 100 ${s+58}Q78 ${s+58} 74 ${s+22}Z" fill="#5c0f2a" stroke="#1a1330" stroke-width="5" stroke-linejoin="round"/><path d="M86 ${s+51}Q100 ${s+38} 114 ${s+51}Q100 ${s+60} 86 ${s+51}Z" fill="#ff7b93"/>`,traurig:`<path d="M80 ${s+44}Q100 ${s+24} 120 ${s+44}" fill="none" stroke="#1a1330" stroke-width="7" stroke-linecap="round"/><path d="M54 ${s+18}q-8 14 0 18q8-4 0-18Z" fill="#7fd0ff"/>`,buzz:`<ellipse cx="100" cy="${s+40}" rx="14" ry="17" fill="#5c0f2a" stroke="#1a1330" stroke-width="5"/>`,denkt:`<path d="M88 ${s+38}Q102 ${s+32} 114 ${s+36}" fill="none" stroke="#1a1330" stroke-width="7" stroke-linecap="round"/>`}[e]||`<path d="M80 ${s+28}Q100 ${s+46} 120 ${s+28}" fill="none" stroke="#1a1330" stroke-width="7" stroke-linecap="round"/>`;return`<svg class="obst" viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="${n}" cx=".34" cy=".26" r=".95"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".25" stop-color="#fff" stop-opacity=".12"/><stop offset=".6" stop-color="${t.dunkel}" stop-opacity="0"/><stop offset="1" stop-color="${t.dunkel}" stop-opacity=".95"/></radialGradient></defs>
    <path d="${t.k}" fill="${t.farbe}"/><path d="${t.k}" fill="url(#${n})" stroke="${t.dunkel}" stroke-width="5"/>${t.oben}${r(74)}${r(126)}${o}</svg>`}var Ri=[{name:"Runde 1",kategorien:[{name:"Farbenblind",fragen:[{typ:"farbe",motiv:"musik",frage:"Hier lief \u201EMr. Brightside\u201C 2026 \xF6fter als alles andere. Welche Farbe hat die App?",wert:"#1ed760",antwort:"Spotify-Gr\xFCn",text:"Der Song von 2003 war 2026 der meistgestreamte in Deutschland.",punkte:100},{typ:"farbe",motiv:"magenta",frage:"Nur hier liefen alle 104 WM-Spiele live. Welche Farbe hat der Sender?",wert:"#e20074",antwort:"Magenta der Telekom",text:"44 Partien gab es bei MagentaTV exklusiv, 60 auch bei ARD und ZDF.",punkte:200},{typ:"farbe",motiv:"raumanzug",frage:"In diesem Anzug startete die Crew von Artemis 2 zum Mond. Welche Farbe hat er?",wert:"#ff5a14",antwort:"Leuchtendes Orange",text:"Damit man die Crew nach der Landung im Meer schnell findet. Spitzname: K\xFCrbisanzug. Der Farbwert ist nach Fotos gesch\xE4tzt.",punkte:300},{typ:"farbe",motiv:"wolke",frage:"Pantone k\xFCrte \u201ECloud Dancer\u201C zur Farbe des Jahres 2026. Trefft sie genau!",wert:"#f0eee9",antwort:"Cloud Dancer, ein sanftes Wei\xDF",text:"Ja, die Farbe des Jahres war Wei\xDF. Aber eben nicht ganz.",punkte:500}]},{name:"Daumenpeilung",fragen:[{typ:"schaetz",frage:"In K\xF6ln-Weidenpesch steht eine Bahnschranke, \xFCber die das halbe Internet gelacht hat. Wie viele Zentimeter misst sie?",ziel:46,einheit:"Zentimeter",antwort:"46 Zentimeter",text:"Die Schranke hebt und senkt sich mehrmals am Tag an einem Gleis\xFCbergang. Laut den K\xF6lner Verkehrs-Betrieben ist sie keine Panne, sondern ein Platzhalter: Sie soll wachsen, sobald dort ein Radweg kommt.",punkte:100},{typ:"schaetz",frage:"Bei der Fu\xDFball-WM gab es zum ersten Mal 104 Spiele. Wie viele Tore fielen insgesamt?",ziel:308,einheit:"Tore",antwort:"308 Tore",text:"Das sind fast drei pro Spiel. Der alte Rekord von Katar 2022 mit 172 Toren fiel schon in der Vorrunde, damals waren es aber auch 40 Spiele weniger.",punkte:200},{typ:"schaetz",frage:"Marcel Paul aus Hessen fuhr in Tirol mit einem umgebauten Bobby-Car ohne Motor einen Berg hinunter. Wie schnell wurde er, in Kilometern pro Stunde?",ziel:149.875,einheit:"km/h",antwort:"149,875 km/h",text:"Sein alter Rekord ohne Motor lag bei gut 130 km/h. Diesmal schlug er sogar seine eigene Bestmarke mit Elektromotor. Gebremst wird mit gew\xF6hnlichen Hallenturnschuhen.",punkte:300},{typ:"schaetz",frage:"Vier Menschen flogen mit Artemis 2 um den Mond. Wie viele Kilometer waren sie h\xF6chstens von der Erde entfernt?",ziel:406771,einheit:"Kilometer",antwort:"406.771 Kilometer",text:"So weit weg war noch nie ein Mensch. Der alte Rekord geh\xF6rte seit 1970 Apollo 13, also ausgerechnet der Mission mit dem Problem. Ein Problem hatte Artemis 2 auch: Die Toilette streikte.",punkte:500}]},{name:"Wahr oder erfunden",fragen:[{typ:"wahr",frage:"Rund 50 Schafe laufen in Unterfranken in einen Penny-Markt und bleiben 20 Minuten an der Kasse. Penny verzichtet auf eine Rechnung und \xFCbernimmt eine Patenschaft f\xFCr die Herde.",opt:["Wahr","Erfunden"],ok:0,antwort:"Wahr",text:"Passiert in Burgsinn. Die Schafe hatten sich beim Weiterziehen von der Herde getrennt. Penny versprach Unterst\xFCtzung f\xFCr ein Jahr, unter anderem mit Futter, und warb danach mit \u201EErstm\xE4\xE4\xE4h zu Penny\u201C.",punkte:100},{typ:"wahr",frage:"Das \xF6sterreichische Wort des Jahres 2026 lautet \u201ESchnitzelgate\u201C.",opt:["Wahr","Erfunden"],ok:1,antwort:"Erfunden",text:"Gewonnen hat \u201ESchlapfenradius\u201C: eine Strecke, die so kurz ist, dass man sie in Hausschuhen schafft. Jugendwort wurde \u201EOaschbude\u201C, Spruch des Jahres \u201EBist du deppat!\u201C.",punkte:200},{typ:"wahr",frage:"Ein Stromkabel zwischen Wales und Irland wurde umgeplant, weil es sonst durch das Grab von Dobby aus \u201EHarry Potter\u201C gef\xFChrt h\xE4tte.",opt:["Wahr","Erfunden"],ok:0,antwort:"Wahr",text:"Am Strand von Freshwater West wurde Dobbys Tod gedreht, seitdem legen Fans dort bemalte Steine ab. Die neue Strecke f\xFChrt daf\xFCr nah an \xDCberresten aus der Bronzezeit vorbei.",punkte:300},{typ:"wahr",frage:"Bei Olympia lief ein Wolfshund mit den Langl\xE4uferinnen ins Ziel. Der Lauf musste danach wiederholt werden.",opt:["Wahr","Erfunden"],ok:1,antwort:"Erfunden",text:"Den Hund gab es wirklich, nur wiederholt wurde nichts. Nazgul, zwei Jahre alt, hatte zu Hause selbst zwei T\xFCren ge\xF6ffnet und spurtete dann in Tesero die Zielgerade hinunter.",punkte:500}]},{name:"Sportschau",fragen:[{typ:"offen",frage:"Sechzehntelfinale, Elfmeterschie\xDFen, Schluss: Gegen wen flog Deutschland aus der Fu\xDFball-WM?",opt:["Ecuador","Paraguay","Elfenbeink\xFCste","Kap Verde"],ok:1,antwort:"Paraguay",text:"Nach 120 Minuten stand es 1:1, im Elfmeterschie\xDFen 3:4. Dabei hatte das Turnier mit einem 7:1 gegen Cura\xE7ao begonnen.",punkte:100},{typ:"offen",frage:"Das WM-Finale hatte zum ersten Mal eine Halbzeitshow. Wer stand dort neben Madonna, Shakira und BTS auf der B\xFChne?",opt:["Die Minions","Die Teletubbies","Die Schl\xFCmpfe","Die Muppets"],ok:3,antwort:"Die Muppets",text:"Kermit, Miss Piggy und das Kr\xFCmelmonster machten beim Schluss mit. Kritik gab es, weil die Pause daf\xFCr deutlich l\xE4nger wurde als die \xFCblichen 15 Minuten.",punkte:200},{typ:"offen",frage:"Welche Sportart war bei den Winterspielen in Italien zum ersten Mal olympisch?",opt:["Eisklettern","Skij\xF6ring","Skibergsteigen","Winterschwimmen"],ok:2,antwort:"Skibergsteigen",text:"Beim Sprint geht es mit Fellen unter den Ski den Hang hoch, ein St\xFCck zu Fu\xDF weiter und dann in Abfahrt zur\xFCck. Gelaufen wurde in Bormio.",punkte:300},{typ:"offen",frage:"Die deutsche Springreit-Equipe holte bei der Heim-WM in Aachen Gold. Wann war ihr das zuletzt gelungen?",opt:["2006","2010","2014","2018"],ok:1,antwort:"2010",text:"16 Jahre hat es gedauert, damals gewann das Team in Lexington in den USA. In Aachen ritten Marcus Ehning, Sophie Hinners, Daniel Deu\xDFer und Richard Vogel vor rund 40.000 Menschen unter Flutlicht.",punkte:500}]},{name:"Jena & Umgebung",fragen:[{typ:"offen",frage:"Welchen Titel bekam die Uni Jena im Oktober, zum ersten Mal \xFCberhaupt eine Hochschule in Th\xFCringen?",opt:["UNESCO-Universit\xE4t","Bundesuniversit\xE4t","Exzellenzuniversit\xE4t","Europ\xE4ische Reformuniversit\xE4t"],ok:2,antwort:"Exzellenzuniversit\xE4t",text:"Ab 2027 geh\xF6rt Jena damit zu 15 gef\xF6rderten Standorten in Deutschland. Neu dabei sind auch K\xF6ln und Freiburg.",punkte:100},{typ:"offen",frage:"Guinness meldete einen Rekord aus Th\xFCringen: Was hat Tommy Schmidt aus rund 65.000 Legosteinen gebaut?",opt:["Den JenTower","Eine Bratwurst im Br\xF6tchen","Einen Wartburg 353","Einen Klo\xDF mit So\xDFe"],ok:1,antwort:"Eine Bratwurst im Br\xF6tchen",text:"Zwei Meter lang, mit einem Streifen Senf obendrauf. Der Bau dauerte sechs Monate, und Schmidt musste so planen, dass die Wurst durch seine Terrassent\xFCr passt.",punkte:200},{typ:"offen",frage:"Freitag, der 13., in Rudolstadt: Eine Frau meldet ein Krokodil im Bach. Womit pr\xFCft der Polizist, ob es lebt?",opt:["Mit einer Th\xFCringer Bratwurst","Mit einem Zollstock","Mit der Hupe des Streifenwagens","Mit einem Blasrohr"],ok:1,antwort:"Mit einem Zollstock",text:"Er stupste es an, und es war eine t\xE4uschend echte Attrappe. W\xE4hrend des Einsatzes l\xF6ste sie sich vom Ufer, schwamm davon und wurde ein paar Stunden sp\xE4ter prompt noch einmal gemeldet.",punkte:300},{typ:"offen",frage:"Zum 100. Geburtstag bekam das Planetarium Jena eine neue Soundanlage. Wo steckt die gleiche Technik drin?",opt:["In der Elbphilharmonie","Im Berghain","Im Bayreuther Festspielhaus","In der Sphere in Las Vegas"],ok:3,antwort:"In der Sphere in Las Vegas",text:"Mehr als 1.000 Lautsprecher sitzen jetzt rund um die Kuppel. Die Idee hinter der Technik kommt nach Angaben des Hauses sogar aus der Nachbarschaft, von dem Erfurter Helmut Oellers.",punkte:500}]},{name:"Silvester",fragen:[{typ:"offen",frage:"Wie hei\xDFt der Butler in \u201EDinner for One\u201C?",opt:["Jeeves","James","Alfred","Winterbottom"],ok:1,antwort:"James",text:"Mr. Winterbottom ist einer der vier G\xE4ste, die gar nicht da sind.",punkte:100},{typ:"offen",frage:"In Spanien isst man um Mitternacht zu jedem Glockenschlag etwas. Was?",opt:["Eine Olive","Eine Weintraube","Eine Mandel","Einen Churro"],ok:1,antwort:"Eine Weintraube",text:"Zw\xF6lf Schl\xE4ge, zw\xF6lf Trauben. Wer mitkommt, hat Gl\xFCck im neuen Jahr.",punkte:200},{typ:"offen",frage:"Den wievielten Geburtstag feiert Miss Sophie?",opt:["Den 80.","Den 85.","Den 90.","Den 99."],ok:2,antwort:"Den 90.",text:"The same procedure as every year. Ihre vier Freunde sind da l\xE4ngst tot.",punkte:300},{typ:"offen",frage:"Warum hei\xDFt Silvester eigentlich Silvester?",opt:["Nach einem Papst","Nach dem lateinischen Wort f\xFCr Wald","Nach einem Feuerwerker","Nach einem r\xF6mischen Gott"],ok:0,antwort:"Nach einem Papst",text:"Papst Silvester I. starb am 31. Dezember 335. Sein Name kommt vom lateinischen Wort f\xFCr Wald, wer das sagt, war also nah dran.",punkte:500}]}]},{name:"Runde 2",kategorien:[{name:"Farbenrausch",fragen:[{typ:"farbe",motiv:"bobbycar",frage:"Damit ging es in Tirol mit fast 150 km/h bergab. Welche Farbe hat der Klassiker?",wert:"#d8121f",antwort:"Bobby-Car-Rot",text:"Farbwert nach Fotos gesch\xE4tzt. Rot ist er seit 1972.",punkte:100},{typ:"farbe",motiv:"einkauf",frage:"50 Schafe standen 20 Minuten an dieser Kasse. Welche Farbe hat die T\xFCte von Penny?",wert:"#cd1719",antwort:"Penny-Rot",text:"Penny \xFCbernahm danach eine Patenschaft f\xFCr die Herde. Farbwert nach dem Logo gesch\xE4tzt.",punkte:200},{typ:"farbe",motiv:"schallplatte",frage:"Voyager 1 tr\xE4gt diese Platte seit 1977 durchs All. Welche Farbe hat sie?",wert:"#d4a838",antwort:"Gold",text:"Eine vergoldete Kupferplatte mit Gr\xFC\xDFen in 55 Sprachen. Farbwert nach Fotos gesch\xE4tzt.",punkte:300},{typ:"farbe",motiv:"farbeimer",frage:"Seit Dezember steht die Pantone-Farbe f\xFCr 2027 fest: \u201EAqua Splash\u201C. Wie sieht sie aus?",wert:"#85ced1",antwort:"Aqua Splash, ein helles Blaugr\xFCn",text:"So streichen wir also 2027. Pantone-Nummer 14-4812.",punkte:500}]},{name:"\xDCber den Daumen",fragen:[{typ:"schaetz",frage:"Sarah Engels sang f\xFCr Deutschland beim ESC in Wien. Auf welchem Platz landete sie?",ziel:23,einheit:"Platz",antwort:"23. Platz",text:"Gewonnen hat Dara mit \u201EBangaranga\u201C f\xFCr Bulgarien, mit 516 Punkten.",punkte:100},{typ:"schaetz",frage:"F\xFCr die L\xE4ufer unter euch: Sabastian Sawe rannte in London den ersten offiziellen Marathon unter zwei Stunden. Wie viele Sekunden brauchte er im Schnitt pro Kilometer?",ziel:170,einheit:"Sekunden pro Kilometer",antwort:"170 Sekunden pro Kilometer",text:"Das ist ein Schnitt von 2:50 Minuten pro Kilometer, 42 Mal hintereinander. Sawe kam nach 1:59:30 Stunden ins Ziel und verbesserte den Weltrekord um 65 Sekunden.",punkte:200},{typ:"schaetz",frage:"50 Jahre nach dem Film \u201ERocky\u201C trafen sich in Philadelphia Menschen im grauen Jogginganzug zum Weltrekord. Wie viele Rockys z\xE4hlte Guinness?",ziel:570,einheit:"Rockys",antwort:"570 Rockys",text:"N\xF6tig waren nur 250. Ein paar Leute flogen vor der Z\xE4hlung raus, weil ihr Kost\xFCm nicht stimmte. Danach rannten alle zusammen die ber\xFChmten Museumsstufen hoch.",punkte:300},{typ:"schaetz",frage:"Wie viele Millionen Mal war GTA 6 schon vor dem Start vorbestellt?",ziel:32.5,einheit:"Millionen",antwort:"32,5 Millionen",text:"Am ersten Tag brachte es laut Hersteller 3,79 Milliarden Dollar ein.",punkte:500}]},{name:"Echt jetzt?",fragen:[{typ:"wahr",frage:"Nach Jahrzehnten als Aktionsburger kam der McRib in Deutschland 2026 endlich dauerhaft auf die Karte von McDonald's.",opt:["Wahr","Erfunden"],ok:1,antwort:"Erfunden",text:"Andersherum: Nach 37 Jahren flog er aus dem festen Sortiment, der letzte Tag war der 27. Oktober. Als Aktion darf er laut McDonald's irgendwann wiederkommen.",punkte:100},{typ:"wahr",frage:"In Bangladesch wurde ein B\xFCffel namens \u201EDonald Trump\u201C kurz vor dem Opferfest auf Anordnung der Regierung verschont und in den Zoo gebracht.",opt:["Wahr","Erfunden"],ok:0,antwort:"Wahr",text:"Der rund 700 Kilo schwere Albino-B\xFCffel hatte eine blonde Tolle und war im Netz ein Star. Der Innenminister lie\xDF dem K\xE4ufer das Geld erstatten.",punkte:200},{typ:"wahr",frage:"Eine Beh\xF6rden-Hotline im US-Bundesstaat Washington bot Spanisch an. Wer die Taste dr\xFCckte, bekam eine KI-Stimme, die Englisch mit spanischem Akzent sprach.",opt:["Wahr","Erfunden"],ok:0,antwort:"Wahr",text:"Nur die Zahlen kamen auf Spanisch. Das lief monatelang so, bis ein TikTok-Video dar\xFCber fast zwei Millionen Mal angesehen wurde. Die Beh\xF6rde entschuldigte sich.",punkte:300},{typ:"wahr",frage:"Ein Ig-Nobelpreis ging an diese Erkenntnis: Menschen mit wenig Geld greifen eher in S\xFC\xDFigkeiten, die f\xFCr Kinder gedacht sind, als reiche Menschen.",opt:["Wahr","Erfunden"],ok:1,antwort:"Erfunden",text:"Es ist genau umgekehrt: In den ausgezeichneten Studien langten die Bessergestellten eher zu. Ein anderer Preis ging an Forscher, die 1.000 Unterhosen vergraben lie\xDFen, um zu sehen, wie gesund der Boden ist.",punkte:500}]},{name:"Drei Hinweise",fragen:[{typ:"hinweise",frage:"Welches Spiel?",hinweise:["Sein Vorg\xE4nger kam 2013 heraus. Danach wurde das Warten selbst zum Witz.","Am ersten Tag brachte es laut Hersteller 3,79 Milliarden Dollar ein, mehr als jedes andere Spiel zuvor.","Rockstar Games, Florida-Kulisse, und der Titel endet auf eine r\xF6mische Sechs."],antwort:"GTA 6 (Grand Theft Auto VI)",text:"32,5 Millionen Exemplare waren schon vor dem Start vorbestellt. Bei den Kritiken steht es auf Metacritic bei 99 von 100, gleichauf mit dem Rekord.",punkte:100},{typ:"hinweise",frage:"Welches Land?",hinweise:["Beim Eurovision Song Contest 2026 trat dieses Land zum ersten Mal seit 2022 wieder an.","Seit dem 1. Januar 2026 zahlt man dort mit dem Euro, als 21. Land.","Dara gewann f\xFCr dieses Land den ESC in Wien mit \u201EBangaranga\u201C."],antwort:"Bulgarien",text:"516 Punkte, der erste ESC-Sieg f\xFCr Bulgarien \xFCberhaupt. Deutschland landete mit Sarah Engels auf Platz 23 von 25, direkt vor Gastgeber \xD6sterreich.",punkte:200},{typ:"hinweise",frage:"Welches Wort?",hinweise:["36,5 Prozent stimmten bei einer Wahl daf\xFCr. \u201EPeak\u201C kam knapp dahinter auf Platz zwei.","W\xF6rtlich \xFCbersetzt hei\xDFt es Wut-K\xF6der.","Es ist das Jugendwort des Jahres und meint Beitr\xE4ge, die euch absichtlich auf die Palme bringen."],antwort:"Ragebait",text:"Rund eine Million Jugendliche stimmten laut Verlag ab. Dritter wurde \u201ECrashout\u201C, also v\xF6llig die Fassung verlieren. Das passt gut zusammen.",punkte:300},{typ:"hinweise",frage:"Welche Erfindung aus dem Labor?",hinweise:["Ihr Spitzname hei\xDFt \xFCbersetzt Kartoffel.","Ein Team aus Minnesota stellte sie vor. Sie w\xE4chst, kopiert ihr Erbgut und teilt sich, gilt aber selbst bei ihren Erbauern nicht als lebendig.","Sie besteht aus lauter unbelebten Bausteinen und ahmt den kleinsten Baustein des Lebens nach."],antwort:"K\xFCnstliche Zelle (\u201ESpudCell\u201C)",text:"Spud ist ein englisches Wort f\xFCr Kartoffel; Teamleiterin Kate Adamala spielt damit auf ihre polnischen Wurzeln an. F\xFCttern muss man die Zelle noch, und die Studie war im Sommer noch nicht von Fachkollegen begutachtet.",punkte:500}]},{name:"Querbeet",fragen:[{typ:"offen",frage:"Warum wurde der Franzose Beno\xEEt Richaud beim olympischen Eiskunstlauf zum Internet-Star?",opt:["Er tanzte am Rand jede K\xFCr mit","Er wechselte st\xE4ndig die Teamjacke","Er strickte w\xE4hrend der Wettk\xE4mpfe","Er weinte bei jeder Wertung"],ok:1,antwort:"Er wechselte st\xE4ndig die Teamjacke",text:"Richaud betreute 16 L\xE4uferinnen und L\xE4ufer aus 13 L\xE4ndern. Also zog er sich am Eisrand immer wieder um, damit seine Jacke zum gerade startenden Land passte.",punkte:100},{typ:"offen",frage:"Rodler Max Langenhan aus Friedrichroda dr\xFCckte am Morgen nach seinem Olympiasieg einen Anruf weg. Dran war der Bundeskanzler. Was schaute Langenhan gerade?",opt:["Ein Gratulationsvideo der Geissens","Die Wiederholung seines Siegs","Eine Folge \u201EBares f\xFCr Rares\u201C","Katzenvideos"],ok:0,antwort:"Ein Gratulationsvideo der Geissens",text:"Die Nummer war ihm unbekannt, und Carmen und Robert Geiss gingen vor. Seine Entschuldigung begann mit \u201ELieber Friedrich. \xC4hh, lieber Herr Merz\u201C. Die Nummer hat er inzwischen gespeichert.",punkte:200},{typ:"offen",frage:"Der menschliche Weltrekord im Halbmarathon lag bei 57:20 Minuten. Wie lange brauchte der Siegerroboter beim Rennen in Peking?",opt:["50:26 Minuten","57:48 Minuten","71:35 Minuten","94:10 Minuten"],ok:0,antwort:"50:26 Minuten",text:"Ein Jahr vorher hatte der beste Roboter noch 2:40:42 Stunden gebraucht. Ein Konkurrent legte sich diesmal schon an der Startlinie lang.",punkte:300},{typ:"offen",frage:"Welcher Film gewann 2026 die meisten Oscars?",opt:["Blood & Sinners","Frankenstein","One Battle After Another","KPop Demon Hunters"],ok:2,antwort:"One Battle After Another",text:"Sechs Oscars, darunter bester Film und beste Regie. \u201EBlood & Sinners\u201C ging mit 16 Nominierungen ins Rennen, so viele hatte noch kein Film, und gewann am Ende vier.",punkte:500}]},{name:"Bl\xE4ttersalat",fragen:[{typ:"sort",frage:"Einmal quer durchs Jahr: Was kam zuerst?",items:[{t:"Spanien wird in den USA Fu\xDFball-Weltmeister",d:"2026-07-19"},{t:"GTA 6 kommt heraus",d:"2026-11-19"},{t:"Die Olympischen Winterspiele werden er\xF6ffnet",d:"2026-02-06"},{t:"Die Crew von Artemis 2 landet im Pazifik",d:"2026-04-10"}],antwort:"Reihenfolge siehe Leinwand",text:"Spanien schlug Argentinien 1:0 nach Verl\xE4ngerung. Und Artemis 2 war der erste bemannte Flug zum Mond seit 1972.",punkte:100},{typ:"sort",frage:"Kurioses: Was kam zuerst?",items:[{t:"50 Schafe im Penny-Markt",d:"2026-01-05"},{t:"Roboter schl\xE4gt den Weltrekord im Halbmarathon",d:"2026-04-19"},{t:"Bobby-Car mit fast 150 km/h",d:"2026-07-28"},{t:"570 Rockys in Philadelphia",d:"2026-11-13"}],antwort:"Reihenfolge siehe Leinwand",text:"Vom Penny in Burgsinn bis zu den Stufen in Philadelphia.",punkte:200},{typ:"sort",frage:"Fr\xFChling bis Herbst: Was kam zuerst?",items:[{t:"Jena wird Exzellenzuniversit\xE4t",d:"2026-10-02"},{t:"Bulgarien gewinnt den ESC",d:"2026-05-16"},{t:"Sonnenfinsternis \xFCber Europa",d:"2026-08-12"},{t:"Der erste Marathon unter zwei Stunden",d:"2026-04-26"}],antwort:"Reihenfolge siehe Leinwand",text:"Bei der Sonnenfinsternis war in Deutschland der gr\xF6\xDFte Teil der Sonne bedeckt, in einem Streifen durch Spanien wurde es ganz dunkel. Total wird es in Deutschland erst wieder 2081.",punkte:300},{typ:"sort",frage:"F\xFCr Fortgeschrittene: f\xFCnf Bl\xE4tter: Was kam zuerst?",items:[{t:"Voyager 1 ist einen Lichttag entfernt",d:"2026-11-18"},{t:"Der B\xFCffel \u201EDonald Trump\u201C wird verschont",d:"2026-05-27"},{t:"Die Ig-Nobelpreise werden in Z\xFCrich verliehen",d:"2026-09-03"},{t:"Ein Meteorit schl\xE4gt in Koblenz ein Dach durch",d:"2026-03-08"},{t:"Das Planetarium Jena wird 100",d:"2026-07-18"}],antwort:"Reihenfolge siehe Leinwand",text:"Der Meteorit hinterlie\xDF ein fu\xDFballgro\xDFes Loch und landete in einem Schlafzimmer, verletzt wurde niemand. Die Ig-Nobelpreise wurden zum ersten Mal au\xDFerhalb der USA verliehen.",punkte:500}]}]}],wh={typ:"wahl",frage:"Was w\xE4hlte das Fachmagazin \u201EScience\u201C zum Durchbruch des Jahres 2026?",opt:["Den bemannten Flug um den Mond","Die k\xFCnstliche Zelle","KI in der Mathematik","Roboter, die schneller laufen als Menschen"],ok:2,antwort:"KI in der Mathematik",text:"KI-Systeme lieferten Hunderte Mathe-Arbeiten und sogar einen angeblichen Beweis der 167 Jahre alten Riemannschen Vermutung. Ob der stimmt, ist noch nicht unabh\xE4ngig gepr\xFCft.",thema:"Wissenschaft"};var Sh={typ:"farbe",motiv:"briefkasten",frage:"Probe: Welche Farbe hat ein deutscher Briefkasten?",wert:"#ffcc00",antwort:"Postgelb",text:"Jetzt wisst ihr, wie es geht."};var Ki=i=>`<path d="${i}" fill="url(#mg)"/>`,wf='<defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs>',rn='fill="var(--c)"',je="#141a2b",Sf={briefkasten:`<path d="M118 250h64v40h-64Z" fill="#596175"/><path d="M60 70Q60 40 90 40H210Q240 40 240 70V252H60Z" ${rn} stroke="${je}" stroke-width="6"/>${Ki("M60 70Q60 40 90 40H210Q240 40 240 70V252H60Z")}<path d="M84 74h132v26H84Z" fill="${je}"/><path d="M78 66h144v14H78Z" ${rn} stroke="${je}" stroke-width="4"/><path d="M96 132h108v72H96Z" fill="#fff" stroke="${je}" stroke-width="4"/><path d="M108 148h84M108 164h84M108 180h52" stroke="#8a93a6" stroke-width="6"/><path d="M196 222h26" stroke="${je}" stroke-width="6" stroke-linecap="round"/>`,musik:`<circle cx="150" cy="150" r="118" ${rn} stroke="${je}" stroke-width="6"/><circle cx="150" cy="150" r="118" fill="url(#mg)"/><g fill="none" stroke="${je}" stroke-linecap="round"><path d="M84 116Q156 92 222 130" stroke-width="22"/><path d="M92 156Q154 138 208 168" stroke-width="18"/><path d="M100 194Q152 180 196 204" stroke-width="15"/></g>`,magenta:`<path d="M30 46h240v164H30Z" fill="${je}" stroke="#3a4664" stroke-width="8"/><path d="M44 60h212v136H44Z" ${rn}/><path d="M44 60h212v136H44Z" fill="url(#mg)"/><path d="M104 84h92v34h-14q0-18-18-18h-3v52q0 12 14 12v10h-50v-10q14 0 14-12v-52h-3q-18 0-18 18h-14Z" fill="#fff"/><path d="M108 210h84l12 34H96Z" fill="#3a4664"/><circle cx="238" cy="230" r="34" fill="#fff" stroke="${je}" stroke-width="5"/><path d="M238 214l15 11-6 18h-18l-6-18Z" fill="${je}"/><path d="M238 214v-16M253 225l16-6M247 243l10 14M229 243l-10 14M223 225l-16-6" stroke="${je}" stroke-width="4"/>`,raumanzug:`<path d="M62 290Q58 196 104 178H196Q242 196 238 290Z" ${rn} stroke="${je}" stroke-width="6"/>${Ki("M62 290Q58 196 104 178H196Q242 196 238 290Z")}<path d="M96 206L88 290M204 206L212 290" stroke="${je}" stroke-width="4" opacity=".6"/><path d="M106 172h88v18h-88Z" fill="#9aa4b8" stroke="${je}" stroke-width="5"/><circle cx="150" cy="106" r="76" ${rn} stroke="${je}" stroke-width="6"/><circle cx="150" cy="106" r="76" fill="url(#mg)"/><path d="M90 104Q92 60 150 60T210 104Q208 154 150 154T90 104Z" fill="#101a3a" stroke="${je}" stroke-width="5"/><path d="M108 84Q124 70 146 70" stroke="#9fd0ff" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="176" cy="122" r="16" fill="#dfe3ea"/><circle cx="170" cy="118" r="4" fill="#aab2c2"/><circle cx="181" cy="127" r="3" fill="#aab2c2"/><path d="M118 216h64v32h-64Z" fill="#dfe6f2" stroke="${je}" stroke-width="4"/><circle cx="132" cy="232" r="6" fill="#d3164f"/><circle cx="150" cy="232" r="6" fill="#2f7fe0"/><circle cx="168" cy="232" r="6" fill="#35d07f"/>`,wolke:`<path d="M84 214Q34 214 34 168Q34 126 78 124Q84 66 144 66Q194 66 208 114Q266 112 266 166Q266 214 214 214Z" ${rn} stroke="${je}" stroke-width="6"/>${Ki("M84 214Q34 214 34 168Q34 126 78 124Q84 66 144 66Q194 66 208 114Q266 112 266 166Q266 214 214 214Z")}<path d="M112 160q8-12 16 0M170 160q8-12 16 0" fill="none" stroke="${je}" stroke-width="6" stroke-linecap="round"/><path d="M134 180q15 14 30 0" fill="none" stroke="${je}" stroke-width="6" stroke-linecap="round"/><path d="M104 220l-18 44M196 220l20 42" stroke="${je}" stroke-width="7" stroke-linecap="round"/><path d="M76 266q12-12 24-2M206 264q14-8 24 2" fill="none" stroke="#d3164f" stroke-width="10" stroke-linecap="round"/><path d="M252 60q14-14 14 6v26m0 0a9 7 0 1 1-1-2" fill="none" stroke="#9db4dc" stroke-width="6"/>`,bobbycar:`<path d="M34 188Q30 150 66 146L108 140Q120 96 160 98L176 138Q196 152 230 150Q268 152 270 190L262 212H44Z" ${rn} stroke="${je}" stroke-width="6" stroke-linejoin="round"/>${Ki("M34 188Q30 150 66 146L108 140Q120 96 160 98L176 138Q196 152 230 150Q268 152 270 190L262 212H44Z")}<path d="M206 150L190 96" stroke="${je}" stroke-width="9" stroke-linecap="round"/><path d="M170 100Q190 78 214 92" fill="none" stroke="${je}" stroke-width="13" stroke-linecap="round"/><path d="M238 170h22v14h-24Z" fill="#ffe9a8" stroke="${je}" stroke-width="4"/><circle cx="84" cy="214" r="34" fill="${je}"/><circle cx="84" cy="214" r="15" fill="#fff"/><circle cx="222" cy="214" r="34" fill="${je}"/><circle cx="222" cy="214" r="15" fill="#fff"/><path d="M8 122h36M2 150h24M12 94h44" stroke="#9db4dc" stroke-width="7" stroke-linecap="round"/>`,einkauf:`<path d="M66 104H234L250 280H50Z" ${rn} stroke="${je}" stroke-width="6" stroke-linejoin="round"/>${Ki("M66 104H234L250 280H50Z")}<path d="M112 104V74Q112 44 150 44T188 74V104" fill="none" stroke="${je}" stroke-width="9"/><g transform="translate(150 196)"><path d="M-54 6q-10-34 22-36q8-20 32-12q26-10 34 12q32 2 22 36q-4 26-32 24q-24 12-46 0q-28 2-32-24Z" fill="#f4f1ea" stroke="${je}" stroke-width="5"/><path d="M-20-14q20-14 40 0q6 40-20 44q-26-4-20-44Z" fill="#3b3550"/><circle cx="-8" cy="0" r="5" fill="#fff"/><circle cx="8" cy="0" r="5" fill="#fff"/><circle cx="-8" cy="1" r="2.500" fill="${je}"/><circle cx="8" cy="1" r="2.500" fill="${je}"/><path d="M-22-10l-16-4M22-10l16-4" stroke="#3b3550" stroke-width="9" stroke-linecap="round"/><path d="M-20 30v16M20 30v16" stroke="#3b3550" stroke-width="8" stroke-linecap="round"/></g>`,schallplatte:`<circle cx="150" cy="150" r="120" ${rn} stroke="${je}" stroke-width="6"/><g fill="none" stroke="${je}" opacity=".35" stroke-width="3"><circle cx="150" cy="150" r="104"/><circle cx="150" cy="150" r="90"/><circle cx="150" cy="150" r="76"/><circle cx="150" cy="150" r="62"/></g><path d="M150 150L70 62A120 120 0 0 1 128 32ZM150 150l80 88a120 120 0 0 1-58 30Z" fill="#fff" opacity=".28"/><circle cx="150" cy="150" r="44" fill="#fff" opacity=".85" stroke="${je}" stroke-width="4"/><circle cx="150" cy="150" r="7" fill="${je}"/><path d="M150 118v18M122 134l15 8M178 134l-15 8M122 168l16-9M178 168l-16-9M150 182v-18" stroke="${je}" stroke-width="4" stroke-linecap="round"/><path d="M262 40l6 16 16 6-16 6-6 16-6-16-16-6 16-6Z" fill="#fff"/>`,farbeimer:`<path d="M64 108Q60 20 150 20T236 108" fill="none" stroke="#9aa4b8" stroke-width="8"/><path d="M56 104H244L228 272Q150 292 72 272Z" fill="#c9d1de" stroke="${je}" stroke-width="6"/><path d="M56 104H244L228 272Q150 292 72 272Z" fill="url(#mg)"/><ellipse cx="150" cy="104" rx="95" ry="26" ${rn} stroke="${je}" stroke-width="6"/><path d="M60 112Q74 130 92 128V176Q100 190 108 176V131Q130 134 150 132V206Q160 224 170 206V130Q208 128 240 112L236 160Q214 170 210 150V128Z" ${rn}/><path d="M92 222h116v36H92Z" fill="#fff" stroke="${je}" stroke-width="4"/><text x="150" y="250" text-anchor="middle" font-family="Titel" font-weight="800" font-size="30" fill="${je}">2027</text>`,trikot:`<path d="M100 40L46 62L16 132L62 152L72 128V272H228V128L238 152L284 132L254 62L200 40Q150 80 100 40Z" ${rn} stroke="${je}" stroke-width="6" stroke-linejoin="round"/>${Ki("M100 40L46 62L16 132L62 152L72 128V272H228V128L238 152L284 132L254 62L200 40Q150 80 100 40Z")}<path d="M100 40Q150 80 200 40" fill="none" stroke="#ffc53d" stroke-width="10"/><path d="M20 128L62 146M280 128L238 146" stroke="#ffc53d" stroke-width="9"/><text x="150" y="222" text-anchor="middle" font-family="Titel" font-weight="800" font-size="104" fill="#ffc53d">26</text>`},jr=(i,e)=>`<svg class="motiv" viewBox="0 0 300 300" style="--c:${e}" aria-hidden="true">${wf}${Sf[i]}</svg>`,Ef=i=>(i/=255,i<=.04045?i/12.92:((i+.055)/1.055)**2.4),Tf=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16));function Eh(i){let[e,t,n]=Tf(i).map(Ef),s=Math.cbrt(.4122214708*e+.5363325363*t+.0514459929*n),r=Math.cbrt(.2119034982*e+.6806995451*t+.1073969566*n),o=Math.cbrt(.0883024619*e+.2817188376*t+.6299787005*n);return[.2104542553*s+.793617785*r-.0040720468*o,1.9779984951*s-2.428592205*r+.4505937099*o,.0259040371*s+.7827717662*r-.808675766*o]}function Th(i,e){let t=Eh(i),n=Eh(e),s=Math.hypot((t[0]-n[0])*.9,(t[1]-n[1])*1.6,(t[2]-n[2])*1.6);return Math.max(0,Math.round(1e3*Math.exp(-((s/.24)**1.15)))/10)}var Zn={offen:30,wahr:25,wahl:25,schaetz:40,farbe:45,sort:45,hinweise:60,buzz:12,einsatz:40},Yn=["wahr","wahl","schaetz","farbe","sort"],Ah=i=>Math.round(i/10)*10,Qi=i=>Math.round(i/2),Rh=i=>{if(i==="finale")return wh;if(i==="probe")return{...Sh,punkte:0};let[e,t,n]=i.split(".").map(Number);return Ri[e].kategorien[t].fragen[n]},gl=i=>i==="finale"?"Finale":i==="probe"?"Probelauf":Ri[i.split(".")[0]].kategorien[i.split(".")[1]].name;function xl(i,e,t,n){let s={},r=Object.fromEntries(t.map(c=>[c.id,0])),o=c=>c.leute.filter(h=>e[h]!==void 0),a=c=>c.reduce((h,u)=>h+u,0)/c.length;for(let[c,h]of Object.entries(e)){if((i.typ==="wahr"||i.typ==="wahl")&&(s[c]={zeige:i.opt[h],gut:h===i.ok,q:h===i.ok?1:0}),i.typ==="farbe"){let u=Th(h,i.wert);s[c]={zeige:`${String(u).replace(".",",")} %`,farbe:h,q:u,gut:u>=80}}if(i.typ==="schaetz"&&(s[c]={zeige:Number(h).toLocaleString("de-DE",{maximumFractionDigits:3}),q:Math.abs(h-i.ziel)}),i.typ==="sort"){let u=i.items.map((f,g)=>[f.d,g]).sort((f,g)=>f[0]<g[0]?-1:1).map(f=>f[1]),d=h.filter((f,g)=>f===u[g]).length;s[c]={zeige:`${d} von ${u.length} richtig`,q:d===u.length?1:d*2>=u.length?.5:0,gut:d===u.length}}}if(i.typ==="wahr"||i.typ==="wahl"||i.typ==="sort")for(let c of t){let h=o(c);h.length&&(r[c.id]=Ah(n*a(h.map(u=>s[u].q))))}if(i.typ==="farbe"||i.typ==="schaetz"){let c=i.typ==="schaetz"?1:-1,h=t.filter(f=>o(f).length).map(f=>({id:f.id,q:a(o(f).map(g=>s[g].q))})).sort((f,g)=>c*(f.q-g.q)),u=(f,g)=>Math.abs(f-g)<1e-9,d=0;h.forEach((f,g)=>{g&&!u(f.q,h[g-1].q)&&(d=g),f.platz=d}),h.forEach(f=>{r[f.id]=f.platz===0?n:f.platz===1&&h.length>=3?Qi(n):0}),i.typ==="farbe"&&h.length>=3&&h.forEach(f=>{u(f.q,h[h.length-1].q)&&f.platz>=2&&(r[f.id]=-Qi(n))}),i.typ==="schaetz"&&t.forEach(f=>f.leute.forEach(g=>{s[g]&&(s[g].gut=r[f.id]===n&&n>0)})),r.schnitt=Object.fromEntries(h.map(f=>[f.id,f.q]))}let l=r.schnitt||{};return delete r.schnitt,{plus:r,spieler:s,schnitt:l}}var Ch=(i,e)=>Ah(i*[1,.6,.3][Math.min(e,2)]);var Dt=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Ih=[["Team Rot","#ff3d55"],["Team Blau","#2f8bff"],["Team Gr\xFCn","#2fd06c"]],Af=["Januar","Februar","M\xE4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],Ph=i=>`${Number(i.slice(8))}. ${Af[Number(i.slice(5,7))-1]}`,Rf=i=>(i>0?"+":i<0?"\u2212":"")+Math.abs(i);function Cf(i){let e=i.root;e.className="quiz",e.innerHTML='<div class="buehne"><div class="grund"></div><div class="oben"></div><div class="mitte"></div><div class="karte"></div><div class="unten"></div><div class="konfetti"></div></div>';let t=P=>e.querySelector(P),n=t(".buehne"),s=()=>{let P=Math.min(e.clientWidth/1920,e.clientHeight/1080);n.style.transform=`translate(-50%,-50%) scale(${P})`};addEventListener("resize",s),s();let r=()=>i.spieler().filter(P=>!P.host),o={phase:"wahl",modus:"einzeln",teams:[],brett:0,weg:[],dran:0,frage:null,antworten:{},bis:0,tipp:!1,hinweis:0,buzz:null,gesperrt:[],ergebnis:null,einsatz:{},zurueck:null},a={...o,...i.gemerkt()||{}};a.rest&&(a.bis=Date.now()+a.rest);let l=0,c=0,h={},u={},d=0,f=P=>a.teams.find(B=>B.id===P),g=P=>a.teams.find(B=>B.leute.includes(P)),b=()=>a.frage?Rh(a.frage):null,m=()=>{let P=b();return P?P.typ==="hinweise"?Ch(P.punkte,a.hinweis):a.tipp?Qi(P.punkte):P.punkte:0},x=()=>a.bis?Math.max(0,a.bis-Date.now()):0,v=P=>{a.bis=P?Date.now()+P*1e3:0},A=()=>{a.zurueck=JSON.stringify({...a,zurueck:null})},w=(P,B)=>{let G=f(P);G&&B&&(G.punkte+=B)},R=()=>{i.merk({...a,zurueck:null,rest:x()}),ge(),i.neu()};function E(){let P=r(),B=new Map(a.teams.flatMap(G=>G.leute.map(ie=>[ie,G.punkte])));if(a.modus==="einzeln")a.teams=P.map(G=>({id:"t"+G.id,name:G.name,farbe:Xn(G.obst),leute:[G.id],punkte:a.phase==="wahl"?0:B.get(G.id)||0}));else{let G=Number(a.modus),ie=P.map(ue=>ue.id).sort(()=>Math.random()-.5);a.teams=Array.from({length:G},(ue,Ne)=>({id:"g"+Ne,name:Ih[Ne][0],farbe:Ih[Ne][1],leute:ie.filter((xe,Ae)=>Ae%G===Ne),punkte:0}))}}function p(){let P=r();if(a.phase==="wahl"&&a.modus==="einzeln")E();else{for(let G of P)g(G.id)||(a.modus==="einzeln"?a.teams.push({id:"t"+G.id,name:G.name,farbe:Xn(G.obst),leute:[G.id],punkte:0}):a.teams.slice().sort((ie,ue)=>ie.leute.length-ue.leute.length)[0].leute.push(G.id));let B=new Set(P.map(G=>G.id));if(a.teams.forEach(G=>{G.leute=G.leute.filter(ie=>B.has(ie))}),a.modus==="einzeln"){let G=a.teams[a.dran]?.id;a.teams=a.teams.filter(ie=>ie.leute.length),a.dran=Math.max(0,a.teams.findIndex(ie=>ie.id===G))}}for(let B of a.teams)if(a.modus==="einzeln"){let G=P.find(ie=>ie.id===B.leute[0]);G&&(B.name=G.name,B.farbe=Xn(G.obst))}ge(),i.neu(),L()}function _(P){A(),Object.assign(a,{frage:P,antworten:{},tipp:!1,hinweis:0,buzz:null,gesperrt:[],ergebnis:null});let B=b();a.phase=B.typ==="hinweise"?"buzzer":"frage",v(Zn[B.typ]),i.ton.wusch(),i.ton.dazu(),R()}let T=()=>{a.teams.length&&(a.dran=(a.dran+1)%a.teams.length)};function S(){let P=b();if(!(!P||a.ergebnis)){if(clearTimeout(d),d=0,a.bis=0,a.frage==="finale"){let B=xl(P,a.antworten,a.teams,0);B.plus={};for(let G of a.teams){let ie=G.leute.filter(Ne=>a.antworten[Ne]!==void 0),ue=ie.length?ie.filter(Ne=>B.spieler[Ne].gut).length/ie.length:0;B.plus[G.id]=Math.round(C(G)*(2*ue-1)/10)*10}a.ergebnis=B}else a.ergebnis=xl(P,a.antworten,a.teams,P.punkte);for(let[B,G]of Object.entries(a.ergebnis.plus))w(B,G);a.phase="loesung",P.typ==="farbe"?(i.ton.trommel(1.1),setTimeout(()=>i.ton.gut(),1150)):i.ton.gut(),R()}}let C=P=>{let B=P.leute.map(G=>a.einsatz[G]).filter(G=>G!==void 0);return B.length?Math.round(B.reduce((G,ie)=>G+ie,0)/B.length/10)*10:0},D=P=>Math.max(500,P?.punkte||0);function L(){let P=r().filter(B=>B.online);!P.length||d||(a.phase==="frage"&&Yn.includes(b()?.typ)&&P.every(B=>a.antworten[B.id]!==void 0)&&(d=setTimeout(()=>{d=0,a.phase==="frage"&&!a.ergebnis&&S()},900)),a.phase==="einsatz"&&P.every(B=>a.einsatz[B.id]!==void 0)&&(d=setTimeout(()=>{d=0,a.phase==="einsatz"&&F()},900)))}function F(){clearTimeout(d),d=0,Object.assign(a,{frage:"finale",antworten:{},ergebnis:null,phase:"frage"}),v(30),i.ton.wusch(),R()}function H(P,B){A();let G=m(),ie=b(),ue=a.phase==="frage";if(B){let Ne=ue||ie.typ==="hinweise"?G:Qi(G);w(P,Ne),a.ergebnis={plus:{...a.ergebnis?.plus||{},[P]:(a.ergebnis?.plus?.[P]||0)+Ne},spieler:{},wer:P},a.phase="loesung",a.bis=0,i.ton.gut()}else{let Ne=-Qi(G);w(P,Ne),a.ergebnis={plus:{...a.ergebnis?.plus||{},[P]:(a.ergebnis?.plus?.[P]||0)+Ne},spieler:{}},a.gesperrt.push(P),a.buzz=null,i.ton.falsch(),a.teams.filter(xe=>xe.leute.length).every(xe=>a.gesperrt.includes(xe.id))?(a.phase="loesung",a.bis=0):(a.phase="buzzer",v(ie.typ==="hinweise"?40:Zn.buzz))}R()}function Z(){let P=a.phase,B=b();if(P==="wahl"){a.teams.length&&(a.phase="brett",a.dran=Math.floor(Math.random()*a.teams.length),i.ton.sieg(),R());return}if(P==="frage"){Yn.includes(B.typ)&&S();return}if(P==="buzzer"){B.typ==="hinweise"&&a.hinweis<2?(a.hinweis++,v(Zn.hinweise),i.ton.wusch()):(a.phase="loesung",a.bis=0,a.ergebnis=a.ergebnis||{plus:{},spieler:{}}),R();return}if(P==="loesung"){if(a.frage==="finale"){a.phase="ende",a.frage=null,i.ton.trommel(1.6),setTimeout(()=>{i.ton.sieg(),ae()},1700),R();return}a.frage!=="probe"&&(a.weg.push(a.frage),T()),a.frage=null,a.ergebnis=null,a.phase="brett",a.phase==="brett"&&a.weg.filter(G=>G.startsWith(a.brett+".")).length>=24&&(a.phase="pause"),R();return}if(P==="pause"){a.brett===0?(a.brett=1,a.phase="brett",i.ton.sieg()):U(),R();return}P==="einsatz"&&F()}function U(){A(),a.einsatz={},a.phase="einsatz",a.frage=null,a.ergebnis=null,v(Zn.einsatz),i.ton.trommel(1)}function J(P){switch(P.a){case"modus":a.phase==="wahl"&&(a.modus=P.v,E(),R());break;case"feld":a.phase==="brett"&&!a.weg.includes(P.id)&&_(P.id);break;case"probe":(a.phase==="wahl"||a.phase==="brett")&&(a.phase==="wahl"&&(a.teams.length||E(),a.phase="brett"),_("probe"));break;case"weiter":Z();break;case"aufloesen":a.phase==="frage"&&Yn.includes(b().typ)?S():["frage","buzzer","gebuzzt"].includes(a.phase)&&(A(),a.phase="loesung",a.bis=0,a.buzz=null,a.ergebnis=a.ergebnis||{plus:{},spieler:{}},R());break;case"richtig":case"falsch":{let B=P.a==="richtig";a.phase==="frage"&&b().typ==="offen"?H(a.teams[a.dran].id,B):a.phase==="gebuzzt"&&H(g(a.buzz)?.id,B);break}case"tipp":b()?.typ==="offen"&&!a.tipp&&a.phase!=="loesung"&&(a.tipp=!0,a.bis&&v(20),i.ton.wusch(),R());break;case"punkte":A(),w(P.team,P.d),R();break;case"dran":a.dran=Math.max(0,a.teams.findIndex(B=>B.id===P.team)),R();break;case"brett":(a.phase==="brett"||a.phase==="pause")&&(A(),a.brett=P.v,a.phase="brett",R());break;case"finale":(a.phase==="brett"||a.phase==="pause")&&(U(),R());break;case"zeit":a.bis&&(a.bis+=15e3,R());break;case"undo":a.zurueck&&(clearTimeout(d),d=0,a={...JSON.parse(a.zurueck),zurueck:null},a.bis=0,R());break;case"neu":a={...o,weg:[],antworten:{},gesperrt:[],einsatz:{}},E(),R();break;case"ende":i.zurueck();break;default:}}let $=(P,B)=>P.typ==="farbe"?/^#[0-9a-f]{6}$/i.test(B):P.typ==="schaetz"?Number.isFinite(B):P.typ==="sort"?Array.isArray(B)&&B.length===P.items.length:Number.isInteger(B)&&B>=0&&B<P.opt.length;function re(P,B){let G=i.spieler().find(ue=>ue.id===P);if(!G||!B)return;if(G.host){J(B);return}let ie=g(P);if(ie){if(B.a==="feld"&&a.phase==="brett"&&a.teams[a.dran]===ie&&!a.weg.includes(B.id)&&/^\d\.\d\.\d$/.test(B.id)&&B.id.startsWith(a.brett+".")&&_(B.id),B.a==="buzz"&&a.phase==="buzzer"&&!a.gesperrt.includes(ie.id)&&(a.buzz=P,a.phase="gebuzzt",v(Zn.buzz),i.ton.buzz(),R()),B.a==="antwort"&&a.phase==="frage"&&B.id===a.frage&&Yn.includes(b().typ)&&$(b(),B.v)){let ue=a.antworten[P]===void 0;a.antworten[P]=B.v,ue&&i.ton.tick(!0),R(),L()}B.a==="einsatz"&&a.phase==="einsatz"&&Number.isFinite(B.v)&&(a.einsatz[P]=Math.max(0,Math.min(D(ie),Math.round(B.v/10)*10)),i.ton.tick(!0),R(),L())}}function pe(P){let B=i.spieler().find(Ae=>Ae.id===P),G=g(P),ie=b(),ue=!!B?.host,Ne=a.phase==="loesung",xe={phase:a.phase,host:ue,rest:x(),dran:a.teams[a.dran]?{id:a.teams[a.dran].id,name:a.teams[a.dran].name}:null,modus:a.modus,brett:a.brett,runde:Ri[a.brett].name,teams:a.teams.map(Ae=>({id:Ae.id,name:Ae.name,farbe:Ae.farbe,punkte:Ae.punkte})),ich:G?{team:G.id,name:G.name,farbe:G.farbe,punkte:G.punkte,dran:a.teams[a.dran]===G,gesperrt:a.gesperrt.includes(G.id),plus:a.ergebnis?.plus?.[G.id]||0,grenze:D(G)}:null};if(a.phase==="brett"&&(ue||xe.ich?.dran)&&(xe.tafel=Ri[a.brett].kategorien.map((Ae,k)=>({name:Ae.name,felder:Ae.fragen.map((dt,He)=>({id:`${a.brett}.${k}.${He}`,p:dt.punkte,weg:a.weg.includes(`${a.brett}.${k}.${He}`)}))}))),ie&&(xe.frage={id:a.frage,typ:ie.typ,kat:gl(a.frage),wert:a.frage==="finale"?0:m(),text:ie.frage,motiv:ie.motiv,einheit:ie.einheit,opt:ie.typ==="offen"&&!a.tipp&&!ue?null:ie.opt,items:ie.items?.map(Ae=>Ae.t),tipp:a.tipp,hinweise:ie.hinweise?.slice(0,ue?3:a.hinweis+1),hinweis:a.hinweis},xe.meine=a.antworten[P],xe.alleTippen=Yn.includes(ie.typ),ue&&(xe.loesung=ie.typ==="sort"?ie.items.slice().sort((Ae,k)=>Ae.d<k.d?-1:1).map(Ae=>`${Ph(Ae.d)}: ${Ae.t}`).join(" \u2192 "):ie.antwort,xe.hintergrund=ie.text,xe.fertig=Object.keys(a.antworten).length,xe.gesamt=r().filter(Ae=>Ae.online).length),Ne&&(xe.loesung=ie.typ==="sort"?null:ie.antwort,xe.mein=a.ergebnis?.spieler?.[P],ie.typ==="farbe"&&(xe.echt=ie.wert))),a.phase==="gebuzzt"){let Ae=i.spieler().find(k=>k.id===a.buzz);xe.buzz={ich:a.buzz===P,name:Ae?.name||"?"}}return a.phase==="einsatz"&&(xe.einsatz=a.einsatz[P],ue&&(xe.fertig=Object.keys(a.einsatz).length,xe.gesamt=r().filter(Ae=>Ae.online).length)),a.phase==="ende"&&G&&(xe.platz=1+a.teams.filter(Ae=>Ae.punkte>G.punkte).length),xe}let ve=(P,B,G=B)=>{h[P]!==G&&(h[P]=G,t(P).innerHTML=B)},Fe='<svg viewBox="0 0 60 90"><path d="M36 2L6 50H26L18 88L54 34H33Z"/></svg>',Q=`<div class="logo"><span class="titel a">Obsthof</span><i>${Fe}</i><span class="titel b">Duell</span></div>`;function ge(){let P=i.spieler().find(k=>k.host),B=b(),G=a.teams[a.dran],ie=a.phase==="loesung",ue=ie&&B?.typ==="farbe";n.dataset.phase=a.phase,n.classList.toggle("frageoffen",!!B||a.phase==="einsatz"||a.phase==="wahl"||a.phase==="ende"),n.classList.toggle("farbeauf",ue);let Ne=a.buzz?g(a.buzz):null,xe=a.phase==="gebuzzt"?"da":a.phase==="buzzer"?"frei":"",Ae=a.phase==="wahl"||a.phase==="ende"||a.phase==="einsatz"||a.phase==="pause"||a.phase==="loesung"?"":a.phase==="gebuzzt"?`<div class="pille" style="--f:${Ne?.farbe}">${Dt(i.spieler().find(k=>k.id===a.buzz)?.name||"")} hat gebuzzert</div>`:a.phase==="buzzer"?'<div class="pille" style="--f:#ffc53d">Buzzer frei!</div>':B&&Yn.includes(B.typ)?'<div class="pille" style="--f:#ffc53d">Alle am Handy</div>':G?`<div class="pille" style="--f:${G.farbe}">${Dt(G.name)} ist dran</div>`:"";ve(".oben",`<div class="host" ${P?`style="--f:${Xn(P.obst)}"`:""}>${P?`<div class="figur">${$n(P.obst,a.phase==="ende"?"froh":"normal")}</div><b>${Dt(P.name)}</b><small>Spielleitung</small>`:"<small>Noch keine Spielleitung.<br>Am Handy \u201EIch moderiere\u201C antippen.</small>"}</div>
      ${ue?`<div class="echt"><span class="titel">Richtige Farbe</span>${jr(B.motiv,B.wert)}</div>`:Q}
      <div class="rechts"><div class="lampe ${xe}">${Fe}<b class="titel">Buzz</b></div>${Ae}</div>`),a.phase!=="wahl"&&a.phase!=="ende"?ve(".mitte",`<div class="tafel ${a.phase==="brett"?"":"still"}">${Ri[a.brett].kategorien.map((k,dt)=>`<div class="spalte" style="--i:${dt}"><div class="kopf"><span>${Dt(k.name)}</span></div>${k.fragen.map((He,Qe)=>{let de=`${a.brett}.${dt}.${Qe}`;return`<button type="button" class="feld titel ${a.weg.includes(de)?"weg":""}" data-id="${de}">${a.weg.includes(de)?"":He.punkte}</button>`}).join("")}</div>`).join("")}</div>`,`b${a.brett}|${a.weg.join()}|${a.phase==="brett"}`):ve(".mitte",""),De(B,ie,ue),Ie(B,ie,ue)}function De(P,B,G){let ie="";if(a.phase==="wahl"){let ue=(Ne,xe,Ae)=>`<button type="button" class="modus ${a.modus===Ne?"an":""}" data-modus="${Ne}"><b class="titel">${xe}</b><span>${Ae}</span></button>`;ie=`<div class="fenster breit"><h2 class="titel">Wie wollt ihr spielen?</h2><div class="modi">${ue("einzeln","Jeder f\xFCr sich","F\xFCnf Leute, f\xFCnf Konten")}${ue("2","Zwei Teams","Ausgelost, Schnitt z\xE4hlt")}${ue("3","Drei Teams","Ausgelost, Schnitt z\xE4hlt")}</div>
      <p>Zwei Runden mit je 24 Feldern, danach das Finale. Ihr tippt, sch\xE4tzt, f\xE4rbt und buzzert am Handy.</p><div class="knoepfe"><button type="button" class="knopf" data-a="weiter">Los geht\u2019s</button><button type="button" class="knopf leise" data-a="probe">Erst eine Probefarbe</button></div></div>`}else if(a.phase==="pause")ie=`<div class="fenster"><h2 class="titel">${a.brett===0?"Runde 1 ist durch":"Alle Felder weg"}</h2>${j()}<div class="knoepfe"><button type="button" class="knopf" data-a="weiter">${a.brett===0?"Weiter mit Runde 2":"Zum Finale"}</button></div></div>`;else if(a.phase==="einsatz")ie='<div class="fenster"><div class="zeile"><span class="marke">Finale</span><span class="marke gold">Alles oder nichts</span></div><h2 class="titel">Thema: Wissenschaft</h2><p class="gross">Setzt am Handy, bevor ihr die Frage seht. Richtig: Einsatz dazu. Falsch: Einsatz weg.</p><div class="balken"><i></i></div></div>';else if(a.phase==="ende")ie=`<div class="fenster ende"><h2 class="titel">${W()}</h2>${j()}<div class="knoepfe"><button type="button" class="knopf" data-a="neu">Neue Partie</button><button type="button" class="knopf leise" data-a="ende">Zur Spielauswahl</button></div></div>`;else if(P&&!G){let ue=P.frage.length,Ne=ue>170?38:ue>110?44:ue>70?50:58,xe=B?P.ok:-1,Ae=P.opt&&(P.typ!=="offen"||a.tipp)?`<div class="optionen ${P.opt.length===2?"zwei":""}">${P.opt.map((He,Qe)=>`<div class="${B?Qe===xe?"ok":"nein":""}"><b class="titel">${P.opt.length===2?"":"ABCD"[Qe]}</b>${Dt(He)}</div>`).join("")}</div>`:"",k=P.typ==="sort"?`<ol class="sort ${B?"auf":""}">${(B?P.items.slice().sort((He,Qe)=>He.d<Qe.d?-1:1):P.items).map(He=>`<li>${B?`<b>${Ph(He.d)}</b>`:""}${Dt(He.t)}</li>`).join("")}</ol>`:"",dt=P.hinweise?`<ol class="hinweise">${P.hinweise.slice(0,B?3:a.hinweis+1).map((He,Qe)=>`<li class="${Qe===a.hinweis&&!B?"neu":""}">${Dt(He)}</li>`).join("")}</ol>`:"";ie=`<div class="fenster ${P.typ}"><div class="zeile"><span class="marke">${Dt(gl(a.frage))}</span><span class="marke gold">${a.frage==="finale"?"Euer Einsatz":a.frage==="probe"?"Ohne Punkte":`${B?P.punkte:m()} Punkte`}</span></div>
        <div class="inhalt">${P.typ==="farbe"?`<div class="grau">${jr(P.motiv,"#aab3c4")}</div>`:""}<div><p class="frage" style="font-size:${Ne}px">${Dt(P.frage)}</p>${dt}${Ae}${k}</div></div>
        ${B?`<div class="antwort">${P.typ==="sort"?"":`<span class="titel">${Dt(P.antwort)}</span>`}<p>${Dt(P.text)}</p></div>`:'<div class="balken"><i></i></div>'}</div>`}else G&&(ie=`<div class="farbtext"><b class="titel">${Dt(P.antwort)}</b><p>${Dt(P.text)}</p></div>`);ve(".karte",ie),h.balken=t(".balken i")}let Oe=()=>a.teams.slice().sort((P,B)=>B.punkte-P.punkte),W=()=>{let P=Oe();return P.filter(G=>G.punkte===P[0]?.punkte).length>1?"Unentschieden!":`${Dt(P[0]?.name||"")} gewinnt!`},j=()=>`<ol class="rang">${Oe().map((P,B,G)=>`<li style="--f:${P.farbe}"><b class="titel">${G.findIndex(ie=>ie.punkte===P.punkte)+1}</b><span class="leute">${P.leute.map(ie=>$n(i.spieler().find(ue=>ue.id===ie)?.obst,B===0?"froh":"normal")).join("")}</span><span>${Dt(P.name)}</span><b class="titel">${P.punkte}</b></li>`).join("")}</ol>`;function Ie(P,B,G){if(a.phase==="ende"){ve(".unten","");return}let ie=Yn.includes(P?.typ),ue=Math.max(1,r().length),Ne=a.teams.filter(xe=>xe.leute.length).map(xe=>{let Ae=a.ergebnis?.plus?.[xe.id],k=a.phase==="brett"||a.phase==="frage"&&P?.typ==="offen"?a.teams[a.dran]===xe:!1,dt=a.ergebnis&&(Ae||B&&ie);return`<div class="team" style="--f:${xe.farbe};--n:${xe.leute.length}">${dt?`<div class="plus"><b class="titel ${Ae>0?"gut":Ae<0?"schlecht":""}">${Rf(Ae||0)}</b>${G&&xe.leute.length>1&&a.ergebnis.schnitt?.[xe.id]!==void 0?`<span>Schnitt ${a.ergebnis.schnitt[xe.id].toFixed(1).replace(".",",")} %</span>`:""}</div>`:""}<div class="karten">${xe.leute.map(He=>{let Qe=i.spieler().find(Xe=>Xe.id===He);if(!Qe)return"";let de=a.ergebnis?.spieler?.[He],pt=a.phase==="einsatz"?a.einsatz[He]!==void 0:a.antworten[He]!==void 0,We=a.buzz===He&&!B?"buzz":B?Ae>0?"froh":Ae<0?"traurig":"normal":(ie||a.phase==="einsatz")&&!pt||k?"denkt":"normal";return`<div class="spieler ${k?"aktiv":""} ${a.buzz===He&&!B?"buzzt":""} ${Qe.online?"":"weg"} ${a.gesperrt.includes(xe.id)&&!B?"gesperrt":""}" style="--p:${Xn(Qe.obst)}">${G?`<div class="versuch">${de?jr(P.motiv,de.farbe):"<i>keine Farbe</i>"}<b>${de?de.zeige+" Treffer":""}</b></div>`:B&&de?`<div class="tipp ${de.gut?"gut":""}">${Dt(de.zeige)}</div>`:""}
          <span class="punkte titel" data-t="${xe.id}">${u[xe.id]??xe.punkte}</span>${(ie||a.phase==="einsatz")&&!B?`<span class="haken ${pt?"an":""}">${pt?"\u2713":""}</span>`:""}<div class="figur">${$n(Qe.obst,We)}</div><b class="name">${Dt(Qe.name)}</b>${Qe.online?"":"<small>Handy weg</small>"}</div>`}).join("")}</div></div>`}).join("");ve(".unten",Ne||'<p class="leer">Noch niemand da. QR-Code scannen, Namen eingeben, fertig.</p>'),t(".unten").style.setProperty("--n",ue),Ee(B&&G?1300:150)}let fe=0;function Ee(P){clearInterval(fe);let B=performance.now()+P;fe=setInterval(()=>{if(performance.now()<B)return;let G=!1;for(let ie of a.teams){let ue=u[ie.id]??ie.punkte,Ne=ie.punkte-ue,xe=Math.abs(Ne)<8?ie.punkte:ue+Math.sign(Ne)*Math.max(8,Math.round(Math.abs(Ne)/6));u[ie.id]=xe,xe!==ie.punkte&&(G=!0),e.querySelectorAll(`.punkte[data-t="${ie.id}"]`).forEach(Ae=>{Ae.textContent=xe})}G||clearInterval(fe)},40)}function ae(){t(".konfetti").innerHTML=Array.from({length:130},(P,B)=>`<i style="left:${Math.random()*100}%;background:${["#ff4254","#ffc53d","#45d16c","#4a93ff","#ff64b4","#a767ff"][B%6]};animation-delay:${Math.random()*1.6}s;animation-duration:${2.6+Math.random()*2.4}s"></i>`).join(""),setTimeout(()=>{let P=t(".konfetti");P&&(P.innerHTML="")},8e3)}l=setInterval(()=>{if(!a.bis){document.body.classList.remove("knapp");return}let P=x(),B=(a.phase==="einsatz"?Zn.einsatz:a.phase==="gebuzzt"||a.phase==="buzzer"&&b()?.typ!=="hinweise"?Zn.buzz:Zn[b()?.typ]||30)*1e3,G=h.balken;G&&(G.style.transform=`scaleX(${Math.min(1,P/B)})`,G.classList.toggle("rot",P<6e3));let ie=Math.ceil(P/1e3);ie!==c&&(c=ie,ie<=5&&ie>0&&i.ton.tick(!0)),P<=0&&(a.bis=0,a.phase==="frage"&&Yn.includes(b().typ)?S():a.phase==="einsatz"?F():(i.ton.ton(220,.5,{typ:"square",laut:.12}),R()))},100);let V=P=>{let B=P.target.closest("[data-id],[data-a],[data-modus]");B&&(i.ton.start(),B.dataset.id?J({a:"feld",id:B.dataset.id}):B.dataset.modus?J({a:"modus",v:B.dataset.modus}):J({a:B.dataset.a}))},ee=P=>{if(P.target.closest?.("input")||P.ctrlKey||P.metaKey||P.repeat)return;let B={" ":"weiter",ArrowRight:"weiter",r:"richtig",f:"falsch",t:"tipp",a:"aufloesen",z:"undo"}[P.key.length===1?P.key.toLowerCase():P.key];B&&(P.preventDefault(),i.ton.start(),J({a:B}))};return e.addEventListener("click",V),addEventListener("keydown",ee),p(),{nachricht:re,sicht:pe,leute:p,ende(){clearInterval(l),clearInterval(fe),clearTimeout(d),removeEventListener("resize",s),removeEventListener("keydown",ee),e.removeEventListener("click",V)},get stand(){return a}}}var Lh={id:"quiz",name:"Obsthof Duell",was:"Quizshow \xFCber 2026: raten, sch\xE4tzen, einf\xE4rben, buzzern",start:Cf};var Nt=(()=>{let i=ae=>()=>{ae=ae+1831565813|0;let V=Math.imul(ae^ae>>>15,1|ae);return V=V+Math.imul(V^V>>>7,61|V)^V,((V^V>>>14)>>>0)/4294967296},e=(ae,V)=>{ae=ae.slice();for(let ee=ae.length-1;ee>0;ee--){let P=Math.floor(V()*(ee+1));[ae[ee],ae[P]]=[ae[P],ae[ee]]}return ae},t=i(20261231),n=[{id:"lunten",name:"Luntensalat",seite:2},{id:"krakel",name:"Krakelfeld",seite:3},{id:"hoer",name:"H\xF6rfehler",seite:4},{id:"flug",name:"Flugbahn",seite:5},{id:"frosch",name:"Wetterfrosch",seite:6},{id:"knopf",name:"Der Knopf",seite:7},{id:"heuler",name:"Heulerchor",seite:8}],s=[{id:"einstieg",name:"Wunderkerze",was:"\xDCben",module:2,zeit:420,pool:["lunten","krakel","heuler"]},{id:"leicht",name:"Knallfrosch",was:"Leicht",module:3,zeit:360,pool:null},{id:"mittel",name:"Rakete",was:"Mittel",module:5,zeit:450,pool:null},{id:"schwer",name:"Gro\xDFfeuerwerk",was:"Schwer",module:7,zeit:480,pool:null}],r=["HUI","OHA","PUH","ZACK"],o=["Katze","Donut","Krone"],a={farben:["rot","gelb","blau","gr\xFCn","wei\xDF","lila"],muster:["glatt","gestreift","gepunktet"],enden:["Knoten","Schleife","Quaste"],regeln:[{frage:"Ist die letzte Ziffer der Seriennummer gerade?",merkmal:"gerade",ja:{attr:"muster",werte:["gestreift"],text:"alle gestreiften"},nein:{attr:"muster",werte:["gepunktet"],text:"alle gepunkteten"}},{frage:"Hat das Pult 3 oder mehr Batterien?",merkmal:"batterien3",ja:{attr:"farbe",werte:["rot","gelb"],text:"alle roten und alle gelben"},nein:{attr:"farbe",werte:["blau","gr\xFCn"],text:"alle blauen und alle gr\xFCnen"}},{frage:"Leuchtet das Schild OHA?",merkmal:"OHA",ja:{attr:"ende",werte:["Schleife"],text:"alle mit Schleife"},nein:{attr:"ende",werte:["Knoten"],text:"alle mit Knoten"}},{frage:null,merkmal:null,ja:{attr:"muster",werte:["glatt"],text:"alle glatten"}},{frage:null,merkmal:null,ja:{attr:"ende",werte:["Quaste"],text:"alle mit Quaste"}}]},l=ae=>`<path d="${ae}"/>`,c=ae=>`<path d="${ae}" fill="currentColor"/>`,h=(ae,V,ee)=>`<circle cx="${ae}" cy="${V}" r="${ee}" fill="currentColor" stroke="none"/>`,u=(ae,V,ee)=>`<circle cx="${ae}" cy="${V}" r="${ee}"/>`,d=ae=>`<g transform="translate(100 0) scale(-1 1)">${ae}</g>`,f=l("M50 45a5 5 0 0 1 7 6a11 11 0 0 1-20 3a18 18 0 0 1 14-26a24 24 0 0 1 26 24a30 30 0 0 1-60 2q-1-9-7-12"),g=l("M50 12L90 84L10 84Z"),b=l("M27 56a16 16 0 0 1 1-31a22 22 0 0 1 42-3a17 17 0 0 1 5 34Z"),m=l("M30 18c20-13 48-2 54 22s-10 48-36 48S8 72 12 49S18 27 30 18Z")+h(37,42,5)+h(60,40,5),x=l("M14 50q28-36 56 0q-28 36-56 0Z")+l("M70 50L88 32V68Z")+h(30,46,4.5)+l("M46 40v20")+l("M55 43v14"),v=l("M22 42h46v24q0 20-23 20t-23-20Z")+l("M68 48q18-1 16 13t-18 12")+l("M37 32q-7-9 0-19")+l("M54 32q-7-9 0-19"),A=l("M50 28C40 44 14 50 16 70c2 18 26 20 34 4c8 16 32 14 34-4c2-20-24-26-34-42Z"),w=l("M22 14H78L22 86H78Z"),R=l("M12 52q4-38 38-38t38 38Z")+l("M39 52v26q0 10 11 10t11-10V52"),E=u(50,60,27)+h(50,53,6)+l("M36 68h28")+c("M46 68h12v6q0 6-6 6t-6-6Z"),p=l("M50 6v12M50 82v12M6 50h12M82 50h12M19 19l8 8M73 73l8 8M81 19l-8 8M27 73l-8 8")+u(50,50,25),_=[[f+l("M38 86v9M62 86v9"),f+l("M34 84v11M50 86v9M66 84v11")],[g+l("M30 62q20-22 40 0q-20 20-40 0Z")+h(50,61,6),g+l("M30 58q20 18 40 0M36 65l-4 6M50 68v7M64 65l4 6")],[b+l("M38 68v18M60 68v18"),b+l("M30 68v18M49 68v18M68 68v18")],[l("M26 12v20q0 18 24 18t24-18V12M50 12v66")+u(50,86,8),l("M20 12v20q0 18 30 18t30-18V12M40 12v37M60 12v37M50 50v28")+u(50,86,8)],[m+l("M34 60q14 16 28 0"),m+l("M34 70q14-16 28 0")],[x,d(x)],[v,d(v)],[A+l("M50 28V6M41 14h18"),A+l("M50 28V20")+u(50,13,7)],[w+c("M22 14H78L50 50Z"),w+c("M50 50L22 86H78Z")],[R+h(32,41,5)+h(50,28,5)+h(67,41,5),R+l("M33 50V24M50 50V17M67 50V24")],[E+l("M50 32V12M36 36L28 18M64 36L72 18"),E+l("M50 32V10M40 34L35 13M60 34L65 13M31 39L18 24M69 39L82 24")],[p+l("M40 40h20v20h-20Z"),p+l("M50 37L63 60H37Z")]],T=e(Array.from({length:98},(ae,V)=>V+1),t).slice(0,24),S={vokale:["A","E","U"],zeichen:e(_.flatMap((ae,V)=>ae.map((ee,P)=>({id:`k${V}${"ab"[P]}`,paar:V,svg:ee}))),t).map((ae,V)=>({...ae,wumms:T[V]}))},C=[["MEHR","MEER"],["SEID","SEIT"],["WAHR","WAR"],["LEHRE","LEERE"],["WIEDER","WIDER"],["VIEL","FIEL"],["ISST","IST"],["MAHLEN","MALEN"],["STADT","STATT"],["LIED","LID"]],D=["NOCHMAL","WARTE","WIE BITTE","MOMENT","NEIN","NICHTS","STOPP","DAS DA"],L=[...C.flat(),...D].sort((ae,V)=>ae.localeCompare(V,"de")),F={};C.forEach(([ae,V])=>{F[ae]=V,F[V]=ae});let H=ae=>{for(;;){let V=e(L,t);if(L.every((ee,P)=>V[P]!==ee&&V[P]!==F[ee]&&(!ae||V[P]!==ae[P])))return V}},Z=H(null),U=H(Z),J={woerter:L,zwilling:F,tabelle:Object.fromEntries(L.map((ae,V)=>[ae,{an:Z[V],aus:U[V]}])),runden:3},$=["PALME","KOMET","HEULER","VULKAN","KREISEL","FONT\xC4NE","PFAU","KUGEL","REGEN"],re=(()=>{for(;;){let ae=e([...$,...$,...$,...$],t),V=Array.from({length:6},(ee,P)=>ae.slice(P*6,P*6+6));if(V.every((ee,P)=>ee.every((B,G)=>B!==ee[G+1]&&(P===5||B!==V[P+1][G]))))return V}})(),pe={effekte:$,karte:re,spalten:["A","B","C","D","E","F"],farben:["rot","gelb","blau","gr\xFCn"],formen:{rot:"Dreieck",gelb:"Kreis",blau:"Quadrat",gr\u00FCn:"Raute"},richtung:{gerade:{rot:"hoch",gelb:"links",blau:"runter",gr\u00FCn:"rechts"},ungerade:{rot:"rechts",gelb:"runter",blau:"hoch",gr\u00FCn:"links"}},schritt:{hoch:[0,-1],runter:[0,1],links:[-1,0],rechts:[1,0]}},ve={kompass:["N","NO","O","SO","S","SW","W","NW"],stufen:["A","B","C","D","E","F"],windzeilen:[{von:1,bis:3,name:"schwach (1 bis 3)"},{von:4,bis:6,name:"kr\xE4ftig (4 bis 6)"},{von:7,bis:9,name:"st\xFCrmisch (7 bis 9)"}],tempspalten:[{von:-9,bis:-1,name:"unter 0 Grad"},{von:0,bis:4,name:"0 bis 4 Grad"},{von:5,bis:12,name:"5 Grad und mehr"}],tabelle:[["D","A","F"],["B","E","C"],["F","C","A"]],drehungFrost:4,drehungSonst:2},Fe=[{text:"Die letzte Ziffer ist eine 3.",gilt:ae=>ae%10===3},{text:"Beide Ziffern sind gleich, also 00, 11, 22, 33, 44 oder 55.",gilt:ae=>ae%11===0},{text:"Die letzte Ziffer ist eine 8.",gilt:ae=>ae%10===8},{text:"Beide Ziffern ergeben zusammen 7, zum Beispiel 25.",gilt:ae=>Math.floor(ae/10)+ae%10===7},{text:"Die letzte Ziffer ist eine 0.",gilt:ae=>ae%10===0},{text:"Beide Ziffern ergeben zusammen 10, zum Beispiel 46.",gilt:ae=>Math.floor(ae/10)+ae%10===10},{text:"Die letzte Ziffer ist eine 5.",gilt:ae=>ae%10===5},{text:"Die letzte Ziffer ist um genau eins gr\xF6\xDFer als die erste, zum Beispiel 34.",gilt:ae=>ae%10===Math.floor(ae/10)+1}],Q=["BLOSS NICHT","NA GUT","SP\xC4TER","JETZT ABER","WER, ICH?","KEKS"],ge=["rot","gelb","blau","wei\xDF"],De=(()=>{for(;;){let ae=e([1,2,3,4,5,6,7,8,1,2,3,4,5,6,7,8,1,2,3,4,5,6,7,8],t),V=Q.map((ee,P)=>ae.slice(P*4,P*4+4));if(V.every(ee=>new Set(ee).size===4))return V}})(),Oe={aufschriften:Q,farben:ge,tabelle:De,zeitpunkte:Fe,schild:"HUI"},W=e([[1,2,3,4,5],[5,4,3,2,1],[1,5,1,5,1],[5,1,5,1,5],[2,2,2,2,5],[4,4,4,4,1],[1,3,5,3,1],[5,3,1,3,5],[1,3,3,5,5],[5,3,3,1,1],[2,5,3,1,4],[4,1,3,5,2]],t),j=["PIUUU","WIIIH","FUMP","KRSCH","D\xD6NG","HUIII"],Ie=(()=>{for(;;){let ae=o.map(()=>e([...j,...j],t)),V=W.map((ee,P)=>ae.map(B=>B[P]));if(V.every(ee=>new Set(ee).size===3))return{melodien:W,laute:j,tabelle:V}}})(),fe={module:n,stufen:s,schilder:r,aufkleber:o,lunten:a,krakel:S,hoer:J,flug:pe,frosch:ve,knopf:Oe,heuler:Ie},Ee=7;for(let ae of JSON.stringify(fe))Ee=Math.imul(Ee,31)+ae.charCodeAt(0)>>>0;return fe.ausgabe=Ee.toString(36).toUpperCase().slice(-4),fe.zufall=i,fe.mische=e,fe})();var Dh=(i=>{let e=(l,c,h)=>c+Math.floor(l()*(h-c+1)),t=(l,c)=>c[Math.floor(l()*c.length)];function n(l){let c="BCDFGHKLMPRSTVWXZ".split(""),h=i.krakel.vokale,u=[t(l,c),t(l,c),t(l,c),t(l,c)];return l()<.5&&(u[e(l,0,3)]=t(l,h)),{serie:`${u[0]}${u[1]}${e(l,1,9)}-${u[2]}${u[3]}${e(l,0,9)}`,batterien:e(l,1,4),schilder:Object.fromEntries(i.schilder.map(d=>[d,l()<.5])),aufkleber:t(l,i.aufkleber)}}let r={gerade:l=>Number(l.serie.slice(-1))%2===0,batterien3:l=>l.batterien>=3,OHA:l=>l.schilder.OHA},o={lunten:{neu(l,c,h){let u=i.lunten,d=h?4:e(l,5,6),f=[];for(;f.length<d;){let g={farbe:t(l,u.farben),muster:t(l,u.muster),ende:t(l,u.enden)};f.some(b=>b.farbe===g.farbe&&b.muster===g.muster&&b.ende===g.ende)||f.push(g)}return{kabel:f}},loese(l,c){let h=l.kabel.map((u,d)=>({...u,i:d}));for(let u of i.lunten.regeln){let d=!u.merkmal||r[u.merkmal](c)?u.ja:u.nein,f=h.filter(g=>!d.werte.includes(g[d.attr]));if(f.length&&(h=f),h.length===1)break}return h[h.length-1].i}},krakel:{neu(l){let c=i.krakel.zeichen,h=[];if(l()<.6){let u=e(l,0,11);h.push(...c.filter(d=>d.paar===u))}for(;h.length<4;){let u=t(l,c);h.includes(u)||h.push(u)}return{tasten:i.mische(h,l).map(u=>u.id)}},loese(l,c){let h=d=>i.krakel.zeichen.find(f=>f.id===d).wumms,u=l.tasten.slice().sort((d,f)=>h(d)-h(f));return i.krakel.vokale.some(d=>c.serie.includes(d))?u.reverse():u}},hoer:{neu(l){let c=i.hoer;return{runden:i.mische(c.woerter,l).slice(0,c.runden).map(u=>{let d=l()<.5?"an":"aus",f=c.tabelle[u][d],g=new Set([f,c.tabelle[u][d==="an"?"aus":"an"]]);for(c.zwilling[f]&&g.add(c.zwilling[f]),c.zwilling[u]&&l()<.6&&g.add(c.zwilling[u]);g.size<6;)g.add(t(l,c.woerter));return{wort:u,lampe:d,tasten:i.mische([...g],l)}})}},loese:l=>l.runden.map(c=>i.hoer.tabelle[c.wort][c.lampe])},flug:{fliege(l,c,h){let[u,d]=l;for(let f of c){let[g,b]=i.flug.schritt[i.flug.richtung[h][f]];if(u+=g,d+=b,u<0||d<0||u>5||d>5)return null}return i.flug.karte[d][u]},neu(l,c){let h=c.batterien%2?"ungerade":"gerade",u=c.batterien%2?"gerade":"ungerade";for(;;){let d=[e(l,0,5),e(l,0,5)],f=Array.from({length:5},()=>t(l,i.flug.farben)),g=this.fliege(d,f,h);if(!(!g||new Set(f).size<3||this.fliege(d,f,u)===g||i.flug.karte[d[1]][d[0]]===g))return{start:i.flug.spalten[d[0]]+(d[1]+1),folge:f,tasten:i.mische(i.flug.effekte,l)}}},loese(l,c){return this.fliege([i.flug.spalten.indexOf(l.start[0]),Number(l.start[1])-1],l.folge,c.batterien%2?"ungerade":"gerade")}},frosch:{neu:l=>({pfeil:t(l,i.frosch.kompass),wind:e(l,1,9),grad:e(l,-9,12)}),loese(l,c){let h=i.frosch,u=(f,g)=>g>=f.von&&g<=f.bis,d=l.grad<0?h.drehungFrost:h.drehungSonst;return{neigung:(l.wind+c.batterien)%10,richtung:h.kompass[(h.kompass.indexOf(l.pfeil)+d)%8],wumms:h.tabelle[h.windzeilen.findIndex(f=>u(f,l.wind))][h.tempspalten.findIndex(f=>u(f,l.grad))]}}},knopf:{neu:l=>({farbe:t(l,i.knopf.farben),text:t(l,i.knopf.aufschriften)}),loese(l,c){let h=i.knopf,u=h.tabelle[h.aufschriften.indexOf(l.text)][h.farben.indexOf(l.farbe)];return c.schilder[h.schild]&&(u=u%8+1),Array.from({length:60},(d,f)=>f).filter(h.zeitpunkte[u-1].gilt)}},heuler:{neu:l=>({melodie:t(l,i.heuler.melodien),tasten:i.mische(i.heuler.laute,l)}),loese:(l,c)=>i.heuler.tabelle[i.heuler.melodien.indexOf(l.melodie)][i.aufkleber.indexOf(c.aufkleber)]}};function a(l,c){let h=i.stufen.find(f=>f.id===c),u=n(l),d=i.mische(h.pool||i.module.map(f=>f.id),l).slice(0,h.module);return{stufe:h,M:u,module:d.map(f=>{let g=o[f].neu(l,u,c==="einstieg");return{typ:f,a:g,loesung:o[f].loese(g,u)}})}}return{merkmale:n,spiele:o,runde:a}})(Nt);var bu=0,sc=1,_u=2;var Hi=1,vu=2,Cs=3,Mi=0,zt=1,mn=2,Gi=0,Is=1,Ps=2,rc=3,ac=4,yu=5;var Vi=100,Mu=101,wu=102,Su=103,Eu=104,Tu=200,Au=201,Ru=202,Cu=203,oc=204,lc=205,Iu=206,Pu=207,Lu=208,Du=209,Nu=210,ku=211,Uu=212,zu=213,Fu=214,La=0,Da=1,Na=2,ps=3,ka=4,Ua=5,za=6,Fa=7,uo=0,Ou=1,Bu=2,Hn=0,cc=1,hc=2,uc=3,Lr=4,dc=5,fc=6,pc=7;var mc=300,si=301,wi=302,Dr=303,Nr=304,ki=1e3,Dn=1001,Oa=1002,Mt=1003,fo=1004;var gc=1005;var Zt=1006,Hu=1007;var Wi=1008;var en=1009,xc=1010,bc=1011,Ls=1012,po=1013,Tn=1014,un=1015,An=1016,mo=1017,go=1018,qi=1020,_c=35902,vc=35899,yc=1021,Mc=1022,Rn=1023,Nn=1026,Gn=1027,xo=1028,bo=1029,Si=1030,_o=1031;var vo=1033,kr=33776,Ur=33777,zr=33778,Fr=33779,yo=35840,Mo=35841,wo=35842,So=35843,Eo=36196,To=37492,Ao=37496,Ro=37488,Co=37489,Or=37490,Io=37491,Po=37808,Lo=37809,Do=37810,No=37811,ko=37812,Uo=37813,zo=37814,Fo=37815,Oo=37816,Bo=37817,Ho=37818,Go=37819,Vo=37820,Wo=37821,qo=36492,Xo=36494,$o=36495,Zo=36283,Yo=36284,Br=36285,Jo=36286;var js=2300,Ba=2301,Ia=2302,ql=2303,Xl=2400,$l=2401,Zl=2402;var Gu=3200;var Hr=0,Vu=1,Cn="",kt="srgb",er="srgb-linear",tr="linear",ht="srgb";var Pa=7680;var Wu=519,qu=512,Xu=513,$u=514,wc=515,Zu=516,Yu=517,Sc=518,Ec=519,Ju=35044;var Tc="300 es",fn=2e3,ms=2001;function If(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Pf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Pf.Float16Array=Float16Array);function Lf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ku(){let i=nr("canvas");return i.style.display="block",i}var Nh={},gs=null;function Ac(...i){let e="THREE."+i.shift();gs?gs("log",e,...i):console.log(e,...i)}function Qu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=Qu(i);let e="THREE."+i.shift();if(gs)gs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function qe(...i){i=Qu(i);let e="THREE."+i.shift();if(gs)gs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function pn(...i){let e=i.join(" ");e in Nh||(Nh[e]=!0,Ze(...i))}function ju(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ed={[La]:La,[Na]:za,[ka]:ka,[ps]:Ua,[Da]:Da,[za]:Na,[Fa]:Fa,[Ua]:ps},kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bl=Math.PI/180,Ha=180/Math.PI;function Ds(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function Df(i,e){return(i%e+e)%e}function _l(i,e,t){return(1-t)*i+t*e}function Ko(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function kf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var be=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],b=r[o+3];if(u!==b||l!==d||c!==f||h!==g){let m=l*d+c*f+h*g+u*b;m<0&&(d=-d,f=-f,g=-g,b=-b,m=-m);let x=1-a;if(m<.9995){let v=Math.acos(m),A=Math.sin(v);x=Math.sin(x*v)/A,a=Math.sin(a*v)/A,l=l*x+d*a,c=c*x+f*a,h=h*x+g*a,u=u*x+b*a}else{l=l*x+d*a,c=c*x+f*a,h=h*x+g*a,u=u*x+b*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vl.copy(this).projectOnVector(e),this.sub(vl)}reflect(e){return this.sub(vl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vl=new O,kh=new Un,Ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],b=s[0],m=s[3],x=s[6],v=s[1],A=s[4],w=s[7],R=s[2],E=s[5],p=s[8];return r[0]=o*b+a*v+l*R,r[3]=o*m+a*A+l*E,r[6]=o*x+a*w+l*p,r[1]=c*b+h*v+u*R,r[4]=c*m+h*A+u*E,r[7]=c*x+h*w+u*p,r[2]=d*b+f*v+g*R,r[5]=d*m+f*A+g*E,r[8]=d*x+f*w+g*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=u*b,e[1]=(s*c-h*n)*b,e[2]=(a*n-s*o)*b,e[3]=d*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-a*t)*b,e[6]=f*b,e[7]=(n*l-c*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return pn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yl.makeScale(e,t)),this}rotate(e){return pn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yl.makeRotation(-e)),this}translate(e,t){return pn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yl=new Ke,Uh=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zh=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uf(){let i={enabled:!0,workingColorSpace:er,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ht&&(s.r=ti(s.r),s.g=ti(s.g),s.b=ti(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cn?tr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[er]:{primaries:e,whitePoint:n,transfer:tr,toXYZ:Uh,fromXYZ:zh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:Uh,fromXYZ:zh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}var at=Uf();function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ji,Ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ji===void 0&&(ji=nr("canvas")),ji.width=e.width,ji.height=e.height;let s=ji.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ti(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ti(t[n]/255)*255):t[n]=ti(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zf=0,xs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ml(s[o].image)):r.push(Ml(s[o]))}else r=Ml(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ml(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var Ff=0,wl=new O,Yt=class i extends kn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Dn,s=Dn,r=Zt,o=Wi,a=Rn,l=en,c=i.DEFAULT_ANISOTROPY,h=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Ds(),this.name="",this.source=new xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wl).x}get height(){return this.source.getSize(wl).y}get depth(){return this.source.getSize(wl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ki:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case Oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ki:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case Oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=mc;Yt.DEFAULT_ANISOTROPY=1;var xt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=it(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],b=l[2],m=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,w=(f+1)/2,R=(x+1)/2,E=(h+d)/4,p=(u+b)/4,_=(g+m)/4;return A>w&&A>R?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=E/n,r=p/n):w>R?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=E/s,r=_/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=p/r,s=_/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-b)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Va=class extends kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Yt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new xs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Va{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ir=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wa=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ut=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,g,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,b,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,b,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=g,x[11]=b,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/es.setFromMatrixColumn(e,0).length(),r=1/es.setFromMatrixColumn(e,1).length(),o=1/es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,b=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-b*c,t[9]=-a*l,t[2]=b-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,b=c*u;t[0]=d+b*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=b+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,b=c*u;t[0]=d-b*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=b-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,b=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+b,t[1]=l*u,t[5]=b*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,b=a*c;t[0]=l*h,t[4]=b-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-b*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,b=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+b,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Of,e,Bf)}lookAt(e,t,n){let s=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),di.crossVectors(n,an),di.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),di.crossVectors(n,an)),di.normalize(),ea.crossVectors(an,di),s[0]=di.x,s[4]=ea.x,s[8]=an.x,s[1]=di.y,s[5]=ea.y,s[9]=an.y,s[2]=di.z,s[6]=ea.z,s[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],b=n[6],m=n[10],x=n[14],v=n[3],A=n[7],w=n[11],R=n[15],E=s[0],p=s[4],_=s[8],T=s[12],S=s[1],C=s[5],D=s[9],L=s[13],F=s[2],H=s[6],Z=s[10],U=s[14],J=s[3],$=s[7],re=s[11],pe=s[15];return r[0]=o*E+a*S+l*F+c*J,r[4]=o*p+a*C+l*H+c*$,r[8]=o*_+a*D+l*Z+c*re,r[12]=o*T+a*L+l*U+c*pe,r[1]=h*E+u*S+d*F+f*J,r[5]=h*p+u*C+d*H+f*$,r[9]=h*_+u*D+d*Z+f*re,r[13]=h*T+u*L+d*U+f*pe,r[2]=g*E+b*S+m*F+x*J,r[6]=g*p+b*C+m*H+x*$,r[10]=g*_+b*D+m*Z+x*re,r[14]=g*T+b*L+m*U+x*pe,r[3]=v*E+A*S+w*F+R*J,r[7]=v*p+A*C+w*H+R*$,r[11]=v*_+A*D+w*Z+R*re,r[15]=v*T+A*L+w*U+R*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],b=e[7],m=e[11],x=e[15],v=l*f-c*d,A=a*f-c*u,w=a*d-l*u,R=o*f-c*h,E=o*d-l*h,p=o*u-a*h;return t*(b*v-m*A+x*w)-n*(g*v-m*R+x*E)+s*(g*A-b*R+x*p)-r*(g*w-b*E+m*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],b=e[13],m=e[14],x=e[15],v=t*a-n*o,A=t*l-s*o,w=t*c-r*o,R=n*l-s*a,E=n*c-r*a,p=s*c-r*l,_=h*b-u*g,T=h*m-d*g,S=h*x-f*g,C=u*m-d*b,D=u*x-f*b,L=d*x-f*m,F=v*L-A*D+w*C+R*S-E*T+p*_;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/F;return e[0]=(a*L-l*D+c*C)*H,e[1]=(s*D-n*L-r*C)*H,e[2]=(b*p-m*E+x*R)*H,e[3]=(d*E-u*p-f*R)*H,e[4]=(l*S-o*L-c*T)*H,e[5]=(t*L-s*S+r*T)*H,e[6]=(m*w-g*p-x*A)*H,e[7]=(h*p-d*w+f*A)*H,e[8]=(o*D-a*S+c*_)*H,e[9]=(n*S-t*D-r*_)*H,e[10]=(g*E-b*w+x*v)*H,e[11]=(u*w-h*E-f*v)*H,e[12]=(a*T-o*C-l*_)*H,e[13]=(t*C-n*T+s*_)*H,e[14]=(b*A-g*R-m*v)*H,e[15]=(h*R-u*A+d*v)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,b=o*h,m=o*u,x=a*u,v=l*c,A=l*h,w=l*u,R=n.x,E=n.y,p=n.z;return s[0]=(1-(b+x))*R,s[1]=(f+w)*R,s[2]=(g-A)*R,s[3]=0,s[4]=(f-w)*E,s[5]=(1-(d+x))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(g+A)*p,s[9]=(m-v)*p,s[10]=(1-(d+b))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=es.set(s[0],s[1],s[2]).length(),a=es.set(s[4],s[5],s[6]).length(),l=es.set(s[8],s[9],s[10]).length();r<0&&(o=-o),_n.copy(this);let c=1/o,h=1/a,u=1/l;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,t.setFromRotationMatrix(_n),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=fn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,b;if(l)g=r/(o-r),b=o*r/(o-r);else if(a===fn)g=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===ms)g=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=fn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,b;if(l)g=1/(o-r),b=o/(o-r);else if(a===fn)g=-2/(o-r),b=-(o+r)/(o-r);else if(a===ms)g=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},es=new O,_n=new ut,Of=new O(0,0,0),Bf=new O(1,1,1),di=new O,ea=new O,an=new O,Fh=new ut,Oh=new Un,zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Oh.setFromEuler(this),this.setFromQuaternion(Oh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hf=0,Bh=new O,ts=new Un,Jn=new ut,ta=new O,Ws=new O,Gf=new O,Vf=new Un,Hh=new O(1,0,0),Gh=new O(0,1,0),Vh=new O(0,0,1),Wh={type:"added"},Wf={type:"removed"},ns={type:"childadded",child:null},Sl={type:"childremoved",child:null},El=!0,Tl=!0,At=class i extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new zn,n=new Un,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new Ke}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=El,this.matrixWorldAutoUpdate=Tl,this.matrixWorldNeedsUpdate=!1,this.layers=new bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.multiply(ts),this}rotateOnWorldAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.premultiply(ts),this}rotateX(e){return this.rotateOnAxis(Hh,e)}rotateY(e){return this.rotateOnAxis(Gh,e)}rotateZ(e){return this.rotateOnAxis(Vh,e)}translateOnAxis(e,t){return Bh.copy(e).applyQuaternion(this.quaternion),this.position.add(Bh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hh,e)}translateY(e){return this.translateOnAxis(Gh,e)}translateZ(e){return this.translateOnAxis(Vh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ta.copy(e):ta.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(Ws,ta,this.up):Jn.lookAt(ta,Ws,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(Jn),this.quaternion.premultiply(ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wh),ns.child=e,this.dispatchEvent(ns),ns.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wf),Sl.child=e,this.dispatchEvent(Sl),Sl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wh),ns.child=e,this.dispatchEvent(ns),ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,e,Gf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,Vf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),El}static set DEFAULT_MATRIX_AUTO_UPDATE(e){pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),El=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tl=e}};At.DEFAULT_UP=new O(0,1,0);var Ct=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},qf={type:"move"},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),x=this._getHandJoint(c,b);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vn={h:0,s:0,l:0},Ci={h:0,s:0,l:0};function Al(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=Df(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Al(o,r,e+1/3),this.g=Al(o,r,e),this.b=Al(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=td[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return at.workingToColorSpace(Gt.copy(this),e),Math.round(it(Gt.r*255,0,255))*65536+Math.round(it(Gt.g*255,0,255))*256+Math.round(it(Gt.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Gt.copy(this),t);let n=Gt.r,s=Gt.g,r=Gt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=kt){at.workingToColorSpace(Gt.copy(this),e);let t=Gt.r,n=Gt.g,s=Gt.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vn),this.setHSL(vn.h+e,vn.s+t,vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vn),e.getHSL(Ci),vn.s===0&&(vn.h=Ci.h),Ci.s===0&&(Ci.h=vn.h);let n=_l(vn.h,Ci.h,t),s=_l(vn.s,Ci.s,t),r=_l(vn.l,Ci.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new Je;Je.NAMES=td;var Ui=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yn=new O,Kn=new O,Rl=new O,Qn=new O,is=new O,ss=new O,qh=new O,Cl=new O,Il=new O,Pl=new O,Ll=new xt,Dl=new xt,Nl=new xt,sr=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yn.subVectors(e,t),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yn.subVectors(s,t),Kn.subVectors(n,t),Rl.subVectors(e,t);let o=yn.dot(yn),a=yn.dot(Kn),l=yn.dot(Rl),c=Kn.dot(Kn),h=Kn.dot(Rl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qn.x),l.addScaledVector(o,Qn.y),l.addScaledVector(a,Qn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ll.setScalar(0),Dl.setScalar(0),Nl.setScalar(0),Ll.fromBufferAttribute(e,t),Dl.fromBufferAttribute(e,n),Nl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ll,r.x),o.addScaledVector(Dl,r.y),o.addScaledVector(Nl,r.z),o}static isFrontFacing(e,t,n,s){return yn.subVectors(n,t),Kn.subVectors(e,t),yn.cross(Kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),yn.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;is.subVectors(s,n),ss.subVectors(r,n),Cl.subVectors(e,n);let l=is.dot(Cl),c=ss.dot(Cl);if(l<=0&&c<=0)return t.copy(n);Il.subVectors(e,s);let h=is.dot(Il),u=ss.dot(Il);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(is,o);Pl.subVectors(e,r);let f=is.dot(Pl),g=ss.dot(Pl);if(g>=0&&f<=g)return t.copy(r);let b=f*c-l*g;if(b<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ss,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return qh.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(qh,a);let x=1/(m+b+d);return o=b*x,a=d*x,t.copy(n).addScaledVector(is,o).addScaledVector(ss,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mn):Mn.fromBufferAttribute(r,o),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),na.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(e.matrixWorld),this.union(na)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(qs),ia.subVectors(this.max,qs),rs.subVectors(e.a,qs),as.subVectors(e.b,qs),os.subVectors(e.c,qs),!kl(Xf,rs,as,os,ia)))return!1;fi.subVectors(as,rs),pi.subVectors(os,as),Ii.subVectors(rs,os);let t=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Ii.z,Ii.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Ii.z,0,-Ii.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Ii.y,Ii.x,0];return kl(t,rs,as,os,ia)?(sa.crossVectors(fi,pi),t=[sa.x,sa.y,sa.z],kl(t,rs,as,os,ia)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},jn=[new O,new O,new O,new O,new O,new O,new O,new O],Mn=new O,na=new Fn,rs=new O,as=new O,os=new O,fi=new O,pi=new O,Ii=new O,qs=new O,ia=new O,sa=new O,Pi=new O,Xf=[1,0,0,0,1,0,0,0,1];function kl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Pi.fromArray(i,r);let a=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),l=e.dot(Pi),c=t.dot(Pi),h=n.dot(Pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Tt=new O,ra=new be,$f=0,Qt=class extends kn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$f++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ju,this.updateRanges=[],this.gpuType=un,this.version=0,this._normalizationScale=e!==void 0?Rc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix3(e),this.setXY(t,ra.x,ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kf(e,this.array)}};var rr=class extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ar=class extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Zf=new Fn,Xs=new O,Ul=new O,ni=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Zf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xs.subVectors(e,this.center);let t=Xs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Xs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ul.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xs.copy(e.center).add(Ul)),this.expandByPoint(Xs.copy(e.center).sub(Ul))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yf=0,dn=new ut,zl=new At,ls=new O,on=new Fn,$s=new Fn,Pn=new O,aa=new O,oa=new O,Wt=class i extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(If(e)?ar:rr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return zl.lookAt(e),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(aa.addVectors(this.boundingBox.min,on.min),oa.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(aa),this.boundingBox.expandByPoint(oa)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];$s.setFromBufferAttribute(a),this.morphTargetsRelative?(aa.addVectors(on.min,$s.min),oa.addVectors(on.max,$s.max),on.expandByPoint(aa),on.expandByPoint(oa)):(on.expandByPoint($s.min),on.expandByPoint($s.max))}on.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Pn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Pn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Pn.fromBufferAttribute(a,c),l&&(ls.fromBufferAttribute(e,c),Pn.add(ls)),s=Math.max(s,n.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new O,l[T]=new O;let h=new O,u=new O,d=new O,f=new be,g=new be,b=new be,m=new O,x=new O;function v(T,S,C){c[T]=c[S]=c[C]=1,h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,C),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,S),b.fromBufferAttribute(r,C),u.sub(h),d.sub(h),g.sub(f),b.sub(f);let D=1/(g.x*b.y-b.x*g.y);isFinite(D)&&(m.copy(u).multiplyScalar(b.y).addScaledVector(d,-g.y).multiplyScalar(D),x.copy(d).multiplyScalar(g.x).addScaledVector(u,-b.x).multiplyScalar(D),a[T].add(m),a[S].add(m),a[C].add(m),l[T].add(x),l[S].add(x),l[C].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let T=0,S=A.length;T<S;++T){let C=A[T],D=C.start,L=C.count;for(let F=D,H=Math.min(e.count,D+L);F<H;F+=3)v(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let w=new O,R=new O,E=new O,p=new O;function _(T){E.fromBufferAttribute(s,T),p.copy(E);let S=a[T];w.copy(S),w.sub(E.multiplyScalar(E.dot(S))).normalize(),w.lengthSq()===0&&(Math.abs(p.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(p,w).normalize()),R.crossVectors(p,S);let D=R.dot(l[T])<0?-1:1;o.setXYZW(T,w.x,w.y,w.z,D)}for(let T=0,S=n.count;T<S;++T)c[T]&&_(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pn.fromBufferAttribute(e,t),Pn.normalize(),e.setXYZ(t,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let b=0,m=l.length;b<m;b++){a.isInterleavedBufferAttribute?f=l[b]*a.data.stride+a.offset:f=l[b]*h;for(let x=0;x<h;x++)d[g++]=c[f++]}return new Qt(d,h,u)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Fl=new O,Jf=new O,Kf=new Ke,wn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Fl.subVectors(n,t).cross(Jf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Fl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Kf.getNormalMatrix(e),s=this.coplanarPoint(Fl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Qf=0,On=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=Is,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oc,this.blendDst=lc,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pa,this.stencilZFail=Pa,this.stencilZPass=Pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new wn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ei=new O,Ol=new O,la=new O,ca=new O,vs=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ol.copy(e).add(t).multiplyScalar(.5),la.copy(t).sub(e).normalize(),ca.copy(this.origin).sub(Ol);let r=e.distanceTo(t)*.5,o=-this.direction.dot(la),a=ca.dot(this.direction),l=-ca.dot(la),c=ca.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let b=1/h;u*=b,d*=b,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ol).addScaledVector(la,d),f}intersectSphere(e,t){if(e.radius<0)return null;ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),s=ei.dot(ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,g=t.x-o.x,b=t.y-o.y,m=t.z-o.z,x=n.x-o.x,v=n.y-o.y,A=n.z-o.z,w=Math.abs(l),R=Math.abs(c),E=Math.abs(h),p,_,T,S,C,D,L,F,H,Z,U,J;if(w>=R&&w>=E?(T=l,D=u,H=g,J=x,l>=0?(p=c,_=h,S=d,C=f,L=b,F=m,Z=v,U=A):(p=h,_=c,S=f,C=d,L=m,F=b,Z=A,U=v)):R>=E?(T=c,D=d,H=b,J=v,c>=0?(p=h,_=l,S=f,C=u,L=m,F=g,Z=A,U=x):(p=l,_=h,S=u,C=f,L=g,F=m,Z=x,U=A)):(T=h,D=f,H=m,J=A,h>=0?(p=l,_=c,S=u,C=d,L=g,F=b,Z=x,U=v):(p=c,_=l,S=d,C=u,L=b,F=g,Z=v,U=x)),T===0)return null;let $=p/T,re=_/T,pe=1/T,ve=S-$*D,Fe=C-re*D,Q=L-$*H,ge=F-re*H,De=Z-$*J,Oe=U-re*J,W=De*ge-Oe*Q,j=ve*Oe-Fe*De,Ie=Q*Fe-ge*ve;if(s){if(W<0||j<0||Ie<0)return null}else if((W<0||j<0||Ie<0)&&(W>0||j>0||Ie>0))return null;let fe=W+j+Ie;if(fe===0)return null;let Ee=pe*(W*D+j*H+Ie*J);return(fe>0?Ee<0:Ee>0)?null:this.at(Ee/fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sn=class extends On{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xh=new ut,Li=new vs,ha=new ni,$h=new O,ua=new O,da=new O,fa=new O,Zh=new O,Yh=new O,Jh=new O,pa=new be,ma=new be,ga=new be,Bl=new xt,xa=new xt,Kh=new O,ba=new O,St=class extends At{constructor(e=new Wt,t=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){xa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Bl.fromBufferAttribute(o[c],t),a?xa.addScaledVector(Bl,u):xa.addScaledVector(Bl.sub(n),u))}n.add(xa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(r),Li.copy(e.ray).recast(e.near),!(ha.containsPoint(Li.origin)===!1&&(Li.intersectSphere(ha,$h)===null||Li.origin.distanceToSquared($h)>(e.far-e.near)**2))&&(Xh.copy(r).invert(),Li.copy(e.ray).applyMatrix4(Xh),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Li)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,b=d.length;g<b;g++){let m=d[g],x=o[m.materialIndex],v=Math.max(m.start,f.start),A=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let w=v,R=A;w<R;w+=3){let E=a.getX(w),p=a.getX(w+1),_=a.getX(w+2);s=_a(this,x,e,n,c,h,u,E,p,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),b=Math.min(a.count,f.start+f.count);for(let m=g,x=b;m<x;m+=3){let v=a.getX(m),A=a.getX(m+1),w=a.getX(m+2);s=_a(this,o,e,n,c,h,u,v,A,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,b=d.length;g<b;g++){let m=d[g],x=o[m.materialIndex],v=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let w=v,R=A;w<R;w+=3){let E=w,p=w+1,_=w+2;s=_a(this,x,e,n,c,h,u,E,p,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let m=g,x=b;m<x;m+=3){let v=m,A=m+1,w=m+2;s=_a(this,o,e,n,c,h,u,v,A,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function jf(i,e,t,n,s,r,o,a){let l;if(e.side===zt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Mi,a),l===null)return null;ba.copy(a),ba.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ba);return c<t.near||c>t.far?null:{distance:c,point:ba.clone(),object:i}}function _a(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ua),i.getVertexAttribute("position",l,da),i.getVertexAttribute("position",c,fa);let h=jf(i,e,t,n,ua,da,fa,Kh);if(h){let u=new O;sr.getBarycoord(Kh,ua,da,fa,u),s&&(i.getVertexAttribute("uv",a,pa),i.getVertexAttribute("uv",l,ma),i.getVertexAttribute("uv",c,ga),h.uv=new be().addScaledVector(pa,u.x).addScaledVector(ma,u.y).addScaledVector(ga,u.z)),r&&(i.getVertexAttribute("uv1",a,pa),i.getVertexAttribute("uv1",l,ma),i.getVertexAttribute("uv1",c,ga),h.uv1=new be().addScaledVector(pa,u.x).addScaledVector(ma,u.y).addScaledVector(ga,u.z)),o&&(i.getVertexAttribute("normal",a,Zh),i.getVertexAttribute("normal",l,Yh),i.getVertexAttribute("normal",c,Jh),h.normal=new O().addScaledVector(Zh,u.x).addScaledVector(Yh,u.y).addScaledVector(Jh,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new O,materialIndex:0};sr.getNormal(ua,da,fa,d.normal),h.face=d,h.barycoord=u}return h}var or=class extends Yt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Mt,h=Mt,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lr=class extends Qt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cs=new ut,Qh=new ut,va=[],jh=new Fn,ep=new ut,Zs=new St,Ys=new ni,gi=class extends St{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ep)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),jh.copy(e.boundingBox).applyMatrix4(cs),this.boundingBox.union(jh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),Ys.copy(e.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(Ys)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Zs.geometry=this.geometry,Zs.material=this.material,Zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),e.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cs),Qh.multiplyMatrices(n,cs),Zs.matrixWorld=Qh,Zs.raycast(e,va);for(let o=0,a=va.length;o<a;o++){let l=va[o];l.instanceId=r,l.object=this,t.push(l)}va.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new or(new Float32Array(s*this.count),s,this.count,xo,un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Di=new ni,tp=new be(.5,.5),ya=new O,xi=class{constructor(e=new wn,t=new wn,n=new wn,s=new wn,r=new wn,o=new wn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],b=r[9],m=r[10],x=r[11],v=r[12],A=r[13],w=r[14],R=r[15];if(s[0].setComponents(c-o,f-h,x-g,R-v).normalize(),s[1].setComponents(c+o,f+h,x+g,R+v).normalize(),s[2].setComponents(c+a,f+u,x+b,R+A).normalize(),s[3].setComponents(c-a,f-u,x-b,R-A).normalize(),n)s[4].setComponents(l,d,m,w).normalize(),s[5].setComponents(c-l,f-d,x-m,R-w).normalize();else if(s[4].setComponents(c-l,f-d,x-m,R-w).normalize(),t===fn)s[5].setComponents(c+l,f+d,x+m,R+w).normalize();else if(t===ms)s[5].setComponents(l,d,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){Di.center.set(0,0,0);let t=tp.distanceTo(e.center);return Di.radius=.7071067811865476+t,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ya.x=s.normal.x>0?e.max.x:e.min.x,ya.y=s.normal.y>0?e.max.y:e.min.y,ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},eu=new ut,qa=class i{constructor(){this.coordinateSystem=fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];eu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new xi),n[s].setFromProjectionMatrix(eu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new xi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ys=class extends On{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tu=new ut,Yl=new vs,Ma=new ni,wa=new O,cr=class extends At{constructor(e=new Wt,t=new ys){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(s),Ma.radius+=r,e.ray.intersectsSphere(Ma)===!1)return;tu.copy(s).invert(),Yl.copy(e.ray).applyMatrix4(tu);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,b=f;g<b;g++){let m=c.getX(g);wa.fromBufferAttribute(u,m),nu(wa,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,b=f;g<b;g++)wa.fromBufferAttribute(u,g),nu(wa,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nu(i,e,t,n,s,r,o){let a=Yl.distanceSqToPoint(i);if(a<t){let l=new O;Yl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var hr=class extends Yt{constructor(e=[],t=si,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zi=class extends Yt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ii=class extends Yt{constructor(e,t,n=Tn,s,r,o,a=Mt,l=Mt,c,h=Nn,u=1){if(h!==Nn&&h!==Gn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ur=class extends ii{constructor(e,t=Tn,n=si,s,r,o=Mt,a=Mt,l,c=Nn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},dr=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},jt=class i extends Wt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2));function g(b,m,x,v,A,w,R,E,p,_,T){let S=w/p,C=R/_,D=w/2,L=R/2,F=E/2,H=p+1,Z=_+1,U=0,J=0,$=new O;for(let re=0;re<Z;re++){let pe=re*C-L;for(let ve=0;ve<H;ve++){let Fe=ve*S-D;$[b]=Fe*v,$[m]=pe*A,$[x]=F,c.push($.x,$.y,$.z),$[b]=0,$[m]=0,$[x]=E>0?1:-1,h.push($.x,$.y,$.z),u.push(ve/p),u.push(1-re/_),U+=1}}for(let re=0;re<_;re++)for(let pe=0;pe<p;pe++){let ve=d+pe+H*re,Fe=d+pe+H*(re+1),Q=d+(pe+1)+H*(re+1),ge=d+(pe+1)+H*re;l.push(ve,Fe,ge),l.push(Fe,Q,ge),J+=6}a.addGroup(f,J,T),f+=J,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ut=class i extends Wt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,b=[],m=n/2,x=0;v(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(f,2));function v(){let w=new O,R=new O,E=0,p=(t-e)/n;for(let _=0;_<=r;_++){let T=[],S=_/r,C=S*(t-e)+e;for(let D=0;D<=s;D++){let L=D/s,F=L*l+a,H=Math.sin(F),Z=Math.cos(F);R.x=C*H,R.y=-S*n+m,R.z=C*Z,u.push(R.x,R.y,R.z),w.set(H,p,Z).normalize(),d.push(w.x,w.y,w.z),f.push(L,1-S),T.push(g++)}b.push(T)}for(let _=0;_<s;_++)for(let T=0;T<r;T++){let S=b[T][_],C=b[T+1][_],D=b[T+1][_+1],L=b[T][_+1];(e>0||T!==0)&&(h.push(S,C,L),E+=3),(t>0||T!==r-1)&&(h.push(C,D,L),E+=3)}c.addGroup(x,E,0),x+=E}function A(w){let R=g,E=new be,p=new O,_=0,T=w===!0?e:t,S=w===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;let C=g;for(let D=0;D<=s;D++){let F=D/s*l+a,H=Math.cos(F),Z=Math.sin(F);p.x=T*Z,p.y=m*S,p.z=T*H,u.push(p.x,p.y,p.z),d.push(0,S,0),E.x=H*.5+.5,E.y=Z*.5*S+.5,f.push(E.x,E.y),g++}for(let D=0;D<s;D++){let L=R+D,F=C+D;w===!0?h.push(F,F+1,L):h.push(F+1,F,L),_+=3}c.addGroup(x,_,w===!0?1:2),x+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fr=class i extends Ut{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new be:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],o=[],a=new O,l=new ut;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(it(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(it(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ms=class extends cn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xa=class extends Ms{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Cc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var iu=new O,su=new O,Hl=new Cc,Gl=new Cc,Vl=new Cc,bi=class extends cn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(su.subVectors(s[0],s[1]).add(s[0]),c=su);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(iu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=iu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),Hl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,b,m),Gl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,b,m),Vl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,b,m)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Gl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Vl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Hl.calc(l),Gl.calc(l),Vl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ru(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function np(i,e){let t=1-i;return t*t*e}function ip(i,e){return 2*(1-i)*i*e}function sp(i,e){return i*i*e}function Ks(i,e,t,n){return np(i,e)+ip(i,t)+sp(i,n)}function rp(i,e){let t=1-i;return t*t*t*e}function ap(i,e){let t=1-i;return 3*t*t*i*e}function op(i,e){return 3*(1-i)*i*i*e}function lp(i,e){return i*i*i*e}function Qs(i,e,t,n,s){return rp(i,e)+ap(i,t)+op(i,n)+lp(i,s)}var pr=class extends cn{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qs(e,s.x,r.x,o.x,a.x),Qs(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$a=class extends cn{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qs(e,s.x,r.x,o.x,a.x),Qs(e,s.y,r.y,o.y,a.y),Qs(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mr=class extends cn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends cn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gr=class extends cn{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ks(e,s.x,r.x,o.x),Ks(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xr=class extends cn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ks(e,s.x,r.x,o.x),Ks(e,s.y,r.y,o.y),Ks(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},br=class extends cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(ru(a,l.x,c.x,h.x,u.x),ru(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},Ya=Object.freeze({__proto__:null,ArcCurve:Xa,CatmullRomCurve3:bi,CubicBezierCurve:pr,CubicBezierCurve3:$a,EllipseCurve:Ms,LineCurve:mr,LineCurve3:Za,QuadraticBezierCurve:gr,QuadraticBezierCurve3:xr,SplineCurve:br}),Ja=class extends cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ya[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ya[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fi=class extends Ja{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new mr(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new gr(this.currentPoint.clone(),new be(e,t),new be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new pr(this.currentPoint.clone(),new be(e,t),new be(n,s),new be(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new br(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Ms(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ws=class extends Fi{constructor(e){super(e),this.uuid=Ds(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Fi().fromJSON(s))}return this}};function cp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=nd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=pp(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return _r(r,o,t,a,l,c,0),o}function nd(i,e,t,n,s){let r;if(s===Ep(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=au(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=au(o/n|0,i[o],i[o+1],r);return r&&Ss(r,r.next)&&(yr(r),r=r.next),r}function Oi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ss(t,t.next)||yt(t.prev,t,t.next)===0)){if(yr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function _r(i,e,t,n,s,r,o){if(!i)return;!o&&r&&_p(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?up(i,n,s,r):hp(i)){e.push(l.i,i.i,c.i),yr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=dp(Oi(i),e),_r(i,e,t,n,s,r,2)):o===2&&fp(i,e,t,n,s,r):_r(Oi(i),e,t,n,s,r,1);break}}}function hp(i){let e=i.prev,t=i,n=i.next;if(yt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Js(s,a,r,l,o,c,g.x,g.y)&&yt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function up(i,e,t,n){let s=i.prev,r=i,o=i.next;if(yt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),b=Math.max(a,l,c),m=Math.max(h,u,d),x=Jl(f,g,e,t,n),v=Jl(b,m,e,t,n),A=i.prevZ,w=i.nextZ;for(;A&&A.z>=x&&w&&w.z<=v;){if(A.x>=f&&A.x<=b&&A.y>=g&&A.y<=m&&A!==s&&A!==o&&Js(a,h,l,u,c,d,A.x,A.y)&&yt(A.prev,A,A.next)>=0||(A=A.prevZ,w.x>=f&&w.x<=b&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&Js(a,h,l,u,c,d,w.x,w.y)&&yt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;A&&A.z>=x;){if(A.x>=f&&A.x<=b&&A.y>=g&&A.y<=m&&A!==s&&A!==o&&Js(a,h,l,u,c,d,A.x,A.y)&&yt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;w&&w.z<=v;){if(w.x>=f&&w.x<=b&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&Js(a,h,l,u,c,d,w.x,w.y)&&yt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function dp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ss(n,s)&&sd(n,t,t.next,s)&&vr(n,s)&&vr(s,n)&&(e.push(n.i,t.i,s.i),yr(t),yr(t.next),t=i=s),t=t.next}while(t!==i);return Oi(t)}function fp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Mp(o,a)){let l=rd(o,a);o=Oi(o,o.next),l=Oi(l,l.next),_r(o,e,t,n,s,r,0),_r(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function pp(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=nd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(yp(c))}s.sort(mp);for(let r=0;r<s.length;r++)t=gp(s[r],t);return t}function mp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function gp(i,e){let t=xp(i,e);if(!t)return e;let n=rd(t,i);return Oi(n,n.next),Oi(t,t.next)}function xp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Ss(i,t))return t;do{if(Ss(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&id(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);vr(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&bp(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function bp(i,e){return yt(i.prev,i,e.prev)<0&&yt(e.next,i,i.next)<0}function _p(i,e,t,n){let s=i;do s.z===0&&(s.z=Jl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vp(s)}function vp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Jl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function yp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function id(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Js(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&id(i,e,t,n,s,r,o,a)}function Mp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!wp(i,e)&&(vr(i,e)&&vr(e,i)&&Sp(i,e)&&(yt(i.prev,i,e.prev)||yt(i,e.prev,e))||Ss(i,e)&&yt(i.prev,i,i.next)>0&&yt(e.prev,e,e.next)>0)}function yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ss(i,e){return i.x===e.x&&i.y===e.y}function sd(i,e,t,n){let s=Ea(yt(i,e,t)),r=Ea(yt(i,e,n)),o=Ea(yt(t,n,i)),a=Ea(yt(t,n,e));return!!(s!==r&&o!==a||s===0&&Sa(i,t,e)||r===0&&Sa(i,n,e)||o===0&&Sa(t,i,n)||a===0&&Sa(t,e,n))}function Sa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ea(i){return i>0?1:i<0?-1:0}function wp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&sd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function vr(i,e){return yt(i.prev,i,i.next)<0?yt(i,e,i.next)>=0&&yt(i,i.prev,e)>=0:yt(i,e,i.prev)<0||yt(i,i.next,e)<0}function Sp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function rd(i,e){let t=Kl(i.i,i.x,i.y),n=Kl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function au(i,e,t,n){let s=Kl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function yr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ep(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ql=class{static triangulate(e,t,n=2){return cp(e,t,n)}},Ni=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ou(e),lu(n,e);let o=e.length;t.forEach(ou);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,lu(n,t[l]);let a=Ql.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ou(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function lu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Mr=class i extends Wt{constructor(e=new ws([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Tp,A,w=!1,R,E,p,_;if(x){A=x.getSpacedPoints(h),w=!0,d=!1;let V=x.isCatmullRomCurve3?x.closed:!1;R=x.computeFrenetFrames(h,V),E=new O,p=new O,_=new O}d||(m=0,f=0,g=0,b=0);let T=a.extractPoints(c),S=T.shape,C=T.holes;!Ni.isClockWise(S)&&(S=S.reverse());for(let V=0,ee=C.length;V<ee;V++){let P=C[V];Ni.isClockWise(P)&&(C[V]=P.reverse())}function L(V){let P=10000000000000001e-36,B=V[0];for(let G=1;G<=V.length;G++){let ie=G%V.length,ue=V[ie],Ne=ue.x-B.x,xe=ue.y-B.y,Ae=Ne*Ne+xe*xe,k=Math.max(Math.abs(ue.x),Math.abs(ue.y),Math.abs(B.x),Math.abs(B.y)),dt=P*k*k;if(Ae<=dt){V.splice(ie,1),G--;continue}B=ue}}L(S),C.forEach(L);let F=C.length,H=S;for(let V=0;V<F;V++){let ee=C[V];S=S.concat(ee)}function Z(V,ee,P){return ee||qe("ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(ee,P)}let U=S.length;function J(V,ee,P){let B,G,ie,ue=V.x-ee.x,Ne=V.y-ee.y,xe=P.x-V.x,Ae=P.y-V.y,k=ue*ue+Ne*Ne,dt=ue*Ae-Ne*xe;if(Math.abs(dt)>Number.EPSILON){let He=Math.sqrt(k),Qe=Math.sqrt(xe*xe+Ae*Ae),de=ee.x-Ne/He,pt=ee.y+ue/He,We=P.x-Ae/Qe,Xe=P.y+xe/Qe,I=((We-de)*Ae-(Xe-pt)*xe)/(ue*Ae-Ne*xe);B=de+ue*I-V.x,G=pt+Ne*I-V.y;let y=B*B+G*G;if(y<=2)return new be(B,G);ie=Math.sqrt(y/2)}else{let He=!1;ue>Number.EPSILON?xe>Number.EPSILON&&(He=!0):ue<-Number.EPSILON?xe<-Number.EPSILON&&(He=!0):Math.sign(Ne)===Math.sign(Ae)&&(He=!0),He?(B=-Ne,G=ue,ie=Math.sqrt(k)):(B=ue,G=Ne,ie=Math.sqrt(k/2))}return new be(B/ie,G/ie)}let $=[];for(let V=0,ee=H.length,P=ee-1,B=V+1;V<ee;V++,P++,B++)P===ee&&(P=0),B===ee&&(B=0),$[V]=J(H[V],H[P],H[B]);let re=[],pe,ve=$.concat();for(let V=0,ee=F;V<ee;V++){let P=C[V];pe=[];for(let B=0,G=P.length,ie=G-1,ue=B+1;B<G;B++,ie++,ue++)ie===G&&(ie=0),ue===G&&(ue=0),pe[B]=J(P[B],P[ie],P[ue]);re.push(pe),ve=ve.concat(pe)}let Fe;if(m===0)Fe=Ni.triangulateShape(H,C);else{let V=[],ee=[];for(let P=0;P<m;P++){let B=P/m,G=f*Math.cos(B*Math.PI/2),ie=g*Math.sin(B*Math.PI/2)+b;for(let ue=0,Ne=H.length;ue<Ne;ue++){let xe=Z(H[ue],$[ue],ie);j(xe.x,xe.y,-G),B===0&&V.push(xe)}for(let ue=0,Ne=F;ue<Ne;ue++){let xe=C[ue];pe=re[ue];let Ae=[];for(let k=0,dt=xe.length;k<dt;k++){let He=Z(xe[k],pe[k],ie);j(He.x,He.y,-G),B===0&&Ae.push(He)}B===0&&ee.push(Ae)}}Fe=Ni.triangulateShape(V,ee)}let Q=Fe.length,ge=g+b;for(let V=0;V<U;V++){let ee=d?Z(S[V],ve[V],ge):S[V];w?(p.copy(R.normals[0]).multiplyScalar(ee.x),E.copy(R.binormals[0]).multiplyScalar(ee.y),_.copy(A[0]).add(p).add(E),j(_.x,_.y,_.z)):j(ee.x,ee.y,0)}for(let V=1;V<=h;V++)for(let ee=0;ee<U;ee++){let P=d?Z(S[ee],ve[ee],ge):S[ee];w?(p.copy(R.normals[V]).multiplyScalar(P.x),E.copy(R.binormals[V]).multiplyScalar(P.y),_.copy(A[V]).add(p).add(E),j(_.x,_.y,_.z)):j(P.x,P.y,u/h*V)}for(let V=m-1;V>=0;V--){let ee=V/m,P=f*Math.cos(ee*Math.PI/2),B=g*Math.sin(ee*Math.PI/2)+b;for(let G=0,ie=H.length;G<ie;G++){let ue=Z(H[G],$[G],B);j(ue.x,ue.y,u+P)}for(let G=0,ie=C.length;G<ie;G++){let ue=C[G];pe=re[G];for(let Ne=0,xe=ue.length;Ne<xe;Ne++){let Ae=Z(ue[Ne],pe[Ne],B);w?j(Ae.x,Ae.y+A[h-1].y,A[h-1].x+P):j(Ae.x,Ae.y,u+P)}}}De(),Oe();function De(){let V=s.length/3;if(d){let ee=0,P=U*ee;for(let B=0;B<Q;B++){let G=Fe[B];Ie(G[2]+P,G[1]+P,G[0]+P)}ee=h+m*2,P=U*ee;for(let B=0;B<Q;B++){let G=Fe[B];Ie(G[0]+P,G[1]+P,G[2]+P)}}else{for(let ee=0;ee<Q;ee++){let P=Fe[ee];Ie(P[2],P[1],P[0])}for(let ee=0;ee<Q;ee++){let P=Fe[ee];Ie(P[0]+U*h,P[1]+U*h,P[2]+U*h)}}n.addGroup(V,s.length/3-V,0)}function Oe(){let V=s.length/3,ee=0;W(H,ee),ee+=H.length;for(let P=0,B=C.length;P<B;P++){let G=C[P];W(G,ee),ee+=G.length}n.addGroup(V,s.length/3-V,1)}function W(V,ee){let P=V.length;for(;--P>=0;){let B=P,G=P-1;G<0&&(G=V.length-1);for(let ie=0,ue=h+m*2;ie<ue;ie++){let Ne=U*ie,xe=U*(ie+1),Ae=ee+B+Ne,k=ee+G+Ne,dt=ee+G+xe,He=ee+B+xe;fe(Ae,k,dt,He)}}}function j(V,ee,P){l.push(V),l.push(ee),l.push(P)}function Ie(V,ee,P){Ee(V),Ee(ee),Ee(P);let B=s.length/3,G=v.generateTopUV(n,s,B-3,B-2,B-1);ae(G[0]),ae(G[1]),ae(G[2])}function fe(V,ee,P,B){Ee(V),Ee(ee),Ee(B),Ee(ee),Ee(P),Ee(B);let G=s.length/3,ie=v.generateSideWallUV(n,s,G-6,G-3,G-2,G-1);ae(ie[0]),ae(ie[1]),ae(ie[3]),ae(ie[1]),ae(ie[2]),ae(ie[3])}function Ee(V){s.push(l[V*3+0]),s.push(l[V*3+1]),s.push(l[V*3+2])}function ae(V){r.push(V.x),r.push(V.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ap(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ya[s.type]().fromJSON(s)),new i(n,e.options)}},Tp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new be(r,o),new be(a,l),new be(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],b=e[r*3],m=e[r*3+1],x=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new be(o,1-l),new be(c,1-u),new be(d,1-g),new be(b,1-x)]:[new be(a,1-l),new be(h,1-u),new be(f,1-g),new be(m,1-x)]}};function Ap(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Jt=class i extends Wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],b=[],m=[];for(let x=0;x<h;x++){let v=x*d-o;for(let A=0;A<c;A++){let w=A*u-r;g.push(w,-v,0),b.push(0,0,1),m.push(A/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<a;v++){let A=v+c*x,w=v+c*(x+1),R=v+1+c*(x+1),E=v+1+c*x;f.push(A,w,E),f.push(w,R,E)}this.setIndex(f),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(b,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Es=class i extends Wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,d=new O,f=[],g=[],b=[],m=[];for(let x=0;x<=n;x++){let v=[],A=x/n,w=o+A*a,R=e*Math.cos(w),E=Math.sqrt(e*e-R*R),p=0;x===0&&o===0?p=.5/t:x===n&&l===Math.PI&&(p=-.5/t);for(let _=0;_<=t;_++){let T=_/t,S=s+T*r;u.x=-E*Math.cos(S),u.y=R,u.z=E*Math.sin(S),g.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),m.push(T+p,1-A),v.push(c++)}h.push(v)}for(let x=0;x<n;x++)for(let v=0;v<t;v++){let A=h[x][v+1],w=h[x][v],R=h[x+1][v],E=h[x+1][v+1];(x!==0||o>0)&&f.push(A,w,E),(x!==n-1||l<Math.PI)&&f.push(w,R,E)}this.setIndex(f),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(b,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ts=class i extends Wt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new O,f=new O,g=new O;for(let b=0;b<=n;b++){let m=o+b/n*a;for(let x=0;x<=s;x++){let v=x/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(x/s),u.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=s;m++){let x=(s+1)*b+m-1,v=(s+1)*(b-1)+m-1,A=(s+1)*(b-1)+m,w=(s+1)*b+m;l.push(x,v,w),l.push(v,A,w)}this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Bi=class i extends Wt{constructor(e=new xr(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new be,h=new O,u=[],d=[],f=[],g=[];b(),this.setIndex(g),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(f,2));function b(){for(let A=0;A<t;A++)m(A);m(r===!1?t:0),v(),x()}function m(A){h=e.getPointAt(A/t,h);let w=o.normals[A],R=o.binormals[A];for(let E=0;E<=s;E++){let p=E/s*Math.PI*2,_=Math.sin(p),T=-Math.cos(p);l.x=T*w.x+_*R.x,l.y=T*w.y+_*R.y,l.z=T*w.z+_*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function x(){for(let A=1;A<=t;A++)for(let w=1;w<=s;w++){let R=(s+1)*(A-1)+(w-1),E=(s+1)*A+(w-1),p=(s+1)*A+w,_=(s+1)*(A-1)+w;g.push(R,E,_),g.push(E,p,_)}}function v(){for(let A=0;A<=t;A++)for(let w=0;w<=s;w++)c.x=A/t,c.y=w/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ya[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Xi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(cu(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(cu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function qt(i){let e={};for(let t=0;t<i.length;t++){let n=Xi(i[t]);for(let s in n)e[s]=n[s]}return e}function cu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Rp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ic(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var ad={clone:Xi,merge:qt},Cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends On{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cp,this.fragmentShader=Ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xi(e.uniforms),this.uniformsGroups=Rp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Je().setHex(s.value);break;case"v2":this.uniforms[n].value=new be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ka=class extends Bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},bt=class extends On{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hr,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wr=class extends bt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return pn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){pn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Sr=class extends On{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hr,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=uo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qa=class extends On{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ja=class extends On{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ta(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var _i=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},eo=class extends _i{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xl,endingEnd:Xl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $l:r=e,a=2*t-n;break;case Zl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $l:o=e,l=2*n-t;break;case Zl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),b=g*g,m=b*g,x=-d*m+2*d*b-d*g,v=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*g+1,A=(-1-f)*m+(1.5+f)*b+.5*g,w=f*m-f*b;for(let R=0;R!==a;++R)r[R]=x*o[h+R]+v*o[c+R]+A*o[l+R]+w*o[u+R];return r}},to=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},no=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},io=class extends _i{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),b=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*b+o[l+m]*g;return r}let d=a*2,f=e-1;for(let g=0;g!==a;++g){let b=o[c+g],m=o[l+g],x=f*d+g*2,v=u[x],A=u[x+1],w=e*d+g*2,R=h[w],E=h[w+1],p=Lp(n,t,v,R,s);r[g]=od(p,b,A,E,m)}return r}};function od(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Pp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Lp(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=od(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Pp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var hn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hs(t,this.TimeBufferType),this.values=hs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hs(e.times,Array),values:hs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ta(e.settings)&&(n.settings={inTangents:hs(e.settings.inTangents,Array),outTangents:hs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new no(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new to(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new io(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case js:t=this.InterpolantFactoryMethodDiscrete;break;case Ba:t=this.InterpolantFactoryMethodLinear;break;case Ia:t=this.InterpolantFactoryMethodSmooth;break;case ql:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return Ia;case this.InterpolantFactoryMethodBezier:return ql}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ta(this.settings)&&(hu(this.settings.inTangents,e),hu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ta(this.settings)&&(uu(this.settings.inTangents,e),uu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){qe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Lf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ia,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let b=t[u+g];if(b!==t[d+g]||b!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function hu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function uu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=Ba;var vi=class extends hn{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=js;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}};so.prototype.ValueTypeName="color";var ro=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}};ro.prototype.ValueTypeName="number";var ao=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Un.slerpFlat(r,0,o,c-a,o,c,l);return r}},Er=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ao(this.times,this.values,this.getValueSize(),e)}};Er.prototype.ValueTypeName="quaternion";Er.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends hn{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=js;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}};oo.prototype.ValueTypeName="vector";var lo=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ld=new lo,co=class{constructor(e){this.manager=e!==void 0?e:ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};co.DEFAULT_MATERIAL_NAME="__DEFAULT";var As=class extends At{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Tr=class extends As{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Wl=new ut,du=new O,fu=new O,Ar=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xi,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;du.setFromMatrixPosition(e.matrixWorld),t.position.copy(du),fu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Wl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Wl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ms||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Wl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Aa=new O,Ra=new Un,Ln=new O,Rr=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Aa,Ra,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ra,Ln.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Aa,Ra,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ra,Ln.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},mi=new O,pu=new be,mu=new be,Vt=class extends Rr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ha*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ha*2*Math.atan(Math.tan(bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,t){return this.getViewBounds(e,pu,mu),t.subVectors(mu,pu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var jl=class extends Ar{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0}},En=class extends As{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Cr=class extends Rr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ec=class extends Ar{constructor(){super(new Cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ir=class extends As{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new ec}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var us=-90,ds=1,Rs=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(us,ds,e,t);s.layers=this.layers,this.add(s);let r=new Vt(us,ds,e,t);r.layers=this.layers,this.add(r);let o=new Vt(us,ds,e,t);o.layers=this.layers,this.add(o);let a=new Vt(us,ds,e,t);a.layers=this.layers,this.add(a);let l=new Vt(us,ds,e,t);l.layers=this.layers,this.add(l);let c=new Vt(us,ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ho=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Pc="\\[\\]\\.:\\/",Dp=new RegExp("["+Pc+"]","g"),Lc="[^"+Pc+"]",Np="[^"+Pc.replace("\\.","")+"]",kp=/((?:WC+[\/:])*)/.source.replace("WC",Lc),Up=/(WCOD+)?/.source.replace("WCOD",Np),zp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc),Fp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc),Op=new RegExp("^"+kp+Up+zp+Fp+"$"),Bp=["material","materials","bones","map"],Ca=["__proto__","constructor","prototype"],tc=class{constructor(e,t,n){let s=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dp,"")}static parseTrackName(e){let t=Op.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ca.includes(n)||Ca.includes(t.objectIndex)||Ca.includes(s)||Ca.includes(r)){qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=tc;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _1=new Float32Array(1);var gu=new ut,Pr=class{constructor(e,t,n=0,s=1/0){this.ray=new vs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gu),this}intersectObject(e,t=!0,n=[]){return nc(e,this,n,t),n.sort(xu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)nc(e[s],this,n,t);return n.sort(xu),n}};function xu(i,e){return i.distance-e.distance}function nc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)nc(r[o],e,t,!0)}}var ic=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Dc(i,e,t,n){let s=Hp(n);switch(t){case yc:return i*e;case xo:return i*e/s.components*s.byteLength;case bo:return i*e/s.components*s.byteLength;case Si:return i*e*2/s.components*s.byteLength;case _o:return i*e*2/s.components*s.byteLength;case Mc:return i*e*3/s.components*s.byteLength;case Rn:return i*e*4/s.components*s.byteLength;case vo:return i*e*4/s.components*s.byteLength;case kr:case Ur:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zr:case Fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mo:case So:return Math.max(i,16)*Math.max(e,8)/4;case yo:case wo:return Math.max(i,8)*Math.max(e,8)/2;case Eo:case To:case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ao:case Or:case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ko:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case qo:case Xo:case $o:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Zo:case Yo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Br:case Jo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hp(i){switch(i){case en:case xc:return{byteLength:1,components:1};case Ls:case bc:case An:return{byteLength:2,components:1};case mo:case go:return{byteLength:2,components:4};case Tn:case po:case un:return{byteLength:4,components:1};case _c:case vc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Id(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Vp(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let b=d[f],m=d[g];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++f,d[f]=m)}d.length=f+1;for(let g=0,b=d.length;g<b;g++){let m=d[g];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qp=`#ifdef USE_ALPHAHASH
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
#endif`,Xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jp=`#ifdef USE_AOMAP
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
#endif`,Kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qp=`#ifdef USE_BATCHING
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
#endif`,jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,im=`#ifdef USE_IRIDESCENCE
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
#endif`,sm=`#ifdef USE_BUMPMAP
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
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fm=`#define PI 3.141592653589793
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
} // validated`,pm=`vec3 transformedNormal = objectNormal;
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
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_m="gl_FragColor = linearToOutputTexel( gl_FragColor );",vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ym=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Im=`#ifdef USE_GRADIENTMAP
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
}`,Pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,km=`#ifdef USE_ANISOTROPY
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
#endif`,Um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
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
#endif`,Hm=`uniform sampler2D dfgLUT;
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
}`,Gm=`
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jm=`#if defined( USE_POINTS_UV )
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
#endif`,e0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i0=`#if defined( USE_MORPHCOLORS )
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
#endif`,s0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`#ifdef USE_MORPHTARGETS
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
#endif`,a0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,d0=`#ifdef USE_NORMALMAP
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
#endif`,f0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R0=`float getShadowMask() {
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
}`,C0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,P0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L0=`#ifdef USE_SKINNING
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
#endif`,D0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z0=`#ifdef USE_TRANSMISSION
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
#endif`,F0=`#ifdef USE_TRANSMISSION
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W0=`uniform sampler2D t2D;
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`uniform float backgroundBlurriness;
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`#include <common>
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
}`,J0=`#if DEPTH_PACKING == 3200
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
}`,K0=`#define DISTANCE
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
}`,Q0=`#define DISTANCE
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`uniform float scale;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#define LAMBERT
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
}`,ag=`#define LAMBERT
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
}`,og=`#define MATCAP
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
}`,lg=`#define MATCAP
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
}`,cg=`#define NORMAL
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
}`,hg=`#define NORMAL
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
}`,ug=`#define PHONG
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
}`,dg=`#define PHONG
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
}`,fg=`#define STANDARD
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
}`,pg=`#define STANDARD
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
}`,mg=`#define TOON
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
}`,gg=`#define TOON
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
}`,xg=`uniform float size;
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
}`,bg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,vg=`uniform vec3 color;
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
}`,yg=`uniform float rotation;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Wp,alphahash_pars_fragment:qp,alphamap_fragment:Xp,alphamap_pars_fragment:$p,alphatest_fragment:Zp,alphatest_pars_fragment:Yp,aomap_fragment:Jp,aomap_pars_fragment:Kp,batching_pars_vertex:Qp,batching_vertex:jp,begin_vertex:em,beginnormal_vertex:tm,bsdfs:nm,iridescence_fragment:im,bumpmap_pars_fragment:sm,clipping_planes_fragment:rm,clipping_planes_pars_fragment:am,clipping_planes_pars_vertex:om,clipping_planes_vertex:lm,color_fragment:cm,color_pars_fragment:hm,color_pars_vertex:um,color_vertex:dm,common:fm,defaultnormal_vertex:pm,displacementmap_pars_vertex:mm,displacementmap_vertex:gm,emissivemap_fragment:xm,emissivemap_pars_fragment:bm,colorspace_fragment:_m,colorspace_pars_fragment:vm,envmap_fragment:ym,envmap_common_pars_fragment:Mm,envmap_pars_fragment:wm,envmap_pars_vertex:Sm,envmap_physical_pars_fragment:km,envmap_vertex:Em,fog_vertex:Tm,fog_pars_vertex:Am,fog_fragment:Rm,fog_pars_fragment:Cm,gradientmap_pars_fragment:Im,lightmap_pars_fragment:Pm,lights_lambert_fragment:Lm,lights_lambert_pars_fragment:Dm,lights_pars_begin:Nm,lights_toon_fragment:Um,lights_toon_pars_fragment:zm,lights_phong_fragment:Fm,lights_phong_pars_fragment:Om,lights_physical_fragment:Bm,lights_physical_pars_fragment:Hm,lights_fragment_begin:Gm,lights_fragment_maps:Vm,lights_fragment_end:Wm,lightprobes_pars_fragment:qm,logdepthbuf_fragment:Xm,logdepthbuf_pars_fragment:$m,logdepthbuf_pars_vertex:Zm,logdepthbuf_vertex:Ym,map_fragment:Jm,map_pars_fragment:Km,map_particle_fragment:Qm,map_particle_pars_fragment:jm,metalnessmap_fragment:e0,metalnessmap_pars_fragment:t0,morphinstance_vertex:n0,morphcolor_vertex:i0,morphnormal_vertex:s0,morphtarget_pars_vertex:r0,morphtarget_vertex:a0,normal_fragment_begin:o0,normal_fragment_maps:l0,normal_pars_fragment:c0,normal_pars_vertex:h0,normal_vertex:u0,normalmap_pars_fragment:d0,clearcoat_normal_fragment_begin:f0,clearcoat_normal_fragment_maps:p0,clearcoat_pars_fragment:m0,iridescence_pars_fragment:g0,opaque_fragment:x0,packing:b0,premultiplied_alpha_fragment:_0,project_vertex:v0,dithering_fragment:y0,dithering_pars_fragment:M0,roughnessmap_fragment:w0,roughnessmap_pars_fragment:S0,shadowmap_pars_fragment:E0,shadowmap_pars_vertex:T0,shadowmap_vertex:A0,shadowmask_pars_fragment:R0,skinbase_vertex:C0,skinning_pars_vertex:I0,skinning_vertex:P0,skinnormal_vertex:L0,specularmap_fragment:D0,specularmap_pars_fragment:N0,tonemapping_fragment:k0,tonemapping_pars_fragment:U0,transmission_fragment:z0,transmission_pars_fragment:F0,uv_pars_fragment:O0,uv_pars_vertex:B0,uv_vertex:H0,worldpos_vertex:G0,background_vert:V0,background_frag:W0,backgroundCube_vert:q0,backgroundCube_frag:X0,cube_vert:$0,cube_frag:Z0,depth_vert:Y0,depth_frag:J0,distance_vert:K0,distance_frag:Q0,equirect_vert:j0,equirect_frag:eg,linedashed_vert:tg,linedashed_frag:ng,meshbasic_vert:ig,meshbasic_frag:sg,meshlambert_vert:rg,meshlambert_frag:ag,meshmatcap_vert:og,meshmatcap_frag:lg,meshnormal_vert:cg,meshnormal_frag:hg,meshphong_vert:ug,meshphong_frag:dg,meshphysical_vert:fg,meshphysical_frag:pg,meshtoon_vert:mg,meshtoon_frag:gg,points_vert:xg,points_frag:bg,shadow_vert:_g,shadow_frag:vg,sprite_vert:yg,sprite_frag:Mg},Wr=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new hr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jt(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:Xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:Gi});r.uniforms.tEquirect.value=t;let o=new St(s,r),a=t.minFilter;return t.minFilter===Wi&&(t.minFilter=Zt),new Rs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},el=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Rs(1,10,null),this._boxMesh=new St(new jt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===si||e.mapping===wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=hd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tl(i,e,t){return new Wr(i,{minFilter:Wi,generateMipmaps:e,type:An,colorSpace:er,depthBuffer:t})}function Us(i,e,t){return new Bn({name:i,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:zt,blending:Gi,depthTest:!1,depthWrite:!1})}function cd(i){return Us(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hd(i){return Us(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wg=256,ud=256,Sg=512,Uc=class{constructor(e){this._cubeMapGenerator=new el(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ko(6/r),16),wg),a=Math.min(2*o,ud),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=tl(o,!1,!1),n.texture.minFilter=Zt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Eg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===si||e.mapping===wi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ko(s),ud),Sg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Eg(){return Us("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pe={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Wn={basic:{uniforms:qt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:qt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:qt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:qt([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:qt([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Je(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:qt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:qt([Pe.points,Pe.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:qt([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:qt([Pe.common,Pe.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:qt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:qt([Pe.sprite,Pe.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:qt([Pe.common,Pe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:qt([Pe.lights,Pe.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Wn.physical={uniforms:qt([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Qo={r:0,b:0,g:0},Tg=new ut,Pd=new Ke;Pd.set(-1,0,0,0,1,0,0,0,1);function Ag(i,e,t,n,s,r){let o=new Je(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function b(R){let E=R.isScene===!0?R.background:null;if(E&&E.isTexture){let p=E.mapping;(p===si||p===wi||p===Dr||p===Nr)&&R.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(R):E=e.get(E)}return E}function m(R){let E=R.background,p=f.get(R);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(R,p));let _=R.backgroundBlurriness;if(p.texture!==E||p.version!==E.pmremVersion||p.blurriness!==_){let T=E.image;if(!(T&&(E.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;g===null&&(g=new Uc(i)),p.renderTarget=g.fromTexture(E,_,p.renderTarget),p.texture!==E&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),E.addEventListener("dispose",p.onTextureDispose),p.texture=E),p.version=E.pmremVersion,p.blurriness=_}return p.renderTarget.texture}function x(R){let E=!1,p=b(R);p===null?A(o,a):p&&p.isColor&&(A(p,1),E=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(R,E){let p=b(E);p&&p.isCubeTexture?(c===void 0&&(c=new St(new jt(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:Xi(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(E.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Pd),c.material.toneMapped=at.getTransfer(p.colorSpace)!==ht,(h!==p||u!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new St(new Jt(2,2),new Bn({name:"BackgroundMaterial",uniforms:Xi(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=at.getTransfer(p.colorSpace)!==ht,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function A(R,E){R.getRGB(Qo,Ic(i)),t.buffers.color.setClear(Qo.r,Qo.g,Qo.b,E,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(R,E=1){o.set(R),a=E,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(R){a=R,A(o,a)},render:x,addToRenderList:v,dispose:w}}function Rg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(C,D,L,F,H){let Z=!1,U=u(C,F,L,D);r!==U&&(r=U,c(r.object)),Z=f(C,F,L,H),Z&&g(C,F,L,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,w(C,D,L,F),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,D,L,F){let H=F.wireframe===!0,Z=n[D.id];Z===void 0&&(Z={},n[D.id]=Z);let U=C.isInstancedMesh===!0?C.id:0,J=Z[U];J===void 0&&(J={},Z[U]=J);let $=J[L.id];$===void 0&&($={},J[L.id]=$);let re=$[H];return re===void 0&&(re=d(l()),$[H]=re),re}function d(C){let D=[],L=[],F=[];for(let H=0;H<t;H++)D[H]=0,L[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:F,object:C,attributes:{},index:null}}function f(C,D,L,F){let H=r.attributes,Z=D.attributes,U=0,J=L.getAttributes();for(let $ in J)if(J[$].location>=0){let pe=H[$],ve=Z[$];if(ve===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(ve=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(ve=C.instanceColor)),pe===void 0||pe.attribute!==ve||ve&&pe.data!==ve.data)return!0;U++}return r.attributesNum!==U||r.index!==F}function g(C,D,L,F){let H={},Z=D.attributes,U=0,J=L.getAttributes();for(let $ in J)if(J[$].location>=0){let pe=Z[$];pe===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(pe=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(pe=C.instanceColor));let ve={};ve.attribute=pe,pe&&pe.data&&(ve.data=pe.data),H[$]=ve,U++}r.attributes=H,r.attributesNum=U,r.index=F}function b(){let C=r.newAttributes;for(let D=0,L=C.length;D<L;D++)C[D]=0}function m(C){x(C,0)}function x(C,D){let L=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;L[C]=1,F[C]===0&&(i.enableVertexAttribArray(C),F[C]=1),H[C]!==D&&(i.vertexAttribDivisor(C,D),H[C]=D)}function v(){let C=r.newAttributes,D=r.enabledAttributes;for(let L=0,F=D.length;L<F;L++)D[L]!==C[L]&&(i.disableVertexAttribArray(L),D[L]=0)}function A(C,D,L,F,H,Z,U){U===!0?i.vertexAttribIPointer(C,D,L,H,Z):i.vertexAttribPointer(C,D,L,F,H,Z)}function w(C,D,L,F){b();let H=F.attributes,Z=L.getAttributes(),U=D.defaultAttributeValues;for(let J in Z){let $=Z[J];if($.location>=0){let re=H[J];if(re===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(re=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(re=C.instanceColor)),re!==void 0){let pe=re.normalized,ve=re.itemSize,Fe=e.get(re);if(Fe===void 0)continue;let Q=Fe.buffer,ge=Fe.type,De=Fe.bytesPerElement,Oe=ge===i.INT||ge===i.UNSIGNED_INT||re.gpuType===po;if(re.isInterleavedBufferAttribute){let W=re.data,j=W.isInterleavedBuffer===!0?W.stride:W.itemSize,Ie=re.offset;if(W.isInstancedInterleavedBuffer||W.isInstancedBufferAttribute){for(let fe=0;fe<$.locationSize;fe++)x($.location+fe,W.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let fe=0;fe<$.locationSize;fe++)m($.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let fe=0;fe<$.locationSize;fe++)A($.location+fe,ve/$.locationSize,ge,pe,j*De,(Ie+ve/$.locationSize*fe)*De,Oe)}else{if(re.isInstancedBufferAttribute){for(let W=0;W<$.locationSize;W++)x($.location+W,re.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let W=0;W<$.locationSize;W++)m($.location+W);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let W=0;W<$.locationSize;W++)A($.location+W,ve/$.locationSize,ge,pe,ve*De,ve/$.locationSize*W*De,Oe)}}else if(U!==void 0){let pe=U[J];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv($.location,pe);break;case 3:i.vertexAttrib3fv($.location,pe);break;case 4:i.vertexAttrib4fv($.location,pe);break;default:i.vertexAttrib1fv($.location,pe)}}}}v()}function R(){T();for(let C in n){let D=n[C];for(let L in D){let F=D[L];for(let H in F){let Z=F[H];for(let U in Z)h(Z[U].object),delete Z[U];delete F[H]}}delete n[C]}}function E(C){if(n[C.id]===void 0)return;let D=n[C.id];for(let L in D){let F=D[L];for(let H in F){let Z=F[H];for(let U in Z)h(Z[U].object),delete Z[U];delete F[H]}}delete n[C.id]}function p(C){for(let D in n){let L=n[D];for(let F in L){let H=L[F];if(H[C.id]===void 0)continue;let Z=H[C.id];for(let U in Z)h(Z[U].object),delete Z[U];delete H[C.id]}}}function _(C){for(let D in n){let L=n[D],F=C.isInstancedMesh===!0?C.id:0,H=L[F];if(H!==void 0){for(let Z in H){let U=H[Z];for(let J in U)h(U[J].object),delete U[J];delete H[Z]}delete L[F],Object.keys(L).length===0&&delete n[D]}}}function T(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:_,releaseStatesOfProgram:p,initAttributes:b,enableAttribute:m,disableUnusedAttributes:v}}function Cg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ig(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==Rn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let _=p===An&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==en&&p!==un&&!_&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:w,maxSamples:R,samples:E}}function Pg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new wn,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,x=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,A=v*4,w=x.clippingState||null;l.value=w,w=h(g,d,A,f);for(let R=0;R!==A;++R)w[R]=t[R];x.clippingState=w,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=l.value,g!==!0||m===null){let x=f+b*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let A=0,w=f;A!==b;++A,w+=4)o.copy(u[A]).applyMatrix4(v,a),o.normal.toArray(m,w),m[w+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var dd=256,Lg=3,Dg=20,Ld=256,Dd=16,Ng=3,kg=new O,Ug=new Je,ks=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new el(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=kg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(Ug));let m=new Rs(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dd,Ko(e))}_fromTexture(e,t){e.mapping===si||e.mapping===wi?this._setSize(e.image.length===0?dd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=tl(e,!1,!1),n=Math.log2(e)-Lg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zg(),this._integrationMaterial=Fg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Dd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Ng)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Ld*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Og());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function zg(){return Us("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ld}u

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
	`)}function Fg(){return Us("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dd}},`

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
	`)}function Og(){return Us("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dg}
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
	`)}function Bg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Dr||f===Nr)if(e.has(d)){let g=e.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let b=new Wr(g.height);return b.fromEquirectangularTexture(i,d),e.set(d,b),d.addEventListener("dispose",c),a(b.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Dr||f===Nr,b=f===si||f===wi;if(g||b){let m=t.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new ks(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return g&&v&&v.height>0||b&&v&&l(v)?(n===null&&(n=new ks(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===Dr?d.mapping=si:f===Nr&&(d.mapping=wi),d}function l(d){let f=0,g=6;for(let b=0;b<g;b++)d[b]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Hg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&pn("WebGLRenderer: "+n+" extension not supported."),s}}}function Gg(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let b=r.get(g);b&&(e.remove(b),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),t.memory.geometries++),b}function h(g){let b=g.attributes;for(let m in b)e.update(b[m],i.ARRAY_BUFFER)}function u(g){let b=g.index,m=g.attributes.position,x=0;if(m===void 0)return;let v=b!==null?b.count:m.count-1,A=m.count>=65535?ar:rr,w=new A(Math.ceil(v/3)*6,1),R=w.array;if(b!==null){let p=b.array;x=b.version;for(let _=0,T=0;_<v;_+=3){let S=p[_+0],C=p[_+1],D=p[_+2];R[T++]=S,R[T++]=C,R[T++]=C,R[T++]=D,R[T++]=D,R[T++]=S}}else{x=m.version;for(let p=0,_=0;p<v;p+=3){let T=p+0,S=p+1,C=p+2;R[_++]=T,R[_++]=S,R[_++]=S,R[_++]=C,R[_++]=C,R[_++]=T}}w.version=x;let E=r.get(g);E&&e.remove(E),r.set(g,w)}function d(g){let b=r.get(g);if(b){let m=g.index;m!==null&&b.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let b=s[g].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Vg(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let b=0;for(let m=0;m<f;m++)b+=d[m];t.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Wg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function qg(i,e,t){let n=new WeakMap,s=new xt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let T=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],A=0;f===!0&&(A=1),g===!0&&(A=2),b===!0&&(A=3);let w=a.attributes.position.count*A,R=1;w>e.maxTextureSize&&(R=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let E=new Float32Array(w*R*4*u),p=new ir(E,w,R,u);p.type=un,p.needsUpdate=!0;let _=A*4;for(let S=0;S<u;S++){let C=m[S],D=x[S],L=v[S],F=w*R*4*S;for(let H=0;H<C.count;H++){let Z=H*_;f===!0&&(s.fromBufferAttribute(C,H),E[F+Z+0]=s.x,E[F+Z+1]=s.y,E[F+Z+2]=s.z,E[F+Z+3]=0),g===!0&&(s.fromBufferAttribute(D,H),E[F+Z+4]=s.x,E[F+Z+5]=s.y,E[F+Z+6]=s.z,E[F+Z+7]=0),b===!0&&(s.fromBufferAttribute(L,H),E[F+Z+8]=s.x,E[F+Z+9]=s.y,E[F+Z+10]=s.z,E[F+Z+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:p,size:new be(w,R)},n.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Xg(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var $g={[cc]:"LINEAR_TONE_MAPPING",[hc]:"REINHARD_TONE_MAPPING",[uc]:"CINEON_TONE_MAPPING",[Lr]:"ACES_FILMIC_TONE_MAPPING",[fc]:"AGX_TONE_MAPPING",[pc]:"NEUTRAL_TONE_MAPPING",[dc]:"CUSTOM_TONE_MAPPING"};function Zg(i,e,t,n,s,r){let o=new ln(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Wt;h.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new gt([0,2,0,0,2,0],2));let u=new Ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new St(h,u),f=new Cr(-1,1,1,-1,0,1),g=null,b=null,m=!1,x,v=null,A=[],w=!1,R=performance.now();this.setSize=function(E,p){o.setSize(E,p),a!==null&&a.setSize(E,p),l!==null&&l.setSize(E,p);for(let _=0;_<A.length;_++){let T=A[_];T.setSize&&T.setSize(E,p)}},this.setEffects=function(E){A=E,w=A.length>0&&A[0].isRenderPass===!0;let p=o.width,_=o.height;A.length>0&&a===null&&(a=new ln(p,_,{type:An,depthBuffer:!1,stencilBuffer:!1}),l=new ln(p,_,{type:An,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&A.some(S=>S.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new ii(p,_),r===!0&&(c.format=Gn,c.type=qi)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let S=0;S<A.length;S++){let C=A[S];C.setSize&&C.setSize(p,_),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,p){if(m||E.toneMapping===Hn&&A.length===0)return!1;if(v=p,p!==null){let _=p.width,T=p.height;(o.width!==_||o.height!==T)&&this.setSize(_,T)}return w===!1&&E.setRenderTarget(o),x=E.toneMapping,E.toneMapping=Hn,!0},this.hasRenderPass=function(){return w},this.end=function(E){E.toneMapping=x,m=!0;let p=performance.now(),_=(p-R)/1e3;R=p;let T=o,S=a;for(let C=0;C<A.length;C++){let D=A[C];D.enabled!==!1&&(D.render(E,S,T,_),D.needsSwap!==!1&&(T=S,S=S===a?l:a))}if(g!==E.outputColorSpace||b!==E.toneMapping){g=E.outputColorSpace,b=E.toneMapping,u.defines={},at.getTransfer(g)===ht&&(u.defines.SRGB_TRANSFER="");let C=$g[b];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,E.setRenderTarget(v),E.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Nd=new Yt,kd=new ii(1,1),Ud=new ur(1),zd=new ir,Fd=new Wa,Od=new hr,fd=[],pd=[],md=new Float32Array(16),gd=new Float32Array(9),xd=new Float32Array(4);function zs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=fd[s];if(r===void 0&&(r=new Float32Array(s),fd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function It(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Pt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function il(i,e){let t=pd[e];t===void 0&&(t=new Int32Array(e),pd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Yg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2fv(this.addr,e),Pt(t,e)}}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;i.uniform3fv(this.addr,e),Pt(t,e)}}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4fv(this.addr,e),Pt(t,e)}}function jg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;xd.set(n),i.uniformMatrix2fv(this.addr,!1,xd),Pt(t,n)}}function ex(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;gd.set(n),i.uniformMatrix3fv(this.addr,!1,gd),Pt(t,n)}}function tx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;md.set(n),i.uniformMatrix4fv(this.addr,!1,md),Pt(t,n)}}function nx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2iv(this.addr,e),Pt(t,e)}}function sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3iv(this.addr,e),Pt(t,e)}}function rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4iv(this.addr,e),Pt(t,e)}}function ax(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2uiv(this.addr,e),Pt(t,e)}}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3uiv(this.addr,e),Pt(t,e)}}function cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4uiv(this.addr,e),Pt(t,e)}}function sl(i){return i.version===0&&(i.compareFunction=Ec,i.needsUpdate=!0),i}function hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sl(kd):r=Nd,t.setTexture2D(e||r,s)}function ux(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Fd,s)}function dx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sl(Ud):r=Od,t.setTextureCube(e||r,s)}function fx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zd,s)}function px(i){switch(i){case 5126:return Yg;case 35664:return Jg;case 35665:return Kg;case 35666:return Qg;case 35674:return jg;case 35675:return ex;case 35676:return tx;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ax;case 36294:return ox;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return dx;case 36289:case 36303:case 36311:case 36292:return fx}}function mx(i,e){i.uniform1fv(this.addr,e)}function gx(i,e){let t=zs(e,this.size,2);i.uniform2fv(this.addr,t)}function xx(i,e){let t=zs(e,this.size,3);i.uniform3fv(this.addr,t)}function bx(i,e){let t=zs(e,this.size,4);i.uniform4fv(this.addr,t)}function _x(i,e){let t=zs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function vx(i,e){let t=zs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function yx(i,e){let t=zs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Mx(i,e){i.uniform1iv(this.addr,e)}function wx(i,e){i.uniform2iv(this.addr,e)}function Sx(i,e){i.uniform3iv(this.addr,e)}function Ex(i,e){i.uniform4iv(this.addr,e)}function Tx(i,e){i.uniform1uiv(this.addr,e)}function Ax(i,e){i.uniform2uiv(this.addr,e)}function Rx(i,e){i.uniform3uiv(this.addr,e)}function Cx(i,e){i.uniform4uiv(this.addr,e)}function Ix(i,e,t){let n=this.cache,s=e.length,r=il(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=sl(kd):o=Nd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Px(i,e,t){let n=this.cache,s=e.length,r=il(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Fd,r[o])}function Lx(i,e,t){let n=this.cache,s=e.length,r=il(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=sl(Ud):o=Od;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Dx(i,e,t){let n=this.cache,s=e.length,r=il(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||zd,r[o])}function Nx(i){switch(i){case 5126:return mx;case 35664:return gx;case 35665:return xx;case 35666:return bx;case 35674:return _x;case 35675:return vx;case 35676:return yx;case 5124:case 35670:return Mx;case 35667:case 35671:return wx;case 35668:case 35672:return Sx;case 35669:case 35673:return Ex;case 5125:return Tx;case 36294:return Ax;case 36295:return Rx;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Dx}}var zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=px(t.type)}},Fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Nx(t.type)}},Oc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Nc=/(\w+)(\])?(\[|\.)?/g;function bd(i,e){i.seq.push(e),i.map[e.id]=e}function kx(i,e,t){let n=i.name,s=n.length;for(Nc.lastIndex=0;;){let r=Nc.exec(n),o=Nc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){bd(t,c===void 0?new zc(a,i,e):new Fc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Oc(a),bd(t,u)),t=u}}}var Ns=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);kx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function _d(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ux=37297,zx=0;function Fx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var vd=new Ke;function Ox(i){at._getMatrix(vd,at.workingColorSpace,i);let e=`mat3( ${vd.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case tr:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Fx(i.getShaderSource(e),a)}else return r}function Bx(i,e){let t=Ox(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hx={[cc]:"Linear",[hc]:"Reinhard",[uc]:"Cineon",[Lr]:"ACESFilmic",[fc]:"AgX",[pc]:"Neutral",[dc]:"Custom"};function Gx(i,e){let t=Hx[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jo=new O;function Vx(){at.getLuminanceCoefficients(jo);let i=jo.x.toFixed(4),e=jo.y.toFixed(4),t=jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function qx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Xx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Vr(i){return i!==""}function Md(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $x=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bc(i){return i.replace($x,Zx)}function Zx(i,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Bc(t)}var Yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sd(i){return i.replace(Yx,Jx)}function Jx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ed(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Kx={[Hi]:"SHADOWMAP_TYPE_PCF",[Cs]:"SHADOWMAP_TYPE_VSM"};function Qx(i){return Kx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jx={[wi]:"ENVMAP_MODE_REFRACTION"};function eb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":jx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var tb={[uo]:"ENVMAP_BLENDING_MULTIPLY",[Ou]:"ENVMAP_BLENDING_MIX",[Bu]:"ENVMAP_BLENDING_ADD"};function nb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":tb[i.combine]||"ENVMAP_BLENDING_NONE"}function ib(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Qx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=eb(t),u=nb(t),d=Wx(t),f=qx(r),g=s.createProgram(),b,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Vr).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Vr).join(`
`),m.length>0&&(m+=`
`)):(b=[Ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),m=[Ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hn?"#define TONE_MAPPING":"",t.toneMapping!==Hn?nt.tonemapping_pars_fragment:"",t.toneMapping!==Hn?Gx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Bx("linearToOutputTexel",t.outputColorSpace),Vx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vr).join(`
`)),o=Bc(o),o=Md(o,t),o=wd(o,t),a=Bc(a),a=Md(a,t),a=wd(a,t),o=Sd(o),a=Sd(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===Tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+b+o,A=x+m+a,w=_d(s,s.VERTEX_SHADER,v),R=_d(s,s.FRAGMENT_SHADER,A);s.attachShader(g,w),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(S){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(w)||"",L=s.getShaderInfoLog(R)||"",F=C.trim(),H=D.trim(),Z=L.trim(),U=!0,J=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,R);else{let $=yd(s,w,"vertex"),re=yd(s,R,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+F+`
`+$+`
`+re)}else F!==""?Ze("WebGLProgram: Program Info Log:",F):(H===""||Z==="")&&(J=!1);J&&(S.diagnostics={runnable:U,programLog:F,vertexShader:{log:H,prefix:b},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(w),s.deleteShader(R),p=new Ns(s,g),_=Xx(s,g)}let p;this.getUniforms=function(){return p===void 0&&E(this),p};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(g,Ux)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=R,this}var sb=0,Hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gc(e),t.set(e,n)),n}},Gc=class{constructor(e){this.id=sb++,this.code=e,this.usedTimes=0}};function rb(i){return i===Si||i===Or||i===Br}function ab(i,e,t,n,s,r){let o=new bs,a=new Hc,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function g(p,_,T,S,C,D){let L=S.fog,F=C.geometry,H=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?S.environment:null,Z=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,U=e.get(p.envMap||H,Z),J=d[p.type],$=n.precision;p.precision!==null&&($=n.getMaxPrecision(p.precision),$!==p.precision&&Ze("WebGLProgram.getParameters:",p.precision,"not supported, using",$,"instead."));let re=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,pe=re!==void 0?re.length:0,ve=0;F.morphAttributes.position!==void 0&&(ve=1),F.morphAttributes.normal!==void 0&&(ve=2),F.morphAttributes.color!==void 0&&(ve=3);let Fe,Q,ge,De;if(J){let Ce=Wn[J];Fe=Ce.vertexShader,Q=Ce.fragmentShader}else{Fe=p.vertexShader,Q=p.fragmentShader;let Ce=a.getVertexShaderStage(p),tt=a.getFragmentShaderStage(p);a.update(p,Ce,tt),ge=Ce.id,De=tt.id}let Oe=i.getRenderTarget(),W=i.state.buffers.depth.getReversed(),j=C.isInstancedMesh===!0,Ie=C.isBatchedMesh===!0,fe=!!p.map,Ee=!!p.matcap,ae=!!U,V=ae&&U.isPMREMTexture===!0,ee=!!p.aoMap,P=!!p.lightMap,B=!!p.bumpMap&&p.wireframe===!1,G=!!p.normalMap,ie=!!p.displacementMap,ue=!!p.emissiveMap,Ne=!!p.metalnessMap,xe=!!p.roughnessMap,Ae=p.anisotropy>0,k=p.clearcoat>0,dt=p.diffuseRoughness>0,He=p.dispersion>0,Qe=p.retroreflectivity>0,de=p.iridescence>0,pt=p.sheen>0,We=p.transmission>0,Xe=Ae&&!!p.anisotropyMap,I=k&&!!p.clearcoatMap,y=k&&!!p.clearcoatNormalMap,q=k&&!!p.clearcoatRoughnessMap,le=dt&&!!p.diffuseRoughnessMap,oe=de&&!!p.iridescenceMap,_e=de&&!!p.iridescenceThicknessMap,Me=pt&&!!p.sheenColorMap,ne=pt&&!!p.sheenRoughnessMap,se=!!p.specularMap,ye=!!p.specularColorMap,ke=!!p.specularIntensityMap,N=We&&!!p.transmissionMap,te=We&&!!p.thicknessMap,ce=!!p.gradientMap,me=!!p.alphaMap,Te=p.alphaTest>0,Re=!!p.alphaHash,$e=!!p.extensions,he=Hn;p.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(he=i.toneMapping);let et=V?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Ge={shaderID:J,shaderType:p.type,shaderName:p.name,vertexShader:Fe,fragmentShader:Q,defines:p.defines,customVertexShaderID:ge,customFragmentShaderID:De,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:$,batching:Ie,batchingColor:Ie&&C._colorsTexture!==null,instancing:j,instancingColor:j&&C.instanceColor!==null,instancingMorph:j&&C.morphTexture!==null,outputColorSpace:Oe===null?i.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:fe,matcap:Ee,envMap:ae,envMapMode:ae&&U.mapping,envMapPMREM:V,envMapMaxLod:V?et.length-1:null,envMapSize:V?et[0].width:null,aoMap:ee,lightMap:P,bumpMap:B,normalMap:G,displacementMap:ie,emissiveMap:ue,normalMapObjectSpace:G&&p.normalMapType===Vu,normalMapTangentSpace:G&&p.normalMapType===Hr,packedNormalMap:G&&p.normalMapType===Hr&&rb(p.normalMap.format),metalnessMap:Ne,roughnessMap:xe,anisotropy:Ae,anisotropyMap:Xe,clearcoat:k,clearcoatMap:I,clearcoatNormalMap:y,clearcoatRoughnessMap:q,diffuseRoughness:dt,diffuseRoughnessMap:le,dispersion:He,retroreflection:Qe,iridescence:de,iridescenceMap:oe,iridescenceThicknessMap:_e,sheen:pt,sheenColorMap:Me,sheenRoughnessMap:ne,specularMap:se,specularColorMap:ye,specularIntensityMap:ke,transmission:We,transmissionMap:N,thicknessMap:te,gradientMap:ce,opaque:p.transparent===!1&&p.blending===Is&&p.alphaToCoverage===!1,alphaMap:me,alphaTest:Te,alphaHash:Re,combine:p.combine,mapUv:fe&&f(p.map.channel),aoMapUv:ee&&f(p.aoMap.channel),lightMapUv:P&&f(p.lightMap.channel),bumpMapUv:B&&f(p.bumpMap.channel),normalMapUv:G&&f(p.normalMap.channel),displacementMapUv:ie&&f(p.displacementMap.channel),emissiveMapUv:ue&&f(p.emissiveMap.channel),metalnessMapUv:Ne&&f(p.metalnessMap.channel),roughnessMapUv:xe&&f(p.roughnessMap.channel),anisotropyMapUv:Xe&&f(p.anisotropyMap.channel),clearcoatMapUv:I&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(p.sheenRoughnessMap.channel),specularMapUv:se&&f(p.specularMap.channel),specularColorMapUv:ye&&f(p.specularColorMap.channel),specularIntensityMapUv:ke&&f(p.specularIntensityMap.channel),transmissionMapUv:N&&f(p.transmissionMap.channel),thicknessMapUv:te&&f(p.thicknessMap.channel),alphaMapUv:me&&f(p.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(G||Ae),vertexNormals:!!F.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!F.attributes.uv&&(fe||me),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||F.attributes.normal===void 0&&G===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:W,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:ve,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:fe&&p.map.isVideoTexture===!0&&at.getTransfer(p.map.colorSpace)===ht,decodeVideoTextureEmissive:ue&&p.emissiveMap.isVideoTexture===!0&&at.getTransfer(p.emissiveMap.colorSpace)===ht,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===mn,flipSided:p.side===zt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:$e&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&p.extensions.multiDraw===!0||Ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function b(p){let _=[];if(p.shaderID?_.push(p.shaderID):(_.push(p.customVertexShaderID),_.push(p.customFragmentShaderID)),p.defines!==void 0)for(let T in p.defines)_.push(T),_.push(p.defines[T]);return p.isRawShaderMaterial===!1&&(m(_,p),x(_,p)),_.push(p.customProgramCacheKey),_.join()}function m(p,_){p.push(_.precision),p.push(_.outputColorSpace),p.push(_.envMapMode),p.push(_.envMapPMREM),p.push(_.envMapMaxLod),p.push(_.envMapSize),p.push(_.mapUv),p.push(_.alphaMapUv),p.push(_.lightMapUv),p.push(_.aoMapUv),p.push(_.bumpMapUv),p.push(_.normalMapUv),p.push(_.displacementMapUv),p.push(_.emissiveMapUv),p.push(_.metalnessMapUv),p.push(_.roughnessMapUv),p.push(_.anisotropyMapUv),p.push(_.clearcoatMapUv),p.push(_.clearcoatNormalMapUv),p.push(_.clearcoatRoughnessMapUv),p.push(_.diffuseRoughnessMapUv),p.push(_.iridescenceMapUv),p.push(_.iridescenceThicknessMapUv),p.push(_.sheenColorMapUv),p.push(_.sheenRoughnessMapUv),p.push(_.specularMapUv),p.push(_.specularColorMapUv),p.push(_.specularIntensityMapUv),p.push(_.transmissionMapUv),p.push(_.thicknessMapUv),p.push(_.combine),p.push(_.fogExp2),p.push(_.sizeAttenuation),p.push(_.morphTargetsCount),p.push(_.numSunLights),p.push(_.numDirLights),p.push(_.numPointLights),p.push(_.numSpotLights),p.push(_.numSpotLightMaps),p.push(_.numHemiLights),p.push(_.numRectAreaLights),p.push(_.numSunLightShadows),p.push(_.numDirLightShadows),p.push(_.numPointLightShadows),p.push(_.numSpotLightShadows),p.push(_.numSpotLightShadowsWithMaps),p.push(_.numLightProbeGrids),p.push(_.shadowMapType),p.push(_.toneMapping),p.push(_.numClippingPlanes),p.push(_.numClipIntersection),p.push(_.depthPacking)}function x(p,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function v(p){let _=d[p.type],T;if(_){let S=Wn[_];T=ad.clone(S.uniforms)}else T=p.uniforms;return T}function A(p,_){let T=h.get(_);return T!==void 0?++T.usedTimes:(T=new ib(i,_,p,s),c.push(T),h.set(_,T)),T}function w(p){if(--p.usedTimes===0){let _=c.indexOf(p);c[_]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function R(p){a.remove(p)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:v,acquireProgram:A,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:E}}function ob(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function lb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Td(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ad(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,b,m,x){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:b,renderOrder:d.renderOrder,z:m,group:x},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=o(d),v.groupOrder=b,v.renderOrder=d.renderOrder,v.z=m,v.group=x),e++,v}function l(d,f,g,b,m,x,v){v.reversedDepth===!0&&(m=-m);let A=a(d,f,g,b,m,x);g.transmission>0?n.push(A):g.transparent===!0?s.push(A):t.push(A)}function c(d,f,g,b,m,x){let v=a(d,f,g,b,m,x);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||lb),n.length>1&&n.sort(f||Td),s.length>1&&s.sort(f||Td)}function u(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function cb(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Ad,i.set(n,[o])):s>=r.length?(o=new Ad,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function hb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Je};break;case"SpotLight":t={position:new O,direction:new O,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function ub(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var db=0;function fb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function pb(i){let e=new hb,t=ub(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new ut,o=new ut;function a(c){let h=0,u=0,d=0,f=0,g=0,b=0,m=0,x=0,v=0,A=0,w=0,R=0,E=0,p=0,_=0,T=0;c.sort(fb);for(let C=0,D=c.length;C<D;C++){let L=c[C],F=L.color,H=L.intensity,Z=L.distance,U=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Si?U=L.shadow.map.texture:U=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=F.r*H,u+=F.g*H,d+=F.b*H;else if(L.isSunLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,re=t.get(L);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[g]=re,n.sunShadowMap[g]=U;let pe=$.getViewportCount();for(let ve=0;ve<pe;ve++)n.sunShadowMatrix[b+ve]=$.getMatrix(ve),n.sunShadowCascade[b+ve]=$._cascadeData[ve];b+=pe,g++}n.sun[f]=J,f++}else if(L.isDirectionalLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,re=t.get(L);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,n.directionalShadow[m]=re,n.directionalShadowMap[m]=U,n.directionalShadowMatrix[m]=L.shadow.matrix,R++}n.directional[m]=J,m++}else if(L.isSpotLight){let J=e.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(F).multiplyScalar(H),J.distance=Z,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,n.spot[v]=J;let $=L.shadow;if(L.map&&(n.spotLightMap[_]=L.map,_++,$.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[v]=$.matrix,L.castShadow){let re=t.get(L);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,n.spotShadow[v]=re,n.spotShadowMap[v]=U,p++}v++}else if(L.isRectAreaLight){let J=e.get(L);J.color.copy(F).multiplyScalar(H),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),n.rectArea[A]=J,A++}else if(L.isPointLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let $=L.shadow,re=t.get(L);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,re.shadowCameraNear=$.camera.near,re.shadowCameraFar=$.camera.far,n.pointShadow[x]=re,n.pointShadowMap[x]=U,n.pointShadowMatrix[x]=L.shadow.matrix,E++}n.point[x]=J,x++}else if(L.isHemisphereLight){let J=e.get(L);J.skyColor.copy(L.color).multiplyScalar(H),J.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[w]=J,w++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let S=n.hash;(S.sunLength!==f||S.directionalLength!==m||S.pointLength!==x||S.spotLength!==v||S.rectAreaLength!==A||S.hemiLength!==w||S.numSunShadows!==g||S.numDirectionalShadows!==R||S.numPointShadows!==E||S.numSpotShadows!==p||S.numSpotMaps!==_)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=A,n.point.length=x,n.hemi.length=w,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+_-T,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=T,S.sunLength=f,S.directionalLength=m,S.pointLength=x,S.spotLength=v,S.rectAreaLength=A,S.hemiLength=w,S.numSunShadows=g,S.numDirectionalShadows=R,S.numPointShadows=E,S.numSpotShadows=p,S.numSpotMaps=_,n.version=db++)}function l(c,h){let u=0,d=0,f=0,g=0,b=0,m=0,x=h.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let w=c[v];if(w.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(x),u++}else if(w.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),d++}else if(w.isSpotLight){let R=n.spot[g];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),g++}else if(w.isRectAreaLight){let R=n.rectArea[b];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(x),o.identity(),r.copy(w.matrixWorld),r.premultiply(x),o.extractRotation(r),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),b++}else if(w.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(x),f++}else if(w.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function Rd(i){let e=new pb(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function mb(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Rd(i),e.set(s,[a])):r>=o.length?(a=new Rd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var gb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xb=`uniform sampler2D shadow_pass;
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
}`,bb=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],_b=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Cd=new ut,Gr=new O,kc=new O;function vb(i,e,t){let n=new xi,s=new be,r=new be,o=new xt,a=new Qa,l=new ja,c={},h=t.maxTextureSize,u={[Mi]:zt,[zt]:Mi,[mn]:mn},d=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:gb,fragmentShader:xb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Wt;g.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new St(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hi;let x=this.type;this.render=function(E,p,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===vu&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hi);let T=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Gi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=x!==this.type;L&&p.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(H=>H.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,H=E.length;F<H;F++){let Z=E[F],U=Z.shadow;if(U===void 0){Ze("WebGLShadowMap:",Z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let J=U.getFrameExtents();s.multiply(J),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,U.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=$,U.map===null||L===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Cs){if(Z.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new ln(s.x,s.y,{format:Si,type:An,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),U.map.texture.name=Z.name+".shadowMap",U.map.depthTexture=new ii(s.x,s.y,un),U.map.depthTexture.name=Z.name+".shadowMapDepth",U.map.depthTexture.format=Nn,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Mt,U.map.depthTexture.magFilter=Mt}else Z.isPointLight?(U.map=new Wr(s.x),U.map.depthTexture=new ur(s.x,Tn)):(U.map=new ln(s.x,s.y),U.map.depthTexture=new ii(s.x,s.y,Tn)),U.map.depthTexture.name=Z.name+".shadowMap",U.map.depthTexture.format=Nn,this.type===Hi?(U.map.depthTexture.compareFunction=$?Sc:wc,U.map.depthTexture.minFilter=Zt,U.map.depthTexture.magFilter=Zt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Mt,U.map.depthTexture.magFilter=Mt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let re=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();Z.isPointLight!==!0&&U.updateMatrices(Z,_);let pe=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:_.layers;for(let ve=0;ve<re;ve++){let Fe=U.getCamera(ve);if(Z.isPointLight){let Q=U.camera,ge=U.matrix,De=Z.distance||Q.far;De!==Q.far&&(Q.far=De,Q.updateProjectionMatrix()),Gr.setFromMatrixPosition(Z.matrixWorld),Q.position.copy(Gr),kc.copy(Q.position),kc.add(bb[ve]),Q.up.copy(_b[ve]),Q.lookAt(kc),Q.updateMatrixWorld(),ge.makeTranslation(-Gr.x,-Gr.y,-Gr.z),Cd.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Cd,Q.coordinateSystem,Q.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(U.map),i.clear());let Q=U.getViewport(ve);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),D.viewport(o)}n=U.getFrustum(ve),w(p,_,Fe,Z,pe,this.type)}U.isPointLightShadow!==!0&&this.type===Cs&&v(U,_),U.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(T,S,C)};function v(E,p){let _=e.update(b);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new ln(s.x,s.y,{format:Si,type:An}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(p,null,_,d,b,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(p,null,_,f,b,null)}function A(E,p,_,T){let S=null,C=_.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)S=C;else if(S=_.isPointLight===!0?l:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let D=S.uuid,L=p.uuid,F=c[D];F===void 0&&(F={},c[D]=F);let H=F[L];H===void 0&&(H=S.clone(),F[L]=H,p.addEventListener("dispose",R)),S=H}if(S.visible=p.visible,S.wireframe=p.wireframe,T===Cs?S.side=p.shadowSide!==null?p.shadowSide:p.side:S.side=p.shadowSide!==null?p.shadowSide:u[p.side],S.alphaMap=p.alphaMap,S.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,S.map=p.map,S.clipShadows=p.clipShadows,S.clippingPlanes=p.clippingPlanes,S.clipIntersection=p.clipIntersection,S.displacementMap=p.displacementMap,S.displacementScale=p.displacementScale,S.displacementBias=p.displacementBias,S.wireframeLinewidth=p.wireframeLinewidth,S.linewidth=p.linewidth,_.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let D=i.properties.get(S);D.light=_}return S}function w(E,p,_,T,S,C){if(E.visible===!1)return;if(E.layers.test(S)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===Cs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,E.matrixWorld);let F=e.update(E),H=E.material;if(Array.isArray(H)){let Z=F.groups;for(let U=0,J=Z.length;U<J;U++){let $=Z[U],re=H[$.materialIndex];if(re&&re.visible){let pe=A(E,re,T,C);E.onBeforeShadow(i,E,p,_,F,pe,$),i.renderBufferDirect(_,null,F,pe,E,$),E.onAfterShadow(i,E,p,_,F,pe,$)}}}else if(H.visible){let Z=A(E,H,T,C);E.onBeforeShadow(i,E,p,_,F,Z,null),i.renderBufferDirect(_,null,F,Z,E,null),E.onAfterShadow(i,E,p,_,F,Z,null)}}let L=E.children;for(let F=0,H=L.length;F<H;F++)w(L[F],p,_,T,S,C)}function R(E){E.target.removeEventListener("dispose",R);for(let _ in c){let T=c[_],S=E.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}function yb(i,e){function t(){let N=!1,te=new xt,ce=null,me=new xt(0,0,0,0);return{setMask:function(Te){ce!==Te&&!N&&(i.colorMask(Te,Te,Te,Te),ce=Te)},setLocked:function(Te){N=Te},setClear:function(Te,Re,$e,he,et){et===!0&&(Te*=he,Re*=he,$e*=he),te.set(Te,Re,$e,he),me.equals(te)===!1&&(i.clearColor(Te,Re,$e,he),me.copy(te))},reset:function(){N=!1,ce=null,me.set(-1,0,0,0)}}}function n(){let N=!1,te=!1,ce=null,me=null,Te=null;return{setReversed:function(Re){if(te!==Re){let $e=e.get("EXT_clip_control");Re?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),te=Re;let he=Te;Te=null,this.setClear(he)}},getReversed:function(){return te},setTest:function(Re){Re?W(i.DEPTH_TEST):j(i.DEPTH_TEST)},setMask:function(Re){ce!==Re&&!N&&(i.depthMask(Re),ce=Re)},setFunc:function(Re){if(te&&(Re=ed[Re]),me!==Re){switch(Re){case La:i.depthFunc(i.NEVER);break;case Da:i.depthFunc(i.ALWAYS);break;case Na:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case ka:i.depthFunc(i.EQUAL);break;case Ua:i.depthFunc(i.GEQUAL);break;case za:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=Re}},setLocked:function(Re){N=Re},setClear:function(Re){Te!==Re&&(Te=Re,te&&(Re=1-Re),i.clearDepth(Re))},reset:function(){N=!1,ce=null,me=null,Te=null,te=!1}}}function s(){let N=!1,te=null,ce=null,me=null,Te=null,Re=null,$e=null,he=null,et=null;return{setTest:function(Ge){N||(Ge?W(i.STENCIL_TEST):j(i.STENCIL_TEST))},setMask:function(Ge){te!==Ge&&!N&&(i.stencilMask(Ge),te=Ge)},setFunc:function(Ge,Ce,tt){(ce!==Ge||me!==Ce||Te!==tt)&&(i.stencilFunc(Ge,Ce,tt),ce=Ge,me=Ce,Te=tt)},setOp:function(Ge,Ce,tt){(Re!==Ge||$e!==Ce||he!==tt)&&(i.stencilOp(Ge,Ce,tt),Re=Ge,$e=Ce,he=tt)},setLocked:function(Ge){N=Ge},setClear:function(Ge){et!==Ge&&(i.clearStencil(Ge),et=Ge)},reset:function(){N=!1,te=null,ce=null,me=null,Te=null,Re=null,$e=null,he=null,et=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],b=null,m=!1,x=null,v=null,A=null,w=null,R=null,E=null,p=null,_=new Je(0,0,0),T=0,S=!1,C=null,D=null,L=null,F=null,H=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,J=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec($)[1]),U=J>=1):$.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),U=J>=2);let re=null,pe={},ve=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),Q=new xt().fromArray(ve),ge=new xt().fromArray(Fe);function De(N,te,ce,me){let Te=new Uint8Array(4),Re=i.createTexture();i.bindTexture(N,Re),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<ce;$e++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(te+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return Re}let Oe={};Oe[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),Oe[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Oe[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(i.DEPTH_TEST),o.setFunc(ps),G(!1),ie(sc),W(i.CULL_FACE),P(Gi);function W(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function j(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ie(N,te){return N===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===te&&d[i.READ_FRAMEBUFFER]===te?!1:(i.bindFramebuffer(i.FRAMEBUFFER,te),d[i.DRAW_FRAMEBUFFER]=te,d[i.READ_FRAMEBUFFER]=te,!0):d[N]===te?!1:(i.bindFramebuffer(N,te),d[N]=te,!0)}function fe(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),d[N]||null}function Ee(N,te){let ce=g,me=!1;if(N){ce=f.get(te),ce===void 0&&(ce=[],f.set(te,ce));let Te=N.textures;if(ce.length!==Te.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,$e=Te.length;Re<$e;Re++)ce[Re]=i.COLOR_ATTACHMENT0+Re;ce.length=Te.length,me=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,me=!0);me&&i.drawBuffers(ce)}function ae(N){return b!==N?(i.useProgram(N),b=N,!0):!1}let V={[Vi]:i.FUNC_ADD,[Mu]:i.FUNC_SUBTRACT,[wu]:i.FUNC_REVERSE_SUBTRACT};V[Su]=i.MIN,V[Eu]=i.MAX;let ee={[Tu]:i.ZERO,[Au]:i.ONE,[Ru]:i.SRC_COLOR,[oc]:i.SRC_ALPHA,[Nu]:i.SRC_ALPHA_SATURATE,[Lu]:i.DST_COLOR,[Iu]:i.DST_ALPHA,[Cu]:i.ONE_MINUS_SRC_COLOR,[lc]:i.ONE_MINUS_SRC_ALPHA,[Du]:i.ONE_MINUS_DST_COLOR,[Pu]:i.ONE_MINUS_DST_ALPHA,[ku]:i.CONSTANT_COLOR,[Uu]:i.ONE_MINUS_CONSTANT_COLOR,[zu]:i.CONSTANT_ALPHA,[Fu]:i.ONE_MINUS_CONSTANT_ALPHA};function P(N,te,ce,me,Te,Re,$e,he,et,Ge){if(N===Gi){m===!0&&(j(i.BLEND),m=!1);return}if(m===!1&&(W(i.BLEND),m=!0),N!==yu){if(N!==x||Ge!==S){if((v!==Vi||R!==Vi)&&(i.blendEquation(i.FUNC_ADD),v=Vi,R=Vi),Ge)switch(N){case Is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ps:i.blendFunc(i.ONE,i.ONE);break;case rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ac:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qe("WebGLState: Invalid blending: ",N);break}else switch(N){case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rc:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ac:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",N);break}A=null,w=null,E=null,p=null,_.set(0,0,0),T=0,x=N,S=Ge}return}Te=Te||te,Re=Re||ce,$e=$e||me,(te!==v||Te!==R)&&(i.blendEquationSeparate(V[te],V[Te]),v=te,R=Te),(ce!==A||me!==w||Re!==E||$e!==p)&&(i.blendFuncSeparate(ee[ce],ee[me],ee[Re],ee[$e]),A=ce,w=me,E=Re,p=$e),(he.equals(_)===!1||et!==T)&&(i.blendColor(he.r,he.g,he.b,et),_.copy(he),T=et),x=N,S=!1}function B(N,te){N.side===mn?j(i.CULL_FACE):W(i.CULL_FACE);let ce=N.side===zt;te&&(ce=!ce),G(ce),N.blending===Is&&N.transparent===!1?P(Gi):P(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let me=N.stencilWrite;a.setTest(me),me&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ne(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):j(i.SAMPLE_ALPHA_TO_COVERAGE)}function G(N){C!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),C=N)}function ie(N){N!==bu?(W(i.CULL_FACE),N!==D&&(N===sc?i.cullFace(i.BACK):N===_u?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):j(i.CULL_FACE),D=N}function ue(N){N!==L&&(U&&i.lineWidth(N),L=N)}function Ne(N,te,ce){N?(W(i.POLYGON_OFFSET_FILL),(F!==te||H!==ce)&&(F=te,H=ce,o.getReversed()&&(te=-te,ce=-ce),i.polygonOffset(te,ce))):j(i.POLYGON_OFFSET_FILL)}function xe(N){N?W(i.SCISSOR_TEST):j(i.SCISSOR_TEST)}function Ae(N){N===void 0&&(N=i.TEXTURE0+Z-1),re!==N&&(i.activeTexture(N),re=N)}function k(N,te,ce){ce===void 0&&(re===null?ce=i.TEXTURE0+Z-1:ce=re);let me=pe[ce];me===void 0&&(me={type:void 0,texture:void 0},pe[ce]=me),(me.type!==N||me.texture!==te)&&(re!==ce&&(i.activeTexture(ce),re=ce),i.bindTexture(N,te||Oe[N]),me.type=N,me.texture=te)}function dt(){let N=pe[re];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function He(){try{i.compressedTexImage2D(...arguments)}catch(N){qe("WebGLState:",N)}}function Qe(){try{i.compressedTexImage3D(...arguments)}catch(N){qe("WebGLState:",N)}}function de(){try{i.texSubImage2D(...arguments)}catch(N){qe("WebGLState:",N)}}function pt(){try{i.texSubImage3D(...arguments)}catch(N){qe("WebGLState:",N)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(N){qe("WebGLState:",N)}}function Xe(){try{i.compressedTexSubImage3D(...arguments)}catch(N){qe("WebGLState:",N)}}function I(){try{i.texStorage2D(...arguments)}catch(N){qe("WebGLState:",N)}}function y(){try{i.texStorage3D(...arguments)}catch(N){qe("WebGLState:",N)}}function q(){try{i.texImage2D(...arguments)}catch(N){qe("WebGLState:",N)}}function le(){try{i.texImage3D(...arguments)}catch(N){qe("WebGLState:",N)}}function oe(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function _e(N,te){u[N]!==te&&(i.pixelStorei(N,te),u[N]=te)}function Me(N){Q.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Q.copy(N))}function ne(N){ge.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ge.copy(N))}function se(N,te){let ce=c.get(te);ce===void 0&&(ce=new WeakMap,c.set(te,ce));let me=ce.get(N);me===void 0&&(me=i.getUniformBlockIndex(te,N.name),i.uniformBlockBinding(te,me,me),ce.set(N,me))}function ye(N,te,ce){let Te=c.get(te).get(N);l[Te]!==ce&&(i.bindBufferBase(i.UNIFORM_BUFFER,Te,ce),l[Te]=ce)}function ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},re=null,pe={},d={},l={},f=new WeakMap,g=[],b=null,m=!1,x=null,v=null,A=null,w=null,R=null,E=null,p=null,_=new Je(0,0,0),T=0,S=!1,C=null,D=null,L=null,F=null,H=null,Q.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:W,disable:j,bindFramebuffer:Ie,getBoundFramebuffer:fe,drawBuffers:Ee,useProgram:ae,setBlending:P,setMaterial:B,setFlipSided:G,setCullFace:ie,setLineWidth:ue,setPolygonOffset:Ne,setScissorTest:xe,activeTexture:Ae,bindTexture:k,unbindTexture:dt,compressedTexImage2D:He,compressedTexImage3D:Qe,texImage2D:q,texImage3D:le,pixelStorei:_e,getParameter:oe,updateUBOMapping:se,uniformBlockBinding:ye,texStorage2D:I,texStorage3D:y,texSubImage2D:de,texSubImage3D:pt,compressedTexSubImage2D:We,compressedTexSubImage3D:Xe,scissor:Me,viewport:ne,reset:ke}}function Mb(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,b=new FinalizationRegistry(I=>g.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,y){return m?new OffscreenCanvas(I,y):nr("canvas")}function v(I,y,q){let le=1,oe=Xe(I);if((oe.width>q||oe.height>q)&&(le=q/Math.max(oe.width,oe.height)),le<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let _e=Math.floor(le*oe.width),Me=Math.floor(le*oe.height);d===void 0&&(d=x(_e,Me));let ne=y?x(_e,Me):d;return ne.width=_e,ne.height=Me,ne.getContext("2d").drawImage(I,0,0,_e,Me),Ze("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+_e+"x"+Me+")."),ne}else return"data"in I&&Ze("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),I;return I}function A(I){return I.type===un&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function w(I){i.generateMipmap(I)}function R(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(I,y,q,le,oe,_e=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Me;le&&(Me=e.get("EXT_texture_norm16"),Me||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=y;if(y===i.RED&&(q===i.FLOAT&&(ne=i.R32F),q===i.HALF_FLOAT&&(ne=i.R16F),q===i.UNSIGNED_BYTE&&(ne=i.R8),q===i.UNSIGNED_SHORT&&Me&&(ne=Me.R16_EXT),q===i.SHORT&&Me&&(ne=Me.R16_SNORM_EXT)),y===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ne=i.R8UI),q===i.UNSIGNED_SHORT&&(ne=i.R16UI),q===i.UNSIGNED_INT&&(ne=i.R32UI),q===i.BYTE&&(ne=i.R8I),q===i.SHORT&&(ne=i.R16I),q===i.INT&&(ne=i.R32I)),y===i.RG&&(q===i.FLOAT&&(ne=i.RG32F),q===i.HALF_FLOAT&&(ne=i.RG16F),q===i.UNSIGNED_BYTE&&(ne=i.RG8),q===i.UNSIGNED_SHORT&&Me&&(ne=Me.RG16_EXT),q===i.SHORT&&Me&&(ne=Me.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ne=i.RG8UI),q===i.UNSIGNED_SHORT&&(ne=i.RG16UI),q===i.UNSIGNED_INT&&(ne=i.RG32UI),q===i.BYTE&&(ne=i.RG8I),q===i.SHORT&&(ne=i.RG16I),q===i.INT&&(ne=i.RG32I)),y===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),q===i.UNSIGNED_INT&&(ne=i.RGB32UI),q===i.BYTE&&(ne=i.RGB8I),q===i.SHORT&&(ne=i.RGB16I),q===i.INT&&(ne=i.RGB32I)),y===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),q===i.UNSIGNED_INT&&(ne=i.RGBA32UI),q===i.BYTE&&(ne=i.RGBA8I),q===i.SHORT&&(ne=i.RGBA16I),q===i.INT&&(ne=i.RGBA32I)),y===i.RGB&&(q===i.UNSIGNED_SHORT&&Me&&(ne=Me.RGB16_EXT),q===i.SHORT&&Me&&(ne=Me.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),y===i.RGBA){let se=_e?tr:at.getTransfer(oe);q===i.FLOAT&&(ne=i.RGBA32F),q===i.HALF_FLOAT&&(ne=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ne=se===ht?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Me&&(ne=Me.RGBA16_EXT),q===i.SHORT&&Me&&(ne=Me.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function p(I,y){let q;return I?y===null||y===Tn||y===qi?q=i.DEPTH24_STENCIL8:y===un?q=i.DEPTH32F_STENCIL8:y===Ls&&(q=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Tn||y===qi?q=i.DEPTH_COMPONENT24:y===un?q=i.DEPTH_COMPONENT32F:y===Ls&&(q=i.DEPTH_COMPONENT16),q}function _(I,y){return A(I)===!0||I.isFramebufferTexture&&I.minFilter!==Mt&&I.minFilter!==Zt?Math.log2(Math.max(y.width,y.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?y.mipmaps.length:1}function T(I){let y=new WeakRef(I);n.get(I).__ref=y,g.add(y),b.register(I,y,y)}function S(I){let y=n.get(I).__ref;y!==void 0&&(g.delete(y),b.unregister(y))}function C(I){L(I.target)}function D(I){F(I.target)}function L(I){I.removeEventListener("dispose",C),S(I),Z(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function F(I){I.removeEventListener("dispose",D),S(I),J(I)}function H(){for(let I of g){let y=I.deref();y!==void 0&&(y.isRenderTarget===!0?F(y):L(y))}g.clear(),u.clear()}function Z(I){let y=n.get(I);if(y.__webglInit===void 0)return;let q=I.source,le=f.get(q);if(le){let oe=le[y.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&U(I),Object.keys(le).length===0&&f.delete(q)}n.remove(I)}function U(I){let y=n.get(I);i.deleteTexture(y.__webglTexture);let q=I.source,le=f.get(q);delete le[y.__cacheKey],o.memory.textures--}function J(I){let y=n.get(I);y.__depthDisposeCallback&&y.__depthDisposeCallback();let q=I.depthTexture;if(q&&q.renderTarget===I&&L(q),I.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(y.__webglFramebuffer[oe]))for(let _e=0;_e<y.__webglFramebuffer[oe].length;_e++)i.deleteFramebuffer(y.__webglFramebuffer[oe][_e]);else i.deleteFramebuffer(y.__webglFramebuffer[oe]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[oe])}else{if(Array.isArray(y.__webglFramebuffer))for(let oe=0;oe<y.__webglFramebuffer.length;oe++)i.deleteFramebuffer(y.__webglFramebuffer[oe]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let oe=0;oe<y.__webglColorRenderbuffer.length;oe++)y.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[oe]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let le=I.textures;for(let oe=0,_e=le.length;oe<_e;oe++){let Me=n.get(le[oe]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),o.memory.textures--),n.remove(le[oe])}n.remove(I)}let $=0;function re(){$=0}function pe(){return $}function ve(I){$=I}function Fe(){let I=$;return I>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,I}function Q(I){let y=[];return y.push(I.wrapS),y.push(I.wrapT),y.push(I.wrapR||0),y.push(I.magFilter),y.push(I.minFilter),y.push(I.anisotropy),y.push(I.internalFormat),y.push(I.format),y.push(I.type),y.push(I.generateMipmaps),y.push(I.mipmapsAutoUpdate),y.push(I.premultiplyAlpha),y.push(I.flipY),y.push(I.unpackAlignment),y.push(I.colorSpace),y.join()}function ge(I,y){let q=n.get(I);if(I.isVideoTexture&&pt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){let le=I.image;if(le===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{P(q,I,y);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+y)}function De(I,y){let q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){P(q,I,y);return}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+y)}function Oe(I,y){let q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){P(q,I,y);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+y)}function W(I,y){let q=n.get(I);if(I.version>0&&q.__version!==I.version){B(q,I,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+y)}let j={[ki]:i.REPEAT,[Dn]:i.CLAMP_TO_EDGE,[Oa]:i.MIRRORED_REPEAT},Ie={[Mt]:i.NEAREST,[fo]:i.NEAREST_MIPMAP_NEAREST,[gc]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[Hu]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},fe={[qu]:i.NEVER,[Ec]:i.ALWAYS,[Xu]:i.LESS,[wc]:i.LEQUAL,[$u]:i.EQUAL,[Sc]:i.GEQUAL,[Zu]:i.GREATER,[Yu]:i.NOTEQUAL};function Ee(I,y){let q=y.magFilter,le=y.minFilter;if(y.type===un&&y.format!==Nn&&y.format!==Gn&&e.has("OES_texture_float_linear")===!1&&((q!==Mt||le!==Mt&&le!==fo)&&pn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Mt,le=le!==Mt&&le!==Zt&&y.mipmaps.length>0?fo:Mt),i.texParameteri(I,i.TEXTURE_WRAP_S,j[y.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,j[y.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,j[y.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ie[q]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ie[le]),y.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,fe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Mt||y.minFilter!==gc&&y.minFilter!==Wi||y.type===un&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ae(I,y){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,y.addEventListener("dispose",C),T(y));let le=y.source,oe=f.get(le);oe===void 0&&(oe={},f.set(le,oe));let _e=Q(y);if(_e!==I.__cacheKey){oe[_e]===void 0&&(oe[_e]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),oe[_e].usedTimes++;let Me=oe[I.__cacheKey];Me!==void 0&&(oe[I.__cacheKey].usedTimes--,Me.usedTimes===0&&U(y)),I.__cacheKey=_e,I.__webglTexture=oe[_e].texture}return q}function V(I,y,q){return Math.floor(Math.floor(I/q)/y)}function ee(I,y,q,le){let _e=I.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,q,le,y.data);else{_e.sort((ke,N)=>ke.start-N.start);let Me=0;for(let ke=1;ke<_e.length;ke++){let N=_e[Me],te=_e[ke],ce=N.start+N.count,me=V(te.start,y.width,4),Te=V(N.start,y.width,4);te.start<=ce+1&&me===Te&&V(te.start+te.count-1,y.width,4)===me?N.count=Math.max(N.count,te.start+te.count-N.start):(++Me,_e[Me]=te)}_e.length=Me+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ke=0,N=_e.length;ke<N;ke++){let te=_e[ke],ce=Math.floor(te.start/4),me=Math.ceil(te.count/4),Te=ce%y.width,Re=Math.floor(ce/y.width),$e=me,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,Te,Re,$e,he,q,le,y.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function P(I,y,q){let le=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(le=i.TEXTURE_3D);let oe=ae(I,y),_e=y.source;t.bindTexture(le,I.__webglTexture,i.TEXTURE0+q);let Me=n.get(_e);if(_e.version!==Me.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let he=at.getPrimaries(at.workingColorSpace),et=y.colorSpace===Cn?null:at.getPrimaries(y.colorSpace),Ge=y.colorSpace===Cn||he===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let se=v(y.image,!1,s.maxTextureSize);se=We(y,se);let ye=r.convert(y.format,y.colorSpace),ke=r.convert(y.type),N=E(y.internalFormat,ye,ke,y.normalized,y.colorSpace,y.isVideoTexture);Ee(le,y);let te,ce=y.mipmaps,me=y.isVideoTexture!==!0,Te=Me.__version===void 0||oe===!0,Re=_e.dataReady,$e=_(y,se);if(y.isDepthTexture)N=p(y.format===Gn,y.type),Te&&(me?t.texStorage2D(i.TEXTURE_2D,1,N,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,N,se.width,se.height,0,ye,ke,null));else if(y.isDataTexture)if(ce.length>0){me&&Te&&t.texStorage2D(i.TEXTURE_2D,$e,N,ce[0].width,ce[0].height);for(let he=0,et=ce.length;he<et;he++)te=ce[he],me?Re&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,te.width,te.height,ye,ke,te.data):t.texImage2D(i.TEXTURE_2D,he,N,te.width,te.height,0,ye,ke,te.data);y.generateMipmaps=!1}else me?(Te&&t.texStorage2D(i.TEXTURE_2D,$e,N,se.width,se.height),Re&&ee(y,se,ye,ke)):t.texImage2D(i.TEXTURE_2D,0,N,se.width,se.height,0,ye,ke,se.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){me&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,N,ce[0].width,ce[0].height,se.depth);for(let he=0,et=ce.length;he<et;he++)if(te=ce[he],y.format!==Rn)if(ye!==null)if(me){if(Re)if(y.layerUpdates.size>0){let Ge=Dc(te.width,te.height,y.format,y.type);for(let Ce of y.layerUpdates){let tt=te.data.subarray(Ce*Ge/te.data.BYTES_PER_ELEMENT,(Ce+1)*Ge/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Ce,te.width,te.height,1,ye,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,te.width,te.height,se.depth,ye,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,N,te.width,te.height,se.depth,0,te.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,te.width,te.height,se.depth,ye,ke,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,N,te.width,te.height,se.depth,0,ye,ke,te.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{me&&Te&&t.texStorage2D(i.TEXTURE_2D,$e,N,ce[0].width,ce[0].height);for(let he=0,et=ce.length;he<et;he++)te=ce[he],y.format!==Rn?ye!==null?me?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,te.width,te.height,ye,te.data):t.compressedTexImage2D(i.TEXTURE_2D,he,N,te.width,te.height,0,te.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Re&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,te.width,te.height,ye,ke,te.data):t.texImage2D(i.TEXTURE_2D,he,N,te.width,te.height,0,ye,ke,te.data)}else if(y.isDataArrayTexture)if(me){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,N,se.width,se.height,se.depth),Re)if(y.layerUpdates.size>0){let he=Dc(se.width,se.height,y.format,y.type);for(let et of y.layerUpdates){let Ge=se.data.subarray(et*he/se.data.BYTES_PER_ELEMENT,(et+1)*he/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,se.width,se.height,1,ye,ke,Ge)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ye,ke,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,se.width,se.height,se.depth,0,ye,ke,se.data);else if(y.isData3DTexture)me?(Te&&t.texStorage3D(i.TEXTURE_3D,$e,N,se.width,se.height,se.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ye,ke,se.data)):t.texImage3D(i.TEXTURE_3D,0,N,se.width,se.height,se.depth,0,ye,ke,se.data);else if(y.isFramebufferTexture){if(Te)if(me)t.texStorage2D(i.TEXTURE_2D,$e,N,se.width,se.height);else{let he=se.width,et=se.height;for(let Ge=0;Ge<$e;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,N,he,et,0,ye,ke,null),he>>=1,et>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let he=i.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==he){he.appendChild(se),u.add(y),he.onpaint=tt=>{let Et=tt.changedElements;for(let xn of u)Et.includes(xn.image)&&(xn.needsUpdate=!0)},he.requestPaint();return}let et;try{et=he.getElementImageDefaultSize(se)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;he.requestPaint();return}let Ge=Math.ceil(et.width),Ce=Math.ceil(et.height);if(Ge===0||Ce===0)return;(Te||I.__width!==Ge||I.__height!==Ce)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ge,Ce,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Ge,I.__height=Ce),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,se,{width:Ge,height:Ce}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ce.length>0){if(me&&Te){let he=Xe(ce[0]);t.texStorage2D(i.TEXTURE_2D,$e,N,he.width,he.height)}for(let he=0,et=ce.length;he<et;he++)te=ce[he],me?Re&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ye,ke,te):t.texImage2D(i.TEXTURE_2D,he,N,ye,ke,te);y.generateMipmaps=!1}else if(me){if(Te){let he=Xe(se);t.texStorage2D(i.TEXTURE_2D,$e,N,he.width,he.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,ke,se)}else t.texImage2D(i.TEXTURE_2D,0,N,ye,ke,se);A(y)&&y.mipmapsAutoUpdate===!0&&w(le),Me.__version=_e.version,y.onUpdate&&y.onUpdate(y)}I.__version=y.version}function B(I,y,q){if(y.image.length!==6)return;let le=ae(I,y),oe=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+q);let _e=n.get(oe);if(oe.version!==_e.__version||le===!0){t.activeTexture(i.TEXTURE0+q);let Me=at.getPrimaries(at.workingColorSpace),ne=y.colorSpace===Cn?null:at.getPrimaries(y.colorSpace),se=y.colorSpace===Cn||Me===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ye=y.isCompressedTexture||y.image[0].isCompressedTexture,ke=y.image[0]&&y.image[0].isDataTexture,N=[];for(let Ce=0;Ce<6;Ce++)!ye&&!ke?N[Ce]=v(y.image[Ce],!0,s.maxCubemapSize):N[Ce]=ke?y.image[Ce].image:y.image[Ce],N[Ce]=We(y,N[Ce]);let te=N[0],ce=r.convert(y.format,y.colorSpace),me=r.convert(y.type),Te=E(y.internalFormat,ce,me,y.normalized,y.colorSpace),Re=y.isVideoTexture!==!0,$e=_e.__version===void 0||le===!0,he=oe.dataReady,et=_(y,te);Ee(i.TEXTURE_CUBE_MAP,y);let Ge;if(y.isDepthTexture){if(Te=p(y.format===Gn,y.type),$e)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Te,te.width,te.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Te,te.width,te.height,0,ce,me,null)}else if(ye){Re&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,et,Te,te.width,te.height);for(let Ce=0;Ce<6;Ce++){Ge=N[Ce].mipmaps;for(let tt=0;tt<Ge.length;tt++){let Et=Ge[tt];y.format!==Rn?ce!==null?Re?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,tt,0,0,Et.width,Et.height,ce,Et.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,tt,Te,Et.width,Et.height,0,Et.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,tt,0,0,Et.width,Et.height,ce,me,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,tt,Te,Et.width,Et.height,0,ce,me,Et.data)}}}else{if(Ge=y.mipmaps,Re&&$e){Ge.length>0&&et++;let Ce=Xe(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,et,Te,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(ke){Re?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,N[Ce].width,N[Ce].height,ce,me,N[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Te,N[Ce].width,N[Ce].height,0,ce,me,N[Ce].data);for(let tt=0;tt<Ge.length;tt++){let xn=Ge[tt].image[Ce].image;Re?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,tt+1,0,0,xn.width,xn.height,ce,me,xn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,tt+1,Te,xn.width,xn.height,0,ce,me,xn.data)}}else{Re?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ce,me,N[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Te,ce,me,N[Ce]);for(let tt=0;tt<Ge.length;tt++){let Et=Ge[tt];Re?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,tt+1,0,0,ce,me,Et.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,tt+1,Te,ce,me,Et.image[Ce])}}}A(y)&&y.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),_e.__version=oe.version,y.onUpdate&&y.onUpdate(y)}I.__version=y.version}function G(I,y,q,le,oe,_e){let Me=r.convert(q.format,q.colorSpace),ne=r.convert(q.type),se=E(q.internalFormat,Me,ne,q.normalized,q.colorSpace),ye=n.get(y),ke=n.get(q);if(ke.__renderTarget=y,!ye.__hasExternalTextures){let N=Math.max(1,y.width>>_e),te=Math.max(1,y.height>>_e);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,_e,se,N,te,y.depth,0,Me,ne,null):t.texImage2D(oe,_e,se,N,te,0,Me,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),de(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,oe,ke.__webglTexture,0,Qe(y)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,oe,ke.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(I,y,q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),y.depthBuffer){let le=y.depthTexture,oe=le&&le.isDepthTexture?le.type:null,_e=p(y.stencilBuffer,oe),Me=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(y),_e,y.width,y.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(y),_e,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,_e,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,I)}else{let le=y.textures;for(let oe=0;oe<le.length;oe++){let _e=le[oe],Me=r.convert(_e.format,_e.colorSpace),ne=r.convert(_e.type),se=E(_e.internalFormat,Me,ne,_e.normalized,_e.colorSpace);de(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(y),se,y.width,y.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(y),se,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,se,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(I,y,q){let le=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=n.get(y.depthTexture);oe.__renderTarget=y;let _e=le?y.depthTexture.image[0]:y.depthTexture.image;(!oe.__webglTexture||_e.width!==y.width||_e.height!==y.height)&&(_e.width=y.width,_e.height=y.height,y.depthTexture.needsUpdate=!0),le?W(y.depthTexture,0):ge(y.depthTexture,0);let Me=oe.__webglTexture,ne=Qe(y),se=le?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,ye=y.depthTexture.format===Gn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Nn)de(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,se,Me,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,ye,se,Me,0);else if(y.depthTexture.format===Gn)de(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,se,Me,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,ye,se,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ne(I){let y=n.get(I),q=I.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==I.depthTexture){let le=I.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),le){let oe=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,le.removeEventListener("dispose",oe)};le.addEventListener("dispose",oe),y.__depthDisposeCallback=oe}y.__boundDepthTexture=le}if(I.depthTexture&&!y.__autoAllocateDepthBuffer)if(q)for(let le=0;le<6;le++)ue(y.__webglFramebuffer[le],I,le);else I.texture.mipmaps.length>0?ue(y.__webglFramebuffer[0],I,0):ue(y.__webglFramebuffer,I,0);else if(q){y.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[le]),y.__webglDepthbuffer[le]===void 0)y.__webglDepthbuffer[le]=i.createRenderbuffer(),ie(y.__webglDepthbuffer[le],I,!1);else{let oe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=y.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,_e)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ie(y.__webglDepthbuffer,I,!1);else{let oe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(I,y,q){let le=n.get(I);y!==void 0&&G(le.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Ne(I)}function Ae(I){let y=I.texture,q=n.get(I),le=n.get(y);I.addEventListener("dispose",D),T(I);let oe=I.textures,_e=I.isWebGLCubeRenderTarget===!0,Me=oe.length>1;if(Me||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=y.version,o.memory.textures++),_e){q.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(y.mipmaps.length>0){q.__webglFramebuffer[ne]=[];for(let se=0;se<y.mipmaps.length;se++)q.__webglFramebuffer[ne][se]=i.createFramebuffer()}else q.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(y.mipmaps.length>0){q.__webglFramebuffer=[];for(let ne=0;ne<y.mipmaps.length;ne++)q.__webglFramebuffer[ne]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Me)for(let ne=0,se=oe.length;ne<se;ne++){let ye=n.get(oe[ne]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&de(I)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ne=0;ne<oe.length;ne++){let se=oe[ne];q.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ne]);let ye=r.convert(se.format,se.colorSpace),ke=r.convert(se.type),N=E(se.internalFormat,ye,ke,se.normalized,se.colorSpace,I.isXRRenderTarget===!0),te=Qe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,N,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,q.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),Ee(i.TEXTURE_CUBE_MAP,y);for(let ne=0;ne<6;ne++)if(y.mipmaps.length>0)for(let se=0;se<y.mipmaps.length;se++)G(q.__webglFramebuffer[ne][se],I,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,se);else G(q.__webglFramebuffer[ne],I,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);A(y)?w(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let ne=0,se=oe.length;ne<se;ne++){let ye=oe[ne],ke=n.get(ye),N=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,ke.__webglTexture),Ee(N,ye),G(q.__webglFramebuffer,I,ye,i.COLOR_ATTACHMENT0+ne,N,0),A(ye)&&w(N)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ne=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,le.__webglTexture),Ee(ne,y),y.mipmaps.length>0)for(let se=0;se<y.mipmaps.length;se++)G(q.__webglFramebuffer[se],I,y,i.COLOR_ATTACHMENT0,ne,se);else G(q.__webglFramebuffer,I,y,i.COLOR_ATTACHMENT0,ne,0);A(y)?w(ne):y.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Ne(I)}function k(I){let y=I.textures;for(let q=0,le=y.length;q<le;q++){let oe=y[q];if(A(oe)&&oe.mipmapsAutoUpdate===!0){let _e=R(I),Me=n.get(oe).__webglTexture;t.bindTexture(_e,Me),w(_e),t.unbindTexture()}}}let dt=[];function He(I){if(I.samples>0){if(de(I)===!1){let y=I.textures,q=I.width,le=I.height,oe=i.COLOR_BUFFER_BIT,_e=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(I),ne=y.length>1;if(ne)for(let ye=0;ye<y.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ye=0;ye<y.length;ye++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ye]);let ke=n.get(y[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ke,0)}i.blitFramebuffer(0,0,q,le,0,0,q,le,oe,i.NEAREST),l===!0&&(dt.length=0,dt.push(i.COLOR_ATTACHMENT0+ye),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&dt.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let ye=0;ye<y.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ye]);let ke=n.get(y[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let y=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Qe(I){return Math.min(s.maxSamples,I.samples)}function de(I){let y=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function pt(I){let y=o.render.frame;h.get(I)!==y&&(h.set(I,y),I.update())}function We(I,y){let q=I.colorSpace,le=I.format,oe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==er&&q!==Cn&&(at.getTransfer(q)===ht?(le!==Rn||oe!==en)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",q)),y}function Xe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Fe,this.resetTextureUnits=re,this.getTextureUnits=pe,this.setTextureUnits=ve,this.setTexture2D=ge,this.setTexture2DArray=De,this.setTexture3D=Oe,this.setTextureCube=W,this.rebindTextures=xe,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=G,this.useMultisampledRTT=de,this.dispose=H}function wb(i,e){function t(n,s=Cn){let r,o=at.getTransfer(s);if(n===en)return i.UNSIGNED_BYTE;if(n===mo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===go)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xc)return i.BYTE;if(n===bc)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===po)return i.INT;if(n===Tn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===An)return i.HALF_FLOAT;if(n===yc)return i.ALPHA;if(n===Mc)return i.RGB;if(n===Rn)return i.RGBA;if(n===Nn)return i.DEPTH_COMPONENT;if(n===Gn)return i.DEPTH_STENCIL;if(n===xo)return i.RED;if(n===bo)return i.RED_INTEGER;if(n===Si)return i.RG;if(n===_o)return i.RG_INTEGER;if(n===vo)return i.RGBA_INTEGER;if(n===kr||n===Ur||n===zr||n===Fr)if(o===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yo||n===Mo||n===wo||n===So)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Eo||n===To||n===Ao||n===Ro||n===Co||n===Or||n===Io)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Eo||n===To)return o===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ao)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ro)return r.COMPRESSED_R11_EAC;if(n===Co)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Or)return r.COMPRESSED_RG11_EAC;if(n===Io)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Po||n===Lo||n===Do||n===No||n===ko||n===Uo||n===zo||n===Fo||n===Oo||n===Bo||n===Ho||n===Go||n===Vo||n===Wo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Po)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lo)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Do)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===No)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ko)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uo)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zo)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fo)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oo)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bo)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ho)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Go)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vo)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wo)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qo||n===Xo||n===$o)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===qo)return o===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zo||n===Yo||n===Br||n===Jo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Br)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Sb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Eb=`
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

}`,Vc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new dr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Bn({vertexShader:Sb,fragmentShader:Eb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new Jt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wc=class extends kn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,b=typeof XRWebGLBinding<"u",m=new Vc,x={},v=t.getContextAttributes(),A=null,w=null,R=[],E=[],p=new be,_=null,T=null,S=new Vt;S.viewport=new xt;let C=new Vt;C.viewport=new xt;let D=[S,C],L=new ho,F=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ge=R[Q];return ge===void 0&&(ge=new _s,R[Q]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(Q){let ge=R[Q];return ge===void 0&&(ge=new _s,R[Q]=ge),ge.getGripSpace()},this.getHand=function(Q){let ge=R[Q];return ge===void 0&&(ge=new _s,R[Q]=ge),ge.getHandSpace()};function Z(Q){let ge=E.indexOf(Q.inputSource);if(ge===-1)return;let De=R[ge];De!==void 0&&(De.update(Q.inputSource,Q.frame,c||o),De.dispatchEvent({type:Q.type,data:Q.inputSource}))}function U(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",J);for(let Q=0;Q<R.length;Q++){let ge=E[Q];ge!==null&&(E[Q]=null,R[Q].disconnect(ge))}F=null,H=null,m.reset();for(let Q in x)delete x[Q];if(e.setRenderTarget(A),f=null,d=null,u=null,s=null,w=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(p.width,p.height,!1),T!==null){let Q=T.camera;Q.fov=T.fov,Q.zoom=T.zoom,Q.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",U),s.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(p),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,Oe=null,W=null;v.depth&&(W=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=v.stencil?Gn:Nn,Oe=v.stencil?qi:Tn);let j={colorFormat:t.RGBA8,depthFormat:W,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(j),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new ln(d.textureWidth,d.textureHeight,{format:Rn,type:en,depthTexture:new ii(d.textureWidth,d.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let De={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new ln(f.framebufferWidth,f.framebufferHeight,{format:Rn,type:en,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(Q){for(let ge=0;ge<Q.removed.length;ge++){let De=Q.removed[ge],Oe=E.indexOf(De);Oe>=0&&(E[Oe]=null,R[Oe].disconnect(De))}for(let ge=0;ge<Q.added.length;ge++){let De=Q.added[ge],Oe=E.indexOf(De);if(Oe===-1){for(let j=0;j<R.length;j++)if(j>=E.length){E.push(De),Oe=j;break}else if(E[j]===null){E[j]=De,Oe=j;break}if(Oe===-1)break}let W=R[Oe];W&&W.connect(De)}}function $(Q,ge){ge===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ge.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ge=Q.near,De=Q.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(De=m.depthFar)),L.near=C.near=S.near=ge,L.far=C.far=S.far=De,(F!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,H=L.far),L.layers.mask=Q.layers.mask|6,S.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;let Oe=Q.parent,W=L.cameras;$(L,Oe);for(let j=0;j<W.length;j++)$(W[j],Oe);L.projectionMatrix.copy(S.projectionMatrix),L.projectionMatrixInverse.copy(S.projectionMatrixInverse),T===null&&Q.isPerspectiveCamera&&(T={camera:Q,fov:Q.fov,zoom:Q.zoom}),re(Q,L,Oe)};function re(Q,ge,De){De===null?Q.matrix.copy(ge.matrixWorld):(Q.matrix.copy(De.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ge.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ge.projectionMatrix),Q.projectionMatrixInverse.copy(ge.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ha*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Q){return x[Q]};let pe=null;function ve(Q,ge){if(h=ge.getViewerPose(c||o),g=ge,h!==null){let De=h.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let Oe=!1;De.length!==L.cameras.length&&(L.cameras.length=0,Oe=!0);for(let fe=0;fe<De.length;fe++){let Ee=De[fe],ae=null;if(f!==null)ae=f.getViewport(Ee);else{let ee=u.getViewSubImage(d,Ee);ae=ee.viewport,fe===0&&(e.setRenderTargetTextures(w,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(w))}let V=D[fe];V===void 0&&(V=new Vt,V.layers.enable(fe),V.viewport=new xt,D[fe]=V),V.matrix.fromArray(Ee.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(Ee.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(ae.x,ae.y,ae.width,ae.height),fe===0&&(L.matrix.copy(V.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Oe===!0&&L.cameras.push(V)}let W=s.enabledFeatures;if(W&&W.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let fe=u.getDepthInformation(De[0]);fe&&fe.isValid&&fe.texture&&m.init(fe,s.renderState)}if(W&&W.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let fe=0;fe<De.length;fe++){let Ee=De[fe].camera;if(Ee){let ae=x[Ee];ae||(ae=new dr,x[Ee]=ae);let V=u.getCameraImage(Ee);ae.sourceTexture=V}}}}for(let De=0;De<R.length;De++){let Oe=E[De],W=R[De];Oe!==null&&W!==void 0&&W.update(Oe,ge,c||o)}pe&&pe(Q,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),g=null}let Fe=new Id;Fe.setAnimationLoop(ve),this.setAnimationLoop=function(Q){pe=Q},this.dispose=function(){}}},Tb=new ut,Bd=new Ke;Bd.set(-1,0,0,0,1,0,0,0,1);function Ab(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Ic(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,v,A,w){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&f(m,x,w)):x.isMeshMatcapMaterial?(r(m,x),g(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),b(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,v,A):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===zt&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===zt&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let v=e.get(x),A=v.envMap,w=v.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Tb.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Bd),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,v,A){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=A*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,v){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===zt&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function b(m,x){let v=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rb(i,e,t,n){let s={},r={};function o(v,A){let w=A.program;n.uniformBlockBinding(v,w,s[v.id])}function a(v,A){let w=s[v.id];w===void 0&&(g(v),w=l(v),s[v.id]=w,v.addEventListener("dispose",m));let R=A.program;n.updateUBOMapping(v,R);let E=e.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){let A=i.createBuffer(),w=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,w,R),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(v){let A=s[v.id],w=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let E=0,p=w.length;E<p;E++){let _=w[E];if(Array.isArray(_))for(let T=0,S=_.length;T<S;T++)h(_[T],E,T,R);else h(_,E,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,A,w,R){if(d(v,A,w,R)===!0){let E=v.__offset,p=v.value;if(Array.isArray(p)){let _=0;for(let T=0;T<p.length;T++){let S=p[T],C=b(S,!0);u(S,v.__data,_),_+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,v.__data)}}function u(v,A,w){typeof v=="number"||typeof v=="boolean"?A[w]=v:v.isMatrix3?(A[w]=v.elements[0],A[w+1]=v.elements[1],A[w+2]=v.elements[2],A[w+3]=0,A[w+4]=v.elements[3],A[w+5]=v.elements[4],A[w+6]=v.elements[5],A[w+7]=0,A[w+8]=v.elements[6],A[w+9]=v.elements[7],A[w+10]=v.elements[8],A[w+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-w),w):v.toArray(A,w)}function d(v,A,w,R){let E=v.value,p=A+"_"+w;if(Array.isArray(E)){R[p]===void 0&&(R[p]=[]);let _=R[p],T=!1;for(let S=0;S<E.length;S++)f(E[S],_,S)===!0&&(T=!0);return T}return f(E,R,p)}function f(v,A,w){if(A[w]===void 0)return typeof v=="number"||typeof v=="boolean"?A[w]=v:ArrayBuffer.isView(v)?A[w]=v.slice():A[w]=v.clone(),!0;{let R=A[w];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return A[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function g(v){let A=v.uniforms,w=0,R=16;for(let p=0,_=A.length;p<_;p++){let T=Array.isArray(A[p])?A[p]:[A[p]];for(let S=0,C=T.length;S<C;S++){let D=T[S],L=Array.isArray(D.value)?D.value:[D.value],F=Array.isArray(A[p])||Array.isArray(D.value),H=w;for(let U=0,J=L.length;U<J;U++){let $=L[U],re=b($,F),pe=w%R,ve=pe%re.boundary,Fe=pe+ve;w+=ve,Fe!==0&&R-Fe<re.storage&&(w+=R-Fe),U===0&&(H=w),w+=re.storage}let Z=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new Z((w-H)/Float32Array.BYTES_PER_ELEMENT),D.__offset=H}}let E=w%R;return E>0&&(w+=R-E),v.__size=w,v.__cache={},this}function b(v,A){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(v){let A=v.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function x(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:x}}var Cb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vn=null;function Ib(){return Vn===null&&(Vn=new or(Cb,16,16,Si,An),Vn.name="DFG_LUT",Vn.minFilter=Zt,Vn.magFilter=Zt,Vn.wrapS=Dn,Vn.wrapT=Dn,Vn.generateMipmaps=!1,Vn.needsUpdate=!0),Vn}var nl=class{constructor(e={}){let{canvas:t=Ku(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=en}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let b=f,m=new Set([vo,_o,bo]),x=new Set([en,Tn,Ls,qi,mo,go]),v=new Uint32Array(4),A=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,E=null,p=[],_=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1,D=null,L=null,F=null,H=null;this._outputColorSpace=kt;let Z=0,U=0,J=null,$=-1,re=null,pe=new xt,ve=new xt,Fe=null,Q=new Je(0),ge=0,De=t.width,Oe=t.height,W=1,j=null,Ie=null,fe=new xt(0,0,De,Oe),Ee=new xt(0,0,De,Oe),ae=!1,V=new xi,ee=new qa,P=!1,B=!1,G=new ut,ie=new O,ue=new xt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Ae(){return J===null?W:1}let k=n;function dt(M,z){return t.getContext(M,z)}let He,Qe,de,pt,We,Xe,I,y,q,le,oe,_e,Me,ne,se,ye,ke,N,te,ce,me,Te,Re;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),k===null){let z="webgl2";if(k=dt(z,M),k===null)throw dt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(M){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),qe("WebGLRenderer: "+M.message),M}function $e(){He=new Hg(k),He.init(),me=new wb(k,He),Qe=new Ig(k,He,e,me),de=new yb(k,He),Qe.reversedDepthBuffer&&d&&de.buffers.depth.setReversed(!0),L=k.createFramebuffer(),F=k.createFramebuffer(),H=k.createFramebuffer(),pt=new Wg(k),We=new ob,Xe=new Mb(k,He,de,We,Qe,me,pt),I=new Bg(S),y=new Vp(k),Te=new Rg(k,y),q=new Gg(k,y,pt,Te),le=new Xg(k,q,y,Te,pt),N=new qg(k,Qe,Xe),se=new Pg(We),oe=new ab(S,I,He,Qe,Te,se),_e=new Ab(S,We),Me=new cb,ne=new mb(He),ke=new Ag(S,I,de,le,g,l),ye=new vb(S,le,Qe),Re=new Rb(k,pt,Qe,de),te=new Cg(k,He,pt),ce=new Vg(k,He,pt),pt.programs=oe.programs,S.capabilities=Qe,S.extensions=He,S.properties=We,S.renderLists=Me,S.shadowMap=ye,S.state=de,S.info=pt}b!==en&&(T=new Zg(b,t.width,t.height,a,s,r));let he=new Wc(S,k);this.xr=he,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let M=He.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=He.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(M){M===void 0||M===W||(W=M,this.setSize(De,Oe,!1))},this.getSize=function(M){return M.set(De,Oe)},this.setSize=function(M,z,K=!0){if(he.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}De=M,Oe=z,t.width=Math.floor(M*W),t.height=Math.floor(z*W),K===!0&&(t.style.width=M+"px",t.style.height=z+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,M,z)},this.getDrawingBufferSize=function(M){return M.set(De*W,Oe*W).floor()},this.setDrawingBufferSize=function(M,z,K){De=M,Oe=z,W=K,t.width=Math.floor(M*K),t.height=Math.floor(z*K),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,M,z)},this.setEffects=function(M){if(b===en){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let z=0;z<M.length;z++)if(M[z].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(pe)},this.getViewport=function(M){return M.copy(fe)},this.setViewport=function(M,z,K,X){M.isVector4?fe.set(M.x,M.y,M.z,M.w):fe.set(M,z,K,X),de.viewport(pe.copy(fe).multiplyScalar(Ae()).round())},this.getScissor=function(M){return M.copy(Ee)},this.setScissor=function(M,z,K,X){M.isVector4?Ee.set(M.x,M.y,M.z,M.w):Ee.set(M,z,K,X),de.scissor(ve.copy(Ee).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(M){de.setScissorTest(ae=M)},this.setOpaqueSort=function(M){j=M},this.setTransparentSort=function(M){Ie=M},this.getClearColor=function(M){return M.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(M=!0,z=!0,K=!0){let X=0;if(M){let Y=!1;if(J!==null){let we=J.texture.format;Y=m.has(we)}if(Y){let we=J.texture.type,Ue=x.has(we),Se=ke.getClearColor(),Le=ke.getClearAlpha(),Ve=Se.r,Ye=Se.g,rt=Se.b;Ue?(v[0]=Ve,v[1]=Ye,v[2]=rt,v[3]=Le,k.clearBufferuiv(k.COLOR,0,v)):(A[0]=Ve,A[1]=Ye,A[2]=rt,A[3]=Le,k.clearBufferiv(k.COLOR,0,A))}else X|=k.COLOR_BUFFER_BIT}z&&(X|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),D=M},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),T!==null&&T.dispose(),ke.dispose(),Me.dispose(),ne.dispose(),Xe.dispose(),We.dispose(),I.dispose(),le.dispose(),q.dispose(),Te.dispose(),Re.dispose(),oe.dispose(),he.dispose(),he.removeEventListener("sessionstart",ah),he.removeEventListener("sessionend",oh),Ei.stop()};function et(M){M.preventDefault(),Ac("WebGLRenderer: Context Lost."),C=!0}function Ge(){Ac("WebGLRenderer: Context Restored."),C=!1;let M=pt.autoReset,z=ye.enabled,K=ye.autoUpdate,X=ye.needsUpdate,Y=ye.type;$e(),pt.autoReset=M,ye.enabled=z,ye.autoUpdate=K,ye.needsUpdate=X,ye.type=Y}function Ce(M){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function tt(M){let z=M.target;z.removeEventListener("dispose",tt),Et(z)}function Et(M){xn(M),We.remove(M)}function xn(M){let z=We.get(M).programs;z!==void 0&&(z.forEach(function(K){oe.releaseProgram(K)}),(M.isShaderMaterial||M.isNodeMaterial)&&oe.releaseShaderCache(M))}this.renderBufferDirect=function(M,z,K,X,Y,we){z===null&&(z=Ne);let Ue=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Se=of(M,z,K,X,Y);de.setMaterial(X,Ue);let Le=K.index,Ve=1;if(X.wireframe===!0){if(Le=q.getWireframeAttribute(K),Le===void 0)return;Ve=2}let Ye=K.drawRange,rt=K.attributes.position,Be=Ye.start*Ve,st=(Ye.start+Ye.count)*Ve;we!==null&&(Be=Math.max(Be,we.start*Ve),st=Math.min(st,(we.start+we.count)*Ve)),Le!==null?(Be=Math.max(Be,0),st=Math.min(st,Le.count)):rt!=null&&(Be=Math.max(Be,0),st=Math.min(st,rt.count));let wt=st-Be;if(wt<0||wt===1/0)return;Te.setup(Y,X,Se,K,Le);let mt,ft=te;if(Le!==null&&(mt=y.get(Le),ft=ce,ft.setIndex(mt)),Y.isMesh)X.wireframe===!0?(de.setLineWidth(X.wireframeLinewidth*Ae()),ft.setMode(k.LINES)):ft.setMode(k.TRIANGLES);else if(Y.isLine){let Ft=X.linewidth;Ft===void 0&&(Ft=1),de.setLineWidth(Ft*Ae()),Y.isLineSegments?ft.setMode(k.LINES):Y.isLineLoop?ft.setMode(k.LINE_LOOP):ft.setMode(k.LINE_STRIP)}else Y.isPoints?ft.setMode(k.POINTS):Y.isSprite&&ft.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(He.get("WEBGL_multi_draw"))ft.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ft=Y._multiDrawStarts,ze=Y._multiDrawCounts,$t=Y._multiDrawCount,ct=Le?y.get(Le).bytesPerElement:1,Ti=We.get(X).currentProgram.getUniforms();for(let Ot=0;Ot<$t;Ot++)Ti.setValue(k,"_gl_DrawID",Ot),ft.render(Ft[Ot]/ct,ze[Ot])}else if(Y.isInstancedMesh)ft.renderInstances(Be,wt,Y.count);else if(K.isInstancedBufferGeometry){let Ft=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ze=Math.min(K.instanceCount,Ft);ft.renderInstances(Be,wt,ze)}else ft.render(Be,wt)};function rh(M,z,K,X){D!==null&&M.isNodeMaterial&&D.setObject(X,M),P===!0&&se.setState(M,K,!1),M.transparent===!0&&M.side===mn&&M.forceSinglePass===!1?(M.side=zt,M.needsUpdate=!0,Bs(M,z,X),M.side=Mi,M.needsUpdate=!0,Bs(M,z,X),M.side=mn):Bs(M,z,X)}this.compile=function(M,z,K=null){K===null&&(K=M),D!==null&&D.renderStart(M,z,K),E=ne.get(K),E.init(z),_.push(E),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),M!==K&&M.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),B=this.localClippingEnabled,P=se.init(this.clippingPlanes,B),P===!0&&se.setGlobalState(this.clippingPlanes,z),D!==null&&ye.render(E.state.shadowsArray,K,z);let X=new Set;return M.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let we=Y.material;if(we)if(Array.isArray(we))for(let Ue=0;Ue<we.length;Ue++){let Se=we[Ue];rh(Se,K,z,Y),X.add(Se)}else rh(we,K,z,Y),X.add(we)}),E=_.pop(),D!==null&&D.renderEnd(),X},this.compileAsync=function(M,z,K=null){let X=this.compile(M,z,K);return new Promise(Y=>{function we(){if(X.forEach(function(Ue){let Le=We.get(Ue).currentProgram;(Le===void 0||Le.isReady())&&X.delete(Ue)}),X.size===0){Y(M);return}setTimeout(we,10)}He.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let dl=null;function rf(M){dl&&dl(M)}function ah(){Ei.stop()}function oh(){Ei.start()}let Ei=new Id;Ei.setAnimationLoop(rf),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(M){dl=M,he.setAnimationLoop(M),M===null?Ei.stop():Ei.start()},he.addEventListener("sessionstart",ah),he.addEventListener("sessionend",oh),this.render=function(M,z){if(z!==void 0&&z.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(M,z);let K=he.enabled===!0&&he.isPresenting===!0,X=T!==null&&(J===null||K)&&T.begin(S,J);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(z),z=he.getCamera()),M.isScene===!0&&M.onBeforeRender(S,M,z,J),E=ne.get(M,_.length),E.init(z),E.state.textureUnits=Xe.getTextureUnits(),_.push(E),G.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?ee.setFromArrayCamera(z):V.setFromProjectionMatrix(G,fn,z.reversedDepth),B=this.localClippingEnabled,P=se.init(this.clippingPlanes,B),R=Me.get(M,p.length),R.init(),p.push(R),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Ue=S.xr.getDepthSensingMesh();Ue!==null&&fl(Ue,z,-1/0,S.sortObjects)}fl(M,z,0,S.sortObjects),R.finish(),D!==null&&D.updateLights(E.state.lightsArray),S.sortObjects===!0&&R.sort(j,Ie),xe=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,xe&&ke.addToRenderList(R,M),this.info.autoReset===!0&&this.info.reset(),P===!0&&se.beginShadows();let Y=E.state.shadowsArray;if(ye.render(Y,M,z),P===!0&&se.endShadows(),(X&&T.hasRenderPass())===!1){let Ue=R.opaque,Se=R.transmissive;if(E.setupLights(),z.isArrayCamera){let Le=z.cameras;if(Se.length>0)for(let Ve=0,Ye=Le.length;Ve<Ye;Ve++){let rt=Le[Ve];ch(Ue,Se,M,rt)}xe&&ke.render(M);for(let Ve=0,Ye=Le.length;Ve<Ye;Ve++){let rt=Le[Ve];lh(R,M,rt,rt.viewport)}}else Se.length>0&&ch(Ue,Se,M,z),xe&&ke.render(M),lh(R,M,z)}J!==null&&U===0&&(Xe.updateMultisampleRenderTarget(J),Xe.updateRenderTargetMipmap(J)),X&&T.end(S),M.isScene===!0&&M.onAfterRender(S,M,z),Te.resetDefaultState(),$=-1,re=null,_.pop(),_.length>0?(E=_[_.length-1],Xe.setTextureUnits(E.state.textureUnits),P===!0&&se.setGlobalState(S.clippingPlanes,E.state.camera)):E=null,p.pop(),p.length>0?R=p[p.length-1]:R=null,D!==null&&D.renderEnd()};function fl(M,z,K,X){if(M.visible===!1)return;if(M.layers.test(z.layers)){if(M.isGroup)K=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(z);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){let Ue=z.isArrayCamera?ee:V;if(!M.frustumCulled||M.intersectsFrustum(Ue)){X&&ue.setFromMatrixPosition(M.matrixWorld).applyMatrix4(G);let Se=le.update(M),Le=M.material;Le.visible&&R.push(M,Se,Le,K,ue.z,null,z)}}else if(M.isMesh||M.isLine||M.isPoints){let Ue=z.isArrayCamera?ee:V;if(!M.frustumCulled||M.intersectsFrustum(Ue)){let Se=le.update(M),Le=M.material;if(X&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ue.copy(M.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),ue.copy(Se.boundingSphere.center)),ue.applyMatrix4(M.matrixWorld).applyMatrix4(G)),Array.isArray(Le)){let Ve=Se.groups;for(let Ye=0,rt=Ve.length;Ye<rt;Ye++){let Be=Ve[Ye],st=Le[Be.materialIndex];st&&st.visible&&R.push(M,Se,st,K,ue.z,Be,z)}}else Le.visible&&R.push(M,Se,Le,K,ue.z,null,z)}}}let we=M.children;for(let Ue=0,Se=we.length;Ue<Se;Ue++)fl(we[Ue],z,K,X)}function lh(M,z,K,X){let{opaque:Y,transmissive:we,transparent:Ue}=M;E.setupLightsView(K),P===!0&&se.setGlobalState(S.clippingPlanes,K),X&&de.viewport(pe.copy(X)),Y.length>0&&Yr(Y,z,K),we.length>0&&Yr(we,z,K),Ue.length>0&&Yr(Ue,z,K),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function ch(M,z,K,X){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[X.id]===void 0){let Be=He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[X.id]=new ln(1,1,{generateMipmaps:!0,type:Be?An:en,minFilter:Wi,samples:Math.max(4,Qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let we=E.state.transmissionRenderTarget[X.id],Ue=X.viewport||pe;we.setSize(Ue.z*S.transmissionResolutionScale,Ue.w*S.transmissionResolutionScale);let Se=S.getRenderTarget(),Le=S.getActiveCubeFace(),Ve=S.getActiveMipmapLevel();S.setRenderTarget(we),S.getClearColor(Q),ge=S.getClearAlpha(),ge<1&&S.setClearColor(16777215,.5),S.clear(),xe&&ke.render(K);let Ye=S.toneMapping;S.toneMapping=Hn;let rt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),E.setupLightsView(X),P===!0&&se.setGlobalState(S.clippingPlanes,X),Yr(M,K,X),Xe.updateMultisampleRenderTarget(we),Xe.updateRenderTargetMipmap(we),He.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let st=0,wt=z.length;st<wt;st++){let mt=z[st],{object:ft,geometry:Ft,material:ze,group:$t}=mt;if(ze.side===mn&&ft.layers.test(X.layers)){let ct=ze.side;ze.side=zt,ze.needsUpdate=!0,hh(ft,K,X,Ft,ze,$t),ze.side=ct,ze.needsUpdate=!0,Be=!0}}Be===!0&&(Xe.updateMultisampleRenderTarget(we),Xe.updateRenderTargetMipmap(we))}S.setRenderTarget(Se,Le,Ve),S.setClearColor(Q,ge),rt!==void 0&&(X.viewport=rt),S.toneMapping=Ye}function Yr(M,z,K){let X=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,we=M.length;Y<we;Y++){let Ue=M[Y],{object:Se,geometry:Le,group:Ve}=Ue,Ye=Ue.material;Ye.allowOverride===!0&&X!==null&&(Ye=X),Se.layers.test(K.layers)&&hh(Se,z,K,Le,Ye,Ve)}}function hh(M,z,K,X,Y,we){D!==null&&Y.isNodeMaterial&&D.setObject(M,Y),M.onBeforeRender(S,z,K,X,Y,we),M.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),Y.onBeforeRender(S,z,K,X,M,we),Y.transparent===!0&&Y.side===mn&&Y.forceSinglePass===!1?(Y.side=zt,Y.needsUpdate=!0,S.renderBufferDirect(K,z,X,Y,M,we),Y.side=Mi,Y.needsUpdate=!0,S.renderBufferDirect(K,z,X,Y,M,we),Y.side=mn):S.renderBufferDirect(K,z,X,Y,M,we),M.onAfterRender(S,z,K,X,Y,we)}function uh(M){let z=0;for(let K of M)K.texture!==null&&z++;return z}function Bs(M,z,K){z.isScene!==!0&&(z=Ne);let X=We.get(M),Y=E.state.lights,we=E.state.shadowsArray,Ue=Y.state.version,Se=oe.getParameters(M,Y.state,we,z,K,E.state.lightProbeGridArray),Le=oe.getProgramCacheKey(Se),Ve=X.programs;X.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?z.environment:null,X.fog=z.fog;let Ye=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;X.envMap=I.get(M.envMap||X.environment,Ye),X.envMapRotation=X.environment!==null&&M.envMap===null?z.environmentRotation:M.envMapRotation,Ve===void 0&&(M.addEventListener("dispose",tt),Ve=new Map,X.programs=Ve,X.programVariants=new Map);let rt=Ve.get(Le);if(rt!==void 0){if(X.currentProgram===rt&&X.lightsStateVersion===Ue)return fh(M,Se),rt}else Se.uniforms=oe.getUniforms(M),D!==null&&M.isNodeMaterial&&D.build(M,K,Se),M.onBeforeCompile(Se,S),rt=oe.acquireProgram(Se,Le),Ve.set(Le,rt),X.uniforms=Se.uniforms;let Be=X.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Be.clippingPlanes=se.uniform),fh(M,Se),X.needsLights=cf(M),X.lightsStateVersion=Ue,X.needsLights&&(Be.ambientLightColor.value=Y.state.ambient,Be.sunLights.value=Y.state.sun,Be.sunLightShadows.value=Y.state.sunShadow,Be.directionalLights.value=Y.state.directional,Be.directionalLightShadows.value=Y.state.directionalShadow,Be.spotLights.value=Y.state.spot,Be.spotLightShadows.value=Y.state.spotShadow,Be.rectAreaLights.value=Y.state.rectArea,Be.ltc_1.value=Y.state.rectAreaLTC1,Be.ltc_2.value=Y.state.rectAreaLTC2,Be.pointLights.value=Y.state.point,Be.pointLightShadows.value=Y.state.pointShadow,Be.hemisphereLights.value=Y.state.hemi,Be.sunShadowMatrix.value=Y.state.sunShadowMatrix,Be.sunShadowCascade.value=Y.state.sunShadowCascade,Be.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Be.spotLightMatrix.value=Y.state.spotLightMatrix,Be.spotLightMap.value=Y.state.spotLightMap,Be.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=uh(E.state.lightProbeGridArray),X.currentProgram=rt,X.uniformsList=null,rt}function af(M,z,K,X,Y){let we=We.get(M),Ue=we.currentProgram.id+","+X+","+Y,Se=we.programVariants.get(Ue);return Se===void 0?(Se=Bs(M,z,K),we.programVariants.set(Ue,Se)):(we.currentProgram=Se,we.uniformsList=null,we.outputColorSpace=X,we.toneMapping=Y),Se}function dh(M){if(M.uniformsList===null){let z=M.currentProgram.getUniforms();M.uniformsList=Ns.seqWithValue(z.seq,M.uniforms)}return M.uniformsList}function fh(M,z){let K=We.get(M);K.outputColorSpace=z.outputColorSpace,K.batching=z.batching,K.batchingColor=z.batchingColor,K.instancing=z.instancing,K.instancingColor=z.instancingColor,K.instancingMorph=z.instancingMorph,K.skinning=z.skinning,K.morphTargets=z.morphTargets,K.morphNormals=z.morphNormals,K.morphColors=z.morphColors,K.morphTargetsCount=z.morphTargetsCount,K.numClippingPlanes=z.numClippingPlanes,K.numIntersection=z.numClipIntersection,K.vertexAlphas=z.vertexAlphas,K.vertexTangents=z.vertexTangents,K.toneMapping=z.toneMapping}function of(M,z,K,X,Y){z.isScene!==!0&&(z=Ne),Xe.resetTextureUnits();let we=z.fog,Ue=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?z.environment:null,Se=J===null?S.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:at.workingColorSpace,Le=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ve=I.get(X.envMap||Ue,Le),Ye=X.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,rt=!!K.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Be=!!K.morphAttributes.position,st=!!K.morphAttributes.normal,wt=!!K.morphAttributes.color,mt=Hn;X.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(mt=S.toneMapping);let ft=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ft=ft!==void 0?ft.length:0,ze=We.get(X),$t=E.state.lights;if(P===!0&&(B===!0||M!==re)){let _t=M===re&&X.id===$;se.setState(X,M,_t)}let ct=!1,Ti=!1;X.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==$t.state.version||Y.isBatchedMesh&&ze.batching===!1||!Y.isBatchedMesh&&ze.batching===!0||Y.isBatchedMesh&&ze.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&ze.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&ze.instancing===!1||!Y.isInstancedMesh&&ze.instancing===!0||Y.isSkinnedMesh&&ze.skinning===!1||!Y.isSkinnedMesh&&ze.skinning===!0||Y.isInstancedMesh&&ze.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ze.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ze.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ze.instancingMorph===!1&&Y.morphTexture!==null||ze.envMap!==Ve||X.fog===!0&&ze.fog!==we||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==se.numPlanes||ze.numIntersection!==se.numIntersection)||ze.vertexAlphas!==Ye||ze.vertexTangents!==rt||ze.morphTargets!==Be||ze.morphNormals!==st||ze.morphColors!==wt||ze.morphTargetsCount!==Ft||ze.numLightProbeGrids!==uh(E.state.lightProbeGridArray)?ct=!0:(ze.outputColorSpace!==Se||ze.toneMapping!==mt)&&(Ti=!0):(ct=!0,ze.__version=X.version);let Ot=ze.currentProgram;(ct===!0||Ti===!0)&&(Ot=Ti===!0?af(X,z,Y,Se,mt):Bs(X,z,Y),D&&X.isNodeMaterial&&D.onUpdateProgram(X,Ot,ze));let Jr=!1,oi=!1,Ai=!1,ot=Ot.getUniforms(),Lt=ze.uniforms;if(de.useProgram(Ot.program)&&(Jr=!0,oi=!0,Ai=!0),X.id!==$&&($=X.id,oi=!0),Jr||re!==M){de.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ot.setValue(k,"projectionMatrix",M.projectionMatrix),ot.setValue(k,"viewMatrix",M.matrixWorldInverse);let Rt=ot.map.cameraPosition;Rt!==void 0&&Rt.setValue(k,ie.setFromMatrixPosition(M.matrixWorld)),Qe.logarithmicDepthBuffer&&ot.setValue(k,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ot.setValue(k,"isOrthographic",M.isOrthographicCamera===!0),re!==M&&(re=M,oi=!0,Ai=!0)}if(ze.needsLights&&($t.state.sunShadowMap.length>0&&ot.setValue(k,"sunShadowMap",$t.state.sunShadowMap,Xe),$t.state.directionalShadowMap.length>0&&ot.setValue(k,"directionalShadowMap",$t.state.directionalShadowMap,Xe),$t.state.spotShadowMap.length>0&&ot.setValue(k,"spotShadowMap",$t.state.spotShadowMap,Xe),$t.state.pointShadowMap.length>0&&ot.setValue(k,"pointShadowMap",$t.state.pointShadowMap,Xe)),Y.isSkinnedMesh){ot.setOptional(k,Y,"bindMatrix"),ot.setOptional(k,Y,"bindMatrixInverse");let _t=Y.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),ot.setValue(k,"boneTexture",_t.boneTexture,Xe))}Y.isBatchedMesh&&(ot.setOptional(k,Y,"batchingTexture"),ot.setValue(k,"batchingTexture",Y._matricesTexture,Xe),ot.setOptional(k,Y,"batchingIdTexture"),ot.setValue(k,"batchingIdTexture",Y._indirectTexture,Xe),ot.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ot.setValue(k,"batchingColorTexture",Y._colorsTexture,Xe));let bn=K.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&N.update(Y,K,Ot),(oi||ze.receiveShadow!==Y.receiveShadow)&&(ze.receiveShadow=Y.receiveShadow,ot.setValue(k,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&z.environment!==null&&(Lt.envMapIntensity.value=z.environmentIntensity),Lt.dfgLUT!==void 0&&(Lt.dfgLUT.value=Ib()),oi){if(ot.setValue(k,"toneMappingExposure",S.toneMappingExposure),ze.needsLights&&lf(Lt,Ai),we&&X.fog===!0&&_e.refreshFogUniforms(Lt,we),_e.refreshMaterialUniforms(Lt,X,W,Oe,E.state.transmissionRenderTarget[M.id]),ze.needsLights&&ze.numLightProbeGrids>0){let _t=w,Rt=0;for(let In of E.state.lightProbeGridArray)In.texture!==null&&(_t.textures[Rt]=In.texture,_t.min[Rt]=In.boundingBox.min,_t.max[Rt]=In.boundingBox.max,_t.resolution[Rt]=In.resolution,_t.intensity[Rt]=In.intensity,Rt++);for(let In in _t)_t[In].length=Rt;Lt.probesSH.value=_t.textures,Lt.probesMin.value=_t.min,Lt.probesMax.value=_t.max,Lt.probesResolution.value=_t.resolution,Lt.probesIntensity.value=_t.intensity}Ns.upload(k,dh(ze),Lt,Xe)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ns.upload(k,dh(ze),Lt,Xe),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ot.setValue(k,"center",Y.center),ot.setValue(k,"modelViewMatrix",Y.modelViewMatrix),ot.setValue(k,"normalMatrix",Y.normalMatrix),ot.setValue(k,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let _t=X.uniformsGroups;for(let Rt=0,In=_t.length;Rt<In;Rt++){let mh=_t[Rt];Re.update(mh,Ot),Re.bind(mh,Ot)}}return Ot}function lf(M,z){M.ambientLightColor.needsUpdate=z,M.sunLights.needsUpdate=z,M.sunLightShadows.needsUpdate=z,M.directionalLights.needsUpdate=z,M.directionalLightShadows.needsUpdate=z,M.pointLights.needsUpdate=z,M.pointLightShadows.needsUpdate=z,M.spotLights.needsUpdate=z,M.spotLightShadows.needsUpdate=z,M.rectAreaLights.needsUpdate=z,M.hemisphereLights.needsUpdate=z}function cf(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(M,z,K){let X=We.get(M);X.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),We.get(M.texture).__webglTexture=z,We.get(M.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:K,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,z){let K=We.get(M);K.__webglFramebuffer=z,K.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(M,z=0,K=0){J=M,Z=z,U=K;let X=null,Y=!1,we=!1;if(M){let Se=We.get(M);if(Se.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(k.FRAMEBUFFER,Se.__webglFramebuffer),pe.copy(M.viewport),ve.copy(M.scissor),Fe=M.scissorTest,de.viewport(pe),de.scissor(ve),de.setScissorTest(Fe),$=-1;return}else if(Se.__webglFramebuffer===void 0)Xe.setupRenderTarget(M);else if(Se.__hasExternalTextures)Xe.rebindTextures(M,We.get(M.texture).__webglTexture,We.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ye=M.depthTexture;if(Se.__boundDepthTexture!==Ye){if(Ye!==null&&We.has(Ye)&&(M.width!==Ye.image.width||M.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(M)}}let Le=M.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(we=!0);let Ve=We.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ve[z])?X=Ve[z][K]:X=Ve[z],Y=!0):M.samples>0&&Xe.useMultisampledRTT(M)===!1?X=We.get(M).__webglMultisampledFramebuffer:Array.isArray(Ve)?X=Ve[K]:X=Ve,pe.copy(M.viewport),ve.copy(M.scissor),Fe=M.scissorTest}else pe.copy(fe).multiplyScalar(W).round(),ve.copy(Ee).multiplyScalar(W).round(),Fe=ae;if(K!==0&&(X=L),de.bindFramebuffer(k.FRAMEBUFFER,X)&&de.drawBuffers(M,X),de.viewport(pe),de.scissor(ve),de.setScissorTest(Fe),Y){let Se=We.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,Se.__webglTexture,K)}else if(we){let Se=z;for(let Le=0;Le<M.textures.length;Le++){let Ve=We.get(M.textures[Le]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Le,Ve.__webglTexture,K,Se)}}else if(M!==null&&K!==0){let Se=We.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Se.__webglTexture,K)}$=-1};function ph(M){let z=We.get(M);return(z.__readFormat!==M.format||z.__readType!==M.type)&&(z.__readFormat=M.format,z.__readType=M.type,z.__formatReadable=Qe.textureFormatReadable(M.format),z.__typeReadable=Qe.textureTypeReadable(M.type)),z}this.readRenderTargetPixels=function(M,z,K,X,Y,we,Ue,Se=0){if(!(M&&M.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=We.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ue!==void 0&&(Le=Le[Ue]),Array.isArray(Le)&&(Le=Le[0]),Le){let Ve=de.getBoundFramebuffer(k.READ_FRAMEBUFFER);de.bindFramebuffer(k.READ_FRAMEBUFFER,Le);try{let Ye=M.textures[Se],rt=Ye.format,Be=Ye.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Se);let st=ph(Ye);if(st.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=M.width-X&&K>=0&&K<=M.height-Y&&k.readPixels(z,K,X,Y,me.convert(rt),me.convert(Be),we)}finally{de.bindFramebuffer(k.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(M,z,K,X,Y,we,Ue,Se=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=We.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ue!==void 0&&(Le=Le[Ue]),Array.isArray(Le)&&(Le=Le[0]),Le)if(z>=0&&z<=M.width-X&&K>=0&&K<=M.height-Y){let Ve=de.getBoundFramebuffer(k.READ_FRAMEBUFFER);de.bindFramebuffer(k.READ_FRAMEBUFFER,Le);let Ye=M.textures[Se],rt=Ye.format,Be=Ye.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Se);let st=ph(Ye);if(st.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,wt),k.bufferData(k.PIXEL_PACK_BUFFER,we.byteLength,k.STREAM_READ),k.readPixels(z,K,X,Y,me.convert(rt),me.convert(Be),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(k.READ_FRAMEBUFFER,Ve);let mt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ju(k,mt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,wt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,we),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(wt),k.deleteSync(mt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,z=null,K=0){let X=Math.pow(2,-K),Y=Math.floor(M.image.width*X),we=Math.floor(M.image.height*X),Ue=z!==null?z.x:0,Se=z!==null?z.y:0;Xe.setTexture2D(M,0),de.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,K,0,0,Ue,Se,Y,we),de.unbindTexture()},this.copyTextureToTexture=function(M,z,K=null,X=null,Y=0,we=0){let Ue,Se,Le,Ve,Ye,rt,Be,st,wt,mt=M.isCompressedTexture?M.mipmaps[we]:M.image;if(K!==null)Ue=K.max.x-K.min.x,Se=K.max.y-K.min.y,Le=K.isBox3?K.max.z-K.min.z:1,Ve=K.min.x,Ye=K.min.y,rt=K.isBox3?K.min.z:0;else{let ot=Math.pow(2,-Y);Ue=Math.floor(M.width*ot),Se=Math.floor(M.height*ot),M.isDataArrayTexture?Le=mt.depth:M.isData3DTexture?Le=Math.floor(mt.depth*ot):Le=1,Ve=0,Ye=0,rt=0}X!==null?(Be=X.x,st=X.y,wt=X.z):(Be=0,st=0,wt=0);let ft=me.convert(z.format),Ft=me.convert(z.type),ze;z.isData3DTexture?(Xe.setTexture3D(z,0),ze=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Xe.setTexture2DArray(z,0),ze=k.TEXTURE_2D_ARRAY):(Xe.setTexture2D(z,0),ze=k.TEXTURE_2D),de.activeTexture(k.TEXTURE0),de.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),de.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),de.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let $t=de.getParameter(k.UNPACK_ROW_LENGTH),ct=de.getParameter(k.UNPACK_IMAGE_HEIGHT),Ti=de.getParameter(k.UNPACK_SKIP_PIXELS),Ot=de.getParameter(k.UNPACK_SKIP_ROWS),Jr=de.getParameter(k.UNPACK_SKIP_IMAGES);de.pixelStorei(k.UNPACK_ROW_LENGTH,mt.width),de.pixelStorei(k.UNPACK_IMAGE_HEIGHT,mt.height),de.pixelStorei(k.UNPACK_SKIP_PIXELS,Ve),de.pixelStorei(k.UNPACK_SKIP_ROWS,Ye),de.pixelStorei(k.UNPACK_SKIP_IMAGES,rt);let oi=M.isDataArrayTexture||M.isData3DTexture,Ai=z.isDataArrayTexture||z.isData3DTexture;if(M.isDepthTexture){let ot=We.get(M),Lt=We.get(z),bn=We.get(ot.__renderTarget),_t=We.get(Lt.__renderTarget);de.bindFramebuffer(k.READ_FRAMEBUFFER,bn.__webglFramebuffer),de.bindFramebuffer(k.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Rt=0;Rt<Le;Rt++)oi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,We.get(M).__webglTexture,Y,rt+Rt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,We.get(z).__webglTexture,we,wt+Rt)),k.blitFramebuffer(Ve,Ye,Ve+Ue,Ye+Se,Be,st,Be+Ue,st+Se,k.DEPTH_BUFFER_BIT,k.NEAREST);de.bindFramebuffer(k.READ_FRAMEBUFFER,null),de.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Y!==0||M.isRenderTargetTexture||We.has(M)){let ot=We.get(M),Lt=We.get(z);de.bindFramebuffer(k.READ_FRAMEBUFFER,F),de.bindFramebuffer(k.DRAW_FRAMEBUFFER,H);for(let bn=0;bn<Le;bn++)oi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ot.__webglTexture,Y,rt+bn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ot.__webglTexture,Y),Ai?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Lt.__webglTexture,we,wt+bn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Lt.__webglTexture,we),Y!==0?k.blitFramebuffer(Ve,Ye,Ve+Ue,Ye+Se,Be,st,Be+Ue,st+Se,k.COLOR_BUFFER_BIT,k.NEAREST):Ai?k.copyTexSubImage3D(ze,we,Be,st,wt+bn,Ve,Ye,Ue,Se):k.copyTexSubImage2D(ze,we,Be,st,Ve,Ye,Ue,Se);de.bindFramebuffer(k.READ_FRAMEBUFFER,null),de.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ai?M.isDataTexture||M.isData3DTexture?k.texSubImage3D(ze,we,Be,st,wt,Ue,Se,Le,ft,Ft,mt.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(ze,we,Be,st,wt,mt.width,mt.height,Le,ft,mt.data):k.texSubImage3D(ze,we,Be,st,wt,Ue,Se,Le,ft,Ft,mt):M.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,we,Be,st,Ue,Se,ft,Ft,mt.data):M.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,we,Be,st,mt.width,mt.height,ft,mt.data):k.texSubImage2D(k.TEXTURE_2D,we,Be,st,Ue,Se,ft,Ft,mt);de.pixelStorei(k.UNPACK_ROW_LENGTH,$t),de.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ct),de.pixelStorei(k.UNPACK_SKIP_PIXELS,Ti),de.pixelStorei(k.UNPACK_SKIP_ROWS,Ot),de.pixelStorei(k.UNPACK_SKIP_IMAGES,Jr),we===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&k.generateMipmap(ze),de.unbindTexture()},this.initRenderTarget=function(M){We.get(M).__webglFramebuffer===void 0&&Xe.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Xe.setTextureCube(M,0):M.isData3DTexture?Xe.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Xe.setTexture2DArray(M,0):Xe.setTexture2D(M,0),de.unbindTexture()},this.resetState=function(){Z=0,U=0,J=null,de.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var qr=new O;function gn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;qr.copy(e),qr[n]=0,qr.normalize();let c=.5*o/(o+a),h=1-qr.angleTo(i)/l;return Math.sign(qr[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Xt=class i extends jt{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new O,c=new O,h=new O(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,b=new O,m=.5/o;for(let x=0,v=0;x<u.length;x+=3,v+=2)switch(l.fromArray(u,x),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[x+0]=h.x*Math.sign(l.x)+c.x*r,u[x+1]=h.y*Math.sign(l.y)+c.y*r,u[x+2]=h.z*Math.sign(l.z)+c.z*r,d[x+0]=c.x,d[x+1]=c.y,d[x+2]=c.z,Math.floor(x/g)){case 0:b.set(1,0,0),f[v+0]=gn(b,c,"z","y",r,n),f[v+1]=1-gn(b,c,"y","z",r,t);break;case 1:b.set(-1,0,0),f[v+0]=1-gn(b,c,"z","y",r,n),f[v+1]=1-gn(b,c,"y","z",r,t);break;case 2:b.set(0,1,0),f[v+0]=1-gn(b,c,"x","z",r,e),f[v+1]=gn(b,c,"z","x",r,n);break;case 3:b.set(0,-1,0),f[v+0]=1-gn(b,c,"x","z",r,e),f[v+1]=1-gn(b,c,"z","x",r,n);break;case 4:b.set(0,0,1),f[v+0]=1-gn(b,c,"x","y",r,e),f[v+1]=1-gn(b,c,"y","x",r,t);break;case 5:b.set(0,0,-1),f[v+0]=gn(b,c,"x","y",r,e),f[v+1]=1-gn(b,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var rl=class extends Ui{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new jt;e.deleteAttribute("uv");let t=new bt({side:zt}),n=new bt,s=new En(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new St(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new gi(e,n,6),a=new At;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new St(e,Fs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new St(e,Fs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new St(e,Fs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new St(e,Fs(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new St(e,Fs(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new St(e,Fs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Fs(i){return new Sr({color:0,emissive:16777215,emissiveIntensity:i})}var Hd={Katze:'<path fill="#f0a143" d="M14 22L18 6 30 15H42L54 6 58 22Q64 50 36 56Q8 50 14 22Z"/><path d="M28 40q4 5 8 0q4 5 8 0M36 36v4M8 34l12 2M8 44l12-3M64 34l-12 2M64 44l-12-3"/><circle cx="26" cy="29" r="3" fill="#14181f"/><circle cx="46" cy="29" r="3" fill="#14181f"/>',Donut:'<circle cx="36" cy="32" r="25" fill="#e8b57a"/><path fill="#ef7fa7" d="M36 10c14 0 22 9 22 21s-5 10-8 15-7 3-14 6-10-3-16-5-6-8-6-16 8-21 22-21Z"/><circle cx="36" cy="32" r="8" fill="#fff"/><path d="M22 22l5 3M46 18l-3 5M52 34l-5 1M20 38l5-1M40 48l1-5M30 47l-1-4" stroke="#fff"/>',Krone:'<path fill="#f2c14b" d="M8 50L6 18 22 32 36 10 50 32 66 18 64 50Z"/><path d="M9 43h54"/><circle cx="36" cy="36" r="4" fill="#d2402b"/><circle cx="20" cy="38" r="3" fill="#3f7fd0"/><circle cx="52" cy="38" r="3" fill="#3f7fd0"/>'},qc={lunten:'<path d="M8 28q21-16 42 0t42 0M8 50q21 16 42 0t42 0M8 72q21-16 42 0t42 0"/>',krakel:'<path d="M52 47a6 6 0 0 1 8 7a13 13 0 0 1-24 3a21 21 0 0 1 17-30a28 28 0 0 1 30 28a34 34 0 0 1-68 2q-1-10-8-14M38 90v8M64 90v8"/>',hoer:'<path d="M12 18h56v36H40L26 68V54H12Z"/><path d="M78 36h12v32H78v12L64 68H50"/>',flug:'<path d="M10 88Q24 22 66 24" stroke-dasharray="9 9"/><path d="M76 6l5 15 15 5-15 5-5 15-5-15-15-5 15-5Z" fill="currentColor"/>',frosch:'<path d="M16 74Q4 48 24 42Q18 18 36 20Q48 22 46 36h8Q52 22 64 20Q82 18 76 42Q96 48 84 74Q50 92 16 74Z"/><circle cx="35" cy="32" r="3" fill="currentColor"/><circle cx="65" cy="32" r="3" fill="currentColor"/><path d="M32 58q18 14 36 0"/>',knopf:'<ellipse cx="50" cy="66" rx="42" ry="16"/><path d="M20 60V42q0-16 30-16t30 16v18q0 14-30 14T20 60Z"/><ellipse cx="50" cy="41" rx="30" ry="12"/>',heuler:'<path d="M10 38h16L54 16v68L26 62H10Z"/><path d="M66 36q10 14 0 28M78 26q18 24 0 48"/>'},Xc=(i,e="")=>`<svg class="zeichen ${e}" viewBox="0 0 100 100" aria-hidden="true">${qc[i]}</svg>`,Xr=i=>`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`,Os=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Gd=i=>{let e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstElementChild};var $i=3.7,ri=2.56,qn=1.6,Kt=1.1,ol=.08,Lb=i=>(i-1)*(Kt+ol),Db=i=>(.5-i)*(Kt+ol),Vd={2:[3,5],3:[3,5,7],4:[0,5,6,10],5:[0,3,5,6,10],6:[0,3,4,5,6,10],7:[0,2,3,5,6,8,10]},Zi=Math.PI*2;function Zc(i,e,t){let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d"),i,e),n}function tn(i,e,t){let n=new zi(Zc(i,e,t));return n.colorSpace=kt,n.anisotropy=4,n}var $c=(i,e,t,n,s,r)=>{i.beginPath(),i.roundRect(e,t,n,s,r)};function nn(i,e,t,n,s,r,o="Titel",a){i.font=`${o==="Titel"?800:600} ${s}px ${o}, "Arial Narrow", sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillStyle=r,i.fillText(e,t,n,a)}function Wd(i,e,t,n,s,r,o=5){let a=document.createElementNS("http://www.w3.org/2000/svg","svg");a.innerHTML=qc[e],i.save(),i.translate(t-s/2,n-s/2),i.scale(s/100,s/100),i.strokeStyle=i.fillStyle=r,i.lineWidth=o,i.lineCap=i.lineJoin="round";for(let l of a.children){let c=u=>Number(l.getAttribute(u)),h;l.tagName==="path"?h=new Path2D(l.getAttribute("d")):(h=new Path2D,h.ellipse(c("cx"),c("cy"),c("r")||c("rx"),c("r")||c("ry"),0,0,Zi)),i.setLineDash((l.getAttribute("stroke-dasharray")||"").split(" ").filter(Boolean).map(Number)),l.getAttribute("fill")==="currentColor"&&i.fill(h),i.stroke(h)}i.restore()}function qd(i,e,t,n=40,s="#f3b51d",r="#17191f"){i.fillStyle=s,i.fillRect(0,0,e,t),i.fillStyle=r;for(let o=-t;o<e+t;o+=n*2)i.beginPath(),i.moveTo(o,t),i.lineTo(o+t,0),i.lineTo(o+t+n,0),i.lineTo(o+n,t),i.fill()}function al(i,e,t,n,s){let r=Nt.zufall(n*7);for(let o=0;o<n;o++){i.strokeStyle=r()<.5?`rgba(255,255,255,${s*r()})`:`rgba(0,0,0,${s*r()})`,i.lineWidth=.6+r();let a=r()*e,l=r()*t,c=r()*.5-.25,h=10+r()*e*.25;i.beginPath(),i.moveTo(a,l),i.lineTo(a+Math.cos(c)*h,l+Math.sin(c)*h),i.stroke()}}var Nb=["abcdef","bc","abged","abgcd","fgbc","afgcd","afgedc","abc","abcdefg","abcdfg"],kb={a:[0,0,1,0],b:[1,0,1,1],c:[1,1,1,2],d:[0,2,1,2],e:[0,1,0,2],f:[0,0,0,1],g:[0,1,1,1]};function Ub(i,e,t,n,s){i.fillStyle="#080405",i.fillRect(0,0,e,t);let r=`${Math.floor(n/60)}${String(n%60).padStart(2,"0")}`.padStart(4," "),o=s?"#ff3a22":"#ff7a1c",a=e*.15,l=t*.33,c=t*.17,h=[.07,.29,.56,.78];i.lineCap="round",i.lineWidth=e*.028;let u=(d,f,g)=>{let[b,m,x,v]=kb[f],A=(p,_)=>d+p*a+(2-_)*l*.06,w=e*.02,R=Math.sign(x-b)*w,E=Math.sign(v-m)*w;i.strokeStyle=g?o:"rgba(255,110,40,.07)",i.shadowColor=o,i.shadowBlur=g?e*.035:0,i.beginPath(),i.moveTo(A(b,m)+R,c+m*l+E),i.lineTo(A(x,v)-R,c+v*l-E),i.stroke()};[...r].forEach((d,f)=>{for(let g of"abcdefg")u(e*h[f],g,d!==" "&&Nb[d].includes(g))}),i.shadowBlur=e*.03,i.fillStyle=o;for(let d of[.38,.64])i.beginPath(),i.arc(e*.51,t*d,e*.017,0,Zi),i.fill();i.shadowBlur=0}var ll=class{constructor(e,{leinwand:t=!1}={}){this.leinwand=t,this.flaeche=e,this.uhren=[],this.anim=new Set,this.zeit=0,this.lebt=!0,this.yaw=this.zielYaw=-.5,this.pitch=this.zielPitch=.22,this.schwung=0,this.selbst=0,this.lage={x:0,y:0,s:1},this.zielLage={x:0,y:0,s:1},this.nah=0,this.zielNah=0,this.nahPlatz=0,this.wackel=0,this.rest=1;let n=this.r=new nl({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.toneMapping=Lr,n.toneMappingExposure=1.02,t&&(n.shadowMap.enabled=!0,n.shadowMap.type=Hi);let s=this.szene=new Ui,r=new ks(n);this.umgebung=r.fromScene(new rl,.04),s.environment=this.umgebung.texture,s.environmentIntensity=.4,r.dispose(),this.kam=new Vt(30,1,.1,60),s.add(new Tr("#a9c4ff","#2a1a14",.45));let o=new Ir("#fff0d8",2.5);o.position.set(3.5,5.5,6),s.add(o),t&&(o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:2,far:16}),o.shadow.bias=-6e-4,o.shadow.normalBias=.02,o.shadow.radius=3);let a=new En("#4f8dff",26,14);a.position.set(-5,1.5,1.5),s.add(a);let l=new En("#ff3f8a",5,6);l.position.set(4.5,-1.5,-2.5),s.add(l),this.traeger=new Ct,this.kipp=new Ct,this.bombe=new Ct,this.traeger.add(this.kipp),this.kipp.add(this.bombe),s.add(this.traeger),this.stoffe(),this.koerper(),this.aufsatz(),this.funken(),t&&this.podest(),this.groesse(),this.beob=new ResizeObserver(()=>this.groesse()),this.beob.observe(e.parentElement),this.letzte=performance.now();let c=h=>{this.lebt&&(this.raf=requestAnimationFrame(c),this.bild(h))};this.raf=requestAnimationFrame(c)}stoffe(){let e=tn(256,256,(n,s,r)=>{n.fillStyle="#8d8d8d",n.fillRect(0,0,s,r);let o=Nt.zufall(3);for(let a=0;a<2600;a++){let l=90+o()*110|0;n.fillStyle=`rgba(${l},${l},${l},.35)`,n.beginPath(),n.arc(o()*s,o()*r,1+o()*3.2,0,Zi),n.fill()}});e.colorSpace=Cn,e.wrapS=e.wrapT=ki,e.repeat.set(2,2);let t=n=>new bt(n);this.m={lack:t({color:"#7c1f22",metalness:.55,roughness:.62,roughnessMap:e,bumpMap:e,bumpScale:.7}),stahl:t({color:"#aab4c2",metalness:.95,roughness:.34,roughnessMap:e}),dunkel:t({color:"#1b2030",metalness:.75,roughness:.5}),messing:t({color:"#e0a83c",metalness:1,roughness:.27}),schwarz:t({color:"#0b0d13",metalness:.2,roughness:.75}),gummi:t({color:"#15171d",metalness:0,roughness:.55}),glas:new wr({color:"#dff0ff",metalness:0,roughness:.06,transparent:!0,opacity:.22,clearcoat:1,depthWrite:!1})}}netz(e,t,n=0,s=0,r=0,o=this.bombe){let a=new St(e,t);return a.position.set(n,s,r),this.leinwand&&(a.castShadow=!0,a.receiveShadow=!0),o.add(a),a}koerper(){let e=this.m;this.netz(new Xt($i,ri,qn,4,.13),e.lack);let t=new Xt($i-.3,.1,.1,2,.03),n=new Xt(.1,ri-.3,.1,2,.03),s=new Xt(.1,.1,qn-.3,2,.03),r=new Xt(.3,.3,.3,4,.07);for(let u of[-1,1])for(let d of[-1,1]){this.netz(t,e.stahl,0,u*(ri/2-.03),d*(qn/2-.03)),this.netz(n,e.stahl,u*($i/2-.03),0,d*(qn/2-.03)),this.netz(s,e.stahl,u*($i/2-.03),d*(ri/2-.03),0);for(let f of[-1,1])this.netz(r,e.messing,u*($i/2-.09),d*(ri/2-.09),f*(qn/2-.09))}let o=[];for(let u of[-1,1])for(let d=0;d<4;d++)for(let f=0;f<3;f++)o.push([(d-1.5)*(Kt+ol),(f-1)*(Kt+ol),u*(qn/2+.012),"z"]);for(let u of[-1,1])for(let d of[-1,1])for(let f of[-1,1])o.push([u*($i/2+.012),d*(ri/2-.3),f*(qn/2-.2),"x"]);let a=new Ut(.036,.042,.03,10),l=new gi(a,e.stahl,o.length),c=new At;o.forEach(([u,d,f,g],b)=>{c.position.set(u,d,f),c.rotation.set(g==="z"?Math.PI/2:0,0,g==="x"?Math.PI/2:0),c.updateMatrix(),l.setMatrixAt(b,c.matrix)}),this.bombe.add(l);for(let u of[-1,1])for(let d of[-1,1])this.netz(new Ut(.15,.18,.12,20),e.gummi,u*1.45,-ri/2-.05,d*.5);let h=this.netz(new Jt(1.9,.66),new bt({map:tn(768,256,(u,d,f)=>{u.fillStyle="#e9dfc4",u.fillRect(0,0,d,f),nn(u,"Bitte nicht umdrehen",d/2,f*.36,78,"#1a1d26"),nn(u,"Sie haben sie umgedreht, oder?",d/2,f*.7,44,"#8f2420","Eng")}),roughness:.8}),0,-ri/2-.006,0);h.rotation.x=Math.PI/2,this.wechsel=new Ct,this.bombe.add(this.wechsel)}aufsatz(){let e=this.m,t=ri/2,n=(u,d,f)=>new bt({roughness:.6,map:tn(512,256,(g,b,m)=>{g.fillStyle=u,g.fillRect(0,0,b,m),g.fillStyle=d,g.fillRect(0,0,b,18),g.fillRect(0,m-18,b,18);for(let x of[b*.25,b*.75])g.save(),g.translate(x,m/2),g.rotate(Math.PI/2),nn(g,f,0,0,74,d,"Titel",m*.8),g.restore()})}),s=n("#c3202b","#ffd36a","WUMMS"),r=new bt({color:"#e9d9b0",roughness:.85}),o=new Ut(.17,.17,1.5,24),a=new Ct;a.position.set(-.72,t+.2,0),this.bombe.add(a);for(let[u,d]of[[0,-.36],[0,0],[0,.36],[.31,-.18],[.31,.18]]){let f=this.netz(o,[s,r,r],0,u,d,a);f.rotation.z=Math.PI/2,f.rotation.x=u*9+d*5}for(let u of[-.42,.42]){let d=new bi([[0,-.18,-.55],[0,.12,-.56],[0,.47,-.3],[0,.51,0],[0,.47,.3],[0,.12,.56],[0,-.18,.55]].map(f=>new O(...f)));this.netz(new Bi(d,30,.035,8),e.gummi,u,0,0,a)}this.raketen=[],[["#2f86ea","#f4f0e2","JENA",.55,-.2,.95],["#f4f0e2","#d8262f","2027",1,.22,1.15],["#2fae5c","#ffe08a","ZISCH",1.42,-.18,.85]].forEach(([u,d,f,g,b,m])=>{this.netz(new Ut(.2,.22,.36,24),e.dunkel,g,t+.18,b),this.netz(new Ts(.2,.025,8,28),e.messing,g,t+.36,b).rotation.x=Math.PI/2;let x=new Ct;x.position.set(g,t+.24,b),this.bombe.add(x),this.netz(new Ut(.15,.15,m,24),[n(u,d,f),r,r],0,m/2,0,x),this.netz(new fr(.2,.36,24),new bt({color:d,roughness:.45,metalness:.1}),0,m+.18,0,x),this.raketen.push(x),x.userData.heim=x.position.clone()});let l=(u,d)=>this.netz(new Bi(new bi(d.map(f=>new O(...f))),40,.032,8),new bt({color:u,roughness:.38})),c=qn/2;l("#ffc12e",[[.02,t+.2,.3],[.2,t+.42,.5],[.32,t+.2,c+.04],[.3,t-.02,c+.09],[.3,t-.16,c+.02]]),l("#2f86ea",[[.02,t+.18,.05],[.24,t+.5,.35],[.16,t+.22,c+.05],[.14,t,c+.1],[.16,t-.16,c+.02]]),l("#2fae5c",[[1.42,t+.06,-.3],[1.5,t+.2,-.62],[1.5,t+.06,-c-.06],[1.2,t-.02,-c-.09],[.9,t-.12,-c-.02]]),l("#e5402c",[[-1.46,t+.2,-.2],[-1.68,t+.34,-.36],[-1.76,t+.1,-c+.1],[-1.6,t,-c-.08],[-1.2,t-.12,-c-.02]]),l("#f7f3e6",[[-1.46,t+.2,.2],[-1.75,t+.36,.36],[-1.92,t+.05,.3],[-1.92,t-.12,.24],[-1.86,t-.24,.24]]),this.schnur=new bi([[-.72,t+.62,0],[-.78,t+.95,.05],[-.45,t+1.2,.12],[-.05,t+.98,.2],[-.2,t+.72,.34],[-.62,t+.86,.46],[-1,t+1.18,.36],[-1.42,t+1.3,.1],[-1.7,t+1.05,-.05]].map(u=>new O(...u)));let h=tn(64,64,u=>{u.fillStyle="#d9c39a",u.fillRect(0,0,64,64),u.strokeStyle="#6b5433",u.lineWidth=9;for(let d=-64;d<128;d+=26)u.beginPath(),u.moveTo(d,64),u.lineTo(d+64,0),u.stroke()});h.wrapS=h.wrapT=ki,h.repeat.set(30,1),this.schnurN=160,this.lunte=this.netz(new Bi(this.schnur,this.schnurN,.042,8),new bt({map:h,roughness:.95})),this.glut=this.netz(new Es(.06,12,8),new Sn({color:"#fff2b0"})),this.glut.castShadow=!1,this.glutLicht=new En("#ff9a2e",0,5),this.bombe.add(this.glutLicht)}schein(){return this._schein??=tn(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"#fff"),t.addColorStop(.25,"rgba(255,255,255,.8)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64)})}punkte(e,t,n){let s=new Wt;s.setAttribute("position",new Qt(new Float32Array(e*3).fill(999),3)),s.setAttribute("color",new Qt(new Float32Array(e*3),3));let r=new cr(s,new ys({size:t,map:this.schein(),vertexColors:!0,transparent:!0,blending:Ps,depthWrite:!1}));return r.frustumCulled=!1,n.add(r),{p:r,t:Array.from({length:e},()=>({l:0})),i:0}}funken(){this.fk=this.punkte(this.leinwand?90:40,.09,this.bombe),this.brennt=!1}podest(){let e=new Ct;e.position.y=-2.35,this.szene.add(e),this.podestG=e;let t=this.netz(new Ut(2.7,2.9,.22,72),new bt({color:"#0c1228",metalness:.55,roughness:.5,envMapIntensity:.25}),0,0,0,e);t.castShadow=!1,this.ring=this.netz(new Ts(2.62,.035,10,96),new Sn({color:"#ffc53d"}),0,.12,0,e),this.ring.rotation.x=Math.PI/2,this.ring.castShadow=!1;let n=this.netz(new Ut(1.5,2.4,1.5,48,1,!0),new Sn({transparent:!0,opacity:.16,side:mn,depthWrite:!1,blending:Ps,map:tn(8,128,(s,r,o)=>{let a=s.createLinearGradient(0,0,0,o);a.addColorStop(0,"#000"),a.addColorStop(1,"#ffb43b"),s.fillStyle=a,s.fillRect(0,0,r,o)})}),0,.85,0,e);n.castShadow=n.receiveShadow=!1}runde(e){this.leere(),this.typen=e.typen;let t=this.m;this.module=[],this.ziele=[];let n=Vd[e.typen.length]||Vd[7],s=new Set([1,...n]),r=(()=>{let l=Kt/2,c=Kt/2-.09,h=new ws,u=new Fi;return h.moveTo(-l,-l),h.lineTo(l,-l),h.lineTo(l,l),h.lineTo(-l,l),h.closePath(),u.moveTo(-c,-c),u.lineTo(-c,c),u.lineTo(c,c),u.lineTo(c,-c),u.closePath(),h.holes.push(u),new Mr(h,{depth:.09,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2})})();this.platzGruppe=l=>{let c=new Ct,h=l>5,u=l%6;return c.position.set((h?-1:1)*Lb(u%3),Db(Math.floor(u/3)),(h?-1:1)*(qn/2)),c.rotation.y=h?Math.PI:0,this.wechsel.add(c),c},this.bauUhr(this.platzGruppe(1),r,e.fehler||0),e.typen.forEach((l,c)=>{let h=this.platzGruppe(n[c]),u=Nt.module.find(g=>g.id===l),d={i:c,typ:l,platz:n[c],g:h,fertig:!1,klappen:[]};this.netz(r,t.stahl,0,0,0,h),d.led=this.netz(new Es(.042,14,10),new bt({color:"#3a0d0a",emissive:"#ff3a22",emissiveIntensity:1.4,roughness:.3}),Kt/2-.045,Kt/2-.045,.1,h),d.led.castShadow=!1;let f=Kt-.18;if(this.leinwand){d.innen=this.netz(new Jt(f,f),new bt({color:"#0b120e",emissive:"#ffffff",emissiveIntensity:0,emissiveMap:this.gutTextur(),roughness:.6}),0,0,.012,h);let g=Zc(512,512,(b,m,x)=>this.maleKlappe(b,m,x,l,u));for(let b of[-1,1]){let m=new Ct;m.position.set(b*f/2,0,.07),h.add(m);let x=new zi(g);x.colorSpace=kt,x.anisotropy=4,x.repeat.set(.5,1),x.offset.set(b<0?0:.5,0);let v=new bt({map:x,metalness:.7,roughness:.42,bumpMap:x,bumpScale:.8});this.netz(new jt(f/2-.006,f,.035),[t.stahl,t.stahl,t.stahl,t.stahl,v,t.stahl],-b*f/4,0,0,m),d.klappen.push({angel:m,s:b})}}else{d.tafel=new bt({map:tn(384,384,(b,m,x)=>this.maleTafel(b,m,x,l,u,!1)),roughness:.42,metalness:.25,emissive:"#ffffff",emissiveIntensity:.22}),d.tafel.emissiveMap=d.tafel.map;let g=this.netz(new jt(f,f,.05),[t.dunkel,t.dunkel,t.dunkel,t.dunkel,d.tafel,t.dunkel],0,0,.035,h);g.userData.i=c,this.ziele.push(g)}this.module.push(d)});let o=[this.dekoGitter,this.dekoSchild,this.dekoStreifen],a=0;for(let l=0;l<12;l++)if(!s.has(l)){let c=this.platzGruppe(l);o[(a+++l)%3].call(this,c)}this.merkmale(e.M),e.fertig?.forEach((l,c)=>{l&&this.fertig(c,!0)})}leere(){this.wechsel.traverse(e=>{e.isMesh&&(e.geometry.dispose(),(Array.isArray(e.material)?e.material:[e.material]).forEach(t=>{Object.values(this.m).includes(t)||(t.map?.dispose(),t.dispose())}))}),this.wechsel.clear()}gutTextur(){return this._gut??=tn(256,256,(e,t,n)=>{let s=e.createRadialGradient(t/2,n/2,10,t/2,n/2,t*.7);s.addColorStop(0,"#2fe07a"),s.addColorStop(1,"#06361c"),e.fillStyle=s,e.fillRect(0,0,t,n),e.strokeStyle="#f2fff6",e.lineWidth=30,e.lineCap=e.lineJoin="round",e.beginPath(),e.moveTo(66,134),e.lineTo(112,180),e.lineTo(194,78),e.stroke()})}maleKlappe(e,t,n,s,r){let o=e.createLinearGradient(0,0,t,n);o.addColorStop(0,"#9aa5b5"),o.addColorStop(.5,"#c6ced9"),o.addColorStop(1,"#818c9d"),e.fillStyle=o,e.fillRect(0,0,t,n),al(e,t,n,90,.22),e.save(),e.beginPath(),e.rect(0,0,t,58),e.rect(0,n-58,t,58),e.clip(),qd(e,t,n,34),e.restore(),Wd(e,s,t/2,n*.43,210,"#1b2233",6.5),nn(e,r.name,t/2,n*.755,74,"#1b2233","Titel",t*.9),e.fillStyle="rgba(0,0,0,.55)",e.fillRect(t/2-3,0,6,n)}maleTafel(e,t,n,s,r,o){let a=e.createLinearGradient(0,0,0,n);a.addColorStop(0,o?"#1c7a44":"#f8ecca"),a.addColorStop(1,o?"#0c3f22":"#dcc792"),e.fillStyle=a,e.fillRect(0,0,t,n);let l=o?"#dfffe9":"#1d2436";e.fillStyle=o?"#0a2f1a":"#1d2436",e.fillRect(0,0,t,84),nn(e,r.name,t/2,45,62,o?"#8ff0b2":"#ffc53d","Titel",t*.92),o?(e.strokeStyle=l,e.lineWidth=34,e.lineCap=e.lineJoin="round",e.beginPath(),e.moveTo(t*.27,n*.62),e.lineTo(t*.44,n*.77),e.lineTo(t*.74,n*.42),e.stroke()):Wd(e,s,t/2,n*.61,210,l,6)}bauUhr(e,t,n){let s=this.m;this.netz(t,s.messing,0,0,0,e),this.netz(new Jt(Kt-.16,Kt-.16),s.schwarz,0,0,.01,e),this.uhrC=Zc(384,224,()=>{}),this.uhrT=new zi(this.uhrC),this.uhrT.colorSpace=kt;let r=this.netz(new Xt(.88,.52,.06,3,.03),s.dunkel,0,.17,.04,e);r.castShadow=!1;let o=this.netz(new Jt(.8,.46),new Sn({map:this.uhrT,toneMapped:!1}),0,.17,.0725,e);o.castShadow=!1,this.uhrLicht=new En("#ff6a1c",1.6,2.2),this.uhrLicht.position.set(0,.17,.5),e.add(this.uhrLicht),this.uhrS=-1,this.uhr(this.uhrWert??300),this.sicher=[0,1,2].map(a=>{let l=(a-1)*.29,c=new Ct;c.position.set(l,-.29,.08),e.add(c);for(let u of[-.13,.13])this.netz(new Ut(.072,.072,.08,18),s.messing,0,u,0,c);this.netz(new Ut(.06,.06,.2,18,1,!0),s.glas,0,0,0,c).castShadow=!1;let h=this.netz(new Ut(.014,.014,.2,8),new Sn({color:"#ffd98a"}),0,0,0,c);return h.castShadow=!1,{q:c,draht:h}}),this.fehler(n,!0)}dekoGitter(e){let t=this.m;this.netz(new Xt(Kt-.05,Kt-.05,.05,2,.02),t.dunkel,0,0,.02,e);let n=new Xt(.8,.055,.05,2,.02);for(let s=0;s<6;s++)this.netz(n,t.stahl,0,-.33+s*.132,.055,e).rotation.x=.5}dekoTafel(e,t){this.netz(new Xt(Kt-.05,Kt-.05,.05,2,.02),this.m.stahl,0,0,.02,e),this.netz(new Jt(.9,.9),new bt({map:tn(384,384,t),roughness:.55,metalness:.25}),0,0,.047,e).castShadow=!1}dekoSchild(e){this.dekoTafel(e,(t,n,s)=>{t.fillStyle="#f3b51d",t.fillRect(0,0,n,s),t.strokeStyle="#17191f",t.lineWidth=14,$c(t,14,14,n-28,s-28,26),t.stroke(),nn(t,"WUMMS",n/2,132,118,"#17191f","Titel",n*.82),nn(t,"3000",n/2,232,118,"#17191f"),nn(t,"nicht im Wohnzimmer",n/2,318,38,"#17191f","Eng"),al(t,n,s,40,.3)})}dekoStreifen(e){this.dekoTafel(e,(t,n,s)=>{qd(t,n,s,44),t.fillStyle="#e9dfc4",$c(t,40,120,n-80,144,10),t.fill(),nn(t,"Hier ist nichts",n/2,172,54,"#17191f"),nn(t,"Ehrlich.",n/2,226,38,"#8f2420","Eng"),al(t,n,s,40,.3)})}merkmale(e){let t=this.m,n=h=>{let u=new Ct;return u.position.x=h*$i/2,u.rotation.y=h*Math.PI/2,this.wechsel.add(u),u},s=n(1),r=n(-1);this.netz(new Xt(1.24,.6,.05,2,.02),t.messing,0,.64,.02,s),this.netz(new Jt(1.16,.52),new bt({metalness:.35,roughness:.45,map:tn(640,288,(h,u,d)=>{let f=h.createLinearGradient(0,0,u,d);f.addColorStop(0,"#dfe4ea"),f.addColorStop(.5,"#ffffff"),f.addColorStop(1,"#c9d0d8"),h.fillStyle=f,h.fillRect(0,0,u,d),al(h,u,d,50,.16),nn(h,"SERIENNUMMER",u/2,52,46,"#8f2420","Eng"),nn(h,e.serie,u/2,176,176,"#11151f","Titel",u*.94)})}),0,.64,.05,s).castShadow=!1,Nt.schilder.forEach((h,u)=>{let d=e.schilder[h],f=(u%2?1:-1)*.32,g=-.16-Math.floor(u/2)*.5;this.netz(new Xt(.6,.42,.09,3,.03),t.dunkel,f,g,.035,s);let b=tn(256,170,(m,x,v)=>{if(m.fillStyle=d?"#ffcf4a":"#20242e",m.fillRect(0,0,x,v),d){let A=m.createRadialGradient(x/2,v/2,10,x/2,v/2,x*.6);A.addColorStop(0,"#fff6cf"),A.addColorStop(1,"rgba(255,190,40,0)"),m.fillStyle=A,m.fillRect(0,0,x,v)}nn(m,h,x/2,v/2+6,118,d?"#3a1d00":"#59606f","Titel",x*.88)});this.netz(new Jt(.52,.345),d?new Sn({map:b,toneMapped:!1}):new bt({map:b,roughness:.3}),f,g,.083,s).castShadow=!1}),this.netz(new Xt(1.28,1.02,.06,3,.03),t.dunkel,0,.5,.01,r),this.netz(new Jt(1.18,.92),t.schwarz,0,.5,.045,r).castShadow=!1;let o=new bt({roughness:.38,metalness:.45,map:tn(256,256,(h,u,d)=>{h.fillStyle="#1b1d24",h.fillRect(0,0,u,d),h.fillStyle="#d98b22",h.fillRect(0,0,u,d*.3);for(let f of[.25,.75])h.save(),h.translate(u*f,d*.65),h.rotate(-Math.PI/2),nn(h,"ZAPP",0,0,54,"#ffc53d"),h.restore()})});for(let h=0;h<4;h++){let u=(h-1.5)*.28;for(let d of[.07,.93])this.netz(new Xt(.2,.05,.12,2,.015),t.stahl,u,d,.08,r);h>=e.batterien||(this.netz(new Ut(.115,.115,.7,24),[o,t.stahl,t.messing],u,.48,.13,r).rotation.y=-Math.PI/4,this.netz(new Ut(.045,.045,.07,16),t.stahl,u,.86,.13,r))}let a=new bt({transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}),l=this.netz(new Jt(1.06,.92),a,0,-.62,.02,r);l.rotation.z=.09,l.castShadow=!1,l.visible=!1;let c=new Image;c.onload=()=>{this.lebt&&(a.map=tn(720,620,(h,u,d)=>{h.lineJoin="round",h.fillStyle="#fff",$c(h,12,12,u-24,d-24,90),h.fill(),h.drawImage(c,60,40,u-120,(u-120)*62/72)}),a.needsUpdate=!0,l.visible=!0)},c.src="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="620" viewBox="0 0 72 62" fill="none" stroke="#14181f" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round">${Hd[e.aufkleber]}</svg>`)}spiele(e,t,n){let s={t:0,dauer:e,f:t,fertig:n};return this.anim.add(s),t(0),s}uhr(e,t=e<=30){this.uhrWert=e,!(!this.uhrC||e===this.uhrS&&t===this.uhrE)&&(this.uhrS=e,this.uhrE=t,Ub(this.uhrC.getContext("2d"),384,224,e,t),this.uhrT.needsUpdate=!0,this.uhrLicht&&(this.uhrLicht.color.set(t?"#ff2a12":"#ff6a1c"),this.uhrLicht.intensity=t?4:1.6))}fertig(e,t){let n=this.module?.[e];if(!(!n||n.fertig))if(n.fertig=!0,n.led.material.color.set("#0c3a1e"),n.led.material.emissive.set("#3dff8a"),n.led.material.emissiveIntensity=2.2,this.leinwand){let s=r=>{let o=t?1:r<.7?1.12*Math.sin(r/.7*Math.PI/2):1.12-.12*Math.sin((r-.7)/.3*Math.PI/2);n.klappen.forEach(({angel:a,s:l})=>{a.rotation.y=l*1.95*o}),n.innen.material.emissiveIntensity=1.25*Math.min(1,o)};t?s(1):this.spiele(.55,s)}else{let s=Nt.module.find(r=>r.id===n.typ);n.tafel.map.dispose(),n.tafel.map=n.tafel.emissiveMap=tn(384,384,(r,o,a)=>this.maleTafel(r,o,a,n.typ,s,!0)),n.tafel.needsUpdate=!0}}fehler(e,t){this.sicher?.forEach((n,s)=>{let r=s<e;r&&n.draht.visible&&!t&&(this.wackel=1,this.spritz()),n.draht.visible=!r})}spritz(){for(let e=0;e<24;e++)this.funke(this.fk,new O((e%3-1)*.29,.3,qn/2+.15),2.6,.7,"#ffcf6a")}zuend(e,t=1){this.brennt=e,this.rest=Math.max(.02,Math.min(1,t));let n=Math.max(1,Math.round(this.rest*this.schnurN));this.lunte.geometry.setDrawRange(0,n*8*6),this.glut.visible=e,this.glutLicht.visible=e;let s=this.schnur.getPoint(n/this.schnurN);this.glut.position.copy(s),this.glutLicht.position.copy(s)}funke(e,t,n,s,r){let o=e.t[e.i=(e.i+1)%e.t.length],a=Math.random()*Zi,l=Math.random()*2-1,c=Math.sqrt(1-l*l),h=n*(.4+Math.random()*.6);Object.assign(o,{x:t.x,y:t.y,z:t.z,vx:Math.cos(a)*c*h,vy:l*h+n*.25,vz:Math.sin(a)*c*h,l:s,a:s,f:(this._f??=new Map).get(r)||(this._f.set(r,new Je(r)),this._f.get(r))})}rechne(e,t,n,s=1){let r=e.p.geometry.attributes.position,o=e.p.geometry.attributes.color;e.t.forEach((a,l)=>{if(a.l<=0){a.l>-1&&(r.setXYZ(l,999,999,999),a.l=-1);return}a.l-=t,a.vy-=n*t;let c=Math.pow(s,t*60);a.vx*=c,a.vy*=c,a.vz*=c,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t;let h=Math.max(0,a.l/a.a);r.setXYZ(l,a.x,a.y,a.z),o.setXYZ(l,a.f.r*h,a.f.g*h,a.f.b*h*h)}),r.needsUpdate=o.needsUpdate=!0}knall(){this.zuend(!1),this.traeger.visible=!1;let e=260,t=this.m,n=this.traeger.position.clone(),s=new gi(new jt(.24,.17,.025),new bt({color:"#fff",metalness:.6,roughness:.5}),e),r=new At,o=["#7c1f22","#aab4c2","#e0a83c","#c3202b","#1b2030","#f3b51d"],a=Array.from({length:e},(f,g)=>{s.setColorAt(g,new Je(o[g%6]));let b=Math.random()*Zi,m=Math.random()*2-.8,x=3+Math.random()*9;return{p:new O((Math.random()-.5)*3,(Math.random()-.5)*2,(Math.random()-.5)*1.4).add(n),v:new O(Math.cos(b)*x*.8,m*x*.6+1.5,Math.sin(b)*x*.45-1),d:new O(Math.random()*9,Math.random()*9,Math.random()*9),s:.3+Math.random()**3*1.7}});s.frustumCulled=!1,this.szene.add(s);let l=this.punkte(700,1.7,this.szene),c=this.punkte(260,.16,this.szene),h=new En("#ffb04a",900,40);h.position.copy(n).z+=2,this.szene.add(h);for(let f=0;f<700;f++)this.funke(l,n,9,.6+Math.random()*1.3,["#ffb03a","#ff5a1a","#c92a0c","#ffe9a8"][f%4]);for(let f=0;f<260;f++)this.funke(c,n,13,1+Math.random()*2,"#ffc766");this.wackel=3;let u=0,d=5;this.knallTeile=[s,l.p,c.p,h],this.spiele(d,f=>{let g=Math.min(.05,(f-u)*d);u=f,g&&(h.intensity*=Math.pow(.9,g*60),this.rechne(l,g,-.6,.94),this.rechne(c,g,4,.985),a.forEach((b,m)=>{b.v.y-=6.5*g,b.p.addScaledVector(b.v,g),b.p.y<-2.15&&(b.p.y=-2.15,b.v.y*=-.35,b.v.x*=.7,b.v.z*=.7,b.d.multiplyScalar(.6)),r.position.copy(b.p),r.rotation.set(b.d.x*f*2,b.d.y*f*2,b.d.z*f*2),r.scale.setScalar(b.s),r.updateMatrix(),s.setMatrixAt(m,r.matrix)}),s.instanceMatrix.needsUpdate=!0)})}sieg(){this.zuend(!1),this.schweif=this.punkte(160,.22,this.bombe),this.raketen.forEach((e,t)=>setTimeout(()=>{if(!this.lebt||!this.schweif)return;let n=0;this.spiele(2.2,s=>{e.position.y=e.userData.heim.y+14*s*s;let r=e.position.clone();if(s>n&&s<.95)for(let o=0;o<3;o++)this.funke(this.schweif,r,.7,.8,"#ffd27a");n=s},()=>{e.visible=!1})},250+t*420))}ganz(){this.anim.clear(),this.traeger.visible=!0,this.knallTeile?.forEach(e=>this.szene.remove(e)),this.knallTeile=null,this.schweif&&(this.bombe.remove(this.schweif.p),this.schweif=null),this.raketen.forEach(e=>{e.position.copy(e.userData.heim),e.visible=!0}),this.wackel=0,this.nah=this.zielNah=0,this.zuend(!1,1)}dreh(e,t,n){this.zielYaw=e,this.zielPitch=Math.max(-1.25,Math.min(1.25,t)),n&&(this.yaw=this.zielYaw,this.pitch=this.zielPitch)}schieb(e,t){this.zielYaw+=e,this.dreh(this.zielYaw,this.zielPitch+t)}platz(e){return this.module[e].platz}schau(e,t){let n=this.platz(e)>5?Math.PI:0,s=Math.round((this.zielYaw-n)/Zi)*Zi+n;this.dreh(s,0),this.zielNah=t?1:0;let r=this.module[e].g.position;this.nahOrt=new O((n?-1:1)*r.x,r.y,0)}weg(){this.zielNah=0}treffer(e,t){let n=this.flaeche.getBoundingClientRect(),s=new Pr;s.setFromCamera(new be((e-n.left)/n.width*2-1,1-(t-n.top)/n.height*2),this.kam);let r=s.intersectObject(this.bombe,!0).find(o=>o.object.isMesh);return r&&r.object.userData.i!==void 0?r.object.userData.i:-1}groesse(){let e=this.flaeche.parentElement,t=Math.max(1,e.clientWidth),n=Math.max(1,e.clientHeight),s=Math.min(devicePixelRatio||1,this.leinwand?1.5:2,Math.sqrt((this.leinwand?32e5:16e5)/(t*n)))*[1,.85,.72,.6,.5][this.stufe||0];this.r.setPixelRatio(s),this.r.setSize(t,n,!1),this.kam.aspect=t/n;let r=this.kam.fov*Math.PI/360,o=Math.atan(Math.tan(r)*this.kam.aspect);this.abstand=this.leinwand?9.6:Math.max(2.35/Math.tan(o),2.9/Math.tan(r)),this.kam.updateProjectionMatrix()}sparen(e){if(this.stufe>=2&&this.leinwand&&(this.r.shadowMap.needsUpdate=(this.takt=(this.takt||0)+1)%3===0),this.fest||e>250||e<1)return;let t=this.probe??={n:0,s:0};if(t.s+=e,++t.n<70)return;let n=t.s/t.n;if(this.probe=null,n<21){this.zuletzt=n;return}let s=this.stufe||0;if(s===0&&(this.vorher=n),s>=2&&n>this.vorher*.9){this.stufe=0,this.fest=!0,this.r.shadowMap.autoUpdate=!0,this.groesse();return}if(s>=(this.leinwand?4:2)){this.fest=!0;return}this.stufe=s+1,this.stufe>=2&&(this.r.shadowMap.autoUpdate=!1),this.groesse()}bild(e){let t=e-this.letzte,n=Math.max(0,Math.min(.05,t/1e3));this.letzte=e,this.sparen(t),this.zeit+=n;let s=1-Math.pow(6e-4,n),r=1-Math.pow(.02,n);this.selbst&&(this.zielYaw+=this.selbst*n),this.yaw+=(this.zielYaw-this.yaw)*s,this.pitch+=(this.zielPitch-this.pitch)*s,this.nah+=(this.zielNah-this.nah)*s;for(let f of["x","y","s"])this.lage[f]+=(this.zielLage[f]-this.lage[f])*r;let o=this.leinwand?Math.sin(this.zeit*1.3)*.04:0;this.traeger.position.set(this.lage.x,this.lage.y+o-(this.leinwand?0:.32)*(1-this.nah),0),this.traeger.scale.setScalar(this.lage.s),this.kipp.rotation.x=this.pitch,this.bombe.rotation.y=this.yaw,this.podestG&&(this.podestG.position.x=this.lage.x,this.podestG.position.y=-2.4*this.lage.s+this.lage.y,this.podestG.scale.setScalar(this.lage.s));for(let f of this.anim)f.t=Math.min(1,f.t+n/f.dauer),f.f(f.t),f.t>=1&&(this.anim.delete(f),f.fertig?.());if(this.brennt){let f=this.glut.position;for(let g=0;g<(this.leinwand?2:1);g++)this.funke(this.fk,f,1.5,.45,Math.random()<.5?"#ffd27a":"#ff8a2a");this.glutLicht.intensity=5+Math.random()*5,this.glut.scale.setScalar(.8+Math.random()*.6)}this.rechne(this.fk,n,3.2),this.schweif&&this.rechne(this.schweif,n,1);let a=.5+.5*Math.sin(this.zeit*5);this.module?.forEach(f=>{f.fertig||(f.led.material.emissiveIntensity=.5+1.8*a)}),this.wackel=Math.max(0,this.wackel-n*1.9);let l=this.wackel*this.wackel*.06,c=()=>(Math.random()-.5)*l,h=this.nahOrt,u=this.nah,d=this.abstand*(1-u)+3.1*u;this.kam.position.set((h?h.x*u:0)+c(),(this.leinwand?.75:.1)*(1-u)+(h?h.y*u:0)+c(),d+(u?.8*u:0)),this.kam.lookAt((h?h.x*u:0)+c(),(h?h.y*u:0)+(this.leinwand?.12:0)*(1-u),0),this.r.render(this.szene,this.kam)}ende(){this.lebt=!1,cancelAnimationFrame(this.raf),this.beob.disconnect(),this.leere(),this.szene.traverse(e=>{e.geometry?.dispose?.()}),this.umgebung.dispose(),this.r.dispose(),this.r.forceContextLoss()}};var Xd=["#ffc53d","#ff4d3a","#3fb4ff","#8ee04a","#ff5fae","#b98cff"],Yc=i=>i[Math.floor(Math.random()*i.length)],cl=class{constructor(e,t){this.ton=t,this.bild=document.createElement("canvas"),this.feuer=document.createElement("canvas"),this.bild.className="stadt",this.feuer.className="feuer",e.append(this.feuer,this.bild),this.g=this.feuer.getContext("2d"),this.teile=[],this.raketen=[],this.art="fern",this.naechste=0,this.alt=0,this.lebt=!0,this.beob=new ResizeObserver(()=>this.mass()),this.beob.observe(e),this.mass();let n=s=>{this.lebt&&(this.raf=requestAnimationFrame(n),this.zeichne(s))};this.raf=requestAnimationFrame(n)}mass(){let e=this.bild.parentElement,t=this.B=Math.max(1,e.clientWidth),n=this.H=Math.max(1,e.clientHeight),s=this.f=Math.min(1,1400/t);this.feuer.width=t*s,this.feuer.height=n*s,this.g.setTransform(s,0,0,s,0,0),this.bild.width=t,this.bild.height=n,this.stadt(this.bild.getContext("2d"),t,n)}stadt(e,t,n){let s=Nt.zufall(2026),r=n/1080,o=n;e.clearRect(0,0,t,n);let a=(b,m,x,v,A)=>{e.beginPath(),e.moveTo(0,o);let w=R=>n*b-m*r*(Math.sin(R/t*5.2+v)*.6+Math.sin(R/t*11+v*2)*.25+Math.sin(R/t*2.3+v)*.6);for(let R=0;R<=t;R+=8)e.lineTo(R,w(R));e.lineTo(t,o),e.closePath(),e.fillStyle=x,e.fill();for(let R=0;R<A;R++){let E=s()*t,p=w(E)+14*r+s()*90*r;e.fillStyle=`rgba(255,${190+s()*50|0},120,${.25+s()*.5})`,e.fillRect(E,p,2.2*r,2.2*r)}return w},l=a(.6,80,"#131d45",.4,30);a(.68,55,"#0e1739",2.1,90);{let b=t*.86,m=l(b)+4*r;e.fillStyle="#131d45",e.fillRect(b,m-46*r,15*r,50*r),e.beginPath(),e.moveTo(b-3*r,m-46*r),e.lineTo(b+7.5*r,m-66*r),e.lineTo(b+18*r,m-46*r),e.fill(),e.fillStyle="#ffc97a",e.fillRect(b+6*r,m-36*r,3*r,5*r)}let c=(b,m,x,v,A,w,R,E=3.4)=>{for(let p=b+A*.6;p<b+x-E*r;p+=A)for(let _=m+w*.6;_<m+v-E*r;_+=w)s()<R&&(e.fillStyle=s()<.15?"#bcd6ff":`rgba(255,${196+s()*40|0},${110+s()*40|0},${.55+s()*.45})`,e.fillRect(p,_,E*r,E*1.35*r))},h=(b,m,x,v,A)=>{b*=r,m*=r,x*=r;let w=o-x;e.fillStyle=v,e.fillRect(b,w,m,x),A&&(e.beginPath(),e.moveTo(b-4*r,w),e.lineTo(b+m*.5,w-A*r),e.lineTo(b+m+4*r,w),e.fill()),c(b,w,m,x,13*r,18*r,.42)},u=t/r,d="#0a1030",f="#060a20";for(let b=-20;b<u;){let m=50+s()*80;h(b,m,150+s()*90,d,s()<.7?22+s()*26:0),b+=m+2}{let b=u*.155*r,m=118*r,x=610*r,v=o-x,A=e.createLinearGradient(b,0,b+m,0);A.addColorStop(0,"#0c1436"),A.addColorStop(.35,"#2a3c7c"),A.addColorStop(1,"#090f2a"),e.fillStyle=A,e.fillRect(b,v,m,x),e.beginPath(),e.ellipse(b+m/2,v,m/2,9*r,0,0,7),e.fill();for(let w=0;w<27;w++){let R=v+(18+w*21)*r;for(let E=0;E<11;E++){let p=(E+.5)/11*Math.PI,_=b+m/2-Math.cos(p)*m/2*.95;s()<.62&&(e.fillStyle=`rgba(255,${200+s()*40|0},130,${(.35+s()*.65)*(.35+.65*Math.sin(p))})`,e.fillRect(_-3.4*r*Math.sin(p),R,6.8*r*Math.sin(p),9*r))}}e.fillStyle="#1a2653",e.fillRect(b+m*.18,v-26*r,m*.64,22*r),e.fillStyle="#ffcf6a",e.fillRect(b+m*.2,v-18*r,m*.6,7*r),e.fillStyle="#1a2653",e.fillRect(b+m*.48,v-92*r,4*r,68*r),e.fillStyle="#ff4a4a",e.beginPath(),e.arc(b+m*.5,v-94*r,4.5*r,0,7),e.fill()}{let b=u*.29*r,m=o-330*r;e.fillStyle="#0c1335",e.fillRect(b,m,62*r,330*r),e.fillRect(b+50*r,o-215*r,190*r,215*r),e.beginPath(),e.moveTo(b+50*r,o-214*r),e.lineTo(b+78*r,o-300*r),e.lineTo(b+222*r,o-300*r),e.lineTo(b+246*r,o-214*r),e.fill(),e.beginPath(),e.moveTo(b-4*r,m),e.quadraticCurveTo(b+2*r,m-40*r,b+20*r,m-46*r),e.lineTo(b+20*r,m-72*r),e.quadraticCurveTo(b+31*r,m-92*r,b+31*r,m-140*r),e.quadraticCurveTo(b+31*r,m-92*r,b+42*r,m-72*r),e.lineTo(b+42*r,m-46*r),e.quadraticCurveTo(b+60*r,m-40*r,b+66*r,m),e.fill(),e.fillStyle="#ffd98a",e.beginPath(),e.arc(b+31*r,m+44*r,12*r,0,7),e.fill(),e.strokeStyle="#0c1335",e.lineWidth=2*r,e.beginPath(),e.moveTo(b+31*r,m+44*r),e.lineTo(b+31*r,m+35*r),e.moveTo(b+31*r,m+44*r),e.lineTo(b+28*r,m+37*r),e.stroke();for(let x=0;x<5;x++){let v=b+(86+x*32)*r;e.fillStyle="rgba(255,200,110,.75)",e.beginPath(),e.moveTo(v-6*r,o-80*r),e.lineTo(v-6*r,o-150*r),e.quadraticCurveTo(v,o-172*r,v+6*r,o-150*r),e.lineTo(v+6*r,o-80*r),e.fill()}}{let b=u*.76*r,m=84*r,x=330*r;e.fillStyle="#0d1538",e.fillRect(b,o-x,m,x),c(b,o-x,m,x,11*r,15*r,.6),e.fillStyle="#7fb4ff",e.fillRect(b+6*r,o-x+5*r,m-12*r,4*r);let v=u*.9*r;e.fillStyle="#17214d",e.beginPath(),e.arc(v,o-150*r,92*r,Math.PI,0),e.fill(),e.fillRect(v-92*r,o-150*r,184*r,150*r);let A=e.createLinearGradient(v-92*r,0,v+92*r,0);A.addColorStop(0,"rgba(120,170,255,.05)"),A.addColorStop(.35,"rgba(150,190,255,.35)"),A.addColorStop(1,"rgba(120,170,255,0)"),e.fillStyle=A,e.beginPath(),e.arc(v,o-150*r,92*r,Math.PI,0),e.fill();for(let w=0;w<9;w++)e.fillStyle="#ffcf80",e.fillRect(v+(-78+w*18)*r,o-120*r,8*r,34*r)}for(let b=-30;b<u;){let m=60+s()*100;h(b,m,40+s()*80,f,20+s()*34),b+=m+4}let g=e.createLinearGradient(0,n*.72,0,n);g.addColorStop(0,"rgba(5,8,26,0)"),g.addColorStop(1,"rgba(5,8,26,.72)"),e.globalCompositeOperation="source-atop",e.fillStyle=g,e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}zeig(e){this.art=e,this.naechste=0,this.bis=e==="sieg"?performance.now()+22e3:e==="knall"?performance.now()+2500:1/0,e==="spiel"&&(this.raketen=[])}platz(e){let t=e.fern,n=t?34:230,s=Yc(Xd),r=Math.random()<.4?Yc(Xd):s,o=Yc(["kugel","kugel","ring","palme","doppel"]),a=(t?.38:1.9)*this.H/900;for(let l=0;l<n&&this.teile.length<2200;l++){let c=l/n*Math.PI*2+Math.random()*.1,h=(o==="ring"?3.6:o==="doppel"?l%2?4:2:Math.sqrt(Math.random())*4.4)*a;this.teile.push({x:e.x,y:e.y,vx:Math.cos(c)*h,vy:Math.sin(c)*h-(o==="palme"?1.3*a:0),l:1,a:(o==="palme"?.008:.013)*(t?1.3:1),f:l%2?s:r,d:t?1.4:4.6})}if(!t){let l=this.g,c=190*this.H/1080,h=l.createRadialGradient(e.x,e.y,0,e.x,e.y,c);h.addColorStop(0,"#fffbe8"),h.addColorStop(.15,s+"aa"),h.addColorStop(1,s+"00"),l.globalAlpha=1,l.fillStyle=h,l.fillRect(e.x-c,e.y-c,c*2,c*2)}t||this.ton?.peng?.(.24)}zeichne(e){let t=this.g,{B:n,H:s}=this,r=Math.max(0,Math.min(3,(e-this.alt)/16.7));if(this.alt=e,this.art!=="spiel"&&e>this.naechste&&e<this.bis){let o=this.art==="sieg";for(let a=0;a<(o?2:1);a++){let l=n*(.08+Math.random()*.84);this.raketen.push({x:l,y:s*(o?.9:.66),vx:(Math.random()-.5)*(o?1.6:.4),vy:-s/(o?60:150)*(.8+Math.random()*.35),z:e+(o?720:620)+Math.random()*260,fern:!o})}this.naechste=e+(o?430:1500+Math.random()*1800)}if(!this.teile.length&&!this.raketen.length){this.leer||(t.clearRect(0,0,n,s),this.leer=!0);return}this.leer=!1,t.globalCompositeOperation="destination-out",t.globalAlpha=(this.nr=(this.nr||0)+1)%6?.05:.36,t.fillStyle="#000",t.fillRect(0,0,n,s),t.globalCompositeOperation="source-over",t.lineCap="round",this.raketen=this.raketen.filter(o=>(o.x+=o.vx*r,o.y+=o.vy*r,o.vy*=.992,e>o.z?(this.platz(o),!1):(t.globalAlpha=.8,t.strokeStyle="#ffe2a0",t.lineWidth=o.fern?1.2:2.6,t.beginPath(),t.moveTo(o.x,o.y),t.lineTo(o.x-o.vx*5,o.y-o.vy*5),t.stroke(),!0))),this.teile=this.teile.filter(o=>(o.x+=o.vx*r,o.y+=o.vy*r,o.vx*=.982,o.vy=o.vy*.982+.032*r,o.l-=o.a*r,o.l<=0?!1:(t.globalAlpha=Math.min(1,o.l*1.6),t.strokeStyle=o.l>.93?"#fff":o.f,t.lineWidth=o.d,t.beginPath(),t.moveTo(o.x,o.y),t.lineTo(o.x-o.vx*6,o.y-o.vy*6),t.stroke(),!0))),t.globalAlpha=1,t.globalCompositeOperation="source-over"}ende(){this.lebt=!1,cancelAnimationFrame(this.raf),this.beob.disconnect(),this.bild.remove(),this.feuer.remove()}};var zb=i=>i[Math.floor(Math.random()*i.length)],Jc=i=>Nt.stufen.find(e=>e.id===i),$d=i=>Nt.module.find(e=>e.id===i).name,Fb=()=>new Proxy({},{get:(i,e)=>e in i?i[e]:()=>{},set:(i,e,t)=>(i[e]=t,!0)});function Ob(i){let{ton:e}=i,t=Gd('<div class="bombe leinwand"><div class="himmel"></div><div class="buehne"><canvas></canvas></div><div class="blitz"></div><div class="hud"></div><div class="spruch" role="status"></div></div>');i.root.append(t);let n=W=>t.querySelector(W),s=n(".hud"),r=new cl(n(".himmel"),e),o;try{o=new ll(n(".buehne canvas"),{leinwand:!0})}catch(W){console.error(W),o=Fb()}let a={phase:"wahl",runde:1,siege:0,knaller:0,extra:!1,stufe:"einstieg",dran:null,seiten:{},...i.gemerkt?.()},l=null,c=-1,h=-1,u=0,d=0,f=!0,g=0,b=0,m=()=>i.spieler(),x=()=>m().filter(W=>W.online!==!1),v=W=>m().find(j=>j.id===W),A=()=>{l=Dh.runde(Nt.zufall(a.seed),a.stufe)},w=()=>{let{phase:W,runde:j,siege:Ie,knaller:fe,extra:Ee,stufe:ae,dran:V,seiten:ee,seed:P,rn:B,fertig:G,fehler:ie,rest:ue,voll:Ne,sieg:xe,warum:Ae,grund:k}=a;i.merk?.({phase:W,runde:j,siege:Ie,knaller:fe,extra:Ee,stufe:ae,dran:V,seiten:ee,seed:P,rn:B,fertig:G,fehler:ie,rest:ue,voll:Ne,sieg:xe,warum:Ae,grund:k})},R=()=>{w(),Q(),i.neu()};a.seed!==void 0&&(A(),(a.phase==="spiel"||a.phase==="zaehl")&&(a.phase="pause",a.grund="Die Leinwand wurde neu geladen."));let E=W=>{let j=m(),Ie=j.findIndex(fe=>fe.id===W);for(let fe=1;fe<=j.length;fe++){let Ee=j[(Ie+fe+j.length)%j.length];if(Ee.online!==!1)return Ee.id}return null};function p(W){if(!l)return;let j=l.module.map(ee=>ee.typ),Ie=m(),fe=Ie.findIndex(ee=>ee.id===a.dran),Ee=[...Ie.slice(fe+1),...Ie.slice(0,Math.max(0,fe))].filter(ee=>ee.id!==a.dran&&ee.online!==!1).map(ee=>ee.id);if(W&&(a.seiten={}),delete a.seiten[a.dran],!Ee.length)return;if(W){let ee=Math.max(j.length,Ee.length);for(let P=0;P<ee;P++){let B=Ee[(P+a.runde)%Ee.length],G=j[P%j.length];(a.seiten[B]??=[]).includes(G)||a.seiten[B].push(G)}return}let ae=ee=>Ee.filter(P=>a.seiten[P]?.includes(ee)).length,V=()=>Ee.slice().sort((ee,P)=>(a.seiten[ee]?.length||0)-(a.seiten[P]?.length||0))[0];for(let ee of Ee)a.seiten[ee]?.length||(a.seiten[ee]=[j.slice().sort((P,B)=>ae(P)-ae(B))[0]]);for(let ee of j)ae(ee)||a.seiten[V()].push(ee)}function _(){a.phase="wahl",l=null,delete a.seed,o.ganz(),r.zeig("fern"),(!v(a.dran)||v(a.dran).online===!1)&&(a.dran=E(a.dran)),T(),R()}function T(){o.runde({typen:Nt.module.map(W=>W.id),M:{serie:"JE4-NA7",batterien:3,schilder:{HUI:!0,ZACK:!0},aufkleber:"Katze"},fertig:[]}),o.uhrWert=300,o.uhrS=-1,o.uhr(300,!1),o.zuend(!0,1)}function S(W){x().length&&(a.stufe=W,(!v(a.dran)||v(a.dran).online===!1)&&(a.dran=E(a.dran)),a.seed=Math.floor(Math.random()*2**31),a.rn=Date.now(),A(),a.fertig=l.module.map(()=>!1),a.fehler=0,a.voll=a.rest=(Jc(W).zeit+(a.extra?120:0))*1e3,a.phase="bereit",c=-1,p(!0),e.wusch(),o.ganz(),C(),r.zeig("fern"),R())}function C(){o.uhrWert=Math.ceil(a.rest/1e3),o.runde({typen:l.module.map(W=>W.typ),M:l.M,fertig:a.fertig,fehler:a.fehler}),h=-1,U()}function D(){if(a.phase!=="bereit"&&a.phase!=="pause")return;if(x().length<2){re("Ihr braucht mindestens zwei Handys.",!0);return}if(v(a.dran)?.online===!1){re(`Das Handy von ${v(a.dran).name} fehlt.`,!0);return}a.phase==="bereit"&&(o.selbst=0,o.dreh(Math.round((o.zielYaw||0)/(2*Math.PI))*2*Math.PI-.38,.2)),a.phase="zaehl",a.grund="",r.zeig("spiel");let W=3;R(),clearInterval(d);let j=()=>{let Ie=n(".drei");Ie&&(Ie.textContent=W,Ie.style.animation="none",Ie.offsetWidth,Ie.style.animation=""),e.ton(W?440:880,.18,{typ:"square",laut:.12})};j(),d=setInterval(()=>{if(--W>0){j();return}clearInterval(d),e.ton(880,.5,{typ:"square",laut:.14}),a.phase="spiel",u=performance.now(),R()},900)}function L(W=""){a.phase!=="spiel"&&a.phase!=="zaehl"||(Z(),!(a.phase!=="spiel"&&a.phase!=="zaehl")&&(clearInterval(d),a.phase="pause",a.grund=W,R()))}function F(){if(!l||a.phase==="ende")return;let W=E(a.dran);!W||W===a.dran||(a.phase!=="bereit"&&L(),a.dran=W,p(a.phase==="bereit"),c=-1,R())}function H(W,j){a.phase="ende",a.sieg=W,a.warum=j,a[W?"siege":"knaller"]++,a.runde++;let Ie=a.dran;a.dran=E(Ie),a.warDran=Ie;let fe=a.rn;n(".spruch").className="spruch",i.spieler().forEach(Ee=>i.direkt(Ee.id,{t:"ende",sieg:W})),t.classList.remove("eng"),W?(e.sieg(),o.zielPitch=.12,o.zielLage={x:0,y:-.02,s:.56},o.sieg(),setTimeout(()=>f&&a.phase==="ende"&&r.zeig("sieg"),900)):(e.peng(.9),e.rausch(2.6,.7,260),e.ton(70,1.6,{typ:"sawtooth",laut:.4,zu:24}),setTimeout(()=>f&&e.peng(.5),260),o.knall(),t.classList.add("knall"),setTimeout(()=>t.classList.remove("knall"),1700)),w(),Q(!0),i.neu(),setTimeout(()=>{f&&a.phase==="ende"&&a.rn===fe&&Q()},W?1700:1900)}function Z(){if(!f||a.phase!=="spiel")return;let W=performance.now();if(a.rest-=W-u,u=W,a.rest<=0){a.rest=0,U(),H(!1,"Die Zeit ist abgelaufen.");return}U(),W-g>2e3&&(g=W,m().forEach(j=>j.online!==!1&&i.direkt(j.id,{t:"uhr",rest:a.rest,rn:a.rn}))),W-b>3e3&&(b=W,w())}function U(){let W=Math.ceil(a.rest/1e3);if(o.zuend(a.phase!=="ende",a.rest/(a.voll||1)),W===h)return;h=W,o.uhr(W,W<=30);let j=n(".uhr b");j&&(j.textContent=Xr(W));let Ie=W<=30&&a.phase==="spiel";t.classList.toggle("eng",Ie),a.phase==="spiel"&&(e.tick(Ie),W<=10&&e.ton(W%2?660:880,.12,{typ:"square",laut:.08}))}let J=setInterval(Z,80),$=0;function re(W,j){let Ie=n(".spruch");Ie.textContent=W,Ie.className="spruch da"+(j?" rot":""),clearTimeout($),$=setTimeout(()=>{Ie.className="spruch"},3200)}let pe=(W,j="froh")=>{try{return`<span class="figur" style="--f:${W.farbe||"#ffc53d"}">${$n(W.obst,j)}</span>`}catch{return`<span class="figur punktf" style="--f:${W.farbe||"#ffc53d"}"></span>`}},ve=()=>`<ul class="seitenliste">${m().filter(W=>W.id!==a.dran&&a.seiten[W.id]).map(W=>`<li class="${W.online===!1?"fort":""}">${pe(W)}<b>${Os(W.name)}</b><span>${a.seiten[W.id].map(j=>`${Xc(j)}${$d(j)}`).join("</span><span>")}</span></li>`).join("")}</ul>`,Fe=()=>`<div class="sicherungen" role="img" aria-label="${3-a.fehler} von 3 Sicherungen \xFCbrig">${[0,1,2].map(W=>`<i class="${W<a.fehler?"durch":""}"></i>`).join("")}</div>`;function Q(W){let j=v(a.dran),Ie=a.phase,fe=j?Os(j.name):"";if(t.dataset.phase=Ie,o.selbst=Ie==="wahl"||Ie==="bereit"?.28:0,Ie!=="ende"&&(o.zielLage=Ie==="wahl"?{x:1.95,y:.6,s:.62}:Ie==="bereit"?{x:-1.85,y:-.08,s:.8}:{x:0,y:-.1,s:.85}),W){s.innerHTML="";return}if(Ie==="wahl")s.innerHTML=`<div class="wahl"><h1 class="titel">F\xFCnf vor <em>Wumms</em></h1><p class="lage">Die Bombe tickt mitten im Wohnzimmer. Eine Person kann sie bedienen, alle anderen haben die Anleitung auf dem Handy. Redet miteinander.</p>
        <p class="stand">${j?`Als N\xE4chstes entsch\xE4rft <b>${fe}</b>`:"Verbindet eure Handys"}${a.siege+a.knaller?`<span>${a.siege} gerettet, ${a.knaller} geknallt</span>`:""}</p></div>
        <div class="stufen">${Nt.stufen.map((Ee,ae)=>`<button type="button" data-stufe="${Ee.id}"><i class="staerke">${"<u></u>".repeat(ae+1)}</i><b class="titel">${Ee.name}</b><span>${Ee.was}</span><small>${Ee.module} Module, ${Xr(Ee.zeit+(a.extra?120:0))}</small></button>`).join("")}</div>
        <div class="unten"><button type="button" data-tu="extra" aria-pressed="${a.extra}"><i class="haken"></i>2 Minuten mehr Zeit</button><button type="button" data-tu="zurueck">Andere Spiele</button></div>`;else if(Ie==="bereit")s.innerHTML=`<div class="ansage"><p class="klein">Runde ${a.runde}, ${Jc(a.stufe).name}</p><h2 class="titel">${j?pe(j,"denkt"):""}${fe} entsch\xE4rft</h2>${ve()}<div class="knoepfe"><button type="button" class="haupt" data-tu="los">Countdown starten</button><button type="button" data-tu="ersatz">Jemand anderes</button><button type="button" data-tu="wahl">Zur\xFCck</button></div></div>`;else if(Ie==="ende"){let Ee=l?a.fertig.filter(V=>!V).length:0,ae=v(a.warDran);s.innerHTML=`<div class="ergebnis ${a.sieg?"gut":"schlecht"}"><h2 class="titel">${a.sieg?"Wohnzimmer gerettet":"Wumms!"}</h2><p>${a.sieg?`${Xr(Math.ceil(a.rest/1e3))} \xFCbrig, ${["keine Sicherung","eine Sicherung","zwei Sicherungen"][a.fehler]} verloren${ae?`. Gute H\xE4nde, ${Os(ae.name)}`:""}.`:`${a.warum} ${Ee===1?"Ein Modul war":Ee+" Module waren"} noch offen.`}</p><p class="klein">${j?`Als N\xE4chstes entsch\xE4rft <b>${fe}</b>, die Seiten wandern weiter.`:""}</p><div class="knoepfe"><button type="button" class="haupt" data-tu="nochmal">N\xE4chste Runde</button><button type="button" data-tu="wahl">Andere Stufe</button></div></div>`}else s.innerHTML=`<div class="oben"><div class="uhr"><b>${Xr(Math.ceil(a.rest/1e3))}</b>${Fe()}</div><div class="amwerk">${j?pe(j,"denkt"):""}<div><b class="titel">${fe}</b><span>entsch\xE4rft</span></div></div></div>
        <div class="fuss">${l.module.map((Ee,ae)=>`<div class="mstand ${a.fertig[ae]?"fertig":""} ${c===ae?"blick":""}">${Xc(Ee.typ)}<b>${$d(Ee.typ)}</b><small>${m().filter(V=>a.seiten[V.id]?.includes(Ee.typ)).map(V=>Os(V.name)).join(", ")||"niemand"}</small></div>`).join("")}</div>
        ${Ie==="zaehl"?'<div class="drei titel">3</div>':""}${Ie==="pause"?`<div class="pausiert"><h2 class="titel">Pause</h2><p>${Os(a.grund||"Die Uhr steht.")}</p><div class="knoepfe"><button type="button" class="haupt" data-tu="los">Weiter</button><button type="button" data-tu="ersatz">Jemand anderes \xFCbernimmt</button><button type="button" data-tu="wahl">Runde abbrechen</button></div></div>`:'<button type="button" class="pausek" data-tu="pause">Pause</button>'}`}let ge={los:D,pause:()=>L(),ersatz:F,wahl:_,nochmal:()=>S(a.stufe),extra:()=>{a.extra=!a.extra,R()},zurueck:()=>i.zurueck()};s.addEventListener("click",W=>{let j=W.target.closest("button");j&&(e.start(),e.klick(),j.dataset.stufe?S(j.dataset.stufe):ge[j.dataset.tu]?.())});let De=W=>{if(!W.target.closest?.("button,input")&&(W.key===" "||W.key==="Enter")){let j={bereit:D,spiel:L,pause:D,ende:ge.nochmal}[a.phase];j&&(W.preventDefault(),j())}};addEventListener("keydown",De);let Oe=W=>{let j=v(W);return!!j&&(j.host||!x().some(Ie=>Ie.host))};return v(a.dran)||(a.dran=E(null)),document.fonts.load("800 40px Titel").then(()=>document.fonts.load("600 40px Eng")).catch(()=>{}).then(()=>{f&&(l?(C(),a.phase==="ende"?(o.zuend(!1),r.zeig("fern")):r.zeig(a.phase==="bereit"?"fern":"spiel")):T(),Q())}),Q(),i.neu(),{nachricht(W,j){let Ie=W===a.dran;if(j.t==="dreh"){Ie&&["zaehl","spiel"].includes(a.phase)&&c<0&&o.dreh(+j.y||0,+j.p||0);return}if(j.t==="blick"){Ie&&l&&["zaehl","spiel","pause"].includes(a.phase)&&(c=l.module[j.i]?j.i:-1,c>=0&&o.schau(c,!1),Q());return}if(j.t==="gut"||j.t==="fehler"){if(!Ie||j.rn!==a.rn||a.phase!=="spiel"||a.fertig[j.i]!==!1||(Z(),a.phase!=="spiel"))return;if(j.t==="gut"){if(a.fertig[j.i]=!0,o.fertig(j.i),a.fertig.every(Boolean)){H(!0);return}e.gut(),re(zb(["Eins weniger.","L\xE4uft bei euch.","Die Bombe schmollt.","Sauber."]))}else{if(a.fehler++,e.falsch(),e.rausch(.3,.35,3200),o.fehler(a.fehler),t.classList.remove("autsch"),t.offsetWidth,t.classList.add("autsch"),m().forEach(fe=>i.direkt(fe.id,{t:"fehler"})),a.fehler>=3){H(!1,"Die dritte Sicherung ist durch.");return}re(`${String(j.warum||"").slice(0,80)} Noch ${3-a.fehler} ${a.fehler===2?"Sicherung":"Sicherungen"}.`,!0)}R();return}if(j.t==="stufe"&&Oe(W)&&["wahl","ende"].includes(a.phase)&&Jc(j.id))S(j.id);else if(j.t==="tu"&&ge[j.was]){let fe=Oe(W)||Ie&&["los","pause","nochmal"].includes(j.was)||j.was==="pause",Ee={extra:["wahl"],nochmal:["ende"],wahl:["bereit","pause","ende"],ersatz:["bereit","pause"],los:["bereit","pause"],pause:["spiel","zaehl"],zurueck:["wahl"]}[j.was].includes(a.phase);fe&&Ee&&ge[j.was]()}},sicht(W){let j=v(a.dran),Ie=W===a.dran,fe={phase:a.phase,runde:a.runde,siege:a.siege,knaller:a.knaller,extra:a.extra,stufe:a.stufe,stufen:Nt.stufen.map(({id:Ee,name:ae,was:V,module:ee,zeit:P})=>({id:Ee,name:ae,was:V,module:ee,zeit:P})),darf:Oe(W),am:Ie,dran:j?{name:j.name,farbe:j.farbe}:null,zuWenig:x().length<2};return a.phase==="ende"?{...fe,sieg:a.sieg,warum:a.warum,rest:a.rest}:!l||a.phase==="wahl"?fe:(Object.assign(fe,{rn:a.rn,rest:a.rest,laeuft:a.phase==="spiel",fehler:a.fehler,grund:a.grund,geloest:a.fertig.filter(Boolean).length,zahl:l.module.length}),Ie?a.phase==="bereit"?fe:{...fe,M:l.M,fertig:a.fertig,module:l.module.map(({typ:Ee,a:ae,loesung:V})=>({typ:Ee,a:ae,loesung:V})),dreh:[o.zielYaw,o.zielPitch]}:{...fe,seiten:a.seiten[W]||[]})},leute(){v(a.dran)?v(a.dran).online===!1&&(["spiel","zaehl"].includes(a.phase)?L(`Das Handy von ${v(a.dran).name} ist weg.`):a.phase==="wahl"&&(a.dran=E(a.dran))):(l&&["spiel","zaehl","pause","bereit"].includes(a.phase)&&L("Wer entsch\xE4rft hat, ist weg."),a.dran=E(null)),l&&a.phase!=="ende"&&p(!1),w(),(a.phase!=="ende"||s.innerHTML)&&Q(),i.neu()},ende(){f=!1,clearInterval(J),clearInterval(d),removeEventListener("keydown",De),o.ende(),r.ende(),t.remove()},_:{G:a,get R(){return l},b3:o}}}var Zd={id:"bombe",name:"F\xFCnf vor Wumms",start:Ob};var Yd={quiz:Lh,bombe:Zd},ai=i=>document.querySelector(i),Kd="silvester-show",Kc=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Bb=()=>{try{let i=JSON.parse(localStorage.getItem(Kd));return i&&Date.now()-i.zeit<14*36e5?i:null}catch{return null}},lt=Bb()||{code:yh(),spieler:[],spiel:null,merk:{}},hl=new URLSearchParams(location.search).get("raum");hl&&/^[A-Z2-9]{6}$/.test(hl)&&hl!==lt.code&&Object.assign(lt,{code:hl,spieler:[],spiel:null,merk:{}});lt.spieler.forEach(i=>{i.online=!1,i.letzt=0});var $r=()=>{try{localStorage.setItem(Kd,JSON.stringify({...lt,zeit:Date.now()}))}catch{}},sn=null,Qc=null,jc=new URL("h/",location.href.split(/[?#]/)[0]).href+"#"+lt.code;function Qd(i){let e=_h(0,"M");e.addData(jc),e.make();let t=e.getModuleCount(),n="";for(let s=0;s<t;s++)for(let r=0;r<t;r++)e.isDark(s,r)&&(n+=`M${r} ${s}h1v1h-1Z`);return`<svg viewBox="-2 -2 ${t+4} ${t+4}" style="width:${i}px" shape-rendering="crispEdges" role="img" aria-label="QR-Code zum Mitspielen"><path fill="#fff" d="M-2-2h${t+4}v${t+4}h-${t+4}Z"/><path fill="#060a1c" d="${n}"/></svg>`}var Hb=()=>jc.replace(/^https?:\/\//,"").replace(/\/?#.*/,""),eh=ai("#lobby .buehne");eh.innerHTML=`<div class="grund"></div><section class="links"><h1 class="titel">Silvester<br><em>Show</em></h1><div class="qr">${Qd(430)}</div><p>Handykamera drauf halten<br><b>${Kc(Hb())}</b>, Code <b class="code">${lt.code}</b></p></section><section class="rechts"><div class="leute"></div><div class="spiele"><button type="button" data-spiel="quiz"><span class="bild">${["apfel","zitrone","blaubeere"].map((i,e)=>$n(i,["froh","buzz","froh"][e])).join("")}</span><b class="titel">Obsthof Duell</b><span>Quizshow \xFCber 2026: raten, sch\xE4tzen, einf\xE4rben, buzzern</span></button><button type="button" data-spiel="bombe"><span class="bild"><svg viewBox="0 0 200 150"><path d="M118 44Q132 14 158 26" fill="none" stroke="#d9b26a" stroke-width="7"/><path d="M158 26l-4-20 11 13 15-10-7 16 16 8-19 2-3 17-8-15-17 5Z" fill="#ffc53d"/><circle cx="92" cy="92" r="52" fill="#1b2136" stroke="#5a6a92" stroke-width="5"/><path d="M92 40l18-10 20 13-7 19Z" fill="#5a6a92"/><path d="M60 78q8-18 25-22" stroke="#9db4dc" stroke-width="8" stroke-linecap="round" fill="none"/><rect x="58" y="88" width="68" height="28" rx="5" fill="#050807"/><text x="92" y="110" text-anchor="middle" font-family="Titel" font-weight="800" font-size="25" fill="#ff5a3c">00:05</text></svg></span><b class="titel">F\xFCnf vor Wumms</b><span>Einer entsch\xE4rft am Handy, die anderen haben das Handbuch</span></button></div></section>`;var jd=()=>{let i=Math.min(innerWidth/1920,innerHeight/1080);eh.style.transform=`translate(-50%,-50%) scale(${i})`};addEventListener("resize",jd);jd();var Jd="";function th(){let i=lt.spieler.length?lt.spieler.map(e=>`<div class="gast ${e.online?"":"weg"}" style="--p:${Xn(e.obst)}">${$n(e.obst,e.online?"froh":"denkt")}<b class="titel">${Kc(e.name)}</b>${e.host?"<small>Spielleitung</small>":e.online?"":"<small>offline</small>"}<button type="button" data-raus="${e.id}" aria-label="${Kc(e.name)} entfernen">\xD7</button></div>`).join(""):"<p>Noch niemand da. Der Erste, der scannt, darf sich das Obst aussuchen.</p>";i!==Jd&&(Jd=i,eh.querySelector(".leute").innerHTML=i)}document.addEventListener("click",i=>{let e=i.target.closest("[data-spiel],[data-raus],[data-menue]");if(!e)return;ui.start(),e.dataset.spiel&&ul(e.dataset.spiel),e.dataset.raus&&(lt.spieler=lt.spieler.filter(n=>n.id!==e.dataset.raus),sh());let t=e.dataset.menue;t==="ton"&&(ui.schalte(),ai("[data-menue=ton]").textContent=ui.an?"Ton an":"Ton aus"),t==="qr"&&nh(),t==="voll"&&ef(),t==="lobby"&&ih()});var ef=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{});function nh(){let i=ai("#qr");i.hidden=!i.hidden,i.hidden||(i.innerHTML=`<div>${Qd(620)}<p class="titel">Code ${lt.code}</p></div>`)}ai("#qr").addEventListener("click",nh);addEventListener("keydown",i=>{i.ctrlKey||i.metaKey||((i.key==="q"||i.key==="Q")&&nh(),(i.key==="v"||i.key==="V")&&ef(),(i.key==="m"||i.key==="M")&&ai("[data-menue=ton]").click())});addEventListener("pointerdown",()=>ui.start());var Gb=(i,e)=>({root:e,ton:ui,spieler:()=>lt.spieler.map(({letzt:t,...n})=>({...n,farbe:Xn(n.obst)})),neu:Zr,direkt:(t,n)=>Qc?.direkt(t,{spiel:i,d:n}),merk:t=>{lt.merk[i]=t,$r()},gemerkt:()=>lt.merk[i]||null,zurueck:ih});function ul(i,e){if(sn&&tf(),!Yd[i])return;lt.spiel=i;let t=document.createElement("div");t.id="spiel",document.body.append(t),ai("#lobby").hidden=!0,document.body.dataset.spiel=i,e||ui.wusch(),sn=Yd[i].start(Gb(i,t)),sn.id=i,$r(),Zr()}function tf(){try{sn?.ende()}catch(i){console.error(i)}sn=null,ai("#spiel")?.remove(),delete document.body.dataset.spiel}function ih(){tf(),lt.spiel=null,ai("#lobby").hidden=!1,th(),$r(),Zr()}function Zr(){Qc?.neu(()=>lt.spieler.map(i=>i.id))}function sh(){$r(),th(),sn?.leute?.(),Zr()}function Vb(i,e){let t=lt.spieler.find(r=>r.id===i),n=e.person,s=!1;if(!t){if(!n?.name||lt.spieler.length>=9)return;t={id:i,name:"",obst:null,host:!1,online:!0},lt.spieler.push(t),s=!0,ui.dazu()}if(t.letzt=Date.now(),t.online||(t.online=!0,s=!0),n&&n.stand!==t.stand){t.stand=n.stand,s=!0,t.name=String(n.name||"").trim().slice(0,14)||"Gast";let r=o=>!lt.spieler.some(a=>a!==t&&a.obst===o);t.obst=Qr.some(o=>o.id===n.obst)&&r(n.obst)?n.obst:t.obst&&r(t.obst)?t.obst:(Qr.find(o=>r(o.id))||Qr[0]).id,t.host=!!n.host&&!lt.spieler.some(o=>o!==t&&o.host&&o.online),t.host&&lt.spieler.forEach(o=>{o!==t&&(o.host=!1)})}s&&sh()}setInterval(()=>{let i=!1;for(let e of lt.spieler)e.online&&Date.now()-e.letzt>11e3&&(e.online=!1,i=!0);i&&sh()},2e3);function nf(i){let e=lt.spieler.find(n=>n.id===i);if(!e)return{raus:!0};let t=null;if(sn?.sicht)try{t=sn.sicht(i)}catch(n){console.error(n)}return{ich:{name:e.name,obst:e.obst,host:e.host},belegt:lt.spieler.filter(n=>n!==e).map(n=>n.obst),leiter:lt.spieler.find(n=>n.host)?.name||null,leute:lt.spieler.map(n=>({name:n.name,obst:n.obst,online:n.online})),spiel:sn?.id||null,d:t}}function Wb(i,e,t){if(!e)return;let n=lt.spieler.find(s=>s.id===i);if(e.rahmen){if(!n?.host)return;e.rahmen==="spiel"&&ul(e.id),e.rahmen==="lobby"&&ih();return}sn&&e.spiel===sn.id&&sn.nachricht&&sn.nachricht(i,e.d,t)}var qb=(i,e)=>{let t=ai("#netz");t.className=i?e>1?"gut":"halb":"weg",t.textContent=i?"":"Kein Internet. Der Laptop verbindet sich neu.",t.title=i?`${e} von 2 Verbindungen`:"keine Verbindung"},Xb,sf=async()=>{try{document.visibilityState==="visible"&&(Xb=await navigator.wakeLock?.request("screen"))}catch{}};document.addEventListener("visibilitychange",sf);sf();th();$r();lt.spiel&&ul(lt.spiel,!0);Qc=await Mh({code:lt.code,sicht:nf,nachricht:Wb,puls:Vb,status:qb});Zr();window.SHOW={sichtFuer:nf,get zustand(){return lt},get spiel(){return sn},starte:ul,link:jc};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
