(()=>{function Vt(i){return i!==null?{comment:i,variations:[]}:{variations:[]}}function $t(i,t,e,x,s){let n={move:i,variations:s};return t&&(n.suffix=t),e&&(n.nag=e),x!==null&&(n.comment=x),n}function Ft(...i){let[t,...e]=i,x=t;for(let s of e)s!==null&&(x.variations=[s,...s.variations],s.variations=[],x=s);return t}function Zt(i,t){if(t.marker&&t.marker.comment){let e=t.root;for(;;){let x=e.variations[0];if(!x){e.comment=t.marker.comment;break}e=x}}return{headers:i,root:t.root,result:(t.marker&&t.marker.result)??void 0}}function Xt(i,t){function e(){this.constructor=i}e.prototype=t.prototype,i.prototype=new e}function be(i,t,e,x){var s=Error.call(this,i);return Object.setPrototypeOf&&Object.setPrototypeOf(s,be.prototype),s.expected=t,s.found=e,s.location=x,s.name="SyntaxError",s}Xt(be,Error);function it(i,t,e){return e=e||" ",i.length>t?i:(t-=i.length,e+=e.repeat(t),i+e.slice(0,t))}be.prototype.format=function(i){var t="Error: "+this.message;if(this.location){var e=null,x;for(x=0;x<i.length;x++)if(i[x].source===this.location.source){e=i[x].text.split(/\r\n|\n|\r/g);break}var s=this.location.start,n=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(s):s,a=this.location.source+":"+n.line+":"+n.column;if(e){var o=this.location.end,f=it("",n.line.toString().length," "),d=e[s.line-1],g=s.line===o.line?o.column:d.length+1,C=g-s.column||1;t+=`
 --> `+a+`
`+f+` |
`+n.line+" | "+d+`
`+f+" | "+it("",s.column-1," ")+it("",C,"^")}else t+=`
 at `+a}return t};be.buildMessage=function(i,t){var e={literal:function(d){return'"'+s(d.text)+'"'},class:function(d){var g=d.parts.map(function(C){return Array.isArray(C)?n(C[0])+"-"+n(C[1]):n(C)});return"["+(d.inverted?"^":"")+g.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(d){return d.description}};function x(d){return d.charCodeAt(0).toString(16).toUpperCase()}function s(d){return d.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(g){return"\\x0"+x(g)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(g){return"\\x"+x(g)})}function n(d){return d.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(g){return"\\x0"+x(g)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(g){return"\\x"+x(g)})}function a(d){return e[d.type](d)}function o(d){var g=d.map(a),C,b;if(g.sort(),g.length>0){for(C=1,b=1;C<g.length;C++)g[C-1]!==g[C]&&(g[b]=g[C],b++);g.length=b}switch(g.length){case 1:return g[0];case 2:return g[0]+" or "+g[1];default:return g.slice(0,-1).join(", ")+", or "+g[g.length-1]}}function f(d){return d?'"'+s(d)+'"':"end of input"}return"Expected "+o(i)+" but "+f(t)+" found."};function Jt(i,t){t=t!==void 0?t:{};var e={},x=t.grammarSource,s={pgn:N},n=N,a="[",o='"',f="]",d=".",g="O-O-O",C="O-O",b="0-0-0",y="0-0",m="$",M="{",S="}",T=";",d0="(",g0=")",Ne="1-0",S0="0-1",D0="1/2-1/2",ye="*",F0=/^[a-zA-Z]/,Pe=/^[^"]/,oe=/^[0-9]/,Ge=/^[.]/,Te=/^[a-zA-Z1-8\-=]/,N0=/^[+#]/,ae=/^[!?]/,P0=/^[^}]/,me=/^[^\r\n]/,v=/^[ \t\r\n]/,p=r0("tag pair"),_=K("[",!1),I=K('"',!1),E=K("]",!1),z=r0("tag name"),P=X([["a","z"],["A","Z"]],!1,!1),Z=r0("tag value"),U=X(['"'],!0,!1),b0=r0("move number"),n0=X([["0","9"]],!1,!1),j=K(".",!1),R=X(["."],!1,!1),G0=r0("standard algebraic notation"),k0=K("O-O-O",!1),p0=K("O-O",!1),a0=K("0-0-0",!1),_0=K("0-0",!1),y0=X([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),ve=X(["+","#"],!1,!1),ce=r0("suffix annotation"),Z0=X(["!","?"],!1,!1),fe=r0("NAG"),Ee=K("$",!1),T0=r0("brace comment"),O=K("{",!1),E0=X(["}"],!0,!1),nt=K("}",!1),m0=r0("rest of line comment"),He=K(";",!1),ue=X(["\r",`
`],!0,!1),v0=r0("variation"),C0=K("(",!1),qe=K(")",!1),Ce=r0("game termination marker"),X0=K("1-0",!1),we=K("0-1",!1),Me=K("1/2-1/2",!1),le=K("*",!1),J0=r0("whitespace"),he=X([" ","	","\r",`
`],!1,!1),We=function(c,l){return Zt(c,l)},Q0=function(c){return Object.fromEntries(c)},ee=function(c,l){return[c,l]},de=function(c,l){return{root:c,marker:l}},te=function(c,l){return Ft(Vt(c),...l.flat())},B0=function(c,l,h,B,A){return $t(c,l,h,B,A)},A0=function(c){return c},Oe=function(c){return c.replace(/[\r\n]+/g," ")},H0=function(c){return c.trim()},xe=function(c){return c},r=function(c,l){return{result:c,comment:l}},u=t.peg$currPos|0,f0=[{line:1,column:1}],e0=u,w0=t.peg$maxFailExpected||[],w=t.peg$silentFails|0,c0;if(t.startRule){if(!(t.startRule in s))throw new Error(`Can't start parsing from rule "`+t.startRule+'".');n=s[t.startRule]}function K(c,l){return{type:"literal",text:c,ignoreCase:l}}function X(c,l,h){return{type:"class",parts:c,inverted:l,ignoreCase:h}}function M0(){return{type:"end"}}function r0(c){return{type:"other",description:c}}function Ie(c){var l=f0[c],h;if(l)return l;if(c>=f0.length)h=f0.length-1;else for(h=c;!f0[--h];);for(l=f0[h],l={line:l.line,column:l.column};h<c;)i.charCodeAt(h)===10?(l.line++,l.column=1):l.column++,h++;return f0[c]=l,l}function I0(c,l,h){var B=Ie(c),A=Ie(l),W={source:x,start:{offset:c,line:B.line,column:B.column},end:{offset:l,line:A.line,column:A.column}};return W}function L(c){u<e0||(u>e0&&(e0=u,w0=[]),w0.push(c))}function H(c,l,h){return new be(be.buildMessage(c,l),c,l,h)}function N(){var c,l,h;return c=u,l=Y(),h=ze(),c=We(l,h),c}function Y(){var c,l,h;for(c=u,l=[],h=q();h!==e;)l.push(h),h=q();return h=s0(),c=Q0(l),c}function q(){var c,l,h,B,A,W,ne;return w++,c=u,s0(),i.charCodeAt(u)===91?(l=a,u++):(l=e,w===0&&L(_)),l!==e?(s0(),h=z0(),h!==e?(s0(),i.charCodeAt(u)===34?(B=o,u++):(B=e,w===0&&L(I)),B!==e?(A=i0(),i.charCodeAt(u)===34?(W=o,u++):(W=e,w===0&&L(I)),W!==e?(s0(),i.charCodeAt(u)===93?(ne=f,u++):(ne=e,w===0&&L(E)),ne!==e?c=ee(h,A):(u=c,c=e)):(u=c,c=e)):(u=c,c=e)):(u=c,c=e)):(u=c,c=e),w--,c===e&&w===0&&L(p),c}function z0(){var c,l,h;if(w++,c=u,l=[],h=i.charAt(u),F0.test(h)?u++:(h=e,w===0&&L(P)),h!==e)for(;h!==e;)l.push(h),h=i.charAt(u),F0.test(h)?u++:(h=e,w===0&&L(P));else l=e;return l!==e?c=i.substring(c,u):c=l,w--,c===e&&(l=e,w===0&&L(z)),c}function i0(){var c,l,h;for(w++,c=u,l=[],h=i.charAt(u),Pe.test(h)?u++:(h=e,w===0&&L(U));h!==e;)l.push(h),h=i.charAt(u),Pe.test(h)?u++:(h=e,w===0&&L(U));return c=i.substring(c,u),w--,l=e,w===0&&L(Z),c}function ze(){var c,l,h;return c=u,l=Re(),s0(),h=Ut(),h===e&&(h=null),s0(),c=de(l,h),c}function Re(){var c,l,h,B;for(c=u,l=rt(),l===e&&(l=null),h=[],B=vt();B!==e;)h.push(B),B=vt();return c=te(l,h),c}function vt(){var c,l,h,B,A,W,ne,Ke;if(c=u,s0(),Ot(),s0(),l=Rt(),l!==e){for(h=Kt(),h===e&&(h=null),B=[],A=Ct();A!==e;)B.push(A),A=Ct();for(A=s0(),W=rt(),W===e&&(W=null),ne=[],Ke=wt();Ke!==e;)ne.push(Ke),Ke=wt();c=B0(l,h,B,W,ne)}else u=c,c=e;return c}function Ot(){var c,l,h,B,A,W;for(w++,c=u,l=[],h=i.charAt(u),oe.test(h)?u++:(h=e,w===0&&L(n0));h!==e;)l.push(h),h=i.charAt(u),oe.test(h)?u++:(h=e,w===0&&L(n0));if(i.charCodeAt(u)===46?(h=d,u++):(h=e,w===0&&L(j)),h!==e){for(B=s0(),A=[],W=i.charAt(u),Ge.test(W)?u++:(W=e,w===0&&L(R));W!==e;)A.push(W),W=i.charAt(u),Ge.test(W)?u++:(W=e,w===0&&L(R));l=[l,h,B,A],c=l}else u=c,c=e;return w--,c===e&&(l=e,w===0&&L(b0)),c}function Rt(){var c,l,h,B,A,W;if(w++,c=u,l=u,i.substr(u,5)===g?(h=g,u+=5):(h=e,w===0&&L(k0)),h===e&&(i.substr(u,3)===C?(h=C,u+=3):(h=e,w===0&&L(p0)),h===e&&(i.substr(u,5)===b?(h=b,u+=5):(h=e,w===0&&L(a0)),h===e&&(i.substr(u,3)===y?(h=y,u+=3):(h=e,w===0&&L(_0)),h===e))))if(h=u,B=i.charAt(u),F0.test(B)?u++:(B=e,w===0&&L(P)),B!==e){if(A=[],W=i.charAt(u),Te.test(W)?u++:(W=e,w===0&&L(y0)),W!==e)for(;W!==e;)A.push(W),W=i.charAt(u),Te.test(W)?u++:(W=e,w===0&&L(y0));else A=e;A!==e?(B=[B,A],h=B):(u=h,h=e)}else u=h,h=e;return h!==e?(B=i.charAt(u),N0.test(B)?u++:(B=e,w===0&&L(ve)),B===e&&(B=null),h=[h,B],l=h):(u=l,l=e),l!==e?c=i.substring(c,u):c=l,w--,c===e&&(l=e,w===0&&L(G0)),c}function Kt(){var c,l,h;for(w++,c=u,l=[],h=i.charAt(u),ae.test(h)?u++:(h=e,w===0&&L(Z0));h!==e;)l.push(h),l.length>=2?h=e:(h=i.charAt(u),ae.test(h)?u++:(h=e,w===0&&L(Z0)));return l.length<1?(u=c,c=e):c=l,w--,c===e&&(l=e,w===0&&L(ce)),c}function Ct(){var c,l,h,B,A;if(w++,c=u,s0(),i.charCodeAt(u)===36?(l=m,u++):(l=e,w===0&&L(Ee)),l!==e){if(h=u,B=[],A=i.charAt(u),oe.test(A)?u++:(A=e,w===0&&L(n0)),A!==e)for(;A!==e;)B.push(A),A=i.charAt(u),oe.test(A)?u++:(A=e,w===0&&L(n0));else B=e;B!==e?h=i.substring(h,u):h=B,h!==e?c=A0(h):(u=c,c=e)}else u=c,c=e;return w--,c===e&&w===0&&L(fe),c}function rt(){var c;return c=jt(),c===e&&(c=Yt()),c}function jt(){var c,l,h,B,A;if(w++,c=u,i.charCodeAt(u)===123?(l=M,u++):(l=e,w===0&&L(O)),l!==e){for(h=u,B=[],A=i.charAt(u),P0.test(A)?u++:(A=e,w===0&&L(E0));A!==e;)B.push(A),A=i.charAt(u),P0.test(A)?u++:(A=e,w===0&&L(E0));h=i.substring(h,u),i.charCodeAt(u)===125?(B=S,u++):(B=e,w===0&&L(nt)),B!==e?c=Oe(h):(u=c,c=e)}else u=c,c=e;return w--,c===e&&(l=e,w===0&&L(T0)),c}function Yt(){var c,l,h,B,A;if(w++,c=u,i.charCodeAt(u)===59?(l=T,u++):(l=e,w===0&&L(He)),l!==e){for(h=u,B=[],A=i.charAt(u),me.test(A)?u++:(A=e,w===0&&L(ue));A!==e;)B.push(A),A=i.charAt(u),me.test(A)?u++:(A=e,w===0&&L(ue));h=i.substring(h,u),c=H0(h)}else u=c,c=e;return w--,c===e&&(l=e,w===0&&L(m0)),c}function wt(){var c,l,h,B;return w++,c=u,s0(),i.charCodeAt(u)===40?(l=d0,u++):(l=e,w===0&&L(C0)),l!==e?(h=Re(),h!==e?(s0(),i.charCodeAt(u)===41?(B=g0,u++):(B=e,w===0&&L(qe)),B!==e?c=xe(h):(u=c,c=e)):(u=c,c=e)):(u=c,c=e),w--,c===e&&w===0&&L(v0),c}function Ut(){var c,l,h;return w++,c=u,i.substr(u,3)===Ne?(l=Ne,u+=3):(l=e,w===0&&L(X0)),l===e&&(i.substr(u,3)===S0?(l=S0,u+=3):(l=e,w===0&&L(we)),l===e&&(i.substr(u,7)===D0?(l=D0,u+=7):(l=e,w===0&&L(Me)),l===e&&(i.charCodeAt(u)===42?(l=ye,u++):(l=e,w===0&&L(le))))),l!==e?(s0(),h=rt(),h===e&&(h=null),c=r(l,h)):(u=c,c=e),w--,c===e&&(l=e,w===0&&L(Ce)),c}function s0(){var c,l;for(w++,c=[],l=i.charAt(u),v.test(l)?u++:(l=e,w===0&&L(he));l!==e;)c.push(l),l=i.charAt(u),v.test(l)?u++:(l=e,w===0&&L(he));return w--,l=e,w===0&&L(J0),c}if(c0=n(),t.peg$library)return{peg$result:c0,peg$currPos:u,peg$FAILED:e,peg$maxFailExpected:w0,peg$maxFailPos:e0};if(c0!==e&&u===i.length)return c0;throw c0!==e&&u<i.length&&L(M0()),H(w0,e0<i.length?i.charAt(e0):null,e0<i.length?I0(e0,e0+1):I0(e0,e0))}var Ye=0xffffffffffffffffn;function st(i,t){return(i<<t|i>>64n-t)&0xffffffffffffffffn}function Mt(i,t){return i*t&Ye}function Qt(i){return function(){let t=BigInt(i&Ye),e=BigInt(i>>64n&Ye),x=Mt(st(Mt(t,5n),7n),9n);return e^=t,t=(st(t,24n)^e^e<<16n)&Ye,e=st(e,37n),i=e<<64n|t,x}}var Ve=Qt(0xa187eb39cdcaed8f31c4b365b102e01en),ex=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>Ve()))),tx=Array.from({length:8},()=>Ve()),xx=Array.from({length:16},()=>Ve()),ot=Ve(),t0="w",u0="b",V="p",lt="n",Ue="b",Se="r",O0="q",$="k",at="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",ge=class{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(t,e){let{color:x,piece:s,from:n,to:a,flags:o,captured:f,promotion:d}=e,g=J(n),C=J(a);this.color=x,this.piece=s,this.from=g,this.to=C,this.san=t._moveToSan(e,t._moves({legal:!0})),this.lan=g+C,this.before=t.fen(),t._makeMove(e),this.after=t.fen(),t._undoMove(),this.flags="";for(let b in G)G[b]&o&&(this.flags+=re[b]);f&&(this.captured=f),d&&(this.promotion=d,this.lan+=d)}isCapture(){return this.flags.indexOf(re.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(re.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(re.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(re.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(re.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(re.BIG_PAWN)>-1}},Q=-1,re={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"};var G={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},ht={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},nx={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},rx={...ht,...nx},D={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},ct={b:[16,32,17,15],w:[-16,-32,-17,-15]},It={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},ix=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],sx=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],ox={p:1,n:2,b:4,r:8,q:16,k:32},ax="pnbrqkPNBRQK",zt=[lt,Ue,Se,O0],cx=7,fx=6,ux=1,lx=0,je={[$]:G.KSIDE_CASTLE,[O0]:G.QSIDE_CASTLE},q0={w:[{square:D.a1,flag:G.QSIDE_CASTLE},{square:D.h1,flag:G.KSIDE_CASTLE}],b:[{square:D.a8,flag:G.QSIDE_CASTLE},{square:D.h8,flag:G.KSIDE_CASTLE}]},hx={b:ux,w:fx},ft="--";function ie(i){return i>>4}function ke(i){return i&15}function St(i){return"0123456789".indexOf(i)!==-1}function J(i){let t=ke(i),e=ie(i);return"abcdefgh".substring(t,t+1)+"87654321".substring(e,e+1)}function Le(i){return i===t0?u0:t0}function dx(i){let t=i.split(/\s+/);if(t.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let e=parseInt(t[5],10);if(isNaN(e)||e<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let x=parseInt(t[4],10);if(isNaN(x)||x<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(t[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(t[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(t[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let s=t[0].split("/");if(s.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let a=0;a<s.length;a++){let o=0,f=!1;for(let d=0;d<s[a].length;d++)if(St(s[a][d])){if(f)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};o+=parseInt(s[a][d],10),f=!0}else{if(!/^[prnbqkPRNBQK]$/.test(s[a][d]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};o+=1,f=!1}if(o!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(t[3][1]=="3"&&t[1]=="w"||t[3][1]=="6"&&t[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let n=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:a,regex:o}of n){if(!o.test(t[0]))return{ok:!1,error:`Invalid FEN: missing ${a} king`};if((t[0].match(o)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${a} kings`}}return Array.from(s[0]+s[7]).some(a=>a.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function gx(i,t){let e=i.from,x=i.to,s=i.piece,n=0,a=0,o=0;for(let f=0,d=t.length;f<d;f++){let g=t[f].from,C=t[f].to,b=t[f].piece;s===b&&e!==g&&x===C&&(n++,ie(e)===ie(g)&&a++,ke(e)===ke(g)&&o++)}return n>0?a>0&&o>0?J(e):o>0?J(e).charAt(1):J(e).charAt(0):""}function W0(i,t,e,x,s,n=void 0,a=G.NORMAL){let o=ie(x);if(s===V&&(o===cx||o===lx))for(let f=0;f<zt.length;f++){let d=zt[f];i.push({color:t,from:e,to:x,piece:s,captured:n,promotion:d,flags:a|G.PROMOTION})}else i.push({color:t,from:e,to:x,piece:s,captured:n,flags:a})}function Lt(i){let t=i.charAt(0);return t>="a"&&t<="h"?i.match(/[a-h]\d.*[a-h]\d/)?void 0:V:(t=t.toLowerCase(),t==="o"?$:t)}function ut(i){return i.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var _e=class{_board=new Array(128);_turn=t0;_header={};_kings={w:Q,b:Q};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(t=at,{skipValidation:e=!1}={}){this.load(t,{skipValidation:e})}clear({preserveHeaders:t=!1}={}){this._board=new Array(128),this._kings={w:Q,b:Q},this._turn=t0,this._castling={w:0,b:0},this._epSquare=Q,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=t?this._header:{...rx},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(t,{skipValidation:e=!1,preserveHeaders:x=!1}={}){let s=t.split(/\s+/);if(s.length>=2&&s.length<6){let o=["-","-","0","1"];t=s.concat(o.slice(-(6-s.length))).join(" ")}if(s=t.split(/\s+/),!e){let{ok:o,error:f}=dx(t);if(!o)throw new Error(f)}let n=s[0],a=0;this.clear({preserveHeaders:x});for(let o=0;o<n.length;o++){let f=n.charAt(o);if(f==="/")a+=8;else if(St(f))a+=parseInt(f,10);else{let d=f<"a"?t0:u0;this._put({type:f.toLowerCase(),color:d},J(a)),a++}}this._turn=s[1],s[2].indexOf("K")>-1&&(this._castling.w|=G.KSIDE_CASTLE),s[2].indexOf("Q")>-1&&(this._castling.w|=G.QSIDE_CASTLE),s[2].indexOf("k")>-1&&(this._castling.b|=G.KSIDE_CASTLE),s[2].indexOf("q")>-1&&(this._castling.b|=G.QSIDE_CASTLE),this._epSquare=s[3]==="-"?Q:D[s[3]],this._halfMoves=parseInt(s[4],10),this._moveNumber=parseInt(s[5],10),this._hash=this._computeHash(),this._updateSetup(t),this._incPositionCount()}fen({forceEnpassantSquare:t=!1}={}){let e=0,x="";for(let a=D.a8;a<=D.h1;a++){if(this._board[a]){e>0&&(x+=e,e=0);let{color:o,type:f}=this._board[a];x+=o===t0?f.toUpperCase():f.toLowerCase()}else e++;a+1&136&&(e>0&&(x+=e),a!==D.h1&&(x+="/"),e=0,a+=8)}let s="";this._castling[t0]&G.KSIDE_CASTLE&&(s+="K"),this._castling[t0]&G.QSIDE_CASTLE&&(s+="Q"),this._castling[u0]&G.KSIDE_CASTLE&&(s+="k"),this._castling[u0]&G.QSIDE_CASTLE&&(s+="q"),s=s||"-";let n="-";if(this._epSquare!==Q)if(t)n=J(this._epSquare);else{let a=this._epSquare+(this._turn===t0?16:-16),o=[a+1,a-1];for(let f of o){if(f&136)continue;let d=this._turn;if(this._board[f]?.color===d&&this._board[f]?.type===V){this._makeMove({color:d,from:f,to:this._epSquare,piece:V,captured:V,flags:G.EP_CAPTURE});let g=!this._isKingAttacked(d);if(this._undoMove(),g){n=J(this._epSquare);break}}}}return[x,this._turn,s,n,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(t){if(!this._board[t])return 0n;let{color:e,type:x}=this._board[t],s={w:0,b:1}[e],n={p:0,n:1,b:2,r:3,q:4,k:5}[x];return ex[s][n][t]}_epKey(){return this._epSquare===Q?0n:tx[this._epSquare&7]}_castlingKey(){let t=this._castling.w>>5|this._castling.b>>3;return xx[t]}_computeHash(){let t=0n;for(let e=D.a8;e<=D.h1;e++){if(e&136){e+=7;continue}this._board[e]&&(t^=this._pieceKey(e))}return t^=this._epKey(),t^=this._castlingKey(),this._turn==="b"&&(t^=ot),t}_updateSetup(t){this._history.length>0||(t!==at?(this._header.SetUp="1",this._header.FEN=t):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(at)}get(t){return this._board[D[t]]}findPiece(t){let e=[];for(let x=D.a8;x<=D.h1;x++){if(x&136){x+=7;continue}!this._board[x]||this._board[x]?.color!==t.color||this._board[x].color===t.color&&this._board[x].type===t.type&&e.push(J(x))}return e}put({type:t,color:e},x){return this._put({type:t,color:e},x)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(t,e){this._hash^=this._pieceKey(t),this._board[t]=e,this._hash^=this._pieceKey(t)}_put({type:t,color:e},x){if(ax.indexOf(t.toLowerCase())===-1||!(x in D))return!1;let s=D[x];if(t==$&&!(this._kings[e]==Q||this._kings[e]==s))return!1;let n=this._board[s];return n&&n.type===$&&(this._kings[n.color]=Q),this._set(s,{type:t,color:e}),t===$&&(this._kings[e]=s),!0}_clear(t){this._hash^=this._pieceKey(t),delete this._board[t]}remove(t){let e=this.get(t);return this._clear(D[t]),e&&e.type===$&&(this._kings[e.color]=Q),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),e}_updateCastlingRights(){this._hash^=this._castlingKey();let t=this._board[D.e1]?.type===$&&this._board[D.e1]?.color===t0,e=this._board[D.e8]?.type===$&&this._board[D.e8]?.color===u0;(!t||this._board[D.a1]?.type!==Se||this._board[D.a1]?.color!==t0)&&(this._castling.w&=-65),(!t||this._board[D.h1]?.type!==Se||this._board[D.h1]?.color!==t0)&&(this._castling.w&=-33),(!e||this._board[D.a8]?.type!==Se||this._board[D.a8]?.color!==u0)&&(this._castling.b&=-65),(!e||this._board[D.h8]?.type!==Se||this._board[D.h8]?.color!==u0)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===Q)return;let t=this._epSquare+(this._turn===t0?-16:16),e=this._epSquare+(this._turn===t0?16:-16),x=[e+1,e-1];if(this._board[t]!==null||this._board[this._epSquare]!==null||this._board[e]?.color!==Le(this._turn)||this._board[e]?.type!==V){this._hash^=this._epKey(),this._epSquare=Q;return}let s=n=>!(n&136)&&this._board[n]?.color===this._turn&&this._board[n]?.type===V;x.some(s)||(this._hash^=this._epKey(),this._epSquare=Q)}_attacked(t,e,x){let s=[];for(let n=D.a8;n<=D.h1;n++){if(n&136){n+=7;continue}if(this._board[n]===void 0||this._board[n].color!==t)continue;let a=this._board[n],o=n-e;if(o===0)continue;let f=o+119;if(ix[f]&ox[a.type]){if(a.type===V){if(o>0&&a.color===t0||o<=0&&a.color===u0)if(x)s.push(J(n));else return!0;continue}if(a.type==="n"||a.type==="k")if(x){s.push(J(n));continue}else return!0;let d=sx[f],g=n+d,C=!1;for(;g!==e;){if(this._board[g]!=null){C=!0;break}g+=d}if(!C)if(x){s.push(J(n));continue}else return!0}}return x?s:!1}attackers(t,e){return e?this._attacked(e,D[t],!0):this._attacked(this._turn,D[t],!0)}_isKingAttacked(t){let e=this._kings[t];return e===-1?!1:this._attacked(Le(t),e)}hash(){return this._hash.toString(16)}isAttacked(t,e){return this._attacked(e,D[t])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let t={b:0,n:0,r:0,q:0,k:0,p:0},e=[],x=0,s=0;for(let n=D.a8;n<=D.h1;n++){if(s=(s+1)%2,n&136){n+=7;continue}let a=this._board[n];a&&(t[a.type]=a.type in t?t[a.type]+1:1,a.type===Ue&&e.push(s),x++)}if(x===2)return!0;if(x===3&&(t[Ue]===1||t[lt]===1))return!0;if(x===t[Ue]+2){let n=0,a=e.length;for(let o=0;o<a;o++)n+=e[o];if(n===0||n===a)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:t=!1,square:e=void 0,piece:x=void 0}={}){let s=this._moves({square:e,piece:x});return t?s.map(n=>new ge(this,n)):s.map(n=>this._moveToSan(n,s))}_moves({legal:t=!0,piece:e=void 0,square:x=void 0}={}){let s=x?x.toLowerCase():void 0,n=e?.toLowerCase(),a=[],o=this._turn,f=Le(o),d=D.a8,g=D.h1,C=!1;if(s)if(s in D)d=g=D[s],C=!0;else return[];for(let y=d;y<=g;y++){if(y&136){y+=7;continue}if(!this._board[y]||this._board[y].color===f)continue;let{type:m}=this._board[y],M;if(m===V){if(n&&n!==m)continue;M=y+ct[o][0],this._board[M]||(W0(a,o,y,M,V),M=y+ct[o][1],hx[o]===ie(y)&&!this._board[M]&&W0(a,o,y,M,V,void 0,G.BIG_PAWN));for(let S=2;S<4;S++)M=y+ct[o][S],!(M&136)&&(this._board[M]?.color===f?W0(a,o,y,M,V,this._board[M].type,G.CAPTURE):M===this._epSquare&&W0(a,o,y,M,V,V,G.EP_CAPTURE))}else{if(n&&n!==m)continue;for(let S=0,T=It[m].length;S<T;S++){let d0=It[m][S];for(M=y;M+=d0,!(M&136);){if(!this._board[M])W0(a,o,y,M,m);else{if(this._board[M].color===o)break;W0(a,o,y,M,m,this._board[M].type,G.CAPTURE);break}if(m===lt||m===$)break}}}}if((n===void 0||n===$)&&(!C||g===this._kings[o])){if(this._castling[o]&G.KSIDE_CASTLE){let y=this._kings[o],m=y+2;!this._board[y+1]&&!this._board[m]&&!this._attacked(f,this._kings[o])&&!this._attacked(f,y+1)&&!this._attacked(f,m)&&W0(a,o,this._kings[o],m,$,void 0,G.KSIDE_CASTLE)}if(this._castling[o]&G.QSIDE_CASTLE){let y=this._kings[o],m=y-2;!this._board[y-1]&&!this._board[y-2]&&!this._board[y-3]&&!this._attacked(f,this._kings[o])&&!this._attacked(f,y-1)&&!this._attacked(f,m)&&W0(a,o,this._kings[o],m,$,void 0,G.QSIDE_CASTLE)}}if(!t||this._kings[o]===-1)return a;let b=[];for(let y=0,m=a.length;y<m;y++)this._makeMove(a[y]),this._isKingAttacked(o)||b.push(a[y]),this._undoMove();return b}move(t,{strict:e=!1}={}){let x=null;if(typeof t=="string")x=this._moveFromSan(t,e);else if(t===null)x=this._moveFromSan(ft,e);else if(typeof t=="object"){let n=this._moves();for(let a=0,o=n.length;a<o;a++)if(t.from===J(n[a].from)&&t.to===J(n[a].to)&&(!("promotion"in n[a])||t.promotion===n[a].promotion)){x=n[a];break}}if(!x)throw typeof t=="string"?new Error(`Invalid move: ${t}`):new Error(`Invalid move: ${JSON.stringify(t)}`);if(this.isCheck()&&x.flags&G.NULL_MOVE)throw new Error("Null move not allowed when in check");let s=new ge(this,x);return this._makeMove(x),this._incPositionCount(),s}_push(t){this._history.push({move:t,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(t,e){this._hash^=this._pieceKey(t),this._board[e]=this._board[t],delete this._board[t],this._hash^=this._pieceKey(e)}_makeMove(t){let e=this._turn,x=Le(e);if(this._push(t),t.flags&G.NULL_MOVE){e===u0&&this._moveNumber++,this._halfMoves++,this._turn=x,this._epSquare=Q;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),t.captured&&(this._hash^=this._pieceKey(t.to)),this._movePiece(t.from,t.to),t.flags&G.EP_CAPTURE&&(this._turn===u0?this._clear(t.to-16):this._clear(t.to+16)),t.promotion&&(this._clear(t.to),this._set(t.to,{type:t.promotion,color:e})),this._board[t.to].type===$){if(this._kings[e]=t.to,t.flags&G.KSIDE_CASTLE){let s=t.to-1,n=t.to+1;this._movePiece(n,s)}else if(t.flags&G.QSIDE_CASTLE){let s=t.to+1,n=t.to-2;this._movePiece(n,s)}this._castling[e]=0}if(this._castling[e]){for(let s=0,n=q0[e].length;s<n;s++)if(t.from===q0[e][s].square&&this._castling[e]&q0[e][s].flag){this._castling[e]^=q0[e][s].flag;break}}if(this._castling[x]){for(let s=0,n=q0[x].length;s<n;s++)if(t.to===q0[x][s].square&&this._castling[x]&q0[x][s].flag){this._castling[x]^=q0[x][s].flag;break}}if(this._hash^=this._castlingKey(),t.flags&G.BIG_PAWN){let s;e===u0?s=t.to-16:s=t.to+16,!(t.to-1&136)&&this._board[t.to-1]?.type===V&&this._board[t.to-1]?.color===x||!(t.to+1&136)&&this._board[t.to+1]?.type===V&&this._board[t.to+1]?.color===x?(this._epSquare=s,this._hash^=this._epKey()):this._epSquare=Q}else this._epSquare=Q;t.piece===V?this._halfMoves=0:t.flags&(G.CAPTURE|G.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,e===u0&&this._moveNumber++,this._turn=x,this._hash^=ot}undo(){let t=this._hash,e=this._undoMove();if(e){let x=new ge(this,e);return this._decPositionCount(t),x}return null}_undoMove(){let t=this._history.pop();if(t===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let e=t.move;this._kings=t.kings,this._turn=t.turn,this._castling=t.castling,this._epSquare=t.epSquare,this._halfMoves=t.halfMoves,this._moveNumber=t.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=ot;let x=this._turn,s=Le(x);if(e.flags&G.NULL_MOVE)return e;if(this._movePiece(e.to,e.from),e.piece&&(this._clear(e.from),this._set(e.from,{type:e.piece,color:x})),e.captured)if(e.flags&G.EP_CAPTURE){let n;x===u0?n=e.to-16:n=e.to+16,this._set(n,{type:V,color:s})}else this._set(e.to,{type:e.captured,color:s});if(e.flags&(G.KSIDE_CASTLE|G.QSIDE_CASTLE)){let n,a;e.flags&G.KSIDE_CASTLE?(n=e.to+1,a=e.to-1):(n=e.to-2,a=e.to+1),this._movePiece(a,n)}return e}pgn({newline:t=`
`,maxWidth:e=0}={}){let x=[],s=!1;for(let b in this._header)this._header[b]&&x.push(`[${b} "${this._header[b]}"]`+t),s=!0;s&&this._history.length&&x.push(t);let n=b=>{let y=this._comments[this.fen()];if(typeof y<"u"){let m=b.length>0?" ":"";b=`${b}${m}{${y}}`}return b},a=[];for(;this._history.length>0;)a.push(this._undoMove());let o=[],f="";for(a.length===0&&o.push(n(""));a.length>0;){f=n(f);let b=a.pop();if(!b)break;if(!this._history.length&&b.color==="b"){let y=`${this._moveNumber}. ...`;f=f?`${f} ${y}`:y}else b.color==="w"&&(f.length&&o.push(f),f=this._moveNumber+".");f=f+" "+this._moveToSan(b,this._moves({legal:!0})),this._makeMove(b)}if(f.length&&o.push(n(f)),o.push(this._header.Result||"*"),e===0)return x.join("")+o.join(" ");let d=function(){return x.length>0&&x[x.length-1]===" "?(x.pop(),!0):!1},g=function(b,y){for(let m of y.split(" "))if(m){if(b+m.length>e){for(;d();)b--;x.push(t),b=0}x.push(m),b+=m.length,x.push(" "),b++}return d()&&b--,b},C=0;for(let b=0;b<o.length;b++){if(C+o[b].length>e&&o[b].includes("{")){C=g(C,o[b]);continue}C+o[b].length>e&&b!==0?(x[x.length-1]===" "&&x.pop(),x.push(t),C=0):b!==0&&(x.push(" "),C++),x.push(o[b]),C+=o[b].length}return x.join("")}header(...t){for(let e=0;e<t.length;e+=2)typeof t[e]=="string"&&typeof t[e+1]=="string"&&(this._header[t[e]]=t[e+1]);return this._header}setHeader(t,e){return this._header[t]=e??ht[t]??null,this.getHeaders()}removeHeader(t){return t in this._header?(this._header[t]=ht[t]||null,!0):!1}getHeaders(){let t={};for(let[e,x]of Object.entries(this._header))x!==null&&(t[e]=x);return t}loadPgn(t,{strict:e=!1,newlineChar:x=`\r?
`}={}){x!==`\r?
`&&(t=t.replace(new RegExp(x,"g"),`
`));let s=Jt(t);this.reset();let n=s.headers,a="";for(let d in n)d.toLowerCase()==="fen"&&(a=n[d]),this.header(d,n[d]);if(!e)a&&this.load(a,{preserveHeaders:!0});else if(n.SetUp==="1"){if(!("FEN"in n))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(n.FEN,{preserveHeaders:!0})}let o=s.root;for(;o;){if(o.move){let d=this._moveFromSan(o.move,e);if(d==null)throw new Error(`Invalid move in PGN: ${o.move}`);this._makeMove(d),this._incPositionCount()}o.comment!==void 0&&(this._comments[this.fen()]=o.comment),o=o.variations[0]}let f=s.result;f&&Object.keys(this._header).length&&this._header.Result!==f&&this.setHeader("Result",f)}_moveToSan(t,e){let x="";if(t.flags&G.KSIDE_CASTLE)x="O-O";else if(t.flags&G.QSIDE_CASTLE)x="O-O-O";else{if(t.flags&G.NULL_MOVE)return ft;if(t.piece!==V){let s=gx(t,e);x+=t.piece.toUpperCase()+s}t.flags&(G.CAPTURE|G.EP_CAPTURE)&&(t.piece===V&&(x+=J(t.from)[0]),x+="x"),x+=J(t.to),t.promotion&&(x+="="+t.promotion.toUpperCase())}return this._makeMove(t),this.isCheck()&&(this.isCheckmate()?x+="#":x+="+"),this._undoMove(),x}_moveFromSan(t,e=!1){let x=ut(t);if(e||(x==="0-0"?x="O-O":x==="0-0-0"&&(x="O-O-O")),x==ft)return{color:this._turn,from:0,to:0,piece:"k",flags:G.NULL_MOVE};let s=Lt(x),n=this._moves({legal:!0,piece:s});for(let b=0,y=n.length;b<y;b++)if(x===ut(this._moveToSan(n[b],n)))return n[b];if(e)return null;let a,o,f,d,g,C=!1;if(o=x.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),o?(a=o[1],f=o[2],d=o[3],g=o[4],f.length==1&&(C=!0)):(o=x.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),o&&(a=o[1],f=o[2],d=o[3],g=o[4],f.length==1&&(C=!0))),s=Lt(x),n=this._moves({legal:!0,piece:a||s}),!d)return null;for(let b=0,y=n.length;b<y;b++)if(f){if((!a||a.toLowerCase()==n[b].piece)&&D[f]==n[b].from&&D[d]==n[b].to&&(!g||g.toLowerCase()==n[b].promotion))return n[b];if(C){let m=J(n[b].from);if((!a||a.toLowerCase()==n[b].piece)&&D[d]==n[b].to&&(f==m[0]||f==m[1])&&(!g||g.toLowerCase()==n[b].promotion))return n[b]}}else if(x===ut(this._moveToSan(n[b],n)).replace("x",""))return n[b];return null}ascii(){let t=`   +------------------------+
`;for(let e=D.a8;e<=D.h1;e++){if(ke(e)===0&&(t+=" "+"87654321"[ie(e)]+" |"),this._board[e]){let x=this._board[e].type,n=this._board[e].color===t0?x.toUpperCase():x.toLowerCase();t+=" "+n+" "}else t+=" . ";e+1&136&&(t+=`|
`,e+=8)}return t+=`   +------------------------+
`,t+="     a  b  c  d  e  f  g  h",t}perft(t){let e=this._moves({legal:!1}),x=0,s=this._turn;for(let n=0,a=e.length;n<a;n++)this._makeMove(e[n]),this._isKingAttacked(s)||(t-1>0?x+=this.perft(t-1):x++),this._undoMove();return x}setTurn(t){return this._turn==t?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let t=[],e=[];for(let x=D.a8;x<=D.h1;x++)this._board[x]==null?e.push(null):e.push({square:J(x),type:this._board[x].type,color:this._board[x].color}),x+1&136&&(t.push(e),e=[],x+=8);return t}squareColor(t){if(t in D){let e=D[t];return(ie(e)+ke(e))%2===0?"light":"dark"}return null}history({verbose:t=!1}={}){let e=[],x=[];for(;this._history.length>0;)e.push(this._undoMove());for(;;){let s=e.pop();if(!s)break;t?x.push(new ge(this,s)):x.push(this._moveToSan(s,this._moves())),this._makeMove(s)}return x}_getPositionCount(t){return this._positionCount.get(t)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(t){let e=this._positionCount.get(t)??0;e===1?this._positionCount.delete(t):this._positionCount.set(t,e-1)}_pruneComments(){let t=[],e={},x=s=>{s in this._comments&&(e[s]=this._comments[s])};for(;this._history.length>0;)t.push(this._undoMove());for(x(this.fen());;){let s=t.pop();if(!s)break;this._makeMove(s),x(this.fen())}this._comments=e}getComment(){return this._comments[this.fen()]}setComment(t){this._comments[this.fen()]=t.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let t=this._comments[this.fen()];return delete this._comments[this.fen()],t}getComments(){return this._pruneComments(),Object.keys(this._comments).map(t=>({fen:t,comment:this._comments[t]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(t=>{let e=this._comments[t];return delete this._comments[t],{fen:t,comment:e}})}setCastlingRights(t,e){for(let s of[$,O0])e[s]!==void 0&&(e[s]?this._castling[t]|=je[s]:this._castling[t]&=~je[s]);this._updateCastlingRights();let x=this.getCastlingRights(t);return(e[$]===void 0||e[$]===x[$])&&(e[O0]===void 0||e[O0]===x[O0])}getCastlingRights(t){return{[$]:(this._castling[t]&je[$])!==0,[O0]:(this._castling[t]&je[O0])!==0}}moveNumber(){return this._moveNumber}};

  const Chess = _e;
  const CHANNEL = "angchess-assistant-v1";
  const FRAME_ID = "angchess-frame";
  const CAPS2_HOST_ID = "angchess-caps2-host";
  const CAPS2_SIZE = Object.freeze({ width: 296, height: 70 });
  const ARROW_HOST_CLASS = "angchess-arrow-host";

  const SITES = Object.freeze({
    chesscom: Object.freeze({
      id: "chess.com",
      hosts: ["chess.com", "www.chess.com"],
      boardSelectors: [
        "wc-chess-board",
        "chess-board",
        "#board-single",
        "#board-layout-main .board",
        ".board",
      ],
      moveSelectors: [
        "wc-simple-move-list .node",
        "wc-simple-move-list [data-node]",
        "wc-simple-move-list .node-highlight-content",
        "wc-horizontal-move-list .node",
        "wc-horizontal-move-list [data-node]",
        "wc-horizontal-move-list .node-highlight-content",
        ".horizontal-move-list-component .node",
        ".horizontal-move-list .node",
        ".move-list-component .node",
        ".move-list-component [data-node]",
        ".move-list-row [data-node]",
        ".vertical-move-list-component [data-node]",
        ".move-list [data-node]",
        ".move-list-row .node",
        ".vertical-move-list-component .node",
        "[data-test-element='move-list'] .node",
        "vertical-move-list .node",
        "vertical-move-list [data-node]",
        "vertical-move-list .move-node",
        ".move-list .move-node",
        "wc-simple-move .node",
        "wc-simple-move",
        "[data-ply] .node",
        "[data-ply]",
        ".main-line-ply",
        ".move-node",
      ],
      activeClockSelectors: [
        ".clock-component.clock-player-turn",
        ".clock-player-turn",
      ],
      promotionSelectors: Object.freeze({
        q: [
          ".promotion-window .piece.wq",
          ".promotion-window .piece.bq",
          ".promotion-piece.wq",
          ".promotion-piece.bq",
          "[data-piece='wq']",
          "[data-piece='bq']",
        ],
        r: [
          ".promotion-window .piece.wr",
          ".promotion-window .piece.br",
          ".promotion-piece.wr",
          ".promotion-piece.br",
          "[data-piece='wr']",
          "[data-piece='br']",
        ],
        b: [
          ".promotion-window .piece.wb",
          ".promotion-window .piece.bb",
          ".promotion-piece.wb",
          ".promotion-piece.bb",
          "[data-piece='wb']",
          "[data-piece='bb']",
        ],
        n: [
          ".promotion-window .piece.wn",
          ".promotion-window .piece.bn",
          ".promotion-piece.wn",
          ".promotion-piece.bn",
          "[data-piece='wn']",
          "[data-piece='bn']",
        ],
      }),
      pieceSelector: ".piece",
    }),
    lichess: Object.freeze({
      id: "lichess.org",
      hosts: ["lichess.org", "www.lichess.org"],
      boardSelectors: ["cg-board"],
      moveSelectors: [
        "l4x move",
        ".moves move",
        "kwdb",
        "[data-ply]",
      ],
      activeClockSelectors: [
        ".rclock.running",
        ".rclock.active",
      ],
      promotionSelectors: Object.freeze({
        q: ["#promotion-choice piece.queen", ".promotion-choice piece.queen"],
        r: ["#promotion-choice piece.rook", ".promotion-choice piece.rook"],
        b: ["#promotion-choice piece.bishop", ".promotion-choice piece.bishop"],
        n: ["#promotion-choice piece.knight", ".promotion-choice piece.knight"],
      }),
      pieceSelector: "piece:not(.ghost)",
    }),
  });

  const ARROW_STYLE = Object.freeze({
    colors: Object.freeze(["#d4af37", "#10b981", "#38bdf8", "#f59e0b"]),
    ranks: Object.freeze([
      Object.freeze({ color: "rgb", opacity: 0.98, widthRatio: 1, frameOpacity: 1, orbitSeconds: 1.45 }),
      Object.freeze({ color: "#10b981", opacity: 0.92, widthRatio: 0.78, frameOpacity: 0.92, orbitSeconds: 1.7 }),
      Object.freeze({ color: "#d4af37", opacity: 0.86, widthRatio: 0.7, frameOpacity: 0.88, orbitSeconds: 1.95 }),
      Object.freeze({ color: "#38bdf8", opacity: 0.8, widthRatio: 0.64, frameOpacity: 0.84, orbitSeconds: 2.2 }),
    ]),
    cycleSeconds: 2.4,
    shaftWidthRatio: 0.13,
    headLengthRatio: 0.46,
    headWidthRatio: 0.42,
    glowBlurRatio: 0.07,
    glowWidthMultiplier: 2.7,
    originRadiusRatio: 0.17,
    targetFrameInsetRatio: 0.065,
    targetFrameRadiusRatio: 0.13,
    targetFrameWidthRatio: 0.045,
    targetFrameGlowMultiplier: 2.8,
  });

  const BUBBLE_SIZE = Object.freeze({ width: 64, height: 66 });
  const EDGE_GAP = 10;

  function detectSite(hostname) {
    return Object.values(SITES).find((site) => site.hosts.includes(hostname)) ?? null;
  }

  function isValidUciMove(uci) {
    return /^[a-h][1-8][a-h][1-8][qrbn]?$/.test(uci ?? "");
  }

  function parseSquare(sq) {
    if (!/^[a-h][1-8]$/.test(sq ?? "")) return null;
    return {
      file: sq.charCodeAt(0) - 97,
      rank: Number(sq[1]) - 1,
    };
  }

  function toBoardCoords(sq, flipped) {
    const parsed = parseSquare(sq);
    if (!parsed) return null;
    return {
      file: flipped ? 7 - parsed.file : parsed.file,
      rankFromTop: flipped ? parsed.rank : 7 - parsed.rank,
    };
  }

  function squareCenterPx(sq, flipped, width, height) {
    const coords = toBoardCoords(sq, flipped);
    if (!coords || !Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
      return null;
    }
    return {
      x: ((coords.file + 0.5) * width) / 8,
      y: ((coords.rankFromTop + 0.5) * height) / 8,
    };
  }

  function isBoardFlipped(boardEl) {
    const rect = boardEl.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      let normalErr = 0;
      let flippedErr = 0;
      let count = 0;
      for (const el of boardEl.querySelectorAll(".piece")) {
        const sqClass = [...el.classList].find((cls) => /^square-[1-8][1-8]$/.test(cls));
        if (!sqClass) continue;
        const pRect = el.getBoundingClientRect();
        if (pRect.width <= 0 || pRect.height <= 0) continue;
        const f = Number(sqClass.at(-2)) - 1;
        const r = Number(sqClass.at(-1)) - 1;
        const cx = ((pRect.left + pRect.width / 2 - rect.left) / rect.width) * 8 - 0.5;
        const cy = ((pRect.top + pRect.height / 2 - rect.top) / rect.height) * 8 - 0.5;
        normalErr += (cx - f) ** 2 + (cy - (7 - r)) ** 2;
        flippedErr += (cx - (7 - f)) ** 2 + (cy - r) ** 2;
        count += 1;
        if (count >= 8) break;
      }
      if (count > 0 && Math.abs(normalErr - flippedErr) > 0.25) {
        return flippedErr < normalErr;
      }
    }
    return !!(
      boardEl.closest(".orientation-black, .flipped") ||
      boardEl.classList.contains("orientation-black") ||
      boardEl.classList.contains("flipped")
    );
  }

  function withinTolerance(val, expected, ratio) {
    return Math.abs(val - expected) <= expected * ratio;
  }

  function copyRect(r) {
    return { left: r.left, top: r.top, width: r.width, height: r.height };
  }

  function findReferencePieceEl(boardEl, sq, boardRect, centerPt) {
    const parsed = parseSquare(sq);
    if (!parsed) return null;
    const exact = boardEl.querySelector(".piece.square-" + (parsed.file + 1) + (parsed.rank + 1));
    if (exact) return exact;

    let bestEl = null;
    let bestDist = Number.POSITIVE_INFINITY;
    const targetX = boardRect.left + centerPt.x;
    const targetY = boardRect.top + centerPt.y;
    for (const el of boardEl.querySelectorAll("piece:not(.ghost)")) {
      const r = el.getBoundingClientRect();
      const d = Math.hypot(r.left + r.width / 2 - targetX, r.top + r.height / 2 - targetY);
      if (d < bestDist) {
        bestEl = el;
        bestDist = d;
      }
    }
    return bestDist <= Math.min(boardRect.width, boardRect.height) / 14 ? bestEl : null;
  }

  function measureBoardRect(boardEl, sq, flipped) {
    const base = copyRect(boardEl.getBoundingClientRect());
    const coords = toBoardCoords(sq, flipped);
    if (!coords) return base;
    const center = squareCenterPx(sq, flipped, base.width, base.height);
    const refEl = findReferencePieceEl(boardEl, sq, base, center);
    if (!refEl) return base;

    const pRect = copyRect(refEl.getBoundingClientRect());
    const sqW = base.width / 8;
    const sqH = base.height / 8;
    if (!withinTolerance(pRect.width, sqW, 0.32) || !withinTolerance(pRect.height, sqH, 0.32)) {
      return base;
    }

    const calibrated = {
      left: pRect.left - coords.file * pRect.width,
      top: pRect.top - coords.rankFromTop * pRect.height,
      width: pRect.width * 8,
      height: pRect.height * 8,
    };
    const tolX = sqW * 0.4;
    const tolY = sqH * 0.4;
    if (
      Math.abs(calibrated.left - base.left) > tolX ||
      Math.abs(calibrated.top - base.top) > tolY ||
      !withinTolerance(calibrated.width, base.width, 0.12) ||
      !withinTolerance(calibrated.height, base.height, 0.12)
    ) {
      return base;
    }
    return calibrated;
  }

  function numOr(val, fallback) {
    return Number.isFinite(val) ? val : fallback;
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function sanitizePosition(pos) {
    if (!pos || !Number.isFinite(pos.x) || !Number.isFinite(pos.y)) return null;
    return { x: clamp(pos.x, 0, 1), y: clamp(pos.y, 0, 1) };
  }

  function getViewportMetrics(vw, vh) {
    const w = Math.max(1, numOr(vw, 370));
    const h = Math.max(1, numOr(vh, 700));
    return {
      width: w,
      height: h,
      gapX: Math.min(EDGE_GAP, Math.max(0, (w - BUBBLE_SIZE.width) / 2)),
      gapY: Math.min(EDGE_GAP, Math.max(0, (h - BUBBLE_SIZE.height) / 2)),
    };
  }

  function anchorFromNormPosition(pos, vw, vh) {
    const vp = getViewportMetrics(vw, vh);
    const norm = sanitizePosition(pos) ?? { x: 1, y: 0 };
    return {
      left: vp.gapX + norm.x * Math.max(0, vp.width - vp.gapX * 2 - BUBBLE_SIZE.width),
      top: vp.gapY + norm.y * Math.max(0, vp.height - vp.gapY * 2 - BUBBLE_SIZE.height),
    };
  }

  function normPositionFromAnchor(anchor, vw, vh) {
    const vp = getViewportMetrics(vw, vh);
    const spanX = Math.max(0, vp.width - vp.gapX * 2 - BUBBLE_SIZE.width);
    const spanY = Math.max(0, vp.height - vp.gapY * 2 - BUBBLE_SIZE.height);
    return {
      x: spanX ? clamp((numOr(anchor?.left, vp.gapX) - vp.gapX) / spanX, 0, 1) : 0,
      y: spanY ? clamp((numOr(anchor?.top, vp.gapY) - vp.gapY) / spanY, 0, 1) : 0,
    };
  }

  function computePanelLayout({ position, viewportWidth, viewportHeight, collapsed, expandedHeight = 540 }) {
    const vp = getViewportMetrics(viewportWidth, viewportHeight);
    const anchor = anchorFromNormPosition(position, vp.width, vp.height);
    const width = Math.min(collapsed ? BUBBLE_SIZE.width : 370, vp.width - vp.gapX * 2);
    const height = Math.min(collapsed ? BUBBLE_SIZE.height : Math.max(140, numOr(expandedHeight, 540)), vp.height - vp.gapY * 2);
    const left = clamp(anchor.left, vp.gapX, vp.width - vp.gapX - width);
    const top = clamp(anchor.top, vp.gapY, vp.height - vp.gapY - height);
    return {
      left,
      top,
      width,
      height,
      originX: clamp(anchor.left + BUBBLE_SIZE.width / 2 - left, 0, width),
      originY: clamp(anchor.top + BUBBLE_SIZE.height / 2 - top, 0, height),
    };
  }

  function samePositionCore(fenA, fenB) {
    if (typeof fenA !== "string" || typeof fenB !== "string") return false;
    const pA = fenA.split(/\s+/);
    const pB = fenB.split(/\s+/);
    return pA[0] === pB[0] && pA[2] === pB[2] && pA[3] === pB[3];
  }

  function fenPlacement(fen) {
    return typeof fen === "string" ? fen.split(" ", 1)[0] : "";
  }

  const currentSite = detectSite(location.hostname);
  if (currentSite && !document.getElementById(FRAME_ID)) {
    mountAssistant(currentSite);
  }

  function mountAssistant(site) {
    const token = crypto.randomUUID();
    const frame = document.createElement("iframe");
    frame.id = FRAME_ID;
    frame.src = chrome.runtime.getURL("panel.html") + "#" + encodeURIComponent(token);
    frame.title = "AngChess";
    frame.allow = "clipboard-write";
    frame.style.cssText = [
      "position:fixed",
      "top:0",
      "left:0",
      "width:min(370px,calc(100vw - 20px))",
      "height:540px",
      "border:0",
      "background:transparent",
      "z-index:2147483645",
      "color-scheme:dark",
    ].join(";");
    document.documentElement.append(frame);

    let arrowHosts = [];
    let activeMoves = [];
    let activeArrowEntries = [];
    let activeArrowMeta = null;
    let evalBarVisible = true;
    let latestEvalData = null;
    let evalBarHost = null;
    let hangingVisible = true;
    let latestHangingItems = [];
    let hangingHost = null;
    let activeThreatMove = "";
    let threatHost = null;
    let redrawRaf = 0;
    let lastFen = "";
    let collapsed = false;
    let expandedHeight = 540;
    let savedPosition = null;
    let dragState = null;
    let dragRaf = 0;
    let autoplaySeq = 0;
    let runningAutoplayId = 0;
    let capsHost = null;
    let capsEls = null;
    let capsVisible = false;
    let capsPos = null;
    let capsDragState = null;
    let capsDragRaf = 0;
    let latestCapsState = null;

    const CAPS2_CLASSES = Object.freeze({
      idle: Object.freeze({ icon: "—", en: "Ready", es: "Listo" }),
      brilliant: Object.freeze({ icon: "!!", en: "Brilliant", es: "Brillante" }),
      great: Object.freeze({ icon: "!", en: "Great Move", es: "Gran jugada" }),
      best: Object.freeze({ icon: "★", en: "Best", es: "Mejor" }),
      excellent: Object.freeze({ icon: "✓", en: "Excellent", es: "Excelente" }),
      good: Object.freeze({ icon: "✓", en: "Good", es: "Buena" }),
      book: Object.freeze({ icon: "📖", en: "Book", es: "Libro" }),
      inaccuracy: Object.freeze({ icon: "?!", en: "Inaccuracy", es: "Imprecisión" }),
      mistake: Object.freeze({ icon: "?", en: "Mistake", es: "Error" }),
      blunder: Object.freeze({ icon: "??", en: "Blunder", es: "Error grave" }),
    });
    const CAPS2_LABELS = Object.freeze({
      en: Object.freeze({ accuracy: "Accuracy", reset: "Reset", close: "Close", evaluating: "Evaluating..." }),
      es: Object.freeze({ accuracy: "Precisión", reset: "Reiniciar", close: "Cerrar", evaluating: "Evaluando..." }),
    });
    const CAPS2_SHADOW_CSS = [
      ":host { all: initial; position: fixed; top: 0; left: 0; width: 296px; height: 70px; overflow: visible; z-index: 2147483644; pointer-events: auto; }",
      "* { box-sizing: border-box; }",
      ".caps-card { display: grid; grid-template-columns: minmax(0, 1fr) 128px; width: 100%; height: 70px; overflow: hidden; border: 1px solid #3c3a37; border-radius: 9px; background: #262421; box-shadow: 0 10px 26px rgba(0,0,0,0.55); font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Roboto', sans-serif; user-select: none; -webkit-user-select: none; }",
      ".caps-trap-toast { position: absolute; left: 0; right: 0; top: calc(100% + 5px); padding: 5px 9px; border: 1px solid #d4af37; border-radius: 7px; background: rgba(13, 17, 23, 0.96); color: #f5f2ea; font: 700 10.5px 'Inter', -apple-system, BlinkMacSystemFont, 'Roboto', sans-serif; letter-spacing: 0.01em; line-height: 1.25; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; box-shadow: 0 8px 20px rgba(0,0,0,0.55); pointer-events: none; }",
      ".caps-trap-toast[hidden] { display: none !important; }",
      ".caps-left { --cls-bg: #312e2b; --cls-fg: #f5f2ea; --cls-badge-bg: rgba(0,0,0,0.24); display: flex; align-items: center; gap: 9px; min-width: 0; padding: 8px 10px; background: var(--cls-bg); color: var(--cls-fg); cursor: grab; touch-action: none; transition: background-color 0.16s ease, color 0.16s ease; }",
      ".caps-left:active, .caps-card.dragging .caps-left { cursor: grabbing; }",
      ".caps-left.cls-idle { --cls-bg: #312e2b; --cls-fg: #e7e4dc; }",
      ".caps-left.cls-brilliant { --cls-bg: #1baca6; --cls-fg: #ffffff; }",
      ".caps-left.cls-great { --cls-bg: #5c8bb0; --cls-fg: #ffffff; }",
      ".caps-left.cls-best { --cls-bg: #81b64c; --cls-fg: #ffffff; }",
      ".caps-left.cls-excellent { --cls-bg: #96bc4b; --cls-fg: #18200d; --cls-badge-bg: rgba(0,0,0,0.14); }",
      ".caps-left.cls-good { --cls-bg: #95af8a; --cls-fg: #182016; --cls-badge-bg: rgba(0,0,0,0.14); }",
      ".caps-left.cls-book { --cls-bg: #a88865; --cls-fg: #ffffff; }",
      ".caps-left.cls-inaccuracy { --cls-bg: #f7c631; --cls-fg: #1e1a0e; --cls-badge-bg: rgba(0,0,0,0.14); }",
      ".caps-left.cls-mistake { --cls-bg: #e58f2a; --cls-fg: #1d1408; --cls-badge-bg: rgba(0,0,0,0.14); }",
      ".caps-left.cls-blunder { --cls-bg: #ca3431; --cls-fg: #ffffff; }",
      ".cls-badge { display: grid; place-items: center; flex: 0 0 32px; width: 32px; height: 32px; border-radius: 50%; background: var(--cls-badge-bg); font: 800 14px 'JetBrains Mono', 'Consolas', monospace; line-height: 1; }",
      ".caps-left.cls-book .cls-badge { font-size: 15px; }",
      ".move-meta { display: grid; gap: 2px; min-width: 0; }",
      ".move-san { font-family: 'JetBrains Mono', 'Consolas', monospace; font-size: 16px; font-weight: 800; line-height: 1.1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }",
      ".move-class { font-family: 'Bahnschrift', 'DIN Alternate', 'Roboto Condensed', system-ui, sans-serif; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; opacity: 0.94; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }",
      ".caps-right { display: grid; grid-template-rows: auto 1fr auto; align-items: center; gap: 2px; padding: 5px 8px 4px; background: #262421; border-left: 1px solid rgba(255,255,255,0.08); }",
      ".caps-right-top { display: flex; align-items: center; justify-content: space-between; gap: 4px; }",
      ".caps-label { font-family: 'Bahnschrift', 'DIN Alternate', 'Roboto Condensed', system-ui, sans-serif; font-size: 9.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #b7b3ab; }",
      ".caps-controls { display: flex; align-items: center; gap: 3px; }",
      ".caps-btn { display: grid; place-items: center; width: 18px; height: 18px; padding: 0; border: 1px solid #3c3934; border-radius: 4px; background: #312e2b; color: #d7d4cd; font: 700 11px sans-serif; line-height: 1; cursor: pointer; touch-action: manipulation; }",
      ".caps-btn:hover { background: #3f3b36; color: #ffffff; border-color: #d4af37; }",
      ".caps-pill-wrap { display: flex; align-items: center; justify-content: center; }",
      ".caps-pill { display: inline-flex; align-items: center; justify-content: center; width: 100%; height: 24px; padding: 0 8px; border-radius: 999px; background: #ffffff; color: #1f1e1b; font: 800 14px 'JetBrains Mono', 'Consolas', monospace; font-variant-numeric: tabular-nums; letter-spacing: -0.02em; }",
      ".caps-pace-chip { width: 100%; height: 15px; padding: 0 5px; border: 1px solid rgba(212,175,55,0.45); border-radius: 4px; background: rgba(212,175,55,0.12); color: #f5f2ea; font: 700 8px 'JetBrains Mono', 'Consolas', monospace; letter-spacing: 0.05em; text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; cursor: pointer; touch-action: manipulation; }",
      ".caps-pace-chip:hover { border-color: #d4af37; background: rgba(212,175,55,0.22); }",
    ].join("\n");

    const sendToPanel = (type, payload = {}) => {
      frame.contentWindow?.postMessage({ channel: CHANNEL, token, type, ...payload }, "*");
    };

    function computeCaps2Layout() {
      const vp = getViewport();
      const width = Math.min(CAPS2_SIZE.width, Math.max(220, vp.width - EDGE_GAP * 2));
      const height = CAPS2_SIZE.height;
      const norm = sanitizePosition(capsPos) ?? { x: 0, y: 0 };
      const maxX = Math.max(0, vp.width - EDGE_GAP * 2 - width);
      const maxY = Math.max(0, vp.height - EDGE_GAP * 2 - height);
      const left = clamp(EDGE_GAP + norm.x * maxX, EDGE_GAP, Math.max(EDGE_GAP, vp.width - EDGE_GAP - width));
      const top = clamp(EDGE_GAP + norm.y * maxY, EDGE_GAP, Math.max(EDGE_GAP, vp.height - EDGE_GAP - height));
      return { vp, width, height, left, top, maxX, maxY };
    }

    function updateCaps2Layout() {
      if (!capsHost) return;
      const { vp, width, height, left, top } = computeCaps2Layout();
      capsHost.style.width = width + "px";
      capsHost.style.height = height + "px";
      capsHost.style.left = (left + vp.offsetLeft) + "px";
      capsHost.style.top = (top + vp.offsetTop) + "px";
    }

    function syncStandaloneTrapBanner(trapText) {
      const id = "angchess-trap-banner";
      let el = document.getElementById(id);
      if (!trapText || capsVisible) {
        if (el) el.remove();
        return;
      }
      if (!el) {
        el = document.createElement("div");
        el.id = id;
        el.className = ARROW_HOST_CLASS;
        el.style.cssText = "position:fixed;top:12px;left:50%;transform:translateX(-50%);max-width:min(92vw,360px);padding:6px 12px;border:1px solid #d4af37;border-radius:8px;background:rgba(13,17,23,0.96);color:#f5f2ea;font:700 11.5px 'Inter',-apple-system,BlinkMacSystemFont,'Roboto',sans-serif;letter-spacing:0.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;box-shadow:0 10px 24px rgba(0,0,0,0.55);z-index:2147483644;pointer-events:none;";
        document.documentElement.append(el);
      }
      if (el.textContent !== trapText) el.textContent = trapText;
    }

    function renderCaps2State(state) {
      latestCapsState = state ?? latestCapsState;
      const st = latestCapsState;
      const trapText = typeof st?.trapAlert === "string" ? st.trapAlert.trim() : "";
      syncStandaloneTrapBanner(trapText);
      if (!capsEls || capsDragState?.moved) return;
      const lang = st?.lang === "es" ? "es" : "en";
      const ui = CAPS2_LABELS[lang];
      capsEls.accuracyLabel.textContent = ui.accuracy;
      capsEls.resetBtn.title = ui.reset;
      capsEls.resetBtn.setAttribute("aria-label", ui.reset);
      capsEls.closeBtn.title = ui.close;
      capsEls.closeBtn.setAttribute("aria-label", ui.close);

      const last = st?.lastMove;
      const clsId = last && Object.hasOwn(CAPS2_CLASSES, last.classId) ? last.classId : "idle";
      const cls = CAPS2_CLASSES[clsId];
      capsEls.moveBlock.className = "caps-left cls-" + clsId;
      capsEls.moveBadge.textContent = cls.icon;
      capsEls.moveSan.textContent = last?.san ? String(last.san) : "—";
      capsEls.moveClassLabel.textContent = last?.pending ? ui.evaluating : cls[lang];

      const pct = Number(st?.accuracyPct);
      if (Number.isFinite(pct) && st?.hasMoves) {
        capsEls.accuracyValue.textContent = pct.toFixed(1) + "%";
      } else {
        capsEls.accuracyValue.textContent = "—%";
      }
      if (capsEls.paceBtn) {
        capsEls.paceBtn.textContent = st?.paceLabel || (lang === "es" ? "AUTO · BLITZ" : "AUTO · BLITZ");
      }
      if (capsEls.trapToast) {
        capsEls.trapToast.hidden = !trapText;
        capsEls.trapToast.textContent = trapText;
      }
    }

    function endCapsDrag() {
      if (!capsDragState) return;
      const didMove = capsDragState.moved;
      const ptrId = capsDragState.id;
      capsDragState = null;
      if (capsDragRaf) cancelAnimationFrame(capsDragRaf);
      capsDragRaf = 0;
      capsEls?.card?.classList.remove("dragging");
      if (capsEls?.moveBlock?.hasPointerCapture?.(ptrId)) {
        try { capsEls.moveBlock.releasePointerCapture(ptrId); } catch {}
      }
      updateCaps2Layout();
      if (didMove) renderCaps2State(latestCapsState);
      if (didMove && capsPos) sendToPanel("CAPS2_POSITION", { position: capsPos });
    }

    const onCapsPointerMove = (ev) => {
      if (!capsDragState || ev.pointerId !== capsDragState.id || !Number.isFinite(ev.clientX) || !Number.isFinite(ev.clientY)) return;
      if (!capsDragState.moved && Math.hypot(ev.clientX - capsDragState.x, ev.clientY - capsDragState.y) < 4) return;
      capsDragState.moved = true;
      capsEls?.card?.classList.add("dragging");
      ev.preventDefault?.();
      const nextLeft = clamp(ev.clientX - capsDragState.offsetX, EDGE_GAP, EDGE_GAP + capsDragState.maxX);
      const nextTop = clamp(ev.clientY - capsDragState.offsetY, EDGE_GAP, EDGE_GAP + capsDragState.maxY);
      capsPos = {
        x: capsDragState.maxX ? clamp((nextLeft - EDGE_GAP) / capsDragState.maxX, 0, 1) : 0,
        y: capsDragState.maxY ? clamp((nextTop - EDGE_GAP) / capsDragState.maxY, 0, 1) : 0,
      };
      if (!capsDragRaf) {
        capsDragRaf = requestAnimationFrame(() => {
          capsDragRaf = 0;
          if (!capsHost) return;
          const { vp, left, top } = computeCaps2Layout();
          capsHost.style.left = (left + vp.offsetLeft) + "px";
          capsHost.style.top = (top + vp.offsetTop) + "px";
        });
      }
    };

    const onCapsPointerEnd = (ev) => {
      if (!capsDragState || (ev.pointerId !== undefined && ev.pointerId !== capsDragState.id)) return;
      endCapsDrag();
    };

    function ensureCaps2Host() {
      if (capsHost && capsEls) return;
      const existing = document.getElementById(CAPS2_HOST_ID);
      if (existing) existing.remove();

      const host = document.createElement("div");
      host.id = CAPS2_HOST_ID;
      host.style.cssText = "position:fixed;top:0;left:0;width:296px;height:70px;z-index:2147483644;pointer-events:auto;";
      const shadow = host.attachShadow({ mode: "open" });

      const styleEl = document.createElement("style");
      styleEl.textContent = CAPS2_SHADOW_CSS;

      const card = document.createElement("div");
      card.className = "caps-card";
      card.setAttribute("role", "region");
      card.setAttribute("aria-label", "CAPS2 Accuracy");

      const moveBlock = document.createElement("div");
      moveBlock.id = "dragGrip";
      moveBlock.className = "caps-left cls-idle";
      const moveBadge = document.createElement("span");
      moveBadge.className = "cls-badge";
      moveBadge.setAttribute("aria-hidden", "true");
      moveBadge.textContent = "—";
      const moveMeta = document.createElement("div");
      moveMeta.className = "move-meta";
      const moveSan = document.createElement("strong");
      moveSan.className = "move-san";
      moveSan.setAttribute("dir", "ltr");
      moveSan.textContent = "—";
      const moveClassLabel = document.createElement("span");
      moveClassLabel.className = "move-class";
      moveClassLabel.textContent = "Ready";
      moveMeta.append(moveSan, moveClassLabel);
      moveBlock.append(moveBadge, moveMeta);

      const right = document.createElement("div");
      right.className = "caps-right";
      const top = document.createElement("div");
      top.className = "caps-right-top";
      const accuracyLabel = document.createElement("span");
      accuracyLabel.className = "caps-label";
      accuracyLabel.textContent = "Accuracy";
      const controls = document.createElement("div");
      controls.className = "caps-controls";
      const resetBtn = document.createElement("button");
      resetBtn.id = "btnReset";
      resetBtn.className = "caps-btn";
      resetBtn.type = "button";
      resetBtn.textContent = "↺";
      const closeBtn = document.createElement("button");
      closeBtn.id = "btnClose";
      closeBtn.className = "caps-btn";
      closeBtn.type = "button";
      closeBtn.textContent = "×";
      controls.append(resetBtn, closeBtn);
      top.append(accuracyLabel, controls);

      const pillWrap = document.createElement("div");
      pillWrap.className = "caps-pill-wrap";
      const accuracyValue = document.createElement("span");
      accuracyValue.className = "caps-pill";
      accuracyValue.setAttribute("dir", "ltr");
      accuracyValue.textContent = "—%";
      pillWrap.append(accuracyValue);

      const paceBtn = document.createElement("button");
      paceBtn.id = "btnPace";
      paceBtn.className = "caps-pace-chip";
      paceBtn.type = "button";
      paceBtn.textContent = "AUTO · BLITZ";
      right.append(top, pillWrap, paceBtn);

      const trapToast = document.createElement("div");
      trapToast.className = "caps-trap-toast";
      trapToast.hidden = true;

      card.append(moveBlock, right);
      shadow.append(styleEl, card, trapToast);
      document.documentElement.append(host);

      moveBlock.addEventListener("pointerdown", (ev) => {
        if (!capsVisible || ev.isPrimary === false || ev.button !== 0 || capsDragState || !Number.isFinite(ev.clientX) || !Number.isFinite(ev.clientY)) return;
        const layout = computeCaps2Layout();
        capsDragState = {
          id: ev.pointerId,
          x: ev.clientX,
          y: ev.clientY,
          offsetX: ev.clientX - layout.left,
          offsetY: ev.clientY - layout.top,
          maxX: layout.maxX,
          maxY: layout.maxY,
          moved: false,
        };
        try { moveBlock.setPointerCapture(ev.pointerId); } catch {}
      });
      moveBlock.addEventListener("pointermove", onCapsPointerMove);
      moveBlock.addEventListener("pointerup", onCapsPointerEnd);
      moveBlock.addEventListener("pointercancel", onCapsPointerEnd);
      moveBlock.addEventListener("lostpointercapture", onCapsPointerEnd);
      window.addEventListener("pointermove", onCapsPointerMove, { passive: false });
      window.addEventListener("pointerup", onCapsPointerEnd);
      window.addEventListener("pointercancel", onCapsPointerEnd);

      const stopBtnDrag = (ev) => {
        ev.stopPropagation();
        ev.preventDefault();
      };
      resetBtn.addEventListener("pointerdown", stopBtnDrag);
      closeBtn.addEventListener("pointerdown", stopBtnDrag);
      paceBtn.addEventListener("pointerdown", stopBtnDrag);

      resetBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        ev.preventDefault();
        sendToPanel("CAPS2_RESET");
      });
      closeBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        ev.preventDefault();
        setCaps2Visible(false);
        sendToPanel("CAPS2_VISIBILITY", { visible: false });
      });
      paceBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        ev.preventDefault();
        sendToPanel("CAPS2_CYCLE_PACE");
      });

      capsHost = host;
      capsEls = { card, moveBlock, moveBadge, moveSan, moveClassLabel, accuracyLabel, accuracyValue, resetBtn, closeBtn, paceBtn, trapToast };
    }

    function setCaps2Visible(vis) {
      capsVisible = !!vis;
      const trapText = typeof latestCapsState?.trapAlert === "string" ? latestCapsState.trapAlert.trim() : "";
      if (capsVisible) {
        syncStandaloneTrapBanner("");
        ensureCaps2Host();
        updateCaps2Layout();
        renderCaps2State(latestCapsState);
      } else {
        if (capsHost) {
          endCapsDrag();
          window.removeEventListener("pointermove", onCapsPointerMove);
          window.removeEventListener("pointerup", onCapsPointerEnd);
          window.removeEventListener("pointercancel", onCapsPointerEnd);
          capsHost.remove();
          capsHost = null;
          capsEls = null;
        }
        syncStandaloneTrapBanner(trapText);
      }
    }

    window.__angchessVisualsEnabled = true;
    window.__angchessHotkeyEnabled = true;
    window.__angchessArrowPremove = false;

    function readClockSeconds() {
      const sels = site?.id === "lichess.org"
        ? [".rclock-bottom .time", ".rclock.rclock-bottom"]
        : [".clock-bottom .clock-time-monospace", ".board-layout-bottom .clock-time-monospace", ".clock-bottom", "[data-cy='clock-bottom']"];
      const parseClk = (txt) => {
        const raw = String(txt ?? "").trim();
        if (!raw) return null;
        const m = raw.match(/(\d+):(\d{2})(?::(\d{2}))?(?:\.(\d+))?/);
        if (!m) return null;
        if (m[3] !== undefined) return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
        const sec = Number(m[1]) * 60 + Number(m[2]);
        return m[4] !== undefined ? sec + Number("0." + m[4]) : sec;
      };
      for (const sel of sels) {
        const el = document.querySelector(sel);
        if (el) {
          const val = parseClk(el.textContent);
          if (Number.isFinite(val)) return val;
        }
      }
      return null;
    }

    function isChesscomAnalysis() {
      return site?.id === "chess.com" && (
        /(?:^|\/)analysis(?:\/|$)/i.test(location.pathname) ||
        /[?&]tab=analysis(?:&|$)/i.test(location.search)
      );
    }

    const syncBoardPosition = (forceNotify = false) => {
      try {
        if (isChesscomAnalysis()) clearArrows();
        const pos = readBoardPosition(site);
        if (!pos.ok) {
          if (forceNotify) sendToPanel("POSITION_ERROR", { message: pos.error });
          return;
        }
        pos.clockSeconds = readClockSeconds();
        if (!forceNotify && pos.fen === lastFen) return;
        if (pos.fen !== lastFen) clearArrows();
        lastFen = pos.fen;
        sendToPanel("POSITION", pos);
      } catch (err) {
        console.error("[AngChess] syncBoardPosition error:", err);
      }
    };

    window.addEventListener("message", (event) => {
      if (event.source !== frame.contentWindow) return;
      const msg = event.data;
      if (!msg || msg.channel !== CHANNEL || msg.token !== token) return;

      if (msg.type === "READY" || msg.type === "REQUEST_POSITION") {
        if (msg.type === "READY") updateFrameLayout();
        syncBoardPosition(true);
      } else if (msg.type === "HIGHLIGHT_MOVES") {
        renderArrows(msg.moves, !!msg.premove, msg.gambitMeta ?? null, msg.entries ?? null);
      } else if (msg.type === "HIGHLIGHT_MOVE") {
        renderArrows([msg.move], false, msg.gambitMeta ?? null, msg.entries ?? null);
      } else if (msg.type === "CLEAR_HIGHLIGHTS") {
        clearArrows();
      } else if (msg.type === "RESIZE") {
        endDrag();
        collapsed = !!msg.collapsed;
        updateFrameLayout();
      } else if (msg.type === "SET_PANEL_POSITION") {
        const norm = sanitizePosition(msg.position);
        if (norm && !dragState) {
          savedPosition = norm;
          updateFrameLayout();
        }
      } else if (msg.type === "DRAG_PANEL") {
        handleDragMessage(msg);
      } else if (msg.type === "PANEL_HEIGHT") {
        if (Number.isFinite(msg.height) && msg.height > 80) {
          expandedHeight = Math.ceil(msg.height);
          if (!collapsed) updateFrameLayout();
        }
      } else if (msg.type === "AUTOPLAY_MOVE") {
        if (runningAutoplayId) {
          sendToPanel("AUTOPLAY_RESULT", { ok: false, message: "Ya se está ejecutando otra jugada" });
          return;
        }
        const actionId = ++autoplaySeq;
        runningAutoplayId = actionId;
        executeMove(msg.move, msg.expectedFen, msg.delayMs, actionId)
          .then((res) => {
            if (actionId === autoplaySeq) sendToPanel("AUTOPLAY_RESULT", res);
          })
          .catch((err) => {
            if (actionId === autoplaySeq) {
              sendToPanel("AUTOPLAY_RESULT", { ok: false, message: err?.message || "Error al ejecutar la jugada" });
            }
          })
          .finally(() => {
            if (runningAutoplayId === actionId) runningAutoplayId = 0;
          });
      } else if (msg.type === "TOGGLE_VISUALS") {
        window.__angchessVisualsEnabled = typeof msg.visible === "boolean" ? msg.visible : !window.__angchessVisualsEnabled;
        if (window.__angchessVisualsEnabled) {
          renderArrows(activeMoves, !!window.__angchessArrowPremove, activeArrowMeta, activeArrowEntries);
          renderEvalBar();
          renderHangingPieces();
          renderThreatArrow();
        } else {
          clearArrows(false);
          clearAuxOverlays(false);
        }
        sendToPanel("VISUALS_STATE", { visible: window.__angchessVisualsEnabled });
      } else if (msg.type === "SET_HOTKEY") {
        window.__angchessHotkeyEnabled = msg.enabled !== false;
      } else if (msg.type === "CANCEL_AUTOPLAY") {
        autoplaySeq += 1;
        runningAutoplayId = 0;
      } else if (msg.type === "CAPS2_SET_VISIBLE") {
        const norm = sanitizePosition(msg.position);
        if (norm && !capsDragState) capsPos = norm;
        if (msg.state !== undefined) latestCapsState = msg.state;
        setCaps2Visible(!!msg.visible);
      } else if (msg.type === "CAPS2_STATE") {
        renderCaps2State(msg.state ?? null);
      } else if (msg.type === "CAPS2_SET_POSITION") {
        const norm = sanitizePosition(msg.position);
        if (norm && !capsDragState) {
          capsPos = norm;
          updateCaps2Layout();
        }
      } else if (msg.type === "EVAL_BAR_UPDATE") {
        evalBarVisible = msg.visible !== false;
        if (msg.evalData !== undefined) latestEvalData = msg.evalData;
        renderEvalBar();
      } else if (msg.type === "HANGING_PIECES_UPDATE") {
        hangingVisible = msg.visible !== false;
        latestHangingItems = Array.isArray(msg.items) ? msg.items : [];
        renderHangingPieces();
      } else if (msg.type === "THREAT_ARROW") {
        activeThreatMove = isValidUciMove(msg.move) ? msg.move : "";
        renderThreatArrow();
      }
    });

    window.addEventListener("keydown", (event) => {
      if (!window.__angchessHotkeyEnabled || !event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
      }
      const tg = event.target;
      if (
        tg &&
        (tg.tagName === "TEXTAREA" ||
          tg.isContentEditable ||
          (tg.tagName === "INPUT" && !/^(checkbox|radio|range|button)$/i.test(tg.type || "text")))
      ) {
        return;
      }
      if (event.code === "KeyA" || event.code === "KeyX") {
        event.preventDefault();
        window.__angchessVisualsEnabled = !window.__angchessVisualsEnabled;
        if (window.__angchessVisualsEnabled) {
          renderArrows(activeMoves, !!window.__angchessArrowPremove, activeArrowMeta, activeArrowEntries);
          renderEvalBar();
          renderHangingPieces();
          renderThreatArrow();
        } else {
          clearArrows(false);
          clearAuxOverlays(false);
        }
        sendToPanel("VISUALS_STATE", { visible: window.__angchessVisualsEnabled });
      } else if (event.code === "KeyG") {
        event.preventDefault();
        sendToPanel("HOTKEY_ACTION", { action: "toggleGambit" });
      } else if (event.code === "KeyT") {
        event.preventDefault();
        sendToPanel("HOTKEY_ACTION", { action: "threatScan" });
      } else if (/^Digit[1-4]$/.test(event.code)) {
        event.preventDefault();
        sendToPanel("HOTKEY_ACTION", { action: "setArrows", value: Number(event.code.slice(-1)) });
      }
    });

    const onViewportChange = () => {
      endDrag();
      endCapsDrag();
      updateFrameLayout();
      updateCaps2Layout();
      scheduleArrowRedraw();
    };
    window.addEventListener("resize", onViewportChange, { passive: true });
    window.addEventListener("scroll", scheduleArrowRedraw, { passive: true, capture: true });
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", onViewportChange, { passive: true });
      window.visualViewport.addEventListener("scroll", onViewportChange, { passive: true });
    }
    window.addEventListener("blur", () => {
      endDrag();
      endCapsDrag();
    });

    let obsTimer = 0;
    const scheduleSync = () => {
      if (isChesscomAnalysis()) clearArrows();
      clearTimeout(obsTimer);
      obsTimer = setTimeout(() => syncBoardPosition(false), 35);
    };
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        const target = m.target;
        if (
          target &&
          target !== document.documentElement &&
          target !== frame &&
          !frame.contains(target) &&
          target !== capsHost &&
          !(capsHost && (capsHost.contains(target) || (capsHost.shadowRoot && (target === capsHost.shadowRoot || target.getRootNode?.() === capsHost.shadowRoot)))) &&
          !(target instanceof Element && (target.classList?.contains(ARROW_HOST_CLASS) || target.closest?.("." + ARROW_HOST_CLASS)))
        ) {
          scheduleSync();
          break;
        }
      }
    });
    window.addEventListener("popstate", () => {
      if (isChesscomAnalysis()) clearArrows();
      scheduleSync();
    });
    observer.observe(document.body || document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "style", "data-fen"],
    });
    syncBoardPosition(false);
    updateFrameLayout();

    function getViewport() {
      return {
        width: window.visualViewport?.width ?? window.innerWidth,
        height: window.visualViewport?.height ?? window.innerHeight,
        offsetLeft: window.visualViewport?.offsetLeft ?? 0,
        offsetTop: window.visualViewport?.offsetTop ?? 0,
        scale: window.visualViewport?.scale || 1,
      };
    }

    function updateFrameLayout(emitLayout = true) {
      const vp = getViewport();
      const layout = computePanelLayout({
        position: savedPosition,
        viewportWidth: vp.width,
        viewportHeight: vp.height,
        collapsed,
        expandedHeight,
      });
      frame.style.width = layout.width + "px";
      frame.style.height = layout.height + "px";
      frame.style.transform = "translate3d(" + (layout.left + vp.offsetLeft) + "px," + (layout.top + vp.offsetTop) + "px,0)";
      if (emitLayout) {
        sendToPanel("PANEL_LAYOUT", { ...layout, collapsed });
      }
    }

    function handleDragMessage(msg) {
      if (!collapsed) return;
      if (msg.phase === "end") {
        endDrag();
        return;
      }
      const vp = getViewport();
      if (msg.phase === "nudge" && Number.isFinite(msg.dx) && Number.isFinite(msg.dy)) {
        endDrag();
        const cur = anchorFromNormPosition(savedPosition, vp.width, vp.height);
        savedPosition = normPositionFromAnchor({ left: cur.left + msg.dx, top: cur.top + msg.dy }, vp.width, vp.height);
        updateFrameLayout();
        sendToPanel("PANEL_POSITION", { position: savedPosition });
        return;
      }
      if (!Number.isFinite(msg.x) || !Number.isFinite(msg.y)) return;
      if (msg.phase === "start" && !dragState) {
        dragState = {
          x: msg.x,
          y: msg.y,
          anchor: anchorFromNormPosition(savedPosition, vp.width, vp.height),
          scale: vp.scale,
          moved: false,
        };
      } else if (msg.phase === "move" && dragState) {
        dragState.moved = true;
        savedPosition = normPositionFromAnchor(
          {
            left: dragState.anchor.left + (msg.x - dragState.x) / dragState.scale,
            top: dragState.anchor.top + (msg.y - dragState.y) / dragState.scale,
          },
          vp.width,
          vp.height
        );
        if (!dragRaf) {
          dragRaf = requestAnimationFrame(() => {
            dragRaf = 0;
            updateFrameLayout(false);
          });
        }
      }
    }

    function endDrag() {
      if (!dragState) return;
      const didMove = dragState.moved;
      dragState = null;
      if (dragRaf) cancelAnimationFrame(dragRaf);
      dragRaf = 0;
      updateFrameLayout();
      if (didMove) sendToPanel("PANEL_POSITION", { position: savedPosition });
    }

    function clearAuxOverlays(resetState = false) {
      if (evalBarHost) { evalBarHost.remove(); evalBarHost = null; }
      if (hangingHost) { hangingHost.remove(); hangingHost = null; }
      if (threatHost) { threatHost.remove(); threatHost = null; }
      if (resetState) {
        activeThreatMove = "";
        latestHangingItems = [];
      }
    }

    function renderEvalBar() {
      try {
        if (!window.__angchessVisualsEnabled || !evalBarVisible || !latestEvalData || isChesscomAnalysis()) {
          if (evalBarHost) { evalBarHost.remove(); evalBarHost = null; }
          return;
        }
        const boardEl = findBoard(site);
        if (!boardEl) return;
        const bRect = boardEl.getBoundingClientRect();
        if (bRect.width < 160 || bRect.height < 160) return;

        const flipped = isBoardFlipped(boardEl);
        const wp = clamp(Number(latestEvalData.winPctWhite) || 50, 2, 98);
        const label = String(latestEvalData.label || "0.0");

        if (!evalBarHost) {
          evalBarHost = document.createElement("div");
          evalBarHost.id = "angchess-eval-bar";
          evalBarHost.className = ARROW_HOST_CLASS;
          document.documentElement.append(evalBarHost);
        }
        const barW = 14;
        const leftPx = Math.max(2, bRect.left - barW - 6);
        evalBarHost.style.cssText = [
          "position:fixed",
          "left:" + leftPx + "px",
          "top:" + bRect.top + "px",
          "width:" + barW + "px",
          "height:" + bRect.height + "px",
          "border:1px solid #30363d",
          "border-radius:4px",
          "background:#1e1c1a",
          "overflow:hidden",
          "pointer-events:none",
          "z-index:2147483644",
          "box-shadow:0 4px 12px rgba(0,0,0,0.45)",
        ].join(";");

        const fillAnchor = flipped ? "top:0;" : "bottom:0;";
        const whiteWinning = wp >= 50;
        const labelPos = (whiteWinning !== flipped) ? "bottom:3px;color:#111;" : "top:3px;color:#f5f2ea;";
        evalBarHost.innerHTML =
          `<div style="position:absolute;left:0;right:0;${fillAnchor}height:${wp.toFixed(1)}%;background:#f5f2ea;transition:height 200ms ease;"></div>` +
          `<span style="position:absolute;left:0;right:0;${labelPos}font:800 7.5px 'JetBrains Mono',Consolas,monospace;text-align:center;line-height:1;letter-spacing:-0.04em;">${label}</span>`;
      } catch (err) {
        console.error("[AngChess] renderEvalBar error:", err);
      }
    }

    function renderHangingPieces() {
      try {
        if (hangingHost) { hangingHost.remove(); hangingHost = null; }
        if (!window.__angchessVisualsEnabled || !hangingVisible || !latestHangingItems.length || isChesscomAnalysis()) return;
        const boardEl = findBoard(site);
        if (!boardEl) return;
        const bRect = boardEl.getBoundingClientRect();
        if (bRect.width < 160 || bRect.height < 160) return;

        const flipped = isBoardFlipped(boardEl);
        const sqSize = Math.min(bRect.width, bRect.height) / 8;
        const SVG_NS = "http://www.w3.org/2000/svg";
        const host = document.createElement("div");
        host.id = "angchess-hanging-host";
        host.className = ARROW_HOST_CLASS;
        host.style.cssText = `position:fixed;left:${bRect.left}px;top:${bRect.top}px;width:${bRect.width}px;height:${bRect.height}px;pointer-events:none;z-index:2147483645;`;
        const svg = document.createElementNS(SVG_NS, "svg");
        svg.setAttribute("width", String(bRect.width));
        svg.setAttribute("height", String(bRect.height));
        svg.setAttribute("viewBox", `0 0 ${bRect.width} ${bRect.height}`);
        svg.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;";

        for (const item of latestHangingItems) {
          const pt = squareCenterPx(item.sq, flipped, bRect.width, bRect.height);
          if (!pt) continue;
          const cx = pt.x + sqSize * 0.34;
          const cy = pt.y - sqSize * 0.34;
          const dot = document.createElementNS(SVG_NS, "circle");
          dot.setAttribute("cx", String(cx));
          dot.setAttribute("cy", String(cy));
          dot.setAttribute("r", String(Math.max(4, sqSize * 0.085)));
          dot.setAttribute("fill", item.severity === "hanging" ? "#ef4444" : "#f59e0b");
          dot.setAttribute("stroke", "#0d1117");
          dot.setAttribute("stroke-width", "1.6");
          svg.append(dot);
        }
        host.append(svg);
        document.documentElement.append(host);
        hangingHost = host;
      } catch (err) {
        console.error("[AngChess] renderHangingPieces error:", err);
      }
    }

    function renderThreatArrow() {
      try {
        if (threatHost) { threatHost.remove(); threatHost = null; }
        if (!window.__angchessVisualsEnabled || !isValidUciMove(activeThreatMove) || isChesscomAnalysis()) return;
        const boardEl = findBoard(site);
        if (!boardEl) return;
        const bRect = boardEl.getBoundingClientRect();
        if (bRect.width < 160 || bRect.height < 160) return;

        const flipped = isBoardFlipped(boardEl);
        const pFrom = squareCenterPx(activeThreatMove.slice(0, 2), flipped, bRect.width, bRect.height);
        const pTo = squareCenterPx(activeThreatMove.slice(2, 4), flipped, bRect.width, bRect.height);
        if (!pFrom || !pTo) return;
        const dx = pTo.x - pFrom.x;
        const dy = pTo.y - pFrom.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 1) return;

        const ux = dx / dist;
        const uy = dy / dist;
        const nx = -uy;
        const ny = ux;
        const sqSize = Math.min(bRect.width, bRect.height) / 8;
        const headLen = Math.min(sqSize * 0.42, dist * 0.38);
        const headW = sqSize * 0.34;
        const shaftW = Math.max(5, sqSize * 0.14);
        const endX = pTo.x - ux * headLen;
        const endY = pTo.y - uy * headLen;

        const SVG_NS = "http://www.w3.org/2000/svg";
        const host = document.createElement("div");
        host.id = "angchess-threat-host";
        host.className = ARROW_HOST_CLASS;
        host.style.cssText = `position:fixed;left:${bRect.left}px;top:${bRect.top}px;width:${bRect.width}px;height:${bRect.height}px;pointer-events:none;z-index:2147483646;`;
        const svg = document.createElementNS(SVG_NS, "svg");
        svg.setAttribute("width", String(bRect.width));
        svg.setAttribute("height", String(bRect.height));
        svg.setAttribute("viewBox", `0 0 ${bRect.width} ${bRect.height}`);
        svg.style.cssText = "position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;";

        const line = document.createElementNS(SVG_NS, "line");
        line.setAttribute("x1", String(pFrom.x));
        line.setAttribute("y1", String(pFrom.y));
        line.setAttribute("x2", String(endX));
        line.setAttribute("y2", String(endY));
        line.setAttribute("stroke", "#a855f7");
        line.setAttribute("stroke-width", String(shaftW));
        line.setAttribute("stroke-dasharray", "8 5");
        line.setAttribute("stroke-linecap", "round");
        line.setAttribute("opacity", "0.86");

        const head = document.createElementNS(SVG_NS, "polygon");
        head.setAttribute("points", `${pTo.x},${pTo.y} ${endX + (nx * headW) / 2},${endY + (ny * headW) / 2} ${endX - (nx * headW) / 2},${endY - (ny * headW) / 2}`);
        head.setAttribute("fill", "#f97316");
        head.setAttribute("stroke", "#141210");
        head.setAttribute("stroke-width", "1.8");
        head.setAttribute("opacity", "0.92");

        const midX = (pFrom.x + pTo.x) / 2;
        const midY = (pFrom.y + pTo.y) / 2;
        const badge = document.createElementNS(SVG_NS, "circle");
        badge.setAttribute("cx", String(midX));
        badge.setAttribute("cy", String(midY));
        badge.setAttribute("r", String(Math.max(8, sqSize * 0.14)));
        badge.setAttribute("fill", "#141210ee");
        badge.setAttribute("stroke", "#f97316");
        badge.setAttribute("stroke-width", "1.5");
        const txt = document.createElementNS(SVG_NS, "text");
        txt.setAttribute("x", String(midX));
        txt.setAttribute("y", String(midY));
        txt.setAttribute("dy", ".35em");
        txt.setAttribute("fill", "#fed7aa");
        txt.setAttribute("font-size", String(Math.max(10, sqSize * 0.16)));
        txt.setAttribute("font-weight", "800");
        txt.setAttribute("text-anchor", "middle");
        txt.textContent = "!";

        svg.append(line, head, badge, txt);
        host.append(svg);
        document.documentElement.append(host);
        threatHost = host;
      } catch (err) {
        console.error("[AngChess] renderThreatArrow error:", err);
      }
    }

    function clearArrows(resetMoves = true) {
      for (const host of arrowHosts) host.remove();
      arrowHosts = [];
      if (resetMoves) {
        activeMoves = [];
        activeArrowEntries = [];
        activeArrowMeta = null;
        window.__angchessArrowPremove = false;
        activeThreatMove = "";
        if (threatHost) { threatHost.remove(); threatHost = null; }
      }
    }

    function scheduleArrowRedraw() {
      if (!window.__angchessVisualsEnabled || isChesscomAnalysis()) {
        clearArrows(false);
        clearAuxOverlays(false);
        return;
      }
      if (redrawRaf) return;
      redrawRaf = requestAnimationFrame(() => {
        redrawRaf = 0;
        if (activeMoves.length || activeArrowEntries.length) {
          renderArrows(activeMoves, !!window.__angchessArrowPremove, activeArrowMeta, activeArrowEntries);
        }
        renderEvalBar();
        renderHangingPieces();
        renderThreatArrow();
      });
    }

    function pieceAtSquareInFen(fen, sq) {
      if (typeof fen !== "string" || !/^[a-h][1-8]$/.test(sq)) return null;
      const rows = fen.trim().split(/\s+/, 1)[0]?.split("/");
      if (!rows || rows.length !== 8) return null;
      const targetRank = 8 - Number(sq[1]);
      const targetFile = sq.charCodeAt(0) - 97;
      const row = rows[targetRank];
      if (!row) return null;
      let file = 0;
      for (let i = 0; i < row.length; i += 1) {
        const ch = row[i];
        if (ch >= "1" && ch <= "8") {
          file += ch.charCodeAt(0) - 48;
        } else {
          if (file === targetFile) return ch;
          file += 1;
        }
        if (file > targetFile) break;
      }
      return null;
    }

    function resolveCastlingVisual(uci, fen) {
      if (typeof uci !== "string" || uci.length < 4) return null;
      const from = uci.slice(0, 2);
      const to = uci.slice(2, 4);
      if (from === "e1" && (to === "g1" || to === "h1" || to === "c1" || to === "a1")) {
        const p = pieceAtSquareInFen(fen, "e1");
        if (p && p !== "K") return null;
        if (to === "g1" || to === "h1") return { from: "e1", to: "g1", label: "O-O" };
        return { from: "e1", to: "c1", label: "O-O-O" };
      }
      if (from === "e8" && (to === "g8" || to === "h8" || to === "c8" || to === "a8")) {
        const p = pieceAtSquareInFen(fen, "e8");
        if (p && p !== "k") return null;
        if (to === "g8" || to === "h8") return { from: "e8", to: "g8", label: "O-O" };
        return { from: "e8", to: "c8", label: "O-O-O" };
      }
      return null;
    }

    function normalizeArrowEntries(moves, meta = null, entries = null) {
      const source = Array.isArray(entries) && entries.length ? entries : (Array.isArray(moves) ? moves : []);
      const out = [];
      const seen = new Set();
      for (let i = 0; i < source.length && out.length < 4; i += 1) {
        const raw = source[i];
        const uci = typeof raw === "string" ? raw : (typeof raw?.uci === "string" ? raw.uci : "");
        if (!isValidUciMove(uci) || seen.has(uci)) continue;
        seen.add(uci);
        const castle = resolveCastlingVisual(uci, lastFen);
        const isObj = raw && typeof raw === "object";
        const fallbackGambit = !isObj && i === 0 && !!(meta && (meta.isGambit || meta.isTrap));
        out.push({
          uci,
          score: isObj ? (raw.score ?? null) : null,
          winRate: isObj ? (raw.winRate ?? null) : null,
          isGambit: isObj ? !!(raw.isGambit || raw.isTrap) : fallbackGambit,
          isTrap: isObj ? !!raw.isTrap : (!isObj && i === 0 && !!meta?.isTrap),
          gambitName: isObj ? String(raw.gambitName || "") : (fallbackGambit ? String(meta?.label || "") : ""),
          isCastle: isObj ? (!!raw.isCastle || !!castle) : !!castle,
          castleLabel: isObj && raw.castleLabel ? String(raw.castleLabel) : (castle?.label || ""),
        });
      }
      return out;
    }

    function renderArrows(moves, premove = false, meta = null, entries = null) {
      try {
        const normalized = normalizeArrowEntries(moves, meta, entries);
        clearArrows(false);
        window.__angchessArrowPremove = !!premove;
        activeArrowEntries = normalized;
        activeMoves = normalized.map((e) => e.uci);
        activeArrowMeta = meta && typeof meta === "object" ? meta : null;
        if (!window.__angchessVisualsEnabled || isChesscomAnalysis()) return;
        for (let i = normalized.length - 1; i >= 0; i -= 1) {
          try {
            drawMoveOverlay(normalized[i], i);
          } catch (err) {
            console.error("[AngChess] drawMoveOverlay error:", err);
          }
        }
      } catch (err) {
        console.error("[AngChess] renderArrows error:", err);
      }
    }

    const GAMBIT_ARROW_COLORS = Object.freeze(["#ef4444", "#f87171", "#fca5a5", "#f87171"]);

    function drawMoveOverlay(entryOrUci, rankIdx) {
      if (!window.__angchessVisualsEnabled || isChesscomAnalysis()) return;
      const boardEl = findBoard(site);
      if (!boardEl) return;
      const bRect = boardEl.getBoundingClientRect();
      if (bRect.width < 160 || bRect.height < 160) return;

      const entry = typeof entryOrUci === "string"
        ? { uci: entryOrUci, isGambit: false, isTrap: false, gambitName: "", isCastle: false, castleLabel: "" }
        : entryOrUci;
      const uci = entry?.uci;
      if (!isValidUciMove(uci)) return;

      const flipped = isBoardFlipped(boardEl);
      const castleInfo = resolveCastlingVisual(uci, lastFen) || (entry.isCastle && entry.castleLabel ? { from: uci.slice(0, 2), to: uci.slice(2, 4), label: entry.castleLabel } : null);
      const fromSq = castleInfo ? castleInfo.from : uci.slice(0, 2);
      const toSq = castleInfo ? castleInfo.to : uci.slice(2, 4);
      const rect = measureBoardRect(boardEl, fromSq, flipped);
      const sqSize = Math.min(rect.width, rect.height) / 8;
      const styleCfg = ARROW_STYLE.ranks[rankIdx] ?? ARROW_STYLE.ranks.at(-1);
      const isPrimary = rankIdx === 0;
      const isGambitMove = !!(entry.isGambit || entry.isTrap);
      const isGambitTop = isPrimary && isGambitMove;
      const activeGradientColors = isGambitMove ? GAMBIT_ARROW_COLORS : ARROW_STYLE.colors;
      const motionAllowed = !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      const strokePaint = isPrimary ? "url(#angchess-rgb-gradient)" : (isGambitMove ? "#f87171" : styleCfg.color);

      const pFrom = squareCenterPx(fromSq, flipped, rect.width, rect.height);
      const pTo = squareCenterPx(toSq, flipped, rect.width, rect.height);
      if (!pFrom || !pTo) return;

      const dx = pTo.x - pFrom.x;
      const dy = pTo.y - pFrom.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 1) return;

      const ux = dx / dist;
      const uy = dy / dist;
      const nx = -uy;
      const ny = ux;
      const headLen = Math.min(sqSize * ARROW_STYLE.headLengthRatio, dist * 0.38);
      const headW = sqSize * ARROW_STYLE.headWidthRatio;
      const shaftW = Math.max(isPrimary ? 6 : 4, sqSize * ARROW_STYLE.shaftWidthRatio * styleCfg.widthRatio);
      const shaftEnd = { x: pTo.x - ux * headLen, y: pTo.y - uy * headLen };
      const SVG_NS = "http://www.w3.org/2000/svg";

      const host = document.createElement("div");
      host.className = ARROW_HOST_CLASS;
      host.style.cssText = [
        "all:initial",
        "position:fixed",
        "left:" + rect.left + "px",
        "top:" + rect.top + "px",
        "width:" + rect.width + "px",
        "height:" + rect.height + "px",
        "overflow:visible",
        "pointer-events:none",
        "z-index:2147483647",
      ].join(";");

      const shadow = host.attachShadow({ mode: "closed" });
      const svg = document.createElementNS(SVG_NS, "svg");
      svg.classList.add("angchess-move-arrow");
      svg.setAttribute("width", String(rect.width));
      svg.setAttribute("height", String(rect.height));
      svg.setAttribute("viewBox", "0 0 " + rect.width + " " + rect.height);
      svg.style.cssText = [
        "position:absolute",
        "inset:0",
        "width:100%",
        "height:100%",
        "overflow:visible",
        "pointer-events:none",
      ].join(";");

      const cssEl = document.createElement("style");
      cssEl.textContent = `
        @keyframes angchess-flow {
          from { stroke-dashoffset: 0; }
          to { stroke-dashoffset: -64px; }
        }
        @keyframes angchess-pulse {
          0% { opacity: .95; transform: scale(.72); }
          70%, 100% { opacity: 0; transform: scale(1.45); }
        }
        @keyframes angchess-target-orbit {
          from { stroke-dashoffset: 0; }
          to { stroke-dashoffset: var(--angchess-orbit-distance, -240px); }
        }
        @keyframes angchess-target-breathe {
          0%, 100% { opacity: .34; }
          50% { opacity: .68; }
        }
        .angchess-flow { animation: angchess-flow .9s linear infinite; }
        .angchess-pulse {
          animation: angchess-pulse 1.35s ease-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }
        .angchess-target-glow { animation: angchess-target-breathe 1.8s ease-in-out infinite; }
        .angchess-target-runner { animation: angchess-target-orbit var(--angchess-orbit-duration, 1.8s) linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .angchess-flow, .angchess-pulse, .angchess-target-glow, .angchess-target-runner { animation: none; }
        }
      `;

      const defs = document.createElementNS(SVG_NS, "defs");
      const linGrad = document.createElementNS(SVG_NS, "linearGradient");
      linGrad.id = "angchess-rgb-gradient";
      linGrad.setAttribute("gradientUnits", "userSpaceOnUse");
      linGrad.setAttribute("x1", String(pFrom.x));
      linGrad.setAttribute("y1", String(pFrom.y));
      linGrad.setAttribute("x2", String(pTo.x));
      linGrad.setAttribute("y2", String(pTo.y));
      activeGradientColors.forEach((col, idx, arr) => {
        const stop = document.createElementNS(SVG_NS, "stop");
        stop.setAttribute("offset", (idx / (arr.length - 1)) * 100 + "%");
        stop.setAttribute("stop-color", col);
        if (isPrimary && motionAllowed) {
          const anim = document.createElementNS(SVG_NS, "animate");
          anim.setAttribute("attributeName", "stop-color");
          anim.setAttribute("dur", ARROW_STYLE.cycleSeconds + "s");
          anim.setAttribute("repeatCount", "indefinite");
          anim.setAttribute("values", [...arr.slice(idx), ...arr.slice(0, idx), col].join(";"));
          stop.append(anim);
        }
        linGrad.append(stop);
      });

      const filter = document.createElementNS(SVG_NS, "filter");
      filter.id = "angchess-rgb-glow";
      filter.setAttribute("filterUnits", "userSpaceOnUse");
      filter.setAttribute("x", "0");
      filter.setAttribute("y", "0");
      filter.setAttribute("width", String(rect.width));
      filter.setAttribute("height", String(rect.height));
      const blur = document.createElementNS(SVG_NS, "feGaussianBlur");
      blur.setAttribute("stdDeviation", String(Math.max(3, sqSize * ARROW_STYLE.glowBlurRatio)));
      filter.append(blur);
      defs.append(linGrad, filter);

      const inset = Math.max(2, sqSize * ARROW_STYLE.targetFrameInsetRatio);
      const frameSize = sqSize - inset * 2;
      const frameX = pTo.x - sqSize / 2 + inset;
      const frameY = pTo.y - sqSize / 2 + inset;
      const frameR = sqSize * ARROW_STYLE.targetFrameRadiusRatio;
      const frameW = Math.max(2.25, sqSize * ARROW_STYLE.targetFrameWidthRatio);
      const perim = 4 * (frameSize - 2 * frameR) + 2 * Math.PI * frameR;
      const runnerLen = Math.max(sqSize * 0.48, perim * 0.16);

      const setupTargetRect = (el) => {
        el.setAttribute("x", String(frameX));
        el.setAttribute("y", String(frameY));
        el.setAttribute("width", String(frameSize));
        el.setAttribute("height", String(frameSize));
        el.setAttribute("rx", String(frameR));
        el.setAttribute("ry", String(frameR));
        el.setAttribute("shape-rendering", "geometricPrecision");
      };

      let targetPaint = isGambitMove ? "#ef4444" : styleCfg.color;
      if (isPrimary) {
        const tGrad = document.createElementNS(SVG_NS, "linearGradient");
        tGrad.id = "angchess-target-rgb-gradient";
        tGrad.setAttribute("gradientUnits", "userSpaceOnUse");
        tGrad.setAttribute("x1", String(frameX));
        tGrad.setAttribute("y1", String(frameY));
        tGrad.setAttribute("x2", String(frameX + frameSize));
        tGrad.setAttribute("y2", String(frameY + frameSize));
        const loopCols = [...activeGradientColors, activeGradientColors[0]];
        loopCols.forEach((col, idx) => {
          const stop = document.createElementNS(SVG_NS, "stop");
          stop.setAttribute("offset", (idx / (loopCols.length - 1)) * 100 + "%");
          stop.setAttribute("stop-color", col);
          tGrad.append(stop);
        });
        if (motionAllowed) {
          const aTr = document.createElementNS(SVG_NS, "animateTransform");
          aTr.setAttribute("attributeName", "gradientTransform");
          aTr.setAttribute("type", "rotate");
          aTr.setAttribute("from", "0 " + pTo.x + " " + pTo.y);
          aTr.setAttribute("to", "360 " + pTo.x + " " + pTo.y);
          aTr.setAttribute("dur", ARROW_STYLE.cycleSeconds + "s");
          aTr.setAttribute("repeatCount", "indefinite");
          tGrad.append(aTr);
        }
        defs.append(tGrad);
        targetPaint = "url(#angchess-target-rgb-gradient)";
      }

      const targetFill = document.createElementNS(SVG_NS, "rect");
      setupTargetRect(targetFill);
      targetFill.setAttribute("fill", targetPaint);
      targetFill.setAttribute("opacity", isPrimary ? "0.09" : "0.055");

      const targetBackdrop = document.createElementNS(SVG_NS, "rect");
      setupTargetRect(targetBackdrop);
      targetBackdrop.setAttribute("fill", "none");
      targetBackdrop.setAttribute("stroke", isGambitTop ? "#facc15" : "#070a13d9");
      targetBackdrop.setAttribute("stroke-width", String(frameW + Math.max(3, sqSize * 0.055)));
      if (isGambitTop) targetBackdrop.setAttribute("opacity", "0.9");

      const targetGlow = document.createElementNS(SVG_NS, "rect");
      targetGlow.classList.add("angchess-target-glow");
      setupTargetRect(targetGlow);
      targetGlow.setAttribute("fill", "none");
      targetGlow.setAttribute("stroke", targetPaint);
      targetGlow.setAttribute("stroke-width", String(frameW * ARROW_STYLE.targetFrameGlowMultiplier));
      targetGlow.setAttribute("filter", "url(#angchess-rgb-glow)");

      const targetFrame = document.createElementNS(SVG_NS, "rect");
      targetFrame.classList.add("angchess-target-frame");
      setupTargetRect(targetFrame);
      targetFrame.setAttribute("fill", "none");
      targetFrame.setAttribute("stroke", targetPaint);
      targetFrame.setAttribute("stroke-width", String(frameW));
      targetFrame.setAttribute("opacity", String(styleCfg.frameOpacity));

      const setupRunner = (el) => {
        el.classList.add("angchess-target-runner");
        setupTargetRect(el);
        el.setAttribute("fill", "none");
        el.setAttribute("stroke-dasharray", runnerLen + " " + (perim - runnerLen));
        el.setAttribute("stroke-linecap", "round");
        el.style.setProperty("--angchess-orbit-duration", styleCfg.orbitSeconds + "s");
        el.style.setProperty("--angchess-orbit-distance", -perim + "px");
        el.style.animationDirection = rankIdx % 2 === 0 ? "normal" : "reverse";
      };

      const runnerOuter = document.createElementNS(SVG_NS, "rect");
      setupRunner(runnerOuter);
      runnerOuter.setAttribute("stroke", targetPaint);
      runnerOuter.setAttribute("stroke-width", String(frameW * 2.5));
      runnerOuter.setAttribute("opacity", "0.92");
      runnerOuter.setAttribute("filter", "url(#angchess-rgb-glow)");

      const runnerCore = document.createElementNS(SVG_NS, "rect");
      setupRunner(runnerCore);
      runnerCore.setAttribute("stroke", "#ffffff");
      runnerCore.setAttribute("stroke-width", String(Math.max(1, frameW * 0.44)));
      runnerCore.setAttribute("opacity", "0.96");

      const setupShaftLine = (line) => {
        line.setAttribute("x1", String(pFrom.x));
        line.setAttribute("y1", String(pFrom.y));
        line.setAttribute("x2", String(shaftEnd.x + ux * 2));
        line.setAttribute("y2", String(shaftEnd.y + uy * 2));
        line.setAttribute("stroke-linecap", "round");
      };

      const glowLine = document.createElementNS(SVG_NS, "line");
      setupShaftLine(glowLine);
      glowLine.setAttribute("stroke", isGambitTop ? "#facc15" : strokePaint);
      glowLine.setAttribute("stroke-width", String(shaftW * ARROW_STYLE.glowWidthMultiplier));
      glowLine.setAttribute("opacity", isGambitTop ? "0.6" : (isPrimary ? "0.55" : "0.24"));
      glowLine.setAttribute("filter", "url(#angchess-rgb-glow)");

      const borderLine = document.createElementNS(SVG_NS, "line");
      setupShaftLine(borderLine);
      borderLine.setAttribute("stroke", isGambitTop ? "#facc15" : "#111c");
      borderLine.setAttribute("stroke-width", String(shaftW + Math.max(isGambitTop ? 4.5 : 4, sqSize * (isGambitTop ? 0.08 : 0.07))));

      const mainLine = document.createElementNS(SVG_NS, "line");
      setupShaftLine(mainLine);
      mainLine.setAttribute("stroke", strokePaint);
      mainLine.setAttribute("stroke-width", String(shaftW));
      mainLine.setAttribute("opacity", String(styleCfg.opacity));

      const flowLine = document.createElementNS(SVG_NS, "line");
      setupShaftLine(flowLine);
      if (isPrimary) flowLine.classList.add("angchess-flow");
      flowLine.setAttribute("stroke", "#ffffff");
      flowLine.setAttribute("stroke-width", String(Math.max(1.5, shaftW * 0.18)));
      flowLine.setAttribute("stroke-dasharray", Math.max(7, sqSize * 0.12) + " " + Math.max(12, sqSize * 0.22));
      flowLine.setAttribute("opacity", "0.82");

      const headPoly = document.createElementNS(SVG_NS, "polygon");
      headPoly.setAttribute(
        "points",
        [
          pTo.x + "," + pTo.y,
          shaftEnd.x + (nx * headW) / 2 + "," + (shaftEnd.y + (ny * headW) / 2),
          shaftEnd.x - (nx * headW) / 2 + "," + (shaftEnd.y - (ny * headW) / 2),
        ].join(" ")
      );
      headPoly.setAttribute("fill", strokePaint);
      headPoly.setAttribute("stroke", isGambitTop ? "#facc15" : "#101018");
      headPoly.setAttribute("stroke-width", String(Math.max(isGambitTop ? 2.5 : 2, sqSize * (isGambitTop ? 0.052 : 0.045))));
      headPoly.setAttribute("stroke-linejoin", "round");
      headPoly.setAttribute("opacity", String(styleCfg.opacity));

      const headGlow = headPoly.cloneNode(false);
      headGlow.removeAttribute("stroke");
      headGlow.setAttribute("opacity", "0.58");
      headGlow.setAttribute("filter", "url(#angchess-rgb-glow)");

      const originDot = document.createElementNS(SVG_NS, "circle");
      originDot.setAttribute("cx", String(pFrom.x));
      originDot.setAttribute("cy", String(pFrom.y));
      originDot.setAttribute("r", String(sqSize * ARROW_STYLE.originRadiusRatio));
      originDot.setAttribute("fill", "#080914cc");
      originDot.setAttribute("stroke", strokePaint);
      originDot.setAttribute("stroke-width", String(Math.max(2, sqSize * 0.035)));

      const pulseRing = document.createElementNS(SVG_NS, "circle");
      if (isPrimary) pulseRing.classList.add("angchess-pulse");
      pulseRing.setAttribute("cx", String(pFrom.x));
      pulseRing.setAttribute("cy", String(pFrom.y));
      pulseRing.setAttribute("r", String(sqSize * ARROW_STYLE.originRadiusRatio * 1.35));
      pulseRing.setAttribute("fill", "none");
      pulseRing.setAttribute("stroke", strokePaint);
      pulseRing.setAttribute("stroke-width", String(Math.max(2, sqSize * 0.045)));

      const badgeX = pTo.x - ux * headLen * 0.58 + nx * sqSize * 0.18;
      const badgeY = pTo.y - uy * headLen * 0.58 + ny * sqSize * 0.18;
      const badgeCircle = document.createElementNS(SVG_NS, "circle");
      badgeCircle.setAttribute("cx", String(badgeX));
      badgeCircle.setAttribute("cy", String(badgeY));
      badgeCircle.setAttribute("r", String(Math.max(7, sqSize * 0.105)));
      badgeCircle.setAttribute("fill", "#090c15e8");
      badgeCircle.setAttribute("stroke", strokePaint);
      badgeCircle.setAttribute("stroke-width", String(Math.max(1.5, sqSize * 0.025)));

      const badgeText = document.createElementNS(SVG_NS, "text");
      badgeText.setAttribute("x", String(badgeX));
      badgeText.setAttribute("y", String(badgeY));
      badgeText.setAttribute("dy", ".35em");
      badgeText.setAttribute("fill", "#ffffff");
      badgeText.setAttribute("font-size", String(Math.max(9, sqSize * 0.13)));
      badgeText.setAttribute("font-family", "system-ui, sans-serif");
      badgeText.setAttribute("font-weight", "800");
      badgeText.setAttribute("text-anchor", "middle");
      badgeText.textContent = String(rankIdx + 1);

      svg.append(defs, targetFill, targetBackdrop, targetGlow, targetFrame, runnerOuter, runnerCore, glowLine, borderLine, mainLine);
      if (isPrimary) svg.append(pulseRing, flowLine, originDot);
      svg.append(headGlow, headPoly, badgeCircle, badgeText);

      if (castleInfo && rankIdx <= 1) {
        const midX = (pFrom.x + pTo.x) / 2;
        const midY = (pFrom.y + pTo.y) / 2;
        const cFont = Math.max(9.5, Math.min(13, sqSize * 0.21));
        const cPadX = Math.max(6, sqSize * 0.12);
        const cW = Math.max(sqSize * 0.62, castleInfo.label.length * cFont * 0.64 + cPadX * 2);
        const cH = Math.max(17, sqSize * 0.3);
        const castleGroup = document.createElementNS(SVG_NS, "g");
        castleGroup.setAttribute("class", "angchess-castle-pill");
        const cRect = document.createElementNS(SVG_NS, "rect");
        cRect.setAttribute("x", String(midX - cW / 2));
        cRect.setAttribute("y", String(midY - cH / 2));
        cRect.setAttribute("width", String(cW));
        cRect.setAttribute("height", String(cH));
        cRect.setAttribute("rx", String(cH / 2));
        cRect.setAttribute("ry", String(cH / 2));
        cRect.setAttribute("fill", "rgba(20, 18, 16, 0.94)");
        cRect.setAttribute("stroke", isGambitMove ? "#ef4444" : (isPrimary ? "#d4af37" : styleCfg.color));
        cRect.setAttribute("stroke-width", "1.5");
        const cText = document.createElementNS(SVG_NS, "text");
        cText.setAttribute("x", String(midX));
        cText.setAttribute("y", String(midY));
        cText.setAttribute("dy", ".35em");
        cText.setAttribute("fill", "#ffffff");
        cText.setAttribute("font-size", String(cFont));
        cText.setAttribute("font-family", "'JetBrains Mono', 'Consolas', monospace");
        cText.setAttribute("font-weight", "800");
        cText.setAttribute("text-anchor", "middle");
        cText.textContent = castleInfo.label;
        castleGroup.append(cRect, cText);
        svg.append(castleGroup);
      }

      if (isPrimary && isGambitMove && entry.gambitName) {
        const rawLbl = String(entry.gambitName).trim();
        if (rawLbl) {
          const lbl = rawLbl.length > 26 ? rawLbl.slice(0, 25).trim() + "…" : rawLbl;
          const lblFont = Math.max(9.5, Math.min(12.5, sqSize * 0.165));
          const lblW = Math.min(rect.width - 12, Math.max(sqSize * 1.15, lbl.length * lblFont * 0.58 + 16));
          const lblH = Math.max(18, lblFont + 8);
          const lblX = clamp(pTo.x, lblW / 2 + 4, Math.max(lblW / 2 + 4, rect.width - lblW / 2 - 4));
          const belowY = frameY + frameSize + 4;
          const lblY = belowY + lblH + 2 <= rect.height ? belowY : Math.max(4, frameY - lblH - 4);
          const lblGroup = document.createElementNS(SVG_NS, "g");
          lblGroup.setAttribute("class", "angchess-gambit-label");
          const lRect = document.createElementNS(SVG_NS, "rect");
          lRect.setAttribute("x", String(lblX - lblW / 2));
          lRect.setAttribute("y", String(lblY));
          lRect.setAttribute("width", String(lblW));
          lRect.setAttribute("height", String(lblH));
          lRect.setAttribute("rx", "5");
          lRect.setAttribute("ry", "5");
          lRect.setAttribute("fill", "rgba(20, 18, 16, 0.92)");
          lRect.setAttribute("stroke", "#ef4444");
          lRect.setAttribute("stroke-opacity", "0.78");
          lRect.setAttribute("stroke-width", "1.2");
          const lText = document.createElementNS(SVG_NS, "text");
          lText.setAttribute("x", String(lblX));
          lText.setAttribute("y", String(lblY + lblH / 2));
          lText.setAttribute("dy", ".35em");
          lText.setAttribute("fill", "#fee2e2");
          lText.setAttribute("font-size", String(lblFont));
          lText.setAttribute("font-family", "'Inter', -apple-system, BlinkMacSystemFont, 'Roboto', sans-serif");
          lText.setAttribute("font-weight", "700");
          lText.setAttribute("text-anchor", "middle");
          lText.textContent = lbl;
          lblGroup.append(lRect, lText);
          svg.append(lblGroup);
        }
      }

      shadow.append(cssEl, svg);
      if (window.__angchessArrowPremove) host.style.opacity = "0.45";
      document.documentElement.append(host);
      arrowHosts.push(host);
    }

    async function executeMove(uci, expectedFen, delayMs, actionId) {
      if (!isValidUciMove(uci)) return { ok: false, message: "Formato de jugada sugerida no válido" };
      const waitMs = Math.max(0, Math.min(30000, Number(delayMs) || 0));
      if (waitMs > 0) await sleep(waitMs);
      if (actionId !== autoplaySeq) return { ok: false, message: "Jugada automática cancelada" };
      if (!isPageActive()) return { ok: false, message: "La pestaña de la partida no está visible o activa" };

      const pos = readBoardPosition(site);
      if (!pos.ok) return { ok: false, message: pos.error };
      if (!samePositionCore(pos.fen, expectedFen)) {
        return { ok: false, message: "El tablero cambió; se canceló la jugada anterior" };
      }
      const turn = pos.fen.split(/\s+/)[1];
      if (!pos.playerColor || turn !== pos.playerColor) {
        return { ok: false, message: "Cancelado: no es el turno del jugador" };
      }

      let nextPlacement;
      try {
        const board = new Chess(pos.fen);
        const startPiece = board.get(uci.slice(0, 2));
        if (!startPiece || startPiece.color !== pos.playerColor) {
          return { ok: false, message: "La pieza inicial no pertenece al jugador" };
        }
        board.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
        nextPlacement = board.fen().split(" ", 1)[0];
      } catch {
        return { ok: false, message: "Se rechazó una jugada ilegal en la posición actual" };
      }

      const boardEl = findBoard(site);
      if (!boardEl) return { ok: false, message: "El tablero desapareció antes de ejecutar la jugada" };
      const flipped = isBoardFlipped(boardEl);
      const fromSq = uci.slice(0, 2);
      const toSq = uci.slice(2, 4);
      const rect = measureBoardRect(boardEl, fromSq, flipped);
      const pFrom = squareCenterPx(fromSq, flipped, rect.width, rect.height);
      const pTo = squareCenterPx(toSq, flipped, rect.width, rect.height);
      if (!pFrom || !pTo) return { ok: false, message: "No se pudieron calcular las casillas de la jugada" };

      const clientFrom = { x: rect.left + pFrom.x, y: rect.top + pFrom.y };
      const clientTo = { x: rect.left + pTo.x, y: rect.top + pTo.y };
      if (![clientFrom.x, clientFrom.y, clientTo.x, clientTo.y].every(Number.isFinite)) {
        return { ok: false, message: "Coordenadas de entrada no válidas rechazadas" };
      }
      if (!isPageActive()) return { ok: false, message: "La página perdió el foco antes de ejecutar" };
      if (actionId !== autoplaySeq) return { ok: false, message: "Jugada automática cancelada" };

      await dispatchDrag(boardEl, clientFrom, clientTo, actionId);
      if (uci[4]) await clickPromotionPiece(uci[4], actionId);
      await sleep(260);

      let after = readBoardPosition(site);
      if (after.ok && fenPlacement(after.fen) === nextPlacement) {
        return { ok: true, message: "Ejecutada " + uci };
      }
      if (!after.ok || fenPlacement(after.fen) !== fenPlacement(pos.fen)) {
        return { ok: false, message: "El tablero cambió pero no coincide con la jugada sugerida" };
      }
      if (!isPageActive()) return { ok: false, message: "La página perdió el foco antes del segundo intento" };
      if (actionId !== autoplaySeq) return { ok: false, message: "Jugada automática cancelada" };

      await dispatchClickMove(boardEl, clientFrom, clientTo, actionId);
      if (uci[4]) await clickPromotionPiece(uci[4], actionId);
      await sleep(260);

      after = readBoardPosition(site);
      if (after.ok && fenPlacement(after.fen) === nextPlacement) {
        return { ok: true, message: "Ejecutada " + uci };
      }
      return { ok: false, message: "El sitio no aceptó el arrastre o clic automático" };
    }

    async function dispatchDrag(boardEl, fromPt, toPt, actionId) {
      dispatchPointerMouse(hitTestTarget(boardEl, fromPt), "down", fromPt, 1);
      await sleep(35);
      if (actionId !== autoplaySeq) return;
      const mid = { x: (fromPt.x + toPt.x) / 2, y: (fromPt.y + toPt.y) / 2 };
      dispatchPointerMouse(hitTestTarget(boardEl, mid), "move", mid, 1);
      await sleep(35);
      if (actionId !== autoplaySeq) return;
      const endTarget = hitTestTarget(boardEl, toPt);
      dispatchPointerMouse(endTarget, "move", toPt, 1);
      dispatchPointerMouse(endTarget, "up", toPt, 0);
    }

    async function dispatchClickMove(boardEl, fromPt, toPt, actionId) {
      dispatchClickPair(hitTestTarget(boardEl, fromPt), fromPt);
      await sleep(70);
      if (actionId !== autoplaySeq) return;
      dispatchClickPair(hitTestTarget(boardEl, toPt), toPt);
    }

    function dispatchPointerMouse(target, kind, pt, buttons) {
      target.dispatchEvent(new PointerEvent("pointer" + kind, {
        bubbles: true,
        cancelable: true,
        composed: true,
        view: window,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: true,
        button: kind === "move" ? -1 : 0,
        buttons,
        clientX: pt.x,
        clientY: pt.y,
      }));
      target.dispatchEvent(new MouseEvent("mouse" + kind, {
        bubbles: true,
        cancelable: true,
        composed: true,
        view: window,
        button: 0,
        buttons,
        clientX: pt.x,
        clientY: pt.y,
      }));
    }

    function dispatchClickPair(target, pt) {
      dispatchPointerMouse(target, "down", pt, 1);
      dispatchPointerMouse(target, "up", pt, 0);
      target.dispatchEvent(new MouseEvent("click", {
        bubbles: true,
        cancelable: true,
        composed: true,
        view: window,
        button: 0,
        clientX: pt.x,
        clientY: pt.y,
      }));
    }

    function hitTestTarget(boardEl, pt) {
      return document.elementsFromPoint(pt.x, pt.y).find((el) => boardEl.contains(el)) ?? boardEl;
    }

    async function clickPromotionPiece(promo, actionId) {
      await sleep(100);
      if (actionId !== autoplaySeq) return false;
      for (const sel of site.promotionSelectors?.[promo] ?? []) {
        const el = document.querySelector(sel);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) continue;
        dispatchClickPair(el, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
        return true;
      }
      return false;
    }
  }

  function isPageActive() {
    return document.visibilityState === "visible" && document.hasFocus();
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  const INITIAL_PLACEMENT = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR";
  let liveGame = null;
  let liveGamePly = 0;

  function syncLiveGameFromPlacement(placement) {
    try {
      if (placement === INITIAL_PLACEMENT) {
        liveGame = new Chess();
        liveGamePly = 0;
        return { matched: true, fen: liveGame.fen(), plyCount: 0, isInitial: true };
      }
      if (!liveGame) return { matched: false };

      if (liveGame.fen().split(" ", 1)[0] === placement) {
        return { matched: true, fen: liveGame.fen(), plyCount: liveGamePly, isInitial: liveGamePly === 0 };
      }

      // 1-ply forward legal move deduction
      const moves1 = liveGame.moves({ verbose: true });
      for (let i = 0; i < moves1.length; i += 1) {
        liveGame.move(moves1[i]);
        if (liveGame.fen().split(" ", 1)[0] === placement) {
          liveGamePly += 1;
          return { matched: true, fen: liveGame.fen(), plyCount: liveGamePly, isInitial: false };
        }
        liveGame.undo();
      }

      // 1-ply takeback deduction
      const undone = liveGame.undo();
      if (undone) {
        if (liveGame.fen().split(" ", 1)[0] === placement) {
          liveGamePly = Math.max(0, liveGamePly - 1);
          return { matched: true, fen: liveGame.fen(), plyCount: liveGamePly, isInitial: liveGamePly === 0 };
        }
        liveGame.move(undone);
      }

      // 2-ply forward deduction (capped for mobile CPU safety)
      if (moves1.length <= 45) {
        for (let i = 0; i < moves1.length; i += 1) {
          liveGame.move(moves1[i]);
          const moves2 = liveGame.moves({ verbose: true });
          for (let j = 0; j < moves2.length; j += 1) {
            liveGame.move(moves2[j]);
            if (liveGame.fen().split(" ", 1)[0] === placement) {
              liveGamePly += 2;
              return { matched: true, fen: liveGame.fen(), plyCount: liveGamePly, isInitial: false };
            }
            liveGame.undo();
          }
          liveGame.undo();
        }
      }

      // Discontinuity (jumped to another game or unusual position): reset cleanly for board fallback
      liveGame = null;
      liveGamePly = 0;
      return { matched: false };
    } catch (err) {
      console.error("[AngChess] liveGame sync error:", err);
      liveGame = null;
      liveGamePly = 0;
      return { matched: false };
    }
  }

  function readBoardPosition(site) {
    const boardEl = findBoard(site);
    if (!boardEl) {
      return { ok: false, error: "No se encontró tablero de " + site.id + ". Abre una partida o análisis." };
    }
    const pieceScan = site.id === "chess.com" ? readChessComPieces(boardEl, site) : readLichessPieces(boardEl, site);
    if (!pieceScan.ok) return pieceScan;

    const playerColor = isBoardFlipped(boardEl) ? "b" : "w";
    const matchedDom = readMatchingMoveList(site, pieceScan.placement);
    if (matchedDom) {
      liveGame = matchedDom.board;
      liveGamePly = matchedDom.plyCount;
      return {
        ok: true,
        fen: matchedDom.fen,
        source: site.id,
        playerColor,
        confidence: "full",
        diagnostic: "Tablero sincronizado (" + matchedDom.plyCount + " medias jugadas).",
      };
    }

    const tracked = syncLiveGameFromPlacement(pieceScan.placement);
    if (tracked.matched) {
      return {
        ok: true,
        fen: tracked.fen,
        source: site.id,
        playerColor,
        confidence: "full",
        diagnostic: tracked.isInitial
          ? "Posición inicial estándar detectada."
          : "Tablero sincronizado (" + tracked.plyCount + " medias jugadas).",
      };
    }

    const fallbackMoves = readMoveList(site);
    const turn = inferTurnFromClocks(boardEl, site, playerColor) ?? (fallbackMoves.length % 2 === 0 ? "w" : "b");
    return {
      ok: true,
      fen: pieceScan.placement + " " + turn + " - - 0 1",
      source: site.id,
      playerColor,
      confidence: "placement-only",
      diagnostic: "Historial no disponible; usando piezas visibles (enroque desconocido).",
    };
  }

  function findBoard(site) {
    for (const sel of site.boardSelectors) {
      const candidates = [...document.querySelectorAll(sel)];
      const match = candidates.find((el) => {
        const r = el.getBoundingClientRect();
        return r.width >= 160 && r.height >= 160;
      });
      if (match) return match;
    }
    return null;
  }

  function readChessComPieces(boardEl, site) {
    const pieces = [];
    for (const el of boardEl.querySelectorAll(site.pieceSelector)) {
      const classes = [...el.classList];
      const pc = classes.find((cls) => /^[wb][prnbqk]$/.test(cls));
      const sq = classes.find((cls) => /^square-[1-8][1-8]$/.test(cls));
      if (!pc || !sq) continue;
      pieces.push({
        file: Number(sq.at(-2)) - 1,
        rank: Number(sq.at(-1)) - 1,
        value: encodePieceChar(pc[0], pc[1]),
      });
    }
    return assemblePlacement(pieces);
  }

  function readLichessPieces(boardEl, site) {
    const rect = boardEl.getBoundingClientRect();
    if (rect.width < 160 || rect.height < 160) {
      return { ok: false, error: "Tamaño de tablero de Lichess no válido para analizar." };
    }
    const flipped = isBoardFlipped(boardEl);
    const pieces = [];
    const roleClasses = ["pawn", "knight", "bishop", "rook", "queen", "king"];
    const roleChars = ["p", "n", "b", "r", "q", "k"];
    for (const el of boardEl.querySelectorAll(site.pieceSelector)) {
      const color = el.classList.contains("white") ? "w" : el.classList.contains("black") ? "b" : null;
      const roleIdx = roleClasses.findIndex((cls) => el.classList.contains(cls));
      if (!color || roleIdx < 0) continue;
      const pRect = el.getBoundingClientRect();
      const visualFile = clampIndex(Math.floor(((pRect.left + pRect.width / 2 - rect.left) / rect.width) * 8));
      const visualRank = clampIndex(Math.floor(((pRect.top + pRect.height / 2 - rect.top) / rect.height) * 8));
      pieces.push({
        file: flipped ? 7 - visualFile : visualFile,
        rank: flipped ? visualRank : 7 - visualRank,
        value: encodePieceChar(color, roleChars[roleIdx]),
      });
    }
    return assemblePlacement(pieces);
  }

  function inferTurnFromClocks(boardEl, site, playerColor) {
    for (const sel of site.activeClockSelectors ?? []) {
      const clocks = [...document.querySelectorAll(sel)].filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      });
      if (clocks.length !== 1) continue;
      const bRect = boardEl.getBoundingClientRect();
      const cRect = clocks[0].getBoundingClientRect();
      const clockCy = cRect.top + cRect.height / 2;
      const boardCy = bRect.top + bRect.height / 2;
      return clockCy >= boardCy ? playerColor : (playerColor === "w" ? "b" : "w");
    }
    return null;
  }

  function clampIndex(idx) {
    return Math.max(0, Math.min(7, idx));
  }

  function encodePieceChar(color, type) {
    return color === "w" ? type.toUpperCase() : type;
  }

  function assemblePlacement(pieces) {
    if (pieces.length < 2 || pieces.length > 32) {
      return { ok: false, error: "Cantidad de piezas no válida (" + pieces.length + ")." };
    }
    const grid = new Map();
    for (const p of pieces) {
      if (![p.file, p.rank].every((v) => Number.isInteger(v) && v >= 0 && v < 8)) {
        return { ok: false, error: "Coordenada de pieza fuera del tablero." };
      }
      const key = p.file + "," + p.rank;
      if (grid.has(key)) return { ok: false, error: "Dos piezas detectadas en la misma casilla." };
      grid.set(key, p.value);
    }
    const vals = [...grid.values()];
    if (vals.filter((v) => v === "K").length !== 1 || vals.filter((v) => v === "k").length !== 1) {
      return { ok: false, error: "El tablero debe tener exactamente un rey blanco y uno negro." };
    }
    const ranks = [];
    for (let rank = 7; rank >= 0; rank -= 1) {
      let empty = 0;
      let row = "";
      for (let file = 0; file < 8; file += 1) {
        const ch = grid.get(file + "," + rank);
        if (ch) {
          if (empty) row += String(empty);
          empty = 0;
          row += ch;
        } else {
          empty += 1;
        }
      }
      if (empty) row += String(empty);
      ranks.push(row);
    }
    return { ok: true, placement: ranks.join("/") };
  }

  function readMoveList(site) {
    for (const sel of site.moveSelectors) {
      const nodes = [...document.querySelectorAll(sel)];
      if (!nodes.length) continue;
      const moves = nodes.flatMap((el) => parseSanTokens(el.textContent ?? "")).filter(Boolean);
      if (moves.length) return moves;
    }
    return [];
  }

  function readMatchingMoveList(site, targetPlacement) {
    for (const sel of site.moveSelectors) {
      const nodes = [...document.querySelectorAll(sel)];
      if (!nodes.length) continue;
      const moves = nodes.flatMap((el) => parseSanTokens(el.textContent ?? "")).filter(Boolean);
      if (!moves.length) continue;
      const replayed = replayMovesToFen(moves);
      if (replayed.ok && replayed.plyCount > 0 && replayed.fen.split(" ", 1)[0] === targetPlacement) {
        return replayed;
      }
    }
    return null;
  }

  function parseSanTokens(text) {
    return text
      .replace(/\u00a0/g, " ")
      .replace(/\d+\.(?:\.\.)?/g, " ")
      .split(/\s+/)
      .map((tok) =>
        tok
          .replace(/[!?]+/g, "")
          .replace(/^0-0-0/, "O-O-O")
          .replace(/^0-0/, "O-O")
          .trim()
      )
      .filter((tok) => /^(?:O-O(?:-O)?[+#]?|[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](?:=[QRBN])?[+#]?)$/.test(tok));
  }

  function replayMovesToFen(moves) {
    const board = new Chess();
    for (let i = 0; i < moves.length; i += 1) {
      try {
        board.move(moves[i], { strict: false });
      } catch {
        return { ok: false, error: "Move " + (i + 1) + " (" + moves[i] + ") invalid" };
      }
    }
    return { ok: true, fen: board.fen(), plyCount: moves.length, board };
  }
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
