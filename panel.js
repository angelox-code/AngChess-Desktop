(()=>{function kr(t){return t!==null?{comment:t,variations:[]}:{variations:[]}}function zr(t,e,x,n,r){let a={move:t,variations:r};return e&&(a.suffix=e),x&&(a.nag=x),n!==null&&(a.comment=n),a}function wr(...t){let[e,...x]=t,n=e;for(let r of x)r!==null&&(n.variations=[r,...r.variations],r.variations=[],n=r);return e}function vr(t,e){if(e.marker&&e.marker.comment){let x=e.root;for(;;){let n=x.variations[0];if(!n){x.comment=e.marker.comment;break}x=n}}return{headers:t,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function Mr(t,e){function x(){this.constructor=t}x.prototype=e.prototype,t.prototype=new x}function _x(t,e,x,n){var r=Error.call(this,t);return Object.setPrototypeOf&&Object.setPrototypeOf(r,_x.prototype),r.expected=e,r.found=x,r.location=n,r.name="SyntaxError",r}Mr(_x,Error);function Pe(t,e,x){return x=x||" ",t.length>e?t:(e-=t.length,x+=x.repeat(e),t+x.slice(0,e))}_x.prototype.format=function(t){var e="Error: "+this.message;if(this.location){var x=null,n;for(n=0;n<t.length;n++)if(t[n].source===this.location.source){x=t[n].text.split(/\r\n|\n|\r/g);break}var r=this.location.start,a=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(r):r,i=this.location.source+":"+a.line+":"+a.column;if(x){var s=this.location.end,o=Pe("",a.line.toString().length," "),l=x[r.line-1],g=r.line===s.line?s.column:l.length+1,y=g-r.column||1;e+=`
 --> `+i+`
`+o+` |
`+a.line+" | "+l+`
`+o+" | "+Pe("",r.column-1," ")+Pe("",y,"^")}else e+=`
 at `+i}return e};_x.buildMessage=function(t,e){var x={literal:function(l){return'"'+r(l.text)+'"'},class:function(l){var g=l.parts.map(function(y){return Array.isArray(y)?a(y[0])+"-"+a(y[1]):a(y)});return"["+(l.inverted?"^":"")+g.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(l){return l.description}};function n(l){return l.charCodeAt(0).toString(16).toUpperCase()}function r(l){return l.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(g){return"\\x0"+n(g)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(g){return"\\x"+n(g)})}function a(l){return l.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(g){return"\\x0"+n(g)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(g){return"\\x"+n(g)})}function i(l){return x[l.type](l)}function s(l){var g=l.map(i),y,_;if(g.sort(),g.length>0){for(y=1,_=1;y<g.length;y++)g[y-1]!==g[y]&&(g[_]=g[y],_++);g.length=_}switch(g.length){case 1:return g[0];case 2:return g[0]+" or "+g[1];default:return g.slice(0,-1).join(", ")+", or "+g[g.length-1]}}function o(l){return l?'"'+r(l)+'"':"end of input"}return"Expected "+s(t)+" but "+o(e)+" found."};function Ir(t,e){e=e!==void 0?e:{};var x={},n=e.grammarSource,r={pgn:yt},a=yt,i="[",s='"',o="]",l=".",g="O-O-O",y="O-O",_="0-0-0",f="0-0",u="$",h="{",z="}",b=";",I="(",m0=")",G="1-0",W0="0-1",ux="1/2-1/2",P="*",H=/^[a-zA-Z]/,i0=/^[^"]/,V=/^[0-9]/,C0=/^[.]/,L=/^[a-zA-Z1-8\-=]/,B=/^[+#]/,q=/^[!?]/,u0=/^[^}]/,H0=/^[^\r\n]/,N0=/^[ \t\r\n]/,F0=l0("tag pair"),v0=j("[",!1),ot=j('"',!1),vn=j("]",!1),Mn=l0("tag name"),De=M0([["a","z"],["A","Z"]],!1,!1),In=l0("tag value"),ct=M0(['"'],!0,!1),Ln=l0("move number"),Vx=M0([["0","9"]],!1,!1),Sn=j(".",!1),st=M0(["."],!1,!1),An=l0("standard algebraic notation"),Dn=j("O-O-O",!1),Bn=j("O-O",!1),Pn=j("0-0-0",!1),Hn=j("0-0",!1),ft=M0([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),Gn=M0(["+","#"],!1,!1),Nn=l0("suffix annotation"),dt=M0(["!","?"],!1,!1),Tn=l0("NAG"),qn=j("$",!1),Rn=l0("brace comment"),On=j("{",!1),ut=M0(["}"],!0,!1),En=j("}",!1),Un=l0("rest of line comment"),Kn=j(";",!1),lt=M0(["\r",`
`],!0,!1),Qn=l0("variation"),Vn=j("(",!1),Yn=j(")",!1),Jn=l0("game termination marker"),jn=j("1-0",!1),Fn=j("0-1",!1),Zn=j("1/2-1/2",!1),Xn=j("*",!1),$n=l0("whitespace"),bt=M0([" ","	","\r",`
`],!1,!1),xr=function(p,C){return vr(p,C)},er=function(p){return Object.fromEntries(p)},tr=function(p,C){return[p,C]},nr=function(p,C){return{root:p,marker:C}},rr=function(p,C){return wr(kr(p),...C.flat())},ar=function(p,C,k,M,S){return zr(p,C,k,M,S)},ir=function(p){return p},or=function(p){return p.replace(/[\r\n]+/g," ")},cr=function(p){return p.trim()},sr=function(p){return p},fr=function(p,C){return{result:p,comment:C}},W=e.peg$currPos|0,lx=[{line:1,column:1}],k0=W,Yx=e.peg$maxFailExpected||[],w=e.peg$silentFails|0,wx;if(e.startRule){if(!(e.startRule in r))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');a=r[e.startRule]}function j(p,C){return{type:"literal",text:p,ignoreCase:C}}function M0(p,C,k){return{type:"class",parts:p,inverted:C,ignoreCase:k}}function dr(){return{type:"end"}}function l0(p){return{type:"other",description:p}}function _t(p){var C=lx[p],k;if(C)return C;if(p>=lx.length)k=lx.length-1;else for(k=p;!lx[--k];);for(C=lx[k],C={line:C.line,column:C.column};k<p;)t.charCodeAt(k)===10?(C.line++,C.column=1):C.column++,k++;return lx[p]=C,C}function ht(p,C,k){var M=_t(p),S=_t(C),R={source:n,start:{offset:p,line:M.line,column:M.column},end:{offset:C,line:S.line,column:S.column}};return R}function v(p){W<k0||(W>k0&&(k0=W,Yx=[]),Yx.push(p))}function ur(p,C,k){return new _x(_x.buildMessage(p,C),p,C,k)}function yt(){var p,C,k;return p=W,C=lr(),k=hr(),p=xr(C,k),p}function lr(){var p,C,k;for(p=W,C=[],k=gt();k!==x;)C.push(k),k=gt();return k=r0(),p=er(C),p}function gt(){var p,C,k,M,S,R,Z0;return w++,p=W,r0(),t.charCodeAt(W)===91?(C=i,W++):(C=x,w===0&&v(v0)),C!==x?(r0(),k=br(),k!==x?(r0(),t.charCodeAt(W)===34?(M=s,W++):(M=x,w===0&&v(ot)),M!==x?(S=_r(),t.charCodeAt(W)===34?(R=s,W++):(R=x,w===0&&v(ot)),R!==x?(r0(),t.charCodeAt(W)===93?(Z0=o,W++):(Z0=x,w===0&&v(vn)),Z0!==x?p=tr(k,S):(W=p,p=x)):(W=p,p=x)):(W=p,p=x)):(W=p,p=x)):(W=p,p=x),w--,p===x&&w===0&&v(F0),p}function br(){var p,C,k;if(w++,p=W,C=[],k=t.charAt(W),H.test(k)?W++:(k=x,w===0&&v(De)),k!==x)for(;k!==x;)C.push(k),k=t.charAt(W),H.test(k)?W++:(k=x,w===0&&v(De));else C=x;return C!==x?p=t.substring(p,W):p=C,w--,p===x&&(C=x,w===0&&v(Mn)),p}function _r(){var p,C,k;for(w++,p=W,C=[],k=t.charAt(W),i0.test(k)?W++:(k=x,w===0&&v(ct));k!==x;)C.push(k),k=t.charAt(W),i0.test(k)?W++:(k=x,w===0&&v(ct));return p=t.substring(p,W),w--,C=x,w===0&&v(In),p}function hr(){var p,C,k;return p=W,C=pt(),r0(),k=Cr(),k===x&&(k=null),r0(),p=nr(C,k),p}function pt(){var p,C,k,M;for(p=W,C=Be(),C===x&&(C=null),k=[],M=mt();M!==x;)k.push(M),M=mt();return p=rr(C,k),p}function mt(){var p,C,k,M,S,R,Z0,Jx;if(p=W,r0(),yr(),r0(),C=gr(),C!==x){for(k=pr(),k===x&&(k=null),M=[],S=Wt();S!==x;)M.push(S),S=Wt();for(S=r0(),R=Be(),R===x&&(R=null),Z0=[],Jx=Ct();Jx!==x;)Z0.push(Jx),Jx=Ct();p=ar(C,k,M,R,Z0)}else W=p,p=x;return p}function yr(){var p,C,k,M,S,R;for(w++,p=W,C=[],k=t.charAt(W),V.test(k)?W++:(k=x,w===0&&v(Vx));k!==x;)C.push(k),k=t.charAt(W),V.test(k)?W++:(k=x,w===0&&v(Vx));if(t.charCodeAt(W)===46?(k=l,W++):(k=x,w===0&&v(Sn)),k!==x){for(M=r0(),S=[],R=t.charAt(W),C0.test(R)?W++:(R=x,w===0&&v(st));R!==x;)S.push(R),R=t.charAt(W),C0.test(R)?W++:(R=x,w===0&&v(st));C=[C,k,M,S],p=C}else W=p,p=x;return w--,p===x&&(C=x,w===0&&v(Ln)),p}function gr(){var p,C,k,M,S,R;if(w++,p=W,C=W,t.substr(W,5)===g?(k=g,W+=5):(k=x,w===0&&v(Dn)),k===x&&(t.substr(W,3)===y?(k=y,W+=3):(k=x,w===0&&v(Bn)),k===x&&(t.substr(W,5)===_?(k=_,W+=5):(k=x,w===0&&v(Pn)),k===x&&(t.substr(W,3)===f?(k=f,W+=3):(k=x,w===0&&v(Hn)),k===x))))if(k=W,M=t.charAt(W),H.test(M)?W++:(M=x,w===0&&v(De)),M!==x){if(S=[],R=t.charAt(W),L.test(R)?W++:(R=x,w===0&&v(ft)),R!==x)for(;R!==x;)S.push(R),R=t.charAt(W),L.test(R)?W++:(R=x,w===0&&v(ft));else S=x;S!==x?(M=[M,S],k=M):(W=k,k=x)}else W=k,k=x;return k!==x?(M=t.charAt(W),B.test(M)?W++:(M=x,w===0&&v(Gn)),M===x&&(M=null),k=[k,M],C=k):(W=C,C=x),C!==x?p=t.substring(p,W):p=C,w--,p===x&&(C=x,w===0&&v(An)),p}function pr(){var p,C,k;for(w++,p=W,C=[],k=t.charAt(W),q.test(k)?W++:(k=x,w===0&&v(dt));k!==x;)C.push(k),C.length>=2?k=x:(k=t.charAt(W),q.test(k)?W++:(k=x,w===0&&v(dt)));return C.length<1?(W=p,p=x):p=C,w--,p===x&&(C=x,w===0&&v(Nn)),p}function Wt(){var p,C,k,M,S;if(w++,p=W,r0(),t.charCodeAt(W)===36?(C=u,W++):(C=x,w===0&&v(qn)),C!==x){if(k=W,M=[],S=t.charAt(W),V.test(S)?W++:(S=x,w===0&&v(Vx)),S!==x)for(;S!==x;)M.push(S),S=t.charAt(W),V.test(S)?W++:(S=x,w===0&&v(Vx));else M=x;M!==x?k=t.substring(k,W):k=M,k!==x?p=ir(k):(W=p,p=x)}else W=p,p=x;return w--,p===x&&w===0&&v(Tn),p}function Be(){var p;return p=mr(),p===x&&(p=Wr()),p}function mr(){var p,C,k,M,S;if(w++,p=W,t.charCodeAt(W)===123?(C=h,W++):(C=x,w===0&&v(On)),C!==x){for(k=W,M=[],S=t.charAt(W),u0.test(S)?W++:(S=x,w===0&&v(ut));S!==x;)M.push(S),S=t.charAt(W),u0.test(S)?W++:(S=x,w===0&&v(ut));k=t.substring(k,W),t.charCodeAt(W)===125?(M=z,W++):(M=x,w===0&&v(En)),M!==x?p=or(k):(W=p,p=x)}else W=p,p=x;return w--,p===x&&(C=x,w===0&&v(Rn)),p}function Wr(){var p,C,k,M,S;if(w++,p=W,t.charCodeAt(W)===59?(C=b,W++):(C=x,w===0&&v(Kn)),C!==x){for(k=W,M=[],S=t.charAt(W),H0.test(S)?W++:(S=x,w===0&&v(lt));S!==x;)M.push(S),S=t.charAt(W),H0.test(S)?W++:(S=x,w===0&&v(lt));k=t.substring(k,W),p=cr(k)}else W=p,p=x;return w--,p===x&&(C=x,w===0&&v(Un)),p}function Ct(){var p,C,k,M;return w++,p=W,r0(),t.charCodeAt(W)===40?(C=I,W++):(C=x,w===0&&v(Vn)),C!==x?(k=pt(),k!==x?(r0(),t.charCodeAt(W)===41?(M=m0,W++):(M=x,w===0&&v(Yn)),M!==x?p=sr(k):(W=p,p=x)):(W=p,p=x)):(W=p,p=x),w--,p===x&&w===0&&v(Qn),p}function Cr(){var p,C,k;return w++,p=W,t.substr(W,3)===G?(C=G,W+=3):(C=x,w===0&&v(jn)),C===x&&(t.substr(W,3)===W0?(C=W0,W+=3):(C=x,w===0&&v(Fn)),C===x&&(t.substr(W,7)===ux?(C=ux,W+=7):(C=x,w===0&&v(Zn)),C===x&&(t.charCodeAt(W)===42?(C=P,W++):(C=x,w===0&&v(Xn))))),C!==x?(r0(),k=Be(),k===x&&(k=null),p=fr(C,k)):(W=p,p=x),w--,p===x&&(C=x,w===0&&v(Jn)),p}function r0(){var p,C;for(w++,p=[],C=t.charAt(W),N0.test(C)?W++:(C=x,w===0&&v(bt));C!==x;)p.push(C),C=t.charAt(W),N0.test(C)?W++:(C=x,w===0&&v(bt));return w--,C=x,w===0&&v($n),p}if(wx=a(),e.peg$library)return{peg$result:wx,peg$currPos:W,peg$FAILED:x,peg$maxFailExpected:Yx,peg$maxFailPos:k0};if(wx!==x&&W===t.length)return wx;throw wx!==x&&W<t.length&&v(dr()),ur(Yx,k0<t.length?t.charAt(k0):null,k0<t.length?ht(k0,k0+1):ht(k0,k0))}var Fx=0xffffffffffffffffn;function He(t,e){return(t<<e|t>>64n-e)&0xffffffffffffffffn}function kt(t,e){return t*e&Fx}function Lr(t){return function(){let e=BigInt(t&Fx),x=BigInt(t>>64n&Fx),n=kt(He(kt(e,5n),7n),9n);return x^=e,e=(He(e,24n)^x^x<<16n)&Fx,x=He(x,37n),t=x<<64n|e,n}}var Xx=Lr(0xa187eb39cdcaed8f31c4b365b102e01en),Sr=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>Xx()))),Ar=Array.from({length:8},()=>Xx()),Dr=Array.from({length:16},()=>Xx()),Ge=Xx(),e0="w",f0="b",U="p",Oe="n",Zx="b",Mx="r",R0="q",Y="k",Ne="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",bx=class{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(e,x){let{color:n,piece:r,from:a,to:i,flags:s,captured:o,promotion:l}=x,g=F(a),y=F(i);this.color=n,this.piece=r,this.from=g,this.to=y,this.san=e._moveToSan(x,e._moves({legal:!0})),this.lan=g+y,this.before=e.fen(),e._makeMove(x),this.after=e.fen(),e._undoMove(),this.flags="";for(let _ in D)D[_]&s&&(this.flags+=X0[_]);o&&(this.captured=o),l&&(this.promotion=l,this.lan+=l)}isCapture(){return this.flags.indexOf(X0.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(X0.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(X0.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(X0.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(X0.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(X0.BIG_PAWN)>-1}},X=-1,X0={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"};var D={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},Ee={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},Br={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},Pr={...Ee,...Br},A={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},Te={b:[16,32,17,15],w:[-16,-32,-17,-15]},zt={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},Hr=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],Gr=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],Nr={p:1,n:2,b:4,r:8,q:16,k:32},Tr="pnbrqkPNBRQK",wt=[Oe,Zx,Mx,R0],qr=7,Rr=6,Or=1,Er=0,jx={[Y]:D.KSIDE_CASTLE,[R0]:D.QSIDE_CASTLE},T0={w:[{square:A.a1,flag:D.QSIDE_CASTLE},{square:A.h1,flag:D.KSIDE_CASTLE}],b:[{square:A.a8,flag:D.QSIDE_CASTLE},{square:A.h8,flag:D.KSIDE_CASTLE}]},Ur={b:Or,w:Rr},qe="--";function $0(t){return t>>4}function Ix(t){return t&15}function Mt(t){return"0123456789".indexOf(t)!==-1}function F(t){let e=Ix(t),x=$0(t);return"abcdefgh".substring(e,e+1)+"87654321".substring(x,x+1)}function vx(t){return t===e0?f0:e0}function Kr(t){let e=t.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let x=parseInt(e[5],10);if(isNaN(x)||x<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let n=parseInt(e[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let r=e[0].split("/");if(r.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let i=0;i<r.length;i++){let s=0,o=!1;for(let l=0;l<r[i].length;l++)if(Mt(r[i][l])){if(o)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};s+=parseInt(r[i][l],10),o=!0}else{if(!/^[prnbqkPRNBQK]$/.test(r[i][l]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};s+=1,o=!1}if(s!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let a=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:i,regex:s}of a){if(!s.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${i} king`};if((e[0].match(s)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${i} kings`}}return Array.from(r[0]+r[7]).some(i=>i.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function Qr(t,e){let x=t.from,n=t.to,r=t.piece,a=0,i=0,s=0;for(let o=0,l=e.length;o<l;o++){let g=e[o].from,y=e[o].to,_=e[o].piece;r===_&&x!==g&&n===y&&(a++,$0(x)===$0(g)&&i++,Ix(x)===Ix(g)&&s++)}return a>0?i>0&&s>0?F(x):s>0?F(x).charAt(1):F(x).charAt(0):""}function q0(t,e,x,n,r,a=void 0,i=D.NORMAL){let s=$0(n);if(r===U&&(s===qr||s===Er))for(let o=0;o<wt.length;o++){let l=wt[o];t.push({color:e,from:x,to:n,piece:r,captured:a,promotion:l,flags:i|D.PROMOTION})}else t.push({color:e,from:x,to:n,piece:r,captured:a,flags:i})}function vt(t){let e=t.charAt(0);return e>="a"&&e<="h"?t.match(/[a-h]\d.*[a-h]\d/)?void 0:U:(e=e.toLowerCase(),e==="o"?Y:e)}function Re(t){return t.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var xx=class{_board=new Array(128);_turn=e0;_header={};_kings={w:X,b:X};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(e=Ne,{skipValidation:x=!1}={}){this.load(e,{skipValidation:x})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:X,b:X},this._turn=e0,this._castling={w:0,b:0},this._epSquare=X,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...Pr},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:x=!1,preserveHeaders:n=!1}={}){let r=e.split(/\s+/);if(r.length>=2&&r.length<6){let s=["-","-","0","1"];e=r.concat(s.slice(-(6-r.length))).join(" ")}if(r=e.split(/\s+/),!x){let{ok:s,error:o}=Kr(e);if(!s)throw new Error(o)}let a=r[0],i=0;this.clear({preserveHeaders:n});for(let s=0;s<a.length;s++){let o=a.charAt(s);if(o==="/")i+=8;else if(Mt(o))i+=parseInt(o,10);else{let l=o<"a"?e0:f0;this._put({type:o.toLowerCase(),color:l},F(i)),i++}}this._turn=r[1],r[2].indexOf("K")>-1&&(this._castling.w|=D.KSIDE_CASTLE),r[2].indexOf("Q")>-1&&(this._castling.w|=D.QSIDE_CASTLE),r[2].indexOf("k")>-1&&(this._castling.b|=D.KSIDE_CASTLE),r[2].indexOf("q")>-1&&(this._castling.b|=D.QSIDE_CASTLE),this._epSquare=r[3]==="-"?X:A[r[3]],this._halfMoves=parseInt(r[4],10),this._moveNumber=parseInt(r[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let x=0,n="";for(let i=A.a8;i<=A.h1;i++){if(this._board[i]){x>0&&(n+=x,x=0);let{color:s,type:o}=this._board[i];n+=s===e0?o.toUpperCase():o.toLowerCase()}else x++;i+1&136&&(x>0&&(n+=x),i!==A.h1&&(n+="/"),x=0,i+=8)}let r="";this._castling[e0]&D.KSIDE_CASTLE&&(r+="K"),this._castling[e0]&D.QSIDE_CASTLE&&(r+="Q"),this._castling[f0]&D.KSIDE_CASTLE&&(r+="k"),this._castling[f0]&D.QSIDE_CASTLE&&(r+="q"),r=r||"-";let a="-";if(this._epSquare!==X)if(e)a=F(this._epSquare);else{let i=this._epSquare+(this._turn===e0?16:-16),s=[i+1,i-1];for(let o of s){if(o&136)continue;let l=this._turn;if(this._board[o]?.color===l&&this._board[o]?.type===U){this._makeMove({color:l,from:o,to:this._epSquare,piece:U,captured:U,flags:D.EP_CAPTURE});let g=!this._isKingAttacked(l);if(this._undoMove(),g){a=F(this._epSquare);break}}}}return[n,this._turn,r,a,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;let{color:x,type:n}=this._board[e],r={w:0,b:1}[x],a={p:0,n:1,b:2,r:3,q:4,k:5}[n];return Sr[r][a][e]}_epKey(){return this._epSquare===X?0n:Ar[this._epSquare&7]}_castlingKey(){let e=this._castling.w>>5|this._castling.b>>3;return Dr[e]}_computeHash(){let e=0n;for(let x=A.a8;x<=A.h1;x++){if(x&136){x+=7;continue}this._board[x]&&(e^=this._pieceKey(x))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=Ge),e}_updateSetup(e){this._history.length>0||(e!==Ne?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(Ne)}get(e){return this._board[A[e]]}findPiece(e){let x=[];for(let n=A.a8;n<=A.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==e.color||this._board[n].color===e.color&&this._board[n].type===e.type&&x.push(F(n))}return x}put({type:e,color:x},n){return this._put({type:e,color:x},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,x){this._hash^=this._pieceKey(e),this._board[e]=x,this._hash^=this._pieceKey(e)}_put({type:e,color:x},n){if(Tr.indexOf(e.toLowerCase())===-1||!(n in A))return!1;let r=A[n];if(e==Y&&!(this._kings[x]==X||this._kings[x]==r))return!1;let a=this._board[r];return a&&a.type===Y&&(this._kings[a.color]=X),this._set(r,{type:e,color:x}),e===Y&&(this._kings[x]=r),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){let x=this.get(e);return this._clear(A[e]),x&&x.type===Y&&(this._kings[x.color]=X),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),x}_updateCastlingRights(){this._hash^=this._castlingKey();let e=this._board[A.e1]?.type===Y&&this._board[A.e1]?.color===e0,x=this._board[A.e8]?.type===Y&&this._board[A.e8]?.color===f0;(!e||this._board[A.a1]?.type!==Mx||this._board[A.a1]?.color!==e0)&&(this._castling.w&=-65),(!e||this._board[A.h1]?.type!==Mx||this._board[A.h1]?.color!==e0)&&(this._castling.w&=-33),(!x||this._board[A.a8]?.type!==Mx||this._board[A.a8]?.color!==f0)&&(this._castling.b&=-65),(!x||this._board[A.h8]?.type!==Mx||this._board[A.h8]?.color!==f0)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===X)return;let e=this._epSquare+(this._turn===e0?-16:16),x=this._epSquare+(this._turn===e0?16:-16),n=[x+1,x-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||this._board[x]?.color!==vx(this._turn)||this._board[x]?.type!==U){this._hash^=this._epKey(),this._epSquare=X;return}let r=a=>!(a&136)&&this._board[a]?.color===this._turn&&this._board[a]?.type===U;n.some(r)||(this._hash^=this._epKey(),this._epSquare=X)}_attacked(e,x,n){let r=[];for(let a=A.a8;a<=A.h1;a++){if(a&136){a+=7;continue}if(this._board[a]===void 0||this._board[a].color!==e)continue;let i=this._board[a],s=a-x;if(s===0)continue;let o=s+119;if(Hr[o]&Nr[i.type]){if(i.type===U){if(s>0&&i.color===e0||s<=0&&i.color===f0)if(n)r.push(F(a));else return!0;continue}if(i.type==="n"||i.type==="k")if(n){r.push(F(a));continue}else return!0;let l=Gr[o],g=a+l,y=!1;for(;g!==x;){if(this._board[g]!=null){y=!0;break}g+=l}if(!y)if(n){r.push(F(a));continue}else return!0}}return n?r:!1}attackers(e,x){return x?this._attacked(x,A[e],!0):this._attacked(this._turn,A[e],!0)}_isKingAttacked(e){let x=this._kings[e];return x===-1?!1:this._attacked(vx(e),x)}hash(){return this._hash.toString(16)}isAttacked(e,x){return this._attacked(x,A[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let e={b:0,n:0,r:0,q:0,k:0,p:0},x=[],n=0,r=0;for(let a=A.a8;a<=A.h1;a++){if(r=(r+1)%2,a&136){a+=7;continue}let i=this._board[a];i&&(e[i.type]=i.type in e?e[i.type]+1:1,i.type===Zx&&x.push(r),n++)}if(n===2)return!0;if(n===3&&(e[Zx]===1||e[Oe]===1))return!0;if(n===e[Zx]+2){let a=0,i=x.length;for(let s=0;s<i;s++)a+=x[s];if(a===0||a===i)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:x=void 0,piece:n=void 0}={}){let r=this._moves({square:x,piece:n});return e?r.map(a=>new bx(this,a)):r.map(a=>this._moveToSan(a,r))}_moves({legal:e=!0,piece:x=void 0,square:n=void 0}={}){let r=n?n.toLowerCase():void 0,a=x?.toLowerCase(),i=[],s=this._turn,o=vx(s),l=A.a8,g=A.h1,y=!1;if(r)if(r in A)l=g=A[r],y=!0;else return[];for(let f=l;f<=g;f++){if(f&136){f+=7;continue}if(!this._board[f]||this._board[f].color===o)continue;let{type:u}=this._board[f],h;if(u===U){if(a&&a!==u)continue;h=f+Te[s][0],this._board[h]||(q0(i,s,f,h,U),h=f+Te[s][1],Ur[s]===$0(f)&&!this._board[h]&&q0(i,s,f,h,U,void 0,D.BIG_PAWN));for(let z=2;z<4;z++)h=f+Te[s][z],!(h&136)&&(this._board[h]?.color===o?q0(i,s,f,h,U,this._board[h].type,D.CAPTURE):h===this._epSquare&&q0(i,s,f,h,U,U,D.EP_CAPTURE))}else{if(a&&a!==u)continue;for(let z=0,b=zt[u].length;z<b;z++){let I=zt[u][z];for(h=f;h+=I,!(h&136);){if(!this._board[h])q0(i,s,f,h,u);else{if(this._board[h].color===s)break;q0(i,s,f,h,u,this._board[h].type,D.CAPTURE);break}if(u===Oe||u===Y)break}}}}if((a===void 0||a===Y)&&(!y||g===this._kings[s])){if(this._castling[s]&D.KSIDE_CASTLE){let f=this._kings[s],u=f+2;!this._board[f+1]&&!this._board[u]&&!this._attacked(o,this._kings[s])&&!this._attacked(o,f+1)&&!this._attacked(o,u)&&q0(i,s,this._kings[s],u,Y,void 0,D.KSIDE_CASTLE)}if(this._castling[s]&D.QSIDE_CASTLE){let f=this._kings[s],u=f-2;!this._board[f-1]&&!this._board[f-2]&&!this._board[f-3]&&!this._attacked(o,this._kings[s])&&!this._attacked(o,f-1)&&!this._attacked(o,u)&&q0(i,s,this._kings[s],u,Y,void 0,D.QSIDE_CASTLE)}}if(!e||this._kings[s]===-1)return i;let _=[];for(let f=0,u=i.length;f<u;f++)this._makeMove(i[f]),this._isKingAttacked(s)||_.push(i[f]),this._undoMove();return _}move(e,{strict:x=!1}={}){let n=null;if(typeof e=="string")n=this._moveFromSan(e,x);else if(e===null)n=this._moveFromSan(qe,x);else if(typeof e=="object"){let a=this._moves();for(let i=0,s=a.length;i<s;i++)if(e.from===F(a[i].from)&&e.to===F(a[i].to)&&(!("promotion"in a[i])||e.promotion===a[i].promotion)){n=a[i];break}}if(!n)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&D.NULL_MOVE)throw new Error("Null move not allowed when in check");let r=new bx(this,n);return this._makeMove(n),this._incPositionCount(),r}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,x){this._hash^=this._pieceKey(e),this._board[x]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(x)}_makeMove(e){let x=this._turn,n=vx(x);if(this._push(e),e.flags&D.NULL_MOVE){x===f0&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=X;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&D.EP_CAPTURE&&(this._turn===f0?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:x})),this._board[e.to].type===Y){if(this._kings[x]=e.to,e.flags&D.KSIDE_CASTLE){let r=e.to-1,a=e.to+1;this._movePiece(a,r)}else if(e.flags&D.QSIDE_CASTLE){let r=e.to+1,a=e.to-2;this._movePiece(a,r)}this._castling[x]=0}if(this._castling[x]){for(let r=0,a=T0[x].length;r<a;r++)if(e.from===T0[x][r].square&&this._castling[x]&T0[x][r].flag){this._castling[x]^=T0[x][r].flag;break}}if(this._castling[n]){for(let r=0,a=T0[n].length;r<a;r++)if(e.to===T0[n][r].square&&this._castling[n]&T0[n][r].flag){this._castling[n]^=T0[n][r].flag;break}}if(this._hash^=this._castlingKey(),e.flags&D.BIG_PAWN){let r;x===f0?r=e.to-16:r=e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===U&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===U&&this._board[e.to+1]?.color===n?(this._epSquare=r,this._hash^=this._epKey()):this._epSquare=X}else this._epSquare=X;e.piece===U?this._halfMoves=0:e.flags&(D.CAPTURE|D.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,x===f0&&this._moveNumber++,this._turn=n,this._hash^=Ge}undo(){let e=this._hash,x=this._undoMove();if(x){let n=new bx(this,x);return this._decPositionCount(e),n}return null}_undoMove(){let e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let x=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=Ge;let n=this._turn,r=vx(n);if(x.flags&D.NULL_MOVE)return x;if(this._movePiece(x.to,x.from),x.piece&&(this._clear(x.from),this._set(x.from,{type:x.piece,color:n})),x.captured)if(x.flags&D.EP_CAPTURE){let a;n===f0?a=x.to-16:a=x.to+16,this._set(a,{type:U,color:r})}else this._set(x.to,{type:x.captured,color:r});if(x.flags&(D.KSIDE_CASTLE|D.QSIDE_CASTLE)){let a,i;x.flags&D.KSIDE_CASTLE?(a=x.to+1,i=x.to-1):(a=x.to-2,i=x.to+1),this._movePiece(i,a)}return x}pgn({newline:e=`
`,maxWidth:x=0}={}){let n=[],r=!1;for(let _ in this._header)this._header[_]&&n.push(`[${_} "${this._header[_]}"]`+e),r=!0;r&&this._history.length&&n.push(e);let a=_=>{let f=this._comments[this.fen()];if(typeof f<"u"){let u=_.length>0?" ":"";_=`${_}${u}{${f}}`}return _},i=[];for(;this._history.length>0;)i.push(this._undoMove());let s=[],o="";for(i.length===0&&s.push(a(""));i.length>0;){o=a(o);let _=i.pop();if(!_)break;if(!this._history.length&&_.color==="b"){let f=`${this._moveNumber}. ...`;o=o?`${o} ${f}`:f}else _.color==="w"&&(o.length&&s.push(o),o=this._moveNumber+".");o=o+" "+this._moveToSan(_,this._moves({legal:!0})),this._makeMove(_)}if(o.length&&s.push(a(o)),s.push(this._header.Result||"*"),x===0)return n.join("")+s.join(" ");let l=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},g=function(_,f){for(let u of f.split(" "))if(u){if(_+u.length>x){for(;l();)_--;n.push(e),_=0}n.push(u),_+=u.length,n.push(" "),_++}return l()&&_--,_},y=0;for(let _=0;_<s.length;_++){if(y+s[_].length>x&&s[_].includes("{")){y=g(y,s[_]);continue}y+s[_].length>x&&_!==0?(n[n.length-1]===" "&&n.pop(),n.push(e),y=0):_!==0&&(n.push(" "),y++),n.push(s[_]),y+=s[_].length}return n.join("")}header(...e){for(let x=0;x<e.length;x+=2)typeof e[x]=="string"&&typeof e[x+1]=="string"&&(this._header[e[x]]=e[x+1]);return this._header}setHeader(e,x){return this._header[e]=x??Ee[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=Ee[e]||null,!0):!1}getHeaders(){let e={};for(let[x,n]of Object.entries(this._header))n!==null&&(e[x]=n);return e}loadPgn(e,{strict:x=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,"g"),`
`));let r=Ir(e);this.reset();let a=r.headers,i="";for(let l in a)l.toLowerCase()==="fen"&&(i=a[l]),this.header(l,a[l]);if(!x)i&&this.load(i,{preserveHeaders:!0});else if(a.SetUp==="1"){if(!("FEN"in a))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(a.FEN,{preserveHeaders:!0})}let s=r.root;for(;s;){if(s.move){let l=this._moveFromSan(s.move,x);if(l==null)throw new Error(`Invalid move in PGN: ${s.move}`);this._makeMove(l),this._incPositionCount()}s.comment!==void 0&&(this._comments[this.fen()]=s.comment),s=s.variations[0]}let o=r.result;o&&Object.keys(this._header).length&&this._header.Result!==o&&this.setHeader("Result",o)}_moveToSan(e,x){let n="";if(e.flags&D.KSIDE_CASTLE)n="O-O";else if(e.flags&D.QSIDE_CASTLE)n="O-O-O";else{if(e.flags&D.NULL_MOVE)return qe;if(e.piece!==U){let r=Qr(e,x);n+=e.piece.toUpperCase()+r}e.flags&(D.CAPTURE|D.EP_CAPTURE)&&(e.piece===U&&(n+=F(e.from)[0]),n+="x"),n+=F(e.to),e.promotion&&(n+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(e,x=!1){let n=Re(e);if(x||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==qe)return{color:this._turn,from:0,to:0,piece:"k",flags:D.NULL_MOVE};let r=vt(n),a=this._moves({legal:!0,piece:r});for(let _=0,f=a.length;_<f;_++)if(n===Re(this._moveToSan(a[_],a)))return a[_];if(x)return null;let i,s,o,l,g,y=!1;if(s=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),s?(i=s[1],o=s[2],l=s[3],g=s[4],o.length==1&&(y=!0)):(s=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),s&&(i=s[1],o=s[2],l=s[3],g=s[4],o.length==1&&(y=!0))),r=vt(n),a=this._moves({legal:!0,piece:i||r}),!l)return null;for(let _=0,f=a.length;_<f;_++)if(o){if((!i||i.toLowerCase()==a[_].piece)&&A[o]==a[_].from&&A[l]==a[_].to&&(!g||g.toLowerCase()==a[_].promotion))return a[_];if(y){let u=F(a[_].from);if((!i||i.toLowerCase()==a[_].piece)&&A[l]==a[_].to&&(o==u[0]||o==u[1])&&(!g||g.toLowerCase()==a[_].promotion))return a[_]}}else if(n===Re(this._moveToSan(a[_],a)).replace("x",""))return a[_];return null}ascii(){let e=`   +------------------------+
`;for(let x=A.a8;x<=A.h1;x++){if(Ix(x)===0&&(e+=" "+"87654321"[$0(x)]+" |"),this._board[x]){let n=this._board[x].type,a=this._board[x].color===e0?n.toUpperCase():n.toLowerCase();e+=" "+a+" "}else e+=" . ";x+1&136&&(e+=`|
`,x+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){let x=this._moves({legal:!1}),n=0,r=this._turn;for(let a=0,i=x.length;a<i;a++)this._makeMove(x[a]),this._isKingAttacked(r)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let e=[],x=[];for(let n=A.a8;n<=A.h1;n++)this._board[n]==null?x.push(null):x.push({square:F(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(x),x=[],n+=8);return e}squareColor(e){if(e in A){let x=A[e];return($0(x)+Ix(x))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){let x=[],n=[];for(;this._history.length>0;)x.push(this._undoMove());for(;;){let r=x.pop();if(!r)break;e?n.push(new bx(this,r)):n.push(this._moveToSan(r,this._moves())),this._makeMove(r)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){let x=this._positionCount.get(e)??0;x===1?this._positionCount.delete(e):this._positionCount.set(e,x-1)}_pruneComments(){let e=[],x={},n=r=>{r in this._comments&&(x[r]=this._comments[r])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){let r=e.pop();if(!r)break;this._makeMove(r),n(this.fen())}this._comments=x}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{let x=this._comments[e];return delete this._comments[e],{fen:e,comment:x}})}setCastlingRights(e,x){for(let r of[Y,R0])x[r]!==void 0&&(x[r]?this._castling[e]|=jx[r]:this._castling[e]&=~jx[r]);this._updateCastlingRights();let n=this.getCastlingRights(e);return(x[Y]===void 0||x[Y]===n[Y])&&(x[R0]===void 0||x[R0]===n[R0])}getCastlingRights(e){return{[Y]:(this._castling[e]&jx[Y])!==0,[R0]:(this._castling[e]&jx[R0])!==0}}moveNumber(){return this._moveNumber}};

  const Chess = xx;

  const HOST_CHANNEL = "angchess-assistant-v1";
  const BRIDGE_TARGET = "angchess-offscreen-bridge";
  const PANEL_TARGET = "angchess-panel";
  const STORAGE_KEY = "angchess-settings-v1";
  const BUBBLE_SIZE = Object.freeze({ width: 64, height: 66 });

  const UCI_RE = /^[a-h][1-8][a-h][1-8][qrbn]?$/;
  const isValidUci = (move) => UCI_RE.test(move ?? "");

  const ENGINES = Object.freeze([
    Object.freeze({
      id: "stockfish-19-lite",
      name: "Stockfish 19 Lite",
      shortName: "SF 19",
      version: "19.0.1",
      protocol: "uci",
      workerPath: "engine/stockfish-19-lite-single.js",
      badgeKey: "analysisBadge",
      descriptionKey: "stockfishDescription",
      depth: Object.freeze({ min: 8, max: 22, default: 14 }),
      elo: Object.freeze({ min: 1320, max: 3190, default: 2000, step: 10, required: false }),
      supportsLimitStrength: true,
    }),
    Object.freeze({
      id: "maia-safe",
      name: "Maia 3 Safe",
      shortName: "M3·SAFE",
      version: "3.0+SF19",
      protocol: "maia-safe",
      workerPath: "engine/maia-worker.js",
      badgeKey: "humanBadge",
      descriptionKey: "maiaDescription",
      depth: Object.freeze({ min: 1, max: 1, default: 1, hidden: true }),
      elo: Object.freeze({ min: 600, max: 2600, default: 1500, step: 50, required: true }),
      supportsLimitStrength: false,
      safety: Object.freeze({ candidateCount: 8, depth: 11, maxLossCp: 120, movetimeMs: 600 }),
    }),
  ]);
  const DEFAULT_ENGINE_ID = ENGINES[0].id;
  const getEngineConfig = (id) => ENGINES.find((e) => e.id === id) ?? ENGINES[0];
  const isMaiaEngine = (engine = getEngineConfig(selectedEngineId)) => engine.protocol === "maia-safe";

  const DESKTOP_THREADS = Math.max(2, Math.min(4, Math.floor((typeof navigator !== "undefined" ? navigator.hardwareConcurrency || 4 : 4) / 2)));

  const MAIA_PROFILES = Object.freeze({
    mobile: Object.freeze({
      id: "mobile",
      depth: 7,
      movetime: 120,
      multipv: 4,
      maxLossCp: 120,
      lowClockSec: 0,
      mobileLite: false,
      hashMb: 64,
      threads: DESKTOP_THREADS,
      premoveEnabled: true,
      premoveMaxReplies: 6,
      premoveDepth: 10,
      premoveMovetime: 65,
      hintKey: "profileMobileHint",
      limitsLabel: "≤D7 · 120 ms · 64MB",
    }),
    bullet: Object.freeze({
      id: "bullet",
      depth: 9,
      movetime: 180,
      multipv: 4,
      maxLossCp: 120,
      lowClockSec: 12,
      mobileLite: false,
      hashMb: 64,
      threads: DESKTOP_THREADS,
      premoveEnabled: true,
      premoveMaxReplies: 6,
      premoveDepth: 10,
      premoveMovetime: 65,
      hintKey: "profileBulletHint",
      limitsLabel: "≤D9 · 180 ms · 64MB",
    }),
    blitz: Object.freeze({
      id: "blitz",
      depth: 13,
      movetime: 650,
      multipv: 4,
      maxLossCp: 120,
      lowClockSec: 0,
      mobileLite: false,
      hashMb: 64,
      threads: DESKTOP_THREADS,
      premoveEnabled: true,
      premoveMaxReplies: 6,
      premoveDepth: 10,
      premoveMovetime: 65,
      hintKey: "profileBlitzHint",
      limitsLabel: "≤D13 · 650 ms · 64MB",
    }),
    deep: Object.freeze({
      id: "deep",
      depth: 18,
      movetime: 1400,
      multipv: 4,
      maxLossCp: 120,
      lowClockSec: 0,
      mobileLite: false,
      hashMb: 128,
      threads: DESKTOP_THREADS,
      premoveEnabled: true,
      premoveMaxReplies: 6,
      premoveDepth: 11,
      premoveMovetime: 75,
      hintKey: "profileDeepHint",
      limitsLabel: "≤D18 · 1.4s · 128MB",
    }),
  });

  const AUTOPLAY_SPEEDS = Object.freeze({
    fast: Object.freeze({ id: "fast", delayMs: 100 }),
    medium: Object.freeze({ id: "medium", delayMs: 2000 }),
    slow: Object.freeze({ id: "slow", delayMs: 10000 }),
    custom: Object.freeze({ id: "custom", delayMs: null }),
  });
  const DEFAULT_SPEED = "fast";

  const TACTIC_MODES = Object.freeze(["automatic", "defensive", "offensive", "balanced"]);
  const normalizeTacticMode = (mode) => (TACTIC_MODES.includes(mode) ? mode : "automatic");
  const PIECE_VALUES = Object.freeze({ p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 });
  const TACTIC_WEIGHTS = Object.freeze({
    offensive: Object.freeze({ attack: 1.0, defense: 0.4, quality: 0.5, human: 12 }),
    defensive: Object.freeze({ attack: 0.3, defense: 1.2, quality: 0.65, human: 12 }),
    balanced: Object.freeze({ attack: 0.55, defense: 0.7, quality: 0.8, human: 18 }),
  });

  const I18N = Object.freeze({
    appTitle: ["AngChess — Tactical HUD", "AngChess — Tactical HUD"],
    collapse: ["Minimizar panel", "Collapse panel"],
    open: ["Abrir panel", "Open panel"],
    openDrag: ["Abrir AngChess — arrastra o usa las flechas para moverlo", "Open AngChess — drag or use arrow keys to move"],
    sections: ["Secciones del asistente", "Assistant sections"],
    engines: ["Motores", "Engines"],
    features: ["Funciones", "Features"],
    settings: ["Ajustes", "Settings"],
    enginesHeading: ["Dos mentes. Un plan.", "Two minds. One plan."],
    enginesIntro: ["Juego humano verificado en una sola pasada.", "Human intuition verified in a single pass."],
    profileHeading: ["Perfil de rendimiento (Maia 3 Safe)", "Performance profile (Maia 3 Safe)"],
    profileMobile: ["Móvil", "Mobile"],
    profileMobileSub: ["65 ms · ahorro RAM", "65 ms · low RAM"],
    profileBullet: ["Bullet", "Bullet"],
    profileBulletSub: ["150 ms · <3 min", "150 ms · <3 min"],
    profileBlitz: ["Blitz / PC", "Blitz / PC"],
    profileBlitzSub: ["600 ms · precisión", "600 ms · precision"],
    profileMobileHint: ["Móvil: Stockfish D5 (65 ms), Hash 8 MB, ORT bajo consumo y sin animaciones.", "Mobile: Stockfish D5 (65 ms), 8 MB Hash, low-RAM ORT & GPU saver."],
    profileBulletHint: ["Bullet (<3 min): Stockfish D7 (150 ms); directa con Maia #1 si reloj <12s.", "Bullet (<3 min): Stockfish D7 (150 ms); instant Maia #1 if clock <12s."],
    profileBlitzHint: ["Blitz / PC: Stockfish 1 pasada D11 (600 ms, MultiPV=4) · máxima precisión.", "Blitz / PC: 1-pass Stockfish D11 (600 ms, MultiPV=4) · full accuracy."],
    tune: ["Ajustes avanzados", "Advanced settings"],
    protection: ["Escudo Stockfish (1 pasada)", "Stockfish Shield (Single-pass)"],
    protectionHint: ["MultiPV=4 sobre todo el tablero · tope 120 cp", "MultiPV=4 full-board scan · 120 cp cap"],
    depth: ["Profundidad de análisis", "Analysis depth"],
    fastEnd: ["Rápido", "Fast"],
    accurateEnd: ["Más preciso", "Deeper"],
    strength: ["Limitar fuerza Elo", "Limit playing strength"],
    fullHint: ["Desactívalo para usar fuerza máxima", "Turn off for full strength"],
    strengthToggle: ["Limitar fuerza del motor por Elo", "Limit engine strength by Elo"],
    humanLevel: ["Nivel humano", "Human playing level"],
    humanHint: ["Maia 3 (5M) · Elo humano con validación Stockfish en 1 pasada", "Maia 3 (5M) · human Elo with single-pass Stockfish safety"],
    elo: ["Nivel Elo", "Elo level"],
    full: ["Máximo", "Full"],
    side: ["Color del jugador", "Player color"],
    sideHint: ["Detectado por la orientación del tablero", "Detected from board orientation"],
    auto: ["Automático", "Automatic"],
    white: ["Blancas", "White"],
    black: ["Negras", "Black"],
    tactics: ["Estilo táctico de Maia", "Maia tactical style"],
    tacticsIntro: ["Ordena únicamente jugadas humanas seguras.", "Ranks safe human candidates only."],
    automatic: ["Tácticas automáticas", "Automatic tactics"],
    defensive: ["Táctica defensiva", "Defensive tactics"],
    offensive: ["Táctica ofensiva", "Offensive tactics"],
    balanced: ["Táctica equilibrada", "Balanced tactics"],
    automaticHint: ["Se adapta a las amenazas y oportunidades.", "Adapts to threats and opportunities."],
    defensiveHint: ["Prioriza proteger piezas y reducir amenazas.", "Favors piece protection and threat reduction."],
    offensiveHint: ["Prioriza jaques, capturas y amenazas seguras.", "Favors safe checks, captures and threats."],
    balancedHint: ["Combina defensa, ataque y probabilidad humana de Maia.", "Blends defense, attack and Maia's human prior."],
    humanNotice: ["Hasta 8 candidatos de Maia filtrados en 1 pasada; si pierden >120 cp, interviene Stockfish.", "Up to 8 Maia candidates checked in 1 pass; if all lose >120 cp, Stockfish takes over."],
    tacticsPending: ["Elige un estilo; el análisis inicia en tu turno.", "Choose a style; analysis starts on your turn."],
    tacticsResult: ["{mode} · {reason} · candidato Maia", "{mode} · {reason} · Maia candidate"],
    fallbackNotice: ["Protección Stockfish: jugada #1 del motor.", "Stockfish emergency: top engine move selected."],
    mate: ["Mate directo", "Immediate mate"],
    protect: ["Menor exposición de piezas", "Reduced piece exposure"],
    fork: ["Posible ataque doble", "Potential double attack"],
    check: ["Jaque seguro dentro del límite", "Safe check within limit"],
    capture: ["Captura dentro del límite", "Safe capture within limit"],
    balance: ["Jugada equilibrada", "Balanced move"],
    solid: ["Jugada humana segura", "Safe human move"],
    featuresHeading: ["Control y fluidez.", "Control & flow."],
    featuresIntro: ["Ajusta el ritmo de juego y las guías visuales.", "Configure autoplay pace and board overlays."],
    playHeading: ["Autoplay táctico", "Tactical autoplay"],
    playHint: ["Ejecuta la jugada elegida tras el análisis", "Plays the selected move after analysis"],
    playToggle: ["Activar o desactivar juego automático", "Toggle autoplay"],
    playSettings: ["Ajustes de juego automático", "Autoplay settings"],
    speed: ["Velocidad de jugada", "Move timing"],
    speedHint: ["El cálculo corre en paralelo con la espera", "Calculation runs in parallel with delay"],
    veryFast: ["Muy rápido", "Very fast"],
    instantSub: ["Respuesta ágil", "Snap reply"],
    medium: ["Medio", "Medium"],
    natural: ["Ritmo natural", "Natural timing"],
    slow: ["Lento", "Slow"],
    longWait: ["Pausa larga", "Longer pause"],
    custom: ["Personalizado", "Custom"],
    chooseTime: ["Elige tu tiempo", "Custom delay"],
    customDuration: ["Duración personalizada", "Custom delay"],
    adaptiveClock: ["Ritmo según el reloj", "Clock-adaptive pace"],
    adaptiveClockHint: ["Acelera automáticamente en apuros de tiempo", "Speeds up automatically under time pressure"],
    openingBook: ["Libro de aperturas (< 2 ms)", "Opening book (< 2 ms)"],
    openingBookHint: ["Responde al instante en aperturas conocidas", "Instant replies in known openings"],
    openingBookMove: ["Libro de aperturas", "Opening book"],
    gambitHeading: ["Modo Gambito", "Gambit Mode"],
    gambitHint: ["+650 líneas de gambitos y radar de celadas (Alt + G)", "650+ gambit lines & live trap radar (Alt + G)"],
    gambitToggle: ["Activar o desactivar Modo Gambito", "Toggle Gambit Mode"],
    gambitMove: ["Modo Gambito · {name}", "Gambit Mode · {name}"],
    trapRadarStatus: ["⚡ Celada · {trap}", "⚡ Trap · {trap}"],
    trapAlertBanner: ["⚡ Celada detectada: {trap}", "⚡ Trap detected: {trap}"],
    trapPunishBanner: ["⚡ Celada: {trap} · Castigo: {san}", "⚡ Trap: {trap} · Punish: {san}"],
    gambitStyleTitle: ["Estilo de repertorio", "Repertoire style"],
    gambitStyleHint: ["Filtra gambitos por agresividad", "Filter gambits by sharpness"],
    gambitStyleAll: ["Todos (+650)", "All (650+)"],
    gambitStyleExtreme: ["Extremos / Celadas", "Extreme / Traps"],
    gambitStyleSolid: ["Gambitos sólidos", "Solid Gambits"],
    mateHunterTitle: ["Cazador de Mates (M1–M6)", "Mate Hunter (M1–M6)"],
    mateHunterHint: ["Radar Stockfish prioriza mates limpios sobre Maia", "Stockfish radar overrides Maia on clean forced mates"],
    mateFoundBadge: ["♟️ MATE EN {n}", "♟️ MATE IN {n}"],
    mateFoundSource: ["♟️ Mate forzado en {n} · {san}", "♟️ Forced mate in {n} · {san}"],
    repertoireSummary: ["Repertorio · Favoritas", "Repertoire · Favorites"],
    repTabWhite: ["♔ Blancas ({n})", "♔ White ({n})"],
    repTabBlack: ["♚ Negras ({n})", "♚ Black ({n})"],
    repSelectAll: ["Todas", "All"],
    repClearAll: ["Limpiar", "Clear"],
    repExport: ["Exportar", "Export"],
    repImport: ["Importar", "Import"],
    repCodePlaceholder: ["Pega código AC1:... o JSON", "Paste AC1:... code or JSON"],
    repDefaultHint: ["Sin favoritas — usando las 650 líneas completas", "No favorites selected — using full 650-line repertoire"],
    repActiveHint: ["Favoritas: {w} Blancas · {b} Negras (prioridad ★)", "Favorites: {w} White · {b} Black (★ priority)"],
    repExported: ["✓ Exportado (.json + código copiado)", "✓ Exported (.json + code copied)"],
    repExportedNoClip: ["✓ Descargado angchess-repertorio.json", "✓ Downloaded angchess-repertorio.json"],
    repImported: ["✓ Importado: {w} Blancas · {b} Negras", "✓ Imported: {w} White · {b} Black"],
    repImportInvalid: ["✗ Código o JSON inválido", "✗ Invalid code or JSON"],
    repSummaryAll: ["TODAS (650)", "ALL (650)"],
    repSummaryFavs: ["★ {n} FAV", "★ {n} FAV"],
    outOfBook: ["Fuera de libro · Jugada {move}", "Out of book · Move {move}"],
    evalBarTitle: ["Barra de evaluación vertical", "Vertical Eval Bar"],
    evalBarHint: ["Ventaja en vivo acoplada al tablero", "Docked live centipawn & mate bar"],
    hangingPiecesTitle: ["Radar de piezas colgadas", "Hanging pieces radar"],
    hangingPiecesHint: ["Marca piezas indefensas o atacadas", "Marks undefended or vulnerable pieces"],
    threatRadarTitle: ["Amenaza del rival (Alt + T)", "Opponent threat (Alt + T)"],
    threatRadarHint: ["Muestra en flecha la amenaza inmediata rival", "Shows opponent's immediate threat arrow"],
    threatRadarBtn: ["ESCANEAR (Alt+T)", "SCAN (Alt+T)"],
    threatScanning: ["Escaneando amenaza…", "Scanning threat…"],
    tacticalSoundTitle: ["Sonidos tácticos", "Tactical audio pings"],
    tacticalSoundHint: ["Ping sutil al detectar celada o mate forzado", "Subtle chime on trap radar or forced mate"],
    profileDeep: ["Profundo / Clásicas", "Deep / Classic"],
    profileDeepSub: ["128 MB · D18", "128 MB · D18"],
    profileDeepHint: ["Clásicas PC: Hash 128 MB, Stockfish D18, MultiPV 4", "Desktop Classic: 128 MB Hash, Stockfish D18, MultiPV 4"],
    fairPlay: ["Para entrenamiento y contra la máquina; evita usarlo en partidas competitivas.", "For training and computer play; avoid competitive games."],
    arrowsHeading: ["Guía visual en tablero", "Board visual guide"],
    arrowsHint: ["Flechas tácticas y marcos de destino", "Tactical arrows and target frames"],
    oneArrow: ["1 flecha", "One arrow"],
    fourArrows: ["4 flechas", "4 arrows"],
    arrowColors: ["Orden de colores de flechas", "Ranked arrow colors"],
    primaryRank: ["Top", "Top"],
    green: ["Esmeralda", "Emerald"],
    gold: ["Dorado", "Gold"],
    blue: ["Cian", "Cyan"],
    arrowsValue: ["{count} flechas", "{count} arrows"],
    visualsHotkey: ["Atajo de flechas (Alt + X)", "Arrows hotkey (Alt + X)"],
    visualsHotkeyHint: ["Flechas visibles · Alt + X o botón de ojo", "Arrows visible · Alt + X or eye button"],
    visualsHidden: ["Flechas ocultas · Alt + X o botón de ojo", "Arrows hidden · Alt + X or eye button"],
    toggleVisualsHide: ["Ocultar flechas", "Hide arrows"],
    toggleVisualsShow: ["Mostrar flechas", "Show arrows"],
    capsHeading: ["Ventana de Precisión CAPS2", "CAPS2 accuracy window"],
    capsHint: ["Ventana flotante de precisión y calidad por jugada", "Floating live accuracy & move quality badge"],
    capsToggle: ["Mostrar u ocultar ventana de Precisión CAPS2", "Show or hide CAPS2 accuracy window"],
    capsPaceTitle: ["Ritmo CAPS2", "Accuracy pace"],
    capsPaceHint: ["Calibrado para relojes Bullet, Blitz o Rápidas", "Calibrated for Bullet, Blitz or Rapid clocks"],
    settingsHeading: ["Idioma y ejecución local.", "Language & local runtime."],
    settingsIntro: ["Toda la inferencia corre 100% en tu dispositivo.", "All inference runs 100% locally on your device."],
    language: ["Idioma de la interfaz", "Interface language"],
    languageHint: ["Cambia al instante y se guarda en tu dispositivo.", "Switches immediately and persists locally."],
    languageAction: ["English", "Español"],
    ownership: ["© 2026 AngChess · Angelo — Tactical HUD local para móvil y PC.", "© 2026 AngChess · Angelo — local Tactical HUD for mobile and PC."],
    licenses: ["Motores Stockfish, Maia 3, ONNX Runtime Web y chess.js bajo sus respectivas licencias.", "Stockfish, Maia 3, ONNX Runtime Web and chess.js retain their original licenses."],
    local: ["Offline · 100% local", "Offline · 100% local"],
    stockfishDescription: ["Motor táctico rápido en WASM para análisis directo", "Fast local WASM engine for direct analysis"],
    maiaDescription: ["Maia 3 (5M) · Estilo humano protegido en 1 pasada", "Maia 3 (5M) · human style guarded in 1 pass"],
    humanBadge: ["Humano + 1 pasada", "Human + 1-pass guard"],
    analysisBadge: ["Potencia directa", "Direct power"],
    loading: ["Cargando motor", "Loading engine"],
    engineError: ["Error motor", "Engine error"],
    bootError: ["Error inicio", "Boot error"],
    safetyError: ["Error escudo SF", "SF shield error"],
    safetyBootError: ["Error Stockfish", "Stockfish error"],
    maiaReady: ["Maia 3 · Listo", "Maia 3 · Ready"],
    maiaWarming: ["Maia warming · SF", "Maia warming · SF"],
    maiaWarmingFallback: ["Solo SF activo", "SF active"],
    maiaLoading: ["Maia ({elo})", "Maia ({elo})"],
    maiaError: ["Error Maia 3", "Maia 3 error"],
    maiaBootError: ["Fallo Maia 3", "Maia boot error"],
    ready: ["Motor listo", "Engine ready"],
    analysing: ["Analizando D{depth}", "Analysing D{depth}"],
    analysingMaia: ["Maia {elo}", "Maia {elo}"],
    waitingTurn: ["Tu turno pronto", "Opponent turn"],
    arrowsReady: ["Listo", "Ready"],
    checkFailed: ["Fallo chequeo", "Check failed"],
    safeMove: ["Maia · segura", "Maia · safe"],
    blockedMove: ["Táctica filtrada", "Threat filtered"],
    fallback: ["Escudo Stockfish", "Stockfish shield"],
    maiaInstant: ["Maia · Directa (<12s)", "Maia · Direct (<12s)"],
    waitingBoard: ["Esperando tablero", "Waiting for board"],
    noBoard: ["Sin tablero", "No board found"],
    stopped: ["Detenido", "Off"],
    waitingPlay: ["Listo, esperando tu turno", "Ready, waiting for your turn"],
    speedUpdated: ["Velocidad actualizada", "Timing updated"],
    fastPlay: ["Ejecutando al instante…", "Executing shortly…"],
    delayedPlay: ["Ejecutando en {seconds}s…", "Executing in {seconds}s…"],
    secondsValue: ["{value} segundos", "{value} seconds"],
    depthValue: ["Profundidad {value}", "Depth {value}"],
    fullStrength: ["Fuerza máxima", "Full strength"],
    wdlWhiteShort: ["B", "W"],
    wdlDrawShort: ["T", "D"],
    wdlBlackShort: ["N", "B"],
  });

  const DIAGNOSTIC_EN = Object.freeze({
    "Ya se está ejecutando otra jugada": "Another move is already being executed",
    "Error al ejecutar la jugada": "Move execution failed",
    "Formato de jugada sugerida no válido": "Invalid suggested move format",
    "Jugada automática cancelada": "Autoplay move canceled",
    "La pestaña de la partida no está visible o activa": "The game tab is not visible or active",
    "El tablero cambió; se canceló la jugada anterior": "The board changed; stale move canceled",
    "Cancelado: no es el turno del jugador": "Canceled: not player's turn",
    "La pieza inicial no pertenece al jugador": "Starting piece does not belong to player",
    "Se rechazó una jugada ilegal en la posición actual": "Rejected an illegal move in this position",
    "El tablero desapareció antes de ejecutar la jugada": "The board disappeared before move execution",
    "No se pudieron calcular las casillas de la jugada": "Could not calculate move squares",
    "Coordenadas de entrada no válidas rechazadas": "Rejected invalid input coordinates",
    "La página perdió el foco antes de ejecutar": "Page lost focus before move execution",
    "El tablero cambió pero no coincide con la jugada sugerida": "Board changed but does not match suggested move",
    "La página perdió el foco antes del segundo intento": "Page lost focus before retry attempt",
    "El sitio no aceptó el arrastre o clic automático": "Site did not accept automated drag or click",
    "Posición inicial estándar detectada.": "Standard starting position detected.",
    "Historial no disponible; usando piezas visibles (enroque desconocido).": "Move list unavailable; using visible pieces (castling unknown).",
  });

  const normalizeLang = (lang) => (lang === "en" ? "en" : "es");
  const tStr = (key, lang, params = {}) => {
    const pair = I18N[key];
    const raw = pair ? pair[normalizeLang(lang) === "en" ? 1 : 0] : key;
    return String(raw).replace(/\{(\w+)\}/g, (_, k) => String(params[k] ?? ""));
  };
  const translateDiagnostic = (msg, lang) => {
    const str = String(msg ?? "");
    if (normalizeLang(lang) !== "en") return str;
    if (DIAGNOSTIC_EN[str]) return DIAGNOSTIC_EN[str];
    const execM = /^Ejecutada ([a-h][1-8][a-h][1-8][qrbn]?)$/.exec(str);
    if (execM) return "Executed " + execM[1];
    const syncM = /^Tablero sincronizado \((\d+) medias jugadas\)\.$/.exec(str);
    if (syncM) return "Board synced (" + syncM[1] + " plies).";
    const noBoardM = /^No se encontró tablero de ([^.]+)\./.exec(str);
    if (noBoardM) return "No " + noBoardM[1] + " board found. Open a game or analysis.";
    return str;
  };

  function applyDomI18n(doc, lang) {
    const cleanLang = normalizeLang(lang);
    doc.documentElement.setAttribute("lang", cleanLang);
    doc.documentElement.setAttribute("dir", "ltr");
    doc.title = tStr("appTitle", cleanLang);
    for (const [attr, targetAttr] of [["data-i18n", null], ["data-i18n-title", "title"], ["data-i18n-aria", "aria-label"], ["data-i18n-placeholder", "placeholder"]]) {
      for (const el of doc.querySelectorAll("[" + attr + "]")) {
        const text = tStr(el.getAttribute(attr), cleanLang);
        if (targetAttr) el.setAttribute(targetAttr, text);
        else el.textContent = text;
      }
    }
  }

  const SVG_NS = "http://www.w3.org/2000/svg";
  const ICON_PATHS = Object.freeze({
    chip: ["M7 7h10v10H7z", "M10 10h4v4h-4z", "M9 3v4m6-4v4M9 17v4m6-4v4M3 9h4m-4 6h4m10-6h4m-4 6h4"],
    shield: ["m12 3 8 3v6c0 4-5 7-8 9-3-2-8-5-8-9V6l8-3Z", "m8 12 3 3 5-6"],
    check: ["m5 12 4 4 10-10"],
  });

  function createSvgIcon(doc, name) {
    const svg = doc.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    for (const d of ICON_PATHS[name] ?? ICON_PATHS.check) {
      const p = doc.createElementNS(SVG_NS, "path");
      p.setAttribute("d", d);
      svg.append(p);
    }
    return svg;
  }

  function updateRangeVisual(inputEl, ariaText) {
    const val = Number(inputEl.value);
    const min = Number(inputEl.min);
    const max = Number(inputEl.max);
    const pct = [val, min, max].every(Number.isFinite) && max > min ? Math.max(0, Math.min(100, ((val - min) / (max - min)) * 100)) : 0;
    inputEl.style.setProperty("--range-progress", pct + "%");
    if (ariaText) inputEl.setAttribute("aria-valuetext", String(ariaText));
  }

  function parseEvalInfo(line, mateScoreCp = 100000) {
    if (typeof line !== "string" || !line.startsWith("info ") || /\b(?:lowerbound|upperbound)\b/.test(line)) return null;
    const depth = Number(line.match(/\bdepth (\d+)/)?.[1]);
    const rank = Number(line.match(/\bmultipv (\d+)/)?.[1] ?? 1);
    const sc = line.match(/\bscore (cp|mate) (-?\d+)/);
    const move = line.match(/\bpv ([a-h][1-8][a-h][1-8][qrbn]?)(?:\s|$)/)?.[1] ?? "";
    if (!Number.isFinite(depth) || depth < 1 || !Number.isFinite(rank) || rank < 1 || !sc || !isValidUci(move)) return null;
    const raw = Number(sc[2]);
    if (!Number.isFinite(raw)) return null;
    const scoreCp = sc[1] === "cp"
      ? raw
      : (raw > 0 ? mateScoreCp - Math.min(raw, mateScoreCp / 2) : -mateScoreCp + Math.min(Math.abs(raw), mateScoreCp / 2));
    return { depth, rank, move, scoreCp, scoreType: sc[1], rawScore: raw };
  }

  function parseMaiaInfoLine(line, maxRank) {
    if (typeof line !== "string" || !line.startsWith("info ")) return null;
    const depth = Number(line.match(/\bdepth (\d+)/)?.[1]);
    const rank = Number(line.match(/\bmultipv (\d+)/)?.[1] ?? 1);
    const move = line.match(/\bpv ([a-h][1-8][a-h][1-8][qrbn]?)(?:\s|$)/)?.[1] ?? "";
    if (!Number.isFinite(depth) || depth < 1 || !Number.isFinite(rank) || rank < 1 || rank > maxRank || !isValidUci(move)) {
      return null;
    }
    return { depth, rank, move };
  }

  function createPvCollector(targetLines) {
    const cap = Math.max(1, Math.min(8, Math.floor(Number(targetLines) || 1)));
    let maxDepth = 0;
    let partial = new Map();
    let complete = new Map();
    return {
      add(entry) {
        if (!entry || entry.rank > cap || entry.depth < maxDepth) return;
        if (entry.depth > maxDepth) {
          maxDepth = entry.depth;
          partial = new Map();
        }
        partial.set(entry.rank, entry);
        if (partial.size === cap) {
          complete = new Map([...partial.values()].map((e) => [e.move, e]));
        }
      },
      snapshot() {
        if (complete.size > 0) return new Map(complete);
        return new Map([...partial.values()].map((e) => [e.move, e]));
      },
    };
  }

  function extractUniqueMoves(bestUci, pvMap, limit) {
    const cap = Math.max(1, Math.min(8, Math.floor(Number(limit) || 1)));
    const out = [];
    if (isValidUci(bestUci)) out.push(bestUci);
    for (let r = 1; r <= Math.max(cap, 8); r += 1) {
      const m = pvMap.get(r)?.move;
      if (!isValidUci(m)) continue;
      if (!out.includes(m)) out.push(m);
      if (out.length >= cap) break;
    }
    return out;
  }

  function sideExposureScore(board, color) {
    const opp = color === "w" ? "b" : "w";
    let exposure = 0;
    for (const row of board.board()) {
      for (const sqPiece of row) {
        if (!sqPiece || sqPiece.color !== color || sqPiece.type === "k") continue;
        const attackers = board.attackers(sqPiece.square, opp);
        if (!attackers.length) continue;
        const defenders = board.attackers(sqPiece.square, color);
        const cheaperAttacker = attackers.some((sq) => PIECE_VALUES[board.get(sq)?.type] < PIECE_VALUES[sqPiece.type]);
        exposure += PIECE_VALUES[sqPiece.type] * (defenders.length ? (cheaperAttacker ? 0.6 : 0.15) : 1.0);
      }
    }
    return exposure;
  }

  function rankTactics({ fen, moves, evaluations, mode = "automatic" }) {
    const priorities = new Map();
    const features = new Map();
    let board;
    try {
      board = new Chess(fen);
    } catch {
      return { priorities, features, effectiveMode: "balanced" };
    }
    const us = board.turn();
    const them = us === "w" ? "b" : "w";
    const baseSelfExp = sideExposureScore(board, us);
    const baseOppExp = sideExposureScore(board, them);
    const inCheck = board.inCheck();
    const uniqueMoves = [...new Set(moves ?? [])];

    for (const uci of uniqueMoves) {
      let moved = false;
      try {
        const mv = board.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
        moved = true;
        const givesCheck = board.isCheck();
        const isMate = givesCheck && board.isCheckmate();
        const nextSelfExp = sideExposureScore(board, us);
        const nextOppExp = sideExposureScore(board, them);
        const forkTargets = board.board().flat().filter((p) => p && p.color === them && p.type !== "p" && board.attackers(p.square, us).includes(mv.to));
        const isFork = forkTargets.length >= 2;
        const expReduced = baseSelfExp - nextSelfExp;
        const attack = (isMate ? 1000 : 0) + (givesCheck ? 18 : 0) + (isFork ? 26 : 0) + Math.min(45, (PIECE_VALUES[mv.captured] ?? 0) * 0.05) + Math.max(-20, Math.min(45, (nextOppExp - baseOppExp) * 0.06));
        const defense = Math.max(-80, Math.min(100, expReduced * 0.12)) + (inCheck ? 20 : 0) + (mv.isKingsideCastle() || mv.isQueensideCastle() ? 8 : 0);
        features.set(uci, {
          attack,
          defense,
          reason: isMate ? "mate" : expReduced >= 200 ? "protect" : isFork ? "fork" : givesCheck ? "check" : mv.captured ? "capture" : "balance",
        });
      } catch {
      } finally {
        if (moved) board.undo();
      }
    }

    const chosenMode = normalizeTacticMode(mode);
    const effectiveMode = chosenMode !== "automatic"
      ? chosenMode
      : (inCheck || baseSelfExp >= 250)
        ? "defensive"
        : [...features.values()].some((f) => f.attack >= 30)
          ? "offensive"
          : "balanced";
    const weights = TACTIC_WEIGHTS[effectiveMode];
    const scores = uniqueMoves.map((mv) => evaluations?.get?.(mv)?.scoreCp).filter(Number.isFinite);
    const bestScore = scores.length ? Math.max(...scores) : 0;

    uniqueMoves.forEach((mv, idx) => {
      const feat = features.get(mv);
      const cp = evaluations?.get?.(mv)?.scoreCp;
      if (!feat || !Number.isFinite(cp)) return;
      const qualityBoost = Math.max(-250, Math.min(0, cp - bestScore)) * weights.quality;
      priorities.set(mv, feat.attack * weights.attack + feat.defense * weights.defense + qualityBoost - idx * weights.human);
    });

    return { priorities, features, effectiveMode };
  }

  function createDragController({ handle, canDrag, send, onDragging, onTap }) {
    let active = null;
    let suppressClick = false;
    handle.addEventListener("pointerdown", (ev) => {
      if (!canDrag() || ev.isPrimary === false || ev.button !== 0 || active || !Number.isFinite(ev.screenX) || !Number.isFinite(ev.screenY)) return;
      suppressClick = false;
      active = { id: ev.pointerId, x: ev.screenX, y: ev.screenY, moved: false };
      try { handle.setPointerCapture(ev.pointerId); } catch {}
      send("DRAG_PANEL", { phase: "start", x: active.x, y: active.y });
    });
    handle.addEventListener("pointermove", (ev) => {
      if (!active || ev.pointerId !== active.id || !Number.isFinite(ev.screenX) || !Number.isFinite(ev.screenY)) return;
      if (!active.moved && Math.hypot(ev.screenX - active.x, ev.screenY - active.y) < 12) return;
      if (!active.moved) onDragging(true);
      active.moved = true;
      ev.preventDefault();
      send("DRAG_PANEL", { phase: "move", x: ev.screenX, y: ev.screenY });
    });
    const finish = (ev) => {
      if (!active || ev.pointerId !== active.id) return;
      const { id, moved } = active;
      active = null;
      onDragging(false);
      send("DRAG_PANEL", { phase: "end" });
      if (handle.hasPointerCapture?.(id)) {
        try { handle.releasePointerCapture(id); } catch {}
      }
      if (ev.type === "lostpointercapture") {
        suppressClick = moved;
        return;
      }
      if (ev.type === "pointerup" && !moved && canDrag()) {
        suppressClick = true;
        onTap?.();
        return;
      }
      suppressClick = moved;
    };
    handle.addEventListener("pointerup", finish);
    handle.addEventListener("pointercancel", finish);
    handle.addEventListener("lostpointercapture", finish);
    return {
      consumeClick(ev) {
        if (!suppressClick) return false;
        suppressClick = false;
        ev.preventDefault();
        ev.stopPropagation();
        return true;
      },
    };
  }

  const hostToken = decodeURIComponent(location.hash.slice(1));
  const m = {
    body: document.getElementById("body"),
    panel: document.getElementById("panel"),
    source: document.getElementById("source"),
    appHeader: document.getElementById("appHeader"),
    engineBadge: document.getElementById("engineBadge"),
    latencyBadge: document.getElementById("latencyBadge"),
    engineDot: document.getElementById("engineDot"),
    enginesTab: document.getElementById("enginesTab"),
    featuresTab: document.getElementById("featuresTab"),
    settingsTab: document.getElementById("settingsTab"),
    enginesView: document.getElementById("enginesView"),
    featuresView: document.getElementById("featuresView"),
    settingsView: document.getElementById("settingsView"),
    languageToggle: document.getElementById("languageToggle"),
    languageAction: document.getElementById("languageAction"),
    maiaTactics: document.getElementById("maiaTactics"),
    tacticMode: document.getElementById("tacticMode"),
    tacticHint: document.getElementById("tacticHint"),
    tacticsStatus: document.getElementById("tacticsStatus"),
    engineList: document.getElementById("engineList"),
    engineCount: document.getElementById("engineCount"),
    selectedEngineLabel: document.getElementById("selectedEngineLabel"),
    engineSettings: document.getElementById("engineSettings"),
    safetySummary: document.getElementById("safetySummary"),
    safetyLimits: document.getElementById("safetyLimits"),
    editionVersion: document.getElementById("editionVersion"),
    pvPreview: document.getElementById("pvPreview"),
    side: document.getElementById("side"),
    depthControl: document.getElementById("depthControl"),
    depth: document.getElementById("depth"),
    depthValue: document.getElementById("depthValue"),
    strengthHeader: document.getElementById("strengthHeader"),
    strengthTitle: document.getElementById("strengthTitle"),
    strengthHelp: document.getElementById("strengthHelp"),
    strengthToggle: document.getElementById("strengthToggle"),
    limitStrength: document.getElementById("limitStrength"),
    elo: document.getElementById("elo"),
    eloValue: document.getElementById("eloValue"),
    eloControl: document.getElementById("eloControl"),
    eloMin: document.getElementById("eloMin"),
    eloMax: document.getElementById("eloMax"),
    autoPlay: document.getElementById("autoPlay"),
    autoPlayStatus: document.getElementById("autoPlayStatus"),
    autoPlayDot: document.getElementById("autoPlayDot"),
    autoPlaySettingsToggle: document.getElementById("autoPlaySettingsToggle"),
    autoPlaySettings: document.getElementById("autoPlaySettings"),
    customSpeedControl: document.getElementById("customSpeedControl"),
    customSpeed: document.getElementById("customSpeed"),
    customSpeedValue: document.getElementById("customSpeedValue"),
    arrowCount: document.getElementById("arrowCount"),
    arrowCountValue: document.getElementById("arrowCountValue"),
    arrowLegend: document.getElementById("arrowLegend"),
    adaptiveClock: document.getElementById("adaptiveClock"),
    openingBook: document.getElementById("openingBook"),
    gambitMode: document.getElementById("gambitMode"),
    gambitStyle: document.getElementById("gambitStyle"),
    mateHunterToggle: document.getElementById("mateHunterToggle"),
    repertoireDrawer: document.getElementById("repertoireDrawer"),
    repSummaryCount: document.getElementById("repSummaryCount"),
    repTabWhite: document.getElementById("repTabWhite"),
    repTabBlack: document.getElementById("repTabBlack"),
    repSelectAll: document.getElementById("repSelectAll"),
    repClearAll: document.getElementById("repClearAll"),
    repFamilyList: document.getElementById("repFamilyList"),
    repCodeInput: document.getElementById("repCodeInput"),
    repExportBtn: document.getElementById("repExportBtn"),
    repImportBtn: document.getElementById("repImportBtn"),
    repFileInput: document.getElementById("repFileInput"),
    repImportStatus: document.getElementById("repImportStatus"),
    evalBarToggle: document.getElementById("evalBarToggle"),
    hangingPiecesToggle: document.getElementById("hangingPiecesToggle"),
    threatCheckBtn: document.getElementById("threatCheckBtn"),
    tacticalSoundToggle: document.getElementById("tacticalSoundToggle"),
    visualsHotkey: document.getElementById("visualsHotkey"),
    visualsHotkeyStatus: document.getElementById("visualsHotkeyStatus"),
    visualsToggle: document.getElementById("visualsToggle"),
    capsWindowToggle: document.getElementById("capsWindowToggle"),
    capsPaceChip: document.getElementById("capsPaceChip"),
    wdlBar: document.getElementById("wdlBar"),
    wdlWhiteBar: document.getElementById("wdlWhiteBar"),
    wdlDrawBar: document.getElementById("wdlDrawBar"),
    wdlBlackBar: document.getElementById("wdlBlackBar"),
    wdlWhitePct: document.getElementById("wdlWhitePct"),
    wdlDrawPct: document.getElementById("wdlDrawPct"),
    wdlBlackPct: document.getElementById("wdlBlackPct"),
    maiaPaceGroup: document.getElementById("maiaPaceGroup"),
    maiaPaceHint: document.getElementById("maiaPaceHint"),
    collapse: document.getElementById("collapse"),
  };

  const paceInputs = [...document.querySelectorAll('input[name="maiaPace"]')];
  const speedInputs = [...document.querySelectorAll('input[name="autoPlaySpeed"]')];

  let mainBridge = null;
  let safetyBridge = null;
  let engineReady = false;
  let maiaReady = false;
  let sfShieldReady = false;
  let sessionId = "";
  let currentFen = "";
  let boardPlayerColor = "";
  let activeAnalyzeFen = "";
  let requestedArrowCount = 1;
  let maiaCandidateTarget = 1;
  let maiaPvMap = new Map();
  let maiaCandidates = [];
  let searchState = "loading";
  let shieldPhase = "idle";
  let sfCollector = null;
  let queuedSearch = null;
  let evalTimer = null;
  let lastAnalysisKey = "";
  let collapseAnimating = false;
  let collapseTimer = 0;
  let collapseGuardTimer = 0;
  let animPhase = "idle";
  let activeTacticMode = "automatic";
  let lastTacticReport = null;

  // --- CAPS2 Live Accuracy & New-Game Shield State (Zero postEval SF calls) ---
  const CAPS_PACE_ORDER = Object.freeze(["auto", "bullet", "blitz", "rapid"]);
  const CAPS_PACE_CONFIGS = Object.freeze({
    bullet: Object.freeze({ tol: 1.2, coeff: 104.2, decay: 0.024, off: 4.2, arithW: 0.72, harmW: 0.28 }),
    blitz: Object.freeze({ tol: 0.5, coeff: 103.2, decay: 0.04, off: 3.2, arithW: 0.62, harmW: 0.38 }),
    rapid: Object.freeze({ tol: 0.2, coeff: 103.1668, decay: 0.04354, off: 3.1669, arithW: 0.55, harmW: 0.45 }),
  });
  let directSfCollector = null;
  let maiaTurnWdlWin = null;
  const capsBaselineMap = new Map();
  const capsScoredMoves = [];
  let capsBookCount = 0;
  let capsPendingMove = null;
  let capsLastMove = null;
  let capsPaceMode = "auto";
  let capsAutoDetectedPace = null;
  let activeTrapFen = "";
  let activeGambitHit = null;
  let wasInGambitBook = false;
  let lastTrapPingFen = "";
  let lastMatePingFen = "";
  let lastEvalBarPayload = null;
  let threatSeq = 0;
  let mateCheckSeq = 0;
  let audioCtx = null;
  const REPERTOIRE_STORAGE_KEY = "angchessRepertoireV1";
  const favWhite = new Set();
  const favBlack = new Set();
  let activeRepSide = "w";
  let repFeedbackMessage = null;

  const saved = loadSettings();
  let activeLang = "en";
  let manualLang = false;
  if (saved.language === "es" || saved.language === "en") {
    activeLang = saved.language;
    manualLang = true;
  }

  let savedPanelPosition = sanitizePos(saved.panelPosition);
  let savedCapsPosition = sanitizePos(saved.capsPosition);
  const initialEngineRaw = saved.engineId === "maia-human" ? "maia-safe" : saved.engineId;
  let selectedEngineId = ENGINES.some((e) => e.id === initialEngineRaw) ? initialEngineRaw : DEFAULT_ENGINE_ID;

  let statusViewState = { key: "loading", kind: "", params: {} };
  let autoPlayViewState = { key: "stopped", kind: "", params: {} };
  let sourceViewState = { key: "waitingBoard", params: {} };
  const N = (key, params = {}) => tStr(key, activeLang, params);

  const sendToHost = (type, payload = {}) => {
    parent.postMessage({ channel: HOST_CHANNEL, token: hostToken, type, ...payload }, "*");
  };

  function clampNumber(val, min, max) {
    return Math.max(min, Math.min(max, Number.isFinite(Number(val)) ? Number(val) : min));
  }
  function sanitizePos(pos) {
    if (!pos || !Number.isFinite(pos.x) || !Number.isFinite(pos.y)) return null;
    return { x: Math.max(0, Math.min(1, pos.x)), y: Math.max(0, Math.min(1, pos.y)) };
  }
  function clampArrowCount(val) {
    const n = Number(val);
    return Number.isFinite(n) ? Math.max(1, Math.min(4, Math.floor(n))) : 1;
  }

  function detectTouchDevice() {
    const hasTouch = typeof navigator !== "undefined" && (navigator.maxTouchPoints > 0 || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || ""));
    const coarse = !!window.matchMedia?.("(pointer: coarse)")?.matches;
    const narrow = Number.isFinite(window.screen?.width) && window.screen.width > 0 && window.screen.width <= 600;
    return hasTouch || coarse || narrow;
  }

  function getSelectedProfileId() {
    const val = paceInputs.find((x) => x.checked)?.value;
    return Object.hasOwn(MAIA_PROFILES, val) ? val : "blitz";
  }
  function getMaiaProfile() {
    return MAIA_PROFILES[getSelectedProfileId()];
  }

  function syncProfileUi() {
    const prof = getMaiaProfile();
    document.body.classList.toggle("mobile-lite", prof.mobileLite);
    if (m.maiaPaceHint) m.maiaPaceHint.textContent = N(prof.hintKey);
    if (m.safetyLimits) m.safetyLimits.textContent = isMaiaEngine() ? prof.limitsLabel : "";
  }

  function syncVisualsUi(vis) {
    window.__angchessVisualsVisible = vis !== false;
    const show = window.__angchessVisualsVisible;
    if (m.visualsToggle) {
      m.visualsToggle.classList.toggle("is-hidden", !show);
      m.visualsToggle.setAttribute("aria-pressed", String(show));
      const lbl = N(show ? "toggleVisualsHide" : "toggleVisualsShow");
      m.visualsToggle.setAttribute("title", lbl);
      m.visualsToggle.setAttribute("aria-label", lbl);
    }
    if (m.visualsHotkeyStatus) {
      m.visualsHotkeyStatus.textContent = N(show ? "visualsHotkeyHint" : "visualsHidden");
    }
  }

  function updateWdlBar(wdl) {
    if (!m.wdlBar) return;
    if (!wdl || ![wdl.white, wdl.draw, wdl.black].every(Number.isFinite)) {
      window.__angchessLastWdl = null;
      m.wdlBar.hidden = true;
      return;
    }
    window.__angchessLastWdl = wdl;
    const tot = wdl.white + wdl.draw + wdl.black || 1000;
    const wp = Math.max(0, Math.min(100, (wdl.white * 100) / tot));
    const dp = Math.max(0, Math.min(100 - wp, (wdl.draw * 100) / tot));
    const bp = Math.max(0, 100 - wp - dp);
    m.wdlWhiteBar.style.width = wp.toFixed(1) + "%";
    m.wdlDrawBar.style.width = dp.toFixed(1) + "%";
    m.wdlBlackBar.style.width = bp.toFixed(1) + "%";
    m.wdlWhitePct.textContent = N("wdlWhiteShort") + " " + Math.round(wp) + "%";
    m.wdlDrawPct.textContent = N("wdlDrawShort") + " " + Math.round(dp) + "%";
    m.wdlBlackPct.textContent = N("wdlBlackShort") + " " + Math.round(bp) + "%";
    m.wdlBar.hidden = false;
  }

  function setStatus(key, kind = "", params = {}) {
    statusViewState = { key, kind, params };
    m.engineBadge.textContent = N(key, params);
    m.engineDot.className = ("engine-dot " + kind).trim();
    const showLat =
      kind === "ready" &&
      Number.isFinite(window.__angchessLastLatencyMs) &&
      ["safeMove", "maiaInstant", "fallback", "blockedMove", "ready", "maiaWarming", "maiaWarmingFallback", "openingBookMove", "gambitMove", "trapRadarStatus", "mateFoundBadge"].includes(key);
    if (m.latencyBadge) {
      if (showLat) {
        m.latencyBadge.textContent = window.__angchessLastLatencyMs + " ms";
        m.latencyBadge.hidden = false;
      } else {
        m.latencyBadge.hidden = true;
      }
    }
  }

  function setAutoPlayStatus(key, kind = "", params = {}) {
    autoPlayViewState = { key, kind, params };
    m.autoPlayStatus.textContent = key === "external" ? translateDiagnostic(params.text, activeLang) : N(key, params);
    m.autoPlayDot.className = ("feature-status-dot " + kind).trim();
  }

  function setSourceStatus(key, params = {}) {
    sourceViewState = { key, params };
    if (m.source) {
      m.source.textContent = key === "external" ? translateDiagnostic(params.text, activeLang) : N(key, params);
    }
  }

  // --- Desktop Tactical Enhancements: Audio Pings, PV Preview, Eval Bar, Hanging Pieces, Threat Radar, Custom PGN ---
  function playTacticalPing(kind = "trap") {
    if (!m.tacticalSoundToggle?.checked) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      const now = audioCtx.currentTime;
      const notes = kind === "mate" ? [659.25, 987.77] : [880, 1318.51];
      notes.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + i * 0.085);
        gain.gain.setValueAtTime(0.0001, now + i * 0.085);
        gain.gain.exponentialRampToValueAtTime(0.08, now + i * 0.085 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.085 + 0.16);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + i * 0.085);
        osc.stop(now + i * 0.085 + 0.17);
      });
    } catch {}
  }

  function updatePvPreview(fen, pvUciList) {
    if (!m.pvPreview) return;
    if (!fen || !Array.isArray(pvUciList) || !pvUciList.length) {
      m.pvPreview.hidden = true;
      m.pvPreview.textContent = "";
      return;
    }
    try {
      const b = new Chess(fen);
      const tokens = [];
      for (let i = 0; i < Math.min(4, pvUciList.length); i += 1) {
        const uci = pvUciList[i];
        if (!isValidUci(uci)) break;
        const turnBefore = b.turn();
        const moveNum = b.moveNumber();
        const mv = b.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
        if (!mv) break;
        if (turnBefore === "w") tokens.push(moveNum + ". " + mv.san);
        else if (i === 0) tokens.push(moveNum + "... " + mv.san);
        else tokens.push(mv.san);
      }
      if (tokens.length) {
        m.pvPreview.textContent = "PV: " + tokens.join(" ");
        m.pvPreview.hidden = false;
      } else {
        m.pvPreview.hidden = true;
      }
    } catch {
      m.pvPreview.hidden = true;
    }
  }

  function emitEvalBarPayload(payload) {
    lastEvalBarPayload = payload;
    sendToHost("EVAL_BAR_UPDATE", {
      visible: !!m.evalBarToggle?.checked,
      evalData: payload,
    });
  }

  function emitEvalBarFromScore(scoreObj, fen) {
    if (!scoreObj || !fen) return;
    const turn = fen.trim().split(/\s+/)[1];
    const sign = turn === "b" ? -1 : 1;
    let winPctWhite = 50;
    let label = "0.0";
    if (scoreObj.scoreType === "mate") {
      const mWhite = (Number(scoreObj.rawScore) || 0) * sign;
      winPctWhite = mWhite >= 0 ? 99 : 1;
      label = (mWhite >= 0 ? "M" : "-M") + Math.abs(mWhite);
      if (Math.abs(mWhite) > 0 && Math.abs(mWhite) <= 5 && scoreObj.rawScore > 0 && lastMatePingFen !== fen) {
        lastMatePingFen = fen;
        playTacticalPing("mate");
      }
    } else {
      const cpWhite = (Number(scoreObj.scoreCp) || 0) * sign;
      winPctWhite = capsScoreToWinPct({ scoreType: "cp", scoreCp: cpWhite });
      const pawns = cpWhite / 100;
      label = (pawns >= 0 ? "+" : "") + pawns.toFixed(1);
    }
    emitEvalBarPayload({ winPctWhite: Number(winPctWhite.toFixed(1)), label });
  }

  function emitEvalBarFromWdl(wdlWhitePov) {
    if (!wdlWhitePov) return;
    const tot = wdlWhitePov.white + wdlWhitePov.draw + wdlWhitePov.black || 1000;
    const wp = ((wdlWhitePov.white + 0.5 * wdlWhitePov.draw) * 100) / tot;
    const cpEst = Math.max(-900, Math.min(900, -Math.log(Math.max(0.01, (100 / Math.max(1, Math.min(99, wp))) - 1)) / 0.00368208));
    const pawns = cpEst / 100;
    emitEvalBarPayload({
      winPctWhite: Number(wp.toFixed(1)),
      label: (pawns >= 0 ? "+" : "") + pawns.toFixed(1),
    });
  }

  function computeHangingPieces(fen) {
    if (!fen) return [];
    try {
      const b = new Chess(fen);
      const out = [];
      for (const row of b.board()) {
        for (const p of row) {
          if (!p || p.type === "k") continue;
          const pieceVal = PIECE_VALUES[p.type] ?? 0;
          const opp = p.color === "w" ? "b" : "w";
          const attackers = b.attackers(p.square, opp);
          if (!attackers.length) continue;
          const defenders = b.attackers(p.square, p.color);
          const cheapestAttacker = attackers.reduce((mn, sq) => Math.min(mn, PIECE_VALUES[b.get(sq)?.type] ?? 999), 999);
          if (defenders.length === 0) {
            out.push({ sq: p.square, color: p.color, severity: "hanging" });
          } else if (cheapestAttacker < pieceVal) {
            out.push({ sq: p.square, color: p.color, severity: "attacked" });
          }
        }
      }
      return out;
    } catch {
      return [];
    }
  }

  function syncHangingPieces(fen = currentFen) {
    const enabled = !!m.hangingPiecesToggle?.checked;
    sendToHost("HANGING_PIECES_UPDATE", {
      visible: enabled,
      items: enabled && fen ? computeHangingPieces(fen) : [],
    });
  }

  function triggerThreatScan() {
    if (!currentFen || !engineReady) return;
    try {
      const parts = applySideOverride(currentFen).trim().split(/\s+/);
      if (parts.length < 4) return;
      parts[1] = parts[1] === "w" ? "b" : "w";
      parts[3] = "-";
      const flippedFen = parts.join(" ");
      const testBoard = new Chess(flippedFen);
      if (testBoard.isGameOver()) return;
      const reqId = ++threatSeq;
      const eng = isMaiaEngine() ? safetyBridge : mainBridge;
      if (!eng) return;
      setSourceStatus("threatScanning");
      eng.postMessage({
        engine: "stockfish",
        type: "SF_THREAT_SCAN",
        fen: flippedFen,
        depth: 8,
        movetime: 95,
        requestId: reqId,
      });
    } catch {}
  }

  function uciToSan(fen, uci) {
    if (!fen || !isValidUci(uci)) return uci || "";
    try {
      const b = new Chess(fen);
      const mv = b.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
      return mv?.san || uci;
    } catch {
      return uci;
    }
  }

  function findCleanMateInEvals(evalsMap) {
    if (!evalsMap || typeof evalsMap.values !== "function") return null;
    let best = null;
    for (const entry of evalsMap.values()) {
      if (!entry || entry.scoreType !== "mate") continue;
      const n = Number(entry.rawScore);
      if (!Number.isFinite(n) || n < 1 || n > 6 || !isValidUci(entry.move)) continue;
      if (!best || n < best.mateIn) {
        best = { move: entry.move, mateIn: n };
      }
    }
    return best;
  }

  function getValidFamilyIdSet(side) {
    const fams = globalThis.__angchessGambitBook?.getFamilies?.(side, activeLang) ?? [];
    return new Set(fams.map((f) => f.id));
  }

  function buildRepertoirePayload() {
    return {
      v: 1,
      app: "AngChess-Desktop",
      favorites: {
        white: [...favWhite],
        black: [...favBlack],
      },
      gambitMode: !!m.gambitMode?.checked,
      gambitStyle: m.gambitStyle?.value || "all",
      mateHunter: m.mateHunterToggle?.checked !== false,
    };
  }

  function persistRepertoireToStorage() {
    saveSettings();
    try {
      if (typeof chrome !== "undefined" && chrome.storage?.local) {
        chrome.storage.local.set({ [REPERTOIRE_STORAGE_KEY]: buildRepertoirePayload() });
      }
    } catch {}
  }

  function loadRepertoireFromStorage() {
    try {
      if (typeof chrome === "undefined" || !chrome.storage?.local) {
        renderRepertoireUi();
        return;
      }
      chrome.storage.local.get(REPERTOIRE_STORAGE_KEY, (res) => {
        try {
          const beforeKey = [...favWhite].sort().join(",") + "|" + [...favBlack].sort().join(",") + "|" + (m.mateHunterToggle?.checked !== false ? "1" : "0");
          const data = res?.[REPERTOIRE_STORAGE_KEY];
          if (data && typeof data === "object") {
            const validW = getValidFamilyIdSet("w");
            const validB = getValidFamilyIdSet("b");
            const wArr = Array.isArray(data.favorites?.white) ? data.favorites.white : (Array.isArray(data.white) ? data.white : null);
            const bArr = Array.isArray(data.favorites?.black) ? data.favorites.black : (Array.isArray(data.black) ? data.black : null);
            if (wArr) {
              favWhite.clear();
              for (const id of wArr) if (validW.has(id)) favWhite.add(id);
            }
            if (bArr) {
              favBlack.clear();
              for (const id of bArr) if (validB.has(id)) favBlack.add(id);
            }
            if (typeof data.mateHunter === "boolean" && m.mateHunterToggle) {
              m.mateHunterToggle.checked = data.mateHunter;
            }
          }
          renderRepertoireUi();
          const afterKey = [...favWhite].sort().join(",") + "|" + [...favBlack].sort().join(",") + "|" + (m.mateHunterToggle?.checked !== false ? "1" : "0");
          if (afterKey !== beforeKey) {
            lastAnalysisKey = "";
            scheduleEvaluation();
          }
        } catch {
          renderRepertoireUi();
        }
      });
    } catch {
      renderRepertoireUi();
    }
  }

  function setRepStatusMessage(text, color = "") {
    repFeedbackMessage = text ? { text, color } : null;
    if (!m.repImportStatus) return;
    if (repFeedbackMessage) {
      m.repImportStatus.textContent = repFeedbackMessage.text;
      m.repImportStatus.style.color = repFeedbackMessage.color || "var(--muted)";
      return;
    }
    const total = favWhite.size + favBlack.size;
    m.repImportStatus.style.color = "var(--muted)";
    m.repImportStatus.textContent = total > 0
      ? N("repActiveHint", { w: favWhite.size, b: favBlack.size })
      : N("repDefaultHint");
  }

  function renderRepertoireUi() {
    if (!m.repFamilyList) return;
    const fams = globalThis.__angchessGambitBook?.getFamilies?.(activeRepSide, activeLang) ?? [];
    const activeSet = activeRepSide === "b" ? favBlack : favWhite;

    if (m.repTabWhite) {
      m.repTabWhite.textContent = N("repTabWhite", { n: favWhite.size });
      const onW = activeRepSide === "w";
      m.repTabWhite.setAttribute("aria-selected", String(onW));
      m.repTabWhite.style.borderColor = onW ? "#d4af37" : "#30363d";
      m.repTabWhite.style.background = onW ? "var(--gold-dim)" : "#0d1117";
      m.repTabWhite.style.color = onW ? "var(--ivory)" : "var(--muted)";
    }
    if (m.repTabBlack) {
      m.repTabBlack.textContent = N("repTabBlack", { n: favBlack.size });
      const onB = activeRepSide === "b";
      m.repTabBlack.setAttribute("aria-selected", String(onB));
      m.repTabBlack.style.borderColor = onB ? "#d4af37" : "#30363d";
      m.repTabBlack.style.background = onB ? "var(--gold-dim)" : "#0d1117";
      m.repTabBlack.style.color = onB ? "var(--ivory)" : "var(--muted)";
    }
    if (m.repSummaryCount) {
      const total = favWhite.size + favBlack.size;
      m.repSummaryCount.textContent = total > 0 ? N("repSummaryFavs", { n: total }) : N("repSummaryAll");
      m.repSummaryCount.style.color = total > 0 ? "#facc15" : "var(--muted)";
    }

    const frag = document.createDocumentFragment();
    for (const fam of fams) {
      const selected = activeSet.has(fam.id);
      const chip = document.createElement("button");
      chip.type = "button";
      chip.setAttribute("aria-pressed", String(selected));
      chip.dataset.familyId = fam.id;
      chip.textContent = (selected ? "★ " : "") + fam.name + " (" + (fam.lineCount ?? fam.count ?? 0) + ")";
      chip.style.cssText = selected
        ? "padding:3px 7px;border:1px solid #d4af37;border-radius:6px;background:rgba(212,175,55,0.2);color:#fef3c7;font:600 10.5px var(--font-body);cursor:pointer;line-height:1.25;"
        : "padding:3px 7px;border:1px solid #30363d;border-radius:6px;background:#161b22;color:var(--muted);font:500 10.5px var(--font-body);cursor:pointer;line-height:1.25;";
      chip.addEventListener("click", () => {
        if (activeSet.has(fam.id)) activeSet.delete(fam.id);
        else activeSet.add(fam.id);
        repFeedbackMessage = null;
        persistRepertoireToStorage();
        renderRepertoireUi();
        lastAnalysisKey = "";
        scheduleEvaluation();
      });
      frag.appendChild(chip);
    }
    m.repFamilyList.replaceChildren(frag);
    if (!repFeedbackMessage) setRepStatusMessage("");
  }

  function encodeRepertoireCode(payload) {
    const json = JSON.stringify(payload);
    return "AC1:" + btoa(unescape(encodeURIComponent(json)));
  }

  function decodeRepertoireInput(rawText) {
    const text = String(rawText ?? "").trim();
    if (!text) return null;
    let obj = null;
    if (text.startsWith("AC1:")) {
      const b64 = text.slice(4).trim();
      const decoded = decodeURIComponent(escape(atob(b64)));
      obj = JSON.parse(decoded);
    } else {
      obj = JSON.parse(text);
    }
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return null;
    const rawW = Array.isArray(obj.favorites?.white) ? obj.favorites.white : (Array.isArray(obj.white) ? obj.white : null);
    const rawB = Array.isArray(obj.favorites?.black) ? obj.favorites.black : (Array.isArray(obj.black) ? obj.black : null);
    if (!rawW && !rawB) return null;
    const validW = getValidFamilyIdSet("w");
    const validB = getValidFamilyIdSet("b");
    const cleanW = [];
    const cleanB = [];
    if (rawW) {
      for (const id of rawW) {
        if (typeof id === "string" && validW.has(id) && !cleanW.includes(id)) cleanW.push(id);
      }
    }
    if (rawB) {
      for (const id of rawB) {
        if (typeof id === "string" && validB.has(id) && !cleanB.includes(id)) cleanB.push(id);
      }
    }
    return {
      white: cleanW,
      black: cleanB,
      gambitMode: typeof obj.gambitMode === "boolean" ? obj.gambitMode : null,
      gambitStyle: ["all", "extreme", "solid"].includes(obj.gambitStyle) ? obj.gambitStyle : null,
      mateHunter: typeof obj.mateHunter === "boolean" ? obj.mateHunter : null,
    };
  }

  function exportRepertoire() {
    try {
      const payload = buildRepertoirePayload();
      const code = encodeRepertoireCode(payload);
      if (m.repCodeInput) m.repCodeInput.value = code;

      // Download lightweight angchess-repertorio.json
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "angchess-repertorio.json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);

      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(code).then(
          () => setRepStatusMessage(N("repExported"), "#81b64c"),
          () => setRepStatusMessage(N("repExportedNoClip"), "#81b64c")
        );
      } else {
        setRepStatusMessage(N("repExportedNoClip"), "#81b64c");
      }
    } catch {
      setRepStatusMessage(N("repImportInvalid"), "#f87171");
    }
  }

  function importRepertoireFromText(rawText) {
    try {
      const parsed = decodeRepertoireInput(rawText);
      if (!parsed) {
        setRepStatusMessage(N("repImportInvalid"), "#f87171");
        return false;
      }
      favWhite.clear();
      for (const id of parsed.white) favWhite.add(id);
      favBlack.clear();
      for (const id of parsed.black) favBlack.add(id);
      if (parsed.gambitMode !== null && m.gambitMode) m.gambitMode.checked = parsed.gambitMode;
      if (parsed.gambitStyle !== null && m.gambitStyle) m.gambitStyle.value = parsed.gambitStyle;
      if (parsed.mateHunter !== null && m.mateHunterToggle) m.mateHunterToggle.checked = parsed.mateHunter;
      persistRepertoireToStorage();
      renderRepertoireUi();
      setRepStatusMessage(N("repImported", { w: favWhite.size, b: favBlack.size }), "#81b64c");
      lastAnalysisKey = "";
      scheduleEvaluation();
      return true;
    } catch {
      setRepStatusMessage(N("repImportInvalid"), "#f87171");
      return false;
    }
  }

  function handleHotkeyAction(action, value) {
    if (action === "toggleVisuals") {
      sendToHost("TOGGLE_VISUALS");
    } else if (action === "toggleGambit" && m.gambitMode) {
      m.gambitMode.checked = !m.gambitMode.checked;
      m.gambitMode.dispatchEvent(new Event("change"));
    } else if (action === "threatScan") {
      triggerThreatScan();
    } else if (action === "setArrows" && m.arrowCount) {
      const n = clampArrowCount(value);
      m.arrowCount.value = String(n);
      m.arrowCount.dispatchEvent(new Event("change"));
    }
  }

  // --- CAPS2 Accuracy & Game Reset Helpers (Main-Engine Only, Zero postEval) ---
  function capsScoreToWinPct(scoreObj) {
    if (!scoreObj) return 50;
    if (scoreObj.scoreType === "mate") {
      return scoreObj.rawScore >= 0 ? 100 : 0;
    }
    const cp = Math.max(-1200, Math.min(1200, Number(scoreObj.scoreCp) || 0));
    return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * cp)) - 1);
  }

  function capsWdlToWinPct(wdlWhitePov, turn) {
    if (!wdlWhitePov) return 50;
    const tot = wdlWhitePov.white + wdlWhitePov.draw + wdlWhitePov.black;
    if (!Number.isFinite(tot) || tot <= 0) return 50;
    const winRaw = turn === "b" ? wdlWhitePov.black : wdlWhitePov.white;
    return Math.max(0, Math.min(100, ((winRaw + 0.5 * wdlWhitePov.draw) * 100) / tot));
  }

  function normalizeCapsPaceMode(mode) {
    return CAPS_PACE_ORDER.includes(mode) ? mode : "auto";
  }

  function inferCapsPaceFromClockOrMaia(clockSec) {
    if (Number.isFinite(clockSec) && clockSec >= 0) {
      if (clockSec < 180) return "bullet";
      if (clockSec < 600) return "blitz";
      return "rapid";
    }
    if (isMaiaEngine()) {
      const pid = getSelectedProfileId();
      if (pid === "mobile" || pid === "bullet") return "bullet";
      if (pid === "blitz") return "blitz";
    }
    return "blitz";
  }

  function updateAutoCapsPaceFromPosition(clockSec) {
    if (Number.isFinite(clockSec) && clockSec >= 0) {
      if (!capsAutoDetectedPace) {
        capsAutoDetectedPace = inferCapsPaceFromClockOrMaia(clockSec);
      }
    }
  }

  function getEffectiveCapsPace() {
    if (capsPaceMode !== "auto") return capsPaceMode;
    return capsAutoDetectedPace || inferCapsPaceFromClockOrMaia(window.__angchessClockSeconds);
  }

  function getCapsPaceLabel(lang = activeLang) {
    const eff = getEffectiveCapsPace();
    const effName = eff === "bullet" ? "BULLET" : eff === "rapid" ? (lang === "es" ? "RÁPIDAS" : "RAPID") : "BLITZ";
    return capsPaceMode === "auto" ? "AUTO · " + effName : effName;
  }

  function syncCapsPaceUi() {
    if (m.capsPaceChip) {
      m.capsPaceChip.textContent = getCapsPaceLabel(activeLang);
    }
  }

  function cycleCapsPace() {
    try {
      const idx = CAPS_PACE_ORDER.indexOf(capsPaceMode);
      capsPaceMode = CAPS_PACE_ORDER[(idx + 1) % CAPS_PACE_ORDER.length];
      syncCapsPaceUi();
      saveSettings();
      syncAccuracyWindow();
    } catch {}
  }

  function capsMoveAccuracy(dW, paceId = getEffectiveCapsPace()) {
    const cfg = CAPS_PACE_CONFIGS[paceId] ?? CAPS_PACE_CONFIGS.blitz;
    if (dW <= cfg.tol) return 100;
    if (dW >= 45) return 0;
    if (dW > 20) return Math.max(0, Math.min(45, 45 * Math.exp(-0.08 * (dW - 20))));
    if (dW > 10) return Math.max(25, Math.min(100, 85 * Math.exp(-0.055 * dW)));
    return Math.max(0, Math.min(100, cfg.coeff * Math.exp(-cfg.decay * dW) - cfg.off));
  }

  function capsGlobalAccuracy(scored, paceId = getEffectiveCapsPace()) {
    if (!scored.length) return null;
    const cfg = CAPS_PACE_CONFIGS[paceId] ?? CAPS_PACE_CONFIGS.blitz;
    let sumW = 0;
    let sumArith = 0;
    let sumHarm = 0;
    for (const item of scored) {
      const moveAcc = capsMoveAccuracy(item.dW, paceId);
      const comp = Math.max(0.15, 1 - Math.pow(Math.abs(item.wBefore - 50) / 50, 1.5));
      const swingBoost = item.dW > 15
        ? 1 + Math.min(2.5, item.dW / 12)
        : 1 + Math.min(1.5, item.dW / 15);
      let w = comp * swingBoost;
      if (paceId === "bullet" && item.dW < 4 && item.wBefore > 60) {
        w *= 0.45;
      }
      sumW += w;
      sumArith += w * moveAcc;
      sumHarm += w / Math.max(0.5, moveAcc);
    }
    if (sumW <= 0) return null;
    const arith = sumArith / sumW;
    const harm = sumW / sumHarm;
    return Math.max(0, Math.min(100, cfg.arithW * arith + cfg.harmW * harm));
  }

  function getCapsGameAccuracy() {
    const paceId = getEffectiveCapsPace();
    if (capsScoredMoves.length > 0) return capsGlobalAccuracy(capsScoredMoves, paceId);
    if (capsBookCount > 0 || capsPendingMove !== null || capsLastMove !== null) return 100;
    return null;
  }

  function getActiveTrapBanner(lang = activeLang) {
    if (!activeTrapFen) return "";
    try {
      const hit = globalThis.__angchessGambitBook?.lookupTrap?.(Chess, activeTrapFen, lang);
      return hit?.trapAlert ? tStr("trapAlertBanner", lang, { trap: hit.trapAlert }) : "";
    } catch {
      return "";
    }
  }

  function getCapsStateSnapshot() {
    const paceId = getEffectiveCapsPace();
    const accuracyPct = getCapsGameAccuracy();
    const hasMoves = capsScoredMoves.length > 0 || capsBookCount > 0 || capsPendingMove !== null || capsLastMove !== null;
    const lastOut = capsLastMove
      ? (capsLastMove.pending || capsLastMove.classId === "book"
        ? capsLastMove
        : { ...capsLastMove, acc: capsMoveAccuracy(capsLastMove.dW, paceId) })
      : null;
    return {
      lang: activeLang,
      lastMove: lastOut,
      accuracyPct,
      scoredCount: capsScoredMoves.length,
      bookCount: capsBookCount,
      hasMoves,
      paceMode: capsPaceMode,
      effectivePace: paceId,
      paceLabel: getCapsPaceLabel(activeLang),
      trapAlert: getActiveTrapBanner(activeLang),
    };
  }

  function syncAccuracyWindow() {
    try {
      syncCapsPaceUi();
      sendToHost("CAPS2_STATE", { state: getCapsStateSnapshot() });
    } catch {}
  }

  function emitCaps2State() {
    syncAccuracyWindow();
  }

  function resetCaps2Accuracy(emit = true) {
    try {
      capsScoredMoves.length = 0;
      capsBookCount = 0;
      capsPendingMove = null;
      capsLastMove = null;
      capsAutoDetectedPace = null;
      activeTrapFen = "";
      if (emit) syncAccuracyWindow();
    } catch {}
  }

  function capsResetState(emit = true) {
    resetCaps2Accuracy(emit);
  }

  function capsKeysForFen(fen) {
    if (typeof fen !== "string") return [];
    const p = fen.trim().split(/\s+/);
    const k4 = p.slice(0, 4).join(" ");
    const k2 = p.slice(0, 2).join(" ");
    return k4 === k2 ? [k4] : [k4, k2];
  }

  function capsGetBaseline(fen) {
    for (const k of capsKeysForFen(fen)) {
      if (capsBaselineMap.has(k)) return capsBaselineMap.get(k);
    }
    return null;
  }

  function capsStoreBaseline(fen, winBefore, bestMove, secondWin = null) {
    if (!fen || !Number.isFinite(winBefore)) return;
    const entry = { winBefore, bestMove: isValidUci(bestMove) ? bestMove : "", secondWin };
    for (const k of capsKeysForFen(fen)) {
      if (capsBaselineMap.has(k)) capsBaselineMap.delete(k);
      capsBaselineMap.set(k, entry);
    }
    while (capsBaselineMap.size > 48) {
      const oldest = capsBaselineMap.keys().next().value;
      capsBaselineMap.delete(oldest);
    }
  }

  function capsOnTurnEvaluated(fen, winPct, bestMove, secondWin = null) {
    if (!fen || !Number.isFinite(winPct)) return;
    if (capsPendingMove && capsPendingMove.fenBefore !== fen) {
      const pending = capsPendingMove;
      capsPendingMove = null;
      finalizeCapsMove(pending.move, pending.winBefore, winPct, pending.bestMove === pending.move.uci, pending.secondWin);
    }
    capsStoreBaseline(fen, winPct, bestMove, secondWin);
  }

  function capsRecordCollectorEval(fen, collector) {
    if (!fen || !collector) return;
    const snap = collector.snapshot();
    if (!snap || snap.size === 0) return;
    const vals = [...snap.values()];
    const rank1 = vals.find((e) => e.rank === 1) ?? vals[0];
    if (!rank1) return;
    const rank2 = vals.find((e) => e.rank === 2) ?? null;
    capsOnTurnEvaluated(
      fen,
      capsScoreToWinPct(rank1),
      rank1.move,
      rank2 ? capsScoreToWinPct(rank2) : null
    );
  }

  function findPlayedMove(fenBefore, fenAfter) {
    try {
      const b = new Chess(fenBefore);
      const afterPlacement = fenAfter.trim().split(/\s+/)[0];
      const moves = b.moves({ verbose: true });
      for (const mv of moves) {
        const res = b.move(mv);
        const match = b.fen().split(/\s+/)[0] === afterPlacement;
        const isMate = match && b.isCheckmate();
        const isDraw = match && !isMate && b.isDraw();
        let isSacrifice = false;
        if (match && mv.piece !== "p") {
          const pieceVal = PIECE_VALUES[mv.piece] ?? 0;
          const capVal = PIECE_VALUES[mv.captured] ?? 0;
          if (pieceVal > capVal) {
            const opp = mv.color === "w" ? "b" : "w";
            const attackers = b.attackers(mv.to, opp);
            const defenders = b.attackers(mv.to, mv.color);
            const cheaperAttacker = attackers.some((sq) => (PIECE_VALUES[b.get(sq)?.type] ?? 999) < pieceVal);
            if (cheaperAttacker || attackers.length > defenders.length) {
              isSacrifice = true;
            }
          }
        }
        b.undo();
        if (match) {
          return {
            uci: mv.from + mv.to + (mv.promotion || ""),
            san: res.san,
            isCheckmate: isMate,
            isDraw,
            isSacrifice,
          };
        }
      }
    } catch {}
    return null;
  }

  function isOpeningBookEntry(fen, uci) {
    try {
      const k = fen.trim().split(/\s+/).slice(0, 4).join(" ");
      const cands = getOpeningBook().get(k);
      return Array.isArray(cands) && cands.some(([u]) => u === uci);
    } catch {
      return false;
    }
  }

  function isGambitBookEntry(fen, uci) {
    try {
      return !!globalThis.__angchessGambitBook?.hasMove?.(Chess, fen, uci);
    } catch {
      return false;
    }
  }

  function finalizeCapsMove(moveObj, wBefore, wAfter, isBestMove = false, secondWin = null) {
    const dW = Math.max(0, wBefore - wAfter);
    const acc = capsMoveAccuracy(dW);
    const onlyMoveGap = Number.isFinite(secondWin) ? wBefore - secondWin : 0;

    let classId = "best";
    if (dW <= 0.3 || (isBestMove && dW <= 0.5)) {
      if (moveObj.isSacrifice && wAfter >= 45 && wBefore < 88) {
        classId = "brilliant";
      } else if (onlyMoveGap >= 12 && wBefore >= 35) {
        classId = "great";
      } else {
        classId = "best";
      }
    } else if (dW <= 2.0) {
      classId = "excellent";
    } else if (dW <= 5.0) {
      classId = "good";
    } else if (dW <= 10.0) {
      classId = "inaccuracy";
    } else if (dW <= 20.0) {
      classId = "mistake";
    } else {
      classId = "blunder";
    }

    capsScoredMoves.push({ wBefore, dW, acc, san: moveObj.san, uci: moveObj.uci, classId });
    capsLastMove = { san: moveObj.san, uci: moveObj.uci, classId, dW, acc, pending: false };
    emitCaps2State();
  }

  function capsMaterialBalanceCp(fen, color) {
    try {
      const b = new Chess(fen);
      let bal = 0;
      for (const row of b.board()) {
        for (const p of row) {
          if (!p) continue;
          const v = PIECE_VALUES[p.type] ?? 0;
          bal += p.color === color ? v : -v;
        }
      }
      return bal - sideExposureScore(b, color) * 0.65;
    } catch {
      return 0;
    }
  }

  function estimateCapsFallbackWinAfter(fenBefore, fenTarget, moverColor, wBefore) {
    try {
      const b = new Chess(fenTarget);
      if (b.isCheckmate()) return b.turn() === moverColor ? 0 : 100;
      if (b.isDraw()) return 50;
      const beforeBal = capsMaterialBalanceCp(fenBefore, moverColor);
      const afterBal = capsMaterialBalanceCp(fenTarget, moverColor);
      const cpShift = afterBal - beforeBal;
      const wClamped = Math.max(2, Math.min(98, Number.isFinite(wBefore) ? wBefore : 50));
      const baseCp = -Math.log((100 / wClamped) - 1) / 0.00368208;
      return capsScoreToWinPct({ scoreType: "cp", scoreCp: baseCp + cpShift });
    } catch {
      return Number.isFinite(wBefore) ? wBefore : 50;
    }
  }

  function resolvePendingCapsOnTermination(fenTarget) {
    if (!capsPendingMove) return;
    const pending = capsPendingMove;
    capsPendingMove = null;
    const wAfter = estimateCapsFallbackWinAfter(pending.fenBefore, fenTarget || pending.fenAfter, pending.moverColor, pending.winBefore);
    finalizeCapsMove(pending.move, pending.winBefore, wAfter, pending.bestMove === pending.move.uci, pending.secondWin);
  }

  function onPlayerMoveForCaps2(fenBefore, fenAfter) {
    const moveObj = findPlayedMove(fenBefore, fenAfter);
    if (!moveObj) return;

    if (isOpeningBookEntry(fenBefore, moveObj.uci) || (m.gambitMode?.checked && isGambitBookEntry(fenBefore, moveObj.uci))) {
      capsBookCount += 1;
      capsPendingMove = null;
      capsLastMove = { san: moveObj.san, uci: moveObj.uci, classId: "book", dW: 0, acc: 100, pending: false };
      emitCaps2State();
      return;
    }

    // Harvest partial Stockfish or Maia WDL evaluation immediately if player moved before bestmove finished
    if (!capsGetBaseline(fenBefore) && activeAnalyzeFen === fenBefore) {
      const partialCollector = sfCollector || directSfCollector;
      if (partialCollector) {
        capsRecordCollectorEval(fenBefore, partialCollector);
      } else if (Number.isFinite(maiaTurnWdlWin)) {
        capsStoreBaseline(fenBefore, maiaTurnWdlWin, maiaCandidates[0] || "", null);
      }
    }

    const baseline = capsGetBaseline(fenBefore);
    const wBefore = baseline?.winBefore ?? 50;
    const moverColor = fenBefore.trim().split(/\s+/)[1];
    if (moveObj.isCheckmate) {
      capsPendingMove = null;
      finalizeCapsMove(moveObj, baseline?.winBefore ?? 99, 100, true, baseline?.secondWin ?? null);
      return;
    }
    if (moveObj.isDraw) {
      capsPendingMove = null;
      finalizeCapsMove(moveObj, wBefore, 50, baseline?.bestMove === moveObj.uci, baseline?.secondWin ?? null);
      return;
    }
    if (baseline && baseline.bestMove === moveObj.uci) {
      capsPendingMove = null;
      finalizeCapsMove(moveObj, wBefore, wBefore, true, baseline.secondWin);
      return;
    }

    capsPendingMove = {
      fenBefore,
      fenAfter,
      moverColor,
      move: moveObj,
      winBefore: wBefore,
      bestMove: baseline?.bestMove ?? "",
      secondWin: baseline?.secondWin ?? null,
    };
    capsLastMove = { san: moveObj.san, uci: moveObj.uci, classId: "idle", dW: 0, acc: null, pending: true };
    emitCaps2State();
  }

  function isNewGameTransition(prevFen, nextFen) {
    if (!prevFen || !nextFen || prevFen === nextFen) return false;
    const prevParts = prevFen.trim().split(/\s+/);
    const nextParts = nextFen.trim().split(/\s+/);
    const startPlacement = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR";
    const prevNum = Number(prevParts[5]) || 1;
    const nextNum = Number(nextParts[5]) || 1;
    if (nextParts[0] === startPlacement && nextNum <= 1 && prevParts[0] !== startPlacement) return true;
    if (prevNum >= 2 && nextNum <= 1) return true;
    return false;
  }

  function handleNewGameReset() {
    capsResetState(true);
    capsBaselineMap.clear();
    lastAnalysisKey = "";
    queuedSearch = null;
    wasInGambitBook = false;
    lastTrapPingFen = "";
    lastMatePingFen = "";
    updatePvPreview("", []);
    sendToHost("THREAT_ARROW", { move: "" });
    window.__angchessPremoveFen = "";
    window.__angchessPremoveSeq = (window.__angchessPremoveSeq || 0) + 1;
    stopCurrentSearch();
    if (sessionId) {
      chrome.runtime.sendMessage({ target: BRIDGE_TARGET, session: sessionId, command: { type: "NEW_GAME" } }).catch(() => {});
    }
  }

  // Host messaging
  window.addEventListener("message", (event) => {
    if (event.source !== parent) return;
    const msg = event.data;
    if (!msg || msg.channel !== HOST_CHANNEL || msg.token !== hostToken) return;

    if (msg.type === "POSITION") {
      const prevFen = currentFen;
      if (msg.fen !== currentFen) window.__angchessFenTs = performance.now();
      window.__angchessClockSeconds = Number.isFinite(msg.clockSeconds) ? msg.clockSeconds : null;
      currentFen = msg.fen;
      boardPlayerColor = msg.playerColor;

      if (isNewGameTransition(prevFen, msg.fen)) {
        handleNewGameReset();
        updateAutoCapsPaceFromPosition(window.__angchessClockSeconds);
        syncAccuracyWindow();
      } else {
        updateAutoCapsPaceFromPosition(window.__angchessClockSeconds);
        syncCapsPaceUi();
        const effColor = (m.side.value === "w" || m.side.value === "b") ? m.side.value : msg.playerColor;
        const prevTurn = prevFen ? prevFen.trim().split(/\s+/)[1] : "";
        const nextTurn = msg.fen.trim().split(/\s+/)[1];
        if (prevFen && prevFen !== msg.fen && m.capsWindowToggle?.checked) {
          if (effColor && prevTurn === effColor && nextTurn !== effColor) {
            onPlayerMoveForCaps2(prevFen, msg.fen);
          }
        }
        if (capsPendingMove && m.capsWindowToggle?.checked) {
          let settledByTerminal = false;
          try {
            const bCur = new Chess(msg.fen);
            if (bCur.isCheckmate()) {
              capsOnTurnEvaluated(msg.fen, bCur.turn() === effColor ? 0 : 100, "", null);
              settledByTerminal = true;
            } else if (bCur.isDraw()) {
              capsOnTurnEvaluated(msg.fen, 50, "", null);
              settledByTerminal = true;
            }
          } catch {}
          if (!settledByTerminal && Number.isFinite(msg.clockSeconds) && msg.clockSeconds <= 0) {
            resolvePendingCapsOnTermination(msg.fen);
          }
        }
      }

      setSourceStatus("external", { text: msg.diagnostic });
      sendToHost("THREAT_ARROW", { move: "" });
      syncHangingPieces(msg.fen);
      if (m.autoPlay.checked && searchState === "idle") {
        setAutoPlayStatus("waitingPlay", "ready");
      }
      scheduleEvaluation();
    } else if (msg.type === "HOTKEY_ACTION") {
      handleHotkeyAction(msg.action, msg.value);
    } else if (msg.type === "VISUALS_STATE") {
      syncVisualsUi(msg.visible !== false);
    } else if (msg.type === "CAPS2_VISIBILITY") {
      if (m.capsWindowToggle) {
        m.capsWindowToggle.checked = !!msg.visible;
        saveSettings();
      }
    } else if (msg.type === "CAPS2_RESET" || msg.type === "ACCURACY_WINDOW_RESET") {
      resetCaps2Accuracy(true);
    } else if (msg.type === "CAPS2_CYCLE_PACE") {
      cycleCapsPace();
    } else if (msg.type === "CAPS2_POSITION") {
      const p = sanitizePos(msg.position);
      if (p) {
        savedCapsPosition = p;
        saveSettings();
      }
    } else if (msg.type === "POSITION_ERROR") {
      if (capsPendingMove && m.capsWindowToggle?.checked) {
        resolvePendingCapsOnTermination(currentFen);
      }
      currentFen = "";
      setSourceStatus("noBoard");
    } else if (msg.type === "AUTOPLAY_RESULT") {
      setAutoPlayStatus("external", msg.ok ? "ready" : "error", { text: msg.message });
    } else if (msg.type === "PANEL_POSITION") {
      const p = sanitizePos(msg.position);
      if (p) {
        savedPanelPosition = p;
        saveSettings();
      }
    } else if (msg.type === "PANEL_LAYOUT") {
      if (![msg.width, msg.height, msg.originX, msg.originY].every(Number.isFinite)) return;
      document.body.style.setProperty("--panel-origin", msg.originX + "px " + msg.originY + "px");
      document.body.style.setProperty("--fold-x", String(Math.min(1, BUBBLE_SIZE.width / Math.max(1, msg.width))));
      document.body.style.setProperty("--fold-y", String(Math.min(1, BUBBLE_SIZE.height / Math.max(1, msg.height))));
      document.body.style.setProperty("--fold-dx", (BUBBLE_SIZE.width / Math.max(1, msg.width)) * msg.originX - BUBBLE_SIZE.width / 2 + "px");
      document.body.style.setProperty("--fold-dy", (BUBBLE_SIZE.height / Math.max(1, msg.height)) * msg.originY - BUBBLE_SIZE.height / 2 + "px");
      if (animPhase === "preparing" && !msg.collapsed) runExpandAnimation();
      if (animPhase === "shrinking" && msg.collapsed) runBubbleAnimation();
    }
  });

  chrome.runtime.onMessage.addListener((msg) => {
    if (!msg || msg.target !== PANEL_TARGET || msg.session !== sessionId) return;
    handleEnginePayload(msg.payload);
  });

  // UI listeners
  m.side.addEventListener("change", refreshAnalysisSettings);
  m.enginesTab.addEventListener("click", () => switchTab("engines"));
  m.featuresTab.addEventListener("click", () => switchTab("features"));
  m.settingsTab.addEventListener("click", () => switchTab("settings"));

  const tabBtns = [m.enginesTab, m.featuresTab, m.settingsTab];
  const tabIds = ["engines", "features", "settings"];
  for (const btn of tabBtns) {
    btn.addEventListener("keydown", (ev) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(ev.key)) return;
      ev.preventDefault();
      const idx = ev.key === "Home"
        ? 0
        : ev.key === "End"
          ? tabBtns.length - 1
          : (tabBtns.indexOf(btn) + (ev.key === "ArrowRight" ? 1 : -1) + tabBtns.length) % tabBtns.length;
      switchTab(tabIds[idx]);
      tabBtns[idx].focus();
    });
  }

  function toggleLanguage() {
    manualLang = true;
    activeLang = activeLang === "es" ? "en" : "es";
    if (activeTrapFen) {
      const hit = globalThis.__angchessGambitBook?.lookupTrap?.(Chess, activeTrapFen, activeLang);
      if (hit?.trapAlert) {
        if (sourceViewState.key === "trapAlertBanner") sourceViewState.params = { trap: hit.trapAlert };
        if (statusViewState.key === "trapRadarStatus") statusViewState.params = { trap: hit.trapAlert };
      }
    } else if (statusViewState.key === "gambitMove" && activeAnalyzeFen) {
      const cands = globalThis.__angchessGambitBook?.lookupCandidates?.(Chess, activeAnalyzeFen, activeLang) ?? [];
      if (cands[0]?.name) statusViewState.params = { name: cands[0].name };
    }
    refreshAllText();
    saveSettings();
    emitCaps2State();
  }
  m.languageToggle.addEventListener("click", toggleLanguage);

  m.tacticMode.addEventListener("change", () => {
    syncTacticHint();
    lastTacticReport = null;
    updateTacticStatus();
    refreshAnalysisSettings();
  });

  m.depth.addEventListener("input", syncRangeLabels);
  m.depth.addEventListener("change", refreshAnalysisSettings);
  m.elo.addEventListener("input", syncRangeLabels);
  m.elo.addEventListener("change", refreshAnalysisSettings);
  m.limitStrength.addEventListener("change", () => {
    syncStrengthState();
    refreshAnalysisSettings();
  });

  m.autoPlay.addEventListener("change", () => {
    saveSettings();
    lastAnalysisKey = "";
    setAutoPlayStatus(m.autoPlay.checked ? "waitingPlay" : "stopped", m.autoPlay.checked ? "ready" : "");
    if (!m.autoPlay.checked) sendToHost("CANCEL_AUTOPLAY");
    scheduleEvaluation();
  });

  m.autoPlaySettingsToggle.addEventListener("click", () => {
    const open = m.autoPlaySettingsToggle.getAttribute("aria-expanded") !== "true";
    m.autoPlaySettingsToggle.setAttribute("aria-expanded", String(open));
    m.autoPlaySettings.hidden = !open;
  });

  for (const inp of speedInputs) inp.addEventListener("change", onSpeedChange);
  m.customSpeed.addEventListener("input", syncCustomSpeedUi);
  m.customSpeed.addEventListener("change", onSpeedChange);
  m.arrowCount.addEventListener("input", syncArrowCountUi);
  m.arrowCount.addEventListener("change", () => {
    syncArrowCountUi();
    saveSettings();
    lastAnalysisKey = "";
    sendToHost("CLEAR_HIGHLIGHTS");
    scheduleEvaluation();
  });

  m.adaptiveClock?.addEventListener("change", saveSettings);
  m.openingBook?.addEventListener("change", () => {
    saveSettings();
    lastAnalysisKey = "";
    scheduleEvaluation();
  });
  m.gambitMode?.addEventListener("change", () => {
    persistRepertoireToStorage();
    lastAnalysisKey = "";
    if (!m.gambitMode.checked) wasInGambitBook = false;
    sendToHost("CLEAR_HIGHLIGHTS");
    scheduleEvaluation();
  });
  m.gambitStyle?.addEventListener("change", () => {
    persistRepertoireToStorage();
    lastAnalysisKey = "";
    scheduleEvaluation();
  });
  m.mateHunterToggle?.addEventListener("change", () => {
    persistRepertoireToStorage();
    lastAnalysisKey = "";
    scheduleEvaluation();
  });
  m.repTabWhite?.addEventListener("click", () => {
    activeRepSide = "w";
    renderRepertoireUi();
  });
  m.repTabBlack?.addEventListener("click", () => {
    activeRepSide = "b";
    renderRepertoireUi();
  });
  m.repSelectAll?.addEventListener("click", () => {
    const target = activeRepSide === "b" ? favBlack : favWhite;
    const fams = globalThis.__angchessGambitBook?.getFamilies?.(activeRepSide, activeLang) ?? [];
    for (const f of fams) target.add(f.id);
    repFeedbackMessage = null;
    persistRepertoireToStorage();
    renderRepertoireUi();
    lastAnalysisKey = "";
    scheduleEvaluation();
  });
  m.repClearAll?.addEventListener("click", () => {
    const target = activeRepSide === "b" ? favBlack : favWhite;
    target.clear();
    repFeedbackMessage = null;
    persistRepertoireToStorage();
    renderRepertoireUi();
    lastAnalysisKey = "";
    scheduleEvaluation();
  });
  m.repExportBtn?.addEventListener("click", exportRepertoire);
  m.repImportBtn?.addEventListener("click", () => {
    const typed = m.repCodeInput?.value?.trim() || "";
    if (typed) {
      importRepertoireFromText(typed);
    } else {
      m.repFileInput?.click();
    }
  });
  m.repCodeInput?.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter") {
      ev.preventDefault();
      importRepertoireFromText(m.repCodeInput.value);
    }
  });
  m.repFileInput?.addEventListener("change", () => {
    const file = m.repFileInput.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result ?? "");
      if (m.repCodeInput) m.repCodeInput.value = "";
      importRepertoireFromText(content);
    };
    reader.readAsText(file);
    m.repFileInput.value = "";
  });
  m.evalBarToggle?.addEventListener("change", () => {
    saveSettings();
    emitEvalBarPayload(lastEvalBarPayload);
  });
  m.hangingPiecesToggle?.addEventListener("change", () => {
    saveSettings();
    syncHangingPieces(currentFen);
  });
  m.threatCheckBtn?.addEventListener("click", triggerThreatScan);
  m.tacticalSoundToggle?.addEventListener("change", saveSettings);

  for (const inp of paceInputs) {
    inp.addEventListener("change", () => {
      const prof = getMaiaProfile();
      syncProfileUi();
      saveSettings();
      lastAnalysisKey = "";
      const hashCmd = "setoption name Hash value " + prof.hashMb;
      if (prof.id === "deep" && !isMaiaEngine() && m.depth) {
        m.depth.value = String(clampNumber(18, Number(m.depth.min), Number(m.depth.max)));
        syncRangeLabels();
      }
      if (isMaiaEngine()) {
        mainBridge?.postMessage({ type: "SET_MOBILE_LITE", mobileLite: prof.mobileLite });
        safetyBridge?.postMessage({ engine: "stockfish", type: "SF_CMD", uci: hashCmd });
      } else {
        mainBridge?.postMessage({ engine: "stockfish", type: "SF_CMD", uci: hashCmd });
      }
      if (capsPaceMode === "auto") syncAccuracyWindow();
      scheduleEvaluation();
    });
  }

  m.capsWindowToggle?.addEventListener("change", () => {
    const visible = !!m.capsWindowToggle.checked;
    saveSettings();
    sendToHost("CAPS2_SET_VISIBLE", { visible, position: savedCapsPosition, state: getCapsStateSnapshot() });
  });
  m.capsPaceChip?.addEventListener("click", cycleCapsPace);

  m.visualsToggle?.addEventListener("click", () => sendToHost("TOGGLE_VISUALS"));
  m.visualsHotkey?.addEventListener("change", () => {
    saveSettings();
    sendToHost("SET_HOTKEY", { enabled: !!m.visualsHotkey.checked });
  });
  window.addEventListener("keydown", (ev) => {
    if (!m.visualsHotkey?.checked || !ev.altKey || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
    if (ev.code === "KeyA" || ev.code === "KeyX") {
      ev.preventDefault();
      handleHotkeyAction("toggleVisuals");
    } else if (ev.code === "KeyG") {
      ev.preventDefault();
      handleHotkeyAction("toggleGambit");
    } else if (ev.code === "KeyT") {
      ev.preventDefault();
      handleHotkeyAction("threatScan");
    } else if (/^Digit[1-4]$/.test(ev.code)) {
      ev.preventDefault();
      handleHotkeyAction("setArrows", Number(ev.code.slice(-1)));
    }
  });

  m.collapse.addEventListener("click", (ev) => {
    ev.stopPropagation();
    toggleCollapse();
  });
  const dragCtrl = createDragController({
    handle: m.appHeader,
    canDrag: () => document.body.classList.contains("collapsed") && !collapseAnimating,
    send: sendToHost,
    onDragging: (active) => document.body.classList.toggle("panel-dragging", active),
    onTap: () => {
      if (document.body.classList.contains("collapsed")) toggleCollapse(false);
    },
  });
  m.appHeader.addEventListener("click", (ev) => {
    if (!dragCtrl.consumeClick(ev) && document.body.classList.contains("collapsed")) toggleCollapse(false);
  });
  m.appHeader.addEventListener("keydown", (ev) => {
    if (document.body.classList.contains("collapsed") && !collapseAnimating && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(ev.key)) {
      ev.preventDefault();
      const step = ev.shiftKey ? 40 : 12;
      sendToHost("DRAG_PANEL", {
        phase: "nudge",
        dx: ev.key === "ArrowLeft" ? -step : ev.key === "ArrowRight" ? step : 0,
        dy: ev.key === "ArrowUp" ? -step : ev.key === "ArrowDown" ? step : 0,
      });
      return;
    }
    if (document.body.classList.contains("collapsed") && (ev.key === "Enter" || ev.key === " ")) {
      ev.preventDefault();
      toggleCollapse(false);
    }
  });
  m.panel.addEventListener("animationend", (ev) => {
    if (ev.target !== m.panel) return;
    if (ev.animationName === "panel-close" && animPhase === "closing") startShrinkTransition();
    if ((ev.animationName === "panel-open" && animPhase === "opening") || (ev.animationName === "square-in" && animPhase === "square")) {
      finishCollapseAnimation();
    }
  });
  document.addEventListener("visibilitychange", () => {
    document.body.classList.toggle("motion-paused", document.hidden);
  });

  function createEngineBridge(id) {
    let active = true;
    const postMessage = (cmd) => {
      if (!active || !cmd || typeof cmd !== "object") return;
      chrome.runtime.sendMessage({ target: BRIDGE_TARGET, session: id, command: cmd }).catch((err) => {
        handleEnginePayload({ type: "ERROR", message: err instanceof Error ? err.message : String(err) });
      });
    };
    return {
      postMessage,
      terminate() {
        postMessage(isMaiaEngine() ? { type: "STOP" } : { engine: "stockfish", type: "SF_STOP" });
        active = false;
      },
    };
  }

  function initEngines() {
    try {
      const cfg = getEngineConfig(selectedEngineId);
      const prof = getMaiaProfile();
      setStatus("loading", "");
      sessionId = hostToken + ":" + crypto.randomUUID();
      if (isMaiaEngine(cfg)) {
        maiaReady = false;
        sfShieldReady = false;
        window.__angchessMaiaModelReady = false;
        window.__angchessMaiaFailed = false;
        window.__angchessMaiaOpeningFallback = false;
        shieldPhase = "idle";
        mainBridge = createEngineBridge(sessionId);
        safetyBridge = createEngineBridge(sessionId);
        safetyBridge.postMessage({ engine: "stockfish", type: "SF_INIT", hashMb: prof.hashMb, threads: prof.threads });
        mainBridge.postMessage({ type: "INIT", elo: getAnalysisEloSettings().elo, mobileLite: false });
        return;
      }
      maiaReady = false;
      window.__angchessMaiaModelReady = false;
      window.__angchessMaiaFailed = false;
      window.__angchessMaiaOpeningFallback = false;
      mainBridge = createEngineBridge(sessionId);
      mainBridge.postMessage({ engine: "stockfish", type: "SF_INIT", hashMb: prof.hashMb, threads: prof.threads });
    } catch (err) {
      searchState = "error";
      setStatus("bootError", "error");
      setSourceStatus("external", { text: err.message });
    }
  }

  function markEngineReady() {
    if (!isMaiaEngine()) {
      const was = engineReady;
      engineReady = true;
      if (searchState !== "analyzing" && searchState !== "canceling") {
        searchState = "idle";
        setStatus("ready", "ready");
      }
      if (!was) scheduleEvaluation();
      return;
    }
    if (!sfShieldReady) return;
    const was = engineReady;
    engineReady = true;
    if (searchState !== "analyzing" && searchState !== "canceling") searchState = "idle";
    const readyKey = maiaReady && window.__angchessMaiaModelReady
      ? "maiaReady"
      : window.__angchessMaiaFailed
        ? "maiaWarmingFallback"
        : "maiaWarming";
    if (searchState !== "analyzing") setStatus(readyKey, "ready");
    if (!was) scheduleEvaluation();
  }

  function handleEnginePayload(payload) {
    if (!payload || typeof payload !== "object") return;

    if (payload.type === "SF_THREAT_RESULT") {
      if (payload.requestId === threatSeq && isValidUci(payload.move)) {
        sendToHost("THREAT_ARROW", { move: payload.move });
      }
      return;
    }

    if (payload.type === "SF_MATE_RESULT") {
      if (
        payload.requestId === mateCheckSeq &&
        m.mateHunterToggle?.checked !== false &&
        Number.isFinite(payload.mateIn) &&
        payload.mateIn >= 1 &&
        payload.mateIn <= 6 &&
        isValidUci(payload.move) &&
        currentFen &&
        applySideOverride(currentFen) === payload.fen
      ) {
        const fen = payload.fen;
        const mateMove = payload.move;
        const mateIn = Math.round(payload.mateIn);
        const san = uciToSan(fen, mateMove);
        const mergedMoves = [mateMove, ...maiaCandidates.filter((u) => u !== mateMove)].slice(0, requestedArrowCount);
        const entries = buildArrowEntries(fen, mateMove, mergedMoves, null, requestedArrowCount);
        sendToHost("HIGHLIGHT_MOVES", {
          moves: entries.length ? entries.map((e) => e.uci) : [mateMove],
          entries,
          gambitMeta: null,
        });
        setStatus("mateFoundBadge", "ready", { n: mateIn });
        setSourceStatus("mateFoundSource", { n: mateIn, san });
        if (lastMatePingFen !== fen) {
          lastMatePingFen = fen;
          playTacticalPing("mate");
        }
      }
      return;
    }

    if (payload.type === "SF_PREMOVE_RESULT") {
      if (
        payload.requestId === window.__angchessPremoveSeq &&
        engineReady &&
        searchState !== "analyzing" &&
        currentFen &&
        applySideOverride(currentFen) === window.__angchessPremoveFen &&
        isValidUci(payload.move)
      ) {
        sendToHost("HIGHLIGHT_MOVES", { moves: [payload.move], premove: true });
      }
      return;
    }

    if (payload.type === "SF_LINE") {
      const line = String(payload.line ?? "");
      if (isMaiaEngine() && (!sfShieldReady || shieldPhase !== "idle")) {
        onSafetyStockfishLine(line);
      } else {
        onDirectStockfishLine(line);
      }
      return;
    }

    if (payload.type === "SF_ERROR") {
      clearTimeout(window.__angchessWatchdog);
      engineReady = false;
      maiaReady = false;
      sfShieldReady = false;
      shieldPhase = "idle";
      mainBridge?.terminate();
      safetyBridge = null;
      searchState = "error";
      queuedSearch = null;
      lastAnalysisKey = "";
      setStatus("safetyError", "error");
      setSourceStatus("external", { text: payload.message });
      clearTimeout(window.__angchessSfRetry);
      window.__angchessSfRetry = setTimeout(() => initEngines(), 500);
      return;
    }

    if (payload.type === "READY") {
      maiaReady = true;
      window.__angchessMaiaFailed = false;
      markEngineReady();
      return;
    }

    if (payload.type === "LINE") {
      onDirectStockfishLine(String(payload.line ?? ""));
      return;
    }

    if (payload.type === "STATUS" && payload.status === "MODEL_READY") {
      window.__angchessMaiaModelReady = true;
      window.__angchessMaiaFailed = false;
      markEngineReady();
      if (searchState === "idle") {
        lastAnalysisKey = "";
        scheduleEvaluation();
      }
      return;
    }

    if (payload.type === "STATUS" && payload.status === "LOADING_MODEL") {
      window.__angchessMaiaModelReady = false;
      if (sfShieldReady) markEngineReady();
      else setStatus("maiaLoading", "busy", { elo: payload.elo });
      return;
    }

    if (payload.type === "ERROR") {
      maiaReady = false;
      window.__angchessMaiaModelReady = false;
      window.__angchessMaiaFailed = true;
      if (sfShieldReady && isMaiaEngine()) {
        if (searchState !== "analyzing") markEngineReady();
        clearTimeout(window.__angchessMaiaRetry);
        window.__angchessMaiaRetry = setTimeout(() => {
          if (isMaiaEngine() && !maiaReady) {
            mainBridge?.postMessage({ type: "INIT", elo: getAnalysisEloSettings().elo, mobileLite: getMaiaProfile().mobileLite });
          }
        }, 3000);
      } else {
        clearTimeout(window.__angchessWatchdog);
        engineReady = false;
        sfShieldReady = false;
        shieldPhase = "idle";
        safetyBridge?.terminate();
        safetyBridge = null;
        searchState = "error";
        queuedSearch = null;
        lastAnalysisKey = "";
        setStatus("safetyError", "error");
        setSourceStatus(payload.message ? "external" : "maiaBootError", { text: payload.message });
        clearTimeout(window.__angchessSfRetry);
        window.__angchessSfRetry = setTimeout(() => initEngines(), 500);
      }
    }
  }

  function onDirectStockfishLine(line) {
    if (line === "uciok") {
      mainBridge?.postMessage("setoption name MultiPV value " + clampArrowCount(m.arrowCount.value));
      applyUciEloOptions(getAnalysisEloSettings());
      mainBridge?.postMessage("isready");
      return;
    }
    if (line === "readyok") {
      engineReady = true;
      searchState = "idle";
      setStatus("ready", "ready");
      scheduleEvaluation();
      return;
    }
    if (line.startsWith("info ") && searchState === "analyzing") {
      if (!isMaiaEngine()) {
        const evalEntry = parseEvalInfo(line);
        if (evalEntry) {
          directSfCollector?.add(evalEntry);
          if (evalEntry.rank === 1) {
            emitEvalBarFromScore(evalEntry, activeAnalyzeFen);
            const pvM = /\bpv\s+([a-h][1-8][a-h][1-8][qrbn]?(?:\s+[a-h][1-8][a-h][1-8][qrbn]?)*)/.exec(line);
            if (pvM) updatePvPreview(activeAnalyzeFen, pvM[1].trim().split(/\s+/));
          }
          const nowMs = performance.now();
          if (
            evalEntry.depth >= 6 &&
            activeAnalyzeFen === applySideOverride(currentFen) &&
            nowMs - (window.__angchessLastProgArrowMs || 0) >= 180
          ) {
            const snap = directSfCollector?.snapshot?.();
            if (snap && snap.size > 0) {
              const progMoves = [...snap.values()].sort((a, b) => a.rank - b.rank).map((e) => e.move).filter(isValidUci);
              if (progMoves.length) {
                window.__angchessLastProgArrowMs = nowMs;
                const gambitForPos = activeGambitHit && activeAnalyzeFen === applySideOverride(currentFen) ? activeGambitHit : null;
                const progEntries = buildArrowEntries(activeAnalyzeFen, progMoves[0], progMoves, gambitForPos, requestedArrowCount);
                if (progEntries.length) {
                  const gEntry = progEntries.find((e) => e.isGambit);
                  sendToHost("HIGHLIGHT_MOVES", {
                    moves: progEntries.map((e) => e.uci),
                    entries: progEntries,
                    gambitMeta: gEntry ? { isGambit: true, isTrap: !!gEntry.isTrap, label: gEntry.gambitName } : null,
                  });
                }
              }
            }
          }
        }
      }
      const parsed = parseMaiaInfoLine(line, maiaCandidateTarget);
      if (parsed) {
        if (parsed.rank === 1) {
          const wdlM = /\bwdl (\d+) (\d+) (\d+)/.exec(line);
          if (wdlM) {
            const w = Number(wdlM[1]);
            const d = Number(wdlM[2]);
            const l = Number(wdlM[3]);
            const turn = activeAnalyzeFen.split(/\s+/)[1];
            const wdlWhitePov = turn === "b" ? { white: l, draw: d, black: w } : { white: w, draw: d, black: l };
            updateWdlBar(wdlWhitePov);
            emitEvalBarFromWdl(wdlWhitePov);
            maiaTurnWdlWin = capsWdlToWinPct(wdlWhitePov, turn);
            capsStoreBaseline(activeAnalyzeFen, maiaTurnWdlWin, parsed.move, null);
          }
        }
        const existing = maiaPvMap.get(parsed.rank);
        if (!existing || parsed.depth >= existing.depth) maiaPvMap.set(parsed.rank, parsed);
      }
      return;
    }
    if (line.startsWith("bestmove ")) {
      if (searchState !== "analyzing") return;
      const best = line.match(/^bestmove\s+(\S+)/)?.[1] ?? "";
      if (window.__angchessAnalyzeStartMs > 0) {
        window.__angchessLastLatencyMs = Math.max(1, Math.round(performance.now() - window.__angchessAnalyzeStartMs));
      }
      if (!isMaiaEngine() && directSfCollector) {
        capsRecordCollectorEval(activeAnalyzeFen, directSfCollector);
        if (m.mateHunterToggle?.checked !== false) {
          const cleanMate = findCleanMateInEvals(directSfCollector.snapshot());
          if (cleanMate) {
            const san = uciToSan(activeAnalyzeFen, cleanMate.move);
            const fallbackMoves = extractUniqueMoves(best, maiaPvMap, requestedArrowCount).filter((u) => u !== cleanMate.move);
            const ordered = [cleanMate.move, ...fallbackMoves].slice(0, requestedArrowCount);
            setSourceStatus("mateFoundSource", { n: cleanMate.mateIn, san });
            if (lastMatePingFen !== activeAnalyzeFen) {
              lastMatePingFen = activeAnalyzeFen;
              playTacticalPing("mate");
            }
            completeAnalysis(cleanMate.move, ordered, "mateFoundBadge", { n: cleanMate.mateIn }, null, true);
            return;
          }
        }
      }
      if (isMaiaEngine() && !window.__angchessMaiaOpeningFallback) {
        runSinglePassSafety(best);
        return;
      }
      if (isMaiaEngine() && window.__angchessMaiaOpeningFallback && Number.isFinite(maiaTurnWdlWin)) {
        capsOnTurnEvaluated(activeAnalyzeFen, maiaTurnWdlWin, best, null);
      }
      const directSfMoves = !isMaiaEngine() && directSfCollector
        ? [...directSfCollector.snapshot().values()].sort((a, b) => a.rank - b.rank).map((e) => e.move)
        : [];
      const pvMoves = extractUniqueMoves(best, maiaPvMap, requestedArrowCount);
      const mergedMoves = [];
      for (const mv of [best, ...directSfMoves, ...pvMoves]) {
        if (isValidUci(mv) && !mergedMoves.includes(mv)) mergedMoves.push(mv);
        if (mergedMoves.length >= requestedArrowCount) break;
      }
      completeAnalysis(best, mergedMoves, isMaiaEngine() ? (window.__angchessMaiaFailed ? "maiaWarmingFallback" : "maiaWarming") : "ready");
    }
  }

  function onSafetyStockfishLine(line) {
    if (line === "uciok") {
      safetyBridge?.postMessage("isready");
      return;
    }
    if (line === "readyok") {
      sfShieldReady = true;
      markEngineReady();
      return;
    }
    if (line.startsWith("info ") && searchState === "analyzing" && shieldPhase === "singlepass") {
      const parsed = parseEvalInfo(line);
      if (parsed) sfCollector?.add(parsed);
      return;
    }
    if (!line.startsWith("bestmove ") || shieldPhase === "idle") return;
    const sfBest = line.match(/^bestmove\s+(\S+)/)?.[1] ?? "";
    if (searchState !== "analyzing") {
      shieldPhase = "idle";
      completeAnalysis("", [], "ready");
      return;
    }

    const prof = getMaiaProfile();
    if (sfCollector) capsRecordCollectorEval(activeAnalyzeFen, sfCollector);
    const sfEvals = sfCollector ? sfCollector.snapshot() : new Map();
    const rank1 = [...sfEvals.values()].find((e) => e.rank === 1) ?? sfEvals.get(sfBest) ?? null;
    if (rank1) emitEvalBarFromScore(rank1, activeAnalyzeFen);

    // Mate Hunter (M1-M6): Stockfish radar overrides Maia with absolute priority on clean forced mates
    const cleanMate = m.mateHunterToggle?.checked !== false ? findCleanMateInEvals(sfEvals) : null;
    if (cleanMate) {
      const san = uciToSan(activeAnalyzeFen, cleanMate.move);
      const secondary = [
        ...[...sfEvals.values()].sort((a, b) => a.rank - b.rank).map((e) => e.move),
        ...maiaCandidates,
      ].filter((u) => isValidUci(u) && u !== cleanMate.move);
      const mateArrows = [cleanMate.move, ...secondary].slice(0, requestedArrowCount);
      shieldPhase = "idle";
      if (window.__angchessAnalyzeStartMs > 0) {
        window.__angchessLastLatencyMs = Math.max(1, Math.round(performance.now() - window.__angchessAnalyzeStartMs));
      }
      if (searchState === "analyzing" && lastAnalysisKey === buildAnalysisKey(applySideOverride(currentFen))) {
        setSourceStatus("mateFoundSource", { n: cleanMate.mateIn, san });
        if (lastMatePingFen !== activeAnalyzeFen) {
          lastMatePingFen = activeAnalyzeFen;
          playTacticalPing("mate");
        }
      }
      completeAnalysis(cleanMate.move, mateArrows, "mateFoundBadge", { n: cleanMate.mateIn }, null, true);
      return;
    }

    let safeMoves = [];
    if (rank1 && Number.isFinite(rank1.scoreCp)) {
      safeMoves = maiaCandidates.filter((mv) => {
        const ev = sfEvals.get(mv);
        return ev && Number.isFinite(ev.scoreCp) && rank1.scoreCp - ev.scoreCp <= prof.maxLossCp;
      });
    }

    const sfOrderedMoves = [...sfEvals.values()]
      .sort((a, b) => a.rank - b.rank)
      .map((e) => e.move)
      .filter(isValidUci);

    let chosen = "";
    let statusKey = "fallback";
    const arrowPool = [];
    if (safeMoves.length > 0) {
      const tac = rankTactics({ fen: activeAnalyzeFen, moves: safeMoves, evaluations: sfEvals, mode: activeTacticMode });
      if (activeTacticMode !== "automatic" && tac?.priorities instanceof Map && safeMoves.length > 1) {
        safeMoves = [...safeMoves].sort((a, b) => (tac.priorities.get(b) ?? -Infinity) - (tac.priorities.get(a) ?? -Infinity));
      }
      chosen = safeMoves[0];
      statusKey = chosen === maiaCandidates[0] ? "safeMove" : "blockedMove";
      arrowPool.push(...safeMoves, ...sfOrderedMoves, ...maiaCandidates);
      if (searchState === "analyzing" && lastAnalysisKey === buildAnalysisKey(applySideOverride(currentFen))) {
        lastTacticReport = { source: "maia", mode: tac.effectiveMode, reason: tac.features.get(chosen)?.reason ?? "solid" };
        updateTacticStatus();
      }
    } else {
      chosen = isValidUci(rank1?.move) ? rank1.move : (isValidUci(sfBest) ? sfBest : (maiaCandidates[0] || ""));
      statusKey = "fallback";
      arrowPool.push(chosen, ...sfOrderedMoves, ...maiaCandidates);
      if (searchState === "analyzing" && lastAnalysisKey === buildAnalysisKey(applySideOverride(currentFen))) {
        lastTacticReport = { source: "stockfish", mode: normalizeTacticMode(activeTacticMode), reason: "fallback" };
        updateTacticStatus();
      }
    }

    const arrows = [];
    for (const mv of arrowPool) {
      if (isValidUci(mv) && !arrows.includes(mv)) arrows.push(mv);
      if (arrows.length >= requestedArrowCount) break;
    }

    shieldPhase = "idle";
    if (!isValidUci(chosen)) {
      searchState = "error";
      queuedSearch = null;
      setStatus("checkFailed", "error");
      return;
    }
    if (window.__angchessAnalyzeStartMs > 0) {
      window.__angchessLastLatencyMs = Math.max(1, Math.round(performance.now() - window.__angchessAnalyzeStartMs));
    }
    completeAnalysis(chosen, arrows, statusKey);
  }

  function runSinglePassSafety(bestMaiaUci) {
    if (searchState !== "analyzing") {
      completeAnalysis("", [], "ready");
      return;
    }
    maiaCandidates = extractUniqueMoves(bestMaiaUci, maiaPvMap, maiaCandidateTarget);
    if (!maiaCandidates.length || !sfShieldReady || !safetyBridge) {
      searchState = "error";
      queuedSearch = null;
      setStatus("safetyError", "error");
      return;
    }

    const prof = getMaiaProfile();
    const lowClock = prof.lowClockSec > 0 && Number.isFinite(window.__angchessClockSeconds) && window.__angchessClockSeconds < prof.lowClockSec;
    if (lowClock) {
      shieldPhase = "idle";
      if (Number.isFinite(maiaTurnWdlWin)) {
        capsOnTurnEvaluated(activeAnalyzeFen, maiaTurnWdlWin, maiaCandidates[0] || bestMaiaUci, null);
      }
      if (window.__angchessAnalyzeStartMs > 0) {
        window.__angchessLastLatencyMs = Math.max(1, Math.round(performance.now() - window.__angchessAnalyzeStartMs));
      }
      const fenForMate = activeAnalyzeFen;
      completeAnalysis(maiaCandidates[0] || bestMaiaUci, maiaCandidates.slice(0, requestedArrowCount), "maiaInstant");
      if (m.mateHunterToggle?.checked !== false && sfShieldReady && safetyBridge && fenForMate) {
        const reqId = ++mateCheckSeq;
        safetyBridge.postMessage({
          engine: "stockfish",
          type: "SF_MATE_CHECK",
          fen: fenForMate,
          depth: 12,
          movetime: 55,
          requestId: reqId,
        });
      }
      return;
    }

    shieldPhase = "singlepass";
    let legalCount = 4;
    try { legalCount = new Chess(activeAnalyzeFen).moves().length; } catch {}
    const multipv = Math.max(1, Math.min(Math.max(prof.multipv, requestedArrowCount), legalCount));
    sfCollector = createPvCollector(multipv);
    setStatus("checking", "busy");
    safetyBridge.postMessage({
      engine: "stockfish",
      type: "SF_ANALYZE",
      fen: activeAnalyzeFen,
      depth: prof.depth,
      movetime: prof.movetime,
      multipv,
    });
  }

  function detectPanelCastle(uci, fen) {
    if (typeof uci !== "string" || uci.length < 4) return { isCastle: false, castleLabel: "" };
    const from = uci.slice(0, 2);
    const to = uci.slice(2, 4);
    const isWhiteCastle = from === "e1" && (to === "g1" || to === "h1" || to === "c1" || to === "a1");
    const isBlackCastle = from === "e8" && (to === "g8" || to === "h8" || to === "c8" || to === "a8");
    if (!isWhiteCastle && !isBlackCastle) return { isCastle: false, castleLabel: "" };
    try {
      if (fen) {
        const piece = new Chess(fen).get(from);
        if (!piece || piece.type !== "k") return { isCastle: false, castleLabel: "" };
      }
    } catch {}
    const isShort = to === "g1" || to === "h1" || to === "g8" || to === "h8";
    return { isCastle: true, castleLabel: isShort ? "O-O" : "O-O-O" };
  }

  function formatMoveMetrics(uci) {
    try {
      const snap = (sfCollector || directSfCollector)?.snapshot?.();
      if (snap && snap.has(uci)) {
        const entry = snap.get(uci);
        const score = entry.scoreType === "mate"
          ? (entry.rawScore >= 0 ? "+M" + entry.rawScore : "-M" + Math.abs(entry.rawScore))
          : Number(entry.scoreCp) || 0;
        return { score, winRate: Number(capsScoreToWinPct(entry).toFixed(1)) };
      }
      for (const pv of maiaPvMap.values()) {
        if (pv?.move === uci) {
          const score = pv.scoreType === "mate" ? (pv.rawScore >= 0 ? "+M" + pv.rawScore : "-M" + Math.abs(pv.rawScore)) : (Number.isFinite(pv.scoreCp) ? pv.scoreCp : null);
          const winRate = Number.isFinite(maiaTurnWdlWin) ? Number(maiaTurnWdlWin.toFixed(1)) : null;
          return { score, winRate };
        }
      }
    } catch {}
    return { score: null, winRate: null };
  }

  function buildArrowEntries(fen, bestUci, movesList, gambitHit, maxCount) {
    const count = Math.max(1, Math.min(4, Number(maxCount) || 1));
    const entries = [];
    const seen = new Set();

    const pushEntry = (uci, overrides = {}) => {
      if (!isValidUci(uci) || seen.has(uci) || entries.length >= count) return;
      seen.add(uci);
      const metrics = formatMoveMetrics(uci);
      const castle = detectPanelCastle(uci, fen);
      entries.push({
        uci,
        score: metrics.score,
        winRate: metrics.winRate,
        isGambit: false,
        gambitName: "",
        isTrap: false,
        isCastle: castle.isCastle,
        castleLabel: castle.castleLabel,
        ...overrides,
      });
    };

    if (gambitHit && isValidUci(gambitHit.bestMove)) {
      const baseLabel = String(gambitHit.trapAlert || gambitHit.name || "").replace(/\s*\([^)]*\)\s*$/, "").trim();
      const labelText = (gambitHit.isFavorite && !gambitHit.trapAlert ? "★ " : "") + (baseLabel || String(gambitHit.name || ""));
      pushEntry(gambitHit.bestMove, {
        isGambit: true,
        isTrap: !!gambitHit.trapAlert,
        isFavorite: !!gambitHit.isFavorite,
        gambitName: labelText,
      });
    }

    if (isValidUci(bestUci)) pushEntry(bestUci);
    if (Array.isArray(movesList)) {
      for (const u of movesList) pushEntry(u);
    }
    return entries;
  }

  function startPositionAnalysis(req) {
    const cfg = getEngineConfig(req.engineId);
    const prof = getMaiaProfile();
    const warmMaia = isMaiaEngine(cfg) && maiaReady && window.__angchessMaiaModelReady;
    const openingSfFallback = isMaiaEngine(cfg) && !warmMaia;
    window.__angchessMaiaOpeningFallback = openingSfFallback;

    activeAnalyzeFen = req.fen;
    requestedArrowCount = clampArrowCount(req.arrowCount);
    maiaCandidateTarget = isMaiaEngine(cfg) ? cfg.safety.candidateCount : requestedArrowCount;
    maiaPvMap = new Map();
    maiaCandidates = [];
    maiaTurnWdlWin = null;
    activeGambitHit = null;
    shieldPhase = "idle";
    sfCollector = null;
    let directLegalCount = 4;
    if (!isMaiaEngine(cfg)) {
      try { directLegalCount = Math.max(1, new Chess(req.fen).moves().length); } catch {}
    }
    const directMultiPv = Math.max(1, Math.min(Math.max(requestedArrowCount, 3), directLegalCount));
    directSfCollector = !isMaiaEngine(cfg) ? createPvCollector(directMultiPv) : null;
    window.__angchessLastProgArrowMs = 0;
    activeTacticMode = normalizeTacticMode(req.tacticMode);
    searchState = "analyzing";
    lastAnalysisKey = buildAnalysisKey(req.fen, req);
    window.__angchessAnalyzeStartMs = performance.now();
    window.__angchessLastLatencyMs = null;

    let specialHit = null;
    try {
      const style = m.gambitStyle?.value || "all";
      const turnSide = req.fen.trim().split(/\s+/)[1] === "b" ? "b" : "w";
      const activeFavs = turnSide === "b" ? favBlack : favWhite;
      const trapHit = globalThis.__angchessGambitBook?.lookupTrap?.(Chess, req.fen, activeLang) ?? null;
      const gambitHit = !trapHit && m.gambitMode?.checked
        ? (globalThis.__angchessGambitBook?.pickMove?.(Chess, req.fen, requestedArrowCount, activeLang, style, activeFavs) ?? null)
        : null;
      specialHit = trapHit || gambitHit;
    } catch (err) {
      console.error("[AngChess] Gambit book lookup failed:", err);
      specialHit = null;
    }

    if (specialHit && isValidUci(specialHit.bestMove)) {
      activeGambitHit = specialHit;
      wasInGambitBook = true;
      if (capsPendingMove && capsPendingMove.fenBefore !== req.fen) {
        capsOnTurnEvaluated(req.fen, capsPendingMove.winBefore, specialHit.bestMove, null);
      } else {
        capsStoreBaseline(req.fen, 55, specialHit.bestMove, null);
      }
      window.__angchessLastLatencyMs = Math.max(1, Math.round(performance.now() - window.__angchessAnalyzeStartMs));
      const baseShortLabel = String(specialHit.trapAlert || specialHit.name || "").replace(/\s*\([^)]*\)\s*$/, "").trim();
      const favLabel = (specialHit.isFavorite && !specialHit.trapAlert ? "★ " : "") + (baseShortLabel || String(specialHit.name || ""));
      const gambitMeta = {
        isGambit: !!specialHit.isGambit || !!specialHit.trapAlert,
        isTrap: !!specialHit.trapAlert,
        isFavorite: !!specialHit.isFavorite,
        label: favLabel,
      };
      if (specialHit.trapAlert) {
        activeTrapFen = req.fen;
        const punishSan = uciToSan(req.fen, specialHit.bestMove);
        setSourceStatus("trapPunishBanner", { trap: specialHit.trapAlert, san: punishSan });
        syncAccuracyWindow();
        if (lastTrapPingFen !== req.fen) {
          lastTrapPingFen = req.fen;
          playTacticalPing("trap");
        }
      } else if (activeTrapFen) {
        activeTrapFen = "";
        syncAccuracyWindow();
      }

      const instantEntries = buildArrowEntries(req.fen, specialHit.bestMove, specialHit.moves, specialHit, requestedArrowCount);
      if (instantEntries.length) {
        sendToHost("HIGHLIGHT_MOVES", {
          moves: instantEntries.map((e) => e.uci),
          entries: instantEntries,
          gambitMeta,
        });
      }

      // If Autoplay is ON, execute the gambit move immediately without Stockfish veto
      if (m.autoPlay.checked) {
        updateWdlBar(null);
        completeAnalysis(
          specialHit.bestMove,
          specialHit.moves,
          specialHit.trapAlert ? "trapRadarStatus" : "gambitMove",
          specialHit.trapAlert ? { trap: specialHit.trapAlert } : { name: (specialHit.isFavorite ? "★ " : "") + specialHit.name },
          gambitMeta
        );
        return;
      }

      // Autoplay is OFF: if engine is not yet ready, show gambit now and allow engine to run once ready
      if (!engineReady) {
        setStatus(
          specialHit.trapAlert ? "trapRadarStatus" : "gambitMove",
          "ready",
          specialHit.trapAlert ? { trap: specialHit.trapAlert } : { name: (specialHit.isFavorite ? "★ " : "") + specialHit.name }
        );
        searchState = "loading";
        lastAnalysisKey = "";
        return;
      }
      // Engine IS ready and Autoplay is OFF: continue running engine so #2, #3, #4 engine moves merge seamlessly!
    } else {
      if (activeTrapFen) {
        activeTrapFen = "";
        syncAccuracyWindow();
      }
      if (wasInGambitBook && m.gambitMode?.checked) {
        wasInGambitBook = false;
        const moveNum = Number(req.fen.trim().split(/\s+/)[5]) || 1;
        setSourceStatus("outOfBook", { move: moveNum });
      }
    }

    if (!engineReady) {
      searchState = "loading";
      lastAnalysisKey = "";
      return;
    }

    if (!activeGambitHit && m.autoPlay?.checked && m.openingBook?.checked) {
      const bookHit = pickOpeningBookMove(req.fen, requestedArrowCount);
      if (bookHit) {
        if (capsPendingMove && capsPendingMove.fenBefore !== req.fen) {
          capsOnTurnEvaluated(req.fen, capsPendingMove.winBefore, bookHit.bestMove, null);
        }
        window.__angchessLastLatencyMs = Math.max(1, Math.round(performance.now() - window.__angchessAnalyzeStartMs));
        updateWdlBar(null);
        completeAnalysis(bookHit.bestMove, bookHit.moves, "openingBookMove");
        return;
      }
    }

    if (!warmMaia) updateWdlBar(null);
    if (!activeGambitHit) {
      setStatus(
        warmMaia ? "analysingMaia" : openingSfFallback ? (window.__angchessMaiaFailed ? "maiaWarmingFallback" : "maiaWarming") : "analysing",
        "busy",
        { elo: req.elo, depth: req.depth }
      );
    } else {
      setStatus(
        activeGambitHit.trapAlert ? "trapRadarStatus" : "gambitMove",
        "ready",
        activeGambitHit.trapAlert ? { trap: activeGambitHit.trapAlert } : { name: (activeGambitHit.isFavorite ? "★ " : "") + activeGambitHit.name }
      );
    }
    applyUciEloOptions(req);

    clearTimeout(window.__angchessWatchdog);
    window.__angchessWatchdog = setTimeout(() => {
      if (searchState === "analyzing") {
        searchState = "idle";
        shieldPhase = "idle";
        lastAnalysisKey = "";
        initEngines();
      }
    }, 8000);

    if (warmMaia) {
      mainBridge.postMessage({
        type: "ANALYZE",
        fen: req.fen,
        elo: req.elo,
        multipv: maiaCandidateTarget,
        mobileLite: prof.mobileLite,
      });
    } else {
      const directMovetime = openingSfFallback
        ? 450
        : (prof.id === "deep" ? 3200 : prof.id === "bullet" ? 900 : prof.id === "mobile" ? 750 : 1800);
      mainBridge.postMessage({
        engine: "stockfish",
        type: "SF_ANALYZE",
        fen: req.fen,
        depth: openingSfFallback ? Math.min(12, Number(req.depth) || 12) : req.depth,
        movetime: directMovetime,
        multipv: openingSfFallback ? Math.max(1, requestedArrowCount) : directMultiPv,
        limitStrength: openingSfFallback ? true : !!(cfg.limitStrength && req.limitStrength),
        elo: req.elo,
      });
    }
  }

  function completeAnalysis(bestUci, movesList, statusKey, statusParams = {}, visualMeta = null, forceAbsoluteBest = false) {
    clearTimeout(window.__angchessWatchdog);
    const matchesBoard = searchState === "analyzing" && lastAnalysisKey === buildAnalysisKey(applySideOverride(currentFen));
    const rawGambitForPos = activeGambitHit && activeAnalyzeFen === applySideOverride(currentFen) ? activeGambitHit : null;
    const gambitForPos = forceAbsoluteBest ? null : rawGambitForPos;
    const effectiveBest = gambitForPos && isValidUci(gambitForPos.bestMove) ? gambitForPos.bestMove : bestUci;

    if (matchesBoard && isValidUci(effectiveBest)) {
      const entries = buildArrowEntries(activeAnalyzeFen, bestUci, movesList, gambitForPos, requestedArrowCount);
      const gambitEntry = entries.find((e) => e.isGambit);
      const mergedMeta = visualMeta && (visualMeta.isGambit || visualMeta.isTrap)
        ? visualMeta
        : gambitEntry
          ? { isGambit: true, isTrap: !!gambitEntry.isTrap, label: gambitEntry.gambitName }
          : null;
      sendToHost("HIGHLIGHT_MOVES", {
        moves: entries.length ? entries.map((e) => e.uci) : [effectiveBest],
        entries,
        gambitMeta: mergedMeta,
      });
      if (m.autoPlay.checked) {
        const delayTotal = getAutoplayDelayMs();
        const elapsed = window.__angchessFenTs ? Math.max(0, performance.now() - window.__angchessFenTs) : 0;
        const remaining = Math.max(0, Math.round(delayTotal - elapsed));
        setAutoPlayStatus(remaining < 500 ? "fastPlay" : "delayedPlay", "busy", { seconds: (remaining / 1000).toFixed(remaining % 1000 ? 1 : 0) });
        sendToHost("AUTOPLAY_MOVE", { move: effectiveBest, expectedFen: activeAnalyzeFen, delayMs: remaining });
      }
    }
    if (queuedSearch) {
      const next = queuedSearch;
      queuedSearch = null;
      startPositionAnalysis(next);
    } else {
      searchState = "idle";
      const ok = matchesBoard && isValidUci(effectiveBest);
      const favPrefix = gambitForPos?.isFavorite && !gambitForPos?.trapAlert ? "★ " : "";
      const finalKey = ok && gambitForPos
        ? (gambitForPos.trapAlert ? "trapRadarStatus" : "gambitMove")
        : (ok ? statusKey : "ready");
      const finalParams = ok && gambitForPos
        ? (gambitForPos.trapAlert ? { trap: gambitForPos.trapAlert } : { name: favPrefix + gambitForPos.name })
        : (ok ? statusParams : {});
      setStatus(finalKey, "ready", finalParams);
    }
  }

  function stopCurrentSearch() {
    clearTimeout(window.__angchessWatchdog);
    window.__angchessAnalyzeStartMs = 0;
    window.__angchessLastLatencyMs = null;
    queuedSearch = null;
    if (searchState !== "analyzing" && searchState !== "canceling") return;
    searchState = "canceling";
    if (isMaiaEngine()) {
      if (window.__angchessMaiaOpeningFallback || shieldPhase !== "idle") {
        safetyBridge?.postMessage({ engine: "stockfish", type: "SF_STOP" });
      } else {
        mainBridge?.postMessage({ type: "STOP" });
      }
      return;
    }
    mainBridge?.postMessage({ engine: "stockfish", type: "SF_STOP" });
  }

  function checkForcedPremove(fen) {
    const prof = getMaiaProfile();
    if (!prof.premoveEnabled) return;
    const seq = (window.__angchessPremoveSeq = (window.__angchessPremoveSeq || 0) + 1);
    window.__angchessPremoveFen = fen;
    if (!sfShieldReady && isMaiaEngine()) return;
    try {
      const board = new Chess(fen);
      const moves = board.moves({ verbose: true });
      const maxReplies = prof.premoveMaxReplies || 6;
      if (moves.length < 1 || moves.length > maxReplies) return;
      const fens = [];
      for (const mv of moves) {
        const nextB = new Chess(fen);
        nextB.move(mv);
        if (nextB.isGameOver()) return;
        fens.push(nextB.fen());
      }
      const eng = isMaiaEngine() ? safetyBridge : mainBridge;
      eng?.postMessage({
        engine: "stockfish",
        type: "SF_PREMOVE_CHECK",
        fens,
        depth: prof.premoveDepth || 10,
        movetime: prof.premoveMovetime || 65,
        maxReplies,
        requestId: seq,
      });
    } catch {}
  }

  function scheduleEvaluation() {
    clearTimeout(evalTimer);
    if (!currentFen) return;
    evalTimer = setTimeout(() => {
      if (!isValidFenForUi(currentFen)) return;
      const fen = applySideOverride(currentFen);
      const turn = fen.split(/\s+/)[1];
      if (m.side.value === "auto" && boardPlayerColor && turn !== boardPlayerColor) {
        if (activeTrapFen) {
          activeTrapFen = "";
          syncAccuracyWindow();
        }
        if (searchState === "analyzing" || searchState === "canceling") {
          stopCurrentSearch();
          searchState = "idle";
          shieldPhase = "idle";
        }
        if (engineReady) {
          setStatus("waitingTurn", "ready");
          if (window.__angchessPremoveFen !== fen) checkForcedPremove(fen);
        }
        return;
      }
      if (!engineReady) {
        const hasInstantBook =
          !!globalThis.__angchessGambitBook?.lookupTrap?.(Chess, fen, activeLang) ||
          (!!m.gambitMode?.checked && (globalThis.__angchessGambitBook?.lookupCandidates?.(Chess, fen, activeLang)?.length ?? 0) > 0);
        if (!hasInstantBook) return;
      }
      window.__angchessPremoveSeq = (window.__angchessPremoveSeq || 0) + 1;
      window.__angchessPremoveFen = "";
      if (buildAnalysisKey(fen) === lastAnalysisKey && searchState !== "error") return;
      const req = {
        fen,
        depth: Number(m.depth.value),
        arrowCount: clampArrowCount(m.arrowCount.value),
        engineId: selectedEngineId,
        ...getAnalysisEloSettings(),
      };
      if (searchState === "analyzing" || searchState === "canceling") {
        queuedSearch = null;
        stopCurrentSearch();
      }
      startPositionAnalysis(req);
    }, 25);
  }

  function applySideOverride(fen) {
    const s = m.side.value;
    if (s === "auto") return fen;
    const parts = fen.split(/\s+/);
    parts[1] = s;
    return parts.join(" ");
  }
  function isValidFenForUi(fen) {
    try { new Chess(applySideOverride(fen)); return true; } catch { return false; }
  }

  function applyUciEloOptions(req) {
    const cfg = getEngineConfig(req.engineId ?? selectedEngineId);
    if (!mainBridge || !cfg.supportsLimitStrength) return;
    mainBridge.postMessage("setoption name UCI_LimitStrength value " + (req.limitStrength ? "true" : "false"));
    if (req.limitStrength) mainBridge.postMessage("setoption name UCI_Elo value " + req.elo);
  }

  function getAnalysisEloSettings() {
    const cfg = getEngineConfig(selectedEngineId);
    return {
      limitStrength: cfg.supportsLimitStrength && m.limitStrength.checked,
      elo: clampNumber(m.elo.value, cfg.elo.min, cfg.elo.max),
      tacticMode: normalizeTacticMode(m.tacticMode.value),
    };
  }

  function buildAnalysisKey(fen, explicit = null) {
    const req = explicit ?? { depth: Number(m.depth.value), arrowCount: clampArrowCount(m.arrowCount.value), engineId: selectedEngineId, ...getAnalysisEloSettings() };
    const cfg = getEngineConfig(req.engineId);
    const eloKey = cfg.elo.required || req.limitStrength ? req.elo : "full";
    const favKey = [...favWhite].sort().join(",") + "/" + [...favBlack].sort().join(",");
    const gmKey = (m.gambitMode?.checked ? "gm1" : "gm0") + (m.openingBook?.checked ? "ob1" : "ob0") + (m.mateHunterToggle?.checked !== false ? "mh1" : "mh0") + "|gs" + (m.gambitStyle?.value || "all") + "|fv" + favKey;
    return fen + "|" + req.engineId + "|" + req.depth + "|" + clampArrowCount(req.arrowCount) + "|" + eloKey + "|" + (isMaiaEngine(cfg) ? normalizeTacticMode(req.tacticMode) : "uci") + "|" + getSelectedProfileId() + "|" + gmKey;
  }

  function renderEngineList() {
    m.engineCount.textContent = String(ENGINES.length);
    const frag = document.createDocumentFragment();
    for (const cfg of ENGINES) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "engine-card" + (cfg.id === selectedEngineId ? " active" : "");
      btn.setAttribute("aria-pressed", String(cfg.id === selectedEngineId));
      btn.setAttribute("data-engine", cfg.id);
      btn.addEventListener("click", () => selectEngine(cfg.id));

      const logo = document.createElement("span");
      logo.className = "engine-logo";
      logo.append(createSvgIcon(document, isMaiaEngine(cfg) ? "shield" : "chip"));

      const copy = document.createElement("span");
      copy.className = "engine-copy";
      const title = document.createElement("strong");
      title.textContent = cfg.name;
      const desc = document.createElement("small");
      desc.textContent = N(cfg.descriptionKey);
      copy.append(title, desc);

      const sel = document.createElement("span");
      sel.className = "engine-selected";
      sel.append(createSvgIcon(document, "check"));

      const footer = document.createElement("span");
      footer.className = "engine-card-footer";
      const badge = document.createElement("span");
      badge.className = "engine-badge";
      badge.textContent = N(cfg.badgeKey);
      const code = document.createElement("span");
      code.className = "engine-code";
      code.setAttribute("dir", "ltr");
      code.textContent = cfg.shortName;
      footer.append(badge, code);

      btn.append(logo, copy, sel, footer);
      frag.append(btn);
    }
    m.engineList.replaceChildren(frag);
  }

  function selectEngine(id) {
    const cfg = getEngineConfig(id);
    if (cfg.id === selectedEngineId) {
      m.engineSettings.open = true;
      applyEngineUi(cfg, false);
      return;
    }
    selectedEngineId = cfg.id;
    sendToHost("CANCEL_AUTOPLAY");
    sendToHost("CLEAR_HIGHLIGHTS");
    lastTacticReport = null;
    updateTacticStatus();
    lastAnalysisKey = "";
    queuedSearch = null;
    window.__angchessAnalyzeStartMs = 0;
    window.__angchessLastLatencyMs = null;
    updateWdlBar(null);
    engineReady = false;
    searchState = "loading";
    mainBridge?.terminate();
    mainBridge = null;
    safetyBridge?.terminate();
    safetyBridge = null;
    sessionId = "";
    maiaReady = false;
    sfShieldReady = false;
    shieldPhase = "idle";
    applyEngineUi(cfg, true);
    m.engineSettings.open = true;
    renderEngineList();
    saveSettings();
    initEngines();
  }

  function applyEngineUi(cfg, resetDefaults) {
    m.selectedEngineLabel.textContent = cfg.name + " · v" + cfg.version;
    const maia = isMaiaEngine(cfg);
    document.body.dataset.engine = cfg.id;
    m.safetySummary.hidden = !maia;
    m.maiaTactics.hidden = !maia;
    m.maiaPaceGroup.hidden = !maia;
    m.depthControl.hidden = !!cfg.depth.hidden;
    m.depth.min = String(cfg.depth.min);
    m.depth.max = String(cfg.depth.max);
    m.elo.min = String(cfg.elo.min);
    m.elo.max = String(cfg.elo.max);
    m.elo.step = String(cfg.elo.step);
    m.eloMin.textContent = String(cfg.elo.min);
    m.eloMax.textContent = String(cfg.elo.max);
    m.strengthTitle.textContent = N(maia ? "humanLevel" : "strength");
    m.strengthHelp.textContent = N(maia ? "humanHint" : "fullHint");
    m.strengthHeader.hidden = maia;
    if (resetDefaults) {
      m.depth.value = String(cfg.depth.default);
      m.elo.value = String(cfg.elo.default);
      m.limitStrength.checked = false;
    } else {
      m.depth.value = String(clampNumber(m.depth.value, cfg.depth.min, cfg.depth.max));
      m.elo.value = String(clampNumber(m.elo.value, cfg.elo.min, cfg.elo.max));
    }
    m.eloControl.hidden = !cfg.supportsLimitStrength && !maia;
    syncStrengthState();
    syncRangeLabels();
    syncProfileUi();
  }

  function switchTab(name) {
    const views = [m.enginesView, m.featuresView, m.settingsView];
    const ids = ["engines", "features", "settings"];
    [m.enginesTab, m.featuresTab, m.settingsTab].forEach((tab, idx) => {
      const on = ids[idx] === name;
      tab.classList.toggle("active", on);
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      views[idx].hidden = !on;
    });
  }

  function syncRangeLabels() {
    const cfg = getEngineConfig(selectedEngineId);
    m.depthValue.textContent = m.depth.value;
    m.eloValue.textContent = cfg.elo.required || m.limitStrength.checked ? m.elo.value : N("full");
    updateRangeVisual(m.depth, N("depthValue", { value: m.depth.value }));
    updateRangeVisual(m.elo, m.elo.disabled ? N("fullStrength") : "Elo " + m.elo.value);
  }

  function syncStrengthState() {
    const cfg = getEngineConfig(selectedEngineId);
    const enabled = cfg.elo.required || (m.limitStrength.checked && !m.strengthHeader.hidden);
    m.elo.disabled = !enabled;
    m.eloControl.classList.toggle("disabled", !enabled);
    syncRangeLabels();
  }

  function refreshAnalysisSettings() {
    sendToHost("CLEAR_HIGHLIGHTS");
    sendToHost("CANCEL_AUTOPLAY");
    if (searchState === "analyzing" || searchState === "canceling") stopCurrentSearch();
    saveSettings();
    lastAnalysisKey = "";
    syncRangeLabels();
    if (isMaiaEngine()) {
      mainBridge?.postMessage({ type: "PRELOAD", elo: getAnalysisEloSettings().elo, mobileLite: getMaiaProfile().mobileLite });
    }
    scheduleEvaluation();
  }

  function syncTacticHint() {
    const mode = normalizeTacticMode(m.tacticMode.value);
    m.tacticMode.value = mode;
    m.tacticHint.textContent = N(mode + "Hint");
  }

  function updateTacticStatus() {
    if (!lastTacticReport) {
      m.tacticsStatus.textContent = N("tacticsPending");
      return;
    }
    m.tacticsStatus.textContent = lastTacticReport.source === "stockfish"
      ? N("fallbackNotice")
      : N("tacticsResult", { mode: N(lastTacticReport.mode), reason: N(lastTacticReport.reason) });
  }

  function getSelectedSpeed() {
    return speedInputs.find((x) => x.checked)?.value ?? DEFAULT_SPEED;
  }

  function getAutoplayDelayMs() {
    const sp = AUTOPLAY_SPEEDS[getSelectedSpeed()] ?? AUTOPLAY_SPEEDS[DEFAULT_SPEED];
    const base = sp.delayMs !== null ? sp.delayMs : Math.round(clampNumber(m.customSpeed.value, 0, 30) * 1000);
    if (m.adaptiveClock?.checked && Number.isFinite(window.__angchessClockSeconds)) {
      const clk = window.__angchessClockSeconds;
      if (clk < 15) return Math.min(base, Math.round(120 + Math.random() * 220));
      if (clk < 40) return Math.min(base, Math.round(350 + Math.random() * 450));
    }
    return base;
  }

  function syncCustomSpeedUi() {
    m.customSpeedValue.textContent = Number(m.customSpeed.value).toFixed(1) + "s";
    updateRangeVisual(m.customSpeed, N("secondsValue", { value: m.customSpeedValue.textContent }));
  }

  function syncSpeedGroup() {
    m.customSpeedControl.hidden = getSelectedSpeed() !== "custom";
    syncCustomSpeedUi();
  }

  function onSpeedChange() {
    syncSpeedGroup();
    saveSettings();
    sendToHost("CANCEL_AUTOPLAY");
    lastAnalysisKey = "";
    if (m.autoPlay.checked) {
      setAutoPlayStatus("speedUpdated", "ready");
      scheduleEvaluation();
    }
  }

  function syncArrowCountUi() {
    const count = clampArrowCount(m.arrowCount.value);
    m.arrowCount.value = String(count);
    m.arrowCountValue.textContent = String(count);
    updateRangeVisual(m.arrowCount, count === 1 ? N("oneArrow") : N("arrowsValue", { count }));
    [...m.arrowLegend.querySelectorAll("span")].forEach((el, idx) => {
      el.classList.toggle("active", idx < count);
    });
  }

  function refreshAllText() {
    applyDomI18n(document, activeLang);
    m.languageAction.textContent = N("languageAction");
    m.languageToggle.setAttribute("aria-label", N("language") + ": " + N("languageAction"));
    applyEngineUi(getEngineConfig(selectedEngineId), false);
    renderEngineList();
    syncCustomSpeedUi();
    syncArrowCountUi();
    syncProfileUi();
    setStatus(statusViewState.key, statusViewState.kind, statusViewState.params);
    setAutoPlayStatus(autoPlayViewState.key, autoPlayViewState.kind, autoPlayViewState.params);
    setSourceStatus(sourceViewState.key, sourceViewState.params);
    applyCollapsedState(document.body.classList.contains("collapsed"), false);
    syncTacticHint();
    updateTacticStatus();
    syncVisualsUi(window.__angchessVisualsVisible !== false);
    renderRepertoireUi();
    if (window.__angchessLastWdl) updateWdlBar(window.__angchessLastWdl);
  }

  function isMotionDisabled() {
    return (
      !!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ||
      document.body.classList.contains("mobile-lite") ||
      document.body.classList.contains("motion-paused")
    );
  }

  function toggleCollapse(force = null) {
    const next = force === null ? !document.body.classList.contains("collapsed") : !!force;
    if (collapseAnimating || next === document.body.classList.contains("collapsed")) return;
    clearTimeout(collapseTimer);
    clearTimeout(collapseGuardTimer);
    collapseAnimating = true;
    collapseGuardTimer = setTimeout(() => {
      if (collapseAnimating) finishCollapseAnimation();
    }, 400);
    if (next) {
      if (isMotionDisabled()) {
        document.body.classList.remove("panel-closing");
        applyCollapsedState(true, true);
        finishCollapseAnimation();
        return;
      }
      animPhase = "closing";
      document.body.classList.add("panel-closing");
      collapseTimer = setTimeout(startShrinkTransition, 200);
      return;
    }
    document.body.classList.remove("panel-preparing");
    clearTimeout(collapseGuardTimer);
    collapseGuardTimer = 0;
    collapseAnimating = false;
    animPhase = "idle";
    applyCollapsedState(false, true);
    m.collapse?.focus?.({ preventScroll: true });
    if (!isMotionDisabled()) {
      animPhase = "opening";
      document.body.classList.add("panel-opening");
      collapseTimer = setTimeout(finishCollapseAnimation, 220);
    } else {
      finishCollapseAnimation();
    }
  }

  function startShrinkTransition() {
    clearTimeout(collapseTimer);
    document.body.classList.remove("panel-closing");
    animPhase = "shrinking";
    document.body.classList.add("motion-paused");
    applyCollapsedState(true, true);
    if (isMotionDisabled()) {
      runBubbleAnimation();
      return;
    }
    collapseTimer = setTimeout(runBubbleAnimation, 160);
  }

  function runBubbleAnimation() {
    if (animPhase !== "shrinking") return;
    clearTimeout(collapseTimer);
    document.body.classList.remove("motion-paused");
    m.appHeader?.focus?.({ preventScroll: true });
    if (isMotionDisabled()) {
      finishCollapseAnimation();
      return;
    }
    animPhase = "square";
    document.body.classList.add("square-enter");
    collapseTimer = setTimeout(finishCollapseAnimation, 180);
  }

  function runExpandAnimation() {
    document.body.classList.remove("panel-preparing");
    collapseAnimating = false;
    if (animPhase !== "preparing") {
      finishCollapseAnimation();
      return;
    }
    clearTimeout(collapseTimer);
    applyCollapsedState(false, false);
    m.collapse?.focus?.({ preventScroll: true });
    if (isMotionDisabled()) {
      finishCollapseAnimation();
      return;
    }
    animPhase = "opening";
    document.body.classList.add("panel-opening");
    collapseTimer = setTimeout(finishCollapseAnimation, 250);
  }

  function finishCollapseAnimation() {
    clearTimeout(collapseTimer);
    clearTimeout(collapseGuardTimer);
    collapseGuardTimer = 0;
    for (const cls of ["panel-closing", "panel-opening", "panel-preparing", "square-enter", "motion-paused"]) {
      document.body.classList.remove(cls);
    }
    collapseAnimating = false;
    animPhase = "idle";
  }

  function applyCollapsedState(collapsed, notify = true) {
    document.body.classList.toggle("collapsed", collapsed);
    m.collapse.title = N(collapsed ? "open" : "collapse");
    m.collapse.setAttribute("aria-label", N(collapsed ? "open" : "collapse"));
    m.collapse.setAttribute("aria-expanded", String(!collapsed));
    m.appHeader.tabIndex = collapsed ? 0 : -1;
    m.appHeader.setAttribute("role", collapsed ? "button" : "banner");
    m.appHeader.setAttribute("aria-label", collapsed ? N("openDrag") : "AngChess");
    if (notify) sendToHost("RESIZE", { collapsed });
  }

  function loadSettings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) ?? "{}";
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveSettings() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          engineId: selectedEngineId,
          panelPosition: savedPanelPosition,
          capsPosition: savedCapsPosition,
          capsWindow: !!m.capsWindowToggle?.checked,
          capsPace: normalizeCapsPaceMode(capsPaceMode),
          language: manualLang ? activeLang : undefined,
          tacticMode: normalizeTacticMode(m.tacticMode.value),
          side: m.side.value,
          depth: Number(m.depth.value),
          limitStrength: m.limitStrength.checked,
          elo: Number(m.elo.value),
          autoPlay: m.autoPlay.checked,
          autoPlaySpeed: getSelectedSpeed(),
          customSpeedSeconds: Number(m.customSpeed.value),
          adaptiveClock: !!m.adaptiveClock?.checked,
          openingBook: !!m.openingBook?.checked,
          gambitMode: !!m.gambitMode?.checked,
          gambitStyle: m.gambitStyle?.value || "all",
          mateHunter: m.mateHunterToggle?.checked !== false,
          favWhite: [...favWhite],
          favBlack: [...favBlack],
          evalBar: m.evalBarToggle?.checked !== false,
          hangingPieces: m.hangingPiecesToggle?.checked !== false,
          tacticalSound: m.tacticalSoundToggle?.checked !== false,
          visualsHotkey: !!m.visualsHotkey?.checked,
          maiaProfile: getSelectedProfileId(),
          arrowCount: clampArrowCount(m.arrowCount.value),
        })
      );
    } catch {}
  }

  function applySavedSettings() {
    const cfg = getEngineConfig(selectedEngineId);
    m.tacticMode.value = normalizeTacticMode(saved.tacticMode);
    m.side.value = ["auto", "w", "b"].includes(saved.side) ? saved.side : "auto";
    m.depth.value = String(clampNumber(saved.depth ?? cfg.depth.default, cfg.depth.min, cfg.depth.max));
    m.elo.value = String(clampNumber(saved.elo ?? cfg.elo.default, cfg.elo.min, cfg.elo.max));
    m.limitStrength.checked = !!(saved.limitStrength && cfg.supportsLimitStrength);
    m.autoPlay.checked = saved.autoPlay === true;
    if (m.adaptiveClock) m.adaptiveClock.checked = saved.adaptiveClock !== false;
    if (m.openingBook) m.openingBook.checked = saved.openingBook === true;
    if (m.gambitMode) m.gambitMode.checked = saved.gambitMode === true;
    if (m.gambitStyle) m.gambitStyle.value = ["all", "extreme", "solid"].includes(saved.gambitStyle) ? saved.gambitStyle : "all";
    if (m.mateHunterToggle) m.mateHunterToggle.checked = saved.mateHunter !== false;
    if (Array.isArray(saved.favWhite)) {
      favWhite.clear();
      for (const id of saved.favWhite) if (typeof id === "string") favWhite.add(id);
    }
    if (Array.isArray(saved.favBlack)) {
      favBlack.clear();
      for (const id of saved.favBlack) if (typeof id === "string") favBlack.add(id);
    }
    if (m.evalBarToggle) m.evalBarToggle.checked = saved.evalBar !== false;
    if (m.hangingPiecesToggle) m.hangingPiecesToggle.checked = saved.hangingPieces !== false;
    if (m.tacticalSoundToggle) m.tacticalSoundToggle.checked = saved.tacticalSound !== false;
    if (m.visualsHotkey) m.visualsHotkey.checked = saved.visualsHotkey !== false;
    if (m.capsWindowToggle) m.capsWindowToggle.checked = saved.capsWindow === true;
    capsPaceMode = normalizeCapsPaceMode(saved.capsPace);
    syncCapsPaceUi();

    let initialProfile = "blitz";
    if (Object.hasOwn(MAIA_PROFILES, saved.maiaProfile)) {
      initialProfile = saved.maiaProfile;
    } else if (saved.maiaPace === "bullet" || saved.bulletMode === true) {
      initialProfile = "bullet";
    }
    for (const inp of paceInputs) inp.checked = inp.value === initialProfile;

    const sp = Object.hasOwn(AUTOPLAY_SPEEDS, saved.autoPlaySpeed) ? saved.autoPlaySpeed : DEFAULT_SPEED;
    for (const inp of speedInputs) inp.checked = inp.value === sp;
    m.customSpeed.value = String(clampNumber(saved.customSpeedSeconds ?? 5, 0, 30));
    m.arrowCount.value = String(clampArrowCount(saved.arrowCount ?? 3));
    syncSpeedGroup();
    syncArrowCountUi();
    setAutoPlayStatus(m.autoPlay.checked ? "waitingPlay" : "stopped", m.autoPlay.checked ? "ready" : "");
    applyEngineUi(cfg, false);
    syncProfileUi();
  }

  let __openingBookMap = null;
  function getOpeningBook() {
    if (__openingBookMap) return __openingBookMap;
    const map = new Map();
    const add = (seq, cands) => {
      const b = new Chess();
      for (const u of seq) b.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
      map.set(b.fen().split(/\s+/).slice(0, 4).join(" "), cands);
    };
    add([], [["e2e4", 54], ["d2d4", 36], ["c2c4", 6], ["g1f3", 4]]);
    add(["e2e4"], [["e7e5", 34], ["c7c5", 34], ["e7e6", 14], ["c7c6", 12], ["d7d5", 6]]);
    add(["e2e4", "e7e5"], [["g1f3", 80], ["f1c4", 12], ["b1c3", 8]]);
    add(["e2e4", "e7e5", "g1f3"], [["b8c6", 80], ["g8f6", 14], ["d7d6", 6]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6"], [["f1b5", 45], ["f1c4", 43], ["d2d4", 12]]);
    // 1. Italiana
    add(["e2e4", "e7e5", "g1f3", "b8c6", "f1c4"], [["f8c5", 52], ["g8f6", 42], ["f8e7", 6]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "f8c5"], [["c2c3", 52], ["d2d3", 28], ["b2b4", 12], ["e1g1", 8]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "f8c5", "c2c3"], [["g8f6", 76], ["d7d6", 16], ["c5b6", 8]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "f8c5", "c2c3", "g8f6"], [["d2d3", 56], ["d2d4", 34], ["b2b4", 10]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "f8c5", "c2c3", "g8f6", "d2d3"], [["d7d6", 55], ["a7a6", 30], ["e8g8", 15]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "f8c5", "c2c3", "g8f6", "d2d4"], [["e5d4", 94], ["c5b6", 6]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "f8c5", "c2c3", "g8f6", "d2d4", "e5d4"], [["c3d4", 72], ["e4e5", 28]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "f8c5", "d2d3"], [["g8f6", 60], ["d7d6", 30], ["h7h6", 10]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "f8c5", "d2d3", "g8f6"], [["c2c3", 50], ["e1g1", 30], ["b1c3", 20]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "g8f6"], [["d2d3", 54], ["f3g5", 32], ["d2d4", 14]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "g8f6", "d2d3"], [["f8c5", 50], ["f8e7", 35], ["h7h6", 15]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "g8f6", "f3g5"], [["d7d5", 85], ["f8c5", 15]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "g8f6", "f3g5", "d7d5"], [["e4d5", 98], ["c4b3", 2]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6", "f1c4", "g8f6", "f3g5", "d7d5", "e4d5"], [["c6a5", 62], ["b7b5", 26], ["f6d5", 12]]);
    // 2. Española
    add(["e2e4", "e7e5", "g1f3", "b8c6", "f1b5"], [["a7a6", 66], ["g8f6", 24], ["f8c5", 10]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6", "f1b5", "a7a6"], [["b5a4", 82], ["b5c6", 18]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6", "f1b5", "a7a6", "b5a4"], [["g8f6", 78], ["d7d6", 14], ["b7b5", 8]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6", "f1b5", "a7a6", "b5a4", "g8f6"], [["e1g1", 82], ["d2d3", 18]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6", "f1b5", "a7a6", "b5a4", "g8f6", "e1g1"], [["f8e7", 68], ["b7b5", 18], ["f6e4", 14]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6", "f1b5", "a7a6", "b5a4", "g8f6", "e1g1", "f8e7"], [["f1e1", 78], ["d2d3", 22]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6", "f1b5", "a7a6", "b5a4", "g8f6", "e1g1", "f8e7", "f1e1"], [["b7b5", 88], ["d7d6", 12]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6", "f1b5", "g8f6"], [["e1g1", 72], ["d2d3", 28]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6", "f1b5", "g8f6", "e1g1"], [["f6e4", 65], ["f8e7", 25], ["f8c5", 10]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6", "f1b5", "g8f6", "e1g1", "f6e4"], [["d2d4", 72], ["f1e1", 28]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6", "f1b5", "g8f6", "e1g1", "f6e4", "d2d4"], [["e4d6", 68], ["f8e7", 32]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6", "d2d4"], [["e5d4", 94], ["d7d6", 6]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6", "d2d4", "e5d4"], [["f3d4", 82], ["f1c4", 18]]);
    add(["e2e4", "e7e5", "g1f3", "b8c6", "d2d4", "e5d4", "f3d4"], [["f8c5", 45], ["g8f6", 45], ["d8h4", 10]]);
    add(["e2e4", "e7e5", "g1f3", "g8f6"], [["f3e5", 66], ["b1c3", 20], ["d2d4", 14]]);
    add(["e2e4", "e7e5", "g1f3", "g8f6", "f3e5"], [["d7d6", 92], ["b8c6", 8]]);
    add(["e2e4", "e7e5", "g1f3", "g8f6", "f3e5", "d7d6"], [["e5f3", 92], ["e5c4", 8]]);
    // 3. Siciliana
    add(["e2e4", "c7c5"], [["g1f3", 74], ["b1c3", 14], ["c2c3", 12]]);
    add(["e2e4", "c7c5", "g1f3"], [["d7d6", 46], ["b8c6", 34], ["e7e6", 20]]);
    add(["e2e4", "c7c5", "g1f3", "d7d6"], [["d2d4", 76], ["f1b5", 16], ["c2c3", 8]]);
    add(["e2e4", "c7c5", "g1f3", "d7d6", "d2d4"], [["c5d4", 98], ["g8f6", 2]]);
    add(["e2e4", "c7c5", "g1f3", "d7d6", "d2d4", "c5d4"], [["f3d4", 90], ["d1d4", 10]]);
    add(["e2e4", "c7c5", "g1f3", "d7d6", "d2d4", "c5d4", "f3d4"], [["g8f6", 92], ["a7a6", 8]]);
    add(["e2e4", "c7c5", "g1f3", "d7d6", "d2d4", "c5d4", "f3d4", "g8f6"], [["b1c3", 92], ["f2f3", 8]]);
    add(["e2e4", "c7c5", "g1f3", "d7d6", "d2d4", "c5d4", "f3d4", "g8f6", "b1c3"], [["a7a6", 52], ["g7g6", 24], ["b8c6", 14], ["e7e6", 10]]);
    add(["e2e4", "c7c5", "g1f3", "d7d6", "d2d4", "c5d4", "f3d4", "g8f6", "b1c3", "a7a6"], [["c1e3", 40], ["c1g5", 30], ["f1e2", 18], ["f2f3", 12]]);
    add(["e2e4", "c7c5", "g1f3", "d7d6", "d2d4", "c5d4", "f3d4", "g8f6", "b1c3", "g7g6"], [["c1e3", 66], ["f2f3", 20], ["f1e2", 14]]);
    add(["e2e4", "c7c5", "g1f3", "b8c6"], [["d2d4", 66], ["f1b5", 22], ["b1c3", 12]]);
    add(["e2e4", "c7c5", "g1f3", "b8c6", "d2d4"], [["c5d4", 98], ["e7e6", 2]]);
    add(["e2e4", "c7c5", "g1f3", "b8c6", "d2d4", "c5d4"], [["f3d4", 95], ["c2c3", 5]]);
    add(["e2e4", "c7c5", "g1f3", "b8c6", "d2d4", "c5d4", "f3d4"], [["g8f6", 44], ["e7e6", 30], ["e7e5", 16], ["g7g6", 10]]);
    add(["e2e4", "c7c5", "g1f3", "b8c6", "d2d4", "c5d4", "f3d4", "g8f6"], [["b1c3", 92], ["f2f3", 8]]);
    add(["e2e4", "c7c5", "g1f3", "e7e6"], [["d2d4", 76], ["d2d3", 14], ["c2c3", 10]]);
    add(["e2e4", "c7c5", "g1f3", "e7e6", "d2d4"], [["c5d4", 98], ["d7d5", 2]]);
    add(["e2e4", "c7c5", "g1f3", "e7e6", "d2d4", "c5d4"], [["f3d4", 96], ["c2c3", 4]]);
    add(["e2e4", "c7c5", "g1f3", "e7e6", "d2d4", "c5d4", "f3d4"], [["a7a6", 42], ["b8c6", 34], ["g8f6", 24]]);
    add(["e2e4", "c7c5", "c2c3"], [["d7d5", 52], ["g8f6", 40], ["e7e6", 8]]);
    add(["e2e4", "c7c5", "c2c3", "d7d5"], [["e4d5", 96], ["e4e5", 4]]);
    add(["e2e4", "c7c5", "c2c3", "d7d5", "e4d5"], [["d8d5", 94], ["g8f6", 6]]);
    add(["e2e4", "c7c5", "c2c3", "d7d5", "e4d5", "d8d5"], [["d2d4", 92], ["g1f3", 8]]);
    add(["e2e4", "c7c5", "b1c3"], [["b8c6", 54], ["d7d6", 24], ["e7e6", 22]]);
    add(["e2e4", "c7c5", "b1c3", "b8c6"], [["g2g3", 44], ["f2f4", 28], ["g1f3", 28]]);
    // 4. Francesa
    add(["e2e4", "e7e6"], [["d2d4", 82], ["d2d3", 10], ["b1c3", 8]]);
    add(["e2e4", "e7e6", "d2d4"], [["d7d5", 96], ["c7c5", 4]]);
    add(["e2e4", "e7e6", "d2d4", "d7d5"], [["b1c3", 38], ["b1d2", 26], ["e4e5", 24], ["e4d5", 12]]);
    add(["e2e4", "e7e6", "d2d4", "d7d5", "e4e5"], [["c7c5", 86], ["b7b6", 8], ["c8d7", 6]]);
    add(["e2e4", "e7e6", "d2d4", "d7d5", "e4e5", "c7c5"], [["c2c3", 88], ["d4c5", 12]]);
    add(["e2e4", "e7e6", "d2d4", "d7d5", "e4e5", "c7c5", "c2c3"], [["b8c6", 74], ["d8b6", 20], ["c8d7", 6]]);
    add(["e2e4", "e7e6", "d2d4", "d7d5", "e4e5", "c7c5", "c2c3", "b8c6"], [["g1f3", 86], ["c1e3", 14]]);
    add(["e2e4", "e7e6", "d2d4", "d7d5", "e4e5", "c7c5", "c2c3", "b8c6", "g1f3"], [["d8b6", 54], ["c8d7", 28], ["g8h6", 18]]);
    add(["e2e4", "e7e6", "d2d4", "d7d5", "e4e5", "c7c5", "c2c3", "b8c6", "g1f3", "d8b6"], [["a2a3", 52], ["f1e2", 28], ["f1d3", 20]]);
    add(["e2e4", "e7e6", "d2d4", "d7d5", "b1c3"], [["g8f6", 52], ["f8b4", 36], ["d5e4", 12]]);
    add(["e2e4", "e7e6", "d2d4", "d7d5", "b1c3", "g8f6"], [["e4e5", 48], ["c1g5", 40], ["e4d5", 12]]);
    add(["e2e4", "e7e6", "d2d4", "d7d5", "b1c3", "g8f6", "e4e5"], [["f6d7", 95], ["f6e4", 5]]);
    add(["e2e4", "e7e6", "d2d4", "d7d5", "b1c3", "g8f6", "e4e5", "f6d7"], [["f2f4", 82], ["g1f3", 18]]);
    add(["e2e4", "e7e6", "d2d4", "d7d5", "b1c3", "g8f6", "e4e5", "f6d7", "f2f4"], [["c7c5", 90], ["f8e7", 10]]);
    add(["e2e4", "e7e6", "d2d4", "d7d5", "b1c3", "f8b4"], [["e4e5", 78], ["e4d5", 14], ["a2a3", 8]]);
    add(["e2e4", "e7e6", "d2d4", "d7d5", "b1c3", "f8b4", "e4e5"], [["c7c5", 66], ["g8e7", 22], ["b7b6", 12]]);
    add(["e2e4", "e7e6", "d2d4", "d7d5", "b1d2"], [["c7c5", 45], ["g8f6", 40], ["d5e4", 15]]);
    add(["e2e4", "e7e6", "d2d4", "d7d5", "e4d5"], [["e6d5", 96], ["d8d5", 4]]);
    add(["e2e4", "e7e6", "d2d4", "d7d5", "e4d5", "e6d5"], [["g1f3", 48], ["f1d3", 30], ["c2c4", 22]]);
    // 5. Caro-Kann & Escandinava
    add(["e2e4", "c7c6"], [["d2d4", 82], ["b1c3", 12], ["c2c4", 6]]);
    add(["e2e4", "c7c6", "d2d4"], [["d7d5", 96], ["g7g6", 4]]);
    add(["e2e4", "c7c6", "d2d4", "d7d5"], [["e4e5", 40], ["b1c3", 34], ["e4d5", 16], ["b1d2", 10]]);
    add(["e2e4", "c7c6", "d2d4", "d7d5", "e4e5"], [["c8f5", 76], ["c6c5", 24]]);
    add(["e2e4", "c7c6", "d2d4", "d7d5", "e4e5", "c8f5"], [["h2h4", 40], ["g1f3", 36], ["b1c3", 14], ["f1d3", 10]]);
    add(["e2e4", "c7c6", "d2d4", "d7d5", "e4e5", "c8f5", "g1f3"], [["e7e6", 88], ["c6c5", 12]]);
    add(["e2e4", "c7c6", "d2d4", "d7d5", "e4e5", "c8f5", "g1f3", "e7e6"], [["f1e2", 62], ["c2c3", 22], ["b1d2", 16]]);
    add(["e2e4", "c7c6", "d2d4", "d7d5", "b1c3"], [["d5e4", 94], ["g7g6", 6]]);
    add(["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4"], [["c3e4", 96], ["f2f3", 4]]);
    add(["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4"], [["c8f5", 54], ["g8f6", 28], ["b8d7", 18]]);
    add(["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "c8f5"], [["e4g3", 86], ["h2h4", 14]]);
    add(["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "c8f5", "e4g3"], [["f5g6", 94], ["e7e6", 6]]);
    add(["e2e4", "c7c6", "d2d4", "d7d5", "b1c3", "d5e4", "c3e4", "c8f5", "e4g3", "f5g6"], [["h2h4", 60], ["g1f3", 40]]);
    add(["e2e4", "c7c6", "d2d4", "d7d5", "e4d5"], [["c6d5", 98], ["d8d5", 2]]);
    add(["e2e4", "c7c6", "d2d4", "d7d5", "e4d5", "c6d5"], [["c2c4", 58], ["f1d3", 26], ["c2c3", 16]]);
    add(["e2e4", "d7d5"], [["e4d5", 94], ["b1c3", 6]]);
    add(["e2e4", "d7d5", "e4d5"], [["d8d5", 65], ["g8f6", 35]]);
    add(["e2e4", "d7d5", "e4d5", "d8d5"], [["b1c3", 92], ["g1f3", 8]]);
    // 6. Gambito de Dama
    add(["d2d4"], [["d7d5", 44], ["g8f6", 46], ["e7e6", 10]]);
    add(["d2d4", "d7d5"], [["c2c4", 56], ["c1f4", 30], ["g1f3", 14]]);
    add(["d2d4", "d7d5", "c2c4"], [["e7e6", 44], ["c7c6", 40], ["d5c4", 16]]);
    add(["d2d4", "d7d5", "c2c4", "e7e6"], [["b1c3", 58], ["g1f3", 42]]);
    add(["d2d4", "d7d5", "c2c4", "e7e6", "b1c3"], [["g8f6", 72], ["f8e7", 18], ["c7c6", 10]]);
    add(["d2d4", "d7d5", "c2c4", "e7e6", "b1c3", "g8f6"], [["c1g5", 56], ["c4d5", 44]]);
    add(["d2d4", "d7d5", "c2c4", "e7e6", "b1c3", "g8f6", "c1g5"], [["f8e7", 75], ["b8d7", 25]]);
    add(["d2d4", "d7d5", "c2c4", "e7e6", "b1c3", "g8f6", "c1g5", "f8e7"], [["e2e3", 88], ["g1f3", 12]]);
    add(["d2d4", "d7d5", "c2c4", "c7c6"], [["g1f3", 58], ["b1c3", 42]]);
    add(["d2d4", "d7d5", "c2c4", "c7c6", "g1f3"], [["g8f6", 82], ["e7e6", 18]]);
    add(["d2d4", "d7d5", "c2c4", "c7c6", "g1f3", "g8f6"], [["b1c3", 78], ["e2e3", 22]]);
    add(["d2d4", "d7d5", "c2c4", "c7c6", "g1f3", "g8f6", "b1c3"], [["d5c4", 56], ["e7e6", 44]]);
    add(["d2d4", "d7d5", "c2c4", "c7c6", "g1f3", "g8f6", "b1c3", "d5c4"], [["a2a4", 75], ["e2e4", 25]]);
    add(["d2d4", "d7d5", "c2c4", "d5c4"], [["e2e3", 54], ["g1f3", 28], ["e2e4", 18]]);
    add(["d2d4", "d7d5", "c2c4", "d5c4", "e2e3"], [["g8f6", 65], ["e7e5", 35]]);
    add(["d2d4", "d7d5", "c2c4", "d5c4", "e2e3", "g8f6"], [["f1c4", 92], ["a2a4", 8]]);
    // 7. Sistema Londres
    add(["d2d4", "d7d5", "c1f4"], [["g8f6", 58], ["c7c5", 24], ["e7e6", 18]]);
    add(["d2d4", "d7d5", "c1f4", "g8f6"], [["e2e3", 84], ["g1f3", 16]]);
    add(["d2d4", "d7d5", "c1f4", "g8f6", "e2e3"], [["e7e6", 48], ["c7c5", 38], ["c8f5", 14]]);
    add(["d2d4", "d7d5", "c1f4", "g8f6", "e2e3", "e7e6"], [["g1f3", 75], ["b1d2", 25]]);
    add(["d2d4", "d7d5", "c1f4", "g8f6", "e2e3", "e7e6", "g1f3"], [["f8d6", 52], ["c7c5", 48]]);
    add(["d2d4", "d7d5", "c1f4", "g8f6", "e2e3", "e7e6", "g1f3", "f8d6"], [["f4g3", 85], ["b1d2", 15]]);
    add(["d2d4", "d7d5", "c1f4", "g8f6", "e2e3", "c7c5"], [["c2c3", 85], ["g1f3", 15]]);
    add(["d2d4", "d7d5", "c1f4", "g8f6", "e2e3", "c7c5", "c2c3"], [["b8c6", 75], ["d8b6", 25]]);
    add(["d2d4", "d7d5", "c1f4", "g8f6", "e2e3", "c7c5", "c2c3", "b8c6"], [["b1d2", 65], ["g1f3", 35]]);
    add(["d2d4", "g8f6"], [["c2c4", 56], ["c1f4", 28], ["g1f3", 16]]);
    add(["d2d4", "g8f6", "c1f4"], [["d7d5", 54], ["g7g6", 26], ["e7e6", 20]]);
    add(["d2d4", "g8f6", "c1f4", "d7d5"], [["e2e3", 84], ["g1f3", 16]]);
    add(["d2d4", "g8f6", "c1f4", "d7d5", "e2e3"], [["c7c5", 45], ["e7e6", 38], ["c8f5", 17]]);
    add(["d2d4", "g8f6", "c1f4", "d7d5", "e2e3", "c7c5"], [["c2c3", 85], ["g1f3", 15]]);
    // 8. India de Rey + flanco
    add(["d2d4", "g8f6", "c2c4"], [["e7e6", 44], ["g7g6", 42], ["c7c5", 14]]);
    add(["d2d4", "g8f6", "c2c4", "e7e6"], [["g1f3", 52], ["b1c3", 48]]);
    add(["d2d4", "g8f6", "c2c4", "g7g6"], [["b1c3", 76], ["g1f3", 24]]);
    add(["d2d4", "g8f6", "c2c4", "g7g6", "b1c3"], [["f8g7", 86], ["d7d5", 14]]);
    add(["d2d4", "g8f6", "c2c4", "g7g6", "b1c3", "f8g7"], [["e2e4", 75], ["g1f3", 25]]);
    add(["d2d4", "g8f6", "c2c4", "g7g6", "b1c3", "f8g7", "e2e4"], [["d7d6", 95], ["e8g8", 5]]);
    add(["d2d4", "g8f6", "c2c4", "g7g6", "b1c3", "f8g7", "e2e4", "d7d6"], [["g1f3", 64], ["f2f3", 20], ["f1e2", 16]]);
    add(["d2d4", "g8f6", "c2c4", "g7g6", "b1c3", "f8g7", "e2e4", "d7d6", "g1f3"], [["e8g8", 92], ["c7c5", 8]]);
    add(["d2d4", "g8f6", "c2c4", "g7g6", "b1c3", "f8g7", "e2e4", "d7d6", "g1f3", "e8g8"], [["f1e2", 76], ["h2h3", 24]]);
    add(["d2d4", "g8f6", "c2c4", "g7g6", "b1c3", "f8g7", "e2e4", "d7d6", "g1f3", "e8g8", "f1e2"], [["e7e5", 82], ["c7c5", 18]]);
    add(["d2d4", "g8f6", "c2c4", "g7g6", "b1c3", "f8g7", "e2e4", "d7d6", "f2f3"], [["e8g8", 92], ["c7c5", 8]]);
    add(["d2d4", "g8f6", "c2c4", "g7g6", "b1c3", "f8g7", "e2e4", "d7d6", "f2f3", "e8g8"], [["c1e3", 75], ["c1g5", 25]]);
    add(["c2c4"], [["e7e5", 40], ["g8f6", 35], ["c7c5", 25]]);
    add(["g1f3"], [["d7d5", 45], ["g8f6", 35], ["c7c5", 20]]);
    __openingBookMap = map;
    return map;
  }

  function pickOpeningBookMove(fen, count) {
    try {
      const k = fen.trim().split(/\s+/).slice(0, 4).join(" ");
      const cands = getOpeningBook().get(k);
      if (!cands || !cands.length) return null;
      const b = new Chess(fen);
      const legal = new Set(b.moves({ verbose: true }).map((mv) => mv.from + mv.to + (mv.promotion || "")));
      const valid = cands.filter(([u]) => legal.has(u));
      if (!valid.length) return null;
      const total = valid.reduce((s, [, w]) => s + w, 0);
      let r = Math.random() * total;
      let chosen = valid[0][0];
      for (const [u, w] of valid) {
        r -= w;
        if (r <= 0) { chosen = u; break; }
      }
      const ordered = [chosen, ...valid.map(([u]) => u).filter((u) => u !== chosen)].slice(0, Math.max(1, count || 1));
      return { bestMove: chosen, moves: ordered };
    } catch {
      return null;
    }
  }

  const heightObserver = new ResizeObserver(() => {
    if (!document.body.classList.contains("collapsed")) {
      sendToHost("PANEL_HEIGHT", { height: m.panel.scrollHeight + 4 });
    }
  });
  heightObserver.observe(document.body);

  applySavedSettings();
  refreshAllText();
  m.editionVersion.textContent = chrome.runtime.getManifest().version;
  switchTab("engines");
  if (savedPanelPosition) sendToHost("SET_PANEL_POSITION", { position: savedPanelPosition });
  syncVisualsUi(true);
  applyCollapsedState(false, true);
  sendToHost("READY");
  sendToHost("SET_HOTKEY", { enabled: m.visualsHotkey?.checked !== false });
  if (m.capsWindowToggle?.checked) {
    sendToHost("CAPS2_SET_VISIBLE", { visible: true, position: savedCapsPosition, state: getCapsStateSnapshot() });
  }
  initEngines();
  setTimeout(() => {
    try {
      globalThis.__angchessGambitBook?.ensureCompiled?.(Chess);
      loadRepertoireFromStorage();
    } catch {}
  }, 40);
})();

/*! Bundled license information:

chess.js/dist/esm/chess.js:
  (**
   * @license
   * Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
   * All rights reserved.
   *
   * Redistribution and use in source and binary forms, with or without
   * modification, are permitted provided that the following conditions are met:
   *
   * 1. Redistributions of source code must retain the above copyright notice,
   *    this list of conditions and the following disclaimer.
   * 2. Redistributions in binary form must reproduce the above copyright notice,
   *    this list of conditions and the following disclaimer in the documentation
   *    and/or other materials provided with the distribution.
   *
   * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
   * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
   * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
   * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
   * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
   * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
   * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
   * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
   * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
   * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
   * POSSIBILITY OF SUCH DAMAGE.
   *)
*/
