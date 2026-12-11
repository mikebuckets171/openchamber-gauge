(()=>{var N="openchamber.sdk",L=1;var yo=`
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
`;function Cn(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let r=new WeakMap;e.addEventListener("scroll",(n)=>{let i=n.target===e?t:n.target;if(!(i instanceof Element))return;if(!i.hasAttribute("data-oc-scrolling"))i.setAttribute("data-oc-scrolling","");let c=r.get(i);if(c!==void 0)clearTimeout(c);r.set(i,setTimeout(()=>{r.delete(i),i.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var es=`(${Cn.toString()})(document);`;var Co=128,vo=65536;var Zt=128;var eo=65536;var Uo=8000,wo=192000,No=120000;var vn=(e)=>{let t=[],r=0,n=0;return{push:(i)=>{t.push(i),n+=i.length;while(n-r>e&&t.length>1){let c=t.shift();n-=c?.length??0,r=0}},pull:(i)=>{let c=0;while(c<i.length&&t.length>0){let a=t[0],u=Math.min(i.length-c,a.length-r);if(i.set(a.subarray(r,r+u),c),c+=u,r+=u,r>=a.length)t.shift(),n-=a.length,r=0}i.fill(0,c)},clear:()=>{t.length=0,r=0,n=0},get size(){return n-r}}};var Ln=/^[a-z][a-z0-9-]{0,39}$/;var Un=(e)=>Object(e)===e&&!Array.isArray(e),Lo=(e,t)=>Object.keys(e).every((r)=>t.includes(r)),wn=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Nn=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Pn=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let r of e){if(!Un(r)||!Ln.test(r.id)||!wn(r.label))return!1;if(r.disabled!==void 0&&r.disabled!==!0&&r.disabled!==!1)return!1;if(t.has(r.id))return!1;if(t.add(r.id),r.kind==="button"){if(!Lo(r,["kind","id","label","disabled"]))return!1;continue}if(r.kind!=="select"||!Lo(r,["kind","id","label","value","options","disabled"]))return!1;if(!Nn(r.value)||!Array.isArray(r.options)||r.options.length<1||r.options.length>16)return!1;let n=new Set;for(let i of r.options){if(!Un(i)||!Lo(i,["value","label"])||!Nn(i.value)||!wn(i.label)||n.has(i.value))return!1;n.add(i.value)}if(!n.has(r.value))return!1}return!0};var Gn=["{id}","{segment}","{segments+}"];var Js=new Set(Gn);var Dn=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var ti=new Set(Dn);var to=20000000,oo=256;var Po=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,$n=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let r=0;r<e.bytes.byteLength;r+=1)if(e.bytes[r]!==t.bytes[r])return!1;return!0};var Hn=/^[A-Za-z0-9_-]{1,80}$/;var Xn=["left","right","top","bottom"];var Vn=(e,t=0,r={remaining:16000})=>{if(--r.remaining<0||t>=32)return!1;if(e===null)return!0;let n=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let i of n)if(!Vn(i,t+1,r))return!1;return!0},Go=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(Go);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(Go)}return String(e)===e||Number.isFinite(e)},Do=(e)=>{try{if(String(e.id)!==e.id||!Hn.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Xn.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Vn(e.data)||!Go(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Fn=/^[0-9a-f]{7,64}$/i,Bn=(e)=>Fn.test(e),$o=255,Wn=(e,t,r)=>({openSurface:(n,i)=>e({channel:N,v:L,type:"open-surface",id:t(),payload:i===void 0?{surfaceId:n}:{surfaceId:n,options:i}}),openCommit:(n)=>Bn(n)?e({channel:N,v:L,type:"open-commit",id:t(),payload:{sha:n}}):r("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:n})=>{let i=n.trim();if(!i||i.length>$o)return r(`Base must contain 1 to ${$o} characters.`);return e({channel:N,v:L,type:"open-walkthrough",id:t(),payload:{base:i}})}});var Xo=2000;var zn=["file","directory","other","missing"],Vo=(e)=>Boolean(e&&"sessionId"in e),Fo=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var no=500,ro=32000,jn=16000,Yn=128,Jn=200,so=2000,Qn=16000,qn=80,Zn=200,er=16000;var tr=2000;var Bo=20000,io=1024,ao=2000000;var co=64000,lo=8000,Wo=4000;var Ko=960000;var or=999,nr=1e4,Xt=500,rr=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],sr=["stopped","starting","ready","failed"],ds=new Set(rr),ir=(e)=>ds.has(e),ar=(e)=>e&&ir(e)?e:"HOST_REJECTED",Ct=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(Ct);if(Object(e)===e)return Object.values(e).every(Ct);return!1},cr=(e)=>Ct(e)&&JSON.stringify(e).length<=er,Kn=(e)=>e?.trim().slice(0,Zn)??"",bt=(e)=>{let t=e.id.trim().slice(0,Yn),r=e.title.trim().slice(0,Jn),n=e.url.trim().slice(0,so),i=e.text?.trim().slice(0,Qn),c=e.author?.trim().slice(0,qn),a=e.kind==="pull"?"pull":"issue",u={providerId:e.providerId.trim(),id:t,title:r||t,url:n,kind:a};if(i)u.text=i;if(c)u.author=c;if(a==="pull"){let O=Kn(e.branches?.head),x=Kn(e.branches?.base);if(O&&x)u.branches={head:O,base:x}}if(cr(e.data))u.data=e.data;return u},zo=(e)=>{let t=bt(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},jo=(e)=>{let t={text:e.text.trim().slice(0,jn)};if(e.send)t.send=!0;return t},Yo=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(or,Math.max(0,Math.round(e)))},Jo=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(nr,Math.max(0,Math.ceil(e)))};var vt=(e)=>e.length>0&&e.length<=io&&!e.includes("\x00")&&!e.includes("\\");var Vt=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>tr)return!1;return!e.split("/").some((r)=>r==="."||r==="..")},us=new Set(sr),Qo=(e)=>Boolean(e&&"status"in e&&us.has(String(e.status))&&!("body"in e)),qo=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Zo=(e)=>Boolean(e&&"written"in e&&e.written===!0),en=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),ps=new Set(zn),tn=(e)=>Boolean(e&&"kind"in e&&"size"in e&&ps.has(String(e.kind))&&Number.isFinite(e.size)),on=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),_s=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),Es=(e)=>Object(e)===e?e:null,Ho=(e)=>String(e)===e&&e.length>0,fs=(e)=>{if(!Ho(e.id))return null;if(e.ok===!0){let t={channel:N,v:L,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&Ho(e.error))return{channel:N,v:L,type:"result",id:e.id,ok:!1,error:e.error,code:ar(Ho(e.code)?e.code:void 0)};return null},nn=(e)=>{let t=Es(e);if(!t||t.channel!==N||t.v!==L)return null;if(t.type==="result")return fs(t);if(!_s.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var lr=(e,t,r,n)=>{let i={channel:N,v:L},c=(u)=>u!==void 0&&(!u.trim()||u.length>1024),a=()=>r("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(u)=>{if(c(u.sessionId))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(u.sessionId!==void 0&&!n())return a();return e({...i,type:"session-link",id:t(),payload:{...bt(u),sessionId:u.sessionId}})},sessionUnlink:({url:u,sessionId:O})=>{if(c(O))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!n())return a();let x=u.trim().slice(0,so);if(!x)return r("BAD_PATH","A link URL is required.");return e({...i,type:"session-unlink",id:t(),payload:{url:x,sessionId:O}})}}};var rn=67108864,dr=300000,uo=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),ur=(e)=>Boolean(e&&"status"in e&&"bytes"in e&&Number.isInteger(e.status)&&e.bytes instanceof Uint8Array),pr=(e,t,r,n,i)=>{async function c(a){if(!Vt(a.path))return n();let u=a.responseType==="bytes",O=a.bytes!==void 0||u;if(O&&!i())return r("UNSUPPORTED","This OpenChamber cannot move bytes between a panel and its service.");if(a.bytes!==void 0){if(!(a.bytes instanceof Uint8Array)||a.body!==void 0||a.method==="GET")return r("HOST_REJECTED","Send bytes as a Uint8Array, without a body, on a method other than GET.");if(a.bytes.byteLength>rn)return r("FILE_TOO_LARGE",`Bytes are over ${rn}.`)}let x={channel:N,v:L,type:"service-request",id:t(),payload:a},h=await(O?e(x,dr):e(x));if(u){if(ur(h))return h}else if(uo(h))return h;return r("HOST_REJECTED","Host service request result was empty.")}return c};var _r=(e)=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let r=String(t.mime),n=String(t.dataUrl),i=t.background===null?null:String(t.background);return r===t.mime&&r.length>0&&n===t.dataUrl&&n.startsWith("data:")&&(i===null||i===t.background)}if(t.kind==="symbol"){let r=String(t.symbol),n=t.color===null?null:String(t.color);return r===t.symbol&&r.length>0&&(n===null||n===t.color)}return!1};var Er=(e,t,r,n)=>{let i={channel:N,v:L},c=async(a)=>{if(a.kind!=="projects")r(a.projectId);let u=await e({...i,type:"workspace-read",id:t(),payload:a});if(!u||!("kind"in u)||!("state"in u)||u.kind!==a.kind)return n("Host did not return workspace data.");return u};return{listProjects:async()=>{let a=await c({kind:"projects"});if(a.kind!=="projects")return n("Expected projects.");return a},getProjectIcon:async(a)=>{r(a);let u=await e({...i,type:"project-icon",id:t(),payload:{projectId:a}});if(!_r(u))return n("Host did not return a project icon.");return u},listWorktrees:async(a)=>{let u=await c({kind:"worktrees",projectId:a});if(u.kind!=="worktrees")return n("Expected worktrees.");return u},listSessions:async(a)=>{let u=await c({kind:"sessions",projectId:a});if(u.kind!=="sessions")return n("Expected sessions.");return u}}};var fr=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),Ss=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class I extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var Sr=()=>Promise.reject(new I("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),po=()=>Promise.reject(new I("BAD_PATH",`File path must be 1 to ${io} characters without NUL or backslash.`)),_o=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new I("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},v=(e)=>(e.value+=1,`oc-${e.value}`),sn=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new I("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let r=e.acceptSource??((o)=>o===t.parent),n=e.requestTimeoutMs??Bo,i=new Set,c=new Set,a=new Set,u=new Set,O=new Set,x=new Set,h=new Set,P=new Set,C=new Set,ve=new Set,E=new Set,D=new Set,Q=[],Te=null,_=null,Z=new Set,V=new Set,ce=null,k=null,F=!1,oe=new Map,ie=new Map,W=new Map,z=!1,A={value:0},f=null,ee=null,ne=!1,xe=!1,Ae=null,X=null,Ie=(o)=>{if(!o)return null;return{sessionId:o.id,phase:o.busy?"started":"completed"}},le=(o)=>{t.parent.postMessage(o,"*")},St=()=>{if(z||t.parent===t||D.size===0||f?.features?.lateGenerateResults!==!0)return;le({channel:N,v:L,type:"generate-late-listen"})},B=(o,s)=>{for(let m of o)try{m(s)}catch(T){console.error(T)}},S=(o)=>{if(!(o instanceof MessageEvent))return;if(!r(o.source))return;let s=nn(o.data);if(!s)return;if(s.type==="workspace"){let T=ie.get(s.payload.subscriptionId);if(T)B([T],s.payload.snapshot);return}if(s.type==="shells"){let T=W.get(s.payload.subscriptionId);if(T)B([T],s.payload.snapshot);return}if(s.type==="microphone-audio"){X?.queue.push(s.payload.samples);return}if(s.type==="microphone-ended"){let T=X;if(!T)return;X=null,T.release(),B(T.endedListeners,s.payload.reason);return}if(s.type==="ready"){if(f=s.payload,ee=Ie(s.payload.session),B(i,s.payload),B(c,s.payload.directory),B(a,s.payload.session),ee)B(u,ee);if(B(O,s.payload.connection),B(x,s.payload.settings),B(h,s.payload.item),s.payload.block)B(P,s.payload.block);St();return}if(s.type==="service-event"){B(C,s.payload);return}if(s.type==="generate-late"){if(D.size===0)Q.push(s.payload);else B(D,s.payload);return}if(s.type==="directory"){if(f)f={...f,directory:s.payload.directory};B(c,s.payload.directory);return}if(s.type==="session"){if(f)f={...f,session:s.payload.session};if(!s.payload.session)ee=null;else if(ee?.sessionId!==s.payload.session.id)ee=Ie(s.payload.session);B(a,s.payload.session);return}if(s.type==="session-lifecycle"){ee=s.payload,B(u,s.payload);return}if(s.type==="connection"){if(f)f={...f,connection:s.payload.connection};B(O,s.payload.connection);return}if(s.type==="settings"){if(f)f={...f,settings:s.payload.settings};B(x,s.payload.settings);return}if(s.type==="item"){if(f)f={...f,item:s.payload.item};B(h,s.payload.item);let T=o.ports[0];T?.postMessage(null),T?.close();return}if(s.type==="status-control-event"){B(ve,s.payload);return}if(s.type==="popover-closed"){B(E,s.payload);return}if(s.type==="action"){let T=(K)=>{if(!z)le({channel:N,v:L,type:"action-result",id:s.id,payload:K})},j=_;if(!j){T({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>j(s.payload)).then(()=>T({ok:!0}),(K)=>{let se=(K instanceof Error?K.message:String(K)).trim();T({ok:!1,error:(se||"Action failed.").slice(0,Xt)})});return}if(s.type==="file-open"){let T=s.payload;if(k&&$n(k,T))return;k=T,B(Z,s.payload);return}if(s.type==="file-saved"){B(V,s.payload.version);return}if(s.type==="file-snapshot"){let T=(se)=>{if(!z)le({channel:N,v:L,type:"file-snapshot-result",id:s.id,payload:se})},j=(se)=>T({error:(se.trim()||"Could not read the edited file.").slice(0,Xt)}),K=ce;if(!K){j("This extension does not edit files.");return}Promise.resolve().then(()=>K(s.payload.purpose)).then((se)=>{if(Po(se)>to){j(`The file is over ${to} ${"bytes"in se?"bytes":"characters"}.`);return}if(se.version.length>oo){j(`The snapshot version is over ${oo} characters.`);return}T({snapshot:"bytes"in se?{bytes:se.bytes,version:se.version}:{content:se.content,version:se.version}})},(se)=>j(se instanceof Error?se.message:String(se)));return}if(s.type==="resolve"){let T=(K)=>{le({channel:N,v:L,type:"resolve-result",id:s.id,payload:K})},j=Te;if(!j){T({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>j(s.payload)).then((K)=>T({item:K?bt(K):null}),(K)=>{let se=(K instanceof Error?K.message:String(K)).trim();T({error:(se||"Command failed.").slice(0,Xt)})});return}let m=oe.get(s.id);if(!m)return;if(clearTimeout(m.timer),oe.delete(s.id),s.ok){m.resolve(s.payload);return}m.reject(new I(s.code,s.error))};t.addEventListener("message",S),le({channel:N,v:L,type:"hello"});let R=(o,s=n)=>{if(z||t.parent===t)return Promise.reject(new I("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((m,T)=>{let j=setTimeout(()=>{oe.delete(o.id),T(new I("HOST_TIMEOUT","Host did not answer in time."))},s);oe.set(o.id,{resolve:m,reject:T,timer:j}),le(o)})},g=(o)=>R(o).then(()=>{return}),G={channel:N,v:L},H=(o)=>{if(!z&&t.parent!==t)le(o)},de=()=>H({...G,type:"file-save"}),pe=()=>{if(!z&&t.parent!==t)le({...G,type:"microphone-close",id:v(A)})},Le=async()=>{if(X)throw new I("HOST_REJECTED","The microphone is already open in this frame.");if(f?.features?.microphone!==!0)throw new I("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let o=globalThis.AudioContext;if(typeof o!=="function")throw new I("UNSUPPORTED","This frame has no Web Audio.");let s=new o;if(s.sampleRate<Uo||s.sampleRate>wo)throw s.close().catch(()=>{return}),new I("UNSUPPORTED",`Audio at ${s.sampleRate} Hz is not supported.`);let m=s.state==="suspended"?s.resume().catch(()=>{return}):void 0,T=vn(Math.round(s.sampleRate/4)),j=s.createScriptProcessor(1024,1,1);j.onaudioprocess=(p)=>T.pull(p.outputBuffer.getChannelData(0));let K=s.createMediaStreamDestination();j.connect(K);let se=new Set,tt={queue:T,endedListeners:se,release:()=>{j.onaudioprocess=null,j.disconnect(),T.clear();for(let p of K.stream.getTracks())p.stop();s.close().catch(()=>{return})}};X=tt;try{let p=await R({...G,type:"microphone-open",id:v(A),payload:{sampleRate:s.sampleRate}},No);if(!p||!("opened"in p)||p.opened!==!0)throw new I("HOST_REJECTED","Host did not open the microphone.");if(await m,X!==tt)throw new I("DISCONNECTED","The microphone closed while it was opening.")}catch(p){if(X===tt)X=null;throw tt.release(),pe(),p}return{stream:K.stream,close:()=>{if(X!==tt)return;X=null,tt.release(),pe()},onEnded:(p)=>(se.add(p),()=>{se.delete(p)})}},ue=(o)=>{if(!fr(o)||!Ss(o))return;o.preventDefault(),de()},ke=(o)=>{if(!fr(o)||o.key!=="Escape"||f?.surface!=="popover"||!f.popover)return;o.preventDefault(),st(f.popover.id,"escape").catch(()=>{return})},Pe=()=>{let o=f?.surface==="popover"?f.popover:void 0;if(!o)return;let s=ne||xe;if(Ae===s)return;Ae=s,te(o.id,s).catch(()=>{return})},Me=()=>{if(f?.surface!=="popover"||ne)return;ne=!0,Pe()},ye=(o)=>{if(f?.surface!=="popover"||o.relatedTarget!==null||!ne)return;ne=!1,Pe()},De=()=>{if(f?.surface!=="popover"||xe)return;xe=!0,Pe()},ae=()=>{if(f?.surface!=="popover"||!xe)return;xe=!1,Pe()},re=(o,s=1024)=>{if(!o.trim()||o.length>s)throw new I("HOST_REJECTED",`Identity must contain 1 to ${s} characters.`)},Fe=async(o,s)=>{if(o.kind!=="projects")re(o.projectId);let m=v(A);ie.set(m,s);try{await g({...G,type:"workspace-subscribe",id:v(A),payload:{subscriptionId:m,query:o}})}catch(T){if(ie.delete(m),!z)le({...G,type:"workspace-unsubscribe",id:v(A),payload:{subscriptionId:m}});throw T}return()=>{if(!ie.delete(m)||z)return;le({...G,type:"workspace-unsubscribe",id:v(A),payload:{subscriptionId:m}})}},rt=async(o,s)=>{if(o.kind==="session")re(o.sessionId);if(o.kind==="project")re(o.projectId);let m=v(A);W.set(m,s);try{await g({...G,type:"shells-subscribe",id:v(A),payload:{subscriptionId:m,scope:o}})}catch(T){if(W.delete(m),!z)le({...G,type:"shells-unsubscribe",id:v(A),payload:{subscriptionId:m}});throw T}return()=>{if(!W.delete(m)||z)return;le({...G,type:"shells-unsubscribe",id:v(A),payload:{subscriptionId:m}})}},je=async(o)=>{if("key"in o&&(o.key.length===0||o.key.length>Co))throw new I("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(o.op==="set"&&!Ct(o.value))throw new I("HOST_REJECTED","Storage values must be JSON.");if(o.op==="set"&&new TextEncoder().encode(JSON.stringify(o.value)).length>vo)throw new I("HOST_REJECTED","Storage value exceeds 64 KiB.");if(o.scope==="device"&&f?.features?.deviceStorage!==!0)throw new I("UNSUPPORTED","This host does not support device storage.");let s=await R({...G,type:"storage",id:v(A),payload:o});if(!s||!("storage"in s)||s.op!==o.op)throw new I("HOST_REJECTED","Host did not return storage data.");return s},st=(o,s)=>f?.features?.popovers!==!0&&!(f?.surface==="popover"&&f.popover?.id===o)?Promise.reject(new I("UNSUPPORTED","This host does not support popovers.")):g({...G,type:"popover-close",id:v(A),payload:s?{id:o,reason:s}:{id:o}}),te=(o,s)=>f?.features?.popovers!==!0&&!(f?.surface==="popover"&&f.popover?.id===o)?Promise.reject(new I("UNSUPPORTED","This host does not support popovers.")):g({...G,type:"popover-anchor",id:v(A),payload:{id:o,active:s}});return t.addEventListener("keydown",ke,!0),t.addEventListener("pointerover",Me),t.addEventListener("pointermove",Me),t.addEventListener("pointerout",ye),t.addEventListener("focus",De),t.addEventListener("blur",ae),{onAction:(o)=>(_=o,()=>{if(_===o)_=null}),...Er(R,()=>v(A),re,(o)=>Promise.reject(new I("HOST_REJECTED",o))),onProjects:(o)=>Fe({kind:"projects"},(s)=>{if(s.kind==="projects")o(s)}),onWorktrees:(o,s)=>Fe({kind:"worktrees",projectId:o},(m)=>{if(m.kind==="worktrees")s(m)}),onSessions:(o,s)=>Fe({kind:"sessions",projectId:o},(m)=>{if(m.kind==="sessions")s(m)}),onRunningShells:(o,s)=>rt(o,s),readShellOutput:async(o,s)=>{re(o,Zt);let m=s?.cursor;if(m!==void 0&&(!Number.isInteger(m)||m<0))throw new I("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let T=s?.tailBytes;if(T!==void 0&&(!Number.isInteger(T)||T<1||T>eo))throw new I("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${eo}.`);let K=await R({...G,type:"shell-output",id:v(A),payload:{shellId:o,cursor:m,tailBytes:T}});if(!K||typeof K.output!=="string"||!Number.isFinite(K.cursor))throw new I("HOST_REJECTED","Host did not return shell output.");return K},stopShell:async(o)=>{if(re(o,Zt),(await R({...G,type:"shell-stop",id:v(A),payload:{shellId:o}}))?.stopped!==!0)throw new I("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(o,s)=>{re(o),await g({...G,type:"open-session",id:v(A),payload:{sessionId:o,messageId:s?.messageId}})},storage:{get:async(o,s)=>{let m=_o(s),T={op:"get",key:o};if(m)T.scope=m;let j=await je(T);return j.op==="get"&&j.found?j.value:void 0},set:async(o,s,m)=>{let T=_o(m),j={op:"set",key:o,value:s};if(T)j.scope=T;await je(j)},delete:async(o,s)=>{let m=_o(s),T={op:"delete",key:o};if(m)T.scope=m;await je(T)},keys:async(o)=>{let s=_o(o),m={op:"keys"};if(s)m.scope=s;let T=await je(m);if(T.op!=="keys")throw new I("HOST_REJECTED","Expected storage keys.");return T.keys}},onReady:(o)=>{if(i.add(o),f)o(f);return()=>{i.delete(o)}},onDirectory:(o)=>{if(c.add(o),f)o(f.directory);return()=>{c.delete(o)}},onSession:(o)=>{if(a.add(o),f)o(f.session);return()=>{a.delete(o)}},onSessionLifecycle:(o)=>{if(u.add(o),ee)o(ee);return()=>{u.delete(o)}},onConnection:(o)=>{if(O.add(o),f)o(f.connection);return()=>{O.delete(o)}},onSettings:(o)=>{if(x.add(o),f)o(f.settings);return()=>{x.delete(o)}},onItem:(o)=>{if(h.add(o),f)o(f.item);return()=>{h.delete(o)}},onBlock:(o)=>{if(P.add(o),f?.block)o(f.block);return()=>{P.delete(o)}},onServiceEvent:(o)=>(C.add(o),()=>{C.delete(o)}),onStatusControl:(o)=>(ve.add(o),()=>{ve.delete(o)}),onPopoverClosed:(o)=>(E.add(o),()=>{E.delete(o)}),setStatusControls:(o)=>{if(f?.features?.statusControls!==!0)return Promise.reject(new I("UNSUPPORTED","This host does not support status controls."));if(!Pn(o))return Promise.reject(new I("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return g({...G,type:"status-controls",id:v(A),payload:{controls:o}})},openPopover:(o)=>{if(f?.features?.popovers!==!0)return Promise.reject(new I("UNSUPPORTED","This host does not support popovers."));if(!Do(o))return Promise.reject(new I("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return g({...G,type:"popover-open",id:v(A),payload:o})},closePopover:st,setPopoverAnchorActive:te,onResolve:(o)=>(Te=o,()=>{if(Te===o)Te=null}),toast:(o)=>{let s=o.message.trim();if(!s||s.length>no)return Promise.reject(new I("HOST_REJECTED",`Toast message must contain 1 to ${no} characters.`));if(o.copy&&o.copy!==!0&&(!o.copy.text.length||o.copy.text.length>ro))return Promise.reject(new I("HOST_REJECTED",`Toast copy text must contain 1 to ${ro} characters.`));return g({channel:N,v:L,type:"toast",id:v(A),payload:{...o,message:s}})},openUrl:(o)=>g({channel:N,v:L,type:"open-url",id:v(A),payload:{url:o}}),...Wn(g,()=>v(A),(o)=>Promise.reject(new I("HOST_REJECTED",o))),answerBlock:(o)=>g({channel:N,v:L,type:"block-answer",id:v(A),payload:{text:o.trim().slice(0,Xo)}}),writeClipboard:(o)=>g({channel:N,v:L,type:"clipboard-write",id:v(A),payload:{text:o}}),compose:(o)=>g({channel:N,v:L,type:"compose",id:v(A),payload:o}),attach:(o)=>g({channel:N,v:L,type:"attach",id:v(A),payload:bt(o)}),startSession:async(o)=>{if(o.projectId!==void 0)re(o.projectId);let s=o.worktree;if(s&&s!==!0)if(s.kind==="existing")re(s.directory);else{if(s.name!==void 0)re(s.name,200);if(s.baseBranch!==void 0)re(s.baseBranch,200)}let m=await R({channel:N,v:L,type:"start-session",id:v(A),payload:zo(o)},e.requestTimeoutMs??180000);if(!Vo(m))throw new I("HOST_REJECTED","Host did not return a session.");return m},prompt:(o)=>R({channel:N,v:L,type:"prompt",id:v(A),payload:jo(o)}).then((s)=>{if(!Fo(s))throw new I("HOST_REJECTED","Host did not return a prompt result.");return s}),...lr(g,()=>v(A),(o,s)=>Promise.reject(new I(o,s)),()=>f?.features?.sessionLinks===!0),close:()=>g({channel:N,v:L,type:"close",id:v(A)}),oauthStart:()=>g({channel:N,v:L,type:"oauth-start",id:v(A)}),oauthDisconnect:()=>g({channel:N,v:L,type:"oauth-disconnect",id:v(A)}),request:(o)=>(Vt(o.path)?R({channel:N,v:L,type:"request",id:v(A),payload:o}):Sr()).then((s)=>{if(!uo(s))throw new I("HOST_REJECTED","Host request result was empty.");return s}),serviceRequest:pr(R,()=>v(A),(o,s)=>Promise.reject(new I(o,s)),Sr,()=>f?.features?.serviceBytes===!0),serviceStatus:()=>R({channel:N,v:L,type:"service-status",id:v(A)}).then((o)=>{if(!Qo(o))throw new I("HOST_REJECTED","Host did not return service status.");return o}),readFile:(o)=>(vt(o)?R({channel:N,v:L,type:"file-read",id:v(A),payload:{path:o}}):po()).then((s)=>{if(!qo(s))throw new I("HOST_REJECTED","Host did not return file content.");return s}),writeFile:(o,s)=>{if(!vt(o))return po();if(s.length>ao)return Promise.reject(new I("FILE_TOO_LARGE",`Content is over ${ao} characters.`));return R({channel:N,v:L,type:"file-write",id:v(A),payload:{path:o,content:s}}).then((m)=>{if(!Zo(m))throw new I("HOST_REJECTED","Host did not confirm the write.");return m})},listDir:(o)=>(vt(o)?R({channel:N,v:L,type:"file-list",id:v(A),payload:{path:o}}):po()).then((s)=>{if(!en(s))throw new I("HOST_REJECTED","Host did not return directory entries.");return s}),stat:(o)=>(vt(o)?R({channel:N,v:L,type:"file-stat",id:v(A),payload:{path:o}}):po()).then((s)=>{if(!tn(s))throw new I("HOST_REJECTED","Host did not return file status.");return s}),generate:(o)=>{let s=o.prompt.trim(),m=o.system?.trim();if(s.length===0||s.length>co)return Promise.reject(new I("HOST_REJECTED",`Prompt must be 1 to ${co} characters.`));if(m!==void 0&&(m.length===0||m.length>lo))return Promise.reject(new I("HOST_REJECTED",`System prompt must be 1 to ${lo} characters.`));let T=o.maxOutputTokens===void 0?void 0:Math.min(Wo,Math.max(1,Math.floor(o.maxOutputTokens)));if(T!==void 0&&!Number.isFinite(T))return Promise.reject(new I("HOST_REJECTED","maxOutputTokens must be a number."));let j={prompt:s};if(m!==void 0)j.system=m;if(T!==void 0)j.maxOutputTokens=T;return R({channel:N,v:L,type:"generate",id:v(A),payload:j},e.requestTimeoutMs??Ko).then((K)=>{if(!on(K))throw new I("HOST_REJECTED","Host did not return generated text.");return K})},onLateGenerateResult:(o)=>{D.add(o);for(let s of Q.splice(0))B([o],s);return St(),()=>{D.delete(o)}},openMicrophone:Le,setBadge:(o)=>g({channel:N,v:L,type:"badge",id:v(A),payload:{count:Yo(o)}}),setHeight:(o)=>g({channel:N,v:L,type:"resize",id:v(A),payload:{height:Jo(o)}}),onFileOpen:(o)=>{if(Z.add(o),!F)F=!0,t.addEventListener("keydown",ue,!0);if(k)o(k);return()=>{Z.delete(o)}},onFileSnapshot:(o)=>(ce=o,()=>{if(ce===o)ce=null}),onFileSaved:(o)=>(V.add(o),()=>{V.delete(o)}),reportFileChange:(o)=>H({...G,type:"file-change",payload:{dirty:o.dirty,edited:o.edited}}),requestFileSave:de,reportFileUnsupported:()=>H({...G,type:"file-unsupported"}),dispose:()=>{for(let o of ie.keys())le({...G,type:"workspace-unsubscribe",id:v(A),payload:{subscriptionId:o}});ie.clear();for(let o of W.keys())le({...G,type:"shells-unsubscribe",id:v(A),payload:{subscriptionId:o}});if(W.clear(),X)pe(),X.release(),X=null;if(z=!0,Te=null,_=null,ce=null,Z.clear(),V.clear(),F)t.removeEventListener("keydown",ue,!0);t.removeEventListener("message",S),t.removeEventListener("keydown",ke,!0),t.removeEventListener("pointerover",Me),t.removeEventListener("pointermove",Me),t.removeEventListener("pointerout",ye),t.removeEventListener("focus",De),t.removeEventListener("blur",ae);for(let o of oe.values())clearTimeout(o.timer),o.reject(new I("HOST_UNAVAILABLE","Host client was disposed."));oe.clear(),i.clear(),c.clear(),a.clear(),u.clear(),O.clear(),x.clear(),h.clear(),P.clear(),C.clear(),ve.clear(),E.clear(),D.clear(),Q.length=0}}};var Tr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Ni=new Set(Tr);var hr=["none","agent","user"];var Pi=new Set(hr);var Ts=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],hs=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],mr=(e,t)=>{t.style.colorScheme=e.mode;for(let[r,n]of Ts)t.style.setProperty(r,e.tokens[n]);for(let[r,n,i]of hs){let c=e.tokens[i]??"";t.style.setProperty(r,c),t.style.setProperty(n,c)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},an=(e,t)=>{if(mr(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var ms={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},Ee=(e,t)=>`var(--${e}, var(--oc-${ms[e]}, ${t}))`,_t=Ee("surface-background","transparent"),fo=Ee("surface-elevated","transparent"),Ut=Ee("surface-elevated-foreground","inherit"),Je=Ee("surface-foreground","inherit"),he=Ee("surface-muted-foreground","gray"),As=Ee("surface-muted","transparent"),xt=Ee("interactive-border","currentColor"),Be=Ee("interactive-hover","transparent"),It=Ee("interactive-active","transparent"),cn=Ee("interactive-selection","transparent"),ln=Ee("interactive-selection-foreground","inherit"),pt=Ee("primary","currentColor"),dn=Ee("primary-text","inherit"),un=Ee("error-text","inherit"),gs=Ee("font-sans","inherit"),pn=Ee("font-mono","monospace"),Rr=Ee("radius","9px"),_n=`calc(${Rr} - 2px)`,Ar=`calc(${Rr} - 4px)`,me=(e,t,r="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${r})`,gr=`background-image: linear-gradient(${Be}, ${Be});`,En=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,fn="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Or="box-shadow: var(--oc-sdk-lit);",Sn=`inset 0 0.5px 0 0 ${me(Je,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Os=`
:root {
  --oc-sdk-edge: ${me(Je,16)};
  --oc-sdk-field-bg: ${fo};
  --oc-sdk-raised-bg: ${_t};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${me(Je,14)};
  --oc-sdk-field-bg: ${me(_t,50,fo)};
  --oc-sdk-raised-bg: ${fo};
  --oc-sdk-field-lift: ${Sn};
  --oc-sdk-raised-lift: ${Sn};
  --oc-sdk-lit: ${Sn};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Eo=(e)=>{let t=Ee(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${Ee(`${e}-text`,"inherit")}; }`},d=(e)=>`calc(${e}rem / 14)`,Rs=`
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
`,br=`${Os}
.oc-sdk { color: ${Je}; font-family: ${gs}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${gr} }
.oc-sdk-mono { font-family: ${pn}; }
.oc-sdk-muted { color: ${he}; }
${Eo("success")}${Eo("warning")}${Eo("error")}${Eo("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${pt}; --oc-sdk-tone-text: ${dn}; }

.oc-sdk-btn { border-radius: ${_n}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Ar}; }
.oc-sdk-btn[data-variant="default"] { color: ${dn}; background: ${me(pt,10,_t)}; border-color: ${me(pt,12)}; ${Or} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${me(pt,16,_t)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${me(pt,22,_t)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${As}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${Be}, ${Be}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${It}, ${It}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Ut}; ${fn} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${Be}, ${Be}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${It}, ${It}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${Be}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${It}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${Ee("status-error","red")}; color: ${un}; background: ${me("var(--oc-sdk-tone)",7,_t)}; border-color: ${me("var(--oc-sdk-tone)",12)}; ${Or} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${me("var(--oc-sdk-tone)",9,_t)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${me("var(--oc-sdk-tone)",11,_t)}; box-shadow: none; }

.oc-sdk-field-note { color: ${he}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${un}; }
.oc-sdk-input { border-radius: ${_n}; background: var(--oc-sdk-field-bg); color: ${Ut}; ${En("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${he}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${Be}, ${Be}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${En(me(Je,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${En(Ee("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${pn}; }

.oc-sdk-search-icon { color: ${he}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${pt}; }
.oc-sdk-search-clear { border-radius: ${Ar}; color: ${he}; }
.oc-sdk-search-clear:hover { background: ${Be}; color: ${Je}; }

.oc-sdk-trigger { border-radius: ${_n}; background: var(--oc-sdk-raised-bg); color: ${Ut}; ${fn} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${Be}, ${Be}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${It}, ${It}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${he}; }
.oc-sdk-trigger-chevron { color: ${he}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${Ut}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${fo}; background-clip: padding-box; color: ${Ut}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${Be}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${cn}; color: ${ln}; }
.oc-sdk-option-check { color: ${Je}; }
.oc-sdk-option[data-destructive="true"] { color: ${un}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${me(Ee("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${he}; }
.oc-sdk-popup-empty { color: ${he}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${xt}; border-radius: 4px; color: ${Je}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${me(Je,60,xt)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${xt}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${_t}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${pt}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${gr} }
.oc-sdk-check-desc { color: ${he}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${me(Je,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${he}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${Je}; }
.oc-sdk-tab[aria-selected="true"] { color: ${ln}; background: ${cn}; border-color: ${xt}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Ut}; background: var(--oc-sdk-raised-bg); ${fn} }
.oc-sdk-tab-count { color: ${he}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${me(Je,6)}; color: ${he}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${me("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${Be}; }
.oc-sdk-row[aria-selected="true"] { background: ${cn}; color: ${ln}; }
.oc-sdk-row-lead { font-family: ${pn}; color: ${he}; }
.oc-sdk-row-sub { color: ${he}; }
.oc-sdk-row-meta { color: ${he}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${he}; }

.oc-sdk-empty-body { color: ${he}; }

.oc-sdk-spinner { color: ${he}; }
.oc-sdk-spinner-ring { border-color: ${xt}; border-top-color: ${pt}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${me("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${he}; }

.oc-sdk-separator { color: ${he}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${me(xt,40)}; }

.oc-sdk-progress-label { color: ${he}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${me(Je,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${pt}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${Ee("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${Ee("success-text","inherit")}; }

.oc-sdk-text a { color: ${dn}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${me(xt,60)}; }
`,Xe=`
${yo}
${Rs}
${br}`;var xr=`/* Gauge 3 "Instrument": one flat face for the Work Status strip and the rail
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
  transition: color .35s ease;
  /* A counter's window: digits roll in and out of it, never over the words. */
  clip-path: inset(0 -3px);
}
.value:not(.stale) { color: var(--oc-fg, inherit); }
#root[data-phase="reading"] .value { color: var(--g-read); }
#root[data-phase="render"] .value { color: var(--g-render); }
/* No fade into writing: it would show the new speed in the last phase's colour. */
#root[data-phase="writing"] .value { transition: none; }
.d { display: inline-block; position: relative; }
/* The character that just left, drawn outside the node's text. */
.d[data-was]::after { content: attr(data-was); position: absolute; left: 0; top: 0; opacity: 0; pointer-events: none; }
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
  height: 26px;
  overflow: hidden;
  color: var(--oc-muted, #888);
  font-size: 12.5px;
  line-height: 26px;
  white-space: nowrap;
}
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
`;var Ir=`/* Gauge 3 "Instrument" tokens: the phase colours of the dial, the trace and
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
  --g-tick: color-mix(in srgb, var(--oc-fg) 12%, transparent);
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
  --g-peak: #f2f2f3;
  --g-hot: #f2f2f3;
}
`;var Nt={zh:{unit:"tok/s",now:"当前",toolRunning:"工具执行中",runningTool:"运行",compactingNow:"正在整理上下文",waitingPermission:"等授权",waitingQuestion:"等回答",connecting:"连接中",reconnecting:"重连中",noService:"需在 设置 → 扩展 里允许本地服务",noAccess:"需在 设置 → 扩展 里允许 Gauge 读取会话",unreachable:"连不上服务端事件流",measured:"实测",estimated:"估计",noReasoning:"无推理数据",lastReply:"上轮",lastStep:"上一步",engineSpeed:"引擎速度",tooShort:"时长不足，无法测速",ended:"已结束",failed:"上轮失败",sessionTotals:"会话用量",facts:"引擎与设备",took:"用时",mostly:"主要是",totalMemory:"总内存",askYou:"等你",read:"读取提示",wait:"等待",write:"生成",tool:"工具",speed:"平均速度",avg:"平均",firstWord:"首字",reading:"读取提示",compacting:"正在整理上下文",noReplyYet:"尚无回复",render:"渲染",queued:"排队",left:"剩余",model:"模型",cost:"已计费",tokens:"tokens",listValue:"按表价计",noPrice:"无公开价格",unpricedSteps:"无公开价格",olderNotPriced:"更早的步骤未计价",cacheHit:"缓存命中",clock30:"30秒",clock5:"5分钟",clock60:"1小时",clockAria:"生成速度时间轴，点按切换窗口",step:"单步",total:"累计",tree:"子代理",subagent:"子代理",engineHolds:"引擎载有",thisModel:"当前模型",ago:"前",memory:"内存",swap:"交换",pressure:"压力",normal:"正常",warning:"警告",critical:"严重"},en:{unit:"tok/s",now:"now",toolRunning:"running tool",runningTool:"Running",compactingNow:"Compacting",waitingPermission:"waiting for permission",waitingQuestion:"waiting for answer",connecting:"connecting",reconnecting:"reconnecting",noService:"Allow the local service in Settings → Extensions",noAccess:"Allow Gauge to read your sessions in Settings → Extensions",unreachable:"cannot reach the server stream",measured:"measured",estimated:"estimated",noReasoning:"no reasoning data",lastReply:"Last reply",lastStep:"Last step",engineSpeed:"Engine speed",tooShort:"too short to rate",ended:"ended",failed:"last turn failed",sessionTotals:"Session totals",facts:"Engine & machine",took:"Took",mostly:"Mostly",totalMemory:"Total",askYou:"waiting on you",read:"reading",wait:"waiting",write:"writing",tool:"tools",speed:"Average",avg:"avg",firstWord:"First word",reading:"reading prompt",compacting:"compacting",noReplyYet:"no reply yet",render:"render",queued:"queued",left:"left",model:"Model",cost:"Billed",tokens:"tokens",listValue:"At list price",noPrice:"no published price",unpricedSteps:"with no published price",olderNotPriced:"older steps not priced",cacheHit:"Cache hit",clock30:"30s",clock5:"5m",clock60:"1h",clockAria:"Generation clock. Tap to change the window",step:"step",total:"total",tree:"Subagents",subagent:"subagent",engineHolds:"Engine holds",thisModel:"this model",ago:"ago",memory:"Memory",swap:"Swap",pressure:"Pressure",normal:"normal",warning:"warning",critical:"critical"}};function Mr(e,t=Nt.en){if(!e||e.state==="open")return"";if(e.state==="retrying")return t.reconnecting;return e.state==="off"?t.unreachable:t.connecting}function Cs(e,t,r,n=160,i=0.4){let c=1-Math.exp(-Math.max(0,r)/n),a=e+(t-e)*c;return Math.abs(t-a)<i?t:a}function kr(){let e=new Map,t=null,r=null,n=null;return(i,c,a=!1)=>{if(!i.length)return e.clear(),t=r=n=null,[];let u=t===null?0:Math.min(200,Math.max(0,c-t)),O=new Map,x=n,h=i.map((P)=>{let C=Number.isFinite(P.v)?Math.min(1,Math.max(0,P.v)):0,ve=e.get(P.t)??(r!==null&&P.t>r?x??C:C),E=a?C:Cs(ve,C,u,160,0.0001);return O.set(P.t,E),x=E,{t:P.t,v:E}});return e=O,t=c,r=i.at(-1).t,n=h.at(-1).v,h}}function yr(e,t,r=100){let n=Math.max(1,...t);if(!Number.isFinite(e)||e<=0)return n;if(n>=e)return n;return e+(n-e)*(1-0.94**(Math.max(0,r)/100))}function Cr(e,t="series"){let r=e[t];if(!r||!Array.isArray(r.v))return[];let n=t==="seriesWide"?1e4:t==="seriesLong"?1000:250,i=r.step>0?r.step:n,c=Array.isArray(r.d)&&r.d.length===r.v.length?r.d:null;return r.v.map((a,u)=>({t:r.t0+(c?c[u]:u*i),v:a}))}function vr(e){let t=Array.isArray(e)?e:[],r=t.length;if(r<2)return[];let n=[],i=[];for(let a=0;a<r-1;a+=1)n[a]=t[a+1].x-t[a].x,i[a]=(t[a+1].y-t[a].y)/n[a];let c=Array(r);c[0]=i[0],c[r-1]=i[r-2];for(let a=1;a<r-1;a+=1)c[a]=i[a-1]*i[a]<=0?0:(i[a-1]+i[a])/2;for(let a=0;a<r-1;a+=1)if(i[a]===0)c[a]=0,c[a+1]=0;else{let u=c[a]/i[a],O=c[a+1]/i[a],x=u*u+O*O;if(x>9){let h=3/Math.sqrt(x);c[a]=h*u*i[a],c[a+1]=h*O*i[a]}}return t.slice(0,-1).map((a,u)=>({c1x:a.x+n[u]/3,c1y:a.y+c[u]*n[u]/3,c2x:t[u+1].x-n[u]/3,c2y:t[u+1].y-c[u+1]*n[u]/3,x:t[u+1].x,y:t[u+1].y}))}var Se=window.matchMedia("(prefers-reduced-motion: reduce)"),hn=(e)=>Boolean(e?.turn?.active||e?.status==="streaming"||e?.status==="tool");function Ao(e,t){return e?.state==="saved"&&e.endedAt>0&&t-e.endedAt>=60000?e.endedAt:null}var Ur=(e=0)=>({pos:e,vel:0,acc:0});function mn(e,t,r){e.acc+=Math.min(0.05,Math.max(0,r));while(e.acc>=0.004166666666666667)e.vel+=((t-e.pos)*196-e.vel*15.4)*0.004166666666666667,e.pos+=e.vel*0.004166666666666667,e.acc-=0.004166666666666667}var An=(e,t)=>Math.abs(e.pos-t)<=0.001&&Math.abs(e.vel)<=0.001;function ft(e,t){e.pos=t,e.vel=0,e.acc=0}var vs={width:92,height:54,cx:46,cy:48,radius:42,ticks:25,stroke:2,inner:0.77,quarter:0.68,needle:0.71,tail:0.15,base:4,hub:4.8,orbit:0},Us={width:270,height:150,cx:135,cy:138,radius:117,ticks:61,stroke:2,inner:0.86,quarter:0.79,needle:0.77,tail:0.13,base:7,hub:8,orbit:9};function Bt(e){let t=e.ownerDocument.createElement("i");t.style.position="absolute",t.style.width="0",t.style.height="0",t.style.visibility="hidden",e.append(t);let r=(i,c)=>{t.style.color=`var(${i}, ${c})`,t.style.color=`color-mix(in srgb, var(${i}, ${c}), transparent 0%)`;let a=getComputedStyle(t).color,u=(a.match(/-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi)||[]).map(Number);if(u.length<3)return[128,128,128,1];let O=a.startsWith("color(srgb ")?255:1;return[u[0]*O,u[1]*O,u[2]*O,u[3]??1]},n={write:r("--g-write","#62d0ff"),read:r("--g-read","#ffb547"),tool:r("--g-tool","#b48cff"),land:r("--g-land","#79e3a3"),render:r("--g-render","#ff8fc7"),tick:r("--g-tick","rgba(128,128,128,.12)"),peak:r("--g-peak","#f2f2f3"),bg:r("--oc-bg","#08090a"),muted:r("--oc-muted","#888"),warning:r("--oc-warning","#fb0"),error:r("--oc-error","#f66")};return t.remove(),n}var be=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,go=(e,t,r)=>[0,1,2].map((n)=>Math.round(e[n]+(t[n]-e[n])*r)),Lt=(e)=>Math.max(0,Math.min(1,e)),ws=(e)=>1-(1-e)**3,gn=(e)=>e<0.5?4*e**3:1-(-2*e+2)**3/2,On=0.6,Ns=0.8;function wr(e,t,r){let n=e.getContext("2d"),i=Bt(t),c=r?Us:vs,{width:a,height:u,cx:O,cy:x,radius:h,ticks:P}=c,C=P-1,ve=Array.from({length:P},(p,b)=>{let U=b/C,M=Math.PI+U*Math.PI,y=Math.cos(M),Ue=Math.sin(M),ge=h*(b%(C/4)===0?c.quarter:c.inner);return{f:U,x1:O+y*ge,y1:x+Ue*ge,x2:O+y*h,y2:x+Ue*h}}),E="idle",D=0,Q=0,Te=0,_=0,Z=0,V=50,ce=50,k=Ur(),F=1/0,oe=1/0,ie=1/0,W=1/0,z=0,A=0,f=[...i.write],ee=0,ne=0,xe=0,Ae=new Float32Array(P),X=new Float32Array(P),Ie=0,le="";function St(){let p=Math.min(2,window.devicePixelRatio||1),b=Math.round(a*p),U=Math.round(u*p);if(e.width!==b||e.height!==U)e.width=b,e.height=U;n.setTransform(p,0,0,p,0,0)}function B(){if(!Number.isFinite(F))return 0;return F<0.36?gn(F/0.36):F<1?1-gn((F-0.36)/0.64):0}let S=(p)=>Lt(p/Math.max(1,V));function R(){if(E==="writing")return Te/Math.max(1,V);if(E==="reading"||E==="render")return Q;if(E==="idle")return Number.isFinite(oe)?A:0;return 0}let g=()=>E==="idle"&&!H()&&_>0?1:0,G=()=>(E==="tool"||E==="chase-read")&&!Se.matches,H=()=>Number.isFinite(ie),de=()=>E==="reading"||E==="chase-read"?i.read:E==="tool"?i.tool:E==="render"?i.render:E==="waiting"?i.warning:E==="failed"?i.error:i.write,pe=()=>H()||E==="writing"||E==="reading"||E==="render"?1:0;function Le(){if(H())return Lt(k.pos);if(E==="reading"||E==="render")return Q;return E==="writing"?Math.max(k.pos,B()):0}function ue(p){let b=Le(),U=E==="waiting"||E==="failed",M=E==="tool"||E==="chase-read",y=C/4,Ue=Se.matches?y:p/1500%1*P;for(let ge=0;ge<P;ge++){let $e=ge/C,ot=0;if(U)ot=0.4;else if(M&&!H()){let q=(Ue-ge+P)%P;ot=Se.matches?q<=y?1:0:q<y?(1-q/y)**1.3:q>P-1?q-(P-1):0}else if(b>0)ot=Lt((b-$e)*C+1)*(0.45+0.55*Math.min(1,$e/Math.max(b,0.01))**2);X[ge]=ot}}let ke=()=>{for(let b=0;b<P;b++)if(Math.abs(Ae[b]-X[b])>0.004)return!0;let p=de();return Math.abs(Le()-ne)>0.002||Math.abs(pe()-ee)>0.01||Math.abs(g()-xe)>0.01||Math.abs(p[0]-f[0])+Math.abs(p[1]-f[1])+Math.abs(p[2]-f[2])>2};function Pe(p){let b=de(),U=Math.min(1,p*9);for(let y=0;y<3;y++)f[y]+=(b[y]-f[y])*U;ee+=(pe()-ee)*Math.min(1,p*8),xe+=(g()-xe)*Math.min(1,p*9);let M=Le();ne+=(M-ne)*Math.min(1,p*(M<ne?11:28));for(let y=0;y<P;y++)Ae[y]=X[y]>=Ae[y]?Ae[y]+(X[y]-Ae[y])*Math.min(1,p*30):Math.max(X[y],Ae[y]-p*2.8);if(!ke())Me()}function Me(){f=[...de()],ee=pe(),xe=g(),ne=Le(),Ae.set(X)}let ye=()=>f.map(Math.round);function De(){return Math.abs(k.vel)>0.001||Math.abs(R()-k.pos)>0.001||Math.abs(D-Q)>0.001||Number.isFinite(F)||Number.isFinite(oe)||H()||Number.isFinite(W)||z>0||V!==ce||G()||ke()}function ae(p,b,U,M,y,Ue){if(U-b<=0.001)return;n.strokeStyle=be(M,y),n.lineWidth=Ue,n.beginPath(),n.arc(O,x,p,Math.PI*(1+b),Math.PI*(1+U)),n.stroke()}function re(p,b,U,M,y){let Ue=Math.PI*(1+b);n.fillStyle=be(U,M),n.beginPath(),n.arc(O+Math.cos(Ue)*p,x+Math.sin(Ue)*p,y,0,7),n.fill()}function Fe(p,b){n.strokeStyle=b,n.lineWidth=c.stroke,n.beginPath(),n.moveTo(p.x1,p.y1),n.lineTo(p.x2,p.y2),n.stroke()}function rt(p,b,U,M){let y=h*(1-c.inner);n.lineCap="butt",ae(h-y/2,p,b,U,0.07*M,y+10),ae(h-y/2,p,b,U,0.11*M,y+2),n.lineCap="round"}function je(p,b,U){let M=Math.PI+Math.max(-0.04,Math.min(1.03,p))*Math.PI,y=Math.cos(M),Ue=Math.sin(M),ge=($e,ot)=>[O+y*$e-Ue*ot,x+Ue*$e+y*ot];n.fillStyle=be(b,U),n.beginPath(),n.moveTo(...ge(-h*c.tail,c.base*0.28)),n.lineTo(...ge(0,c.base/2)),n.lineTo(...ge(h*c.needle,0.6)),n.lineTo(...ge(h*c.needle,-0.6)),n.lineTo(...ge(0,-c.base/2)),n.lineTo(...ge(-h*c.tail,-c.base*0.28)),n.closePath(),n.fill()}function st(p,b){let U=Math.max(-0.04,k.pos);if(!Se.matches&&Math.abs(k.vel)>0.5)for(let M=3;M>0;M--)je(Math.max(-0.04,k.pos-k.vel*0.016*M),p,0.06*(4-M));je(U,p,1),n.fillStyle=be(i.bg,1),n.strokeStyle=be(p,1),n.lineWidth=c.stroke,n.beginPath(),n.arc(O,x,c.hub,0,7),n.fill(),n.stroke(),n.fillStyle=be(b,1),n.beginPath(),n.arc(O,x,c.hub*0.36,0,7),n.fill()}function te(){if(!r)return;let p=E==="reading"||E==="render"?"100%":E==="writing"||E==="idle"?String(ce):"";if(r.textContent!==p)r.textContent=p,r.parentElement.dataset.active=String(Boolean(p))}function o(p){St(),n.clearRect(0,0,a,u),n.lineCap="round",te();let b=ye(),U=(E==="tool"||E==="chase-read")&&!H(),M=h+c.orbit;if(c.orbit)ae(M,0,1,i.tick,i.tick[3],2);if(ne>0.004)rt(0,ne,b,1);if(U&&!Se.matches){let q=Math.min(1,p/1500%1*P/C);if(rt(Math.max(0,q-0.22),q,b,1),c.orbit)ae(M,Math.max(0,q-0.22),q,b,0.9,2.5),re(M,q,b,0.22,8),re(M,q,b,1,3)}let y=Le(),Ue=go(b,i.peak,0.45);for(let q=0;q<P;q++){let we=ve[q];if(Fe(we,be(i.tick,i.tick[3])),Ae[q]>0.004){let Qe=!U&&y>0&&we.f<=y+1/C&&we.f>y-1/C;Fe(we,be(Qe?Ue:b,Ae[q]))}}let ge=Math.max(A,S(_));if(z>0){let q=ge*gn(Number.isFinite(oe)?Lt(oe):1);rt(0,q,i.land,1.5*z);for(let we of ve){if(we.f>q+0.001)break;let Qe=Number.isFinite(oe)&&q-we.f<2.5/C;Fe(we,be(Qe?go(i.land,i.peak,0.65):i.land,Qe?1:z))}if(c.orbit)ae(M,0,q,i.land,z,2.5)}let $e=S(_);if(xe>0.004&&E==="idle"&&!H()&&_>0){if(!(Z>0&&Math.abs($e-S(Z))*C<=2)){let we=Math.PI*(1+$e),Qe=Math.cos(we),$t=Math.sin(we),l=c.orbit?M-5.5:h*c.inner-1,w=c.orbit?M+5.5:h+1;n.strokeStyle=be(i.write,0.9*xe),n.lineWidth=c.stroke,n.beginPath(),n.moveTo(O+Qe*l,x+$t*l),n.lineTo(O+Qe*w,x+$t*w),n.stroke()}}if(c.orbit){if(ne>0.004&&y>0)ae(M,0,ne,b,0.9,2.5),re(M,ne,b,0.22,8),re(M,ne,b,1,3);else if(ne>0.004)ae(M,0,ne,b,0.9-0.5*(1-ee),2.5);if(Z>0&&(E==="writing"||E==="idle")&&!H())re(M,S(Z),i.bg,1,4.5),re(M,S(Z),i.error,1,2.6)}else if(ne>0.004&&y>0)re(h,ne,b,0.25,5);if(Number.isFinite(W)){let q=Math.PI*(1+ge),we=c.orbit?M:h,Qe=ws(W);n.strokeStyle=be(i.land,0.8*(1-Qe)),n.lineWidth=1.5,n.beginPath(),n.arc(O+Math.cos(q)*we,x+Math.sin(q)*we,2+Qe*(c.orbit?16:6),0,7),n.stroke()}let ot=go(i.peak,i.bg,0.38);st(go(ot,i.peak,ee),ee>0.5?b:E==="idle"&&_>0?i.write:i.muted)}function s(p){let b=E;E=p.phase,D=Number.isFinite(p.share)?Lt(p.share):0,Te=Number.isFinite(p.speed)?Math.max(0,p.speed):0,_=Number.isFinite(p.lastSpeed)?Math.max(0,p.lastSpeed):0,Z=Number.isFinite(p.peak)?Math.max(0,p.peak):0;let U=Math.max(50,Z,_,E==="writing"?Te:0);if(ce=Math.ceil(U/50)*50,E!==b&&(E==="reading"||E==="render"))Q=0;if(p.still||Se.matches){if(V=ce,Q=D,F=oe=W=1/0,z=0,!H())ft(k,R())}else{if(E==="writing"&&b!=="writing")F=0,oe=W=1/0,z=0;if(E!=="writing")F=1/0}if(ue(Ie),(p.still||Se.matches)&&!H())Me();e.classList.toggle("dim",E==="dropped");let M=[E,D.toFixed(3),_,Z,ce,Se.matches,e.width].join("|");if(M!==le||De())le=M,o(Ie)}function m(){if(Se.matches)return;oe=0,W=1/0,z=1,A=Lt(k.pos)}function T(){if(Se.matches||E==="dropped")return;ie=0,ft(k,0),ne=ee=0,Ae.fill(0),ue(Ie),o(Ie)}function j(p,b){Ie=b;let U=!1;if(V!==ce){if(V+=(ce-V)*Math.min(1,p*2.5),Math.abs(ce-V)<=0.5)V=ce;U=!0}if(Q!==D){if(Q+=(D-Q)*Math.min(1,p*7),Se.matches||Math.abs(D-Q)<=0.001)Q=D;U=!0}let M=R();if(H()){ie+=p;let y=ie<On?1:M;if(mn(k,y,p),ie>=On+Ns||ie>=On&&An(k,y))ie=1/0,ft(k,R());U=!0}else if(Se.matches){if(k.pos!==M||k.vel!==0)ft(k,M),U=!0}else if(Math.abs(k.vel)>0.001||Math.abs(M-k.pos)>0.001){if(mn(k,M,p),An(k,M))ft(k,M);U=!0}else if(k.pos!==M||k.vel!==0)ft(k,M),U=!0;if(Number.isFinite(F)){if(F+=p,F>=1)F=1/0;U=!0}if(Number.isFinite(oe)){if(oe+=p/0.55,oe>=1)oe=1/0,W=0;U=!0}else if(z>0)z=Math.max(0,z-p*1.1),U=!0;if(Number.isFinite(W)){if(W+=p/0.7,W>=1)W=1/0;U=!0}if(G())U=!0;if(ue(b),ke())Pe(p),U=!0;if(U)o(b);return U}function K(){E="idle",D=Q=Te=_=Z=0,ft(k,0),F=oe=ie=W=1/0,z=0,V=ce=50,le="",e.classList.remove("dim"),ue(Ie),Me(),o(Ie)}function se(){i=Bt(t),le="",ue(Ie),Me(),o(Ie)}function tt(){F=oe=ie=W=1/0,z=0,V=ce,Q=D,ft(k,R()),le="",ue(Ie),Me(),o(Ie)}return e.__gaugeDial=()=>({phase:E,pos:k.pos,vel:k.vel,target:R(),ceiling:V,mark:xe,markAt:S(_),ig:Number.isFinite(F)?F:null,env:B(),lit:E==="writing"?Math.max(k.pos,B()):null}),{set:s,frame:j,busy:De,land:m,ignite:T,reset:K,retheme:se,still:tt}}var ze=30,Ls=3,Pt=2;function Nr(e,t,r){let n=e.querySelector("canvas"),i=n.getContext("2d"),c=e.querySelector(".win"),a=Bt(r),u=kr(),O=[30,300,3600],x=O[0],h=null,P=[],C=1,ve=0,E=0,D=null,Q,Te="idle",_="",Z=!1,V=null,ce=0,k=!1,F=null,oe=()=>(V??W()).map(Math.round),ie=(S)=>F===null?1:Math.min(1,Math.max(0,(S-F)/1000)),W=()=>Te==="reading"||Te==="chase-read"?a.read:Te==="tool"?a.tool:Te==="render"?a.render:a.write;function z(){let S=Math.min(2,window.devicePixelRatio||1),R=Math.max(1,n.getBoundingClientRect().width),g=Math.round(R*S),G=Math.round(ze*S);if(n.width!==g||n.height!==G)n.width=g,n.height=G;return i.setTransform(S,0,0,S,0,0),R}function A(S){i.moveTo(S[0].x,S[0].y);for(let R of vr(S))i.bezierCurveTo(R.c1x,R.c1y,R.c2x,R.c2y,R.x,R.y)}function f(S,R,g,G,H,de,pe,Le,ue){if(i.clearRect(0,0,n.width,n.height),i.save(),ue<1)i.beginPath(),i.rect(0,0,S*(1-(1-ue)**3)+6,ze),i.clip();ne(S,R,g,G,H,de,pe,Le),i.restore()}function ee(S){let R=i.createLinearGradient(0,0,S*0.35,0);R.addColorStop(0,"rgba(0,0,0,1)"),R.addColorStop(1,"rgba(0,0,0,0)"),i.globalCompositeOperation="destination-out",i.fillStyle=R,i.fillRect(0,0,S*0.35,ze),i.globalCompositeOperation="source-over"}function ne(S,R,g,G,H,de,pe,Le){for(let[ye,De]of de??[]){if(De<=R||ye>=R+g)continue;let ae=(Math.max(R,ye)-R)*S/g,re=(Math.min(R+g,De)-R)*S/g,Fe=Math.max(2,re-ae);if(i.fillStyle=be(a.read,0.7),i.beginPath(),i.roundRect)i.roundRect(ae,ze-2,Fe,2,1);else i.rect(ae,ze-2,Fe,2);i.fill()}if(pe||G.length<2){i.beginPath(),i.moveTo(0,ze-Pt),i.lineTo(S,ze-Pt),i.strokeStyle=pe?be(a.muted,0.8):be(oe(),0.45),i.lineWidth=1.4,i.lineCap="round",i.stroke(),ee(S);return}let ue=H.map((ye)=>({x:(ye.t-R)*S/g,y:ze-Pt-Math.min(1,Math.max(0,ye.v))*(ze-Ls-Pt)}));if(G[0].v===0&&ue[0].x>0.5)ue.unshift({x:0,y:ze-Pt});if(G.at(-1).v===0)ue.at(-1).y=ze-Pt;let ke=oe(),Pe=i.createLinearGradient(0,0,0,ze);Pe.addColorStop(0,be(ke,0.3)),Pe.addColorStop(1,be(ke,0)),i.beginPath(),A(ue),i.lineTo(ue.at(-1).x,ze),i.lineTo(ue[0].x,ze),i.closePath(),i.fillStyle=Pe,i.fill();let Me=i.createLinearGradient(0,0,S,0);if(Me.addColorStop(0,be(ke,0.25)),Me.addColorStop(1,be(ke,1)),i.beginPath(),A(ue),i.strokeStyle=pe?be(a.muted,0.8):Me,i.lineWidth=1.4,i.lineJoin="round",i.lineCap="round",i.stroke(),Le&&!pe){let ye=ue.at(-1),De=Math.min(ye.x,S-4);for(let[ae,re]of[[5.5,0.22],[2.2,1]])i.fillStyle=be(ke,re),i.beginPath(),i.arc(De,ye.y,ae,0,7),i.fill()}ee(S)}let xe=()=>D===null&&!Se.matches&&(h?.status==="streaming"||Boolean(h?.turn?.active));function Ae(S,R=!1){if(!h||e.disabled)return;let g=xe(),G=h.status==="streaming"&&x===30?0:200,H=W();if(!V||Se.matches)V=[...H];else{let te=Math.min(1,Math.max(0,S-ce)/1000*9);for(let o=0;o<3;o++)V[o]+=(H[o]-V[o])*Math.min(0.3,te)}if(ce=S,k=H.some((te,o)=>Math.abs(te-V[o])>2),!k)V=[...H];let de=Se.matches?1:ie(S);if(de>=1)F=null;let pe=k||de<1;if(g&&!R&&!pe&&S-E<G)return;let Le=!g&&Z;Z=g;let ue=g?Math.min(1500,Math.max(0,S-ve)):0,ke=x*1000,Pe=P.at(-1)?.t,Me=D!==null?D:g?h.generatedAt+ue:Pe&&h.generatedAt-Pe<ke?Pe:h.generatedAt,ye=Me-ke,De=Math.max(40,z()-c.offsetWidth-8),ae=P.filter((te)=>te.t>=ye&&te.t<=Me),re=Math.max(1,...ae.map((te)=>te.v));C=g?yr(C,[re],Math.min(200,S-E)):re,E=S;let Fe=u(ae.map((te)=>({t:te.t,v:te.v/C})),S,!g),rt=!ae.some((te)=>te.v>0),je=h.gauge?.bands,st=[x,D??"",De,n.width,n.height,Te,rt,ae.length,ae[0]?.t??0,ae.at(-1)?.t??0,ae.at(-1)?.v??0,Math.round(C*10),je?.length??0,je?.at(-1)?.[1]??0].join("|");if(!R&&!g&&!Le&&!pe&&st===_)return;_=st,f(De,ye,ke,ae,Fe,je,rt,g,de)}function X(S,R,g,G=!1){let H=performance.now();if(g)Te=g;if(h!==S)ve=H;h=S,Q=R,D=S?Ao(S.recording,S.generatedAt):null;let de=x===3600&&S?.seriesWide?.v?.length?"seriesWide":x>30?"seriesLong":"series";P=S?Cr(S,S[de]?.v?.length?de:"series"):[];let pe=x===30?Q.clock30:x===300?Q.clock5:Q.clock60;c.textContent=D===null?pe:`${pe} · ${Q.ended}`,e.setAttribute("aria-label",`${Q.clockAria}: ${c.textContent}`),e.title=D===null?c.textContent:`${c.textContent} · ${new Date(D).toLocaleString()}`,Ae(H,G)}function Ie(){x=O[0],C=1,h=null,Te="idle",_="",Z=!1,V=null,k=!1,F=null,u([],0),i.clearRect(0,0,n.width,n.height)}function le(){a=Bt(r),_="",V=null,Ae(performance.now(),!0)}e.addEventListener("click",()=>{x=O[(O.indexOf(x)+1)%O.length],C=1,u([],0),X(h,Q,void 0,!0),t?.()});function St(){if(Se.matches||!h)return;F=performance.now(),Ae(F)}function B(){return xe()||k||F!==null}return{update:X,paint:Ae,reset:Ie,retheme:le,reveal:St,animating:B,get seconds(){return x}}}var fe=(e,t,r)=>{let n=document.createElement(e);if(t)n.className=t;if(r!==void 0)n.textContent=r;return n};function Wt(e){let t=Number(e)||0;if(t>=1e9)return`${(t/1e9).toFixed(t>=10000000000?0:1)}B`;if(t>=1e6)return`${(t/1e6).toFixed(t>=1e8?0:1)}M`;if(t>=1e4){let r=Math.round(t/1000);return r>=1000?`${(t/1e6).toFixed(1)}M`:`${r}k`}if(t>=1000)return`${(t/1000).toFixed(1)}k`;return String(Math.round(t))}function Gt(e,t=0){let n=((Number(e)||0)*100).toFixed(t);if(t>0)n=n.replace(/\.?0+$/,"");return`${n}%`}function Lr(e){let t=Number(e)||0;if(t<=0)return"—";if(t<1000)return`${Math.round(t)} ms`;return`${(t/1000).toFixed(t<1e4?1:0)} s`}function Rn(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`$${e.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}`;return`$${e.toFixed(Math.abs(e)>=10?2:4)}`}function Pr(e){let t=Number(e);if(!Number.isFinite(t)||t<1000)return"";let r=Math.floor(t/1000);if(r<60)return`${r}s`;let n=Math.floor(r/60);if(n<60)return`${n}m ${String(r%60).padStart(2,"0")}s`;return`${Math.floor(n/60)}h ${String(n%60).padStart(2,"0")}m`}var Gr=`.totals-grid {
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
`;var Dr=[{key:"input",label:"In",share:"prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included, and their share of the prompt"},{key:"output",label:"Out",share:"generated",hint:"tokens written in the answers, subagents included, and their share of the generated tokens"},{key:"reasoning",label:"Think",share:"generated",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}];function $r(e){let t=e.getRootNode();(t.head??t).append(fe("style","",Gr));let r=new Map;e.textContent="";for(let n of Dr){let i=fe("div",["cell",n.top?"cell-top":""].filter(Boolean).join(" ")),c=fe("span","cell-label",n.label),a=fe("span","cell-value","0"),u=fe("i","cell-share","");a.append(u),i.append(c,a),i.title=n.hint,e.append(i),r.set(n.key,{value:a,share:u})}return r}var bn=new WeakMap;function Hr(e,t,r=!1){Gs(e,t);for(let{value:n}of e.values()){let i=n.textContent;if(r&&bn.has(n)&&bn.get(n)!==i)n.animate([{opacity:0.45,transform:"translateY(.3em)"},{opacity:1,transform:"none"}],{duration:520,easing:"cubic-bezier(.16, 1, .3, 1)"});bn.set(n,i)}}function Gs(e,t){let r=t.totals??{},n=r.prompt||0,i=r.generated||0;for(let c of Dr){let a=e.get(c.key);if(!a)continue;if(!t.totals){a.value.firstChild.textContent="—",a.share.textContent="";continue}let u=r[c.key]??0;if(c.key==="ttft"){a.value.firstChild.textContent=t.live?.ttftMs>0?Lr(t.live.ttftMs):"—",a.share.textContent="";continue}if(c.key==="cacheHitRate"){a.value.firstChild.textContent=n>0?Gt(u,2):"—",a.share.textContent="";continue}if(a.value.firstChild.textContent=Wt(u),c.key==="cacheRead"){a.share.textContent=r.cacheWrite>0?`write ${Wt(r.cacheWrite)}`:"";continue}let O=c.share==="prompt"?n:c.share==="generated"?i:0;a.share.textContent=O>0?Gt(u/O,1):""}}var Xr=24;function Fr(e){let t=Number(e?.total)||0,r=Number(e?.cache)||0,n=Number(e?.processed)||0,i=Number(e?.timeMs)||0,c=t-r;if(!(c>0))return{share:1,leftMs:null};let a=Math.min(c,Math.max(0,n-r)),u=a/c,O=a>0&&i>0&&u<1?(c-a)*i/a:null;return{share:u,leftMs:O}}var Vr=(e,t)=>t?`${e} · ${t}`:e,Ds=(e)=>e.length>Xr?`${e.slice(0,Xr-1)}…`:e;function xn(e,t){if(!e)return null;let r=Pr(e.ms);if(e.kind==="compaction")return Vr(t.compactingNow,r);if(e.kind==="tool"){let n=typeof e.name==="string"&&e.name?Ds(e.name):"";return Vr(n?`${t.runningTool} ${n}`:t.toolRunning,r)}return null}var Kt="cubic-bezier(.16, 1, .3, 1)",In="cubic-bezier(.4, 0, 1, 1)";function Br(e,t,{move:r=!0,direction:n=1,stagger:i=0,all:c=!1,ghost:a=!0}={}){let u=e.textContent;if(u===t&&!c)return;let O=[...u],x=[...t].map((C)=>fe("span","d",C));if(e.replaceChildren(...x),!r)return;let h=O.length-x.length,P=0.7*n;x.forEach((C,ve)=>{let E=O[ve+h]??"";if(!c&&E===C.textContent)return;let D=ve*i,Q=a&&E&&E!==C.textContent;if(C.animate([{opacity:Q?0.25:0,transform:`translateY(${P}em)`},{opacity:1,transform:"none"}],{duration:420,delay:D,easing:Kt,fill:"backwards"}),!Q)return;C.dataset.was=E,C.animate([{opacity:0.45,transform:"none"},{opacity:0,transform:`translateY(${-P}em)`}],{duration:170,delay:D,easing:"ease-out",fill:"both",pseudoElement:"::after"})})}var Oo=(e,{delay:t=0,distance:r=6,duration:n=460}={})=>e.animate([{opacity:0,transform:`translateY(${r}px)`},{opacity:1,transform:"none"}],{duration:n,delay:t,easing:Kt,fill:"backwards"});var Wr=(e)=>{let t=e.trim();if(!t)return"";let n=(t.split(":")[0]??"").toLowerCase();return n.endsWith("-gguf")?n.slice(0,-5):n},Kr=(e,t)=>{let r=Wr(e),n=Wr(t);if(!r||!n)return!1;if(r===n)return!0;return r.endsWith(`/${n}`)||n.endsWith(`/${r}`)};var zt=["read","wait","write","tool"],gt=(e,t)=>t==="read"?e.readMs:t==="wait"?e.waitMs:t==="write"?e.writeMs:e.toolMs,zr=(e)=>{let t=null;for(let r of zt)if(gt(e,r)>0&&(t===null||gt(e,r)>gt(e,t)))t=r;return t},jr=(e)=>{let t=e;if(!t||typeof t!=="object")return null;if(![t.totalMs,t.readMs,t.waitMs,t.writeMs,t.toolMs].every((i)=>typeof i==="number"&&Number.isFinite(i)&&i>=0))return null;let n=t;if(n.totalMs<=0||Math.abs(n.readMs+n.waitMs+n.writeMs+n.toolMs-n.totalMs)>1)return null;return n};var et="—",jt=(e)=>Number.isFinite(e)?e===0?"0":e.toFixed(e>=100?0:1):et,Mn=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:et,Ro=(e)=>`${100*Math.max(0,Math.min(1,e||0))}%`,Mt=(e)=>{if(!Number.isFinite(e))return et;let t=Math.round(e/1000);if(t<60)return`${e<1e4?(e/1000).toFixed(1):t}s`;if(t<3600)return`${Math.floor(t/60)}m${t%60?` ${t%60}s`:""}`;return`${Math.floor(t/3600)}h ${t%3600/60}m`},Ve=(e,t)=>{if(e.textContent!==t)e.textContent=t};function Yr(e,{onWindow:t,totals:r=!1,expandedClock:n}={}){if(n)e.dataset.dial="large";let i=e.attachShadow({mode:"open"}),c=fe("div");c.id="root",c.innerHTML=`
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
    <div class="receipt" hidden></div>
    <div class="fold"><div class="fold-in"><div class="rows" id="facts" role="group"></div></div></div>`,i.append(fe("style","",`${Ir}
${xr}`),c);let a=(l)=>c.querySelector(l),u=a(".hero"),O=a(".value"),x=a(".unit"),h=a(".state"),P=a(".sparkrow"),C=a(".receipt"),ve=a(".fold"),E=wr(a(".dial"),c,a(".dial-limit")),D=Nr(P,t,c),Q=a(".rows"),Te=new Map,_=Nt.en,Z=!1,V=null,ce=!0,k=null,F="",oe="",ie=null,W=null,z=null,A=null,f=0,ee=null,ne=!1,xe=null,Ae=!1,X=()=>!ce&&!document.hidden&&!Se.matches;function Ie(l=!1){let w=document.documentElement?.dataset?.ocTheme??"";if(!l&&(e.dataset.ocTheme??"")===w)return;e.dataset.ocTheme=w,E.retheme(),D.retheme()}new MutationObserver(()=>Ie()).observe(document.documentElement,{attributes:!0,attributeFilter:["data-oc-theme"]});function le(){let l=k?.gauge?.mac,w=l?.pressure==="warning"||l?.pressure==="critical",_e=0,Y=Z;u.setAttribute("aria-expanded",String(Z));for(let[J,Oe]of Te){let Re=Z;if(J==="memory"){if(Re=k?.gauge?.macSupported!==!1&&(Z||w),Re&&!Z)Y=!0}if(J==="tree")Re=Z&&k?.subagents?.running>0;if(!Re&&V===J)V=null;let Ye=Re&&V===J;if(St(Oe,Re),Oe.row.inert=!Re,Re)Oe.row.style.setProperty("--i",String(_e++));Oe.row.classList.toggle("open",Ye),Oe.button.setAttribute("aria-expanded",String(Ye)),Oe.detail.inert=!Ye}c.dataset.fold=Y?"open":"closed"}function St(l,w){if(w)l.leaving?.cancel(),l.leaving=null,l.row.hidden=!1;else if(!l.row.hidden&&!l.leaving){if(!X()){l.row.hidden=!0;return}l.leaving=l.row.animate([{opacity:1,transform:"none"},{opacity:0,transform:"translateY(-5px)"}],{duration:260,easing:In,fill:"forwards"}),l.leaving.onfinish=()=>{l.row.hidden=!0,l.leaving?.cancel(),l.leaving=null}}}u.addEventListener("click",()=>{if(Z=!Z,!Z)V=null;le()});function B(l){let w=fe("div","row");w.dataset.fact=l,w.innerHTML=`<button type="button" class="line" aria-expanded="false" aria-controls="detail-${l}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${l}"></div></div>`;let _e=w.querySelector("button"),Y={row:w,button:_e,label:w.querySelector(".k"),value:w.querySelector(".v"),detail:w.querySelector(".in")};return _e.addEventListener("click",()=>{V=V===l?null:l,le()}),Te.set(l,Y),Q.append(w),Y}function S(l){let w=fe("div","item"),_e=fe("span","k"),Y=fe("span","v");return w.append(_e,Y),l.append(w),(J,Oe,Re=!1)=>{w.hidden=Re,Ve(_e,_[J]),Ve(Y,Oe)}}function R(l,w){let _e=fe("div","meters"),Y=Array.from({length:w},()=>{let J=fe("div","meter"),Oe=fe("i","fill");return J.append(Oe),_e.append(J),Oe});return l.append(_e),Y}let g=B("reply"),G=B("tree"),H=B("model"),de=B("memory"),pe=fe("div","segs"),Le=fe("div","sub"),ue=zt.map((l)=>fe("i",`seg ${l}`));pe.append(...ue),g.detail.append(pe,Le);let ke=S(g.detail),Pe=S(g.detail),Me=S(g.detail),ye=S(g.detail),De=S(H.detail),ae=S(H.detail),re=S(H.detail),[Fe,rt]=R(H.detail,2),je=S(H.detail),st=fe("div","sub id");H.detail.append(st);let te=r?fe("div","totals-grid"):null;if(te)te.setAttribute("role","group"),ve.after(te);let o=te&&$r(te),[s]=R(de.detail,1),m=S(de.detail),T=S(de.detail),j=S(de.detail),K="";function se(l,w){let _e=l?.gauge,Y=_e?.lastTurn,J=jr(Y?.split),Oe=hn(l),Re=Y?.askMs>=1000?Y.askMs:0,Ye=J?zr(J):null,qe=Re>0&&(!Ye||Re>gt(J,Ye));Ve(g.label,_.took),Ve(g.value,J?Mt(J.totalMs+(qe?Re:0)):et);let nt=zt.filter((He)=>J&&gt(J,He)>=50).map((He)=>`${Mt(gt(J,He))} ${_[He]}`);if(Re)nt.push(`${Mt(Re)} ${_.askYou}`);Ve(Le,nt.join(" · ")),pe.hidden=!J,ue.forEach((He,ct)=>{He.style.width=Ro(J?gt(J,zt[ct])/J.totalMs:0)});let lt=!w&&!Oe&&Y?.endedAt&&Y.endedAt!==xe&&ne;if(lt)E.land();if(lt&&X())z?.cancel(),z=pe.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});let Ht=J?[`${_.took} <b>${Mt(J.totalMs+(qe?Re:0))}</b>`,Number.isSafeInteger(Y?.tokens)&&Y.tokens>0?`<b>${Y.tokens.toLocaleString(e.lang==="zh"?"zh-CN":"en-US")}</b> ${_.tokens}`:""].filter(Boolean).join(" · "):"";U(Oe?"":Ht,Boolean(lt)),xe=Y?.endedAt,ne=Oe,ke("mostly",qe?_.askYou:Ye?_[Ye]:et);let Tt=Y?.tokensPerSecond;Pe("speed",Number.isFinite(Tt)?`${jt(Tt)} ${_.unit} · ${Y.source==="estimate"?_.estimated:_.measured}`:et),Me("firstWord",Mt(Oe?l.live?.ttftMs:Y?.ttftMs??l?.live?.ttftMs));let dt=_e?.engineTps,ht=l?.live?.lastStep?.tps;ye(dt>0?"engineSpeed":"lastStep",`${jt(dt>0?dt:ht)} ${_.unit}`,!(dt>0||ht>0));let ut=_e?.chatModel,it=_e?.model,Ce=l?.cost;Ve(H.label,_.model),Ve(H.value,ut?.name||et),Ve(st,ut?.id||"");let at=[ut&&it&&Kr(ut.id,it.id)?_.thisModel:it?.name,it?.quant].filter(Boolean).join(" · ");H.button.title=[ut?.id,it&&`${_.engineHolds}: ${at}`].filter(Boolean).join(" · "),je("engineHolds",at||et),De("cost",Rn(Ce?.billed?.total));let mt=Ce?.mode==="api"&&Number.isFinite(Ce.total)&&(Ce.coverage>0||!Ce.lowerBound);ae("listValue",mt?`${Ce.lowerBound?"≥ ":""}${Rn(Ce.total)}`:l?.totals?.steps?_.noPrice:et);let Ze=l?.live?.lastStep,kt=Ze&&Ze.total-Ze.tokens+Ze.cacheRead+Ze.cacheWrite,Ot=kt>0?Ze.cacheRead/kt:null,Rt=l?.totals?.prompt>0?l.totals.cacheHitRate:null;if(re("cacheHit",Rt===null?et:`${Ot===null?et:Gt(Ot,1)} ${_.step} · ${Gt(Rt,1)} ${_.total}`),Fe.style.width=Ro(Ot),rt.style.width=Ro(Rt),te){if(te.hidden=!l?.totals,!te.hidden)Hr(o,l,X())}let Ge=_e?.mac;Ve(de.label,_.memory);let ko=["warning","critical"].includes(Ge?.pressure);Ve(de.value,`${Mn(Ge?.usedBytes)}${ko?` · ${_[Ge.pressure]}`:""}`),de.row.classList.toggle("warning",Ge?.pressure==="warning"),de.row.classList.toggle("critical",Ge?.pressure==="critical"),m("totalMemory",Mn(Ge?.totalBytes)),T("swap",Mn(Ge?.swapUsedBytes)),j("pressure",_[Ge?.pressure]??et),s.style.width=Ro(Ge?.totalBytes>0?Ge.usedBytes/Ge.totalBytes:0);let yt=l?.subagents?.active??[];Ve(G.label,_.tree),Ve(G.value,String(l?.subagents?.running??0));let At=yt.map((He,ct)=>[He.title||`${_.subagent} ${ct+1}`,`${jt(He.tps)} ${_.unit}`,Number.isFinite(He.generated)&&`${Wt(He.generated)} ${_.tokens}`].filter(Boolean).join(" · "));if(l?.subagents?.running>yt.length)At.push(`+${l.subagents.running-yt.length}`);let qt=JSON.stringify(At);if(qt!==K)K=qt,G.detail.replaceChildren(...At.map((He)=>fe("div","sub",He)));return le(),Boolean(lt)}let tt={height:"26px",opacity:1,transform:"none"},p={height:"0px",opacity:0,transform:"translateY(8px)"};function b(){A?.cancel(),A=null,C.hidden=!0,C.dataset.body=""}function U(l,w){if(l){if(C.dataset.body!==l)C.dataset.body=l,C.innerHTML=l;let _e=Boolean(A);if(A?.cancel(),A=null,!C.hidden&&!_e)return;if(C.hidden=!1,X())C.animate([p,tt],{duration:620,delay:w?320:0,easing:Kt,fill:"backwards"})}else if(!C.hidden&&!A){if(!X()){b();return}A=C.animate([tt,p],{duration:340,easing:Kt,fill:"forwards"}),A.onfinish=b}}function M(l,w){if(h.title=w||"",w)h.hidden=!1,h.removeAttribute("aria-hidden"),Ve(h,w);if(oe===l&&(w&&ie===h||!w&&!ie))return;let _e=ie;if(oe=l,W?.cancel(),W=null,!w){if(ie=null,_e===h&&X())h.setAttribute("aria-hidden","true"),W=h.animate([{opacity:1},{opacity:0}],{duration:200,easing:In}),W.onfinish=()=>{if(!ie)h.hidden=!0,Ve(h,""),W=null};else h.hidden=!0,Ve(h,"");return}if(ie=h,X())W=Oo(h)}function y(l){if(ee=null,document.hidden)return;let w=Math.min(0.05,Math.max(0,(l-f)/1000)),_e=E.frame(w,l);if(f=l,D.paint(l),X()&&(_e||!P.hidden&&!P.disabled&&ge()))ee=requestAnimationFrame(y)}let Ue=0,ge=()=>performance.now()<Ue;function $e(l,w=""){k=l,F=w;let _e=Boolean(Ao(l?.recording,l?.generatedAt)),Y=l?.status,J=l?.gauge,Oe=l?.live?.lastStep,Re=Y==="idle",Ye=Y?.startsWith("waiting-"),qe=!Ye&&J?.prompt?.total>0?J.prompt:null,nt=Re&&!qe?J?.render:null,lt=l?.doing??null,Ht=!Ye&&lt?.kind==="compaction",Tt=qe?Fr(qe):null,dt=J?.engineTps??Oe?.tps,ht=Mr(l?.stream,_),ut=J?.lastTurn?.tokensPerSecond,it=!hn(l)&&!qe&&!Ht&&!ht&&Number.isFinite(ut),Ce=Y,Ne="",at=null;if(!l)Ce="notice",Ne=w||_.connecting;else if(ht&&!qe&&!nt)Ce="connection",Ne=ht;else if(Ye)Ne=Y==="waiting-question"?_.waitingQuestion:_.waitingPermission;else if(Ht)Ce="compaction",Ne=xn(lt,_),at=Tt?Tt.share:null;else if(qe){if(Ce=qe.kind,at=Tt.share,Ne=Ce==="compaction"?_.compacting:_.reading,Tt.leftMs!==null)Ne+=` · ${Mt(Tt.leftMs)} ${_.left}`}else if(lt?.kind==="tool")Ce="tool",Ne=xn(lt,_);else if(Y==="tool")Ne=_.toolRunning;else if(Y==="failed")Ne=_.failed;else if(nt){Ce="render";let ct=nt.step;if(ct?.max>0)at=ct.value/ct.max;Ne=[ct?`${_.render} ${ct.value} / ${ct.max}`:_.render,nt.state!=="queued"&&nt.startedAt&&Mt(l.generatedAt-nt.startedAt),nt.queued>0&&`${nt.queued} ${_.queued}`].filter(Boolean).join(" · ")}else if(Re&&it)Ne=Oe&&!Number.isFinite(dt)?_.tooShort:_.lastReply;else if(Y==="streaming"&&Number.isFinite(l?.live?.tps)&&l.live.tps>0)Ne=_.write;else if(Number.isFinite(dt)){if(!n?.open)Ne=`${_.lastStep} ${jt(dt)} ${_.unit}`}else if(Re)if(Oe)Ne=_.tooShort;else Ne=J?.lastTurn||l.totals?.steps?_.lastReply:_.noReplyYet;M(Ce,Ne);let mt=!l?"idle":ht?"dropped":Ye?"waiting":Ht?at!==null?"reading":"chase-read":qe?"reading":Ce==="tool"?"tool":Y==="failed"?"failed":Ce==="render"?"render":Y==="streaming"?"writing":"idle",Ze=mt==="writing",kt=!ht&&Number.isFinite(l?.live?.tps)?Math.max(0,l.live.tps):null,Ot=it?ut:Ze||kt===null?kt:0,Rt=jt(Ot),Ge=`${_.unit}${it?` ${_.avg}`:Ze?` ${_.now}`:""}`;if(x.hidden=Ot===null,O.classList.toggle("stale",!Ze||!(Ot>0)),c.dataset.phase=mt,(mt==="reading"||mt==="render")&&at!==null)Rt=String(Math.round(at*100)),Ge="%",x.hidden=!1,O.classList.remove("stale");E.set({phase:mt,share:at,speed:Ze?kt:0,peak:l?.rates?.peak,lastSpeed:it?ut:dt,still:ce||_e});let ko=l&&(l.series?.v?.length||Oe||J?.lastTurn||Ze),yt=Boolean(ko)&&!n?.open;P.hidden=!yt,P.disabled=!yt,D.update(l,_,mt);let At=se(l,_e),qt=Number(Rt)<Number(O.textContent),He=x.textContent===Ge;if(Br(O,Rt,{move:X(),direction:qt?-1:1,all:At&&X(),stagger:At?55:0,ghost:He&&!At}),x.textContent!==Ge){if(x.textContent=Ge,X())Oo(x,{distance:4,duration:360})}if(l&&ce)c.getBoundingClientRect(),c.removeAttribute("data-still"),ce=!1;if(l&&!Ae&&!document.hidden)Ae=!0,ot();return Ue=l?.series?.v?.length&&D.animating()?performance.now()+1500:0,q(),At}function ot(){if(Se.matches)return;E.ignite(),D.reveal(),[...te?.children??[]].forEach((l,w)=>Oo(l,{delay:180+w*45,duration:620}))}function q(){if(ee!==null||!X())return;if(!E.busy()&&(P.hidden||P.disabled||!ge()))return;f=performance.now(),ee=requestAnimationFrame(y)}document.addEventListener("visibilitychange",()=>{if(!document.hidden)q()});function we(){if(ee!==null)cancelAnimationFrame(ee);ee=null,ce=!0,c.setAttribute("data-still","");for(let l of[W,z])l?.cancel();W=z=null,V=ie=xe=null,oe="",Z=ne=!1,b();for(let l of Te.values())l.leaving?.cancel(),l.leaving=null;E.reset(),D.reset(),$e(null)}function Qe(l){_=l.locale?.toLowerCase().startsWith("zh")?Nt.zh:Nt.en,e.lang=_===Nt.zh?"zh":"en",e.dataset.pointer=l.device?.pointer??"",u.title=_.facts,Q.setAttribute("aria-label",_.facts),te?.setAttribute("aria-label",_.sessionTotals),Ie(!0),$e(k,F)}Se.addEventListener("change",()=>{if(Se.matches){for(let l of[W,z])l?.cancel();W=null,h.hidden=ie!==h,E.still()}$e(k,F)});let $t=-1;return new ResizeObserver(()=>{if(e.clientWidth===$t)return;$t=e.clientWidth,requestAnimationFrame(()=>$e(k,F))}).observe(e),n?.addEventListener("toggle",()=>$e(k,F)),Ie(),we(),{render:$e,reset:we,configure:Qe,get seconds(){return D.seconds}}}var Mo=sn(),Io=document.querySelector("#root"),Dt=Yr(Io,{totals:!0,onWindow:yn}),Qt=null,kn="",Yt=0,Jr,Jt=0,bo=0,xo=!1,Qr="Open a chat to read its usage.";new ResizeObserver(()=>{let e=Math.max(24,Math.ceil(Io.getBoundingClientRect().height)+2);if(!xo||e===bo)return;bo=e,Mo.setHeight(e).catch(()=>{if(e===bo)bo=0})}).observe(Io);async function qr(e){if(e!==Yt||!Qt||document.hidden)return;try{let t=await Mo.serviceRequest({method:"GET",path:"/state",query:{session:Qt,model:kn,surface:"status",window:String(Dt.seconds)}});if(e!==Yt)return;let r=JSON.parse(t.body);if(!r.ok)throw Error(r.error||"Gauge cannot read this session.");Dt.render(r),Jt=0}catch(t){if(e!==Yt)return;Jt++;let r=t instanceof I&&["NO_SERVICE","NOT_GRANTED","DISABLED"].includes(t.code);Dt.render(null,r?"Allow the local service in Settings → Extensions.":t.message||"Gauge could not read this session.")}if(e===Yt)Jr=setTimeout(()=>void qr(e),Jt?Math.min(5000,500*2**Jt):500)}function yn(){clearTimeout(Jr),qr(++Yt)}function Zr(e){let t=e?.id??null,r=typeof e?.model==="string"?e.model:"";if(Qt===t&&r===kn&&xo)return;if(!xo||Qt!==t)Dt.reset(),Jt=0;if(xo=!0,Qt=t,kn=r,!t)Dt.render(null,Qr);yn()}Mo.onReady((e)=>{an(e,document.documentElement),Dt.configure(e),Qr=Io.lang==="zh"?"打开会话以查看用量。":"Open a chat to read its usage.",Zr(e.session)});Mo.onSession(Zr);document.addEventListener("visibilitychange",yn);})();
