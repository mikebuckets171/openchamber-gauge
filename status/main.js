(()=>{var b="openchamber.sdk",I=1;var ao=`
:root {
  /* Quiet at rest like the app's own thumbs; hover gives a clear grab target. */
  --oc-scrollbar-thumb: color-mix(in srgb, var(--oc-muted, currentColor) 18%, transparent);
  --oc-scrollbar-thumb-hover: color-mix(in srgb, var(--oc-muted, currentColor) 36%, transparent);
  scrollbar-gutter: stable;
}
* {
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
}
:hover, [data-oc-scrolling] {
  scrollbar-color: var(--oc-scrollbar-thumb) transparent;
}
/* Chromium's standard scrollbar properties otherwise override its pseudo-elements. */
@supports selector(::-webkit-scrollbar) {
  *, :hover, [data-oc-scrolling] { scrollbar-width: auto; scrollbar-color: auto; }
  ::-webkit-scrollbar { width: 6px; height: 6px; background: transparent; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 999px;
    min-width: 24px;
    min-height: 24px;
  }
  :hover::-webkit-scrollbar-thumb, [data-oc-scrolling]::-webkit-scrollbar-thumb { background: var(--oc-scrollbar-thumb); }
  ::-webkit-scrollbar-thumb:hover { background: var(--oc-scrollbar-thumb-hover); }
  ::-webkit-scrollbar-corner { background: transparent; }
  ::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
}
@media (forced-colors: active) {
  *, :hover, [data-oc-scrolling] { scrollbar-color: auto; }
  ::-webkit-scrollbar-thumb, ::-webkit-scrollbar-thumb:hover { background: CanvasText; }
}
`;function cn(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(s)=>{let a=s.target===e?t:s.target;if(!(a instanceof Element))return;if(!a.hasAttribute("data-oc-scrolling"))a.setAttribute("data-oc-scrolling","");let l=n.get(a);if(l!==void 0)clearTimeout(l);n.set(a,setTimeout(()=>{n.delete(a),a.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Ur=`(${cn.toString()})(document);`;var co=128,lo=65536;var Ct=128;var Ut=65536;var uo=8000,po=192000,_o=120000;var ln=(e)=>{let t=[],n=0,s=0;return{push:(a)=>{t.push(a),s+=a.length;while(s-n>e&&t.length>1){let l=t.shift();s-=l?.length??0,n=0}},pull:(a)=>{let l=0;while(l<a.length&&t.length>0){let i=t[0],d=Math.min(a.length-l,i.length-n);if(a.set(i.subarray(n,n+d),l),l+=d,n+=d,n>=i.length)t.shift(),s-=i.length,n=0}a.fill(0,l)},clear:()=>{t.length=0,n=0,s=0},get size(){return s-n}}};var _n=/^[a-z][a-z0-9-]{0,39}$/;var dn=(e)=>Object(e)===e&&!Array.isArray(e),Eo=(e,t)=>Object.keys(e).every((n)=>t.includes(n)),un=(e)=>String(e)===e&&e.length>=1&&e.length<=60,pn=(e)=>String(e)===e&&e.length>=1&&e.length<=80,En=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let n of e){if(!dn(n)||!_n.test(n.id)||!un(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(t.has(n.id))return!1;if(t.add(n.id),n.kind==="button"){if(!Eo(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!Eo(n,["kind","id","label","value","options","disabled"]))return!1;if(!pn(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let s=new Set;for(let a of n.options){if(!dn(a)||!Eo(a,["value","label"])||!pn(a.value)||!un(a.label)||s.has(a.value))return!1;s.add(a.value)}if(!s.has(n.value))return!1}return!0};var fn=["{id}","{segment}","{segments+}"];var gs=new Set(fn);var Tn=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var Ms=new Set(Tn);var vt=20000000,Nt=256;var fo=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Sn=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==t.bytes[n])return!1;return!0};var hn=/^[A-Za-z0-9_-]{1,80}$/;var mn=["left","right","top","bottom"];var An=(e,t=0,n={remaining:16000})=>{if(--n.remaining<0||t>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let a of s)if(!An(a,t+1,n))return!1;return!0},To=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(To);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(To)}return String(e)===e||Number.isFinite(e)},So=(e)=>{try{if(String(e.id)!==e.id||!hn.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!mn.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!An(e.data)||!To(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var On=/^[0-9a-f]{7,64}$/i,gn=(e)=>On.test(e),ho=255,Rn=(e,t,n)=>({openSurface:(s,a)=>e({channel:b,v:I,type:"open-surface",id:t(),payload:a===void 0?{surfaceId:s}:{surfaceId:s,options:a}}),openCommit:(s)=>gn(s)?e({channel:b,v:I,type:"open-commit",id:t(),payload:{sha:s}}):n("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:s})=>{let a=s.trim();if(!a||a.length>ho)return n(`Base must contain 1 to ${ho} characters.`);return e({channel:b,v:I,type:"open-walkthrough",id:t(),payload:{base:a}})}});var Ao=2000;var bn=["file","directory","other","missing"],Oo=(e)=>Boolean(e&&"sessionId"in e),go=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var wt=500,Lt=32000,In=16000,Mn=128,kn=200,Pt=2000,yn=16000,Cn=80,Un=200,vn=16000;var Nn=2000;var Ro=20000,Gt=1024,Dt=2000000;var $t=64000,Ht=8000,xo=4000;var bo=960000;var wn=999,Ln=1e4,Tt=500,Pn=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Gn=["stopped","starting","ready","failed"],Xr=new Set(Pn),Dn=(e)=>Xr.has(e),$n=(e)=>e&&Dn(e)?e:"HOST_REJECTED",at=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(at);if(Object(e)===e)return Object.values(e).every(at);return!1},Hn=(e)=>at(e)&&JSON.stringify(e).length<=vn,xn=(e)=>e?.trim().slice(0,Un)??"",et=(e)=>{let t=e.id.trim().slice(0,Mn),n=e.title.trim().slice(0,kn),s=e.url.trim().slice(0,Pt),a=e.text?.trim().slice(0,yn),l=e.author?.trim().slice(0,Cn),i=e.kind==="pull"?"pull":"issue",d={providerId:e.providerId.trim(),id:t,title:n||t,url:s,kind:i};if(a)d.text=a;if(l)d.author=l;if(i==="pull"){let k=xn(e.branches?.head),C=xn(e.branches?.base);if(k&&C)d.branches={head:k,base:C}}if(Hn(e.data))d.data=e.data;return d},Io=(e)=>{let t=et(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},Mo=(e)=>{let t={text:e.text.trim().slice(0,In)};if(e.send)t.send=!0;return t},ko=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(wn,Math.max(0,Math.round(e)))},yo=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Ln,Math.max(0,Math.ceil(e)))};var ct=(e)=>e.length>0&&e.length<=Gt&&!e.includes("\x00")&&!e.includes("\\");var Xt=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>Nn)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},Vr=new Set(Gn),Co=(e)=>Boolean(e&&"status"in e&&Vr.has(String(e.status))&&!("body"in e)),Vt=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Uo=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),vo=(e)=>Boolean(e&&"written"in e&&e.written===!0),No=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Fr=new Set(bn),wo=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Fr.has(String(e.kind))&&Number.isFinite(e.size)),Lo=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Br=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),Wr=(e)=>Object(e)===e?e:null,mo=(e)=>String(e)===e&&e.length>0,Kr=(e)=>{if(!mo(e.id))return null;if(e.ok===!0){let t={channel:b,v:I,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&mo(e.error))return{channel:b,v:I,type:"result",id:e.id,ok:!1,error:e.error,code:$n(mo(e.code)?e.code:void 0)};return null},Po=(e)=>{let t=Wr(e);if(!t||t.channel!==b||t.v!==I)return null;if(t.type==="result")return Kr(t);if(!Br.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var Xn=(e,t,n,s)=>{let a={channel:b,v:I},l=(d)=>d!==void 0&&(!d.trim()||d.length>1024),i=()=>n("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(d)=>{if(l(d.sessionId))return n("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(d.sessionId!==void 0&&!s())return i();return e({...a,type:"session-link",id:t(),payload:{...et(d),sessionId:d.sessionId}})},sessionUnlink:({url:d,sessionId:k})=>{if(l(k))return n("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!s())return i();let C=d.trim().slice(0,Pt);if(!C)return n("BAD_PATH","A link URL is required.");return e({...a,type:"session-unlink",id:t(),payload:{url:C,sessionId:k}})}}};var Vn=(e)=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let n=String(t.mime),s=String(t.dataUrl),a=t.background===null?null:String(t.background);return n===t.mime&&n.length>0&&s===t.dataUrl&&s.startsWith("data:")&&(a===null||a===t.background)}if(t.kind==="symbol"){let n=String(t.symbol),s=t.color===null?null:String(t.color);return n===t.symbol&&n.length>0&&(s===null||s===t.color)}return!1};var Fn=(e,t,n,s)=>{let a={channel:b,v:I},l=async(i)=>{if(i.kind!=="projects")n(i.projectId);let d=await e({...a,type:"workspace-read",id:t(),payload:i});if(!d||!("kind"in d)||!("state"in d)||d.kind!==i.kind)return s("Host did not return workspace data.");return d};return{listProjects:async()=>{let i=await l({kind:"projects"});if(i.kind!=="projects")return s("Expected projects.");return i},getProjectIcon:async(i)=>{n(i);let d=await e({...a,type:"project-icon",id:t(),payload:{projectId:i}});if(!Vn(d))return s("Host did not return a project icon.");return d},listWorktrees:async(i)=>{let d=await l({kind:"worktrees",projectId:i});if(d.kind!=="worktrees")return s("Expected worktrees.");return d},listSessions:async(i)=>{let d=await l({kind:"sessions",projectId:i});if(d.kind!=="sessions")return s("Expected sessions.");return d}}};var Bn=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),jr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class h extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var Wn=()=>Promise.reject(new h("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Ft=()=>Promise.reject(new h("BAD_PATH",`File path must be 1 to ${Gt} characters without NUL or backslash.`)),Bt=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new h("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},R=(e)=>(e.value+=1,`oc-${e.value}`),Go=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new h("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((o)=>o===t.parent),s=e.requestTimeoutMs??Ro,a=new Set,l=new Set,i=new Set,d=new Set,k=new Set,C=new Set,O=new Set,g=new Set,U=new Set,Ee=new Set,K=new Set,G=new Set,z=[],F=null,p=null,L=new Set,j=new Set,ie=null,q=null,be=!1,Se=new Map,re=new Map,Y=new Map,ee=!1,T={value:0},_=null,A=null,v=!1,H=!1,le=null,X=null,he=(o)=>{if(!o)return null;return{sessionId:o.id,phase:o.busy?"started":"completed"}},m=(o)=>{t.parent.postMessage(o,"*")},N=()=>{if(ee||t.parent===t||G.size===0||_?.features?.lateGenerateResults!==!0)return;m({channel:b,v:I,type:"generate-late-listen"})},E=(o,r)=>{for(let S of o)try{S(r)}catch(f){console.error(f)}},Z=(o)=>{if(!(o instanceof MessageEvent))return;if(!n(o.source))return;let r=Po(o.data);if(!r)return;if(r.type==="workspace"){let f=re.get(r.payload.subscriptionId);if(f)E([f],r.payload.snapshot);return}if(r.type==="shells"){let f=Y.get(r.payload.subscriptionId);if(f)E([f],r.payload.snapshot);return}if(r.type==="microphone-audio"){X?.queue.push(r.payload.samples);return}if(r.type==="microphone-ended"){let f=X;if(!f)return;X=null,f.release(),E(f.endedListeners,r.payload.reason);return}if(r.type==="ready"){if(_=r.payload,A=he(r.payload.session),E(a,r.payload),E(l,r.payload.directory),E(i,r.payload.session),A)E(d,A);if(E(k,r.payload.connection),E(C,r.payload.settings),E(O,r.payload.item),r.payload.block)E(g,r.payload.block);N();return}if(r.type==="service-event"){E(U,r.payload);return}if(r.type==="generate-late"){if(G.size===0)z.push(r.payload);else E(G,r.payload);return}if(r.type==="directory"){if(_)_={..._,directory:r.payload.directory};E(l,r.payload.directory);return}if(r.type==="session"){if(_)_={..._,session:r.payload.session};if(!r.payload.session)A=null;else if(A?.sessionId!==r.payload.session.id)A=he(r.payload.session);E(i,r.payload.session);return}if(r.type==="session-lifecycle"){A=r.payload,E(d,r.payload);return}if(r.type==="connection"){if(_)_={..._,connection:r.payload.connection};E(k,r.payload.connection);return}if(r.type==="settings"){if(_)_={..._,settings:r.payload.settings};E(C,r.payload.settings);return}if(r.type==="item"){if(_)_={..._,item:r.payload.item};E(O,r.payload.item);let f=o.ports[0];f?.postMessage(null),f?.close();return}if(r.type==="status-control-event"){E(Ee,r.payload);return}if(r.type==="popover-closed"){E(K,r.payload);return}if(r.type==="action"){let f=(B)=>{if(!ee)m({channel:b,v:I,type:"action-result",id:r.id,payload:B})},V=p;if(!V){f({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>V(r.payload)).then(()=>f({ok:!0}),(B)=>{let W=(B instanceof Error?B.message:String(B)).trim();f({ok:!1,error:(W||"Action failed.").slice(0,Tt)})});return}if(r.type==="file-open"){let f=r.payload;if(q&&Sn(q,f))return;q=f,E(L,r.payload);return}if(r.type==="file-saved"){E(j,r.payload.version);return}if(r.type==="file-snapshot"){let f=(W)=>{if(!ee)m({channel:b,v:I,type:"file-snapshot-result",id:r.id,payload:W})},V=(W)=>f({error:(W.trim()||"Could not read the edited file.").slice(0,Tt)}),B=ie;if(!B){V("This extension does not edit files.");return}Promise.resolve().then(()=>B(r.payload.purpose)).then((W)=>{if(fo(W)>vt){V(`The file is over ${vt} ${"bytes"in W?"bytes":"characters"}.`);return}if(W.version.length>Nt){V(`The snapshot version is over ${Nt} characters.`);return}f({snapshot:"bytes"in W?{bytes:W.bytes,version:W.version}:{content:W.content,version:W.version}})},(W)=>V(W instanceof Error?W.message:String(W)));return}if(r.type==="resolve"){let f=(B)=>{m({channel:b,v:I,type:"resolve-result",id:r.id,payload:B})},V=F;if(!V){f({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>V(r.payload)).then((B)=>f({item:B?et(B):null}),(B)=>{let W=(B instanceof Error?B.message:String(B)).trim();f({error:(W||"Command failed.").slice(0,Tt)})});return}let S=Se.get(r.id);if(!S)return;if(clearTimeout(S.timer),Se.delete(r.id),r.ok){S.resolve(r.payload);return}S.reject(new h(r.code,r.error))};t.addEventListener("message",Z),m({channel:b,v:I,type:"hello"});let P=(o,r=s)=>{if(ee||t.parent===t)return Promise.reject(new h("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((S,f)=>{let V=setTimeout(()=>{Se.delete(o.id),f(new h("HOST_TIMEOUT","Host did not answer in time."))},r);Se.set(o.id,{resolve:S,reject:f,timer:V}),m(o)})},x=(o)=>P(o).then(()=>{return}),y={channel:b,v:I},se=(o)=>{if(!ee&&t.parent!==t)m(o)},ae=()=>se({...y,type:"file-save"}),fe=()=>{if(!ee&&t.parent!==t)m({...y,type:"microphone-close",id:R(T)})},Ue=async()=>{if(X)throw new h("HOST_REJECTED","The microphone is already open in this frame.");if(_?.features?.microphone!==!0)throw new h("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let o=globalThis.AudioContext;if(typeof o!=="function")throw new h("UNSUPPORTED","This frame has no Web Audio.");let r=new o;if(r.sampleRate<uo||r.sampleRate>po)throw r.close().catch(()=>{return}),new h("UNSUPPORTED",`Audio at ${r.sampleRate} Hz is not supported.`);let S=r.state==="suspended"?r.resume().catch(()=>{return}):void 0,f=ln(Math.round(r.sampleRate/4)),V=r.createScriptProcessor(1024,1,1);V.onaudioprocess=(me)=>f.pull(me.outputBuffer.getChannelData(0));let B=r.createMediaStreamDestination();V.connect(B);let W=new Set,ze={queue:f,endedListeners:W,release:()=>{V.onaudioprocess=null,V.disconnect(),f.clear();for(let me of B.stream.getTracks())me.stop();r.close().catch(()=>{return})}};X=ze;try{let me=await P({...y,type:"microphone-open",id:R(T),payload:{sampleRate:r.sampleRate}},_o);if(!me||!("opened"in me)||me.opened!==!0)throw new h("HOST_REJECTED","Host did not open the microphone.");if(await S,X!==ze)throw new h("DISCONNECTED","The microphone closed while it was opening.")}catch(me){if(X===ze)X=null;throw ze.release(),fe(),me}return{stream:B.stream,close:()=>{if(X!==ze)return;X=null,ze.release(),fe()},onEnded:(me)=>(W.add(me),()=>{W.delete(me)})}},Te=(o)=>{if(!Bn(o)||!jr(o))return;o.preventDefault(),ae()},qe=(o)=>{if(!Bn(o)||o.key!=="Escape"||_?.surface!=="popover"||!_.popover)return;o.preventDefault(),ve(_.popover.id,"escape").catch(()=>{return})},Ie=()=>{let o=_?.surface==="popover"?_.popover:void 0;if(!o)return;let r=v||H;if(le===r)return;le=r,kt(o.id,r).catch(()=>{return})},Ve=()=>{if(_?.surface!=="popover"||v)return;v=!0,Ie()},bt=(o)=>{if(_?.surface!=="popover"||o.relatedTarget!==null||!v)return;v=!1,Ie()},It=()=>{if(_?.surface!=="popover"||H)return;H=!0,Ie()},Mt=()=>{if(_?.surface!=="popover"||!H)return;H=!1,Ie()},Me=(o,r=1024)=>{if(!o.trim()||o.length>r)throw new h("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},_t=async(o,r)=>{if(o.kind!=="projects")Me(o.projectId);let S=R(T);re.set(S,r);try{await x({...y,type:"workspace-subscribe",id:R(T),payload:{subscriptionId:S,query:o}})}catch(f){if(re.delete(S),!ee)m({...y,type:"workspace-unsubscribe",id:R(T),payload:{subscriptionId:S}});throw f}return()=>{if(!re.delete(S)||ee)return;m({...y,type:"workspace-unsubscribe",id:R(T),payload:{subscriptionId:S}})}},oo=async(o,r)=>{if(o.kind==="session")Me(o.sessionId);if(o.kind==="project")Me(o.projectId);let S=R(T);Y.set(S,r);try{await x({...y,type:"shells-subscribe",id:R(T),payload:{subscriptionId:S,scope:o}})}catch(f){if(Y.delete(S),!ee)m({...y,type:"shells-unsubscribe",id:R(T),payload:{subscriptionId:S}});throw f}return()=>{if(!Y.delete(S)||ee)return;m({...y,type:"shells-unsubscribe",id:R(T),payload:{subscriptionId:S}})}},Ze=async(o)=>{if("key"in o&&(o.key.length===0||o.key.length>co))throw new h("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(o.op==="set"&&!at(o.value))throw new h("HOST_REJECTED","Storage values must be JSON.");if(o.op==="set"&&new TextEncoder().encode(JSON.stringify(o.value)).length>lo)throw new h("HOST_REJECTED","Storage value exceeds 64 KiB.");if(o.scope==="device"&&_?.features?.deviceStorage!==!0)throw new h("UNSUPPORTED","This host does not support device storage.");let r=await P({...y,type:"storage",id:R(T),payload:o});if(!r||!("storage"in r)||r.op!==o.op)throw new h("HOST_REJECTED","Host did not return storage data.");return r},ve=(o,r)=>_?.features?.popovers!==!0&&!(_?.surface==="popover"&&_.popover?.id===o)?Promise.reject(new h("UNSUPPORTED","This host does not support popovers.")):x({...y,type:"popover-close",id:R(T),payload:r?{id:o,reason:r}:{id:o}}),kt=(o,r)=>_?.features?.popovers!==!0&&!(_?.surface==="popover"&&_.popover?.id===o)?Promise.reject(new h("UNSUPPORTED","This host does not support popovers.")):x({...y,type:"popover-anchor",id:R(T),payload:{id:o,active:r}});return t.addEventListener("keydown",qe,!0),t.addEventListener("pointerover",Ve),t.addEventListener("pointermove",Ve),t.addEventListener("pointerout",bt),t.addEventListener("focus",It),t.addEventListener("blur",Mt),{onAction:(o)=>(p=o,()=>{if(p===o)p=null}),...Fn(P,()=>R(T),Me,(o)=>Promise.reject(new h("HOST_REJECTED",o))),onProjects:(o)=>_t({kind:"projects"},(r)=>{if(r.kind==="projects")o(r)}),onWorktrees:(o,r)=>_t({kind:"worktrees",projectId:o},(S)=>{if(S.kind==="worktrees")r(S)}),onSessions:(o,r)=>_t({kind:"sessions",projectId:o},(S)=>{if(S.kind==="sessions")r(S)}),onRunningShells:(o,r)=>oo(o,r),readShellOutput:async(o,r)=>{Me(o,Ct);let S=r?.cursor;if(S!==void 0&&(!Number.isInteger(S)||S<0))throw new h("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let f=r?.tailBytes;if(f!==void 0&&(!Number.isInteger(f)||f<1||f>Ut))throw new h("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Ut}.`);let B=await P({...y,type:"shell-output",id:R(T),payload:{shellId:o,cursor:S,tailBytes:f}});if(!B||typeof B.output!=="string"||!Number.isFinite(B.cursor))throw new h("HOST_REJECTED","Host did not return shell output.");return B},stopShell:async(o)=>{if(Me(o,Ct),(await P({...y,type:"shell-stop",id:R(T),payload:{shellId:o}}))?.stopped!==!0)throw new h("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(o,r)=>{Me(o),await x({...y,type:"open-session",id:R(T),payload:{sessionId:o,messageId:r?.messageId}})},storage:{get:async(o,r)=>{let S=Bt(r),f={op:"get",key:o};if(S)f.scope=S;let V=await Ze(f);return V.op==="get"&&V.found?V.value:void 0},set:async(o,r,S)=>{let f=Bt(S),V={op:"set",key:o,value:r};if(f)V.scope=f;await Ze(V)},delete:async(o,r)=>{let S=Bt(r),f={op:"delete",key:o};if(S)f.scope=S;await Ze(f)},keys:async(o)=>{let r=Bt(o),S={op:"keys"};if(r)S.scope=r;let f=await Ze(S);if(f.op!=="keys")throw new h("HOST_REJECTED","Expected storage keys.");return f.keys}},onReady:(o)=>{if(a.add(o),_)o(_);return()=>{a.delete(o)}},onDirectory:(o)=>{if(l.add(o),_)o(_.directory);return()=>{l.delete(o)}},onSession:(o)=>{if(i.add(o),_)o(_.session);return()=>{i.delete(o)}},onSessionLifecycle:(o)=>{if(d.add(o),A)o(A);return()=>{d.delete(o)}},onConnection:(o)=>{if(k.add(o),_)o(_.connection);return()=>{k.delete(o)}},onSettings:(o)=>{if(C.add(o),_)o(_.settings);return()=>{C.delete(o)}},onItem:(o)=>{if(O.add(o),_)o(_.item);return()=>{O.delete(o)}},onBlock:(o)=>{if(g.add(o),_?.block)o(_.block);return()=>{g.delete(o)}},onServiceEvent:(o)=>(U.add(o),()=>{U.delete(o)}),onStatusControl:(o)=>(Ee.add(o),()=>{Ee.delete(o)}),onPopoverClosed:(o)=>(K.add(o),()=>{K.delete(o)}),setStatusControls:(o)=>{if(_?.features?.statusControls!==!0)return Promise.reject(new h("UNSUPPORTED","This host does not support status controls."));if(!En(o))return Promise.reject(new h("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return x({...y,type:"status-controls",id:R(T),payload:{controls:o}})},openPopover:(o)=>{if(_?.features?.popovers!==!0)return Promise.reject(new h("UNSUPPORTED","This host does not support popovers."));if(!So(o))return Promise.reject(new h("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return x({...y,type:"popover-open",id:R(T),payload:o})},closePopover:ve,setPopoverAnchorActive:kt,onResolve:(o)=>(F=o,()=>{if(F===o)F=null}),toast:(o)=>{let r=o.message.trim();if(!r||r.length>wt)return Promise.reject(new h("HOST_REJECTED",`Toast message must contain 1 to ${wt} characters.`));if(o.copy&&o.copy!==!0&&(!o.copy.text.length||o.copy.text.length>Lt))return Promise.reject(new h("HOST_REJECTED",`Toast copy text must contain 1 to ${Lt} characters.`));return x({channel:b,v:I,type:"toast",id:R(T),payload:{...o,message:r}})},openUrl:(o)=>x({channel:b,v:I,type:"open-url",id:R(T),payload:{url:o}}),...Rn(x,()=>R(T),(o)=>Promise.reject(new h("HOST_REJECTED",o))),answerBlock:(o)=>x({channel:b,v:I,type:"block-answer",id:R(T),payload:{text:o.trim().slice(0,Ao)}}),writeClipboard:(o)=>x({channel:b,v:I,type:"clipboard-write",id:R(T),payload:{text:o}}),compose:(o)=>x({channel:b,v:I,type:"compose",id:R(T),payload:o}),attach:(o)=>x({channel:b,v:I,type:"attach",id:R(T),payload:et(o)}),startSession:async(o)=>{if(o.projectId!==void 0)Me(o.projectId);let r=o.worktree;if(r&&r!==!0)if(r.kind==="existing")Me(r.directory);else{if(r.name!==void 0)Me(r.name,200);if(r.baseBranch!==void 0)Me(r.baseBranch,200)}let S=await P({channel:b,v:I,type:"start-session",id:R(T),payload:Io(o)},e.requestTimeoutMs??180000);if(!Oo(S))throw new h("HOST_REJECTED","Host did not return a session.");return S},prompt:(o)=>P({channel:b,v:I,type:"prompt",id:R(T),payload:Mo(o)}).then((r)=>{if(!go(r))throw new h("HOST_REJECTED","Host did not return a prompt result.");return r}),...Xn(x,()=>R(T),(o,r)=>Promise.reject(new h(o,r)),()=>_?.features?.sessionLinks===!0),close:()=>x({channel:b,v:I,type:"close",id:R(T)}),oauthStart:()=>x({channel:b,v:I,type:"oauth-start",id:R(T)}),oauthDisconnect:()=>x({channel:b,v:I,type:"oauth-disconnect",id:R(T)}),request:(o)=>(Xt(o.path)?P({channel:b,v:I,type:"request",id:R(T),payload:o}):Wn()).then((r)=>{if(!Vt(r))throw new h("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:(o)=>(Xt(o.path)?P({channel:b,v:I,type:"service-request",id:R(T),payload:o}):Wn()).then((r)=>{if(!Vt(r))throw new h("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>P({channel:b,v:I,type:"service-status",id:R(T)}).then((o)=>{if(!Co(o))throw new h("HOST_REJECTED","Host did not return service status.");return o}),readFile:(o)=>(ct(o)?P({channel:b,v:I,type:"file-read",id:R(T),payload:{path:o}}):Ft()).then((r)=>{if(!Uo(r))throw new h("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(o,r)=>{if(!ct(o))return Ft();if(r.length>Dt)return Promise.reject(new h("FILE_TOO_LARGE",`Content is over ${Dt} characters.`));return P({channel:b,v:I,type:"file-write",id:R(T),payload:{path:o,content:r}}).then((S)=>{if(!vo(S))throw new h("HOST_REJECTED","Host did not confirm the write.");return S})},listDir:(o)=>(ct(o)?P({channel:b,v:I,type:"file-list",id:R(T),payload:{path:o}}):Ft()).then((r)=>{if(!No(r))throw new h("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(o)=>(ct(o)?P({channel:b,v:I,type:"file-stat",id:R(T),payload:{path:o}}):Ft()).then((r)=>{if(!wo(r))throw new h("HOST_REJECTED","Host did not return file status.");return r}),generate:(o)=>{let r=o.prompt.trim(),S=o.system?.trim();if(r.length===0||r.length>$t)return Promise.reject(new h("HOST_REJECTED",`Prompt must be 1 to ${$t} characters.`));if(S!==void 0&&(S.length===0||S.length>Ht))return Promise.reject(new h("HOST_REJECTED",`System prompt must be 1 to ${Ht} characters.`));let f=o.maxOutputTokens===void 0?void 0:Math.min(xo,Math.max(1,Math.floor(o.maxOutputTokens)));if(f!==void 0&&!Number.isFinite(f))return Promise.reject(new h("HOST_REJECTED","maxOutputTokens must be a number."));let V={prompt:r};if(S!==void 0)V.system=S;if(f!==void 0)V.maxOutputTokens=f;return P({channel:b,v:I,type:"generate",id:R(T),payload:V},e.requestTimeoutMs??bo).then((B)=>{if(!Lo(B))throw new h("HOST_REJECTED","Host did not return generated text.");return B})},onLateGenerateResult:(o)=>{G.add(o);for(let r of z.splice(0))E([o],r);return N(),()=>{G.delete(o)}},openMicrophone:Ue,setBadge:(o)=>x({channel:b,v:I,type:"badge",id:R(T),payload:{count:ko(o)}}),setHeight:(o)=>x({channel:b,v:I,type:"resize",id:R(T),payload:{height:yo(o)}}),onFileOpen:(o)=>{if(L.add(o),!be)be=!0,t.addEventListener("keydown",Te,!0);if(q)o(q);return()=>{L.delete(o)}},onFileSnapshot:(o)=>(ie=o,()=>{if(ie===o)ie=null}),onFileSaved:(o)=>(j.add(o),()=>{j.delete(o)}),reportFileChange:(o)=>se({...y,type:"file-change",payload:{dirty:o.dirty,edited:o.edited}}),requestFileSave:ae,reportFileUnsupported:()=>se({...y,type:"file-unsupported"}),dispose:()=>{for(let o of re.keys())m({...y,type:"workspace-unsubscribe",id:R(T),payload:{subscriptionId:o}});re.clear();for(let o of Y.keys())m({...y,type:"shells-unsubscribe",id:R(T),payload:{subscriptionId:o}});if(Y.clear(),X)fe(),X.release(),X=null;if(ee=!0,F=null,p=null,ie=null,L.clear(),j.clear(),be)t.removeEventListener("keydown",Te,!0);t.removeEventListener("message",Z),t.removeEventListener("keydown",qe,!0),t.removeEventListener("pointerover",Ve),t.removeEventListener("pointermove",Ve),t.removeEventListener("pointerout",bt),t.removeEventListener("focus",It),t.removeEventListener("blur",Mt);for(let o of Se.values())clearTimeout(o.timer),o.reject(new h("HOST_UNAVAILABLE","Host client was disposed."));Se.clear(),a.clear(),l.clear(),i.clear(),d.clear(),k.clear(),C.clear(),O.clear(),g.clear(),U.clear(),Ee.clear(),K.clear(),G.clear(),z.length=0}}};var Kn=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var oi=new Set(Kn);var jn=["none","agent","user"];var ri=new Set(jn);var zr=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Yr=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],zn=(e,t)=>{t.style.colorScheme=e.mode;for(let[n,s]of zr)t.style.setProperty(n,e.tokens[s]);for(let[n,s,a]of Yr){let l=e.tokens[a]??"";t.style.setProperty(n,l),t.style.setProperty(s,l)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},Do=(e,t)=>{if(zn(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var Jr={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},Q=(e,t)=>`var(--${e}, var(--oc-${Jr[e]}, ${t}))`,Ke=Q("surface-background","transparent"),Kt=Q("surface-elevated","transparent"),lt=Q("surface-elevated-foreground","inherit"),ye=Q("surface-foreground","inherit"),te=Q("surface-muted-foreground","gray"),Qr=Q("surface-muted","transparent"),tt=Q("interactive-border","currentColor"),ge=Q("interactive-hover","transparent"),ot=Q("interactive-active","transparent"),$o=Q("interactive-selection","transparent"),Ho=Q("interactive-selection-foreground","inherit"),We=Q("primary","currentColor"),Xo=Q("primary-text","inherit"),Vo=Q("error-text","inherit"),qr=Q("font-sans","inherit"),Fo=Q("font-mono","monospace"),qn=Q("radius","9px"),Bo=`calc(${qn} - 2px)`,Yn=`calc(${qn} - 4px)`,oe=(e,t,n="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${n})`,Jn=`background-image: linear-gradient(${ge}, ${ge});`,Wo=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,Ko="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Qn="box-shadow: var(--oc-sdk-lit);",jo=`inset 0 0.5px 0 0 ${oe(ye,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Zr=`
:root {
  --oc-sdk-edge: ${oe(ye,16)};
  --oc-sdk-field-bg: ${Kt};
  --oc-sdk-raised-bg: ${Ke};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${oe(ye,14)};
  --oc-sdk-field-bg: ${oe(Ke,50,Kt)};
  --oc-sdk-raised-bg: ${Kt};
  --oc-sdk-field-lift: ${jo};
  --oc-sdk-raised-lift: ${jo};
  --oc-sdk-lit: ${jo};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Wt=(e)=>{let t=Q(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${Q(`${e}-text`,"inherit")}; }`},c=(e)=>`calc(${e}rem / 14)`,es=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${c(8)}; height: ${c(32)}; padding: 0 ${c(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${c(6)}; height: ${c(28)}; padding: 0 ${c(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${c(4)}; height: ${c(24)}; padding: 0 ${c(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${c(14)}; height: ${c(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${c(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${c(32)}; padding: 0 ${c(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${c(8)} ${c(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${c(34)}; padding-right: ${c(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${c(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${c(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${c(24)}; height: ${c(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${c(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${c(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${c(28)}; padding: 0 ${c(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${c(2)}; min-width: ${c(160)}; max-width: calc(100vw - ${c(16)}); max-height: min(${c(320)}, calc(100vh - ${c(16)})); overflow: auto; padding: ${c(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${c(2)} ${c(2)} ${c(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${c(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${c(8)}; width: 100%; padding: ${c(6)} ${c(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${c(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${c(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${c(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${c(14)}; height: ${c(14)}; margin-top: ${c(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${c(36)}; height: ${c(20)}; --oc-sdk-thumb-travel: ${c(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${c(2)}; left: ${c(2)}; width: ${c(16)}; height: ${c(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${c(2)}; padding: ${c(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${c(6)}; height: ${c(28)}; padding: 0 ${c(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${c(1)} ${c(6)}; font-size: ${c(11)}; font-weight: 500; line-height: ${c(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${c(8)}; width: 100%; padding: ${c(6)} ${c(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${c(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${c(16)} ${c(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${c(4)}; padding: ${c(40)} ${c(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${c(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${c(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${c(16)}; height: ${c(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${c(12)}; height: ${c(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${c(12)}; padding: ${c(8)} ${c(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${c(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${c(8)}; width: 100%; margin: ${c(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${c(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${c(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${c(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${c(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${c(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${c(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${c(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${c(36)}; height: ${c(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${c(44)}; }
  .oc-sdk-check { min-height: ${c(36)}; padding: ${c(8)} 0; }
}
`,Zn=`${Zr}
.oc-sdk { color: ${ye}; font-family: ${qr}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Jn} }
.oc-sdk-mono { font-family: ${Fo}; }
.oc-sdk-muted { color: ${te}; }
${Wt("success")}${Wt("warning")}${Wt("error")}${Wt("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${We}; --oc-sdk-tone-text: ${Xo}; }

.oc-sdk-btn { border-radius: ${Bo}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Yn}; }
.oc-sdk-btn[data-variant="default"] { color: ${Xo}; background: ${oe(We,10,Ke)}; border-color: ${oe(We,12)}; ${Qn} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${oe(We,16,Ke)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${oe(We,22,Ke)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Qr}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${ge}, ${ge}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${ot}, ${ot}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${lt}; ${Ko} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${ge}, ${ge}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${ot}, ${ot}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${ge}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${ot}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${Q("status-error","red")}; color: ${Vo}; background: ${oe("var(--oc-sdk-tone)",7,Ke)}; border-color: ${oe("var(--oc-sdk-tone)",12)}; ${Qn} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${oe("var(--oc-sdk-tone)",9,Ke)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${oe("var(--oc-sdk-tone)",11,Ke)}; box-shadow: none; }

.oc-sdk-field-note { color: ${te}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Vo}; }
.oc-sdk-input { border-radius: ${Bo}; background: var(--oc-sdk-field-bg); color: ${lt}; ${Wo("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${te}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${ge}, ${ge}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Wo(oe(ye,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Wo(Q("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Fo}; }

.oc-sdk-search-icon { color: ${te}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${We}; }
.oc-sdk-search-clear { border-radius: ${Yn}; color: ${te}; }
.oc-sdk-search-clear:hover { background: ${ge}; color: ${ye}; }

.oc-sdk-trigger { border-radius: ${Bo}; background: var(--oc-sdk-raised-bg); color: ${lt}; ${Ko} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${ge}, ${ge}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${ot}, ${ot}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${te}; }
.oc-sdk-trigger-chevron { color: ${te}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${lt}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Kt}; background-clip: padding-box; color: ${lt}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${ge}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${$o}; color: ${Ho}; }
.oc-sdk-option-check { color: ${ye}; }
.oc-sdk-option[data-destructive="true"] { color: ${Vo}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${oe(Q("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${te}; }
.oc-sdk-popup-empty { color: ${te}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${tt}; border-radius: 4px; color: ${ye}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${oe(ye,60,tt)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${tt}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${Ke}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${We}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Jn} }
.oc-sdk-check-desc { color: ${te}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${oe(ye,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${te}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${ye}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Ho}; background: ${$o}; border-color: ${tt}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${lt}; background: var(--oc-sdk-raised-bg); ${Ko} }
.oc-sdk-tab-count { color: ${te}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${oe(ye,6)}; color: ${te}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${oe("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${ge}; }
.oc-sdk-row[aria-selected="true"] { background: ${$o}; color: ${Ho}; }
.oc-sdk-row-lead { font-family: ${Fo}; color: ${te}; }
.oc-sdk-row-sub { color: ${te}; }
.oc-sdk-row-meta { color: ${te}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${te}; }

.oc-sdk-empty-body { color: ${te}; }

.oc-sdk-spinner { color: ${te}; }
.oc-sdk-spinner-ring { border-color: ${tt}; border-top-color: ${We}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${oe("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${te}; }

.oc-sdk-separator { color: ${te}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${oe(tt,40)}; }

.oc-sdk-progress-label { color: ${te}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${oe(ye,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${We}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${Q("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${Q("success-text","inherit")}; }

.oc-sdk-text a { color: ${Xo}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${oe(tt,60)}; }
`,Oe=`
${ao}
${es}
${Zn}`;var er=`/* Gauge 3 "Instrument": one flat face for the Work Status strip and the rail
   hero. The dial draws progress where the old progress rule sat; only
   transform, opacity and canvas move, plus the fold's grid-template-rows. */
:host {
  color-scheme: light dark;
  --t: .2s;
  --e: cubic-bezier(.2, .7, .2, 1);
}
* { box-sizing: border-box; }
[hidden] { display: none !important; }
:host {
  display: block;
  min-width: 0;
  font-family: var(--oc-font, system-ui, sans-serif);
  font-size: 1rem;
  line-height: 1.5;
  color: var(--oc-fg, inherit);
  background: transparent;
}
/* Flat, like the other Work Status sections: no box of its own. */
#root { container-type: inline-size; padding: .125rem 0 .375rem; }

/* The hero row is the tap target: dial, the number, the words, the chevron. */
.hero {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-height: 60px;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: opacity .12s ease;
}
/* A press dims the line it lands on: the answer a finger gets to a tap. */
.hero:active, .line:active, .sparkrow:active { opacity: .6; }
.hero:focus-visible, .sparkrow:focus-visible, .line:focus-visible {
  outline: 1px solid var(--oc-focus, #6af);
  outline-offset: -1px;
  border-radius: .25rem;
}
.hero .dial { display: block; width: 92px; height: 54px; flex: none; transition: opacity .2s ease; }
/* Connection dropped: the whole face steps back to 40%. */
.hero .dial.dim { opacity: .4; }
.tx { flex: 1; min-width: 0; }
.nm { display: flex; align-items: baseline; white-space: nowrap; }
.value {
  /* The headline number: the dial's own scale lives beside it. */
  font-size: var(--speed-size, 30px);
  font-weight: 650;
  letter-spacing: -.02em;
  font-variant-numeric: tabular-nums;
  line-height: 1.1;
  color: var(--oc-muted, #888);
  transition: color .35s ease;
}
.value:not(.stale) { color: var(--oc-fg, inherit); }
.unit { color: var(--oc-muted, #888); font-size: 13px; margin-left: 5px; }
.state {
  display: block;
  color: var(--oc-muted, #888);
  font-size: 12.5px;
  line-height: 1.3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.chev {
  width: 12px;
  height: 12px;
  flex: none;
  color: var(--oc-muted, #888);
  transition: transform .4s cubic-bezier(.2, .8, .2, 1), color var(--t) ease;
}
.hero[aria-expanded="true"] .chev { transform: rotate(90deg); }
@media (hover: hover) {
  .hero:hover .chev, .line:hover .k, .sparkrow:hover .win { color: var(--oc-fg, inherit); }
}

/* The trace: the drawn window under the hero, and the window control at once
   — a flat button with no chrome, the canvas its content, the label over it. */
.sparkrow {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  height: 30px;
  margin: 4px 0 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: opacity var(--t) ease;
}
.sparkrow .trace { display: block; width: 100%; height: 30px; }
.win {
  position: absolute;
  top: 0;
  right: 0;
  color: var(--oc-muted, #888);
  font-size: 11px;
  line-height: 1.2;
  white-space: nowrap;
  pointer-events: none;
}

/* The receipt: one line stamped in when the turn lands, gone when the next
   one starts. Values lead; the words stay quiet. */
.receipt {
  position: relative;
  height: 26px;
  overflow: hidden;
  color: var(--oc-muted, #888);
  font-size: 12.5px;
  line-height: 26px;
  white-space: nowrap;
}
.receipt b { color: var(--oc-fg, inherit); font-weight: 500; }
.receipt.on { animation: stamp .6s cubic-bezier(.2, .9, .2, 1); }
.receipt.on::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(100deg, transparent 35%, rgba(255, 255, 255, .28) 50%, transparent 65%);
  transform: translateX(-100%);
  animation: sweep 1s .2s ease-out forwards;
}
@keyframes stamp {
  from { opacity: 0; transform: scale(1.07); filter: blur(5px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes sweep { to { transform: translateX(100%); } }

/* The rows fold as one: the grid opens, each line enters a beat after the
   last. A memory alarm keeps its row while the rest stay folded away. */
.fold {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows .45s cubic-bezier(.2, .8, .2, 1);
}
.fold-in { overflow: hidden; min-height: 0; }
#root[data-fold="open"] .fold { grid-template-rows: 1fr; }
.rows { font-size: .9286rem; }
.row[hidden] { display: none; }
.row:not([hidden]) {
  animation: row-in .45s cubic-bezier(.2, .8, .2, 1) both;
  animation-delay: calc(var(--i, 0) * 60ms);
}
@keyframes row-in {
  from { opacity: 0; transform: translateY(-6px); }
  to { opacity: 1; transform: none; }
}
.line {
  display: flex;
  align-items: center;
  gap: .75rem;
  width: 100%;
  height: 32px;
  overflow: hidden;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.k { color: var(--oc-muted, #888); white-space: nowrap; flex: none; transition: color var(--t) ease; }
.v {
  flex: 1;
  min-width: 0;
  text-align: right;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color var(--t) ease;
}
.numeric { font-variant-numeric: tabular-nums; }
.row.warning .line .v { color: var(--oc-warning, #fb0); }
.row.critical .line .v { color: var(--oc-error, #f66); }

/* What is behind a line. It slides open; closed, it takes no room. A line
   that is put away keeps its place in the page, so what was open behind it
   must close with it instead of being left on show. */
.det { display: grid; grid-template-rows: 0fr; transition: grid-template-rows var(--t) var(--e); }
.row.open:not([hidden]) .det { grid-template-rows: 1fr; }
.in { min-height: 0; overflow: hidden; visibility: hidden; transition: visibility 0s var(--t); }
.row.open:not([hidden]) .in { visibility: visible; transition-delay: 0s; padding-bottom: .5rem; }
.item { display: flex; align-items: baseline; gap: .75rem; line-height: 1.6; }
/* The row can abbreviate; the detail the reader taps into must not. */
.item .v { white-space: normal; overflow-wrap: anywhere; }
.sub { color: var(--oc-muted, #888); font-size: .75rem; line-height: 1.5; }
.sub.id { overflow-wrap: anywhere; user-select: text; -webkit-user-select: text; }
.totals-grid { margin-block: .45rem .25rem; }

.meters { display: flex; gap: .375rem; margin: .25rem 0; }
.meter {
  display: block;
  flex: 1;
  height: .3125rem;
  border-radius: .15625rem;
  background: var(--oc-subtle, #3a3a3a);
  overflow: hidden;
}
.meter .fill {
  display: block;
  height: 100%;
  width: 0%;
  background: var(--oc-primary, #6af);
  border-radius: .15625rem;
  transition: width var(--t) var(--e), background-color var(--t) ease;
}
.row.warning .meter .fill { background: var(--oc-warning, #fb0); }
.row.critical .meter .fill { background: var(--oc-error, #f66); }

/* The Took detail's receipt: the reply's time, cut into reading, waiting,
   writing, tools. */
.segs {
  display: flex;
  height: .3125rem;
  margin: .125rem 0 .25rem;
  border-radius: .15625rem;
  background: var(--oc-subtle, #3a3a3a);
  overflow: hidden;
  transform-origin: left center;
}
.seg {
  display: block;
  height: 100%;
  width: 0%;
  background: var(--oc-primary, #6af);
}
.seg.read { opacity: .6; }
.seg.wait { opacity: .25; }
.seg.tool { opacity: .45; }

/* A finger gets the hits it can make: the hero 64 px, the rows 44. */
:host([data-pointer="coarse"]) .hero { min-height: 64px; }
:host([data-pointer="coarse"]) .row:not([hidden]) .line { height: max(44px, 2.75rem); }
:host([data-pointer="coarse"]) .sparkrow { height: 44px; }
@media (pointer: coarse) {
  .hero { min-height: 64px; }
  .row:not([hidden]) .line { height: max(44px, 2.75rem); }
  .sparkrow { height: 44px; }
}

/* Mounting and switching sessions paint the current snapshot without an entrance. */
#root[data-still] *, #root[data-still] *::before, #root[data-still] *::after { animation: none !important; transition: none !important; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}`;var tr=`/* Gauge 3 "Instrument" tokens: the phase colours of the dial, the trace and
   the receipt, shared by the Work Status strip and the rail hero. Dark or
   light comes from \`data-oc-theme\` on <html>; face.js mirrors that attribute
   onto the shadow host so a :host selector can see it from in here. The canvas
   code reads the resolved values once per theme change, never per frame.
   Error and warning stay the host's --oc-error / --oc-warning. */
:host {
  --g-write: #0a84c6;
  --g-read: #b86e00;
  --g-tool: #7a4fe0;
  --g-land: #1f9d5a;
  --g-render: #c2397f;
  --g-tick: color-mix(in srgb, var(--oc-fg) 12%, transparent);
  --g-peak: #1d1f22;
}
:host([data-oc-theme="dark"]) {
  --g-write: #62d0ff;
  --g-read: #ffb547;
  --g-tool: #b48cff;
  --g-land: #79e3a3;
  --g-render: #ff8fc7;
  --g-peak: #f2f2f3;
}`;var ut={zh:{unit:"tok/s",now:"当前",toolRunning:"工具执行中",runningTool:"运行",compactingNow:"正在整理上下文",waitingPermission:"等授权",waitingQuestion:"等回答",connecting:"连接中",reconnecting:"重连中",noService:"需在 设置 → 扩展 里允许本地服务",noAccess:"需在 设置 → 扩展 里允许 Gauge 读取会话",unreachable:"连不上服务端事件流",measured:"实测",estimated:"估计",noReasoning:"无推理数据",lastReply:"上轮",lastStep:"上一步",engineSpeed:"引擎速度",tooShort:"时长不足，无法测速",ended:"已结束",failed:"上轮失败",sessionTotals:"会话用量",facts:"引擎与设备",took:"用时",mostly:"主要是",totalMemory:"总内存",askYou:"等你",read:"读取提示",wait:"等待",write:"生成",tool:"工具",speed:"平均速度",avg:"平均",firstWord:"首字",reading:"读取提示",compacting:"正在整理上下文",noReplyYet:"尚无回复",render:"渲染",queued:"排队",left:"剩余",model:"模型",cost:"已计费",tokens:"tokens",listValue:"按表价计",noPrice:"无公开价格",unpricedSteps:"无公开价格",olderNotPriced:"更早的步骤未计价",cacheHit:"缓存命中",clock30:"30秒",clock5:"5分钟",clock60:"1小时",clockAria:"生成速度时间轴，点按切换窗口",step:"单步",total:"累计",tree:"子代理",subagent:"子代理",engineHolds:"引擎载有",thisModel:"当前模型",ago:"前",memory:"内存",swap:"交换",pressure:"压力",normal:"正常",warning:"警告",critical:"严重"},en:{unit:"tok/s",now:"now",toolRunning:"running tool",runningTool:"Running",compactingNow:"Compacting",waitingPermission:"waiting for permission",waitingQuestion:"waiting for answer",connecting:"connecting",reconnecting:"reconnecting",noService:"Allow the local service in Settings → Extensions",noAccess:"Allow Gauge to read your sessions in Settings → Extensions",unreachable:"cannot reach the server stream",measured:"measured",estimated:"estimated",noReasoning:"no reasoning data",lastReply:"Last reply",lastStep:"Last step",engineSpeed:"Engine speed",tooShort:"too short to rate",ended:"ended",failed:"last turn failed",sessionTotals:"Session totals",facts:"Engine & machine",took:"Took",mostly:"Mostly",totalMemory:"Total",askYou:"waiting on you",read:"reading",wait:"waiting",write:"writing",tool:"tools",speed:"Average",avg:"avg",firstWord:"First word",reading:"reading prompt",compacting:"compacting",noReplyYet:"no reply yet",render:"render",queued:"queued",left:"left",model:"Model",cost:"Billed",tokens:"tokens",listValue:"At list price",noPrice:"no published price",unpricedSteps:"with no published price",olderNotPriced:"older steps not priced",cacheHit:"Cache hit",clock30:"30s",clock5:"5m",clock60:"1h",clockAria:"Generation clock. Tap to change the window",step:"step",total:"total",tree:"Subagents",subagent:"subagent",engineHolds:"Engine holds",thisModel:"this model",ago:"ago",memory:"Memory",swap:"Swap",pressure:"Pressure",normal:"normal",warning:"warning",critical:"critical"}};function or(e,t=ut.en){if(!e||e.state==="open")return"";if(e.state==="retrying")return t.reconnecting;return e.state==="off"?t.unreachable:t.connecting}function Yo(e,t,n,s=160,a=0.4){let l=1-Math.exp(-Math.max(0,n)/s),i=e+(t-e)*l;return Math.abs(t-i)<a?t:i}function nr(){let e=new Map,t=null,n=null,s=null;return(a,l,i=!1)=>{if(!a.length)return e.clear(),t=n=s=null,[];let d=t===null?0:Math.min(200,Math.max(0,l-t)),k=new Map,C=s,O=a.map((g)=>{let U=Number.isFinite(g.v)?Math.min(1,Math.max(0,g.v)):0,Ee=e.get(g.t)??(n!==null&&g.t>n?C??U:U),K=i?U:Yo(Ee,U,d,160,0.0001);return k.set(g.t,K),C=K,{t:g.t,v:K}});return e=k,t=l,n=a.at(-1).t,s=O.at(-1).v,O}}function rr(e,t,n=100){let s=Math.max(1,...t);if(!Number.isFinite(e)||e<=0)return s;if(s>=e)return s;return e+(s-e)*(1-0.94**(Math.max(0,n)/100))}function sr(e,t="series"){let n=e[t];if(!n||!Array.isArray(n.v))return[];let s=t==="seriesWide"?1e4:t==="seriesLong"?1000:250,a=n.step>0?n.step:s,l=Array.isArray(n.d)&&n.d.length===n.v.length?n.d:null;return n.v.map((i,d)=>({t:n.t0+(l?l[d]:d*a),v:i}))}function ir(e){let t=Array.isArray(e)?e:[],n=t.length;if(n<2)return[];let s=[],a=[];for(let i=0;i<n-1;i+=1)s[i]=t[i+1].x-t[i].x,a[i]=(t[i+1].y-t[i].y)/s[i];let l=Array(n);l[0]=a[0],l[n-1]=a[n-2];for(let i=1;i<n-1;i+=1)l[i]=a[i-1]*a[i]<=0?0:(a[i-1]+a[i])/2;for(let i=0;i<n-1;i+=1)if(a[i]===0)l[i]=0,l[i+1]=0;else{let d=l[i]/a[i],k=l[i+1]/a[i],C=d*d+k*k;if(C>9){let O=3/Math.sqrt(C);l[i]=O*d*a[i],l[i+1]=O*k*a[i]}}return t.slice(0,-1).map((i,d)=>({c1x:i.x+s[d]/3,c1y:i.y+l[d]*s[d]/3,c2x:t[d+1].x-s[d]/3,c2y:t[d+1].y-l[d+1]*s[d]/3,x:t[d+1].x,y:t[d+1].y}))}var Ce=window.matchMedia("(prefers-reduced-motion: reduce)");function ar(e,t){return e?.state==="saved"&&e.endedAt>0&&t-e.endedAt>=60000?e.endedAt:null}function ht(e){let t=e.ownerDocument.createElement("i");t.style.position="absolute",t.style.width="0",t.style.height="0",t.style.visibility="hidden",e.append(t);let n=(a,l)=>{t.style.color="",t.style.color=`var(${a}, ${l})`;let i=(getComputedStyle(t).color.match(/[\d.]+/g)||[]).map(Number);if(i.length>=4)return[i[0],i[1],i[2],i[3]];if(i.length===3)return[i[0],i[1],i[2],1];return[128,128,128,1]},s={write:n("--g-write","#62d0ff"),read:n("--g-read","#ffb547"),tool:n("--g-tool","#b48cff"),land:n("--g-land","#79e3a3"),render:n("--g-render","#ff8fc7"),tick:n("--g-tick","rgba(128,128,128,.12)"),peak:n("--g-peak","#f2f2f3"),bg:n("--oc-bg","#08090a"),muted:n("--oc-muted","#888"),warning:n("--oc-warning","#fb0"),error:n("--oc-error","#f66")};return t.remove(),s}var _e=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,cr=(e)=>1-(1-e)**3,as=[50,100,150,200];function lr(e,t){let n=e.getContext("2d"),s=ht(t),a=92,l=54,i=46,d=48,k=42,C=25,O=2,g="idle",U=0,Ee=0,K=0,G=50,z=50,F=0,p=0,L=1/0,j=0,ie=0,q="";function be(){let m=Math.min(2,window.devicePixelRatio||1),N=Math.round(a*m),E=Math.round(l*m);if(e.width!==N||e.height!==E)e.width=N,e.height=E;n.setTransform(m,0,0,m,0,0)}function Se(){if(!Number.isFinite(L))return 0;return L<0.32?cr(L/0.32):L<0.95?1-cr((L-0.32)/0.63):0}let re=(m)=>as.find((N)=>N>=m)??200,Y=()=>g==="writing"?Ee/Math.max(1,G):0,ee=()=>(g==="tool"||g==="chase-read")&&!Ce.matches;function T(){return Math.abs(p)>0.001||Math.abs(Y()-F)>0.001||Number.isFinite(L)||j>0||G!==z||ee()}function _(m){be(),n.clearRect(0,0,a,l);let N=F,E=s.write,Z="v",P=null;if(g==="reading")N=U,E=s.read;else if(g==="render")N=U,E=s.render;else if(g==="chase-read")Z="chase",E=s.read;else if(g==="tool")Z="chase",E=s.tool;else if(g==="waiting")P=s.warning;else if(g==="failed")P=s.error;else if(g==="writing")N=Math.max(F,Se());else if(g==="dropped")N=0;let x=g==="idle"&&K>0?Math.min(1,K/Math.max(1,G)):0,y=Ce.matches?5:m/1000*16%C;n.lineWidth=O,n.lineCap="round";for(let ae=0;ae<C;ae++){let fe=ae/(C-1),Ue=Math.PI+fe*Math.PI,Te=ae%5===0,qe=k*(Te?0.66:0.76),Ie=_e(s.tick,s.tick[3]);if(P)Ie=_e(P,0.35);else if(Z==="chase"){let Ve=(y-ae+C)%C;if(Ve<6)Ie=_e(E,1-Ve/6)}else if(N>0&&fe<=N+0.001)Ie=_e(E,0.5+0.5*(fe/Math.max(N,0.01))**2);else if(fe<=x)Ie=_e(s.write,0.22);if(j>0&&fe<=Math.max(N,x)+0.02)Ie=_e(s.land,0.35+0.65*j);n.strokeStyle=Ie,n.beginPath(),n.moveTo(i+Math.cos(Ue)*qe,d+Math.sin(Ue)*qe),n.lineTo(i+Math.cos(Ue)*k,d+Math.sin(Ue)*k),n.stroke()}let se=Math.PI+Math.max(-0.02,Math.min(1.03,F))*Math.PI;n.strokeStyle=_e(s.peak,1),n.beginPath(),n.moveTo(i,d),n.lineTo(i+Math.cos(se)*k*0.84,d+Math.sin(se)*k*0.84),n.stroke(),n.fillStyle=_e(s.bg,1),n.beginPath(),n.arc(i,d,O*2.4,0,7),n.fill(),n.stroke()}function A(m){let N=g;if(g=m.phase,U=Number.isFinite(m.share)?Math.max(0,Math.min(1,m.share)):0,Ee=Number.isFinite(m.speed)?Math.max(0,m.speed):0,Number.isFinite(m.lastSpeed))K=Math.max(0,m.lastSpeed);if(z=re(Math.max(m.peak||0,g==="writing"?Ee:0)),Ce.matches)G=z,F=Y(),p=0,L=1/0,j=0;else{if(g==="writing"&&N!=="writing")L=0;if(g!=="writing")L=1/0}e.classList.toggle("dim",g==="dropped");let E=[g,U.toFixed(3),K,z,Ce.matches,e.width].join("|");if(E!==q||T())q=E,_(ie)}function v(){if(!Ce.matches)j=1}function H(m,N){ie=N;let E=!1;if(G!==z){if(G+=(z-G)*Math.min(1,m*2.5),Math.abs(z-G)<=0.5)G=z;E=!0}let Z=Y();if(Ce.matches){if(F!==Z||p!==0)F=Z,p=0,E=!0}else if(Math.abs(p)>0.001||Math.abs(Z-F)>0.001)p+=((Z-F)*95-p*10)*m,F+=p*m,E=!0;else if(F!==Z||p!==0)F=Z,p=0,E=!0;if(Number.isFinite(L)){if(L+=m,L>=0.95)L=1/0;E=!0}if(j>0)j=Math.max(0,j-m*1.2),E=!0;if(ee())E=!0;if(E)_(N);return E}function le(){g="idle",U=Ee=K=0,F=p=0,L=1/0,j=0,G=z=50,q="",e.classList.remove("dim"),_(ie)}function X(){s=ht(t),q="",_(ie)}function he(){L=1/0,j=0,G=z,F=Y(),p=0,q="",_(ie)}return{set:A,frame:H,busy:T,land:v,reset:le,retheme:X,still:he}}var De=30,cs=3,mt=2;function dr(e,t,n){let s=e.querySelector("canvas"),a=s.getContext("2d"),l=e.querySelector(".win"),i=ht(n),d=nr(),k=[30,300,3600],C=k[0],O=null,g=[],U=1,Ee=0,K=0,G=null,z,F="idle",p="",L=!1,j=()=>F==="reading"||F==="chase-read"?i.read:F==="tool"?i.tool:F==="render"?i.render:i.write;function ie(){let A=Math.min(2,window.devicePixelRatio||1),v=Math.max(1,s.getBoundingClientRect().width),H=Math.round(v*A),le=Math.round(De*A);if(s.width!==H||s.height!==le)s.width=H,s.height=le;return a.setTransform(A,0,0,A,0,0),v}function q(A){a.moveTo(A[0].x,A[0].y);for(let v of ir(A))a.bezierCurveTo(v.c1x,v.c1y,v.c2x,v.c2y,v.x,v.y)}function be(A,v,H,le,X,he,m){a.clearRect(0,0,A,De);for(let[x,y]of he??[]){if(y<=v||x>=v+H)continue;let se=(Math.max(v,x)-v)*A/H,ae=(Math.min(v+H,y)-v)*A/H;if(ae-se<=0)continue;a.fillStyle=_e(i.read,0.06),a.fillRect(se,0,ae-se+0.5,De)}if(le.length<2){a.beginPath(),a.moveTo(0,De-mt),a.lineTo(A,De-mt),a.strokeStyle=m?_e(i.muted,0.8):_e(j(),0.45),a.lineWidth=1.4,a.lineCap="round",a.stroke();return}let N=X.map((x)=>({x:(x.t-v)*A/H,y:De-mt-Math.min(1,Math.max(0,x.v))*(De-cs-mt)}));if(le.at(-1).v===0)N.at(-1).y=De-mt;let E=j(),Z=a.createLinearGradient(0,0,0,De);Z.addColorStop(0,_e(E,0.3)),Z.addColorStop(1,_e(E,0)),a.beginPath(),q(N),a.lineTo(N.at(-1).x,De),a.lineTo(N[0].x,De),a.closePath(),a.fillStyle=Z,a.fill();let P=a.createLinearGradient(0,0,A,0);P.addColorStop(0,_e(E,0.25)),P.addColorStop(1,_e(E,1)),a.beginPath(),q(N),a.strokeStyle=m?_e(i.muted,0.8):P,a.lineWidth=1.4,a.lineJoin="round",a.lineCap="round",a.stroke()}let Se=()=>G===null&&!Ce.matches&&(O?.status==="streaming"||Boolean(O?.turn?.active));function re(A,v=!1){if(!O||e.disabled)return;let H=Se(),le=O.status==="streaming"&&C===30?30:200;if(H&&!v&&A-K<le)return;let X=!H&&L;L=H;let he=H?Math.min(1500,Math.max(0,A-Ee)):0,m=C*1000,N=g.at(-1)?.t,E=G!==null?G:H?O.generatedAt+he:N&&O.generatedAt-N<m?N:O.generatedAt,Z=E-m,P=ie(),x=g.filter((Te)=>Te.t>=Z&&Te.t<=E),y=Math.max(1,...x.map((Te)=>Te.v));U=H?rr(U,[y],Math.min(200,A-K)):y,K=A;let se=d(x.map((Te)=>({t:Te.t,v:Te.v/U})),A,!H),ae=!x.some((Te)=>Te.v>0),fe=O.gauge?.bands,Ue=[C,G??"",s.width,s.height,F,ae,x.length,x[0]?.t??0,x.at(-1)?.t??0,x.at(-1)?.v??0,Math.round(U*10),fe?.length??0,fe?.at(-1)?.[1]??0].join("|");if(!v&&!H&&!X&&Ue===p)return;p=Ue,be(P,Z,m,x,se,fe,ae)}function Y(A,v,H,le=!1){let X=performance.now();if(H)F=H;if(O!==A)Ee=X;O=A,z=v,G=A?ar(A.recording,A.generatedAt):null;let he=C===3600&&A?.seriesWide?.v?.length?"seriesWide":C>30?"seriesLong":"series";g=A?sr(A,A[he]?.v?.length?he:"series"):[];let m=C===30?z.clock30:C===300?z.clock5:z.clock60;l.textContent=G===null?m:`${m} · ${z.ended}`,e.setAttribute("aria-label",`${z.clockAria}: ${l.textContent}`),e.title=G===null?l.textContent:`${l.textContent} · ${new Date(G).toLocaleString()}`,re(X,le)}function ee(){C=k[0],U=1,O=null,F="idle",p="",L=!1,d([],0),a.clearRect(0,0,s.width,s.height)}function T(){i=ht(n),p="",re(performance.now(),!0)}e.addEventListener("click",()=>{C=k[(k.indexOf(C)+1)%k.length],U=1,d([],0),Y(O,z,void 0,!0),t?.()});function _(){return Se()}return{update:Y,paint:re,reset:ee,retheme:T,animating:_,get seconds(){return C}}}var ne=(e,t,n)=>{let s=document.createElement(e);if(t)s.className=t;if(n!==void 0)s.textContent=n;return s};function At(e){let t=Number(e)||0;if(t>=1e9)return`${(t/1e9).toFixed(t>=10000000000?0:1)}B`;if(t>=1e6)return`${(t/1e6).toFixed(t>=1e8?0:1)}M`;if(t>=1e4){let n=Math.round(t/1000);return n>=1000?`${(t/1e6).toFixed(1)}M`:`${n}k`}if(t>=1000)return`${(t/1000).toFixed(1)}k`;return String(Math.round(t))}function nt(e,t=0){let s=((Number(e)||0)*100).toFixed(t);if(t>0)s=s.replace(/\.?0+$/,"");return`${s}%`}function ur(e){let t=Number(e)||0;if(t<=0)return"—";if(t<1000)return`${Math.round(t)} ms`;return`${(t/1000).toFixed(t<1e4?1:0)} s`}function Jo(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`$${e.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}`;return`$${e.toFixed(Math.abs(e)>=10?2:4)}`}function pr(e){let t=Number(e);if(!Number.isFinite(t)||t<1000)return"";let n=Math.floor(t/1000);if(n<60)return`${n}s`;let s=Math.floor(n/60);if(s<60)return`${s}m ${String(n%60).padStart(2,"0")}s`;return`${Math.floor(s/60)}h ${String(s%60).padStart(2,"0")}m`}var _r=`.totals-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: .55rem .65rem;
}
.totals-grid .cell {
  display: flex;
  flex-direction: column;
  align-items: start;
  justify-content: start;
  gap: .1rem;
  min-inline-size: 0;
}
.totals-grid .cell-label {
  color: var(--oc-muted);
  font-size: .7857rem;
  font-weight: 400;
  line-height: 1.25;
}
.totals-grid .cell-value {
  color: var(--oc-fg);
  font-size: var(--counter-size, 14px);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1.25;
}
.totals-grid .cell-share {
  display: block;
  margin: 0;
  color: var(--oc-muted);
  font-size: .75rem;
  font-weight: 400;
  font-style: normal;
}
.totals-grid .cell-share:empty { display: none; }
@container (max-width: 17rem) {
  .totals-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@container (min-width: 30rem) {
  .totals-grid .cell-share:not(:empty) { display: inline; margin-inline-start: .35rem; }
}
`;var Er=[{key:"input",label:"In",share:"prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included, and their share of the prompt"},{key:"output",label:"Out",share:"generated",hint:"tokens written in the answers, subagents included, and their share of the generated tokens"},{key:"reasoning",label:"Think",share:"generated",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}];function fr(e){let t=e.getRootNode();(t.head??t).append(ne("style","",_r));let n=new Map;e.textContent="";for(let s of Er){let a=ne("div",["cell",s.top?"cell-top":""].filter(Boolean).join(" ")),l=ne("span","cell-label",s.label),i=ne("span","cell-value","0"),d=ne("i","cell-share","");i.append(d),a.append(l,i),a.title=s.hint,e.append(a),n.set(s.key,{value:i,share:d})}return n}function Tr(e,t){let n=t.totals??{},s=n.prompt||0,a=n.generated||0;for(let l of Er){let i=e.get(l.key);if(!i)continue;if(!t.totals){i.value.firstChild.textContent="—",i.share.textContent="";continue}let d=n[l.key]??0;if(l.key==="ttft"){i.value.firstChild.textContent=t.live?.ttftMs>0?ur(t.live.ttftMs):"—",i.share.textContent="";continue}if(l.key==="cacheHitRate"){i.value.firstChild.textContent=s>0?nt(d,2):"—",i.share.textContent="";continue}if(i.value.firstChild.textContent=At(d),l.key==="cacheRead"){i.share.textContent=n.cacheWrite>0?`write ${At(n.cacheWrite)}`:"";continue}let k=l.share==="prompt"?s:l.share==="generated"?a:0;i.share.textContent=k>0?nt(d/k,1):""}}var Sr=24;function mr(e){let t=Number(e?.total)||0,n=Number(e?.cache)||0,s=Number(e?.processed)||0,a=Number(e?.timeMs)||0,l=t-n;if(!(l>0))return{share:1,leftMs:null};let i=Math.min(l,Math.max(0,s-n)),d=i/l,k=i>0&&a>0&&d<1?(l-i)*a/i:null;return{share:d,leftMs:k}}var hr=(e,t)=>t?`${e} · ${t}`:e,ds=(e)=>e.length>Sr?`${e.slice(0,Sr-1)}…`:e;function Qo(e,t){if(!e)return null;let n=pr(e.ms);if(e.kind==="compaction")return hr(t.compactingNow,n);if(e.kind==="tool"){let s=typeof e.name==="string"&&e.name?ds(e.name):"";return hr(s?`${t.runningTool} ${s}`:t.toolRunning,n)}return null}var Ar=(e)=>{let t=e.trim();if(!t)return"";let s=(t.split(":")[0]??"").toLowerCase();return s.endsWith("-gguf")?s.slice(0,-5):s},Or=(e,t)=>{let n=Ar(e),s=Ar(t);if(!n||!s)return!1;if(n===s)return!0;return n.endsWith(`/${s}`)||s.endsWith(`/${n}`)};var Ot=["read","wait","write","tool"],Qe=(e,t)=>t==="read"?e.readMs:t==="wait"?e.waitMs:t==="write"?e.writeMs:e.toolMs,gr=(e)=>{let t=null;for(let n of Ot)if(Qe(e,n)>0&&(t===null||Qe(e,n)>Qe(e,t)))t=n;return t},Rr=(e)=>{let t=e;if(!t||typeof t!=="object")return null;if(![t.totalMs,t.readMs,t.waitMs,t.writeMs,t.toolMs].every((a)=>typeof a==="number"&&Number.isFinite(a)&&a>=0))return null;let s=t;if(s.totalMs<=0||Math.abs(s.readMs+s.waitMs+s.writeMs+s.toolMs-s.totalMs)>1)return null;return s};var Le="—",rt=(e)=>Number.isFinite(e)?e===0?"0":e.toFixed(e>=100?0:1):Le,qo=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:Le,Qt=(e)=>`${100*Math.max(0,Math.min(1,e||0))}%`,st=(e)=>{if(!Number.isFinite(e))return Le;let t=Math.round(e/1000);if(t<60)return`${e<1e4?(e/1000).toFixed(1):t}s`;if(t<3600)return`${Math.floor(t/60)}m${t%60?` ${t%60}s`:""}`;return`${Math.floor(t/3600)}h ${t%3600/60}m`},pe=(e,t)=>{if(e.textContent!==t)e.textContent=t};function xr(e,{onWindow:t,totals:n=!1,expandedClock:s}={}){let a=e.attachShadow({mode:"open"}),l=ne("div");l.id="root",l.innerHTML=`
    <button type="button" class="hero" aria-expanded="false" aria-controls="facts">
      <canvas class="dial" aria-hidden="true"></canvas>
      <span class="tx">
        <span class="nm"><span class="value">—</span><span class="unit" hidden></span></span>
        <span class="state"></span>
      </span>
      <svg class="chev" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4.5 2.5L8 6l-3.5 3.5"/></svg>
    </button>
    <button type="button" class="sparkrow" hidden disabled>
      <canvas class="trace" aria-hidden="true"></canvas>
      <span class="win" aria-hidden="true"></span>
    </button>
    <div class="receipt" hidden></div>
    <div class="fold"><div class="fold-in"><div class="rows" id="facts" role="group"></div></div></div>`,a.append(ne("style","",`${tr}
${er}`),l);let i=(u)=>l.querySelector(u),d=i(".hero"),k=i(".value"),C=i(".unit"),O=i(".state"),g=i(".sparkrow"),U=i(".receipt"),Ee=i(".fold"),K=lr(i(".dial"),l),G=dr(g,t,l),z=i(".rows"),F=new Map,p=ut.en,L=!1,j=null,ie=!0,q=null,be="",Se="",re=null,Y=null,ee=null,T=null,_=null,A=0,v=null,H=!1,le=null,X=()=>!ie&&!document.hidden&&!Ce.matches;function he(){let u=document.documentElement?.dataset?.ocTheme??"";if((e.dataset.ocTheme??"")===u)return;e.dataset.ocTheme=u,K.retheme(),G.retheme()}new MutationObserver(he).observe(document.documentElement,{attributes:!0,attributeFilter:["data-oc-theme"]});function m(){let u=q?.gauge?.mac,w=u?.pressure==="warning"||u?.pressure==="critical",M=0,D=L;d.setAttribute("aria-expanded",String(L));for(let[de,J]of F){let ue=L;if(de==="memory"){if(ue=q?.gauge?.macSupported!==!1&&(L||w),ue&&!L)D=!0}if(de==="tree")ue=L&&q?.subagents?.running>0;if(!ue&&j===de)j=null;let Ne=ue&&j===de;if(J.row.hidden=!ue,J.row.inert=!ue,ue)J.row.style.setProperty("--i",String(M++));J.row.classList.toggle("open",Ne),J.button.setAttribute("aria-expanded",String(Ne)),J.detail.inert=!Ne}l.dataset.fold=D?"open":"closed"}d.addEventListener("click",()=>{if(L=!L,!L)j=null;m()});function N(u){let w=ne("div","row");w.dataset.fact=u,w.innerHTML=`<button type="button" class="line" aria-expanded="false" aria-controls="detail-${u}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${u}"></div></div>`;let M=w.querySelector("button"),D={row:w,button:M,label:w.querySelector(".k"),value:w.querySelector(".v"),detail:w.querySelector(".in")};return M.addEventListener("click",()=>{j=j===u?null:u,m()}),F.set(u,D),z.append(w),D}function E(u){let w=ne("div","item"),M=ne("span","k"),D=ne("span","v");return w.append(M,D),u.append(w),(de,J,ue=!1)=>{w.hidden=ue,pe(M,p[de]),pe(D,J)}}function Z(u,w){let M=ne("div","meters"),D=Array.from({length:w},()=>{let de=ne("div","meter"),J=ne("i","fill");return de.append(J),M.append(de),J});return u.append(M),D}let P=N("reply"),x=N("tree"),y=N("model"),se=N("memory"),ae=ne("div","segs"),fe=ne("div","sub"),Ue=Ot.map((u)=>ne("i",`seg ${u}`));ae.append(...Ue),P.detail.append(ae,fe);let Te=E(P.detail),qe=E(P.detail),Ie=E(P.detail),Ve=E(P.detail),bt=E(y.detail),It=E(y.detail),Mt=E(y.detail),[Me,_t]=Z(y.detail,2),oo=E(y.detail),Ze=ne("div","sub id");y.detail.append(Ze);let ve=n?ne("div","totals-grid"):null;if(ve)ve.setAttribute("role","group"),Ee.after(ve);let kt=ve&&fr(ve),[o]=Z(se.detail,1),r=E(se.detail),S=E(se.detail),f=E(se.detail),V="";function B(u){let w=u?.gauge,M=w?.lastTurn,D=Rr(M?.split),de=Boolean(u?.turn?.active||u?.status==="streaming"||u?.status==="tool"),J=M?.askMs>=1000?M.askMs:0,ue=D?gr(D):null,Ne=J>0&&(!ue||J>Qe(D,ue));pe(P.label,p.took),pe(P.value,D?st(D.totalMs+(Ne?J:0)):Le);let Pe=Ot.filter((ke)=>D&&Qe(D,ke)>=50).map((ke)=>`${st(Qe(D,ke))} ${p[ke]}`);if(J)Pe.push(`${st(J)} ${p.askYou}`);pe(fe,Pe.join(" · ")),ae.hidden=!D,Ue.forEach((ke,io)=>{ke.style.width=Qt(D?Qe(D,Ot[io])/D.totalMs:0)});let we=!de&&M?.endedAt&&M.endedAt!==le&&H;if(we)K.land();if(we&&X())ee?.cancel(),ee=ae.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});let Fe=D?[`${p.took} <b>${st(D.totalMs+(Ne?J:0))}</b>`,Number.isFinite(M?.tokensPerSecond)?`<b>${rt(M.tokensPerSecond)}</b> ${p.unit} ${p.avg}`:"",Number.isSafeInteger(M?.tokens)&&M.tokens>0?`<b>${M.tokens}</b> ${p.tokens}`:""].filter(Boolean).join(" · "):"";if(Fe&&!de){if(U.dataset.body!==Fe)U.dataset.body=Fe,U.innerHTML=Fe;if(U.hidden){if(U.hidden=!1,!ie&&we&&X())U.classList.remove("on"),U.offsetWidth,U.classList.add("on")}}else if(!U.hidden)U.hidden=!0,U.classList.remove("on"),U.dataset.body="";le=M?.endedAt,H=de,Te("mostly",Ne?p.askYou:ue?p[ue]:Le);let Et=M?.tokensPerSecond;qe("speed",Number.isFinite(Et)?`${rt(Et)} ${p.unit} · ${M.source==="estimate"?p.estimated:p.measured}`:Le),Ie("firstWord",st(de?u.live?.ttftMs:M?.ttftMs??u?.live?.ttftMs));let Ye=w?.engineTps;Ve("engineSpeed",`${rt(Ye)} ${p.unit}`,!(Ye>0));let $e=w?.chatModel,He=w?.model,ce=u?.cost;pe(y.label,p.model),pe(y.value,$e?.name||Le),pe(Ze,$e?.id||"");let Be=[$e&&He&&Or($e.id,He.id)?p.thisModel:He?.name,He?.quant].filter(Boolean).join(" · ");y.button.title=[$e?.id,He&&`${p.engineHolds}: ${Be}`].filter(Boolean).join(" · "),oo("engineHolds",Be||Le),bt("cost",Jo(ce?.billed?.total));let yt=ce?.mode==="api"&&Number.isFinite(ce.total)&&(ce.coverage>0||!ce.lowerBound);It("listValue",yt?`${ce.lowerBound?"≥ ":""}${Jo(ce.total)}`:u?.totals?.steps?p.noPrice:Le);let Je=u?.live?.lastStep,ft=Je&&Je.total-Je.tokens+Je.cacheRead+Je.cacheWrite,Xe=ft>0?Je.cacheRead/ft:null,no=u?.totals?.prompt>0?u.totals.cacheHitRate:null;if(Mt("cacheHit",no===null?Le:`${Xe===null?Le:nt(Xe,1)} ${p.step} · ${nt(no,1)} ${p.total}`),Me.style.width=Qt(Xe),_t.style.width=Qt(no),ve){if(ve.hidden=!u?.totals,!ve.hidden)Tr(kt,u)}let Ge=w?.mac;pe(se.label,p.memory);let Cr=["warning","critical"].includes(Ge?.pressure);pe(se.value,`${qo(Ge?.usedBytes)}${Cr?` · ${p[Ge.pressure]}`:""}`),se.row.classList.toggle("warning",Ge?.pressure==="warning"),se.row.classList.toggle("critical",Ge?.pressure==="critical"),r("totalMemory",qo(Ge?.totalBytes)),S("swap",qo(Ge?.swapUsedBytes)),f("pressure",p[Ge?.pressure]??Le),o.style.width=Qt(Ge?.totalBytes>0?Ge.usedBytes/Ge.totalBytes:0);let ro=u?.subagents?.active??[];pe(x.label,p.tree),pe(x.value,String(u?.subagents?.running??0));let so=ro.map((ke,io)=>[ke.title||`${p.subagent} ${io+1}`,`${rt(ke.tps)} ${p.unit}`,Number.isFinite(ke.generated)&&`${At(ke.generated)} ${p.tokens}`].filter(Boolean).join(" · "));if(u?.subagents?.running>ro.length)so.push(`+${u.subagents.running-ro.length}`);let an=JSON.stringify(so);if(an!==V)V=an,x.detail.replaceChildren(...so.map((ke)=>ne("div","sub",ke)));m()}function W(u,w,M){return X()?u.animate([{opacity:w},{opacity:M}],{duration:200,easing:"ease-out"}):null}function ze(u,w){if(O.title=w||"",w)O.hidden=!1,O.removeAttribute("aria-hidden"),pe(O,w);if(Se===u&&(w&&re===O||!w&&!re))return;let M=re;if(Se=u,Y?.cancel(),Y=null,!w){if(re=null,M===O&&X())O.setAttribute("aria-hidden","true"),Y=W(O,1,0),Y.onfinish=()=>{if(!re)O.hidden=!0,pe(O,""),Y=null};else O.hidden=!0,pe(O,"");return}if(re=O,X())Y=W(O,0,1)}function me(u){if(v=null,document.hidden)return;let w=Math.min(0.05,Math.max(0,(u-A)/1000));if(T!==_)T=X()?Yo(T,_,Math.min(250,u-A),140,0.05):_,pe(k,rt(T));let M=K.frame(w,u);if(A=u,G.paint(u),X()&&(M||T!==_||!g.hidden&&!g.disabled&&on()))v=requestAnimationFrame(me)}let tn=0,on=()=>performance.now()<tn;function it(u,w=""){q=u,be=w;let M=u?.status,D=u?.gauge,de=u?.live?.lastStep,J=M==="streaming",ue=M==="idle",Ne=M?.startsWith("waiting-"),Pe=!Ne&&D?.prompt?.total>0?D.prompt:null,we=ue&&!Pe?D?.render:null,Fe=u?.doing??null,Et=!Ne&&Fe?.kind==="compaction",Ye=Pe?mr(Pe):null,$e=D?.engineTps??de?.tps,He=or(u?.stream,p);if(_=null,!He&&Number.isFinite(u?.live?.tps))_=J?Math.max(0,u.live.tps):0;if(!X()||T===null||_===null||Pe&&_===0)T=_;pe(k,rt(T)),pe(C,p.unit),C.hidden=_===null,k.classList.toggle("stale",!J||!(_>0));let ce=M,Ae="",Be=null;if(!u)ce="notice",Ae=w||p.connecting;else if(He&&!Pe&&!we)ce="connection",Ae=He;else if(Ne)Ae=M==="waiting-question"?p.waitingQuestion:p.waitingPermission;else if(Et)ce="compaction",Ae=Qo(Fe,p),Be=Ye?Ye.share:null;else if(Pe){if(ce=Pe.kind,Be=Ye.share,Ae=`${ce==="compaction"?p.compacting:p.reading} ${nt(Be)}`,Ye.leftMs!==null)Ae+=` · ${st(Ye.leftMs)} ${p.left}`}else if(Fe?.kind==="tool")ce="tool",Ae=Qo(Fe,p);else if(M==="tool")Ae=p.toolRunning;else if(M==="failed")Ae=p.failed;else if(we){ce="render";let Xe=we.step;if(Xe?.max>0)Be=Xe.value/Xe.max;Ae=[Xe?`${p.render} ${Xe.value} / ${Xe.max}`:p.render,we.state!=="queued"&&we.startedAt&&st(u.generatedAt-we.startedAt),we.queued>0&&`${we.queued} ${p.queued}`].filter(Boolean).join(" · ")}else if(Number.isFinite($e)){if(!s?.open)Ae=`${p.lastStep} ${rt($e)} ${p.unit}`}else if(ue)if(de)Ae=p.tooShort;else Ae=D?.lastTurn||u.totals?.steps?p.lastReply:p.noReplyYet;ze(ce,Ae);let yt=!u?"idle":ce==="connection"?"dropped":Ne?"waiting":Et?Be!==null?"reading":"chase-read":Pe?"reading":ce==="tool"?"tool":M==="failed"?"failed":ce==="render"?"render":J?"writing":"idle";K.set({phase:yt,share:Be,speed:J&&!He&&Number.isFinite(u?.live?.tps)?Math.max(0,u.live.tps):0,peak:u?.rates?.peak,lastSpeed:Number.isFinite($e)?$e:D?.lastTurn?.tokensPerSecond});let Je=u&&(u.series?.v?.length||de||D?.lastTurn||J),ft=Boolean(Je)&&!s?.open;if(g.hidden=!ft,g.disabled=!ft,G.update(u,p,yt),B(u),u&&ie)l.getBoundingClientRect(),l.removeAttribute("data-still"),ie=!1;tn=u?.series?.v?.length&&G.animating()?performance.now()+1500:0,nn()}function nn(){if(v!==null||!X())return;if(_===T&&!K.busy()&&(g.hidden||g.disabled||!on()))return;A=performance.now(),v=requestAnimationFrame(me)}document.addEventListener("visibilitychange",()=>{if(!document.hidden)nn()});function rn(){if(v!==null)cancelAnimationFrame(v);v=null,ie=!0,l.setAttribute("data-still","");for(let u of[Y,ee])u?.cancel();Y=ee=null,j=re=le=_=T=null,Se="",L=H=!1,U.hidden=!0,U.classList.remove("on"),U.dataset.body="",K.reset(),G.reset(),it(null)}function yr(u){p=u.locale?.toLowerCase().startsWith("zh")?ut.zh:ut.en,e.lang=p===ut.zh?"zh":"en",e.dataset.pointer=u.device?.pointer??"",d.title=p.facts,z.setAttribute("aria-label",p.facts),ve?.setAttribute("aria-label",p.sessionTotals),he(),it(q,be)}Ce.addEventListener("change",()=>{if(Ce.matches){for(let u of[Y,ee])u?.cancel();Y=null,O.hidden=re!==O,K.still()}it(q,be)});let sn=-1;return new ResizeObserver(()=>{if(e.clientWidth===sn)return;sn=e.clientWidth,requestAnimationFrame(()=>it(q,be))}).observe(e),s?.addEventListener("toggle",()=>it(q,be)),he(),rn(),{render:it,reset:rn,configure:yr,get seconds(){return G.seconds}}}var to=Go(),eo=document.querySelector("#root"),pt=xr(eo,{totals:!0,onWindow:en}),xt=null,Zo="",gt=0,br,Rt=0,qt=0,Zt=!1,Ir="Open a chat to read its usage.";new ResizeObserver(()=>{let e=Math.max(24,Math.ceil(eo.getBoundingClientRect().height)+2);if(!Zt||e===qt)return;qt=e,to.setHeight(e).catch(()=>{if(e===qt)qt=0})}).observe(eo);async function Mr(e){if(e!==gt||!xt||document.hidden)return;try{let t=await to.serviceRequest({method:"GET",path:"/state",query:{session:xt,model:Zo,surface:"status",window:String(pt.seconds)}});if(e!==gt)return;let n=JSON.parse(t.body);if(!n.ok)throw Error(n.error||"Gauge cannot read this session.");pt.render(n),Rt=0}catch(t){if(e!==gt)return;Rt++;let n=t instanceof h&&["NO_SERVICE","NOT_GRANTED","DISABLED"].includes(t.code);pt.render(null,n?"Allow the local service in Settings → Extensions.":t.message||"Gauge could not read this session.")}if(e===gt)br=setTimeout(()=>void Mr(e),Rt?Math.min(5000,500*2**Rt):500)}function en(){clearTimeout(br),Mr(++gt)}function kr(e){let t=e?.id??null,n=typeof e?.model==="string"?e.model:"";if(xt===t&&n===Zo&&Zt)return;if(!Zt||xt!==t)pt.reset(),Rt=0;if(Zt=!0,xt=t,Zo=n,!t)pt.render(null,Ir);en()}to.onReady((e)=>{Do(e,document.documentElement),pt.configure(e),Ir=eo.lang==="zh"?"打开会话以查看用量。":"Open a chat to read its usage.",kr(e.session)});to.onSession(kr);document.addEventListener("visibilitychange",en);})();
