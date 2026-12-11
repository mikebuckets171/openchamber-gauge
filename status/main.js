(()=>{var M="openchamber.sdk",k=1;var ao=`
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
`;function dn(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(s)=>{let a=s.target===e?t:s.target;if(!(a instanceof Element))return;if(!a.hasAttribute("data-oc-scrolling"))a.setAttribute("data-oc-scrolling","");let d=n.get(a);if(d!==void 0)clearTimeout(d);n.set(a,setTimeout(()=>{n.delete(a),a.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Pr=`(${dn.toString()})(document);`;var co=128,lo=65536;var vt=128;var Nt=65536;var uo=8000,po=192000,_o=120000;var un=(e)=>{let t=[],n=0,s=0;return{push:(a)=>{t.push(a),s+=a.length;while(s-n>e&&t.length>1){let d=t.shift();s-=d?.length??0,n=0}},pull:(a)=>{let d=0;while(d<a.length&&t.length>0){let i=t[0],l=Math.min(a.length-d,i.length-n);if(a.set(i.subarray(n,n+l),d),d+=l,n+=l,n>=i.length)t.shift(),s-=i.length,n=0}a.fill(0,d)},clear:()=>{t.length=0,n=0,s=0},get size(){return s-n}}};var fn=/^[a-z][a-z0-9-]{0,39}$/;var pn=(e)=>Object(e)===e&&!Array.isArray(e),Eo=(e,t)=>Object.keys(e).every((n)=>t.includes(n)),_n=(e)=>String(e)===e&&e.length>=1&&e.length<=60,En=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Tn=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let n of e){if(!pn(n)||!fn.test(n.id)||!_n(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(t.has(n.id))return!1;if(t.add(n.id),n.kind==="button"){if(!Eo(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!Eo(n,["kind","id","label","value","options","disabled"]))return!1;if(!En(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let s=new Set;for(let a of n.options){if(!pn(a)||!Eo(a,["value","label"])||!En(a.value)||!_n(a.label)||s.has(a.value))return!1;s.add(a.value)}if(!s.has(n.value))return!1}return!0};var Sn=["{id}","{segment}","{segments+}"];var Ms=new Set(Sn);var hn=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var vs=new Set(hn);var wt=20000000,Lt=256;var fo=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,mn=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==t.bytes[n])return!1;return!0};var An=/^[A-Za-z0-9_-]{1,80}$/;var On=["left","right","top","bottom"];var gn=(e,t=0,n={remaining:16000})=>{if(--n.remaining<0||t>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let a of s)if(!gn(a,t+1,n))return!1;return!0},To=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(To);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(To)}return String(e)===e||Number.isFinite(e)},So=(e)=>{try{if(String(e.id)!==e.id||!An.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!On.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!gn(e.data)||!To(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Rn=/^[0-9a-f]{7,64}$/i,xn=(e)=>Rn.test(e),ho=255,bn=(e,t,n)=>({openSurface:(s,a)=>e({channel:M,v:k,type:"open-surface",id:t(),payload:a===void 0?{surfaceId:s}:{surfaceId:s,options:a}}),openCommit:(s)=>xn(s)?e({channel:M,v:k,type:"open-commit",id:t(),payload:{sha:s}}):n("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:s})=>{let a=s.trim();if(!a||a.length>ho)return n(`Base must contain 1 to ${ho} characters.`);return e({channel:M,v:k,type:"open-walkthrough",id:t(),payload:{base:a}})}});var Ao=2000;var Mn=["file","directory","other","missing"],Oo=(e)=>Boolean(e&&"sessionId"in e),go=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Pt=500,Gt=32000,kn=16000,yn=128,Cn=200,Dt=2000,Un=16000,vn=80,Nn=200,wn=16000;var Ln=2000;var Ro=20000,$t=1024,Ht=2000000;var Xt=64000,Vt=8000,xo=4000;var bo=960000;var Pn=999,Gn=1e4,mt=500,Dn=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],$n=["stopped","starting","ready","failed"],Kr=new Set(Dn),Hn=(e)=>Kr.has(e),Xn=(e)=>e&&Hn(e)?e:"HOST_REJECTED",at=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(at);if(Object(e)===e)return Object.values(e).every(at);return!1},Vn=(e)=>at(e)&&JSON.stringify(e).length<=wn,In=(e)=>e?.trim().slice(0,Nn)??"",qe=(e)=>{let t=e.id.trim().slice(0,yn),n=e.title.trim().slice(0,Cn),s=e.url.trim().slice(0,Dt),a=e.text?.trim().slice(0,Un),d=e.author?.trim().slice(0,vn),i=e.kind==="pull"?"pull":"issue",l={providerId:e.providerId.trim(),id:t,title:n||t,url:s,kind:i};if(a)l.text=a;if(d)l.author=d;if(i==="pull"){let b=In(e.branches?.head),y=In(e.branches?.base);if(b&&y)l.branches={head:b,base:y}}if(Vn(e.data))l.data=e.data;return l},Io=(e)=>{let t=qe(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},Mo=(e)=>{let t={text:e.text.trim().slice(0,kn)};if(e.send)t.send=!0;return t},ko=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(Pn,Math.max(0,Math.round(e)))},yo=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Gn,Math.max(0,Math.ceil(e)))};var ct=(e)=>e.length>0&&e.length<=$t&&!e.includes("\x00")&&!e.includes("\\");var At=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>Ln)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},jr=new Set($n),Co=(e)=>Boolean(e&&"status"in e&&jr.has(String(e.status))&&!("body"in e)),Uo=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),vo=(e)=>Boolean(e&&"written"in e&&e.written===!0),No=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),zr=new Set(Mn),wo=(e)=>Boolean(e&&"kind"in e&&"size"in e&&zr.has(String(e.kind))&&Number.isFinite(e.size)),Lo=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Yr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),Jr=(e)=>Object(e)===e?e:null,mo=(e)=>String(e)===e&&e.length>0,Qr=(e)=>{if(!mo(e.id))return null;if(e.ok===!0){let t={channel:M,v:k,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&mo(e.error))return{channel:M,v:k,type:"result",id:e.id,ok:!1,error:e.error,code:Xn(mo(e.code)?e.code:void 0)};return null},Po=(e)=>{let t=Jr(e);if(!t||t.channel!==M||t.v!==k)return null;if(t.type==="result")return Qr(t);if(!Yr.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var Fn=(e,t,n,s)=>{let a={channel:M,v:k},d=(l)=>l!==void 0&&(!l.trim()||l.length>1024),i=()=>n("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(l)=>{if(d(l.sessionId))return n("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(l.sessionId!==void 0&&!s())return i();return e({...a,type:"session-link",id:t(),payload:{...qe(l),sessionId:l.sessionId}})},sessionUnlink:({url:l,sessionId:b})=>{if(d(b))return n("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!s())return i();let y=l.trim().slice(0,Dt);if(!y)return n("BAD_PATH","A link URL is required.");return e({...a,type:"session-unlink",id:t(),payload:{url:y,sessionId:b}})}}};var Go=67108864,Bn=300000,Ft=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Wn=(e)=>Boolean(e&&"status"in e&&"bytes"in e&&Number.isInteger(e.status)&&e.bytes instanceof Uint8Array),Kn=(e,t,n,s,a)=>{async function d(i){if(!At(i.path))return s();let l=i.responseType==="bytes",b=i.bytes!==void 0||l;if(b&&!a())return n("UNSUPPORTED","This OpenChamber cannot move bytes between a panel and its service.");if(i.bytes!==void 0){if(!(i.bytes instanceof Uint8Array)||i.body!==void 0||i.method==="GET")return n("HOST_REJECTED","Send bytes as a Uint8Array, without a body, on a method other than GET.");if(i.bytes.byteLength>Go)return n("FILE_TOO_LARGE",`Bytes are over ${Go}.`)}let y={channel:M,v:k,type:"service-request",id:t(),payload:i},A=await(b?e(y,Bn):e(y));if(l){if(Wn(A))return A}else if(Ft(A))return A;return n("HOST_REJECTED","Host service request result was empty.")}return d};var jn=(e)=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let n=String(t.mime),s=String(t.dataUrl),a=t.background===null?null:String(t.background);return n===t.mime&&n.length>0&&s===t.dataUrl&&s.startsWith("data:")&&(a===null||a===t.background)}if(t.kind==="symbol"){let n=String(t.symbol),s=t.color===null?null:String(t.color);return n===t.symbol&&n.length>0&&(s===null||s===t.color)}return!1};var zn=(e,t,n,s)=>{let a={channel:M,v:k},d=async(i)=>{if(i.kind!=="projects")n(i.projectId);let l=await e({...a,type:"workspace-read",id:t(),payload:i});if(!l||!("kind"in l)||!("state"in l)||l.kind!==i.kind)return s("Host did not return workspace data.");return l};return{listProjects:async()=>{let i=await d({kind:"projects"});if(i.kind!=="projects")return s("Expected projects.");return i},getProjectIcon:async(i)=>{n(i);let l=await e({...a,type:"project-icon",id:t(),payload:{projectId:i}});if(!jn(l))return s("Host did not return a project icon.");return l},listWorktrees:async(i)=>{let l=await d({kind:"worktrees",projectId:i});if(l.kind!=="worktrees")return s("Expected worktrees.");return l},listSessions:async(i)=>{let l=await d({kind:"sessions",projectId:i});if(l.kind!=="sessions")return s("Expected sessions.");return l}}};var Yn=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),qr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class h extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var Jn=()=>Promise.reject(new h("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Bt=()=>Promise.reject(new h("BAD_PATH",`File path must be 1 to ${$t} characters without NUL or backslash.`)),Wt=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new h("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},x=(e)=>(e.value+=1,`oc-${e.value}`),Do=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new h("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((o)=>o===t.parent),s=e.requestTimeoutMs??Ro,a=new Set,d=new Set,i=new Set,l=new Set,b=new Set,y=new Set,A=new Set,g=new Set,C=new Set,he=new Set,K=new Set,w=new Set,J=[],P=null,p=null,v=new Set,j=new Set,le=null,Z=null,Me=!1,fe=new Map,ie=new Map,z=new Map,ee=!1,f={value:0},_=null,O=null,U=!1,G=!1,de=null,W=null,ae=(o)=>{if(!o)return null;return{sessionId:o.id,phase:o.busy?"started":"completed"}},m=(o)=>{t.parent.postMessage(o,"*")},L=()=>{if(ee||t.parent===t||w.size===0||_?.features?.lateGenerateResults!==!0)return;m({channel:M,v:k,type:"generate-late-listen"})},T=(o,r)=>{for(let S of o)try{S(r)}catch(E){console.error(E)}},X=(o)=>{if(!(o instanceof MessageEvent))return;if(!n(o.source))return;let r=Po(o.data);if(!r)return;if(r.type==="workspace"){let E=ie.get(r.payload.subscriptionId);if(E)T([E],r.payload.snapshot);return}if(r.type==="shells"){let E=z.get(r.payload.subscriptionId);if(E)T([E],r.payload.snapshot);return}if(r.type==="microphone-audio"){W?.queue.push(r.payload.samples);return}if(r.type==="microphone-ended"){let E=W;if(!E)return;W=null,E.release(),T(E.endedListeners,r.payload.reason);return}if(r.type==="ready"){if(_=r.payload,O=ae(r.payload.session),T(a,r.payload),T(d,r.payload.directory),T(i,r.payload.session),O)T(l,O);if(T(b,r.payload.connection),T(y,r.payload.settings),T(A,r.payload.item),r.payload.block)T(g,r.payload.block);L();return}if(r.type==="service-event"){T(C,r.payload);return}if(r.type==="generate-late"){if(w.size===0)J.push(r.payload);else T(w,r.payload);return}if(r.type==="directory"){if(_)_={..._,directory:r.payload.directory};T(d,r.payload.directory);return}if(r.type==="session"){if(_)_={..._,session:r.payload.session};if(!r.payload.session)O=null;else if(O?.sessionId!==r.payload.session.id)O=ae(r.payload.session);T(i,r.payload.session);return}if(r.type==="session-lifecycle"){O=r.payload,T(l,r.payload);return}if(r.type==="connection"){if(_)_={..._,connection:r.payload.connection};T(b,r.payload.connection);return}if(r.type==="settings"){if(_)_={..._,settings:r.payload.settings};T(y,r.payload.settings);return}if(r.type==="item"){if(_)_={..._,item:r.payload.item};T(A,r.payload.item);let E=o.ports[0];E?.postMessage(null),E?.close();return}if(r.type==="status-control-event"){T(he,r.payload);return}if(r.type==="popover-closed"){T(K,r.payload);return}if(r.type==="action"){let E=(V)=>{if(!ee)m({channel:M,v:k,type:"action-result",id:r.id,payload:V})},F=p;if(!F){E({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>F(r.payload)).then(()=>E({ok:!0}),(V)=>{let Y=(V instanceof Error?V.message:String(V)).trim();E({ok:!1,error:(Y||"Action failed.").slice(0,mt)})});return}if(r.type==="file-open"){let E=r.payload;if(Z&&mn(Z,E))return;Z=E,T(v,r.payload);return}if(r.type==="file-saved"){T(j,r.payload.version);return}if(r.type==="file-snapshot"){let E=(Y)=>{if(!ee)m({channel:M,v:k,type:"file-snapshot-result",id:r.id,payload:Y})},F=(Y)=>E({error:(Y.trim()||"Could not read the edited file.").slice(0,mt)}),V=le;if(!V){F("This extension does not edit files.");return}Promise.resolve().then(()=>V(r.payload.purpose)).then((Y)=>{if(fo(Y)>wt){F(`The file is over ${wt} ${"bytes"in Y?"bytes":"characters"}.`);return}if(Y.version.length>Lt){F(`The snapshot version is over ${Lt} characters.`);return}E({snapshot:"bytes"in Y?{bytes:Y.bytes,version:Y.version}:{content:Y.content,version:Y.version}})},(Y)=>F(Y instanceof Error?Y.message:String(Y)));return}if(r.type==="resolve"){let E=(V)=>{m({channel:M,v:k,type:"resolve-result",id:r.id,payload:V})},F=P;if(!F){E({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>F(r.payload)).then((V)=>E({item:V?qe(V):null}),(V)=>{let Y=(V instanceof Error?V.message:String(V)).trim();E({error:(Y||"Command failed.").slice(0,mt)})});return}let S=fe.get(r.id);if(!S)return;if(clearTimeout(S.timer),fe.delete(r.id),r.ok){S.resolve(r.payload);return}S.reject(new h(r.code,r.error))};t.addEventListener("message",X),m({channel:M,v:k,type:"hello"});let B=(o,r=s)=>{if(ee||t.parent===t)return Promise.reject(new h("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((S,E)=>{let F=setTimeout(()=>{fe.delete(o.id),E(new h("HOST_TIMEOUT","Host did not answer in time."))},r);fe.set(o.id,{resolve:S,reject:E,timer:F}),m(o)})},R=(o)=>B(o).then(()=>{return}),D={channel:M,v:k},te=(o)=>{if(!ee&&t.parent!==t)m(o)},oe=()=>te({...D,type:"file-save"}),ce=()=>{if(!ee&&t.parent!==t)m({...D,type:"microphone-close",id:x(f)})},Ne=async()=>{if(W)throw new h("HOST_REJECTED","The microphone is already open in this frame.");if(_?.features?.microphone!==!0)throw new h("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let o=globalThis.AudioContext;if(typeof o!=="function")throw new h("UNSUPPORTED","This frame has no Web Audio.");let r=new o;if(r.sampleRate<uo||r.sampleRate>po)throw r.close().catch(()=>{return}),new h("UNSUPPORTED",`Audio at ${r.sampleRate} Hz is not supported.`);let S=r.state==="suspended"?r.resume().catch(()=>{return}):void 0,E=un(Math.round(r.sampleRate/4)),F=r.createScriptProcessor(1024,1,1);F.onaudioprocess=(Oe)=>E.pull(Oe.outputBuffer.getChannelData(0));let V=r.createMediaStreamDestination();F.connect(V);let Y=new Set,Fe={queue:E,endedListeners:Y,release:()=>{F.onaudioprocess=null,F.disconnect(),E.clear();for(let Oe of V.stream.getTracks())Oe.stop();r.close().catch(()=>{return})}};W=Fe;try{let Oe=await B({...D,type:"microphone-open",id:x(f),payload:{sampleRate:r.sampleRate}},_o);if(!Oe||!("opened"in Oe)||Oe.opened!==!0)throw new h("HOST_REJECTED","Host did not open the microphone.");if(await S,W!==Fe)throw new h("DISCONNECTED","The microphone closed while it was opening.")}catch(Oe){if(W===Fe)W=null;throw Fe.release(),ce(),Oe}return{stream:V.stream,close:()=>{if(W!==Fe)return;W=null,Fe.release(),ce()},onEnded:(Oe)=>(Y.add(Oe),()=>{Y.delete(Oe)})}},Te=(o)=>{if(!Yn(o)||!qr(o))return;o.preventDefault(),oe()},Qe=(o)=>{if(!Yn(o)||o.key!=="Escape"||_?.surface!=="popover"||!_.popover)return;o.preventDefault(),Et(_.popover.id,"escape").catch(()=>{return})},ke=()=>{let o=_?.surface==="popover"?_.popover:void 0;if(!o)return;let r=U||G;if(de===r)return;de=r,we(o.id,r).catch(()=>{return})},Ve=()=>{if(_?.surface!=="popover"||U)return;U=!0,ke()},yt=(o)=>{if(_?.surface!=="popover"||o.relatedTarget!==null||!U)return;U=!1,ke()},Ct=()=>{if(_?.surface!=="popover"||G)return;G=!0,ke()},Ut=()=>{if(_?.surface!=="popover"||!G)return;G=!1,ke()},ye=(o,r=1024)=>{if(!o.trim()||o.length>r)throw new h("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},_t=async(o,r)=>{if(o.kind!=="projects")ye(o.projectId);let S=x(f);ie.set(S,r);try{await R({...D,type:"workspace-subscribe",id:x(f),payload:{subscriptionId:S,query:o}})}catch(E){if(ie.delete(S),!ee)m({...D,type:"workspace-unsubscribe",id:x(f),payload:{subscriptionId:S}});throw E}return()=>{if(!ie.delete(S)||ee)return;m({...D,type:"workspace-unsubscribe",id:x(f),payload:{subscriptionId:S}})}},no=async(o,r)=>{if(o.kind==="session")ye(o.sessionId);if(o.kind==="project")ye(o.projectId);let S=x(f);z.set(S,r);try{await R({...D,type:"shells-subscribe",id:x(f),payload:{subscriptionId:S,scope:o}})}catch(E){if(z.delete(S),!ee)m({...D,type:"shells-unsubscribe",id:x(f),payload:{subscriptionId:S}});throw E}return()=>{if(!z.delete(S)||ee)return;m({...D,type:"shells-unsubscribe",id:x(f),payload:{subscriptionId:S}})}},rt=async(o)=>{if("key"in o&&(o.key.length===0||o.key.length>co))throw new h("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(o.op==="set"&&!at(o.value))throw new h("HOST_REJECTED","Storage values must be JSON.");if(o.op==="set"&&new TextEncoder().encode(JSON.stringify(o.value)).length>lo)throw new h("HOST_REJECTED","Storage value exceeds 64 KiB.");if(o.scope==="device"&&_?.features?.deviceStorage!==!0)throw new h("UNSUPPORTED","This host does not support device storage.");let r=await B({...D,type:"storage",id:x(f),payload:o});if(!r||!("storage"in r)||r.op!==o.op)throw new h("HOST_REJECTED","Host did not return storage data.");return r},Et=(o,r)=>_?.features?.popovers!==!0&&!(_?.surface==="popover"&&_.popover?.id===o)?Promise.reject(new h("UNSUPPORTED","This host does not support popovers.")):R({...D,type:"popover-close",id:x(f),payload:r?{id:o,reason:r}:{id:o}}),we=(o,r)=>_?.features?.popovers!==!0&&!(_?.surface==="popover"&&_.popover?.id===o)?Promise.reject(new h("UNSUPPORTED","This host does not support popovers.")):R({...D,type:"popover-anchor",id:x(f),payload:{id:o,active:r}});return t.addEventListener("keydown",Qe,!0),t.addEventListener("pointerover",Ve),t.addEventListener("pointermove",Ve),t.addEventListener("pointerout",yt),t.addEventListener("focus",Ct),t.addEventListener("blur",Ut),{onAction:(o)=>(p=o,()=>{if(p===o)p=null}),...zn(B,()=>x(f),ye,(o)=>Promise.reject(new h("HOST_REJECTED",o))),onProjects:(o)=>_t({kind:"projects"},(r)=>{if(r.kind==="projects")o(r)}),onWorktrees:(o,r)=>_t({kind:"worktrees",projectId:o},(S)=>{if(S.kind==="worktrees")r(S)}),onSessions:(o,r)=>_t({kind:"sessions",projectId:o},(S)=>{if(S.kind==="sessions")r(S)}),onRunningShells:(o,r)=>no(o,r),readShellOutput:async(o,r)=>{ye(o,vt);let S=r?.cursor;if(S!==void 0&&(!Number.isInteger(S)||S<0))throw new h("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let E=r?.tailBytes;if(E!==void 0&&(!Number.isInteger(E)||E<1||E>Nt))throw new h("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Nt}.`);let V=await B({...D,type:"shell-output",id:x(f),payload:{shellId:o,cursor:S,tailBytes:E}});if(!V||typeof V.output!=="string"||!Number.isFinite(V.cursor))throw new h("HOST_REJECTED","Host did not return shell output.");return V},stopShell:async(o)=>{if(ye(o,vt),(await B({...D,type:"shell-stop",id:x(f),payload:{shellId:o}}))?.stopped!==!0)throw new h("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(o,r)=>{ye(o),await R({...D,type:"open-session",id:x(f),payload:{sessionId:o,messageId:r?.messageId}})},storage:{get:async(o,r)=>{let S=Wt(r),E={op:"get",key:o};if(S)E.scope=S;let F=await rt(E);return F.op==="get"&&F.found?F.value:void 0},set:async(o,r,S)=>{let E=Wt(S),F={op:"set",key:o,value:r};if(E)F.scope=E;await rt(F)},delete:async(o,r)=>{let S=Wt(r),E={op:"delete",key:o};if(S)E.scope=S;await rt(E)},keys:async(o)=>{let r=Wt(o),S={op:"keys"};if(r)S.scope=r;let E=await rt(S);if(E.op!=="keys")throw new h("HOST_REJECTED","Expected storage keys.");return E.keys}},onReady:(o)=>{if(a.add(o),_)o(_);return()=>{a.delete(o)}},onDirectory:(o)=>{if(d.add(o),_)o(_.directory);return()=>{d.delete(o)}},onSession:(o)=>{if(i.add(o),_)o(_.session);return()=>{i.delete(o)}},onSessionLifecycle:(o)=>{if(l.add(o),O)o(O);return()=>{l.delete(o)}},onConnection:(o)=>{if(b.add(o),_)o(_.connection);return()=>{b.delete(o)}},onSettings:(o)=>{if(y.add(o),_)o(_.settings);return()=>{y.delete(o)}},onItem:(o)=>{if(A.add(o),_)o(_.item);return()=>{A.delete(o)}},onBlock:(o)=>{if(g.add(o),_?.block)o(_.block);return()=>{g.delete(o)}},onServiceEvent:(o)=>(C.add(o),()=>{C.delete(o)}),onStatusControl:(o)=>(he.add(o),()=>{he.delete(o)}),onPopoverClosed:(o)=>(K.add(o),()=>{K.delete(o)}),setStatusControls:(o)=>{if(_?.features?.statusControls!==!0)return Promise.reject(new h("UNSUPPORTED","This host does not support status controls."));if(!Tn(o))return Promise.reject(new h("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return R({...D,type:"status-controls",id:x(f),payload:{controls:o}})},openPopover:(o)=>{if(_?.features?.popovers!==!0)return Promise.reject(new h("UNSUPPORTED","This host does not support popovers."));if(!So(o))return Promise.reject(new h("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return R({...D,type:"popover-open",id:x(f),payload:o})},closePopover:Et,setPopoverAnchorActive:we,onResolve:(o)=>(P=o,()=>{if(P===o)P=null}),toast:(o)=>{let r=o.message.trim();if(!r||r.length>Pt)return Promise.reject(new h("HOST_REJECTED",`Toast message must contain 1 to ${Pt} characters.`));if(o.copy&&o.copy!==!0&&(!o.copy.text.length||o.copy.text.length>Gt))return Promise.reject(new h("HOST_REJECTED",`Toast copy text must contain 1 to ${Gt} characters.`));return R({channel:M,v:k,type:"toast",id:x(f),payload:{...o,message:r}})},openUrl:(o)=>R({channel:M,v:k,type:"open-url",id:x(f),payload:{url:o}}),...bn(R,()=>x(f),(o)=>Promise.reject(new h("HOST_REJECTED",o))),answerBlock:(o)=>R({channel:M,v:k,type:"block-answer",id:x(f),payload:{text:o.trim().slice(0,Ao)}}),writeClipboard:(o)=>R({channel:M,v:k,type:"clipboard-write",id:x(f),payload:{text:o}}),compose:(o)=>R({channel:M,v:k,type:"compose",id:x(f),payload:o}),attach:(o)=>R({channel:M,v:k,type:"attach",id:x(f),payload:qe(o)}),startSession:async(o)=>{if(o.projectId!==void 0)ye(o.projectId);let r=o.worktree;if(r&&r!==!0)if(r.kind==="existing")ye(r.directory);else{if(r.name!==void 0)ye(r.name,200);if(r.baseBranch!==void 0)ye(r.baseBranch,200)}let S=await B({channel:M,v:k,type:"start-session",id:x(f),payload:Io(o)},e.requestTimeoutMs??180000);if(!Oo(S))throw new h("HOST_REJECTED","Host did not return a session.");return S},prompt:(o)=>B({channel:M,v:k,type:"prompt",id:x(f),payload:Mo(o)}).then((r)=>{if(!go(r))throw new h("HOST_REJECTED","Host did not return a prompt result.");return r}),...Fn(R,()=>x(f),(o,r)=>Promise.reject(new h(o,r)),()=>_?.features?.sessionLinks===!0),close:()=>R({channel:M,v:k,type:"close",id:x(f)}),oauthStart:()=>R({channel:M,v:k,type:"oauth-start",id:x(f)}),oauthDisconnect:()=>R({channel:M,v:k,type:"oauth-disconnect",id:x(f)}),request:(o)=>(At(o.path)?B({channel:M,v:k,type:"request",id:x(f),payload:o}):Jn()).then((r)=>{if(!Ft(r))throw new h("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:Kn(B,()=>x(f),(o,r)=>Promise.reject(new h(o,r)),Jn,()=>_?.features?.serviceBytes===!0),serviceStatus:()=>B({channel:M,v:k,type:"service-status",id:x(f)}).then((o)=>{if(!Co(o))throw new h("HOST_REJECTED","Host did not return service status.");return o}),readFile:(o)=>(ct(o)?B({channel:M,v:k,type:"file-read",id:x(f),payload:{path:o}}):Bt()).then((r)=>{if(!Uo(r))throw new h("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(o,r)=>{if(!ct(o))return Bt();if(r.length>Ht)return Promise.reject(new h("FILE_TOO_LARGE",`Content is over ${Ht} characters.`));return B({channel:M,v:k,type:"file-write",id:x(f),payload:{path:o,content:r}}).then((S)=>{if(!vo(S))throw new h("HOST_REJECTED","Host did not confirm the write.");return S})},listDir:(o)=>(ct(o)?B({channel:M,v:k,type:"file-list",id:x(f),payload:{path:o}}):Bt()).then((r)=>{if(!No(r))throw new h("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(o)=>(ct(o)?B({channel:M,v:k,type:"file-stat",id:x(f),payload:{path:o}}):Bt()).then((r)=>{if(!wo(r))throw new h("HOST_REJECTED","Host did not return file status.");return r}),generate:(o)=>{let r=o.prompt.trim(),S=o.system?.trim();if(r.length===0||r.length>Xt)return Promise.reject(new h("HOST_REJECTED",`Prompt must be 1 to ${Xt} characters.`));if(S!==void 0&&(S.length===0||S.length>Vt))return Promise.reject(new h("HOST_REJECTED",`System prompt must be 1 to ${Vt} characters.`));let E=o.maxOutputTokens===void 0?void 0:Math.min(xo,Math.max(1,Math.floor(o.maxOutputTokens)));if(E!==void 0&&!Number.isFinite(E))return Promise.reject(new h("HOST_REJECTED","maxOutputTokens must be a number."));let F={prompt:r};if(S!==void 0)F.system=S;if(E!==void 0)F.maxOutputTokens=E;return B({channel:M,v:k,type:"generate",id:x(f),payload:F},e.requestTimeoutMs??bo).then((V)=>{if(!Lo(V))throw new h("HOST_REJECTED","Host did not return generated text.");return V})},onLateGenerateResult:(o)=>{w.add(o);for(let r of J.splice(0))T([o],r);return L(),()=>{w.delete(o)}},openMicrophone:Ne,setBadge:(o)=>R({channel:M,v:k,type:"badge",id:x(f),payload:{count:ko(o)}}),setHeight:(o)=>R({channel:M,v:k,type:"resize",id:x(f),payload:{height:yo(o)}}),onFileOpen:(o)=>{if(v.add(o),!Me)Me=!0,t.addEventListener("keydown",Te,!0);if(Z)o(Z);return()=>{v.delete(o)}},onFileSnapshot:(o)=>(le=o,()=>{if(le===o)le=null}),onFileSaved:(o)=>(j.add(o),()=>{j.delete(o)}),reportFileChange:(o)=>te({...D,type:"file-change",payload:{dirty:o.dirty,edited:o.edited}}),requestFileSave:oe,reportFileUnsupported:()=>te({...D,type:"file-unsupported"}),dispose:()=>{for(let o of ie.keys())m({...D,type:"workspace-unsubscribe",id:x(f),payload:{subscriptionId:o}});ie.clear();for(let o of z.keys())m({...D,type:"shells-unsubscribe",id:x(f),payload:{subscriptionId:o}});if(z.clear(),W)ce(),W.release(),W=null;if(ee=!0,P=null,p=null,le=null,v.clear(),j.clear(),Me)t.removeEventListener("keydown",Te,!0);t.removeEventListener("message",X),t.removeEventListener("keydown",Qe,!0),t.removeEventListener("pointerover",Ve),t.removeEventListener("pointermove",Ve),t.removeEventListener("pointerout",yt),t.removeEventListener("focus",Ct),t.removeEventListener("blur",Ut);for(let o of fe.values())clearTimeout(o.timer),o.reject(new h("HOST_UNAVAILABLE","Host client was disposed."));fe.clear(),a.clear(),d.clear(),i.clear(),l.clear(),b.clear(),y.clear(),A.clear(),g.clear(),C.clear(),he.clear(),K.clear(),w.clear(),J.length=0}}};var Qn=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var ui=new Set(Qn);var qn=["none","agent","user"];var _i=new Set(qn);var Zr=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],es=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Zn=(e,t)=>{t.style.colorScheme=e.mode;for(let[n,s]of Zr)t.style.setProperty(n,e.tokens[s]);for(let[n,s,a]of es){let d=e.tokens[a]??"";t.style.setProperty(n,d),t.style.setProperty(s,d)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},$o=(e,t)=>{if(Zn(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var ts={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},q=(e,t)=>`var(--${e}, var(--oc-${ts[e]}, ${t}))`,je=q("surface-background","transparent"),jt=q("surface-elevated","transparent"),lt=q("surface-elevated-foreground","inherit"),ve=q("surface-foreground","inherit"),ne=q("surface-muted-foreground","gray"),os=q("surface-muted","transparent"),Ze=q("interactive-border","currentColor"),Re=q("interactive-hover","transparent"),et=q("interactive-active","transparent"),Ho=q("interactive-selection","transparent"),Xo=q("interactive-selection-foreground","inherit"),Ke=q("primary","currentColor"),Vo=q("primary-text","inherit"),Fo=q("error-text","inherit"),ns=q("font-sans","inherit"),Bo=q("font-mono","monospace"),nr=q("radius","9px"),Wo=`calc(${nr} - 2px)`,er=`calc(${nr} - 4px)`,re=(e,t,n="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${n})`,tr=`background-image: linear-gradient(${Re}, ${Re});`,Ko=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,jo="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",or="box-shadow: var(--oc-sdk-lit);",zo=`inset 0 0.5px 0 0 ${re(ve,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,rs=`
:root {
  --oc-sdk-edge: ${re(ve,16)};
  --oc-sdk-field-bg: ${jt};
  --oc-sdk-raised-bg: ${je};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${re(ve,14)};
  --oc-sdk-field-bg: ${re(je,50,jt)};
  --oc-sdk-raised-bg: ${jt};
  --oc-sdk-field-lift: ${zo};
  --oc-sdk-raised-lift: ${zo};
  --oc-sdk-lit: ${zo};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Kt=(e)=>{let t=q(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${q(`${e}-text`,"inherit")}; }`},c=(e)=>`calc(${e}rem / 14)`,ss=`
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
`,rr=`${rs}
.oc-sdk { color: ${ve}; font-family: ${ns}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${tr} }
.oc-sdk-mono { font-family: ${Bo}; }
.oc-sdk-muted { color: ${ne}; }
${Kt("success")}${Kt("warning")}${Kt("error")}${Kt("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${Ke}; --oc-sdk-tone-text: ${Vo}; }

.oc-sdk-btn { border-radius: ${Wo}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${er}; }
.oc-sdk-btn[data-variant="default"] { color: ${Vo}; background: ${re(Ke,10,je)}; border-color: ${re(Ke,12)}; ${or} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${re(Ke,16,je)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${re(Ke,22,je)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${os}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${Re}, ${Re}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${et}, ${et}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${lt}; ${jo} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${Re}, ${Re}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${et}, ${et}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${Re}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${et}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${q("status-error","red")}; color: ${Fo}; background: ${re("var(--oc-sdk-tone)",7,je)}; border-color: ${re("var(--oc-sdk-tone)",12)}; ${or} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${re("var(--oc-sdk-tone)",9,je)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${re("var(--oc-sdk-tone)",11,je)}; box-shadow: none; }

.oc-sdk-field-note { color: ${ne}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Fo}; }
.oc-sdk-input { border-radius: ${Wo}; background: var(--oc-sdk-field-bg); color: ${lt}; ${Ko("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${ne}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${Re}, ${Re}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Ko(re(ve,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Ko(q("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Bo}; }

.oc-sdk-search-icon { color: ${ne}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${Ke}; }
.oc-sdk-search-clear { border-radius: ${er}; color: ${ne}; }
.oc-sdk-search-clear:hover { background: ${Re}; color: ${ve}; }

.oc-sdk-trigger { border-radius: ${Wo}; background: var(--oc-sdk-raised-bg); color: ${lt}; ${jo} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${Re}, ${Re}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${et}, ${et}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${ne}; }
.oc-sdk-trigger-chevron { color: ${ne}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${lt}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${jt}; background-clip: padding-box; color: ${lt}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${Re}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Ho}; color: ${Xo}; }
.oc-sdk-option-check { color: ${ve}; }
.oc-sdk-option[data-destructive="true"] { color: ${Fo}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${re(q("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${ne}; }
.oc-sdk-popup-empty { color: ${ne}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Ze}; border-radius: 4px; color: ${ve}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${re(ve,60,Ze)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Ze}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${je}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${Ke}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${tr} }
.oc-sdk-check-desc { color: ${ne}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${re(ve,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${ne}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${ve}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Xo}; background: ${Ho}; border-color: ${Ze}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${lt}; background: var(--oc-sdk-raised-bg); ${jo} }
.oc-sdk-tab-count { color: ${ne}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${re(ve,6)}; color: ${ne}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${re("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${Re}; }
.oc-sdk-row[aria-selected="true"] { background: ${Ho}; color: ${Xo}; }
.oc-sdk-row-lead { font-family: ${Bo}; color: ${ne}; }
.oc-sdk-row-sub { color: ${ne}; }
.oc-sdk-row-meta { color: ${ne}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${ne}; }

.oc-sdk-empty-body { color: ${ne}; }

.oc-sdk-spinner { color: ${ne}; }
.oc-sdk-spinner-ring { border-color: ${Ze}; border-top-color: ${Ke}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${re("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${ne}; }

.oc-sdk-separator { color: ${ne}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${re(Ze,40)}; }

.oc-sdk-progress-label { color: ${ne}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${re(ve,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${Ke}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${q("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${q("success-text","inherit")}; }

.oc-sdk-text a { color: ${Vo}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${re(Ze,60)}; }
`,Ae=`
${ao}
${ss}
${rr}`;var sr=`/* Gauge 3 "Instrument": one flat face for the Work Status strip and the rail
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
  z-index: 1;
  padding: 0 4px;
  border-radius: 4px;
  /* A knockout so the trace line passes behind the label, not through it. */
  background: color-mix(in srgb, var(--oc-bg, #000) 88%, transparent);
  color: var(--oc-muted, #888);
  font-size: 11px;
  line-height: 1.35;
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
/* The sweep fades in and out at its edges, so nothing of it can stay in a
   still after it crosses. */
@keyframes sweep {
  0% { opacity: 0; transform: translateX(-100%); }
  20% { opacity: 1; }
  80% { opacity: 1; }
  100% { opacity: 0; transform: translateX(100%); }
}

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
}`;var ir=`/* Gauge 3 "Instrument" tokens: the phase colours of the dial, the trace and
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
}`;var ut={zh:{unit:"tok/s",now:"当前",toolRunning:"工具执行中",runningTool:"运行",compactingNow:"正在整理上下文",waitingPermission:"等授权",waitingQuestion:"等回答",connecting:"连接中",reconnecting:"重连中",noService:"需在 设置 → 扩展 里允许本地服务",noAccess:"需在 设置 → 扩展 里允许 Gauge 读取会话",unreachable:"连不上服务端事件流",measured:"实测",estimated:"估计",noReasoning:"无推理数据",lastReply:"上轮",lastStep:"上一步",engineSpeed:"引擎速度",tooShort:"时长不足，无法测速",ended:"已结束",failed:"上轮失败",sessionTotals:"会话用量",facts:"引擎与设备",took:"用时",mostly:"主要是",totalMemory:"总内存",askYou:"等你",read:"读取提示",wait:"等待",write:"生成",tool:"工具",speed:"平均速度",avg:"平均",firstWord:"首字",reading:"读取提示",compacting:"正在整理上下文",noReplyYet:"尚无回复",render:"渲染",queued:"排队",left:"剩余",model:"模型",cost:"已计费",tokens:"tokens",listValue:"按表价计",noPrice:"无公开价格",unpricedSteps:"无公开价格",olderNotPriced:"更早的步骤未计价",cacheHit:"缓存命中",clock30:"30秒",clock5:"5分钟",clock60:"1小时",clockAria:"生成速度时间轴，点按切换窗口",step:"单步",total:"累计",tree:"子代理",subagent:"子代理",engineHolds:"引擎载有",thisModel:"当前模型",ago:"前",memory:"内存",swap:"交换",pressure:"压力",normal:"正常",warning:"警告",critical:"严重"},en:{unit:"tok/s",now:"now",toolRunning:"running tool",runningTool:"Running",compactingNow:"Compacting",waitingPermission:"waiting for permission",waitingQuestion:"waiting for answer",connecting:"connecting",reconnecting:"reconnecting",noService:"Allow the local service in Settings → Extensions",noAccess:"Allow Gauge to read your sessions in Settings → Extensions",unreachable:"cannot reach the server stream",measured:"measured",estimated:"estimated",noReasoning:"no reasoning data",lastReply:"Last reply",lastStep:"Last step",engineSpeed:"Engine speed",tooShort:"too short to rate",ended:"ended",failed:"last turn failed",sessionTotals:"Session totals",facts:"Engine & machine",took:"Took",mostly:"Mostly",totalMemory:"Total",askYou:"waiting on you",read:"reading",wait:"waiting",write:"writing",tool:"tools",speed:"Average",avg:"avg",firstWord:"First word",reading:"reading prompt",compacting:"compacting",noReplyYet:"no reply yet",render:"render",queued:"queued",left:"left",model:"Model",cost:"Billed",tokens:"tokens",listValue:"At list price",noPrice:"no published price",unpricedSteps:"with no published price",olderNotPriced:"older steps not priced",cacheHit:"Cache hit",clock30:"30s",clock5:"5m",clock60:"1h",clockAria:"Generation clock. Tap to change the window",step:"step",total:"total",tree:"Subagents",subagent:"subagent",engineHolds:"Engine holds",thisModel:"this model",ago:"ago",memory:"Memory",swap:"Swap",pressure:"Pressure",normal:"normal",warning:"warning",critical:"critical"}};function ar(e,t=ut.en){if(!e||e.state==="open")return"";if(e.state==="retrying")return t.reconnecting;return e.state==="off"?t.unreachable:t.connecting}function Jo(e,t,n,s=160,a=0.4){let d=1-Math.exp(-Math.max(0,n)/s),i=e+(t-e)*d;return Math.abs(t-i)<a?t:i}function cr(){let e=new Map,t=null,n=null,s=null;return(a,d,i=!1)=>{if(!a.length)return e.clear(),t=n=s=null,[];let l=t===null?0:Math.min(200,Math.max(0,d-t)),b=new Map,y=s,A=a.map((g)=>{let C=Number.isFinite(g.v)?Math.min(1,Math.max(0,g.v)):0,he=e.get(g.t)??(n!==null&&g.t>n?y??C:C),K=i?C:Jo(he,C,l,160,0.0001);return b.set(g.t,K),y=K,{t:g.t,v:K}});return e=b,t=d,n=a.at(-1).t,s=A.at(-1).v,A}}function lr(e,t,n=100){let s=Math.max(1,...t);if(!Number.isFinite(e)||e<=0)return s;if(s>=e)return s;return e+(s-e)*(1-0.94**(Math.max(0,n)/100))}function dr(e,t="series"){let n=e[t];if(!n||!Array.isArray(n.v))return[];let s=t==="seriesWide"?1e4:t==="seriesLong"?1000:250,a=n.step>0?n.step:s,d=Array.isArray(n.d)&&n.d.length===n.v.length?n.d:null;return n.v.map((i,l)=>({t:n.t0+(d?d[l]:l*a),v:i}))}function ur(e){let t=Array.isArray(e)?e:[],n=t.length;if(n<2)return[];let s=[],a=[];for(let i=0;i<n-1;i+=1)s[i]=t[i+1].x-t[i].x,a[i]=(t[i+1].y-t[i].y)/s[i];let d=Array(n);d[0]=a[0],d[n-1]=a[n-2];for(let i=1;i<n-1;i+=1)d[i]=a[i-1]*a[i]<=0?0:(a[i-1]+a[i])/2;for(let i=0;i<n-1;i+=1)if(a[i]===0)d[i]=0,d[i+1]=0;else{let l=d[i]/a[i],b=d[i+1]/a[i],y=l*l+b*b;if(y>9){let A=3/Math.sqrt(y);d[i]=A*l*a[i],d[i+1]=A*b*a[i]}}return t.slice(0,-1).map((i,l)=>({c1x:i.x+s[l]/3,c1y:i.y+d[l]*s[l]/3,c2x:t[l+1].x-s[l]/3,c2y:t[l+1].y-d[l+1]*s[l]/3,x:t[l+1].x,y:t[l+1].y}))}var Ie=window.matchMedia("(prefers-reduced-motion: reduce)");function pr(e,t){return e?.state==="saved"&&e.endedAt>0&&t-e.endedAt>=60000?e.endedAt:null}function gt(e){let t=e.ownerDocument.createElement("i");t.style.position="absolute",t.style.width="0",t.style.height="0",t.style.visibility="hidden",e.append(t);let n=(a,d)=>{t.style.color="",t.style.color=`var(${a}, ${d})`;let i=(getComputedStyle(t).color.match(/[\d.]+/g)||[]).map(Number);if(i.length>=4)return[i[0],i[1],i[2],i[3]];if(i.length===3)return[i[0],i[1],i[2],1];return[128,128,128,1]},s={write:n("--g-write","#62d0ff"),read:n("--g-read","#ffb547"),tool:n("--g-tool","#b48cff"),land:n("--g-land","#79e3a3"),render:n("--g-render","#ff8fc7"),tick:n("--g-tick","rgba(128,128,128,.12)"),peak:n("--g-peak","#f2f2f3"),bg:n("--oc-bg","#08090a"),muted:n("--oc-muted","#888"),warning:n("--oc-warning","#fb0"),error:n("--oc-error","#f66")};return t.remove(),s}var Se=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,_r=(e)=>1-(1-e)**3,ps=[50,100,150,200];function Er(e,t){let n=e.getContext("2d"),s=gt(t),a=92,d=54,i=46,l=48,b=42,y=25,A=2,g="idle",C=0,he=0,K=0,w=50,J=50,P=0,p=0,v=1/0,j=0,le=0,Z="";function Me(){let m=Math.min(2,window.devicePixelRatio||1),L=Math.round(a*m),T=Math.round(d*m);if(e.width!==L||e.height!==T)e.width=L,e.height=T;n.setTransform(m,0,0,m,0,0)}function fe(){if(!Number.isFinite(v))return 0;return v<0.32?_r(v/0.32):v<0.95?1-_r((v-0.32)/0.63):0}let ie=(m)=>ps.find((L)=>L>=m)??200,z=()=>g==="writing"?he/Math.max(1,w):0,ee=()=>(g==="tool"||g==="chase-read")&&!Ie.matches;function f(){return Math.abs(p)>0.001||Math.abs(z()-P)>0.001||Number.isFinite(v)||j>0||w!==J||ee()}function _(m){Me(),n.clearRect(0,0,a,d);let L=P,T=s.write,X="v",B=null;if(g==="reading")L=C,T=s.read;else if(g==="render")L=C,T=s.render;else if(g==="chase-read")X="chase",T=s.read;else if(g==="tool")X="chase",T=s.tool;else if(g==="waiting")B=s.warning;else if(g==="failed")B=s.error;else if(g==="writing")L=Math.max(P,fe());else if(g==="dropped")L=0;let R=g==="idle"&&K>0?Math.min(1,K/Math.max(1,w)):0,D=Ie.matches?5:m/1000*16%y;n.lineWidth=A,n.lineCap="round";for(let oe=0;oe<y;oe++){let ce=oe/(y-1),Ne=Math.PI+ce*Math.PI,Te=oe%5===0,Qe=b*(Te?0.66:0.76),ke=Se(s.tick,s.tick[3]);if(B)ke=Se(B,0.35);else if(X==="chase"){let Ve=(D-oe+y)%y;if(Ve<6)ke=Se(T,Ie.matches?1:1-Ve/6)}else if(L>0&&ce<=L+0.001)ke=Se(T,0.5+0.5*(ce/Math.max(L,0.01))**2);else if(ce<=R)ke=Se(s.write,0.22);if(j>0&&ce<=Math.max(L,R)+0.02)ke=Se(s.land,0.35+0.65*j);n.strokeStyle=ke,n.beginPath(),n.moveTo(i+Math.cos(Ne)*Qe,l+Math.sin(Ne)*Qe),n.lineTo(i+Math.cos(Ne)*b,l+Math.sin(Ne)*b),n.stroke()}let te=Math.PI+Math.max(-0.02,Math.min(1.03,P))*Math.PI;n.strokeStyle=Se(s.peak,1),n.beginPath(),n.moveTo(i,l),n.lineTo(i+Math.cos(te)*b*0.84,l+Math.sin(te)*b*0.84),n.stroke(),n.fillStyle=Se(s.bg,1),n.beginPath(),n.arc(i,l,A*2.4,0,7),n.fill(),n.stroke()}function O(m){let L=g;if(g=m.phase,C=Number.isFinite(m.share)?Math.max(0,Math.min(1,m.share)):0,he=Number.isFinite(m.speed)?Math.max(0,m.speed):0,Number.isFinite(m.lastSpeed))K=Math.max(0,m.lastSpeed);if(J=ie(Math.max(m.peak||0,g==="writing"?he:0)),Ie.matches)w=J,P=z(),p=0,v=1/0,j=0;else{if(g==="writing"&&L!=="writing")v=0;if(g!=="writing")v=1/0}e.classList.toggle("dim",g==="dropped");let T=[g,C.toFixed(3),K,J,Ie.matches,e.width].join("|");if(T!==Z||f())Z=T,_(le)}function U(){if(!Ie.matches)j=1}function G(m,L){le=L;let T=!1;if(w!==J){if(w+=(J-w)*Math.min(1,m*2.5),Math.abs(J-w)<=0.5)w=J;T=!0}let X=z();if(Ie.matches){if(P!==X||p!==0)P=X,p=0,T=!0}else if(Math.abs(p)>0.001||Math.abs(X-P)>0.001)p+=((X-P)*95-p*10)*m,P+=p*m,T=!0;else if(P!==X||p!==0)P=X,p=0,T=!0;if(Number.isFinite(v)){if(v+=m,v>=0.95)v=1/0;T=!0}if(j>0)j=Math.max(0,j-m*1.2),T=!0;if(ee())T=!0;if(T)_(L);return T}function de(){g="idle",C=he=K=0,P=p=0,v=1/0,j=0,w=J=50,Z="",e.classList.remove("dim"),_(le)}function W(){s=gt(t),Z="",_(le)}function ae(){v=1/0,j=0,w=J,P=z(),p=0,Z="",_(le)}return e.__gaugeDial=()=>({phase:g,pos:P,vel:p,target:z(),ceiling:w,ig:Number.isFinite(v)?v:null,env:fe(),lit:g==="writing"?Math.max(P,fe()):null}),{set:O,frame:G,busy:f,land:U,reset:de,retheme:W,still:ae}}var Ge=30,_s=3,Rt=2;function fr(e,t,n){let s=e.querySelector("canvas"),a=s.getContext("2d"),d=e.querySelector(".win"),i=gt(n),l=cr(),b=[30,300,3600],y=b[0],A=null,g=[],C=1,he=0,K=0,w=null,J,P="idle",p="",v=!1,j=()=>P==="reading"||P==="chase-read"?i.read:P==="tool"?i.tool:P==="render"?i.render:i.write;function le(){let O=Math.min(2,window.devicePixelRatio||1),U=Math.max(1,s.getBoundingClientRect().width),G=Math.round(U*O),de=Math.round(Ge*O);if(s.width!==G||s.height!==de)s.width=G,s.height=de;return a.setTransform(O,0,0,O,0,0),U}function Z(O){a.moveTo(O[0].x,O[0].y);for(let U of ur(O))a.bezierCurveTo(U.c1x,U.c1y,U.c2x,U.c2y,U.x,U.y)}function Me(O,U,G,de,W,ae,m){a.clearRect(0,0,O,Ge);for(let[R,D]of ae??[]){if(D<=U||R>=U+G)continue;let te=(Math.max(U,R)-U)*O/G,oe=(Math.min(U+G,D)-U)*O/G,ce=Math.max(2,oe-te);if(a.fillStyle=Se(i.read,0.7),a.beginPath(),a.roundRect)a.roundRect(te,Ge-2,ce,2,1);else a.rect(te,Ge-2,ce,2);a.fill()}if(de.length<2){a.beginPath(),a.moveTo(0,Ge-Rt),a.lineTo(O,Ge-Rt),a.strokeStyle=m?Se(i.muted,0.8):Se(j(),0.45),a.lineWidth=1.4,a.lineCap="round",a.stroke();return}let L=W.map((R)=>({x:(R.t-U)*O/G,y:Ge-Rt-Math.min(1,Math.max(0,R.v))*(Ge-_s-Rt)}));if(de.at(-1).v===0)L.at(-1).y=Ge-Rt;let T=j(),X=a.createLinearGradient(0,0,0,Ge);X.addColorStop(0,Se(T,0.3)),X.addColorStop(1,Se(T,0)),a.beginPath(),Z(L),a.lineTo(L.at(-1).x,Ge),a.lineTo(L[0].x,Ge),a.closePath(),a.fillStyle=X,a.fill();let B=a.createLinearGradient(0,0,O,0);B.addColorStop(0,Se(T,0.25)),B.addColorStop(1,Se(T,1)),a.beginPath(),Z(L),a.strokeStyle=m?Se(i.muted,0.8):B,a.lineWidth=1.4,a.lineJoin="round",a.lineCap="round",a.stroke()}let fe=()=>w===null&&!Ie.matches&&(A?.status==="streaming"||Boolean(A?.turn?.active));function ie(O,U=!1){if(!A||e.disabled)return;let G=fe(),de=A.status==="streaming"&&y===30?30:200;if(G&&!U&&O-K<de)return;let W=!G&&v;v=G;let ae=G?Math.min(1500,Math.max(0,O-he)):0,m=y*1000,L=g.at(-1)?.t,T=w!==null?w:G?A.generatedAt+ae:L&&A.generatedAt-L<m?L:A.generatedAt,X=T-m,B=le(),R=g.filter((Te)=>Te.t>=X&&Te.t<=T),D=Math.max(1,...R.map((Te)=>Te.v));C=G?lr(C,[D],Math.min(200,O-K)):D,K=O;let te=l(R.map((Te)=>({t:Te.t,v:Te.v/C})),O,!G),oe=!R.some((Te)=>Te.v>0),ce=A.gauge?.bands,Ne=[y,w??"",s.width,s.height,P,oe,R.length,R[0]?.t??0,R.at(-1)?.t??0,R.at(-1)?.v??0,Math.round(C*10),ce?.length??0,ce?.at(-1)?.[1]??0].join("|");if(!U&&!G&&!W&&Ne===p)return;p=Ne,Me(B,X,m,R,te,ce,oe)}function z(O,U,G,de=!1){let W=performance.now();if(G)P=G;if(A!==O)he=W;A=O,J=U,w=O?pr(O.recording,O.generatedAt):null;let ae=y===3600&&O?.seriesWide?.v?.length?"seriesWide":y>30?"seriesLong":"series";g=O?dr(O,O[ae]?.v?.length?ae:"series"):[];let m=y===30?J.clock30:y===300?J.clock5:J.clock60;d.textContent=w===null?m:`${m} · ${J.ended}`,e.setAttribute("aria-label",`${J.clockAria}: ${d.textContent}`),e.title=w===null?d.textContent:`${d.textContent} · ${new Date(w).toLocaleString()}`,ie(W,de)}function ee(){y=b[0],C=1,A=null,P="idle",p="",v=!1,l([],0),a.clearRect(0,0,s.width,s.height)}function f(){i=gt(n),p="",ie(performance.now(),!0)}e.addEventListener("click",()=>{y=b[(b.indexOf(y)+1)%b.length],C=1,l([],0),z(A,J,void 0,!0),t?.()});function _(){return fe()}return{update:z,paint:ie,reset:ee,retheme:f,animating:_,get seconds(){return y}}}var se=(e,t,n)=>{let s=document.createElement(e);if(t)s.className=t;if(n!==void 0)s.textContent=n;return s};function xt(e){let t=Number(e)||0;if(t>=1e9)return`${(t/1e9).toFixed(t>=10000000000?0:1)}B`;if(t>=1e6)return`${(t/1e6).toFixed(t>=1e8?0:1)}M`;if(t>=1e4){let n=Math.round(t/1000);return n>=1000?`${(t/1e6).toFixed(1)}M`:`${n}k`}if(t>=1000)return`${(t/1000).toFixed(1)}k`;return String(Math.round(t))}function tt(e,t=0){let s=((Number(e)||0)*100).toFixed(t);if(t>0)s=s.replace(/\.?0+$/,"");return`${s}%`}function Tr(e){let t=Number(e)||0;if(t<=0)return"—";if(t<1000)return`${Math.round(t)} ms`;return`${(t/1000).toFixed(t<1e4?1:0)} s`}function Qo(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`$${e.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}`;return`$${e.toFixed(Math.abs(e)>=10?2:4)}`}function Sr(e){let t=Number(e);if(!Number.isFinite(t)||t<1000)return"";let n=Math.floor(t/1000);if(n<60)return`${n}s`;let s=Math.floor(n/60);if(s<60)return`${s}m ${String(n%60).padStart(2,"0")}s`;return`${Math.floor(s/60)}h ${String(s%60).padStart(2,"0")}m`}var hr=`.totals-grid {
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
`;var mr=[{key:"input",label:"In",share:"prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included, and their share of the prompt"},{key:"output",label:"Out",share:"generated",hint:"tokens written in the answers, subagents included, and their share of the generated tokens"},{key:"reasoning",label:"Think",share:"generated",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}];function Ar(e){let t=e.getRootNode();(t.head??t).append(se("style","",hr));let n=new Map;e.textContent="";for(let s of mr){let a=se("div",["cell",s.top?"cell-top":""].filter(Boolean).join(" ")),d=se("span","cell-label",s.label),i=se("span","cell-value","0"),l=se("i","cell-share","");i.append(l),a.append(d,i),a.title=s.hint,e.append(a),n.set(s.key,{value:i,share:l})}return n}function Or(e,t){let n=t.totals??{},s=n.prompt||0,a=n.generated||0;for(let d of mr){let i=e.get(d.key);if(!i)continue;if(!t.totals){i.value.firstChild.textContent="—",i.share.textContent="";continue}let l=n[d.key]??0;if(d.key==="ttft"){i.value.firstChild.textContent=t.live?.ttftMs>0?Tr(t.live.ttftMs):"—",i.share.textContent="";continue}if(d.key==="cacheHitRate"){i.value.firstChild.textContent=s>0?tt(l,2):"—",i.share.textContent="";continue}if(i.value.firstChild.textContent=xt(l),d.key==="cacheRead"){i.share.textContent=n.cacheWrite>0?`write ${xt(n.cacheWrite)}`:"";continue}let b=d.share==="prompt"?s:d.share==="generated"?a:0;i.share.textContent=b>0?tt(l/b,1):""}}var gr=24;function xr(e){let t=Number(e?.total)||0,n=Number(e?.cache)||0,s=Number(e?.processed)||0,a=Number(e?.timeMs)||0,d=t-n;if(!(d>0))return{share:1,leftMs:null};let i=Math.min(d,Math.max(0,s-n)),l=i/d,b=i>0&&a>0&&l<1?(d-i)*a/i:null;return{share:l,leftMs:b}}var Rr=(e,t)=>t?`${e} · ${t}`:e,fs=(e)=>e.length>gr?`${e.slice(0,gr-1)}…`:e;function qo(e,t){if(!e)return null;let n=Sr(e.ms);if(e.kind==="compaction")return Rr(t.compactingNow,n);if(e.kind==="tool"){let s=typeof e.name==="string"&&e.name?fs(e.name):"";return Rr(s?`${t.runningTool} ${s}`:t.toolRunning,n)}return null}var br=(e)=>{let t=e.trim();if(!t)return"";let s=(t.split(":")[0]??"").toLowerCase();return s.endsWith("-gguf")?s.slice(0,-5):s},Ir=(e,t)=>{let n=br(e),s=br(t);if(!n||!s)return!1;if(n===s)return!0;return n.endsWith(`/${s}`)||s.endsWith(`/${n}`)};var bt=["read","wait","write","tool"],Je=(e,t)=>t==="read"?e.readMs:t==="wait"?e.waitMs:t==="write"?e.writeMs:e.toolMs,Mr=(e)=>{let t=null;for(let n of bt)if(Je(e,n)>0&&(t===null||Je(e,n)>Je(e,t)))t=n;return t},kr=(e)=>{let t=e;if(!t||typeof t!=="object")return null;if(![t.totalMs,t.readMs,t.waitMs,t.writeMs,t.toolMs].every((a)=>typeof a==="number"&&Number.isFinite(a)&&a>=0))return null;let s=t;if(s.totalMs<=0||Math.abs(s.readMs+s.waitMs+s.writeMs+s.toolMs-s.totalMs)>1)return null;return s};var De="—",ot=(e)=>Number.isFinite(e)?e===0?"0":e.toFixed(e>=100?0:1):De,Zo=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:De,qt=(e)=>`${100*Math.max(0,Math.min(1,e||0))}%`,nt=(e)=>{if(!Number.isFinite(e))return De;let t=Math.round(e/1000);if(t<60)return`${e<1e4?(e/1000).toFixed(1):t}s`;if(t<3600)return`${Math.floor(t/60)}m${t%60?` ${t%60}s`:""}`;return`${Math.floor(t/3600)}h ${t%3600/60}m`},Ee=(e,t)=>{if(e.textContent!==t)e.textContent=t};function yr(e,{onWindow:t,totals:n=!1,expandedClock:s}={}){let a=e.attachShadow({mode:"open"}),d=se("div");d.id="root",d.innerHTML=`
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
    <div class="fold"><div class="fold-in"><div class="rows" id="facts" role="group"></div></div></div>`,a.append(se("style","",`${ir}
${sr}`),d);let i=(u)=>d.querySelector(u),l=i(".hero"),b=i(".value"),y=i(".unit"),A=i(".state"),g=i(".sparkrow"),C=i(".receipt"),he=i(".fold"),K=Er(i(".dial"),d),w=fr(g,t,d),J=i(".rows"),P=new Map,p=ut.en,v=!1,j=null,le=!0,Z=null,Me="",fe="",ie=null,z=null,ee=null,f=null,_=null,O=0,U=null,G=!1,de=null,W=null,ae=()=>!le&&!document.hidden&&!Ie.matches;function m(){let u=document.documentElement?.dataset?.ocTheme??"";if((e.dataset.ocTheme??"")===u)return;e.dataset.ocTheme=u,K.retheme(),w.retheme()}new MutationObserver(m).observe(document.documentElement,{attributes:!0,attributeFilter:["data-oc-theme"]});function L(){let u=Z?.gauge?.mac,N=u?.pressure==="warning"||u?.pressure==="critical",I=0,H=v;l.setAttribute("aria-expanded",String(v));for(let[ue,Q]of P){let pe=v;if(ue==="memory"){if(pe=Z?.gauge?.macSupported!==!1&&(v||N),pe&&!v)H=!0}if(ue==="tree")pe=v&&Z?.subagents?.running>0;if(!pe&&j===ue)j=null;let Le=pe&&j===ue;if(Q.row.hidden=!pe,Q.row.inert=!pe,pe)Q.row.style.setProperty("--i",String(I++));Q.row.classList.toggle("open",Le),Q.button.setAttribute("aria-expanded",String(Le)),Q.detail.inert=!Le}d.dataset.fold=H?"open":"closed"}l.addEventListener("click",()=>{if(v=!v,!v)j=null;L()});function T(u){let N=se("div","row");N.dataset.fact=u,N.innerHTML=`<button type="button" class="line" aria-expanded="false" aria-controls="detail-${u}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${u}"></div></div>`;let I=N.querySelector("button"),H={row:N,button:I,label:N.querySelector(".k"),value:N.querySelector(".v"),detail:N.querySelector(".in")};return I.addEventListener("click",()=>{j=j===u?null:u,L()}),P.set(u,H),J.append(N),H}function X(u){let N=se("div","item"),I=se("span","k"),H=se("span","v");return N.append(I,H),u.append(N),(ue,Q,pe=!1)=>{N.hidden=pe,Ee(I,p[ue]),Ee(H,Q)}}function B(u,N){let I=se("div","meters"),H=Array.from({length:N},()=>{let ue=se("div","meter"),Q=se("i","fill");return ue.append(Q),I.append(ue),Q});return u.append(I),H}let R=T("reply"),D=T("tree"),te=T("model"),oe=T("memory"),ce=se("div","segs"),Ne=se("div","sub"),Te=bt.map((u)=>se("i",`seg ${u}`));ce.append(...Te),R.detail.append(ce,Ne);let Qe=X(R.detail),ke=X(R.detail),Ve=X(R.detail),yt=X(R.detail),Ct=X(te.detail),Ut=X(te.detail),ye=X(te.detail),[_t,no]=B(te.detail,2),rt=X(te.detail),Et=se("div","sub id");te.detail.append(Et);let we=n?se("div","totals-grid"):null;if(we)we.setAttribute("role","group"),he.after(we);let o=we&&Ar(we),[r]=B(oe.detail,1),S=X(oe.detail),E=X(oe.detail),F=X(oe.detail),V="";function Y(u){let N=u?.gauge,I=N?.lastTurn,H=kr(I?.split),ue=Boolean(u?.turn?.active||u?.status==="streaming"||u?.status==="tool"),Q=I?.askMs>=1000?I.askMs:0,pe=H?Mr(H):null,Le=Q>0&&(!pe||Q>Je(H,pe));Ee(R.label,p.took),Ee(R.value,H?nt(H.totalMs+(Le?Q:0)):De);let $e=bt.filter((Ue)=>H&&Je(H,Ue)>=50).map((Ue)=>`${nt(Je(H,Ue))} ${p[Ue]}`);if(Q)$e.push(`${nt(Q)} ${p.askYou}`);Ee(Ne,$e.join(" · ")),ce.hidden=!H,Te.forEach((Ue,io)=>{Ue.style.width=qt(H?Je(H,bt[io])/H.totalMs:0)});let Pe=!ue&&I?.endedAt&&I.endedAt!==de&&G;if(Pe)K.land();if(Pe&&ae())ee?.cancel(),ee=ce.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});let Be=H?[`${p.took} <b>${nt(H.totalMs+(Le?Q:0))}</b>`,Number.isFinite(I?.tokensPerSecond)?`<b>${ot(I.tokensPerSecond)}</b> ${p.unit} ${p.avg}`:"",Number.isSafeInteger(I?.tokens)&&I.tokens>0?`<b>${I.tokens}</b> ${p.tokens}`:""].filter(Boolean).join(" · "):"";if(Be&&!ue){if(C.dataset.body!==Be)C.dataset.body=Be,C.innerHTML=Be;if(C.hidden){if(C.hidden=!1,!le&&Pe&&ae())C.classList.remove("on"),C.offsetWidth,C.classList.add("on")}}else if(!C.hidden)C.hidden=!0,C.classList.remove("on"),C.dataset.body="";de=I?.endedAt,G=ue,Qe("mostly",Le?p.askYou:pe?p[pe]:De);let ft=I?.tokensPerSecond;ke("speed",Number.isFinite(ft)?`${ot(ft)} ${p.unit} · ${I.source==="estimate"?p.estimated:p.measured}`:De),Ve("firstWord",nt(ue?u.live?.ttftMs:I?.ttftMs??u?.live?.ttftMs));let Ye=N?.engineTps;yt("engineSpeed",`${ot(Ye)} ${p.unit}`,!(Ye>0));let Xe=N?.chatModel,He=N?.model,We=u?.cost;Ee(te.label,p.model),Ee(te.value,Xe?.name||De),Ee(Et,Xe?.id||"");let ge=[Xe&&He&&Ir(Xe.id,He.id)?p.thisModel:He?.name,He?.quant].filter(Boolean).join(" · ");te.button.title=[Xe?.id,He&&`${p.engineHolds}: ${ge}`].filter(Boolean).join(" · "),rt("engineHolds",ge||De),Ct("cost",Qo(We?.billed?.total));let me=We?.mode==="api"&&Number.isFinite(We.total)&&(We.coverage>0||!We.lowerBound);Ut("listValue",me?`${We.lowerBound?"≥ ":""}${Qo(We.total)}`:u?.totals?.steps?p.noPrice:De);let Ce=u?.live?.lastStep,St=Ce&&Ce.total-Ce.tokens+Ce.cacheRead+Ce.cacheWrite,ht=St>0?Ce.cacheRead/St:null,it=u?.totals?.prompt>0?u.totals.cacheHitRate:null;if(ye("cacheHit",it===null?De:`${ht===null?De:tt(ht,1)} ${p.step} · ${tt(it,1)} ${p.total}`),_t.style.width=qt(ht),no.style.width=qt(it),we){if(we.hidden=!u?.totals,!we.hidden)Or(o,u)}let _e=N?.mac;Ee(oe.label,p.memory);let Lr=["warning","critical"].includes(_e?.pressure);Ee(oe.value,`${Zo(_e?.usedBytes)}${Lr?` · ${p[_e.pressure]}`:""}`),oe.row.classList.toggle("warning",_e?.pressure==="warning"),oe.row.classList.toggle("critical",_e?.pressure==="critical"),S("totalMemory",Zo(_e?.totalBytes)),E("swap",Zo(_e?.swapUsedBytes)),F("pressure",p[_e?.pressure]??De),r.style.width=qt(_e?.totalBytes>0?_e.usedBytes/_e.totalBytes:0);let ro=u?.subagents?.active??[];Ee(D.label,p.tree),Ee(D.value,String(u?.subagents?.running??0));let so=ro.map((Ue,io)=>[Ue.title||`${p.subagent} ${io+1}`,`${ot(Ue.tps)} ${p.unit}`,Number.isFinite(Ue.generated)&&`${xt(Ue.generated)} ${p.tokens}`].filter(Boolean).join(" · "));if(u?.subagents?.running>ro.length)so.push(`+${u.subagents.running-ro.length}`);let ln=JSON.stringify(so);if(ln!==V)V=ln,D.detail.replaceChildren(...so.map((Ue)=>se("div","sub",Ue)));L()}function Fe(u,N,I){return ae()?u.animate([{opacity:N},{opacity:I}],{duration:200,easing:"ease-out"}):null}function Oe(u,N){if(A.title=N||"",N)A.hidden=!1,A.removeAttribute("aria-hidden"),Ee(A,N);if(fe===u&&(N&&ie===A||!N&&!ie))return;let I=ie;if(fe=u,z?.cancel(),z=null,!N){if(ie=null,I===A&&ae())A.setAttribute("aria-hidden","true"),z=Fe(A,1,0),z.onfinish=()=>{if(!ie)A.hidden=!0,Ee(A,""),z=null};else A.hidden=!0,Ee(A,"");return}if(ie=A,ae())z=Fe(A,0,1)}function on(u){if(U=null,document.hidden)return;let N=Math.min(0.05,Math.max(0,(u-O)/1000));if(f!==_)f=ae()?Jo(f,_,Math.min(250,u-O),140,0.05):_,Ee(b,ot(f));let I=K.frame(N,u);if(O=u,w.paint(u),ae()&&(I||f!==_||!g.hidden&&!g.disabled&&rn()))U=requestAnimationFrame(on)}let nn=0,rn=()=>performance.now()<nn;function st(u,N=""){Z=u,Me=N;let I=u?.status,H=u?.gauge,ue=u?.live?.lastStep,Q=I==="streaming",pe=I==="idle",Le=I?.startsWith("waiting-"),$e=!Le&&H?.prompt?.total>0?H.prompt:null,Pe=pe&&!$e?H?.render:null,Be=u?.doing??null,ft=!Le&&Be?.kind==="compaction",Ye=$e?xr($e):null,Xe=H?.engineTps??ue?.tps,He=ar(u?.stream,p),We=Boolean(u?.turn?.active||I==="streaming"||I==="tool"),Tt=u?.gauge?.lastTurn;if(We)W=null;else if(Tt?.endedAt&&Tt.endedAt!==de&&G&&Number.isFinite(Tt.tokensPerSecond))W=Tt.tokensPerSecond;if(_=null,!He&&Number.isFinite(u?.live?.tps))_=Q?Math.max(0,u.live.tps):0;if(W!==null&&!He)_=f=W;if(!ae()||f===null||_===null||$e&&_===0)f=_;Ee(b,ot(f)),Ee(y,p.unit),y.hidden=_===null,b.classList.toggle("stale",!Q||!(_>0));let ge=I,me="",Ce=null;if(!u)ge="notice",me=N||p.connecting;else if(He&&!$e&&!Pe)ge="connection",me=He;else if(Le)me=I==="waiting-question"?p.waitingQuestion:p.waitingPermission;else if(ft)ge="compaction",me=qo(Be,p),Ce=Ye?Ye.share:null;else if($e){if(ge=$e.kind,Ce=Ye.share,me=`${ge==="compaction"?p.compacting:p.reading} ${tt(Ce)}`,Ye.leftMs!==null)me+=` · ${nt(Ye.leftMs)} ${p.left}`}else if(Be?.kind==="tool")ge="tool",me=qo(Be,p);else if(I==="tool")me=p.toolRunning;else if(I==="failed")me=p.failed;else if(Pe){ge="render";let _e=Pe.step;if(_e?.max>0)Ce=_e.value/_e.max;me=[_e?`${p.render} ${_e.value} / ${_e.max}`:p.render,Pe.state!=="queued"&&Pe.startedAt&&nt(u.generatedAt-Pe.startedAt),Pe.queued>0&&`${Pe.queued} ${p.queued}`].filter(Boolean).join(" · ")}else if(Number.isFinite(Xe)){if(!s?.open)me=`${p.lastStep} ${ot(Xe)} ${p.unit}`}else if(pe)if(ue)me=p.tooShort;else me=H?.lastTurn||u.totals?.steps?p.lastReply:p.noReplyYet;Oe(ge,me);let St=!u?"idle":ge==="connection"?"dropped":Le?"waiting":ft?Ce!==null?"reading":"chase-read":$e?"reading":ge==="tool"?"tool":I==="failed"?"failed":ge==="render"?"render":Q?"writing":"idle";K.set({phase:St,share:Ce,speed:Q&&!He&&Number.isFinite(u?.live?.tps)?Math.max(0,u.live.tps):0,peak:u?.rates?.peak,lastSpeed:Number.isFinite(Xe)?Xe:H?.lastTurn?.tokensPerSecond});let ht=u&&(u.series?.v?.length||ue||H?.lastTurn||Q),it=Boolean(ht)&&!s?.open;if(g.hidden=!it,g.disabled=!it,w.update(u,p,St),Y(u),u&&le)d.getBoundingClientRect(),d.removeAttribute("data-still"),le=!1;nn=u?.series?.v?.length&&w.animating()?performance.now()+1500:0,sn()}function sn(){if(U!==null||!ae())return;if(_===f&&!K.busy()&&(g.hidden||g.disabled||!rn()))return;O=performance.now(),U=requestAnimationFrame(on)}document.addEventListener("visibilitychange",()=>{if(!document.hidden)sn()});function an(){if(U!==null)cancelAnimationFrame(U);U=null,le=!0,d.setAttribute("data-still","");for(let u of[z,ee])u?.cancel();z=ee=null,j=ie=de=_=f=W=null,fe="",v=G=!1,C.hidden=!0,C.classList.remove("on"),C.dataset.body="",K.reset(),w.reset(),st(null)}function wr(u){p=u.locale?.toLowerCase().startsWith("zh")?ut.zh:ut.en,e.lang=p===ut.zh?"zh":"en",e.dataset.pointer=u.device?.pointer??"",l.title=p.facts,J.setAttribute("aria-label",p.facts),we?.setAttribute("aria-label",p.sessionTotals),m(),st(Z,Me)}Ie.addEventListener("change",()=>{if(Ie.matches){for(let u of[z,ee])u?.cancel();z=null,A.hidden=ie!==A,K.still()}st(Z,Me)});let cn=-1;return new ResizeObserver(()=>{if(e.clientWidth===cn)return;cn=e.clientWidth,requestAnimationFrame(()=>st(Z,Me))}).observe(e),s?.addEventListener("toggle",()=>st(Z,Me)),m(),an(),{render:st,reset:an,configure:wr,get seconds(){return w.seconds}}}var oo=Do(),to=document.querySelector("#root"),pt=yr(to,{totals:!0,onWindow:tn}),kt=null,en="",It=0,Cr,Mt=0,Zt=0,eo=!1,Ur="Open a chat to read its usage.";new ResizeObserver(()=>{let e=Math.max(24,Math.ceil(to.getBoundingClientRect().height)+2);if(!eo||e===Zt)return;Zt=e,oo.setHeight(e).catch(()=>{if(e===Zt)Zt=0})}).observe(to);async function vr(e){if(e!==It||!kt||document.hidden)return;try{let t=await oo.serviceRequest({method:"GET",path:"/state",query:{session:kt,model:en,surface:"status",window:String(pt.seconds)}});if(e!==It)return;let n=JSON.parse(t.body);if(!n.ok)throw Error(n.error||"Gauge cannot read this session.");pt.render(n),Mt=0}catch(t){if(e!==It)return;Mt++;let n=t instanceof h&&["NO_SERVICE","NOT_GRANTED","DISABLED"].includes(t.code);pt.render(null,n?"Allow the local service in Settings → Extensions.":t.message||"Gauge could not read this session.")}if(e===It)Cr=setTimeout(()=>void vr(e),Mt?Math.min(5000,500*2**Mt):500)}function tn(){clearTimeout(Cr),vr(++It)}function Nr(e){let t=e?.id??null,n=typeof e?.model==="string"?e.model:"";if(kt===t&&n===en&&eo)return;if(!eo||kt!==t)pt.reset(),Mt=0;if(eo=!0,kt=t,en=n,!t)pt.render(null,Ur);tn()}oo.onReady((e)=>{$o(e,document.documentElement),pt.configure(e),Ur=to.lang==="zh"?"打开会话以查看用量。":"Open a chat to read its usage.",Nr(e.session)});oo.onSession(Nr);document.addEventListener("visibilitychange",tn);})();
