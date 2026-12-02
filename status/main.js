(()=>{var R="openchamber.sdk",g=1;var Rt=`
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
`;function gt(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let r=new WeakMap;e.addEventListener("scroll",(s)=>{let c=s.target===e?t:s.target;if(!(c instanceof Element))return;if(!c.hasAttribute("data-oc-scrolling"))c.setAttribute("data-oc-scrolling","");let l=r.get(c);if(l!==void 0)clearTimeout(l);r.set(c,setTimeout(()=>{r.delete(c),c.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var qr=`(${gt.toString()})(document);`;var xt=128,It=65536;var Xe=128;var He=65536;var bt=8000,Mt=192000,kt=120000;var Lo=(e)=>{let t=[],r=0,s=0;return{push:(c)=>{t.push(c),s+=c.length;while(s-r>e&&t.length>1){let l=t.shift();s-=l?.length??0,r=0}},pull:(c)=>{let l=0;while(l<c.length&&t.length>0){let d=t[0],E=Math.min(c.length-l,d.length-r);if(c.set(d.subarray(r,r+E),l),l+=E,r+=E,r>=d.length)t.shift(),s-=d.length,r=0}c.fill(0,l)},clear:()=>{t.length=0,r=0,s=0},get size(){return s-r}}};var Do=/^[a-z][a-z0-9-]{0,39}$/;var wo=(e)=>Object(e)===e&&!Array.isArray(e),Ct=(e,t)=>Object.keys(e).every((r)=>t.includes(r)),Po=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Go=(e)=>String(e)===e&&e.length>=1&&e.length<=80,$o=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let r of e){if(!wo(r)||!Do.test(r.id)||!Po(r.label))return!1;if(r.disabled!==void 0&&r.disabled!==!0&&r.disabled!==!1)return!1;if(t.has(r.id))return!1;if(t.add(r.id),r.kind==="button"){if(!Ct(r,["kind","id","label","disabled"]))return!1;continue}if(r.kind!=="select"||!Ct(r,["kind","id","label","value","options","disabled"]))return!1;if(!Go(r.value)||!Array.isArray(r.options)||r.options.length<1||r.options.length>16)return!1;let s=new Set;for(let c of r.options){if(!wo(c)||!Ct(c,["value","label"])||!Go(c.value)||!Po(c.label)||s.has(c.value))return!1;s.add(c.value)}if(!s.has(r.value))return!1}return!0};var Xo=["{id}","{segment}","{segments+}"];var Hn=new Set(Xo);var Ho=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var Kn=new Set(Ho);var Ve=20000000,Fe=256;var yt=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Vo=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let r=0;r<e.bytes.byteLength;r+=1)if(e.bytes[r]!==t.bytes[r])return!1;return!0};var Fo=/^[A-Za-z0-9_-]{1,80}$/;var Bo=["left","right","top","bottom"];var Ko=(e,t=0,r={remaining:16000})=>{if(--r.remaining<0||t>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let c of s)if(!Ko(c,t+1,r))return!1;return!0},Ut=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(Ut);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(Ut)}return String(e)===e||Number.isFinite(e)},Nt=(e)=>{try{if(String(e.id)!==e.id||!Fo.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Bo.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Ko(e.data)||!Ut(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Wo=/^[0-9a-f]{7,64}$/i,jo=(e)=>Wo.test(e),vt=255,zo=(e,t,r)=>({openCommit:(s)=>jo(s)?e({channel:R,v:g,type:"open-commit",id:t(),payload:{sha:s}}):r("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:s})=>{let c=s.trim();if(!c||c.length>vt)return r(`Base must contain 1 to ${vt} characters.`);return e({channel:R,v:g,type:"open-walkthrough",id:t(),payload:{base:c}})}});var wt=2000;var Jo=["file","directory","other","missing"],Pt=(e)=>Boolean(e&&"sessionId"in e),Gt=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Be=500,Ke=32000,Qo=16000,qo=128,Zo=200,er=2000,tr=16000,or=80,rr=200,nr=16000;var sr=2000;var Dt=20000,We=1024,je=2000000;var ze=64000,Ye=8000,$t=4000;var Xt=960000;var ir=999,ar=1e4,ve=500,cr=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],lr=["stopped","starting","ready","failed"],tn=new Set(cr),dr=(e)=>tn.has(e),pr=(e)=>e&&dr(e)?e:"HOST_REJECTED",xe=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(xe);if(Object(e)===e)return Object.values(e).every(xe);return!1},ur=(e)=>xe(e)&&JSON.stringify(e).length<=nr,Yo=(e)=>e?.trim().slice(0,rr)??"",Ie=(e)=>{let t=e.id.trim().slice(0,qo),r=e.title.trim().slice(0,Zo),s=e.url.trim().slice(0,er),c=e.text?.trim().slice(0,tr),l=e.author?.trim().slice(0,or),d=e.kind==="pull"?"pull":"issue",E={providerId:e.providerId.trim(),id:t,title:r||t,url:s,kind:d};if(c)E.text=c;if(l)E.author=l;if(d==="pull"){let i=Yo(e.branches?.head),O=Yo(e.branches?.base);if(i&&O)E.branches={head:i,base:O}}if(ur(e.data))E.data=e.data;return E},Ht=(e)=>{let t=Ie(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},Vt=(e)=>{let t={text:e.text.trim().slice(0,Qo)};if(e.send)t.send=!0;return t},Ft=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(ir,Math.max(0,Math.round(e)))},Bt=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(ar,Math.max(0,Math.ceil(e)))};var be=(e)=>e.length>0&&e.length<=We&&!e.includes("\x00")&&!e.includes("\\");var Je=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>sr)return!1;return!e.split("/").some((r)=>r==="."||r==="..")},on=new Set(lr),Kt=(e)=>Boolean(e&&"status"in e&&on.has(String(e.status))&&!("body"in e)),Qe=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Wt=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),jt=(e)=>Boolean(e&&"written"in e&&e.written===!0),zt=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),rn=new Set(Jo),Yt=(e)=>Boolean(e&&"kind"in e&&"size"in e&&rn.has(String(e.kind))&&Number.isFinite(e.size)),Jt=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),nn=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),sn=(e)=>Object(e)===e?e:null,Lt=(e)=>String(e)===e&&e.length>0,an=(e)=>{if(!Lt(e.id))return null;if(e.ok===!0){let t={channel:R,v:g,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&Lt(e.error))return{channel:R,v:g,type:"result",id:e.id,ok:!1,error:e.error,code:pr(Lt(e.code)?e.code:void 0)};return null},Qt=(e)=>{let t=sn(e);if(!t||t.channel!==R||t.v!==g)return null;if(t.type==="result")return an(t);if(!nn.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var _r=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),cn=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class _ extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var Er=()=>Promise.reject(new _("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),qe=()=>Promise.reject(new _("BAD_PATH",`File path must be 1 to ${We} characters without NUL or backslash.`)),Ze=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new _("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},A=(e)=>(e.value+=1,`oc-${e.value}`),qt=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new _("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let r=e.acceptSource??((o)=>o===t.parent),s=e.requestTimeoutMs??Dt,c=new Set,l=new Set,d=new Set,E=new Set,i=new Set,O=new Set,T=new Set,x=new Set,h=new Set,I=new Set,k=new Set,V=new Set,F=[],re=null,K=null,D=new Set,Z=new Set,pe=null,ee=null,Oe=!1,W=new Map,ne=new Map,Re=new Map,te=!1,f={value:0},S=null,ce=null,Ue=!1,Ne=!1,Ro=null,Y=null,go=(o)=>{if(!o)return null;return{sessionId:o.id,phase:o.busy?"started":"completed"}},j=(o)=>{t.parent.postMessage(o,"*")},xo=()=>{if(te||t.parent===t||V.size===0||S?.features?.lateGenerateResults!==!0)return;j({channel:R,v:g,type:"generate-late-listen"})},C=(o,n)=>{for(let u of o)try{u(n)}catch(p){console.error(p)}},Io=(o)=>{if(!(o instanceof MessageEvent))return;if(!r(o.source))return;let n=Qt(o.data);if(!n)return;if(n.type==="workspace"){let p=ne.get(n.payload.subscriptionId);if(p)C([p],n.payload.snapshot);return}if(n.type==="shells"){let p=Re.get(n.payload.subscriptionId);if(p)C([p],n.payload.snapshot);return}if(n.type==="microphone-audio"){Y?.queue.push(n.payload.samples);return}if(n.type==="microphone-ended"){let p=Y;if(!p)return;Y=null,p.release(),C(p.endedListeners,n.payload.reason);return}if(n.type==="ready"){if(S=n.payload,ce=go(n.payload.session),C(c,n.payload),C(l,n.payload.directory),C(d,n.payload.session),ce)C(E,ce);if(C(i,n.payload.connection),C(O,n.payload.settings),C(T,n.payload.item),n.payload.block)C(x,n.payload.block);xo();return}if(n.type==="service-event"){C(h,n.payload);return}if(n.type==="generate-late"){if(V.size===0)F.push(n.payload);else C(V,n.payload);return}if(n.type==="directory"){if(S)S={...S,directory:n.payload.directory};C(l,n.payload.directory);return}if(n.type==="session"){if(S)S={...S,session:n.payload.session};if(!n.payload.session)ce=null;else if(ce?.sessionId!==n.payload.session.id)ce=go(n.payload.session);C(d,n.payload.session);return}if(n.type==="session-lifecycle"){ce=n.payload,C(E,n.payload);return}if(n.type==="connection"){if(S)S={...S,connection:n.payload.connection};C(i,n.payload.connection);return}if(n.type==="settings"){if(S)S={...S,settings:n.payload.settings};C(O,n.payload.settings);return}if(n.type==="item"){if(S)S={...S,item:n.payload.item};C(T,n.payload.item);return}if(n.type==="status-control-event"){C(I,n.payload);return}if(n.type==="popover-closed"){C(k,n.payload);return}if(n.type==="action"){let p=(M)=>{if(!te)j({channel:R,v:g,type:"action-result",id:n.id,payload:M})},b=K;if(!b){p({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>b(n.payload)).then(()=>p({ok:!0}),(M)=>{let y=(M instanceof Error?M.message:String(M)).trim();p({ok:!1,error:(y||"Action failed.").slice(0,ve)})});return}if(n.type==="file-open"){let p=n.payload;if(ee&&Vo(ee,p))return;ee=p,C(D,n.payload);return}if(n.type==="file-saved"){C(Z,n.payload.version);return}if(n.type==="file-snapshot"){let p=(y)=>{if(!te)j({channel:R,v:g,type:"file-snapshot-result",id:n.id,payload:y})},b=(y)=>p({error:(y.trim()||"Could not read the edited file.").slice(0,ve)}),M=pe;if(!M){b("This extension does not edit files.");return}Promise.resolve().then(()=>M(n.payload.purpose)).then((y)=>{if(yt(y)>Ve){b(`The file is over ${Ve} ${"bytes"in y?"bytes":"characters"}.`);return}if(y.version.length>Fe){b(`The snapshot version is over ${Fe} characters.`);return}p({snapshot:"bytes"in y?{bytes:y.bytes,version:y.version}:{content:y.content,version:y.version}})},(y)=>b(y instanceof Error?y.message:String(y)));return}if(n.type==="resolve"){let p=(M)=>{j({channel:R,v:g,type:"resolve-result",id:n.id,payload:M})},b=re;if(!b){p({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>b(n.payload)).then((M)=>p({item:M?Ie(M):null}),(M)=>{let y=(M instanceof Error?M.message:String(M)).trim();p({error:(y||"Command failed.").slice(0,ve)})});return}let u=W.get(n.id);if(!u)return;if(clearTimeout(u.timer),W.delete(n.id),n.ok){u.resolve(n.payload);return}u.reject(new _(n.code,n.error))};t.addEventListener("message",Io),j({channel:R,v:g,type:"hello"});let B=(o,n=s)=>{if(te||t.parent===t)return Promise.reject(new _("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((u,p)=>{let b=setTimeout(()=>{W.delete(o.id),p(new _("HOST_TIMEOUT","Host did not answer in time."))},n);W.set(o.id,{resolve:u,reject:p,timer:b}),j(o)})},w=(o)=>B(o).then(()=>{return}),N={channel:R,v:g},At=(o)=>{if(!te&&t.parent!==t)j(o)},bo=()=>At({...N,type:"file-save"}),ht=()=>{if(!te&&t.parent!==t)j({...N,type:"microphone-close",id:A(f)})},Jr=async()=>{if(Y)throw new _("HOST_REJECTED","The microphone is already open in this frame.");if(S?.features?.microphone!==!0)throw new _("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let o=globalThis.AudioContext;if(typeof o!=="function")throw new _("UNSUPPORTED","This frame has no Web Audio.");let n=new o;if(n.sampleRate<bt||n.sampleRate>Mt)throw n.close().catch(()=>{return}),new _("UNSUPPORTED",`Audio at ${n.sampleRate} Hz is not supported.`);let u=n.state==="suspended"?n.resume().catch(()=>{return}):void 0,p=Lo(Math.round(n.sampleRate/4)),b=n.createScriptProcessor(1024,1,1);b.onaudioprocess=(q)=>p.pull(q.outputBuffer.getChannelData(0));let M=n.createMediaStreamDestination();b.connect(M);let y=new Set,ge={queue:p,endedListeners:y,release:()=>{b.onaudioprocess=null,b.disconnect(),p.clear();for(let q of M.stream.getTracks())q.stop();n.close().catch(()=>{return})}};Y=ge;try{let q=await B({...N,type:"microphone-open",id:A(f),payload:{sampleRate:n.sampleRate}},kt);if(!q||!("opened"in q)||q.opened!==!0)throw new _("HOST_REJECTED","Host did not open the microphone.");if(await u,Y!==ge)throw new _("DISCONNECTED","The microphone closed while it was opening.")}catch(q){if(Y===ge)Y=null;throw ge.release(),ht(),q}return{stream:M.stream,close:()=>{if(Y!==ge)return;Y=null,ge.release(),ht()},onEnded:(q)=>(y.add(q),()=>{y.delete(q)})}},Mo=(o)=>{if(!_r(o)||!cn(o))return;o.preventDefault(),bo()},ko=(o)=>{if(!_r(o)||o.key!=="Escape"||S?.surface!=="popover"||!S.popover)return;o.preventDefault(),No(S.popover.id,"escape").catch(()=>{return})},Ge=()=>{let o=S?.surface==="popover"?S.popover:void 0;if(!o)return;let n=Ue||Ne;if(Ro===n)return;Ro=n,vo(o.id,n).catch(()=>{return})},De=()=>{if(S?.surface!=="popover"||Ue)return;Ue=!0,Ge()},Co=(o)=>{if(S?.surface!=="popover"||o.relatedTarget!==null||!Ue)return;Ue=!1,Ge()},yo=()=>{if(S?.surface!=="popover"||Ne)return;Ne=!0,Ge()},Uo=()=>{if(S?.surface!=="popover"||!Ne)return;Ne=!1,Ge()},oe=(o,n=1024)=>{if(!o.trim()||o.length>n)throw new _("HOST_REJECTED",`Identity must contain 1 to ${n} characters.`)},mt=async(o)=>{if(o.kind!=="projects")oe(o.projectId);let n=await B({...N,type:"workspace-read",id:A(f),payload:o});if(!n||!("kind"in n)||!("state"in n)||n.kind!==o.kind)throw new _("HOST_REJECTED","Host did not return workspace data.");return n},Ot=async(o,n)=>{if(o.kind!=="projects")oe(o.projectId);let u=A(f);ne.set(u,n);try{await w({...N,type:"workspace-subscribe",id:A(f),payload:{subscriptionId:u,query:o}})}catch(p){if(ne.delete(u),!te)j({...N,type:"workspace-unsubscribe",id:A(f),payload:{subscriptionId:u}});throw p}return()=>{if(!ne.delete(u)||te)return;j({...N,type:"workspace-unsubscribe",id:A(f),payload:{subscriptionId:u}})}},Qr=async(o,n)=>{if(o.kind==="session")oe(o.sessionId);if(o.kind==="project")oe(o.projectId);let u=A(f);Re.set(u,n);try{await w({...N,type:"shells-subscribe",id:A(f),payload:{subscriptionId:u,scope:o}})}catch(p){if(Re.delete(u),!te)j({...N,type:"shells-unsubscribe",id:A(f),payload:{subscriptionId:u}});throw p}return()=>{if(!Re.delete(u)||te)return;j({...N,type:"shells-unsubscribe",id:A(f),payload:{subscriptionId:u}})}},$e=async(o)=>{if("key"in o&&(o.key.length===0||o.key.length>xt))throw new _("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(o.op==="set"&&!xe(o.value))throw new _("HOST_REJECTED","Storage values must be JSON.");if(o.op==="set"&&new TextEncoder().encode(JSON.stringify(o.value)).length>It)throw new _("HOST_REJECTED","Storage value exceeds 64 KiB.");if(o.scope==="device"&&S?.features?.deviceStorage!==!0)throw new _("UNSUPPORTED","This host does not support device storage.");let n=await B({...N,type:"storage",id:A(f),payload:o});if(!n||!("storage"in n)||n.op!==o.op)throw new _("HOST_REJECTED","Host did not return storage data.");return n},No=(o,n)=>S?.features?.popovers!==!0&&!(S?.surface==="popover"&&S.popover?.id===o)?Promise.reject(new _("UNSUPPORTED","This host does not support popovers.")):w({...N,type:"popover-close",id:A(f),payload:n?{id:o,reason:n}:{id:o}}),vo=(o,n)=>S?.features?.popovers!==!0&&!(S?.surface==="popover"&&S.popover?.id===o)?Promise.reject(new _("UNSUPPORTED","This host does not support popovers.")):w({...N,type:"popover-anchor",id:A(f),payload:{id:o,active:n}});return t.addEventListener("keydown",ko,!0),t.addEventListener("pointerover",De),t.addEventListener("pointermove",De),t.addEventListener("pointerout",Co),t.addEventListener("focus",yo),t.addEventListener("blur",Uo),{onAction:(o)=>(K=o,()=>{if(K===o)K=null}),listProjects:async()=>{let o=await mt({kind:"projects"});if(o.kind!=="projects")throw new _("HOST_REJECTED","Expected projects.");return o},listWorktrees:async(o)=>{let n=await mt({kind:"worktrees",projectId:o});if(n.kind!=="worktrees")throw new _("HOST_REJECTED","Expected worktrees.");return n},listSessions:async(o)=>{let n=await mt({kind:"sessions",projectId:o});if(n.kind!=="sessions")throw new _("HOST_REJECTED","Expected sessions.");return n},onProjects:(o)=>Ot({kind:"projects"},(n)=>{if(n.kind==="projects")o(n)}),onWorktrees:(o,n)=>Ot({kind:"worktrees",projectId:o},(u)=>{if(u.kind==="worktrees")n(u)}),onSessions:(o,n)=>Ot({kind:"sessions",projectId:o},(u)=>{if(u.kind==="sessions")n(u)}),onRunningShells:(o,n)=>Qr(o,n),readShellOutput:async(o,n)=>{oe(o,Xe);let u=n?.cursor;if(u!==void 0&&(!Number.isInteger(u)||u<0))throw new _("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let p=n?.tailBytes;if(p!==void 0&&(!Number.isInteger(p)||p<1||p>He))throw new _("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${He}.`);let M=await B({...N,type:"shell-output",id:A(f),payload:{shellId:o,cursor:u,tailBytes:p}});if(!M||typeof M.output!=="string"||!Number.isFinite(M.cursor))throw new _("HOST_REJECTED","Host did not return shell output.");return M},stopShell:async(o)=>{if(oe(o,Xe),(await B({...N,type:"shell-stop",id:A(f),payload:{shellId:o}}))?.stopped!==!0)throw new _("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(o)=>{oe(o),await w({...N,type:"open-session",id:A(f),payload:{sessionId:o}})},storage:{get:async(o,n)=>{let u=Ze(n),p={op:"get",key:o};if(u)p.scope=u;let b=await $e(p);return b.op==="get"&&b.found?b.value:void 0},set:async(o,n,u)=>{let p=Ze(u),b={op:"set",key:o,value:n};if(p)b.scope=p;await $e(b)},delete:async(o,n)=>{let u=Ze(n),p={op:"delete",key:o};if(u)p.scope=u;await $e(p)},keys:async(o)=>{let n=Ze(o),u={op:"keys"};if(n)u.scope=n;let p=await $e(u);if(p.op!=="keys")throw new _("HOST_REJECTED","Expected storage keys.");return p.keys}},onReady:(o)=>{if(c.add(o),S)o(S);return()=>{c.delete(o)}},onDirectory:(o)=>{if(l.add(o),S)o(S.directory);return()=>{l.delete(o)}},onSession:(o)=>{if(d.add(o),S)o(S.session);return()=>{d.delete(o)}},onSessionLifecycle:(o)=>{if(E.add(o),ce)o(ce);return()=>{E.delete(o)}},onConnection:(o)=>{if(i.add(o),S)o(S.connection);return()=>{i.delete(o)}},onSettings:(o)=>{if(O.add(o),S)o(S.settings);return()=>{O.delete(o)}},onItem:(o)=>{if(T.add(o),S)o(S.item);return()=>{T.delete(o)}},onBlock:(o)=>{if(x.add(o),S?.block)o(S.block);return()=>{x.delete(o)}},onServiceEvent:(o)=>(h.add(o),()=>{h.delete(o)}),onStatusControl:(o)=>(I.add(o),()=>{I.delete(o)}),onPopoverClosed:(o)=>(k.add(o),()=>{k.delete(o)}),setStatusControls:(o)=>{if(S?.features?.statusControls!==!0)return Promise.reject(new _("UNSUPPORTED","This host does not support status controls."));if(!$o(o))return Promise.reject(new _("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return w({...N,type:"status-controls",id:A(f),payload:{controls:o}})},openPopover:(o)=>{if(S?.features?.popovers!==!0)return Promise.reject(new _("UNSUPPORTED","This host does not support popovers."));if(!Nt(o))return Promise.reject(new _("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return w({...N,type:"popover-open",id:A(f),payload:o})},closePopover:No,setPopoverAnchorActive:vo,onResolve:(o)=>(re=o,()=>{if(re===o)re=null}),toast:(o)=>{let n=o.message.trim();if(!n||n.length>Be)return Promise.reject(new _("HOST_REJECTED",`Toast message must contain 1 to ${Be} characters.`));if(o.copy&&o.copy!==!0&&(!o.copy.text.length||o.copy.text.length>Ke))return Promise.reject(new _("HOST_REJECTED",`Toast copy text must contain 1 to ${Ke} characters.`));return w({channel:R,v:g,type:"toast",id:A(f),payload:{...o,message:n}})},openUrl:(o)=>w({channel:R,v:g,type:"open-url",id:A(f),payload:{url:o}}),...zo(w,()=>A(f),(o)=>Promise.reject(new _("HOST_REJECTED",o))),answerBlock:(o)=>w({channel:R,v:g,type:"block-answer",id:A(f),payload:{text:o.trim().slice(0,wt)}}),openSurface:(o)=>w({channel:R,v:g,type:"open-surface",id:A(f),payload:{surfaceId:o}}),writeClipboard:(o)=>w({channel:R,v:g,type:"clipboard-write",id:A(f),payload:{text:o}}),compose:(o)=>w({channel:R,v:g,type:"compose",id:A(f),payload:o}),attach:(o)=>w({channel:R,v:g,type:"attach",id:A(f),payload:Ie(o)}),startSession:async(o)=>{if(o.projectId!==void 0)oe(o.projectId);let n=o.worktree;if(n&&n!==!0)if(n.kind==="existing")oe(n.directory);else{if(n.name!==void 0)oe(n.name,200);if(n.baseBranch!==void 0)oe(n.baseBranch,200)}let u=await B({channel:R,v:g,type:"start-session",id:A(f),payload:Ht(o)},e.requestTimeoutMs??180000);if(!Pt(u))throw new _("HOST_REJECTED","Host did not return a session.");return u},prompt:(o)=>B({channel:R,v:g,type:"prompt",id:A(f),payload:Vt(o)}).then((n)=>{if(!Gt(n))throw new _("HOST_REJECTED","Host did not return a prompt result.");return n}),sessionLink:(o)=>w({channel:R,v:g,type:"session-link",id:A(f),payload:Ie(o)}),close:()=>w({channel:R,v:g,type:"close",id:A(f)}),oauthStart:()=>w({channel:R,v:g,type:"oauth-start",id:A(f)}),oauthDisconnect:()=>w({channel:R,v:g,type:"oauth-disconnect",id:A(f)}),request:(o)=>(Je(o.path)?B({channel:R,v:g,type:"request",id:A(f),payload:o}):Er()).then((n)=>{if(!Qe(n))throw new _("HOST_REJECTED","Host request result was empty.");return n}),serviceRequest:(o)=>(Je(o.path)?B({channel:R,v:g,type:"service-request",id:A(f),payload:o}):Er()).then((n)=>{if(!Qe(n))throw new _("HOST_REJECTED","Host service request result was empty.");return n}),serviceStatus:()=>B({channel:R,v:g,type:"service-status",id:A(f)}).then((o)=>{if(!Kt(o))throw new _("HOST_REJECTED","Host did not return service status.");return o}),readFile:(o)=>(be(o)?B({channel:R,v:g,type:"file-read",id:A(f),payload:{path:o}}):qe()).then((n)=>{if(!Wt(n))throw new _("HOST_REJECTED","Host did not return file content.");return n}),writeFile:(o,n)=>{if(!be(o))return qe();if(n.length>je)return Promise.reject(new _("FILE_TOO_LARGE",`Content is over ${je} characters.`));return B({channel:R,v:g,type:"file-write",id:A(f),payload:{path:o,content:n}}).then((u)=>{if(!jt(u))throw new _("HOST_REJECTED","Host did not confirm the write.");return u})},listDir:(o)=>(be(o)?B({channel:R,v:g,type:"file-list",id:A(f),payload:{path:o}}):qe()).then((n)=>{if(!zt(n))throw new _("HOST_REJECTED","Host did not return directory entries.");return n}),stat:(o)=>(be(o)?B({channel:R,v:g,type:"file-stat",id:A(f),payload:{path:o}}):qe()).then((n)=>{if(!Yt(n))throw new _("HOST_REJECTED","Host did not return file status.");return n}),generate:(o)=>{let n=o.prompt.trim(),u=o.system?.trim();if(n.length===0||n.length>ze)return Promise.reject(new _("HOST_REJECTED",`Prompt must be 1 to ${ze} characters.`));if(u!==void 0&&(u.length===0||u.length>Ye))return Promise.reject(new _("HOST_REJECTED",`System prompt must be 1 to ${Ye} characters.`));let p=o.maxOutputTokens===void 0?void 0:Math.min($t,Math.max(1,Math.floor(o.maxOutputTokens)));if(p!==void 0&&!Number.isFinite(p))return Promise.reject(new _("HOST_REJECTED","maxOutputTokens must be a number."));let b={prompt:n};if(u!==void 0)b.system=u;if(p!==void 0)b.maxOutputTokens=p;return B({channel:R,v:g,type:"generate",id:A(f),payload:b},e.requestTimeoutMs??Xt).then((M)=>{if(!Jt(M))throw new _("HOST_REJECTED","Host did not return generated text.");return M})},onLateGenerateResult:(o)=>{V.add(o);for(let n of F.splice(0))C([o],n);return xo(),()=>{V.delete(o)}},openMicrophone:Jr,setBadge:(o)=>w({channel:R,v:g,type:"badge",id:A(f),payload:{count:Ft(o)}}),setHeight:(o)=>w({channel:R,v:g,type:"resize",id:A(f),payload:{height:Bt(o)}}),onFileOpen:(o)=>{if(D.add(o),!Oe)Oe=!0,t.addEventListener("keydown",Mo,!0);if(ee)o(ee);return()=>{D.delete(o)}},onFileSnapshot:(o)=>(pe=o,()=>{if(pe===o)pe=null}),onFileSaved:(o)=>(Z.add(o),()=>{Z.delete(o)}),reportFileChange:(o)=>At({...N,type:"file-change",payload:{dirty:o.dirty,edited:o.edited}}),requestFileSave:bo,reportFileUnsupported:()=>At({...N,type:"file-unsupported"}),dispose:()=>{for(let o of ne.keys())j({...N,type:"workspace-unsubscribe",id:A(f),payload:{subscriptionId:o}});ne.clear();for(let o of Re.keys())j({...N,type:"shells-unsubscribe",id:A(f),payload:{subscriptionId:o}});if(Re.clear(),Y)ht(),Y.release(),Y=null;if(te=!0,re=null,K=null,pe=null,D.clear(),Z.clear(),Oe)t.removeEventListener("keydown",Mo,!0);t.removeEventListener("message",Io),t.removeEventListener("keydown",ko,!0),t.removeEventListener("pointerover",De),t.removeEventListener("pointermove",De),t.removeEventListener("pointerout",Co),t.removeEventListener("focus",yo),t.removeEventListener("blur",Uo);for(let o of W.values())clearTimeout(o.timer),o.reject(new _("HOST_UNAVAILABLE","Host client was disposed."));W.clear(),c.clear(),l.clear(),d.clear(),E.clear(),i.clear(),O.clear(),T.clear(),x.clear(),h.clear(),I.clear(),k.clear(),V.clear(),F.length=0}}};var Sr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var ps=new Set(Sr);var Tr=["none","agent","user"];var _s=new Set(Tr);var ln=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],dn=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],fr=(e,t)=>{t.style.colorScheme=e.mode;for(let[r,s]of ln)t.style.setProperty(r,e.tokens[s]);for(let[r,s,c]of dn){let l=e.tokens[c]??"";t.style.setProperty(r,l),t.style.setProperty(s,l)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},Zt=(e,t)=>{if(fr(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var pn={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},U=(e,t)=>`var(--${e}, var(--oc-${pn[e]}, ${t}))`,de=U("surface-background","transparent"),tt=U("surface-elevated","transparent"),Me=U("surface-elevated-foreground","inherit"),J=U("surface-foreground","inherit"),v=U("surface-muted-foreground","gray"),un=U("surface-muted","transparent"),Te=U("interactive-border","currentColor"),z=U("interactive-hover","transparent"),fe=U("interactive-active","transparent"),eo=U("interactive-selection","transparent"),to=U("interactive-selection-foreground","inherit"),le=U("primary","currentColor"),oo=U("primary-text","inherit"),ro=U("error-text","inherit"),_n=U("font-sans","inherit"),no=U("font-mono","monospace"),Or=U("radius","9px"),so=`calc(${Or} - 2px)`,Ar=`calc(${Or} - 4px)`,L=(e,t,r="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${r})`,hr=`background-image: linear-gradient(${z}, ${z});`,io=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,ao="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",mr="box-shadow: var(--oc-sdk-lit);",co=`inset 0 0.5px 0 0 ${L(J,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,En=`
:root {
  --oc-sdk-edge: ${L(J,16)};
  --oc-sdk-field-bg: ${tt};
  --oc-sdk-raised-bg: ${de};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${L(J,14)};
  --oc-sdk-field-bg: ${L(de,50,tt)};
  --oc-sdk-raised-bg: ${tt};
  --oc-sdk-field-lift: ${co};
  --oc-sdk-raised-lift: ${co};
  --oc-sdk-lit: ${co};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,et=(e)=>{let t=U(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${U(`${e}-text`,"inherit")}; }`},a=(e)=>`calc(${e}rem / 14)`,Sn=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${a(8)}; height: ${a(32)}; padding: 0 ${a(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${a(6)}; height: ${a(28)}; padding: 0 ${a(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${a(4)}; height: ${a(24)}; padding: 0 ${a(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${a(14)}; height: ${a(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${a(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${a(32)}; padding: 0 ${a(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${a(8)} ${a(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${a(34)}; padding-right: ${a(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${a(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${a(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${a(24)}; height: ${a(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${a(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${a(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${a(28)}; padding: 0 ${a(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${a(2)}; min-width: ${a(160)}; max-width: calc(100vw - ${a(16)}); max-height: min(${a(320)}, calc(100vh - ${a(16)})); overflow: auto; padding: ${a(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${a(2)} ${a(2)} ${a(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${a(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${a(8)}; width: 100%; padding: ${a(6)} ${a(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${a(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${a(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${a(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${a(14)}; height: ${a(14)}; margin-top: ${a(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${a(36)}; height: ${a(20)}; --oc-sdk-thumb-travel: ${a(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${a(2)}; left: ${a(2)}; width: ${a(16)}; height: ${a(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${a(2)}; padding: ${a(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${a(6)}; height: ${a(28)}; padding: 0 ${a(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${a(1)} ${a(6)}; font-size: ${a(11)}; font-weight: 500; line-height: ${a(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${a(8)}; width: 100%; padding: ${a(6)} ${a(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${a(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${a(16)} ${a(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${a(4)}; padding: ${a(40)} ${a(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${a(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${a(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${a(16)}; height: ${a(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${a(12)}; height: ${a(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${a(12)}; padding: ${a(8)} ${a(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${a(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${a(8)}; width: 100%; margin: ${a(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${a(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${a(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${a(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${a(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${a(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${a(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${a(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${a(36)}; height: ${a(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${a(44)}; }
  .oc-sdk-check { min-height: ${a(36)}; padding: ${a(8)} 0; }
}
`,Rr=`${En}
.oc-sdk { color: ${J}; font-family: ${_n}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${hr} }
.oc-sdk-mono { font-family: ${no}; }
.oc-sdk-muted { color: ${v}; }
${et("success")}${et("warning")}${et("error")}${et("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${le}; --oc-sdk-tone-text: ${oo}; }

.oc-sdk-btn { border-radius: ${so}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Ar}; }
.oc-sdk-btn[data-variant="default"] { color: ${oo}; background: ${L(le,10,de)}; border-color: ${L(le,12)}; ${mr} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${L(le,16,de)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${L(le,22,de)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${un}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${z}, ${z}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${fe}, ${fe}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Me}; ${ao} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${z}, ${z}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${fe}, ${fe}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${z}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${fe}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${U("status-error","red")}; color: ${ro}; background: ${L("var(--oc-sdk-tone)",7,de)}; border-color: ${L("var(--oc-sdk-tone)",12)}; ${mr} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${L("var(--oc-sdk-tone)",9,de)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${L("var(--oc-sdk-tone)",11,de)}; box-shadow: none; }

.oc-sdk-field-note { color: ${v}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${ro}; }
.oc-sdk-input { border-radius: ${so}; background: var(--oc-sdk-field-bg); color: ${Me}; ${io("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${v}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${z}, ${z}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${io(L(J,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${io(U("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${no}; }

.oc-sdk-search-icon { color: ${v}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${le}; }
.oc-sdk-search-clear { border-radius: ${Ar}; color: ${v}; }
.oc-sdk-search-clear:hover { background: ${z}; color: ${J}; }

.oc-sdk-trigger { border-radius: ${so}; background: var(--oc-sdk-raised-bg); color: ${Me}; ${ao} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${z}, ${z}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${fe}, ${fe}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${v}; }
.oc-sdk-trigger-chevron { color: ${v}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${Me}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${tt}; background-clip: padding-box; color: ${Me}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${z}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${eo}; color: ${to}; }
.oc-sdk-option-check { color: ${J}; }
.oc-sdk-option[data-destructive="true"] { color: ${ro}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${L(U("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${v}; }
.oc-sdk-popup-empty { color: ${v}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Te}; border-radius: 4px; color: ${J}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${L(J,60,Te)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Te}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${de}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${le}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${hr} }
.oc-sdk-check-desc { color: ${v}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${L(J,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${v}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${J}; }
.oc-sdk-tab[aria-selected="true"] { color: ${to}; background: ${eo}; border-color: ${Te}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Me}; background: var(--oc-sdk-raised-bg); ${ao} }
.oc-sdk-tab-count { color: ${v}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${L(J,6)}; color: ${v}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${L("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${z}; }
.oc-sdk-row[aria-selected="true"] { background: ${eo}; color: ${to}; }
.oc-sdk-row-lead { font-family: ${no}; color: ${v}; }
.oc-sdk-row-sub { color: ${v}; }
.oc-sdk-row-meta { color: ${v}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${v}; }

.oc-sdk-empty-body { color: ${v}; }

.oc-sdk-spinner { color: ${v}; }
.oc-sdk-spinner-ring { border-color: ${Te}; border-top-color: ${le}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${L("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${v}; }

.oc-sdk-separator { color: ${v}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${L(Te,40)}; }

.oc-sdk-progress-label { color: ${v}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${L(J,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${le}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${U("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${U("success-text","inherit")}; }

.oc-sdk-text a { color: ${oo}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${L(Te,60)}; }
`,X=`
${Rt}
${Sn}
${Rr}`;var gr="oc-sdk-ui-style";var H=(e)=>{let t=document.getElementById(gr);if(t instanceof HTMLStyleElement){if(t.textContent!==e)t.textContent=e;return}gt(document);let r=document.createElement("style");r.id=gr,r.textContent=e,document.head.appendChild(r)},P=(e,t)=>{let r=document.createElement(e);if(t)r.className=t;return r},ue=(e)=>{let t=P("button",e);return t.type="button",t},Q=(e,t)=>{let r=t??"";if(e.textContent!==r)e.textContent=r};var Tn=()=>{let e=document.createElement("span");return e.className="oc-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},Le=(e,t)=>{H(X);let r=t,s=ue("oc-sdk oc-sdk-btn"),c=Tn(),l=document.createElement("span");s.append(l),e.append(s);let d=()=>{if(s.dataset.variant=r.variant??"default",s.dataset.size=r.size??"default",s.disabled=Boolean(r.disabled)||Boolean(r.loading),s.dataset.loading=r.loading?"true":"false",s.setAttribute("aria-busy",r.loading?"true":"false"),r.loading&&c.parentNode!==s)s.prepend(c);else if(!r.loading&&c.parentNode===s)c.remove();Q(l,r.label)},E=()=>{if(r.disabled||r.loading)return;r.onClick()};return s.addEventListener("click",E),d(),{update:(i)=>{r={...r,...i},d()},dispose:()=>{s.removeEventListener("click",E),s.remove()}}};var it=(e,t)=>{H(X);let r=t,s=P("div","oc-sdk oc-sdk-banner"),c=P("div","oc-sdk-banner-text"),l=P("div","oc-sdk-banner-title"),d=P("div","oc-sdk-banner-body"),E=P("div","oc-sdk-banner-action");c.append(l,d),s.append(c,E),e.append(s);let i=null,O=()=>{if(s.dataset.tone=r.tone,s.setAttribute("role",r.tone==="error"||r.tone==="warning"?"alert":"status"),Q(l,r.title),Q(d,r.body),d.hidden=!r.body,E.hidden=!r.action,!r.action){i?.dispose(),i=null;return}let T={label:r.action.label,onClick:r.action.onClick};if(i)i.update(T);else i=Le(E,{...T,variant:"outline",size:"xs"})};return O(),{update:(T)=>{r={...r,...T},O()},dispose:()=>{i?.dispose(),i=null,s.remove()}}};function ke(e){let t=Number(e)||0;if(t>=1e9)return`${(t/1e9).toFixed(t>=10000000000?0:1)}B`;if(t>=1e6)return`${(t/1e6).toFixed(t>=1e8?0:1)}M`;if(t>=1e4){let r=Math.round(t/1000);return r>=1000?`${(t/1e6).toFixed(1)}M`:`${r}k`}if(t>=1000)return`${(t/1000).toFixed(1)}k`;return String(Math.round(t))}function lo(e,t=0){let s=((Number(e)||0)*100).toFixed(t);if(t>0)s=s.replace(/\.?0+$/,"");return`${s}%`}function Ce(e){let t=Number(e)||0;if(t<=0)return"—";if(t<1000)return`${Math.round(t)} ms`;return`${(t/1000).toFixed(t<1e4?1:0)} s`}function po(e){let t=Number(e);if(!Number.isFinite(t)||t<1000)return"";let r=Math.floor(t/1000);if(r<60)return`${r}s`;let s=Math.floor(r/60);if(s<60)return`${s}m ${String(r%60).padStart(2,"0")}s`;return`${Math.floor(s/60)}h ${String(s%60).padStart(2,"0")}m`}function xr(e,t){if(!(t>0))return 0;let r=Math.max(0,e);if(r<=t)return r/t*0.76;return 0.76+0.24*(1-1/(1+(r-t)/t*2))}function uo(e,t,r,s=160,c=0.4){let l=1-Math.exp(-Math.max(0,r)/s),d=e+(t-e)*l;return Math.abs(t-d)<c?t:d}function Ir(){let e=new Map,t=null,r=null,s=null;return(c,l,d=!1)=>{if(!c.length)return e.clear(),t=r=s=null,[];let E=t===null?0:Math.min(200,Math.max(0,l-t)),i=new Map,O=s,T=c.map((x)=>{let h=Number.isFinite(x.v)?Math.min(1,Math.max(0,x.v)):0,I=e.get(x.t)??(r!==null&&x.t>r?O??h:h),k=d?h:uo(I,h,E,160,0.0001);return i.set(x.t,k),O=k,{t:x.t,v:k}});return e=i,t=l,r=c.at(-1).t,s=T.at(-1).v,T}}function br(e,t,r=100){let s=Math.max(1,...t);if(!Number.isFinite(e)||e<=0)return s;if(s>=e)return s;return e+(s-e)*(1-0.94**(Math.max(0,r)/100))}function Mr(e){let t=e.series;if(!t||!Array.isArray(t.v))return[];let r=t.step>0?t.step:250,s=Array.isArray(t.d)&&t.d.length===t.v.length?t.d:null;return t.v.map((c,l)=>({t:t.t0+(s?s[l]:l*r),v:c}))}function kr(e){let t=Array.isArray(e)?e:[],r=(i)=>i.toFixed(1);if(t.length===0)return"";if(t.length===1)return`M ${r(t[0].x)},${r(t[0].y)}`;let s=t.length,c=[],l=[];for(let i=0;i<s-1;i+=1)c[i]=t[i+1].x-t[i].x,l[i]=(t[i+1].y-t[i].y)/c[i];let d=Array(s);d[0]=l[0],d[s-1]=l[s-2];for(let i=1;i<s-1;i+=1)d[i]=l[i-1]*l[i]<=0?0:(l[i-1]+l[i])/2;for(let i=0;i<s-1;i+=1)if(l[i]===0)d[i]=0,d[i+1]=0;else{let O=d[i]/l[i],T=d[i+1]/l[i],x=O*O+T*T;if(x>9){let h=3/Math.sqrt(x);d[i]=h*O*l[i],d[i+1]=h*T*l[i]}}let E=`M ${r(t[0].x)},${r(t[0].y)}`;for(let i=0;i<s-1;i+=1){let O=t[i].x,T=t[i].y,x=t[i+1].x,h=t[i+1].y,I=O+c[i]/3,k=T+d[i]*c[i]/3,V=x-c[i]/3,F=h-d[i+1]*c[i]/3;E+=` C ${r(I)},${r(k)} ${r(V)},${r(F)} ${r(x)},${r(h)}`}return E}function Cr(e,t,r,s){return e||r-t>=s}var G=(e,t,r)=>{let s=document.createElement(e);if(t)s.className=t;if(r!==void 0)s.textContent=r;return s};var yr=[{key:"input",label:"In",share:"prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included, and their share of the prompt"},{key:"output",label:"Out",share:"generated",hint:"tokens written in the answers, subagents included, and their share of the generated tokens"},{key:"reasoning",label:"Think",share:"generated",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}],On={streaming:"streaming",tool:"tool","waiting-permission":"waiting","waiting-question":"waiting",failed:"error",idle:"idle"},_o=(e)=>On[e]??"idle";function Ur(e){let t=new Map;e.textContent="";for(let r of yr){let s=G("div",["cell",r.top?"cell-top":""].filter(Boolean).join(" ")),c=G("span","cell-label",r.label),l=G("span","cell-value","0"),d=G("i","cell-share","");l.append(d),s.append(c,l),s.title=r.hint,e.append(s),t.set(r.key,{value:l,share:d})}return t}function Eo(e,t){let r=t.totals??{},s=r.prompt||0,c=r.generated||0;for(let l of yr){let d=e.get(l.key);if(!d)continue;let E=r[l.key]??0;if(l.key==="ttft"){d.value.firstChild.textContent=t.live?.ttftMs>0?Ce(t.live.ttftMs):"—",d.share.textContent="";continue}if(l.key==="cacheHitRate"){d.value.firstChild.textContent=s>0?lo(E,2):"—",d.share.textContent="";continue}if(d.value.firstChild.textContent=ke(E),l.key==="cacheRead"){d.share.textContent=r.cacheWrite>0?`write ${ke(r.cacheWrite)}`:"";continue}let i=l.share==="prompt"?s:l.share==="generated"?c:0;d.share.textContent=i>0?lo(E/i,1):""}}function at(e){let t=Number(e);if(!Number.isFinite(t)||t<20)return"slow";if(t<50)return"steady";if(t<90)return"fast";if(t<=150)return"blazing";return"ultra"}var Nr=`.gauge-readings {
  font-size: 12px;
  line-height: 1.45;
}
.gauge-readings[hidden], .gauge-readings [hidden] { display: none; }
.gauge-readings summary {
  display: flex;
  align-items: center;
  gap: .5rem;
  list-style: none;
  color: var(--oc-muted);
  cursor: pointer;
  transition: color var(--gauge-time) ease;
}
.gauge-readings summary:active { color: var(--oc-fg); }
.gauge-readings summary::-webkit-details-marker { display: none; }
.gauge-readings summary::before {
  content: '';
  width: .36rem;
  height: .36rem;
  flex: none;
  margin-inline: .1rem .04rem;
  border: solid currentColor;
  border-width: 1.5px 1.5px 0 0;
  transform: rotate(45deg);
  transition: transform var(--gauge-time) var(--gauge-ease);
}
.gauge-readings[open] summary::before { transform: rotate(135deg); }
@supports (interpolate-size: allow-keywords) and selector(details::details-content) {
  .gauge-readings { interpolate-size: allow-keywords; }
  .gauge-readings::details-content {
    block-size: 0;
    overflow: hidden;
    opacity: 0;
    transition: block-size var(--gauge-time) var(--gauge-ease), opacity var(--gauge-time) ease,
      content-visibility var(--gauge-time) allow-discrete;
  }
  .gauge-readings[open]::details-content { block-size: auto; opacity: 1; }
}
.gauge-readings summary:focus-visible { outline: 2px solid var(--oc-primary); outline-offset: 2px; }
.gauge-readings summary[data-pressure="warning"] { color: var(--oc-warning); }
.gauge-readings summary[data-pressure="critical"] { color: var(--oc-error); }
.gauge-readings dl {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 5px 12px;
  margin: 8px 0 2px;
}
.gauge-readings dt { color: var(--oc-muted); }
.gauge-readings dd { margin: 0; overflow-wrap: anywhere; font-variant-numeric: tabular-nums; }
@media (pointer: coarse) {
  .gauge-readings summary, .meter .chip, .meter .sub-detail { min-height: 44px; }
}
[data-pointer="coarse"] :is(.gauge-readings summary, .meter .chip, .meter .sub-detail) { min-height: 44px; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { transition: none !important; animation: none !important; }
  .gauge-readings::details-content { transition: none !important; }
}
.mini, .meter {
  --gauge-time: 200ms;
  --gauge-ease: cubic-bezier(.2, .7, .2, 1);
}
.dot {
  display: inline-block;
  flex: 0 0 7px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--oc-muted);
  opacity: .45;
  transition: background-color var(--gauge-time) ease, opacity var(--gauge-time) ease;
}
.dot[data-state="streaming"] { background: var(--oc-primary); opacity: 1; }
.dot:is([data-state="tool"], [data-state="waiting"]) { background: var(--oc-warning); opacity: 1; }
.dot[data-state="error"] { background: var(--oc-error); opacity: 1; }
.speed [data-tier="steady"] { color: var(--oc-fg); }
.speed [data-tier="fast"] { color: var(--oc-primary); }
.speed :is([data-tier="blazing"], [data-tier="ultra"]) { color: var(--oc-primary-text, var(--oc-primary)); }
.speed :is(.tps, .tps-value):not([data-tier]) { color: var(--oc-muted); }
.mini .gauge-track { max-width: 6.5rem; }
.gauge-track, .gauge-capacity, .gauge-receipt {
  display: flex;
  overflow: hidden;
  border-radius: 4px;
  background: var(--oc-subtle, var(--oc-border));
  height: 4px;
}
.gauge-track {
  width: min(8.5rem, 100%);
  height: 0;
  opacity: 0;
  transition: height var(--gauge-time) var(--gauge-ease), opacity var(--gauge-time) ease;
}
.gauge-track[data-visible="true"] { height: 3px; opacity: 1; }
.gauge-track i, .gauge-capacity i, .gauge-receipt i { display: block; height: 100%; background: var(--oc-primary); }
.gauge-track i, .gauge-capacity i {
  width: 100%; transform-origin: left; transition: transform var(--gauge-time) var(--gauge-ease);
}
.gauge-track i { background: var(--oc-muted); }
.gauge-capacity, .gauge-receipt { margin: 5px 0 2px; }
.gauge-receipt i { transition: width var(--gauge-time) var(--gauge-ease); }
.gauge-receipt .read { opacity: .6; }
.gauge-receipt .wait { opacity: .25; }
.gauge-receipt .tool { opacity: .45; }
.gauge-capacity[data-pressure="warning"] i { background: var(--oc-warning); }
.gauge-capacity[data-pressure="critical"] i { background: var(--oc-error); }
`;var So=["read","wait","write","tool"],vr=(e,t)=>t==="read"?e.readMs:t==="wait"?e.waitMs:t==="write"?e.writeMs:e.toolMs;var Lr=(e)=>{let t=e;if(!t||typeof t!=="object")return null;if(![t.totalMs,t.readMs,t.waitMs,t.writeMs,t.toolMs].every((c)=>typeof c==="number"&&Number.isFinite(c)&&c>=0))return null;let s=t;if(s.totalMs<=0||Math.abs(s.readMs+s.waitMs+s.writeMs+s.toolMs-s.totalMs)>1)return null;return s};var wr=(e)=>{let t=e.trim();if(!t)return"";let s=(t.split(":")[0]??"").toLowerCase();return s.endsWith("-gguf")?s.slice(0,-5):s},Pr=(e,t)=>{let r=wr(e),s=wr(t);if(!r||!s)return!1;if(r===s)return!0;return r.endsWith(`/${s}`)||s.endsWith(`/${r}`)};var ct=(e)=>e<60000?Ce(e):po(e),To=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:null;function gn(e){if(!(e?.total>0))return"";let t=Math.min(100,Math.max(0,Math.round(100*e.processed/e.total)));return`${e.kind==="compaction"?"Compacting":"Reading prompt"} · ${t}%`}var _e=window.matchMedia("(prefers-reduced-motion: reduce)");function Gr(e,t,r=e){let s=G("i");t.append(s);let c=null,l=null;return _e.addEventListener("change",()=>{if(_e.matches)l?.cancel()}),(d)=>{let E=d?.gauge?.prompt,i=d?.gauge?.render,O=gn(E),T=i&&d.status==="idle"&&!O,x=O||(T?`ComfyUI · ${Xr(i,d.generatedAt)}`:""),h=d?.status??null;if(O)h=E.kind;else if(T)h="render";else if(h==="idle"&&d.gauge?.engineTps>0)h="engine";let I=null;if(O)I=E.processed/E.total;else if(T&&i.step?.max>0)I=i.step.value/i.step.max;if(t.dataset.visible=String(I!==null),I!==null)s.style.transform=`scaleX(${Math.min(1,Math.max(0,I))})`;if(h!==c){if(l?.cancel(),h&&c&&!_e.matches)l=(h==="engine"?r:e).animate([{opacity:0.2},{opacity:1}],{duration:200,easing:"cubic-bezier(.2,.7,.2,1)"});c=h}return x}}function Dr(e,t){return e?.state==="saved"&&e.endedAt>0&&t-e.endedAt>=60000?e.endedAt:null}function $r(e,t,r,s,c){let l=[];for(let[E,i]of t??[]){if(i<=r||E>=s)continue;let O=(T)=>((T-r)*c/(s-r)).toFixed(1);l.push(`M${O(Math.max(r,E))},2H${O(Math.min(s,i))}`)}let d=l.join(" ");if(e.getAttribute("d")!==d)e.setAttribute("d",d)}function Xr(e,t){if(e.state==="queued")return`${e.queued} queued`;let r=e.startedAt?po(t-e.startedAt):"";return[e.step?`Step ${e.step.value} / ${e.step.max}`:"Running",r,e.queued?`${e.queued} queued`:""].filter(Boolean).join(" · ")}function Hr(e){document.head.append(G("style","",Nr));let t=G("summary","","Engine & machine"),r=G("dl");e.append(t,r);let s=new Map,c=G("span","gauge-receipt");c.setAttribute("aria-hidden","true");let l=So.map((O)=>{let T=G("i",O);return c.append(T),T}),d=G("span","gauge-capacity"),E=G("i");d.setAttribute("aria-hidden","true"),d.append(E);function i(O,T,x){let h=s.get(O);if(!h){if(h=[G("dt","",O),G("dd"),G("span")],h[1].append(h[2]),x)h[1].append(x);r.append(h[0],h[1]),s.set(O,h)}if(h[0].hidden=h[1].hidden=!T,T&&h[2].textContent!==T)h[2].textContent=T}return(O)=>{let T=O?.gauge,x=T?.prompt,h=T?.lastTurn,I=Lr(h?.split),k=T?.mac,V=T?.render,F=T?.model,re=T?.engineTps,K=k?.pressure,Z=K==="warning"||K==="critical"?`Engine & machine · memory ${K}`:"Engine & machine";if(t.textContent!==Z)t.textContent=Z;t.dataset.pressure=K??"";let pe=x?.processed>0&&x.timeMs>0?(x.total-x.processed)*x.timeMs/x.processed:0;if(i("Prompt",x&&`${ke(x.processed)} / ${ke(x.total)} tokens${pe>0?` · ~${ct(pe)} left`:""}`),i("Engine speed",re>0?`${re.toFixed(1)} t/s · last ${O.live?.lastStep?.sub?"subagent ":""}step`:null),i("Last reply",I&&[ct(I.totalMs),...[["reading",I.readMs],["waiting",I.waitMs],["writing",I.writeMs],["tools",I.toolMs]].filter(([,W])=>W>0).map(([W,ne])=>`${ct(ne)} ${W}`)].join(" · "),c),I)So.forEach((W,ne)=>{l[ne].style.width=`${vr(I,W)*100/I.totalMs}%`});i("Waiting on you",h?.askMs>0&&ct(h.askMs));let ee=T?.chatModel,Oe=ee&&F&&Pr(ee.id??ee.name??"",F.id??F.name??"");if(i("Chat model",ee&&[ee.name,Oe&&F.quant].filter(Boolean).join(" · ")),i("Loaded locally",!Oe&&F&&[F.name,F.quant].filter(Boolean).join(" · ")),i("Mac memory",k&&[[To(k.usedBytes),To(k.totalBytes)].filter(Boolean).join(" / "),K&&`${K} pressure`,Number.isFinite(k.swapUsedBytes)&&`${To(k.swapUsedBytes)} swap`].filter(Boolean).join(" · "),d),d.hidden=!(Number.isFinite(k?.usedBytes)&&k.totalBytes>0),d.dataset.pressure=K??"",!d.hidden)E.style.transform=`scaleX(${Math.min(1,k.usedBytes/k.totalBytes)})`;if(i("ComfyUI",V&&Xr(V,O.generatedAt)),e.hidden=![...s.values()].some(([W])=>!W.hidden),!T)e.open=!1}}var Tt=qt(),fo=document.querySelector("#root");if(!fo)throw Error("Missing #root");var Vr=500,xn=200,he=null,Br="",dt=null,pt=!1,Ao=!1,ae=null,me=null,m=null,Ae=null,Oo=new Map,Et=0,Ee=0,lt=0,Kr=0,ut=1,Fr=-1/0,_t=null,se=null,In=Ir(),ho=-1,Pe=0,ye=0,Se=-1,ft=!1,mo="";function bn(e){if(!Ae?.ok)return;ye=_e.matches?Pe:uo(ye,Pe,e);let t=Math.round(ye);if(t!==Se)Se=t,m.tps.textContent=String(t);Wr()}function Wr(){let e=m&&ft&&Se>=0?at(Se):"";if(e===mo)return;if(mo=e,e)m.tps.dataset.tier=e;else delete m.tps.dataset.tier}function Mn(e){return(e.generatedAt||Date.now())+Math.min(1500,performance.now()-Kr)}function ie(){let e=m?.app?m.app.scrollHeight:0,t=ae?ae.scrollHeight:0,r=Math.ceil(e+t)+6,s=Math.max(24,r);if(s===lt)return;lt=s,Tt.setHeight(s).catch((c)=>{if(lt===s)lt=0;console.warn("gauge: setHeight was refused",c)})}function kn(){ae=G("div","notice"),fo.append(ae);let e=G("div","mini");e.innerHTML=`
    <div class="line">
      <span class="dot"></span>
      <div class="speed">
        <span class="speed-value" title="the session and every streaming subagent, added together"><b class="tps">0</b><span class="unit">t/s</span></span>
        <span class="last"><span class="last-rate"></span><span class="last-rest"></span></span>
        <span class="gauge-track" aria-hidden="true"></span>
      </div>
      <svg class="spark" data-chart="spark" height="30" aria-hidden="true"></svg>
    </div>
    <div class="grid totals-grid"></div>
    <details class="gauge-readings" hidden></details>
  `,fo.append(e);let t=e.querySelector("details");return t.addEventListener("toggle",ie),{app:e,activity:Gr(e.querySelector(".last"),e.querySelector(".gauge-track")),readings:Hr(t),dot:e.querySelector(".dot"),tps:e.querySelector(".tps"),lastRate:e.querySelector(".last-rate"),lastRest:e.querySelector(".last-rest"),spark:e.querySelector('[data-chart="spark"]'),grid:e.querySelector(".grid")}}function St(e){let t=m.spark,r=Math.max(60,t.clientWidth||120),s=30;if(t.setAttribute("viewBox",`0 0 ${r} 30`),!se)t.innerHTML='<defs><linearGradient id="tm-spark-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--oc-primary)" stop-opacity="0.4" /><stop offset="100%" stop-color="var(--oc-primary)" stop-opacity="0" /></linearGradient></defs><path data-role="prompt-time" fill="none" stroke="var(--oc-muted)" stroke-width="3" opacity="0.55"><title>Reading prompt</title></path><line data-role="spark-baseline" x1="0" y1="29" y2="29" stroke="var(--oc-primary)" stroke-width="1.2" opacity="0.4" /><path data-role="spark-fill" fill="url(#tm-spark-fill)" /><path data-role="spark-line" fill="none" stroke="var(--oc-primary)" stroke-width="1.3" stroke-linejoin="round" />',se={prompt:t.querySelector('[data-role="prompt-time"]'),baseline:t.querySelector('[data-role="spark-baseline"]'),fill:t.querySelector('[data-role="spark-fill"]'),line:t.querySelector('[data-role="spark-line"]')};let c=Array.isArray(e.points)?e.points:[],l=Dr(e.recording,e.generatedAt)??Mn(e),d=l-60000;$r(se.prompt,e.gauge?.bands,d,l,r);let E=c.filter((D)=>D.t>=d&&D.t<=l),i=E.map((D)=>D.v).sort((D,Z)=>D-Z),O=i.length?i[Math.min(i.length-1,Math.floor(i.length*0.92))]:0,T=performance.now(),x=_t===null?100:Math.min(200,Math.max(0,T-_t));_t=T,ut=br(ut,[O*1.15,1],x);let h=Math.max(ut,1),I=0,k=In(E.map((D,Z)=>(I=Z===0?D.v:I+(D.v-I)*0.3,{t:D.t,v:xr(I,h)})),T,_e.matches);if(k.length&&E.at(-1).v===0)k.at(-1).v=0;if(E.length<2){se.baseline.setAttribute("x2",r),se.baseline.setAttribute("visibility","visible"),se.line.removeAttribute("d"),se.fill.removeAttribute("d");return}se.baseline.setAttribute("visibility","hidden");let V=k.map((D)=>({x:(D.t-d)/60000*r,y:29-D.v*27})),F=kr(V),re=V[0],K=V[V.length-1];se.fill.setAttribute("d",`${F} L ${K.x.toFixed(1)},30 L ${re.x.toFixed(1)},30 Z`),se.line.setAttribute("d",F)}function jr(){if(me?.dispose(),me=null,ae)ae.textContent=""}function Cn(e){if(e.ok===!1){if(!me)me=it(ae,{tone:"warning",title:"Gauge is not reading OpenCode",body:e.error||"Allow the extension in Settings → Extensions."});ie(),requestAnimationFrame(ie);return}jr(),Eo(Oo,e),m.readings(e);let t=e.status==="streaming";m.dot.dataset.state=_o(e.status);let r=(e.live?.charsPerSecond??0)<5;if(Pe=t?e.live?.tps??0:0,Se===-1||_e.matches)ye=Pe,Se=Math.round(ye),m.tps.textContent=String(Se);let s=t&&r;ft=t&&!r,m.tps.classList.toggle("quiet",s),Wr();let c=e.live?.lastStep,l=c?.sub?" · sub":"",d=m.activity(e),E=e.gauge?.engineTps;if(d)m.lastRate.textContent="",delete m.lastRate.dataset.tier,m.lastRest.textContent=d;else if(e.status==="tool"||e.status.startsWith("waiting-")||e.status==="failed"){let i={tool:e.live?.subagent?"subagent tool":"running a tool","waiting-permission":"waiting for permission","waiting-question":"waiting for an answer",failed:"last turn failed"};m.lastRate.textContent="",delete m.lastRate.dataset.tier,m.lastRest.textContent=i[e.status]}else if(E>0)m.lastRate.textContent=`${E.toFixed(1)} t/s`,m.lastRate.dataset.tier=at(Math.round(E)),m.lastRest.textContent=` · engine${l}`;else if(Number.isFinite(c?.tps))m.lastRate.textContent=`last ${Math.round(c.tps)} t/s`,m.lastRate.dataset.tier=at(Math.round(c.tps)),m.lastRest.textContent=l;else m.lastRate.textContent="",delete m.lastRate.dataset.tier,m.lastRest.textContent=c?`last step ${Ce(c.ms)} · too short to rate${l}`:"no finished step yet";St(e),ie()}async function zr(){if(!he||pt||document.hidden)return;let e=he,t=Ee;pt=!0;try{let r=await Tt.serviceRequest({method:"GET",path:"/state",query:{session:e,steps:String(ho),surface:"status",model:Br}});if(t!==Ee)return;let s=JSON.parse(r.body);if(typeof s.stepsSeq==="number")ho=s.stepsSeq;s.points=Mr(s),Ae=s,Kr=performance.now(),Et=0,Cn(s)}catch(r){if(t!==Ee)return;Et+=1;let s=r instanceof _?r.code:"";if(!me)me=it(ae,{tone:"warning",title:"Gauge is not running",body:s==="SERVICE_FAILED"?`The local service stopped: ${r instanceof Error?r.message:String(r)}`:"Open Settings → Extensions → Gauge and allow the local service."}),ie(),requestAnimationFrame(ie)}finally{if(t===Ee)pt=!1}}function Yr(){if(Ee+=1,pt=!1,dt)clearTimeout(dt);dt=null}function yn(){if(Yr(),!he)return;let e=Ee,t=async()=>{if(e!==Ee)return;if(await zr(),e!==Ee||!he)return;let r=Et>0?Math.min(5000,Vr*2**Math.min(4,Et)):Vr;dt=setTimeout(()=>void t(),r)};t()}Tt.onReady((e)=>{if(Zt(e,document.documentElement),document.documentElement.dataset.pointer=e.device?.pointer??"",!Ao){Ao=!0,m=kn(),Oo=Ur(m.grid);let t=new ResizeObserver(()=>{if(Ae)St(Ae);ie()});t.observe(m.spark),t.observe(m.app);let r=0,s=(c)=>{requestAnimationFrame(s);let l=r?Math.min(200,c-r):16;if(r=c,!document.hidden){bn(l);let d=performance.now();if(Ae&&!_e.matches&&Cr(ft,Fr,d,xn))Fr=d,St(Ae)}};requestAnimationFrame(s),ie()}});Tt.onSession((e)=>{if(!Ao)return;let t=e?.id??null;if(Br=typeof e?.model==="string"?e.model:"",t===he&&(t||ae.childNodes.length))return;if(Pe=0,ye=0,Se=-1,ft=!1,mo="",ut=1,_t=null,m.tps.textContent="0",delete m.tps.dataset.tier,m.lastRate.textContent="",m.lastRest.textContent="no finished step yet",delete m.lastRate.dataset.tier,m.dot.dataset.state=_o("idle"),ho=-1,he=t,Ae=null,jr(),Eo(Oo,{}),m.readings(null),m.activity(null),St({points:[]}),ie(),!he){if(Yr(),m.app.style.display="none",!me)ae.replaceChildren(G("span","empty-note","Open a chat to read its usage."));ie();return}m.app.style.display="",yn()});document.addEventListener("visibilitychange",()=>{if(!document.hidden)zr()});})();
