(()=>{var D="openchamber.sdk",H=1;var Go=`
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
`;function Dn(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let r=new WeakMap;e.addEventListener("scroll",(n)=>{let i=n.target===e?t:n.target;if(!(i instanceof Element))return;if(!i.hasAttribute("data-oc-scrolling"))i.setAttribute("data-oc-scrolling","");let c=r.get(i);if(c!==void 0)clearTimeout(c);r.set(i,setTimeout(()=>{r.delete(i),i.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var ls=`(${Dn.toString()})(document);`;var Do=128,$o=65536;var so=128;var io=65536;var Ho=8000,Xo=192000,Vo=120000;var $n=(e)=>{let t=[],r=0,n=0;return{push:(i)=>{t.push(i),n+=i.length;while(n-r>e&&t.length>1){let c=t.shift();n-=c?.length??0,r=0}},pull:(i)=>{let c=0;while(c<i.length&&t.length>0){let a=t[0],u=Math.min(i.length-c,a.length-r);if(i.set(a.subarray(r,r+u),c),c+=u,r+=u,r>=a.length)t.shift(),n-=a.length,r=0}i.fill(0,c)},clear:()=>{t.length=0,r=0,n=0},get size(){return n-r}}};var Fn=/^[a-z][a-z0-9-]{0,39}$/;var Hn=(e)=>Object(e)===e&&!Array.isArray(e),Fo=(e,t)=>Object.keys(e).every((r)=>t.includes(r)),Xn=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Vn=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Bn=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let r of e){if(!Hn(r)||!Fn.test(r.id)||!Xn(r.label))return!1;if(r.disabled!==void 0&&r.disabled!==!0&&r.disabled!==!1)return!1;if(t.has(r.id))return!1;if(t.add(r.id),r.kind==="button"){if(!Fo(r,["kind","id","label","disabled"]))return!1;continue}if(r.kind!=="select"||!Fo(r,["kind","id","label","value","options","disabled"]))return!1;if(!Vn(r.value)||!Array.isArray(r.options)||r.options.length<1||r.options.length>16)return!1;let n=new Set;for(let i of r.options){if(!Hn(i)||!Fo(i,["value","label"])||!Vn(i.value)||!Xn(i.label)||n.has(i.value))return!1;n.add(i.value)}if(!n.has(r.value))return!1}return!0};var Wn=["{id}","{segment}","{segments+}"];var ii=new Set(Wn);var Kn=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var ui=new Set(Kn);var ao=20000000,co=256;var Bo=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,zn=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let r=0;r<e.bytes.byteLength;r+=1)if(e.bytes[r]!==t.bytes[r])return!1;return!0};var jn=/^[A-Za-z0-9_-]{1,80}$/;var Yn=["left","right","top","bottom"];var Jn=(e,t=0,r={remaining:16000})=>{if(--r.remaining<0||t>=32)return!1;if(e===null)return!0;let n=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let i of n)if(!Jn(i,t+1,r))return!1;return!0},Wo=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(Wo);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(Wo)}return String(e)===e||Number.isFinite(e)},Ko=(e)=>{try{if(String(e.id)!==e.id||!jn.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Yn.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Jn(e.data)||!Wo(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Qn=/^[0-9a-f]{7,64}$/i,qn=(e)=>Qn.test(e),zo=255,Zn=(e,t,r)=>({openSurface:(n,i)=>e({channel:D,v:H,type:"open-surface",id:t(),payload:i===void 0?{surfaceId:n}:{surfaceId:n,options:i}}),openCommit:(n)=>qn(n)?e({channel:D,v:H,type:"open-commit",id:t(),payload:{sha:n}}):r("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:n})=>{let i=n.trim();if(!i||i.length>zo)return r(`Base must contain 1 to ${zo} characters.`);return e({channel:D,v:H,type:"open-walkthrough",id:t(),payload:{base:i}})}});var Yo=2000;var tr=["file","directory","other","missing"],Jo=(e)=>Boolean(e&&"sessionId"in e),Qo=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var lo=500,uo=32000,or=16000,nr=128,rr=200,po=2000,sr=16000,ir=80,ar=200,cr=16000;var lr=2000;var qo=20000,_o=1024,Eo=2000000;var fo=64000,So=8000,Zo=4000;var en=960000;var dr=999,ur=1e4,Ft=500,pr=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],_r=["stopped","starting","ready","failed"],ms=new Set(pr),Er=(e)=>ms.has(e),fr=(e)=>e&&Er(e)?e:"HOST_REJECTED",Ct=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(Ct);if(Object(e)===e)return Object.values(e).every(Ct);return!1},Sr=(e)=>Ct(e)&&JSON.stringify(e).length<=cr,er=(e)=>e?.trim().slice(0,ar)??"",Rt=(e)=>{let t=e.id.trim().slice(0,nr),r=e.title.trim().slice(0,rr),n=e.url.trim().slice(0,po),i=e.text?.trim().slice(0,sr),c=e.author?.trim().slice(0,ir),a=e.kind==="pull"?"pull":"issue",u={providerId:e.providerId.trim(),id:t,title:r||t,url:n,kind:a};if(i)u.text=i;if(c)u.author=c;if(a==="pull"){let R=er(e.branches?.head),I=er(e.branches?.base);if(R&&I)u.branches={head:R,base:I}}if(Sr(e.data))u.data=e.data;return u},tn=(e)=>{let t=Rt(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},on=(e)=>{let t={text:e.text.trim().slice(0,or)};if(e.send)t.send=!0;return t},nn=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(dr,Math.max(0,Math.round(e)))},rn=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(ur,Math.max(0,Math.ceil(e)))};var vt=(e)=>e.length>0&&e.length<=_o&&!e.includes("\x00")&&!e.includes("\\");var Bt=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>lr)return!1;return!e.split("/").some((r)=>r==="."||r==="..")},gs=new Set(_r),sn=(e)=>Boolean(e&&"status"in e&&gs.has(String(e.status))&&!("body"in e)),an=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),cn=(e)=>Boolean(e&&"written"in e&&e.written===!0),ln=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),As=new Set(tr),dn=(e)=>Boolean(e&&"kind"in e&&"size"in e&&As.has(String(e.kind))&&Number.isFinite(e.size)),un=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Os=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),Rs=(e)=>Object(e)===e?e:null,jo=(e)=>String(e)===e&&e.length>0,bs=(e)=>{if(!jo(e.id))return null;if(e.ok===!0){let t={channel:D,v:H,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&jo(e.error))return{channel:D,v:H,type:"result",id:e.id,ok:!1,error:e.error,code:fr(jo(e.code)?e.code:void 0)};return null},pn=(e)=>{let t=Rs(e);if(!t||t.channel!==D||t.v!==H)return null;if(t.type==="result")return bs(t);if(!Os.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var Tr=(e,t,r,n)=>{let i={channel:D,v:H},c=(u)=>u!==void 0&&(!u.trim()||u.length>1024),a=()=>r("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(u)=>{if(c(u.sessionId))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(u.sessionId!==void 0&&!n())return a();return e({...i,type:"session-link",id:t(),payload:{...Rt(u),sessionId:u.sessionId}})},sessionUnlink:({url:u,sessionId:R})=>{if(c(R))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!n())return a();let I=u.trim().slice(0,po);if(!I)return r("BAD_PATH","A link URL is required.");return e({...i,type:"session-unlink",id:t(),payload:{url:I,sessionId:R}})}}};var _n=67108864,hr=300000,To=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),mr=(e)=>Boolean(e&&"status"in e&&"bytes"in e&&Number.isInteger(e.status)&&e.bytes instanceof Uint8Array),gr=(e,t,r,n,i)=>{async function c(a){if(!Bt(a.path))return n();let u=a.responseType==="bytes",R=a.bytes!==void 0||u;if(R&&!i())return r("UNSUPPORTED","This OpenChamber cannot move bytes between a panel and its service.");if(a.bytes!==void 0){if(!(a.bytes instanceof Uint8Array)||a.body!==void 0||a.method==="GET")return r("HOST_REJECTED","Send bytes as a Uint8Array, without a body, on a method other than GET.");if(a.bytes.byteLength>_n)return r("FILE_TOO_LARGE",`Bytes are over ${_n}.`)}let I={channel:D,v:H,type:"service-request",id:t(),payload:a},m=await(R?e(I,hr):e(I));if(u){if(mr(m))return m}else if(To(m))return m;return r("HOST_REJECTED","Host service request result was empty.")}return c};var Ar=(e)=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let r=String(t.mime),n=String(t.dataUrl),i=t.background===null?null:String(t.background);return r===t.mime&&r.length>0&&n===t.dataUrl&&n.startsWith("data:")&&(i===null||i===t.background)}if(t.kind==="symbol"){let r=String(t.symbol),n=t.color===null?null:String(t.color);return r===t.symbol&&r.length>0&&(n===null||n===t.color)}return!1};var Or=(e,t,r,n)=>{let i={channel:D,v:H},c=async(a)=>{if(a.kind!=="projects")r(a.projectId);let u=await e({...i,type:"workspace-read",id:t(),payload:a});if(!u||!("kind"in u)||!("state"in u)||u.kind!==a.kind)return n("Host did not return workspace data.");return u};return{listProjects:async()=>{let a=await c({kind:"projects"});if(a.kind!=="projects")return n("Expected projects.");return a},getProjectIcon:async(a)=>{r(a);let u=await e({...i,type:"project-icon",id:t(),payload:{projectId:a}});if(!Ar(u))return n("Host did not return a project icon.");return u},listWorktrees:async(a)=>{let u=await c({kind:"worktrees",projectId:a});if(u.kind!=="worktrees")return n("Expected worktrees.");return u},listSessions:async(a)=>{let u=await c({kind:"sessions",projectId:a});if(u.kind!=="sessions")return n("Expected sessions.");return u}}};var Rr=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),xs=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class x extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var br=()=>Promise.reject(new x("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),ho=()=>Promise.reject(new x("BAD_PATH",`File path must be 1 to ${_o} characters without NUL or backslash.`)),mo=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new x("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},N=(e)=>(e.value+=1,`oc-${e.value}`),En=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new x("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let r=e.acceptSource??((o)=>o===t.parent),n=e.requestTimeoutMs??qo,i=new Set,c=new Set,a=new Set,u=new Set,R=new Set,I=new Set,m=new Set,G=new Set,w=new Set,le=new Set,f=new Set,F=new Set,ne=[],me=null,S=null,q=new Set,Z=new Set,de=null,B=null,y=!1,te=new Map,j=new Map,se=new Map,Y=!1,g={value:0},A=null,ue=null,xe=!1,ae=!1,He=null,J=null,Xe=(o)=>{if(!o)return null;return{sessionId:o.id,phase:o.busy?"started":"completed"}},X=(o)=>{t.parent.postMessage(o,"*")},Ke=()=>{if(Y||t.parent===t||F.size===0||A?.features?.lateGenerateResults!==!0)return;X({channel:D,v:H,type:"generate-late-listen"})},oe=(o,s)=>{for(let p of o)try{p(s)}catch(T){console.error(T)}},ye=(o)=>{if(!(o instanceof MessageEvent))return;if(!r(o.source))return;let s=pn(o.data);if(!s)return;if(s.type==="workspace"){let T=j.get(s.payload.subscriptionId);if(T)oe([T],s.payload.snapshot);return}if(s.type==="shells"){let T=se.get(s.payload.subscriptionId);if(T)oe([T],s.payload.snapshot);return}if(s.type==="microphone-audio"){J?.queue.push(s.payload.samples);return}if(s.type==="microphone-ended"){let T=J;if(!T)return;J=null,T.release(),oe(T.endedListeners,s.payload.reason);return}if(s.type==="ready"){if(A=s.payload,ue=Xe(s.payload.session),oe(i,s.payload),oe(c,s.payload.directory),oe(a,s.payload.session),ue)oe(u,ue);if(oe(R,s.payload.connection),oe(I,s.payload.settings),oe(m,s.payload.item),s.payload.block)oe(G,s.payload.block);Ke();return}if(s.type==="service-event"){oe(w,s.payload);return}if(s.type==="generate-late"){if(F.size===0)ne.push(s.payload);else oe(F,s.payload);return}if(s.type==="directory"){if(A)A={...A,directory:s.payload.directory};oe(c,s.payload.directory);return}if(s.type==="session"){if(A)A={...A,session:s.payload.session};if(!s.payload.session)ue=null;else if(ue?.sessionId!==s.payload.session.id)ue=Xe(s.payload.session);oe(a,s.payload.session);return}if(s.type==="session-lifecycle"){ue=s.payload,oe(u,s.payload);return}if(s.type==="connection"){if(A)A={...A,connection:s.payload.connection};oe(R,s.payload.connection);return}if(s.type==="settings"){if(A)A={...A,settings:s.payload.settings};oe(I,s.payload.settings);return}if(s.type==="item"){if(A)A={...A,item:s.payload.item};oe(m,s.payload.item);let T=o.ports[0];T?.postMessage(null),T?.close();return}if(s.type==="status-control-event"){oe(le,s.payload);return}if(s.type==="popover-closed"){oe(f,s.payload);return}if(s.type==="action"){let T=(V)=>{if(!Y)X({channel:D,v:H,type:"action-result",id:s.id,payload:V})},L=S;if(!L){T({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>L(s.payload)).then(()=>T({ok:!0}),(V)=>{let z=(V instanceof Error?V.message:String(V)).trim();T({ok:!1,error:(z||"Action failed.").slice(0,Ft)})});return}if(s.type==="file-open"){let T=s.payload;if(B&&zn(B,T))return;B=T,oe(q,s.payload);return}if(s.type==="file-saved"){oe(Z,s.payload.version);return}if(s.type==="file-snapshot"){let T=(z)=>{if(!Y)X({channel:D,v:H,type:"file-snapshot-result",id:s.id,payload:z})},L=(z)=>T({error:(z.trim()||"Could not read the edited file.").slice(0,Ft)}),V=de;if(!V){L("This extension does not edit files.");return}Promise.resolve().then(()=>V(s.payload.purpose)).then((z)=>{if(Bo(z)>ao){L(`The file is over ${ao} ${"bytes"in z?"bytes":"characters"}.`);return}if(z.version.length>co){L(`The snapshot version is over ${co} characters.`);return}T({snapshot:"bytes"in z?{bytes:z.bytes,version:z.version}:{content:z.content,version:z.version}})},(z)=>L(z instanceof Error?z.message:String(z)));return}if(s.type==="resolve"){let T=(V)=>{X({channel:D,v:H,type:"resolve-result",id:s.id,payload:V})},L=me;if(!L){T({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>L(s.payload)).then((V)=>T({item:V?Rt(V):null}),(V)=>{let z=(V instanceof Error?V.message:String(V)).trim();T({error:(z||"Command failed.").slice(0,Ft)})});return}let p=te.get(s.id);if(!p)return;if(clearTimeout(p.timer),te.delete(s.id),s.ok){p.resolve(s.payload);return}p.reject(new x(s.code,s.error))};t.addEventListener("message",ye),X({channel:D,v:H,type:"hello"});let ie=(o,s=n)=>{if(Y||t.parent===t)return Promise.reject(new x("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((p,T)=>{let L=setTimeout(()=>{te.delete(o.id),T(new x("HOST_TIMEOUT","Host did not answer in time."))},s);te.set(o.id,{resolve:p,reject:T,timer:L}),X(o)})},Q=(o)=>ie(o).then(()=>{return}),_={channel:D,v:H},C=(o)=>{if(!Y&&t.parent!==t)X(o)},M=()=>C({..._,type:"file-save"}),Ce=()=>{if(!Y&&t.parent!==t)X({..._,type:"microphone-close",id:N(g)})},fe=async()=>{if(J)throw new x("HOST_REJECTED","The microphone is already open in this frame.");if(A?.features?.microphone!==!0)throw new x("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let o=globalThis.AudioContext;if(typeof o!=="function")throw new x("UNSUPPORTED","This frame has no Web Audio.");let s=new o;if(s.sampleRate<Ho||s.sampleRate>Xo)throw s.close().catch(()=>{return}),new x("UNSUPPORTED",`Audio at ${s.sampleRate} Hz is not supported.`);let p=s.state==="suspended"?s.resume().catch(()=>{return}):void 0,T=$n(Math.round(s.sampleRate/4)),L=s.createScriptProcessor(1024,1,1);L.onaudioprocess=(we)=>T.pull(we.outputBuffer.getChannelData(0));let V=s.createMediaStreamDestination();L.connect(V);let z=new Set,tt={queue:T,endedListeners:z,release:()=>{L.onaudioprocess=null,L.disconnect(),T.clear();for(let we of V.stream.getTracks())we.stop();s.close().catch(()=>{return})}};J=tt;try{let we=await ie({..._,type:"microphone-open",id:N(g),payload:{sampleRate:s.sampleRate}},Vo);if(!we||!("opened"in we)||we.opened!==!0)throw new x("HOST_REJECTED","Host did not open the microphone.");if(await p,J!==tt)throw new x("DISCONNECTED","The microphone closed while it was opening.")}catch(we){if(J===tt)J=null;throw tt.release(),Ce(),we}return{stream:V.stream,close:()=>{if(J!==tt)return;J=null,tt.release(),Ce()},onEnded:(we)=>(z.add(we),()=>{z.delete(we)})}},ve=(o)=>{if(!Rr(o)||!xs(o))return;o.preventDefault(),M()},ce=(o)=>{if(!Rr(o)||o.key!=="Escape"||A?.surface!=="popover"||!A.popover)return;o.preventDefault(),_e(A.popover.id,"escape").catch(()=>{return})},Ie=()=>{let o=A?.surface==="popover"?A.popover:void 0;if(!o)return;let s=xe||ae;if(He===s)return;He=s,ge(o.id,s).catch(()=>{return})},re=()=>{if(A?.surface!=="popover"||xe)return;xe=!0,Ie()},Pe=(o)=>{if(A?.surface!=="popover"||o.relatedTarget!==null||!xe)return;xe=!1,Ie()},Ve=()=>{if(A?.surface!=="popover"||ae)return;ae=!0,Ie()},ze=()=>{if(A?.surface!=="popover"||!ae)return;ae=!1,Ie()},Se=(o,s=1024)=>{if(!o.trim()||o.length>s)throw new x("HOST_REJECTED",`Identity must contain 1 to ${s} characters.`)},pe=async(o,s)=>{if(o.kind!=="projects")Se(o.projectId);let p=N(g);j.set(p,s);try{await Q({..._,type:"workspace-subscribe",id:N(g),payload:{subscriptionId:p,query:o}})}catch(T){if(j.delete(p),!Y)X({..._,type:"workspace-unsubscribe",id:N(g),payload:{subscriptionId:p}});throw T}return()=>{if(!j.delete(p)||Y)return;X({..._,type:"workspace-unsubscribe",id:N(g),payload:{subscriptionId:p}})}},Me=async(o,s)=>{if(o.kind==="session")Se(o.sessionId);if(o.kind==="project")Se(o.projectId);let p=N(g);se.set(p,s);try{await Q({..._,type:"shells-subscribe",id:N(g),payload:{subscriptionId:p,scope:o}})}catch(T){if(se.delete(p),!Y)X({..._,type:"shells-unsubscribe",id:N(g),payload:{subscriptionId:p}});throw T}return()=>{if(!se.delete(p)||Y)return;X({..._,type:"shells-unsubscribe",id:N(g),payload:{subscriptionId:p}})}},K=async(o)=>{if("key"in o&&(o.key.length===0||o.key.length>Do))throw new x("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(o.op==="set"&&!Ct(o.value))throw new x("HOST_REJECTED","Storage values must be JSON.");if(o.op==="set"&&new TextEncoder().encode(JSON.stringify(o.value)).length>$o)throw new x("HOST_REJECTED","Storage value exceeds 64 KiB.");if(o.scope==="device"&&A?.features?.deviceStorage!==!0)throw new x("UNSUPPORTED","This host does not support device storage.");let s=await ie({..._,type:"storage",id:N(g),payload:o});if(!s||!("storage"in s)||s.op!==o.op)throw new x("HOST_REJECTED","Host did not return storage data.");return s},_e=(o,s)=>A?.features?.popovers!==!0&&!(A?.surface==="popover"&&A.popover?.id===o)?Promise.reject(new x("UNSUPPORTED","This host does not support popovers.")):Q({..._,type:"popover-close",id:N(g),payload:s?{id:o,reason:s}:{id:o}}),ge=(o,s)=>A?.features?.popovers!==!0&&!(A?.surface==="popover"&&A.popover?.id===o)?Promise.reject(new x("UNSUPPORTED","This host does not support popovers.")):Q({..._,type:"popover-anchor",id:N(g),payload:{id:o,active:s}});return t.addEventListener("keydown",ce,!0),t.addEventListener("pointerover",re),t.addEventListener("pointermove",re),t.addEventListener("pointerout",Pe),t.addEventListener("focus",Ve),t.addEventListener("blur",ze),{onAction:(o)=>(S=o,()=>{if(S===o)S=null}),...Or(ie,()=>N(g),Se,(o)=>Promise.reject(new x("HOST_REJECTED",o))),onProjects:(o)=>pe({kind:"projects"},(s)=>{if(s.kind==="projects")o(s)}),onWorktrees:(o,s)=>pe({kind:"worktrees",projectId:o},(p)=>{if(p.kind==="worktrees")s(p)}),onSessions:(o,s)=>pe({kind:"sessions",projectId:o},(p)=>{if(p.kind==="sessions")s(p)}),onRunningShells:(o,s)=>Me(o,s),readShellOutput:async(o,s)=>{Se(o,so);let p=s?.cursor;if(p!==void 0&&(!Number.isInteger(p)||p<0))throw new x("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let T=s?.tailBytes;if(T!==void 0&&(!Number.isInteger(T)||T<1||T>io))throw new x("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${io}.`);let V=await ie({..._,type:"shell-output",id:N(g),payload:{shellId:o,cursor:p,tailBytes:T}});if(!V||typeof V.output!=="string"||!Number.isFinite(V.cursor))throw new x("HOST_REJECTED","Host did not return shell output.");return V},stopShell:async(o)=>{if(Se(o,so),(await ie({..._,type:"shell-stop",id:N(g),payload:{shellId:o}}))?.stopped!==!0)throw new x("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(o,s)=>{Se(o),await Q({..._,type:"open-session",id:N(g),payload:{sessionId:o,messageId:s?.messageId}})},storage:{get:async(o,s)=>{let p=mo(s),T={op:"get",key:o};if(p)T.scope=p;let L=await K(T);return L.op==="get"&&L.found?L.value:void 0},set:async(o,s,p)=>{let T=mo(p),L={op:"set",key:o,value:s};if(T)L.scope=T;await K(L)},delete:async(o,s)=>{let p=mo(s),T={op:"delete",key:o};if(p)T.scope=p;await K(T)},keys:async(o)=>{let s=mo(o),p={op:"keys"};if(s)p.scope=s;let T=await K(p);if(T.op!=="keys")throw new x("HOST_REJECTED","Expected storage keys.");return T.keys}},onReady:(o)=>{if(i.add(o),A)o(A);return()=>{i.delete(o)}},onDirectory:(o)=>{if(c.add(o),A)o(A.directory);return()=>{c.delete(o)}},onSession:(o)=>{if(a.add(o),A)o(A.session);return()=>{a.delete(o)}},onSessionLifecycle:(o)=>{if(u.add(o),ue)o(ue);return()=>{u.delete(o)}},onConnection:(o)=>{if(R.add(o),A)o(A.connection);return()=>{R.delete(o)}},onSettings:(o)=>{if(I.add(o),A)o(A.settings);return()=>{I.delete(o)}},onItem:(o)=>{if(m.add(o),A)o(A.item);return()=>{m.delete(o)}},onBlock:(o)=>{if(G.add(o),A?.block)o(A.block);return()=>{G.delete(o)}},onServiceEvent:(o)=>(w.add(o),()=>{w.delete(o)}),onStatusControl:(o)=>(le.add(o),()=>{le.delete(o)}),onPopoverClosed:(o)=>(f.add(o),()=>{f.delete(o)}),setStatusControls:(o)=>{if(A?.features?.statusControls!==!0)return Promise.reject(new x("UNSUPPORTED","This host does not support status controls."));if(!Bn(o))return Promise.reject(new x("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return Q({..._,type:"status-controls",id:N(g),payload:{controls:o}})},openPopover:(o)=>{if(A?.features?.popovers!==!0)return Promise.reject(new x("UNSUPPORTED","This host does not support popovers."));if(!Ko(o))return Promise.reject(new x("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return Q({..._,type:"popover-open",id:N(g),payload:o})},closePopover:_e,setPopoverAnchorActive:ge,onResolve:(o)=>(me=o,()=>{if(me===o)me=null}),toast:(o)=>{let s=o.message.trim();if(!s||s.length>lo)return Promise.reject(new x("HOST_REJECTED",`Toast message must contain 1 to ${lo} characters.`));if(o.copy&&o.copy!==!0&&(!o.copy.text.length||o.copy.text.length>uo))return Promise.reject(new x("HOST_REJECTED",`Toast copy text must contain 1 to ${uo} characters.`));return Q({channel:D,v:H,type:"toast",id:N(g),payload:{...o,message:s}})},openUrl:(o)=>Q({channel:D,v:H,type:"open-url",id:N(g),payload:{url:o}}),...Zn(Q,()=>N(g),(o)=>Promise.reject(new x("HOST_REJECTED",o))),answerBlock:(o)=>Q({channel:D,v:H,type:"block-answer",id:N(g),payload:{text:o.trim().slice(0,Yo)}}),writeClipboard:(o)=>Q({channel:D,v:H,type:"clipboard-write",id:N(g),payload:{text:o}}),compose:(o)=>Q({channel:D,v:H,type:"compose",id:N(g),payload:o}),attach:(o)=>Q({channel:D,v:H,type:"attach",id:N(g),payload:Rt(o)}),startSession:async(o)=>{if(o.projectId!==void 0)Se(o.projectId);let s=o.worktree;if(s&&s!==!0)if(s.kind==="existing")Se(s.directory);else{if(s.name!==void 0)Se(s.name,200);if(s.baseBranch!==void 0)Se(s.baseBranch,200)}let p=await ie({channel:D,v:H,type:"start-session",id:N(g),payload:tn(o)},e.requestTimeoutMs??180000);if(!Jo(p))throw new x("HOST_REJECTED","Host did not return a session.");return p},prompt:(o)=>ie({channel:D,v:H,type:"prompt",id:N(g),payload:on(o)}).then((s)=>{if(!Qo(s))throw new x("HOST_REJECTED","Host did not return a prompt result.");return s}),...Tr(Q,()=>N(g),(o,s)=>Promise.reject(new x(o,s)),()=>A?.features?.sessionLinks===!0),close:()=>Q({channel:D,v:H,type:"close",id:N(g)}),oauthStart:()=>Q({channel:D,v:H,type:"oauth-start",id:N(g)}),oauthDisconnect:()=>Q({channel:D,v:H,type:"oauth-disconnect",id:N(g)}),request:(o)=>(Bt(o.path)?ie({channel:D,v:H,type:"request",id:N(g),payload:o}):br()).then((s)=>{if(!To(s))throw new x("HOST_REJECTED","Host request result was empty.");return s}),serviceRequest:gr(ie,()=>N(g),(o,s)=>Promise.reject(new x(o,s)),br,()=>A?.features?.serviceBytes===!0),serviceStatus:()=>ie({channel:D,v:H,type:"service-status",id:N(g)}).then((o)=>{if(!sn(o))throw new x("HOST_REJECTED","Host did not return service status.");return o}),readFile:(o)=>(vt(o)?ie({channel:D,v:H,type:"file-read",id:N(g),payload:{path:o}}):ho()).then((s)=>{if(!an(s))throw new x("HOST_REJECTED","Host did not return file content.");return s}),writeFile:(o,s)=>{if(!vt(o))return ho();if(s.length>Eo)return Promise.reject(new x("FILE_TOO_LARGE",`Content is over ${Eo} characters.`));return ie({channel:D,v:H,type:"file-write",id:N(g),payload:{path:o,content:s}}).then((p)=>{if(!cn(p))throw new x("HOST_REJECTED","Host did not confirm the write.");return p})},listDir:(o)=>(vt(o)?ie({channel:D,v:H,type:"file-list",id:N(g),payload:{path:o}}):ho()).then((s)=>{if(!ln(s))throw new x("HOST_REJECTED","Host did not return directory entries.");return s}),stat:(o)=>(vt(o)?ie({channel:D,v:H,type:"file-stat",id:N(g),payload:{path:o}}):ho()).then((s)=>{if(!dn(s))throw new x("HOST_REJECTED","Host did not return file status.");return s}),generate:(o)=>{let s=o.prompt.trim(),p=o.system?.trim();if(s.length===0||s.length>fo)return Promise.reject(new x("HOST_REJECTED",`Prompt must be 1 to ${fo} characters.`));if(p!==void 0&&(p.length===0||p.length>So))return Promise.reject(new x("HOST_REJECTED",`System prompt must be 1 to ${So} characters.`));let T=o.maxOutputTokens===void 0?void 0:Math.min(Zo,Math.max(1,Math.floor(o.maxOutputTokens)));if(T!==void 0&&!Number.isFinite(T))return Promise.reject(new x("HOST_REJECTED","maxOutputTokens must be a number."));let L={prompt:s};if(p!==void 0)L.system=p;if(T!==void 0)L.maxOutputTokens=T;return ie({channel:D,v:H,type:"generate",id:N(g),payload:L},e.requestTimeoutMs??en).then((V)=>{if(!un(V))throw new x("HOST_REJECTED","Host did not return generated text.");return V})},onLateGenerateResult:(o)=>{F.add(o);for(let s of ne.splice(0))oe([o],s);return Ke(),()=>{F.delete(o)}},openMicrophone:fe,setBadge:(o)=>Q({channel:D,v:H,type:"badge",id:N(g),payload:{count:nn(o)}}),setHeight:(o)=>Q({channel:D,v:H,type:"resize",id:N(g),payload:{height:rn(o)}}),onFileOpen:(o)=>{if(q.add(o),!y)y=!0,t.addEventListener("keydown",ve,!0);if(B)o(B);return()=>{q.delete(o)}},onFileSnapshot:(o)=>(de=o,()=>{if(de===o)de=null}),onFileSaved:(o)=>(Z.add(o),()=>{Z.delete(o)}),reportFileChange:(o)=>C({..._,type:"file-change",payload:{dirty:o.dirty,edited:o.edited}}),requestFileSave:M,reportFileUnsupported:()=>C({..._,type:"file-unsupported"}),dispose:()=>{for(let o of j.keys())X({..._,type:"workspace-unsubscribe",id:N(g),payload:{subscriptionId:o}});j.clear();for(let o of se.keys())X({..._,type:"shells-unsubscribe",id:N(g),payload:{subscriptionId:o}});if(se.clear(),J)Ce(),J.release(),J=null;if(Y=!0,me=null,S=null,de=null,q.clear(),Z.clear(),y)t.removeEventListener("keydown",ve,!0);t.removeEventListener("message",ye),t.removeEventListener("keydown",ce,!0),t.removeEventListener("pointerover",re),t.removeEventListener("pointermove",re),t.removeEventListener("pointerout",Pe),t.removeEventListener("focus",Ve),t.removeEventListener("blur",ze);for(let o of te.values())clearTimeout(o.timer),o.reject(new x("HOST_UNAVAILABLE","Host client was disposed."));te.clear(),i.clear(),c.clear(),a.clear(),u.clear(),R.clear(),I.clear(),m.clear(),G.clear(),w.clear(),le.clear(),f.clear(),F.clear(),ne.length=0}}};var xr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Bi=new Set(xr);var Ir=["none","agent","user"];var Ki=new Set(Ir);var Is=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Ms=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Mr=(e,t)=>{t.style.colorScheme=e.mode;for(let[r,n]of Is)t.style.setProperty(r,e.tokens[n]);for(let[r,n,i]of Ms){let c=e.tokens[i]??"";t.style.setProperty(r,c),t.style.setProperty(n,c)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},fn=(e,t)=>{if(Mr(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var ks={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},he=(e,t)=>`var(--${e}, var(--oc-${ks[e]}, ${t}))`,ft=he("surface-background","transparent"),Ao=he("surface-elevated","transparent"),Ut=he("surface-elevated-foreground","inherit"),et=he("surface-foreground","inherit"),Re=he("surface-muted-foreground","gray"),ys=he("surface-muted","transparent"),bt=he("interactive-border","currentColor"),Ye=he("interactive-hover","transparent"),xt=he("interactive-active","transparent"),Sn=he("interactive-selection","transparent"),Tn=he("interactive-selection-foreground","inherit"),Et=he("primary","currentColor"),hn=he("primary-text","inherit"),mn=he("error-text","inherit"),Cs=he("font-sans","inherit"),gn=he("font-mono","monospace"),vr=he("radius","9px"),An=`calc(${vr} - 2px)`,kr=`calc(${vr} - 4px)`,be=(e,t,r="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${r})`,yr=`background-image: linear-gradient(${Ye}, ${Ye});`,On=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,Rn="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Cr="box-shadow: var(--oc-sdk-lit);",bn=`inset 0 0.5px 0 0 ${be(et,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,vs=`
:root {
  --oc-sdk-edge: ${be(et,16)};
  --oc-sdk-field-bg: ${Ao};
  --oc-sdk-raised-bg: ${ft};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${be(et,14)};
  --oc-sdk-field-bg: ${be(ft,50,Ao)};
  --oc-sdk-raised-bg: ${Ao};
  --oc-sdk-field-lift: ${bn};
  --oc-sdk-raised-lift: ${bn};
  --oc-sdk-lit: ${bn};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,go=(e)=>{let t=he(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${he(`${e}-text`,"inherit")}; }`},d=(e)=>`calc(${e}rem / 14)`,Us=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${d(8)}; height: ${d(32)}; padding: 0 ${d(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${d(6)}; height: ${d(28)}; padding: 0 ${d(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${d(4)}; height: ${d(24)}; padding: 0 ${d(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${d(14)}; height: ${d(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${d(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${d(32)}; padding: 0 ${d(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${d(8)} ${d(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${d(34)}; padding-right: ${d(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${d(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${d(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${d(24)}; height: ${d(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${d(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${d(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${d(28)}; padding: 0 ${d(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${d(2)}; min-width: ${d(160)}; max-width: calc(100vw - ${d(16)}); max-height: min(${d(320)}, calc(100vh - ${d(16)})); overflow: auto; padding: ${d(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${d(2)} ${d(2)} ${d(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${d(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${d(8)}; width: 100%; padding: ${d(6)} ${d(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${d(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${d(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${d(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${d(14)}; height: ${d(14)}; margin-top: ${d(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${d(36)}; height: ${d(20)}; --oc-sdk-thumb-travel: ${d(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${d(2)}; left: ${d(2)}; width: ${d(16)}; height: ${d(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${d(2)}; padding: ${d(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${d(6)}; height: ${d(28)}; padding: 0 ${d(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${d(1)} ${d(6)}; font-size: ${d(11)}; font-weight: 500; line-height: ${d(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${d(8)}; width: 100%; padding: ${d(6)} ${d(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${d(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${d(16)} ${d(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${d(4)}; padding: ${d(40)} ${d(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${d(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${d(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${d(16)}; height: ${d(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${d(12)}; height: ${d(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${d(12)}; padding: ${d(8)} ${d(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${d(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${d(8)}; width: 100%; margin: ${d(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${d(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${d(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${d(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${d(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${d(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${d(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${d(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${d(36)}; height: ${d(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${d(44)}; }
  .oc-sdk-check { min-height: ${d(36)}; padding: ${d(8)} 0; }
}
`,Ur=`${vs}
.oc-sdk { color: ${et}; font-family: ${Cs}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${yr} }
.oc-sdk-mono { font-family: ${gn}; }
.oc-sdk-muted { color: ${Re}; }
${go("success")}${go("warning")}${go("error")}${go("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${Et}; --oc-sdk-tone-text: ${hn}; }

.oc-sdk-btn { border-radius: ${An}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${kr}; }
.oc-sdk-btn[data-variant="default"] { color: ${hn}; background: ${be(Et,10,ft)}; border-color: ${be(Et,12)}; ${Cr} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${be(Et,16,ft)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${be(Et,22,ft)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${ys}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${Ye}, ${Ye}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${xt}, ${xt}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Ut}; ${Rn} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${Ye}, ${Ye}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${xt}, ${xt}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${Ye}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${xt}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${he("status-error","red")}; color: ${mn}; background: ${be("var(--oc-sdk-tone)",7,ft)}; border-color: ${be("var(--oc-sdk-tone)",12)}; ${Cr} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${be("var(--oc-sdk-tone)",9,ft)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${be("var(--oc-sdk-tone)",11,ft)}; box-shadow: none; }

.oc-sdk-field-note { color: ${Re}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${mn}; }
.oc-sdk-input { border-radius: ${An}; background: var(--oc-sdk-field-bg); color: ${Ut}; ${On("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${Re}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${Ye}, ${Ye}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${On(be(et,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${On(he("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${gn}; }

.oc-sdk-search-icon { color: ${Re}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${Et}; }
.oc-sdk-search-clear { border-radius: ${kr}; color: ${Re}; }
.oc-sdk-search-clear:hover { background: ${Ye}; color: ${et}; }

.oc-sdk-trigger { border-radius: ${An}; background: var(--oc-sdk-raised-bg); color: ${Ut}; ${Rn} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${Ye}, ${Ye}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${xt}, ${xt}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${Re}; }
.oc-sdk-trigger-chevron { color: ${Re}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${Ut}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Ao}; background-clip: padding-box; color: ${Ut}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${Ye}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Sn}; color: ${Tn}; }
.oc-sdk-option-check { color: ${et}; }
.oc-sdk-option[data-destructive="true"] { color: ${mn}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${be(he("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${Re}; }
.oc-sdk-popup-empty { color: ${Re}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${bt}; border-radius: 4px; color: ${et}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${be(et,60,bt)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${bt}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${ft}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${Et}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${yr} }
.oc-sdk-check-desc { color: ${Re}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${be(et,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${Re}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${et}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Tn}; background: ${Sn}; border-color: ${bt}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Ut}; background: var(--oc-sdk-raised-bg); ${Rn} }
.oc-sdk-tab-count { color: ${Re}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${be(et,6)}; color: ${Re}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${be("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${Ye}; }
.oc-sdk-row[aria-selected="true"] { background: ${Sn}; color: ${Tn}; }
.oc-sdk-row-lead { font-family: ${gn}; color: ${Re}; }
.oc-sdk-row-sub { color: ${Re}; }
.oc-sdk-row-meta { color: ${Re}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${Re}; }

.oc-sdk-empty-body { color: ${Re}; }

.oc-sdk-spinner { color: ${Re}; }
.oc-sdk-spinner-ring { border-color: ${bt}; border-top-color: ${Et}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${be("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${Re}; }

.oc-sdk-separator { color: ${Re}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${be(bt,40)}; }

.oc-sdk-progress-label { color: ${Re}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${be(et,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${Et}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${he("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${he("success-text","inherit")}; }

.oc-sdk-text a { color: ${hn}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${be(bt,60)}; }
`,Be=`
${Go}
${Us}
${Ur}`;var wr=`/* Gauge 3 "Instrument": one flat face for the Work Status strip and the rail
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
  gap: 6px;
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
  transition: opacity .12s ease, transform .18s cubic-bezier(.2, .8, .2, 1);
}
/* A press dims the line it lands on: the answer a finger gets to a tap. */
.line:active, .sparkrow:active { opacity: .6; }
.hero:active { opacity: .85; transform: scale(.985); }
.hero:focus-visible, .sparkrow:focus-visible, .line:focus-visible {
  outline: 1px solid var(--oc-focus, #6af);
  outline-offset: -1px;
  border-radius: .25rem;
}
.dial-face { display: block; flex: none; min-width: 0; }
.hero .dial { display: block; width: 92px; height: 54px; transition: opacity .2s ease; }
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
  transition: color .3s ease;
  /* The digits roll inside their own windows, so the line needs no clip. */
  white-space: nowrap;
}
.value:not(.stale) { color: var(--oc-fg, inherit); }
#root[data-phase="reading"] .value { color: var(--g-read); }
#root[data-phase="tool"] .value { color: var(--g-tool); }
#root[data-phase="compaction"] .value,
#root[data-phase="chase-read"] .value { color: var(--g-read); }
#root[data-phase="render"] .value { color: var(--g-render); }
/* One digit's window: the glyph rolls through it and is clipped at both ends,
   with a two-pixel fade so an edge never reads as a cut. */
.d {
  display: inline-block;
  position: relative;
  clip-path: inset(0);
  -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 2px, #000 calc(100% - 2px), transparent 100%);
  mask-image: linear-gradient(to bottom, transparent 0, #000 2px, #000 calc(100% - 2px), transparent 100%);
}
.d .g { display: inline-block; }
/* The glyph that just left, drawn outside the node's text. */
.d::after { content: attr(data-was); position: absolute; inset: 0; opacity: 0; pointer-events: none; }
.d.roll .g { animation: roll-in 180ms cubic-bezier(.2, .7, .2, 1) both; animation-delay: calc(var(--i, 0) * var(--stagger, 0ms)); }
.d.roll::after { animation: roll-out 180ms cubic-bezier(.2, .7, .2, 1) both; animation-delay: calc(var(--i, 0) * var(--stagger, 0ms)); }
@keyframes roll-in {
  from { opacity: 0; transform: translateY(calc(var(--dir, 1) * 100%)); }
  to { opacity: 1; transform: none; }
}
@keyframes roll-out {
  from { opacity: 1; transform: none; }
  to { opacity: 0; transform: translateY(calc(var(--dir, 1) * -100%)); }
}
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
.state::first-letter { text-transform: uppercase; }
.chev {
  width: 12px;
  height: 12px;
  flex: none;
  color: var(--oc-muted, #888);
  transition: transform .4s cubic-bezier(.2, .8, .2, 1), color var(--t) ease;
}
.hero[aria-expanded="true"] .chev { transform: rotate(90deg); }
:host([data-dial="large"]) .hero {
  flex-direction: column;
  gap: 0;
  padding: .25rem 1rem .625rem;
  text-align: center;
}
:host([data-dial="large"]) .dial-face { width: min(100%, 270px); }
:host([data-dial="large"]) .dial { width: 100%; height: auto; aspect-ratio: 270 / 150; }
.dial-scale {
  display: flex;
  justify-content: space-between;
  padding-inline: .625rem;
  margin: -.18rem 0 .125rem;
  color: var(--oc-muted);
  font-size: .7143rem;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
}
.dial-scale:not([data-active="true"]) { visibility: hidden; }
:host([data-dial="large"]) .tx { width: 100%; }
:host([data-dial="large"]) .nm { justify-content: center; }
:host([data-dial="large"]) .state { min-height: 1lh; margin-top: .2857rem; }
/* The rail's chevron sits with the words it unfolds, not alone in a corner. */
:host([data-dial="large"]) .hero:has(.state:not([hidden])) .chev { display: none; }
:host([data-dial="large"]) .chev { margin-top: .25rem; }
:host([data-dial="large"]) .state::after {
  content: "";
  display: inline-block;
  width: .3125rem;
  height: .3125rem;
  margin-left: .5rem;
  border: solid currentColor;
  border-width: 1.5px 1.5px 0 0;
  transform: translateY(-1px) rotate(45deg);
  transition: transform .4s cubic-bezier(.2, .8, .2, 1);
}
:host([data-dial="large"]) .hero[aria-expanded="true"] .state::after { transform: translateY(-3px) rotate(135deg); }
:host([data-dial="large"]) .receipt { text-align: center; }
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
  /* In its own gutter at the right: the trace ends before it. */
  position: absolute;
  top: 50%;
  right: 0;
  transform: translateY(-50%);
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
  display: grid;
  grid-template-rows: 0fr;
  overflow: hidden;
  color: var(--oc-muted, #888);
  font-size: 12.5px;
  line-height: 26px;
  white-space: nowrap;
  transition: grid-template-rows 320ms cubic-bezier(.2, .8, .2, 1);
}
.receipt[data-open] { grid-template-rows: 1fr; }
.receipt-in {
  min-height: 0;
  overflow: hidden;
  opacity: 0;
  transition: opacity 200ms ease 60ms;
}
.receipt[data-open] .receipt-in { opacity: 1; }
.receipt b { color: var(--oc-fg, inherit); font-weight: 500; }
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
}
`;var Nr=`/* Gauge 3 "Instrument" tokens: the phase colours of the dial, the trace and
   the receipt, shared by the Work Status strip and the rail hero. Dark or
   light comes from \`data-oc-theme\` on <html>; face.js mirrors that attribute
   onto the shadow host so a :host selector can see it from in here. The canvas
   code reads the resolved values once per theme change, never per frame.
   Error and warning stay the host's --oc-error / --oc-warning. */
:root, :host {
  --g-write: #0a84c6;
  --g-read: #b86e00;
  --g-tool: #7a4fe0;
  --g-land: #1f9d5a;
  --g-land-ink: #146942;
  --g-render: #c2397f;
  /* Light theme: the unlit ticks and the track are marks, not ghosts — at
     least 3:1 against the page (WCAG non-text), measured on sampled pixels. */
  --g-tick: color-mix(in srgb, var(--oc-fg) 55%, transparent);
  --g-peak: #1d1f22;
  --g-hot: #0b4f7d;
}
:root[data-oc-theme="dark"], :host([data-oc-theme="dark"]) {
  --g-write: #62d0ff;
  --g-read: #ffb547;
  --g-tool: #b48cff;
  --g-land: #79e3a3;
  --g-land-ink: var(--g-land);
  --g-render: #ff8fc7;
  /* Dark stays exactly as it was: a faint 12% ink on a dark page. */
  --g-tick: color-mix(in srgb, var(--oc-fg) 12%, transparent);
  --g-peak: #f2f2f3;
  --g-hot: #f2f2f3;
}
`;var Nt={zh:{unit:"tok/s",now:"当前",toolRunning:"工具执行中",runningTool:"运行",compactingNow:"正在整理上下文",waitingPermission:"等授权",waitingQuestion:"等回答",connecting:"连接中",reconnecting:"重连中",noService:"需在 设置 → 扩展 里允许本地服务",noAccess:"需在 设置 → 扩展 里允许 Gauge 读取会话",unreachable:"连不上服务端事件流",measured:"实测",estimated:"估计",noReasoning:"无推理数据",lastReply:"上轮",lastStep:"上一步",engineSpeed:"引擎速度",tooShort:"时长不足，无法测速",ended:"已结束",failed:"上轮失败",sessionTotals:"会话用量",facts:"引擎与设备",took:"用时",mostly:"主要是",totalMemory:"总内存",askYou:"等你",read:"读取提示",wait:"等待",write:"生成",tool:"工具",speed:"平均速度",avg:"平均",firstWord:"首字",reading:"读取提示",newTokens:"新 token",compacting:"正在整理上下文",noReplyYet:"尚无回复",render:"渲染",queued:"排队",left:"剩余",model:"模型",cost:"已计费",tokens:"tokens",listValue:"按表价计",noPrice:"无公开价格",unpricedSteps:"无公开价格",olderNotPriced:"更早的步骤未计价",cacheHit:"缓存命中",clock30:"30秒",clock5:"5分钟",clock60:"1小时",clockAria:"生成速度时间轴，点按切换窗口",step:"单步",total:"累计",tree:"子代理",subagent:"子代理",engineHolds:"引擎载有",thisModel:"当前模型",ago:"前",memory:"内存",swap:"交换",pressure:"压力",normal:"正常",warning:"警告",critical:"严重"},en:{unit:"tok/s",now:"now",toolRunning:"running tool",runningTool:"Running",compactingNow:"Compacting",waitingPermission:"waiting for permission",waitingQuestion:"waiting for answer",connecting:"connecting",reconnecting:"reconnecting",noService:"Allow the local service in Settings → Extensions",noAccess:"Allow Gauge to read your sessions in Settings → Extensions",unreachable:"cannot reach the server stream",measured:"measured",estimated:"estimated",noReasoning:"no reasoning data",lastReply:"Last reply",lastStep:"Last step",engineSpeed:"Engine speed",tooShort:"too short to rate",ended:"ended",failed:"last turn failed",sessionTotals:"Session totals",facts:"Engine & machine",took:"Took",mostly:"Mostly",totalMemory:"Total",askYou:"waiting on you",read:"reading",wait:"waiting",write:"writing",tool:"tools",speed:"Average",avg:"avg",firstWord:"First word",reading:"reading prompt",newTokens:"new tokens",compacting:"compacting",noReplyYet:"no reply yet",render:"render",queued:"queued",left:"left",model:"Model",cost:"Billed",tokens:"tokens",listValue:"At list price",noPrice:"no published price",unpricedSteps:"with no published price",olderNotPriced:"older steps not priced",cacheHit:"Cache hit",clock30:"30s",clock5:"5m",clock60:"1h",clockAria:"Generation clock. Tap to change the window",step:"step",total:"total",tree:"Subagents",subagent:"subagent",engineHolds:"Engine holds",thisModel:"this model",ago:"ago",memory:"Memory",swap:"Swap",pressure:"Pressure",normal:"normal",warning:"warning",critical:"critical"}};function Lr(e,t=Nt.en){if(!e||e.state==="open")return"";if(e.state==="retrying")return t.reconnecting;return e.state==="off"?t.unreachable:t.connecting}function $s(e,t,r,n=160,i=0.4){let c=1-Math.exp(-Math.max(0,r)/n),a=e+(t-e)*c;return Math.abs(t-a)<i?t:a}function Pr(){let e=new Map,t=null,r=null,n=null;return(i,c,a=!1)=>{if(!i.length)return e.clear(),t=r=n=null,[];let u=t===null?0:Math.min(200,Math.max(0,c-t)),R=new Map,I=n,m=i.map((G)=>{let w=Number.isFinite(G.v)?Math.min(1,Math.max(0,G.v)):0,le=e.get(G.t)??(r!==null&&G.t>r?I??w:w),f=a?w:$s(le,w,u,160,0.0001);return R.set(G.t,f),I=f,{t:G.t,v:f}});return e=R,t=c,r=i.at(-1).t,n=m.at(-1).v,m}}function Gr(e,t,r=100){let n=Math.max(1,...t);if(!Number.isFinite(e)||e<=0)return n;if(n>=e)return n;return e+(n-e)*(1-0.94**(Math.max(0,r)/100))}function Dr(e,t="series"){let r=e[t];if(!r||!Array.isArray(r.v))return[];let n=t==="seriesWide"?1e4:t==="seriesLong"?1000:250,i=r.step>0?r.step:n,c=Array.isArray(r.d)&&r.d.length===r.v.length?r.d:null;return r.v.map((a,u)=>({t:r.t0+(c?c[u]:u*i),v:a}))}function $r(e){let t=Array.isArray(e)?e:[],r=t.length;if(r<2)return[];let n=[],i=[];for(let a=0;a<r-1;a+=1)n[a]=t[a+1].x-t[a].x,i[a]=(t[a+1].y-t[a].y)/n[a];let c=Array(r);c[0]=i[0],c[r-1]=i[r-2];for(let a=1;a<r-1;a+=1)c[a]=i[a-1]*i[a]<=0?0:(i[a-1]+i[a])/2;for(let a=0;a<r-1;a+=1)if(i[a]===0)c[a]=0,c[a+1]=0;else{let u=c[a]/i[a],R=c[a+1]/i[a],I=u*u+R*R;if(I>9){let m=3/Math.sqrt(I);c[a]=m*u*i[a],c[a+1]=m*R*i[a]}}return t.slice(0,-1).map((a,u)=>({c1x:a.x+n[u]/3,c1y:a.y+c[u]*n[u]/3,c2x:t[u+1].x-n[u]/3,c2y:t[u+1].y-c[u+1]*n[u]/3,x:t[u+1].x,y:t[u+1].y}))}var Oe=window.matchMedia("(prefers-reduced-motion: reduce)"),In=(e)=>Boolean(e?.turn?.active||e?.status==="streaming"||e?.status==="tool");function Kt(e,t){return e?.state==="saved"&&e.endedAt>0&&t-e.endedAt>=60000?e.endedAt:null}var Hr=(e=0)=>({pos:e,vel:0,acc:0});function Mn(e,t,r){e.acc+=Math.min(0.05,Math.max(0,r));while(e.acc>=0.004166666666666667)e.vel+=((t-e.pos)*196-e.vel*15.4)*0.004166666666666667,e.pos+=e.vel*0.004166666666666667,e.acc-=0.004166666666666667}var kn=(e,t)=>Math.abs(e.pos-t)<=0.001&&Math.abs(e.vel)<=0.001;function Tt(e,t){e.pos=t,e.vel=0,e.acc=0}var Hs={width:92,height:54,cx:41.5,cy:48,radius:40.5,ticks:25,stroke:2,inner:0.77,quarter:0.68,needle:0.71,tail:0.15,base:4,hub:4.8,orbit:0},Xs={width:270,height:150,cx:135,cy:138,radius:117,ticks:61,stroke:2,inner:0.86,quarter:0.79,needle:0.77,tail:0.13,base:7,hub:8,orbit:9};function zt(e){let t=e.ownerDocument.createElement("i");t.style.position="absolute",t.style.width="0",t.style.height="0",t.style.visibility="hidden",e.append(t);let r=(i,c)=>{t.style.color=`var(${i}, ${c})`,t.style.color=`color-mix(in srgb, var(${i}, ${c}), transparent 0%)`;let a=getComputedStyle(t).color,u=(a.match(/-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi)||[]).map(Number);if(u.length<3)return[128,128,128,1];let R=a.startsWith("color(srgb ")?255:1;return[u[0]*R,u[1]*R,u[2]*R,u[3]??1]},n={write:r("--g-write","#62d0ff"),read:r("--g-read","#ffb547"),tool:r("--g-tool","#b48cff"),land:r("--g-land","#79e3a3"),render:r("--g-render","#ff8fc7"),tick:r("--g-tick","rgba(128,128,128,.12)"),peak:r("--g-peak","#f2f2f3"),bg:r("--oc-bg","#08090a"),muted:r("--oc-muted","#888"),warning:r("--oc-warning","#fb0"),error:r("--oc-error","#f66")};return t.remove(),n}var Ue=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,Io=(e,t,r)=>[0,1,2].map((n)=>Math.round(e[n]+(t[n]-e[n])*r)),ht=(e)=>Math.max(0,Math.min(1,e)),Vs=(e)=>1-(1-e)**3,yn=(e)=>e<0.5?4*e**3:1-(-2*e+2)**3/2,Cn=0.6,Fs=0.8,Xr=1.0166666666666666;function Vr(e,t,r){let n=e.getContext("2d"),i=zt(t),c=r?Xs:Hs,{width:a,height:u,cx:R,cy:I,radius:m,ticks:G}=c,w=G-1,le=Array.from({length:G},(E,O)=>{let b=O/w,v=Math.PI+b*Math.PI,ee=Math.cos(v),W=Math.sin(v),De=m*(O%(w/4)===0?c.quarter:c.inner);return{f:b,x1:R+ee*De,y1:I+W*De,x2:R+ee*m,y2:I+W*m}}),f="idle",F=0,ne=0,me=!1,S=0,q=0,Z=0,de=50,B=50,y=Hr(),te=1/0,j=1/0,se=1/0,Y=1/0,g=0,A=0,ue=[...i.write],xe=0,ae=0,He=0,J=new Float32Array(G),Xe=new Float32Array(G),X=0,Ke="";function oe(){let E=Math.min(2,window.devicePixelRatio||1),O=Math.round(a*E),b=Math.round(u*E);if(e.width!==O||e.height!==b)e.width=O,e.height=b;n.setTransform(E,0,0,E,0,0)}function ye(){if(!Number.isFinite(te))return 0;return te<0.36?yn(te/0.36):te<1?1-yn((te-0.36)/0.64):0}let ie=(E)=>ht(E/Math.max(1,de));function Q(){if(f==="writing")return S/Math.max(1,de);if(f==="reading")return ne+(re()?Se():0);if(f==="render")return ne;if(f==="idle")return Number.isFinite(j)?A:0;return 0}let _=()=>f==="idle"&&!pe()&&q>0?1:0,C=()=>(f==="tool"||f==="chase-read")&&!Oe.matches,M=1800,Ce=250,fe=150,ve=0.05,ce=0.28,Ie=0.35,re=()=>f==="reading"&&me&&!Oe.matches&&!pe(),Pe=(E)=>{let O=E%(M+Ce);if(O>=M)return 1;let b=O/M;return b<0.5?2*b*b:1-(-2*b+2)**2/2},Ve=(E)=>{let O=E%(M+Ce);if(O<fe)return O/fe;if(O<=M)return 1;return 1-(O-M)/Ce},ze=4,Se=()=>Math.min(Math.sin(Math.PI*ht(Pe(X)))*(ze/180),0.027777777777777776),pe=()=>Number.isFinite(se),Me=()=>f==="reading"||f==="chase-read"?i.read:f==="tool"?i.tool:f==="render"?i.render:f==="waiting"?i.warning:f==="failed"?i.error:i.write,K=()=>pe()||f==="writing"||f==="reading"||f==="render"?1:0;function _e(){if(pe())return ht(y.pos);if(f==="reading"||f==="render")return ne;return f==="writing"?ht(y.pos):0}function ge(E){let O=_e(),b=f==="waiting"||f==="failed",v=f==="tool"||f==="chase-read",ee=re(),W=ee?Pe(E):0,De=ee?Ve(E):0,Ze=w/4,l=Oe.matches?Ze:E/1500%1*G;for(let h=0;h<G;h++){let U=h/w,k=0;if(b)k=0.4;else if(v&&!pe()){let P=(l-h+G)%G;k=Oe.matches?P<=Ze?1:0:P<Ze?(1-P/Ze)**1.3:P>G-1?P-(G-1):0}else if(ee){let P=(U-W)/ve;k=Math.max(ce,Math.exp(-P*P)*De)}else if(O>0)k=ht((O-U)*w+1)*(0.45+0.55*Math.min(1,U/Math.max(O,0.01))**2);else if(me&&f==="reading")k=ce;Xe[h]=k}}let o=()=>{for(let O=0;O<G;O++)if(Math.abs(J[O]-Xe[O])>0.004)return!0;let E=Me();return Math.abs(_e()-ae)>0.002||Math.abs(K()-xe)>0.01||Math.abs(_()-He)>0.01||Math.abs(E[0]-ue[0])+Math.abs(E[1]-ue[1])+Math.abs(E[2]-ue[2])>2};function s(E){let O=Me(),b=Math.min(1,E*9);for(let W=0;W<3;W++)ue[W]+=(O[W]-ue[W])*b;xe+=(K()-xe)*Math.min(1,E*8),He+=(_()-He)*Math.min(1,E*9);let v=_e();ae+=(v-ae)*Math.min(1,E*(v<ae?11:28));let ee=re()?8:2.8;for(let W=0;W<G;W++)J[W]=Xe[W]>=J[W]?J[W]+(Xe[W]-J[W])*Math.min(1,E*30):Math.max(Xe[W],J[W]-E*ee);if(!o())p()}function p(){ue=[...Me()],xe=K(),He=_(),ae=_e(),J.set(Xe)}let T=()=>ue.map(Math.round);function L(){return Math.abs(y.vel)>0.001||Math.abs(Q()-y.pos)>0.001||Math.abs(F-ne)>0.001||Number.isFinite(te)||Number.isFinite(j)||pe()||Number.isFinite(Y)||g>0||de!==B||C()||re()||o()}function V(E,O,b,v,ee,W){if(b-O<=0.001)return;n.strokeStyle=Ue(v,ee),n.lineWidth=W,n.beginPath(),n.arc(R,I,E,Math.PI*(1+O),Math.PI*(1+b)),n.stroke()}function z(E,O,b,v,ee){let W=Math.PI*(1+O);n.fillStyle=Ue(b,v),n.beginPath(),n.arc(R+Math.cos(W)*E,I+Math.sin(W)*E,ee,0,7),n.fill()}function tt(E,O){n.strokeStyle=O,n.lineWidth=c.stroke,n.beginPath(),n.moveTo(E.x1,E.y1),n.lineTo(E.x2,E.y2),n.stroke()}function we(E,O,b,v){let ee=m*(1-c.inner),W=c.orbit?10:2;n.lineCap="butt",V(m-ee/2,E,O,b,0.07*v,ee+W),V(m-ee/2,E,O,b,0.11*v,ee+2),n.lineCap="round"}function wo(E,O,b){let v=Math.PI+Math.max(-0.04,Math.min(1.03,E))*Math.PI,ee=Math.cos(v),W=Math.sin(v),De=(Ze,l)=>[R+ee*Ze-W*l,I+W*Ze+ee*l];n.fillStyle=Ue(O,b),n.beginPath(),n.moveTo(...De(-m*c.tail,c.base*0.28)),n.lineTo(...De(0,c.base/2)),n.lineTo(...De(m*c.needle,0.6)),n.lineTo(...De(m*c.needle,-0.6)),n.lineTo(...De(0,-c.base/2)),n.lineTo(...De(-m*c.tail,-c.base*0.28)),n.closePath(),n.fill()}function Zt(E,O){let b=Math.max(-0.04,y.pos);wo(b,E,1),n.fillStyle=Ue(i.bg,1),n.strokeStyle=Ue(E,1),n.lineWidth=c.stroke,n.beginPath(),n.arc(R,I,c.hub,0,7),n.fill(),n.stroke(),n.fillStyle=Ue(O,1),n.beginPath(),n.arc(R,I,c.hub*0.36,0,7),n.fill()}function eo(){if(!r)return;let E=f==="reading"&&!me||f==="render"?"100%":f==="writing"||f==="idle"?String(B):"";if(r.textContent!==E)r.textContent=E,r.parentElement.dataset.active=String(Boolean(E))}function mt(E){oe(),n.clearRect(0,0,a,u),n.lineCap="round",eo();let O=T(),b=(f==="tool"||f==="chase-read")&&!pe(),v=m+c.orbit;if(c.orbit)V(v,0,1,i.tick,i.tick[3],2);if(ae>0.004)we(0,ae,O,1);if(re()){let h=Pe(E);we(Math.max(0,h-0.09),Math.min(1,h+0.09),O,Ie/0.11*Ve(E))}if(b&&!Oe.matches){let h=Math.min(1,E/1500%1*G/w);if(we(Math.max(0,h-0.22),h,O,1),c.orbit)V(v,Math.max(0,h-0.22),h,O,0.9,2.5),z(v,h,O,0.22,8),z(v,h,O,1,3)}let ee=_e(),W=Io(O,i.peak,0.45);for(let h=0;h<G;h++){let U=le[h];if(tt(U,Ue(i.tick,i.tick[3])),J[h]>0.004){let k=!b&&ee>0&&U.f<=ee+1/w&&U.f>ee-1/w;tt(U,Ue(k?W:O,J[h]))}}let De=Math.max(A,ie(q));if(g>0){let h=De*yn(Number.isFinite(j)?ht(j):1);we(0,h,i.land,1.5*g);for(let U of le){if(U.f>h+0.001)break;let k=Number.isFinite(j)&&h-U.f<2.5/w;tt(U,Ue(k?Io(i.land,i.peak,0.65):i.land,k?1:g))}if(c.orbit)V(v,0,h,i.land,g,2.5)}let Ze=ie(q);if(He>0.004&&f==="idle"&&!pe()&&q>0){if(!(Z>0&&Math.abs(Ze-ie(Z))*w<=2)){let U=Math.PI*(1+Ze),k=Math.cos(U),P=Math.sin(U),Te=c.orbit?v-5.5:m*c.inner-1,Ae=c.orbit?v+5.5:m+1;n.strokeStyle=Ue(i.write,0.9*He),n.lineWidth=c.stroke,n.beginPath(),n.moveTo(R+k*Te,I+P*Te),n.lineTo(R+k*Ae,I+P*Ae),n.stroke()}}if(c.orbit){if(ae>0.004&&ee>0)V(v,0,ae,O,0.9,2.5),z(v,ae,O,0.22,8),z(v,ae,O,1,3);else if(ae>0.004)V(v,0,ae,O,0.9-0.5*(1-xe),2.5);if(Z>0&&(f==="writing"||f==="idle")&&!pe())z(v,ie(Z),i.bg,1,4.5),z(v,ie(Z),i.error,1,2.6)}else if(ae>0.004&&ee>0)z(m,ae,O,0.25,5);if(Number.isFinite(Y)){let h=Math.PI*(1+De),U=c.orbit?v:m,k=Vs(Y);n.strokeStyle=Ue(i.land,0.8*(1-k)),n.lineWidth=1.5,n.beginPath(),n.arc(R+Math.cos(h)*U,I+Math.sin(h)*U,2+k*(c.orbit?16:6),0,7),n.stroke()}let l=Io(i.peak,i.bg,0.38);Zt(Io(l,i.peak,xe),xe>0.5?O:f==="idle"&&q>0?i.write:i.muted)}function gt(E){let O=f;f=E.phase,me=Boolean(E.indeterminate),F=Number.isFinite(E.share)?ht(E.share):0,S=Number.isFinite(E.speed)?Math.max(0,E.speed):0,q=Number.isFinite(E.lastSpeed)?Math.max(0,E.lastSpeed):0,Z=Number.isFinite(E.peak)?Math.max(0,E.peak):0;let b=Math.max(50,Z,q,f==="writing"?S:0);if(B=Math.ceil(b/50)*50,f!==O&&(f==="reading"||f==="render"))ne=0;if(E.still||Oe.matches){if(de=B,ne=F,te=j=Y=1/0,g=0,!pe())Tt(y,Q())}else{if(f==="writing"&&O!=="writing")j=Y=1/0,g=0;if(f!=="writing")te=1/0}if(ge(X),(E.still||Oe.matches)&&!pe())p();e.classList.toggle("dim",f==="dropped");let v=[f,F.toFixed(3),q,Z,B,Oe.matches,e.width].join("|");if(v!==Ke||L())Ke=v,mt(X)}function Ht(){if(Oe.matches)return;j=0,Y=1/0,g=1,A=ht(y.pos)}function No(){if(Oe.matches||f==="dropped")return;se=0,Tt(y,0),ae=xe=0,J.fill(0),ge(X),mt(X)}function Lo(E,O){X=O;let b=!1;if(de!==B){if(de+=(B-de)*Math.min(1,E*2.5),Math.abs(B-de)<=0.5)de=B;b=!0}if(ne!==F){if(ne+=(F-ne)*Math.min(1,E*7),Oe.matches||Math.abs(F-ne)<=0.001)ne=F;b=!0}let v=Q();if(pe()){se+=E;let ee=se<Cn?1:v;if(Mn(y,ee,E),y.pos>Xr){if(y.pos=Xr,y.vel>0)y.vel=0}if(se>=Cn+Fs||se>=Cn&&kn(y,ee))se=1/0,Tt(y,Q());b=!0}else if(Oe.matches){if(y.pos!==v||y.vel!==0)Tt(y,v),b=!0}else if(Math.abs(y.vel)>0.001||Math.abs(v-y.pos)>0.001){if(Mn(y,v,E),kn(y,v))Tt(y,v);b=!0}else if(y.pos!==v||y.vel!==0)Tt(y,v),b=!0;if(Number.isFinite(te)){if(te+=E,te>=1)te=1/0;b=!0}if(Number.isFinite(j)){if(j+=E/0.55,j>=1)j=1/0,Y=0;b=!0}else if(g>0)g=Math.max(0,g-E*1.1),b=!0;if(Number.isFinite(Y)){if(Y+=E/0.7,Y>=1)Y=1/0;b=!0}if(C())b=!0;if(re())b=!0;if(ge(O),o())s(E),b=!0;if(b)mt(O);return b}function to(){f="idle",me=!1,F=ne=S=q=Z=0,Tt(y,0),te=j=se=Y=1/0,g=0,de=B=50,Ke="",e.classList.remove("dim"),ge(X),p(),mt(X)}function oo(){i=zt(t),Ke="",ge(X),p(),mt(X)}function no(){te=j=se=Y=1/0,g=0,de=B,ne=F,Tt(y,Q()),Ke="",ge(X),p(),mt(X)}return e.__gaugeDial=()=>({phase:f,pos:y.pos,vel:y.vel,target:Q(),ceiling:de,mark:He,markAt:ie(q),ig:Number.isFinite(te)?te:null,env:ye(),lit:f==="writing"?ht(y.pos):null}),{set:gt,frame:Lo,busy:L,land:Ht,ignite:No,reset:to,retheme:oo,still:no}}var qe=30,Bs=3,Lt=2;function Fr(e,t,r){let n=e.querySelector("canvas"),i=n.getContext("2d"),c=e.querySelector(".win"),a=zt(r),u=Pr(),R=[30,300,3600],I=R[0],m=null,G=[],w=1,le=0,f=0,F=null,ne,me="idle",S="",q=!1,Z=null,de=0,B=!1,y=null,te=1,j=8,se=()=>(Z??g()).map(Math.round),Y=(_)=>y===null?1:Math.min(1,Math.max(0,(_-y)/1000)),g=()=>me==="reading"||me==="chase-read"?a.read:me==="tool"?a.tool:me==="render"?a.render:a.write;function A(){te=Math.max(1,n.getBoundingClientRect().width),j=c.offsetWidth}function ue(){let _=Math.min(2,window.devicePixelRatio||1),C=Math.round(te*_),M=Math.round(qe*_);if(n.width!==C||n.height!==M)n.width=C,n.height=M;return i.setTransform(_,0,0,_,0,0),te}function xe(_){i.moveTo(_[0].x,_[0].y);for(let C of $r(_))i.bezierCurveTo(C.c1x,C.c1y,C.c2x,C.c2y,C.x,C.y)}function ae(_,C,M,Ce,fe,ve,ce,Ie,re){if(i.clearRect(0,0,n.width,n.height),i.save(),re<1)i.beginPath(),i.rect(0,0,_*(1-(1-re)**3)+6,qe),i.clip();J(_,C,M,Ce,fe,ve,ce,Ie),i.restore()}function He(_){let C=i.createLinearGradient(0,0,_*0.35,0);C.addColorStop(0,"rgba(0,0,0,1)"),C.addColorStop(1,"rgba(0,0,0,0)"),i.globalCompositeOperation="destination-out",i.fillStyle=C,i.fillRect(0,0,_*0.35,qe),i.globalCompositeOperation="source-over"}function J(_,C,M,Ce,fe,ve,ce,Ie){for(let[K,_e]of ve??[]){if(_e<=C||K>=C+M)continue;let ge=(Math.max(C,K)-C)*_/M,o=(Math.min(C+M,_e)-C)*_/M,s=Math.max(2,o-ge);if(i.fillStyle=Ue(a.read,0.7),i.beginPath(),i.roundRect)i.roundRect(ge,qe-2,s,2,1);else i.rect(ge,qe-2,s,2);i.fill()}if(ce||Ce.length<2){i.beginPath(),i.moveTo(0,qe-Lt),i.lineTo(_,qe-Lt),i.strokeStyle=ce?Ue(a.muted,0.8):Ue(se(),0.45),i.lineWidth=1.4,i.lineCap="round",i.stroke(),He(_);return}let re=fe.map((K)=>({x:(K.t-C)*_/M,y:qe-Lt-Math.min(1,Math.max(0,K.v))*(qe-Bs-Lt)}));if(Ce[0].v===0&&re[0].x>0.5)re.unshift({x:0,y:qe-Lt});if(Ce.at(-1).v===0)re.at(-1).y=qe-Lt;let Pe=i.createLinearGradient(0,0,0,qe);Pe.addColorStop(0,Ue(a.write,0.3)),Pe.addColorStop(1,Ue(a.write,0)),i.beginPath(),xe(re),i.lineTo(re.at(-1).x,qe),i.lineTo(re[0].x,qe),i.closePath(),i.fillStyle=Pe,i.fill();let Ve=i.createLinearGradient(0,0,_,0),ze=[];for(let[K,_e]of ve??[]){let ge=Math.max(C,K),o=Math.min(C+M,_e);if(o>ge)ze.push([(ge-C)*_/M,"read"],[(o-C)*_/M,"write"])}let Se=m?.doing;if(Se?.kind==="tool"||Se?.kind==="compaction"){let K=Math.max(C,C+M-Se.ms);if(C+M>K)ze.push([(K-C)*_/M,Se.kind==="tool"?"tool":"read"],[_,"write"])}ze.sort((K,_e)=>K[0]-_e[0]);let pe="write",Me=(K,_e)=>Ve.addColorStop(Math.max(0,Math.min(1,K/_)),Ue(a[_e],0.25+0.75*Math.min(1,K/_)));Me(0,pe);for(let[K,_e]of ze){if(_e===pe)continue;Me(K,pe),Me(K,_e),pe=_e}if(Me(_,pe),i.beginPath(),xe(re),i.strokeStyle=ce?Ue(a.muted,0.8):Ve,i.lineWidth=1.4,i.lineJoin="round",i.lineCap="round",i.stroke(),Ie&&!ce){let K=re.at(-1),_e=Math.min(K.x,_-4),ge=Se?.kind==="tool"?a.tool:m?.gauge?.prompt||m?.gauge?.reading?a.read:m?.gauge?.render&&m?.status==="idle"?a.render:a.write;for(let[o,s]of[[5.5,0.22],[2.2,1]])i.fillStyle=Ue(ge,s),i.beginPath(),i.arc(_e,K.y,o,0,7),i.fill()}He(_)}let Xe=()=>F===null&&!Oe.matches&&(m?.status==="streaming"||Boolean(m?.turn?.active));function X(_,C=!1){if(!m||e.disabled)return;let M=Xe(),Ce=m.status==="streaming"&&I===30?0:200,fe=g();if(!Z||Oe.matches)Z=[...fe];else{let p=Math.min(1,Math.max(0,_-de)/1000*9);for(let T=0;T<3;T++)Z[T]+=(fe[T]-Z[T])*Math.min(0.3,p)}if(de=_,B=fe.some((p,T)=>Math.abs(p-Z[T])>2),!B)Z=[...fe];let ve=Oe.matches?1:Y(_);if(ve>=1)y=null;let ce=B||ve<1;if(M&&!C&&!ce&&_-f<Ce)return;let Ie=!M&&q;q=M;let re=M?Math.min(1500,Math.max(0,_-le)):0,Pe=I*1000,Ve=G.at(-1)?.t,ze=F!==null?F:M?m.generatedAt+re:Ve&&m.generatedAt-Ve<Pe?Ve:m.generatedAt,Se=ze-Pe,pe=Math.max(40,ue()-j-8),Me=G.filter((p)=>p.t>=Se&&p.t<=ze),K=Math.max(1,...Me.map((p)=>p.v));w=M?Gr(w,[K],Math.min(200,_-f)):K,f=_;let _e=u(Me.map((p)=>({t:p.t,v:p.v/w})),_,!M),ge=!Me.some((p)=>p.v>0),o=m.gauge?.bands,s=[I,F??"",pe,n.width,n.height,me,ge,Me.length,Me[0]?.t??0,Me.at(-1)?.t??0,Me.at(-1)?.v??0,Math.round(w*10),o?.length??0,o?.at(-1)?.[1]??0,m?.doing?.kind??"",Math.round((m?.doing?.ms??0)/1000)].join("|");if(!C&&!M&&!Ie&&!ce&&s===S)return;S=s,ae(pe,Se,Pe,Me,_e,o,ge,M,ve)}function Ke(_,C,M,Ce=!1){let fe=performance.now();if(M)me=M;if(m!==_)le=fe;m=_,ne=C,A(),F=_?Kt(_.recording,_.generatedAt):null;let ve=I===3600&&_?.seriesWide?.v?.length?"seriesWide":I>30?"seriesLong":"series";G=_?Dr(_,_[ve]?.v?.length?ve:"series"):[];let ce=I===30?ne.clock30:I===300?ne.clock5:ne.clock60;c.textContent=F===null?ce:`${ce} · ${ne.ended}`,e.setAttribute("aria-label",`${ne.clockAria}: ${c.textContent}`),e.title=F===null?c.textContent:`${c.textContent} · ${new Date(F).toLocaleString()}`,X(fe,Ce)}function oe(){I=R[0],w=1,m=null,me="idle",S="",q=!1,Z=null,B=!1,y=null,u([],0),i.clearRect(0,0,n.width,n.height)}function ye(){a=zt(r),S="",Z=null,X(performance.now(),!0)}e.addEventListener("click",()=>{I=R[(R.indexOf(I)+1)%R.length],w=1,u([],0),Ke(m,ne,void 0,!0),t?.()});function ie(){if(Oe.matches||!m)return;y=performance.now(),X(y)}function Q(){return Xe()||B||y!==null}return{update:Ke,paint:X,reset:oe,retheme:ye,reveal:ie,animating:Q,get seconds(){return I}}}var Ee=(e,t,r)=>{let n=document.createElement(e);if(t)n.className=t;if(r!==void 0)n.textContent=r;return n};function Pt(e){let t=Number(e)||0;if(t>=1e9)return`${(t/1e9).toFixed(t>=10000000000?0:1)}B`;if(t>=1e6)return`${(t/1e6).toFixed(t>=1e8?0:1)}M`;if(t>=1e4){let r=Math.round(t/1000);return r>=1000?`${(t/1e6).toFixed(1)}M`:`${r}k`}if(t>=1000)return`${(t/1000).toFixed(1)}k`;return String(Math.round(t))}function Gt(e,t=0){let n=((Number(e)||0)*100).toFixed(t);if(t>0)n=n.replace(/\.?0+$/,"");return`${n}%`}function Br(e){let t=Number(e)||0;if(t<=0)return"—";if(t<1000)return`${Math.round(t)} ms`;return`${(t/1000).toFixed(t<1e4?1:0)} s`}function vn(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`$${e.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}`;return`$${e.toFixed(Math.abs(e)>=10?2:4)}`}function Wr(e){let t=Number(e);if(!Number.isFinite(t)||t<1000)return"";let r=Math.floor(t/1000);if(r<60)return`${r}s`;let n=Math.floor(r/60);if(n<60)return`${n}m ${String(r%60).padStart(2,"0")}s`;return`${Math.floor(n/60)}h ${String(n%60).padStart(2,"0")}m`}var Kr=`.totals-grid {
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
`;var zr=[{key:"input",label:"In",share:"prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included, and their share of the prompt"},{key:"output",label:"Out",share:"generated",hint:"tokens written in the answers, subagents included, and their share of the generated tokens"},{key:"reasoning",label:"Think",share:"generated",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}];function jr(e){let t=e.getRootNode();(t.head??t).append(Ee("style","",Kr));let r=new Map;e.textContent="";for(let n of zr){let i=Ee("div",["cell",n.top?"cell-top":""].filter(Boolean).join(" ")),c=Ee("span","cell-label",n.label),a=Ee("span","cell-value","0"),u=Ee("i","cell-share","");a.append(u),i.append(c,a),i.title=n.hint,e.append(i),r.set(n.key,{value:a,share:u})}return r}var Un=new WeakMap;function Yr(e,t,r=!1){Ks(e,t);for(let{value:n}of e.values()){let i=n.textContent;if(r&&Un.has(n)&&Un.get(n)!==i)n.animate([{opacity:0.45,transform:"translateY(.3em)"},{opacity:1,transform:"none"}],{duration:520,easing:"cubic-bezier(.16, 1, .3, 1)"});Un.set(n,i)}}function Ks(e,t){let r=t.totals??{},n=r.prompt||0,i=r.generated||0;for(let c of zr){let a=e.get(c.key);if(!a)continue;if(!t.totals){a.value.firstChild.textContent="—",a.share.textContent="";continue}let u=r[c.key]??0;if(c.key==="ttft"){a.value.firstChild.textContent=t.live?.ttftMs>0?Br(t.live.ttftMs):"—",a.share.textContent="";continue}if(c.key==="cacheHitRate"){a.value.firstChild.textContent=n>0?Gt(u,0):"—",a.share.textContent="";continue}if(a.value.firstChild.textContent=Pt(u),c.key==="cacheRead"){a.share.textContent=r.cacheWrite>0?`write ${Pt(r.cacheWrite)}`:"";continue}let R=c.share==="prompt"?n:c.share==="generated"?i:0;a.share.textContent=R>0?Gt(u/R,1):""}}var Jr=24;function qr(e){let t=Number(e?.total)||0,r=Number(e?.cache)||0,n=Number(e?.processed)||0,i=Number(e?.timeMs)||0,c=t-r;if(!(c>0))return{share:1,leftMs:null};let a=Math.min(c,Math.max(0,n-r)),u=a/c,R=a>0&&i>0&&u<1?(c-a)*i/a:null;return{share:u,leftMs:R}}var Qr=(e,t)=>t?`${e} · ${t}`:e,zs=(e)=>e.length>Jr?`${e.slice(0,Jr-1)}…`:e;function wn(e,t){if(!e)return null;let r=Wr(e.ms);if(e.kind==="compaction")return Qr(t.compactingNow,r);if(e.kind==="tool"){let n=typeof e.name==="string"&&e.name?zs(e.name):"";return Qr(n?`${t.runningTool} ${n}`:t.toolRunning,r)}return null}var js="cubic-bezier(.16, 1, .3, 1)",Nn="cubic-bezier(.4, 0, 1, 1)";function Zr(e,t,{move:r=!0,direction:n=1,stagger:i=0,all:c=!1}={}){let a=e.textContent;if(a===t&&!c)return;let u=[...a],R=[...t],I=u.length-R.length,m=R.map((G,w)=>{let le=Ee("span","d");le.append(Ee("span","g",G));let f=u[w+I]??"";if(!r||!c&&f===G)return le;if(le.style.setProperty("--i",String(w)),le.style.setProperty("--dir",String(n)),le.style.setProperty("--stagger",`${i}ms`),f&&f!==G)le.dataset.was=f;le.classList.add("roll");let F=(ne)=>{if(ne.animationName!=="roll-in")return;le.removeEventListener("animationend",F),le.classList.remove("roll"),delete le.dataset.was};return le.addEventListener("animationend",F),le});e.replaceChildren(...m)}var Mo=(e,{delay:t=0,distance:r=6,duration:n=460}={})=>e.animate([{opacity:0,transform:`translateY(${r}px)`},{opacity:1,transform:"none"}],{duration:n,delay:t,easing:js,fill:"backwards"});var es=(e)=>{let t=e.trim();if(!t)return"";let n=(t.split(":")[0]??"").toLowerCase();return n.endsWith("-gguf")?n.slice(0,-5):n},ts=(e,t)=>{let r=es(e),n=es(t);if(!r||!n)return!1;if(r===n)return!0;return r.endsWith(`/${n}`)||n.endsWith(`/${r}`)};var jt=["read","wait","write","tool"],Ot=(e,t)=>t==="read"?e.readMs:t==="wait"?e.waitMs:t==="write"?e.writeMs:e.toolMs,os=(e)=>{let t=null;for(let r of jt)if(Ot(e,r)>0&&(t===null||Ot(e,r)>Ot(e,t)))t=r;return t},ns=(e)=>{let t=e;if(!t||typeof t!=="object")return null;if(![t.totalMs,t.readMs,t.waitMs,t.writeMs,t.toolMs].every((i)=>typeof i==="number"&&Number.isFinite(i)&&i>=0))return null;let n=t;if(n.totalMs<=0||Math.abs(n.readMs+n.waitMs+n.writeMs+n.toolMs-n.totalMs)>1)return null;return n};var st="—",Yt=(e)=>Number.isFinite(e)?e===0?"0":e.toFixed(e>=100?0:1):st,Ln=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:st,ko=(e)=>`${100*Math.max(0,Math.min(1,e||0))}%`,Dt=(e)=>{if(!Number.isFinite(e))return st;let t=Math.round(e/1000);if(t<60)return`${e<1e4?(e/1000).toFixed(1):t}s`;if(t<3600)return`${Math.floor(t/60)}m${t%60?` ${t%60}s`:""}`;return`${Math.floor(t/3600)}h ${t%3600/60}m`},We=(e,t)=>{if(e.textContent!==t)e.textContent=t};function rs(e,{onWindow:t,totals:r=!1,expandedClock:n}={}){if(n)e.dataset.dial="large";let i=e.attachShadow({mode:"open"}),c=Ee("div");c.id="root",c.innerHTML=`
    <button type="button" class="hero" aria-expanded="false" aria-controls="facts">
      <span class="dial-face" aria-hidden="true">
        <canvas class="dial"></canvas>
        ${n?'<span class="dial-scale"><span>0</span><span class="dial-limit"></span></span>':""}
      </span>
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
    <div class="receipt" hidden><div class="receipt-in"></div></div>
    <div class="fold"><div class="fold-in"><div class="rows" id="facts" role="group"></div></div></div>`,i.append(Ee("style","",`${Nr}
${wr}`),c);let a=(l)=>c.querySelector(l),u=a(".hero"),R=a(".value"),I=a(".unit"),m=a(".state"),G=a(".sparkrow"),w=a(".receipt"),le=a(".fold"),f=Vr(a(".dial"),c,a(".dial-limit")),F=Fr(G,t,c),ne=a(".rows"),me=new Map,S=Nt.en,q=!1,Z=null,de=!0,B=null,y="",te="",j=null,se=null,Y=null,g=null,A=0,ue=null,xe=!1,ae=null,He=500,J=null,Xe=0,X=0,Ke=0,oe=!1,ye=()=>!de&&!document.hidden&&!Oe.matches;function ie(l=!1){let h=document.documentElement?.dataset?.ocTheme??"";if(!l&&(e.dataset.ocTheme??"")===h)return;e.dataset.ocTheme=h,f.retheme(),F.retheme()}new MutationObserver(()=>ie()).observe(document.documentElement,{attributes:!0,attributeFilter:["data-oc-theme"]});function Q(){let l=B?.gauge?.mac,h=l?.pressure==="warning"||l?.pressure==="critical",U=0,k=q;u.setAttribute("aria-expanded",String(q));for(let[P,Te]of me){let Ae=q;if(P==="memory"){if(Ae=B?.gauge?.macSupported!==!1&&(q||h),Ae&&!q)k=!0}if(P==="tree")Ae=q&&B?.subagents?.running>0;if(!Ae&&Z===P)Z=null;let je=Ae&&Z===P;if(_(Te,Ae),Te.row.inert=!Ae,Ae)Te.row.style.setProperty("--i",String(U++));Te.row.classList.toggle("open",je),Te.button.setAttribute("aria-expanded",String(je)),Te.detail.inert=!je}c.dataset.fold=k?"open":"closed"}function _(l,h){if(h)l.leaving?.cancel(),l.leaving=null,l.row.hidden=!1;else if(!l.row.hidden&&!l.leaving){if(!ye()){l.row.hidden=!0;return}l.leaving=l.row.animate([{opacity:1,transform:"none"},{opacity:0,transform:"translateY(-5px)"}],{duration:260,easing:Nn,fill:"forwards"}),l.leaving.onfinish=()=>{l.row.hidden=!0,l.leaving?.cancel(),l.leaving=null}}}u.addEventListener("click",()=>{if(q=!q,!q)Z=null;if(Q(),B)eo(B,Boolean(Kt(B.recording,B.generatedAt)))});function C(l){let h=Ee("div","row");h.dataset.fact=l,h.innerHTML=`<button type="button" class="line" aria-expanded="false" aria-controls="detail-${l}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${l}"></div></div>`;let U=h.querySelector("button"),k={row:h,button:U,label:h.querySelector(".k"),value:h.querySelector(".v"),detail:h.querySelector(".in")};return U.addEventListener("click",()=>{Z=Z===l?null:l,Q()}),me.set(l,k),ne.append(h),k}function M(l){let h=Ee("div","item"),U=Ee("span","k"),k=Ee("span","v");return h.append(U,k),l.append(h),(P,Te,Ae=!1)=>{h.hidden=Ae,We(U,S[P]),We(k,Te)}}function Ce(l,h){let U=Ee("div","meters"),k=Array.from({length:h},()=>{let P=Ee("div","meter"),Te=Ee("i","fill");return P.append(Te),U.append(P),Te});return l.append(U),k}let fe=C("reply"),ve=C("tree"),ce=C("model"),Ie=C("memory"),re=Ee("div","segs"),Pe=Ee("div","sub"),Ve=jt.map((l)=>Ee("i",`seg ${l}`));re.append(...Ve),fe.detail.append(re,Pe);let ze=M(fe.detail),Se=M(fe.detail),pe=M(fe.detail),Me=M(fe.detail),K=M(ce.detail),_e=M(ce.detail),ge=M(ce.detail),[o,s]=Ce(ce.detail,2),p=M(ce.detail),T=Ee("div","sub id");ce.detail.append(T);let L=r?Ee("div","totals-grid"):null;if(L)L.setAttribute("role","group"),le.after(L);let V=L&&jr(L),[z]=Ce(Ie.detail,1),tt=M(Ie.detail),we=M(Ie.detail),wo=M(Ie.detail),Zt="";function eo(l,h){let U=l?.gauge,k=U?.lastTurn,P=ns(k?.split),Te=In(l),Ae=k?.askMs>=1000?k.askMs:0,je=P?os(P):null,ot=Ae>0&&(!je||Ae>Ot(P,je));We(fe.label,S.took);let nt=P?Dt(P.totalMs+(ot?Ae:0)):st,it=Number.isSafeInteger(k?.tokens)&&k.tokens>0?k.tokens:null;We(fe.value,q&&it!==null?`${nt} · ${it.toLocaleString(e.lang==="zh"?"zh-CN":"en-US")} ${S.tokens}`:nt);let It=jt.filter((Le)=>P&&Ot(P,Le)>=50).map((Le)=>`${Dt(Ot(P,Le))} ${S[Le]}`);if(Ae)It.push(`${Dt(Ae)} ${S.askYou}`);We(Pe,It.join(" · ")),re.hidden=!P,Ve.forEach((Le,ut)=>{Le.style.width=ko(P?Ot(P,jt[ut])/P.totalMs:0)});let at=!h&&!Te&&k?.endedAt&&k.endedAt!==ae&&xe;if(at)f.land();if(at&&ye())Y?.cancel(),Y=re.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});let ct=P?[`${S.took} <b>${nt}</b>`,it!==null?`<b>${it.toLocaleString(e.lang==="zh"?"zh-CN":"en-US")}</b> ${S.tokens}`:""].filter(Boolean).join(" · "):"";No(Te||q?"":ct,Boolean(at)),ae=k?.endedAt,xe=Te,ze("mostly",ot?S.askYou:je?S[je]:st);let ro=k?.tokensPerSecond;Se("speed",Number.isFinite(ro)?`${Yt(ro)} ${S.unit} · ${k.source==="estimate"?S.estimated:S.measured}`:st),pe("firstWord",Dt(Te?l.live?.ttftMs:k?.ttftMs??l?.live?.ttftMs));let pt=U?.engineTps,At=l?.live?.lastStep?.tps;Me(pt>0?"engineSpeed":"lastStep",`${Yt(pt>0?pt:At)} ${S.unit}`,!(pt>0||At>0));let _t=U?.chatModel,lt=U?.model,ke=l?.cost;We(ce.label,S.model),We(ce.value,_t?.name||st),We(T,_t?.id||"");let Fe=[_t&&lt&&ts(_t.id,lt.id)?S.thisModel:lt?.name,lt?.quant].filter(Boolean).join(" · ");ce.button.title=[_t?.id,lt&&`${S.engineHolds}: ${Fe}`].filter(Boolean).join(" · "),p("engineHolds",Fe||st),K("cost",vn(ke?.billed?.total));let Ge=ke?.mode==="api"&&Number.isFinite(ke.total)&&(ke.coverage>0||!ke.lowerBound);_e("listValue",Ge?`${ke.lowerBound?"≥ ":""}${vn(ke.total)}`:l?.totals?.steps?S.noPrice:st);let rt=l?.live?.lastStep,Mt=rt&&rt.total-rt.tokens+rt.cacheRead+rt.cacheWrite,kt=Mt>0?rt.cacheRead/Mt:null,dt=l?.totals?.prompt>0?l.totals.cacheHitRate:null;if(ge("cacheHit",dt===null?st:`${kt===null?st:Gt(kt,0)} ${S.step} · ${Gt(dt,0)} ${S.total}`),o.style.width=ko(kt),s.style.width=ko(dt),L){if(L.hidden=!l?.totals,!L.hidden)Yr(V,l,ye())}let $e=U?.mac;We(Ie.label,S.memory);let Po=["warning","critical"].includes($e?.pressure);We(Ie.value,`${Ln($e?.usedBytes)}${Po?` · ${S[$e.pressure]}`:""}`),Ie.row.classList.toggle("warning",$e?.pressure==="warning"),Ie.row.classList.toggle("critical",$e?.pressure==="critical"),tt("totalMemory",Ln($e?.totalBytes)),we("swap",Ln($e?.swapUsedBytes)),wo("pressure",S[$e?.pressure]??st),z.style.width=ko($e?.totalBytes>0?$e.usedBytes/$e.totalBytes:0);let yt=l?.subagents?.active??[];We(ve.label,S.tree),We(ve.value,String(l?.subagents?.running??0));let Xt=yt.map((Le,ut)=>[Le.title||`${S.subagent} ${ut+1}`,`${Yt(Le.tps)} ${S.unit}`,Number.isFinite(Le.generated)&&`${Pt(Le.generated)} ${S.tokens}`].filter(Boolean).join(" · "));if(l?.subagents?.running>yt.length)Xt.push(`+${l.subagents.running-yt.length}`);let Vt=JSON.stringify(Xt);if(Vt!==Zt)Zt=Vt,ve.detail.replaceChildren(...Xt.map((Le)=>Ee("div","sub",Le)));return Q(),Boolean(at)}let mt=w.querySelector(".receipt-in"),gt=0;function Ht(){clearTimeout(gt),gt=0,g=null,w.hidden=!0,w.removeAttribute("data-open"),w.dataset.body=""}function No(l,h){if(l){if(w.dataset.body!==l)w.dataset.body=l,mt.innerHTML=l;let U=Boolean(g);if(clearTimeout(gt),gt=0,g=null,!w.hidden&&!U)return;if(w.hidden=!1,w.removeAttribute("data-open"),w.getBoundingClientRect(),ye()&&h)gt=setTimeout(()=>w.setAttribute("data-open",""),320);else w.setAttribute("data-open","")}else if(!w.hidden&&!g){if(!ye()){Ht();return}w.removeAttribute("data-open"),g=!0,gt=setTimeout(Ht,340)}}function Lo(l,h){if(m.title=h||"",h)m.hidden=!1,m.removeAttribute("aria-hidden"),We(m,h);if(te===l&&(h&&j===m||!h&&!j))return;let U=j;if(te=l,se?.cancel(),se=null,!h){if(j=null,U===m&&ye())m.setAttribute("aria-hidden","true"),se=m.animate([{opacity:1},{opacity:0}],{duration:200,easing:Nn}),se.onfinish=()=>{if(!j)m.hidden=!0,We(m,""),se=null};else m.hidden=!0,We(m,"");return}if(j=m,ye())se=Mo(m)}function to(l){if(ue=null,document.hidden)return;let h=Math.min(0.05,Math.max(0,(l-A)/1000)),U=f.frame(h,l);if(A=l,F.paint(l),ye()&&(U||!G.hidden&&!G.disabled&&no()))ue=requestAnimationFrame(to)}let oo=0,no=()=>performance.now()<oo;function E(l,h){let U=Number(l)<Number(R.textContent);Zr(R,l,{move:ye(),direction:U?-1:1,all:h,stagger:h?55:0}),Xe=performance.now()}function O(){if(X=0,J===null)return;let l=J;J=null,E(l,!1)}function b(l,h=""){if(l!==B)Ke=performance.now();B=l,y=h;let U=Boolean(Kt(l?.recording,l?.generatedAt)),k=l?.status,P=l?.gauge,Te=l?.live?.lastStep,Ae=k==="idle",je=k?.startsWith("waiting-"),ot=!je&&P?.prompt?.total>0?P.prompt:null,nt=Ae&&!ot?P?.render:null,it=l?.doing??null,It=!je&&it?.kind==="compaction",at=ot?qr(ot):null,ct=!je&&!ot?l?.gauge?.reading??null:null,ro=(l?.generatedAt??Date.now())+Math.min(1500,performance.now()-Ke),pt=P?.engineTps??Te?.tps,At=Lr(l?.stream,S),_t=P?.lastTurn?.tokensPerSecond,lt=!In(l)&&!ot&&!ct&&!It&&!At&&Number.isFinite(_t),ke=k,Ne="",Fe=null;if(!l)ke="notice",Ne=h||S.connecting;else if(At&&!ot&&!nt)ke="connection",Ne=At;else if(je)Ne=k==="waiting-question"?S.waitingQuestion:S.waitingPermission;else if(It)ke="compaction",Fe=at?at.share:null,Ne=wn(Fe===null?{...it,ms:null}:it,S);else if(ot){if(ke=ot.kind,Fe=at.share,Ne=ke==="compaction"?S.compacting:S.reading,at.leftMs!==null)Ne+=` · ${Dt(at.leftMs)} ${S.left}`}else if(ct){if(ke="reading",Fe=Number.isFinite(ct.share)?ct.share:null,Ne=S.reading,ct.newTokens>0)Ne+=` · ${Pt(ct.newTokens)} ${S.newTokens}`}else if(it?.kind==="tool")ke="tool",Ne=wn({...it,ms:null},S);else if(k==="tool")Ne=S.toolRunning;else if(k==="failed")Ne=S.failed;else if(nt){ke="render";let ut=nt.step;if(ut?.max>0)Fe=ut.value/ut.max;Ne=[ut?`${S.render} ${ut.value} / ${ut.max}`:S.render,nt.state!=="queued"&&nt.startedAt&&Dt(l.generatedAt-nt.startedAt),nt.queued>0&&`${nt.queued} ${S.queued}`].filter(Boolean).join(" · ")}else if(Ae&&lt)Ne=Te&&!Number.isFinite(pt)?S.tooShort:S.lastReply;else if(k==="streaming"&&Number.isFinite(l?.live?.tps)&&l.live.tps>0)Ne=S.write;else if(Number.isFinite(pt)){if(!n?.open)Ne=`${S.lastStep} ${Yt(pt)} ${S.unit}`}else if(Ae)if(Te)Ne=S.tooShort;else Ne=P?.lastTurn||l.totals?.steps?S.lastReply:S.noReplyYet;Lo(ke,Ne);let Ge=!l?"idle":At?"dropped":je?"waiting":It?Fe!==null?"reading":"chase-read":ot?"reading":ke==="reading"?"reading":ke==="tool"?"tool":k==="failed"?"failed":ke==="render"?"render":k==="streaming"?"writing":"idle",rt=Ge==="writing",Mt=!At&&Number.isFinite(l?.live?.tps)?Math.max(0,l.live.tps):null,kt=lt?_t:rt||Mt===null?Mt:0,dt=Yt(kt),$e=`${S.unit}${lt?` ${S.avg}`:rt?` ${S.now}`:""}`;I.hidden=kt===null;let Po=rt||Ge==="reading"||Ge==="tool"||Ge==="compaction"||Ge==="chase-read"||Ge==="render";if(R.classList.toggle("stale",!Po),c.dataset.phase=Ge,(Ge==="reading"||Ge==="render")&&Fe!==null)dt=String(Math.round(Fe*100)),$e="%",I.hidden=!1,R.classList.remove("stale");let yt=ke==="compaction"&&Fe===null||Ge==="tool"?it?.ms:Ge==="reading"&&Fe===null&&ct?ro-ct.since:null;if(Number.isFinite(yt))dt=String(Math.max(0,Math.floor(yt/1000))),$e="s",I.hidden=!1;f.set({phase:Ge,share:Fe,indeterminate:Ge==="reading"&&Fe===null,speed:rt?Mt:0,peak:l?.rates?.peak,lastSpeed:lt?_t:pt,still:de||U});let Xt=l&&(l.series?.v?.length||Te||P?.lastTurn||rt),Vt=Boolean(Xt)&&!n?.open;G.hidden=!Vt,G.disabled=!Vt,F.update(l,S,Ge);let Le=eo(l,U);if(Ge==="writing"&&!Le&&ye()&&dt!==R.textContent){if(J=dt,X===0)X=setTimeout(O,Math.max(0,Xe+He-performance.now()))}else if(clearTimeout(X),X=0,J=null,dt!==R.textContent||Le)E(dt,Le&&ye());if(I.textContent!==$e){if(I.textContent=$e,ye())Mo(I,{distance:4,duration:360})}if(l&&de)c.getBoundingClientRect(),c.removeAttribute("data-still"),de=!1;if(l&&!oe&&!document.hidden)oe=!0,v();return oo=l?.series?.v?.length&&F.animating()?performance.now()+1500:0,ee(),Le}function v(){if(Oe.matches)return;f.ignite(),F.reveal(),[...L?.children??[]].forEach((l,h)=>Mo(l,{delay:180+h*45,duration:620}))}function ee(){if(ue!==null||!ye())return;if(!f.busy()&&(G.hidden||G.disabled||!no()))return;A=performance.now(),ue=requestAnimationFrame(to)}document.addEventListener("visibilitychange",()=>{if(!document.hidden)ee()});function W(){if(ue!==null)cancelAnimationFrame(ue);ue=null,de=!0,c.setAttribute("data-still","");for(let l of[se,Y])l?.cancel();se=Y=null,Z=j=ae=null,te="",q=xe=!1,clearTimeout(X),X=0,J=null,Ht();for(let l of me.values())l.leaving?.cancel(),l.leaving=null;f.reset(),F.reset(),b(null)}function De(l){S=l.locale?.toLowerCase().startsWith("zh")?Nt.zh:Nt.en,e.lang=S===Nt.zh?"zh":"en",e.dataset.pointer=l.device?.pointer??"",u.title=S.facts,ne.setAttribute("aria-label",S.facts),L?.setAttribute("aria-label",S.sessionTotals),ie(!0),b(B,y)}Oe.addEventListener("change",()=>{if(Oe.matches){for(let l of[se,Y])l?.cancel();se=null,m.hidden=j!==m,f.still()}b(B,y)});let Ze=-1;return new ResizeObserver(()=>{if(e.clientWidth===Ze)return;Ze=e.clientWidth,requestAnimationFrame(()=>b(B,y))}).observe(e),n?.addEventListener("toggle",()=>b(B,y)),ie(),W(),{render:b,reset:W,configure:De,get seconds(){return F.seconds}}}var Uo=En(),vo=document.querySelector("#root"),$t=rs(vo,{totals:!0,onWindow:Gn}),qt=null,Pn="",Jt=0,ss,Qt=0,yo=0,Co=!1,is="Open a chat to read its usage.";new ResizeObserver(()=>{let e=Math.max(24,Math.ceil(vo.getBoundingClientRect().height)+2);if(!Co||e===yo)return;yo=e,Uo.setHeight(e).catch(()=>{if(e===yo)yo=0})}).observe(vo);async function as(e){if(e!==Jt||!qt||document.hidden)return;try{let t=await Uo.serviceRequest({method:"GET",path:"/state",query:{session:qt,model:Pn,surface:"status",window:String($t.seconds)}});if(e!==Jt)return;let r=JSON.parse(t.body);if(!r.ok)throw Error(r.error||"Gauge cannot read this session.");$t.render(r),Qt=0}catch(t){if(e!==Jt)return;Qt++;let r=t instanceof x&&["NO_SERVICE","NOT_GRANTED","DISABLED"].includes(t.code);$t.render(null,r?"Allow the local service in Settings → Extensions.":t.message||"Gauge could not read this session.")}if(e===Jt)ss=setTimeout(()=>void as(e),Qt?Math.min(5000,500*2**Qt):500)}function Gn(){clearTimeout(ss),as(++Jt)}function cs(e){let t=e?.id??null,r=typeof e?.model==="string"?e.model:"";if(qt===t&&r===Pn&&Co)return;if(!Co||qt!==t)$t.reset(),Qt=0;if(Co=!0,qt=t,Pn=r,!t)$t.render(null,is);Gn()}Uo.onReady((e)=>{fn(e,document.documentElement),$t.configure(e),is=vo.lang==="zh"?"打开会话以查看用量。":"Open a chat to read its usage.",cs(e.session)});Uo.onSession(cs);document.addEventListener("visibilitychange",Gn);})();
