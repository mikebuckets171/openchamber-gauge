(()=>{var j="openchamber.sdk",z=1;var wo=`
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
`;function Uo(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(o)=>{let r=o.target===e?t:o.target;if(!(r instanceof Element))return;if(!r.hasAttribute("data-oc-scrolling"))r.setAttribute("data-oc-scrolling","");let a=n.get(r);if(a!==void 0)clearTimeout(a);n.set(r,setTimeout(()=>{n.delete(r),r.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var wi=`(${Uo.toString()})(document);`;var No=128,Lo=65536;var Dn=128;var Gn=65536;var $o=8000,Po=192000,Do=120000;var Ws=(e)=>{let t=[],n=0,o=0;return{push:(r)=>{t.push(r),o+=r.length;while(o-n>e&&t.length>1){let a=t.shift();o-=a?.length??0,n=0}},pull:(r)=>{let a=0;while(a<r.length&&t.length>0){let s=t[0],l=Math.min(r.length-a,s.length-n);if(r.set(s.subarray(n,n+l),a),a+=l,n+=l,n>=s.length)t.shift(),o-=s.length,n=0}r.fill(0,a)},clear:()=>{t.length=0,n=0,o=0},get size(){return o-n}}};var qs=/^[a-z][a-z0-9-]{0,39}$/;var Ks=(e)=>Object(e)===e&&!Array.isArray(e),Go=(e,t)=>Object.keys(e).every((n)=>t.includes(n)),js=(e)=>String(e)===e&&e.length>=1&&e.length<=60,zs=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Ys=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let n of e){if(!Ks(n)||!qs.test(n.id)||!js(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(t.has(n.id))return!1;if(t.add(n.id),n.kind==="button"){if(!Go(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!Go(n,["kind","id","label","value","options","disabled"]))return!1;if(!zs(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let o=new Set;for(let r of n.options){if(!Ks(r)||!Go(r,["value","label"])||!zs(r.value)||!js(r.label)||o.has(r.value))return!1;o.add(r.value)}if(!o.has(n.value))return!1}return!0};var Js=["{id}","{segment}","{segments+}"];var Ya=new Set(Js);var Qs=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var tc=new Set(Qs);var Hn=20000000,Fn=256;var Ho=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Zs=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==t.bytes[n])return!1;return!0};var er=/^[A-Za-z0-9_-]{1,80}$/;var tr=["left","right","top","bottom"];var nr=(e,t=0,n={remaining:16000})=>{if(--n.remaining<0||t>=32)return!1;if(e===null)return!0;let o=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let r of o)if(!nr(r,t+1,n))return!1;return!0},Fo=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(Fo);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(Fo)}return String(e)===e||Number.isFinite(e)},Xo=(e)=>{try{if(String(e.id)!==e.id||!er.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!tr.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!nr(e.data)||!Fo(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var or=/^[0-9a-f]{7,64}$/i,sr=(e)=>or.test(e),Vo=255,rr=(e,t,n)=>({openSurface:(o,r)=>e({channel:j,v:z,type:"open-surface",id:t(),payload:r===void 0?{surfaceId:o}:{surfaceId:o,options:r}}),openCommit:(o)=>sr(o)?e({channel:j,v:z,type:"open-commit",id:t(),payload:{sha:o}}):n("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:o})=>{let r=o.trim();if(!r||r.length>Vo)return n(`Base must contain 1 to ${Vo} characters.`);return e({channel:j,v:z,type:"open-walkthrough",id:t(),payload:{base:r}})}});var Wo=2000;var ar=["file","directory","other","missing"],Ko=(e)=>Boolean(e&&"sessionId"in e),jo=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Xn=500,Vn=32000,cr=16000,lr=128,dr=200,Bn=2000,ur=16000,pr=80,fr=200,hr=16000;var _r=2000;var zo=20000,Wn=1024,Kn=2000000;var jn=64000,zn=8000,qo=4000;var Yo=960000;var Er=999,mr=1e4,bn=500,Sr=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Tr=["stopped","starting","ready","failed"],Xi=new Set(Sr),gr=(e)=>Xi.has(e),Ar=(e)=>e&&gr(e)?e:"HOST_REJECTED",on=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(on);if(Object(e)===e)return Object.values(e).every(on);return!1},br=(e)=>on(e)&&JSON.stringify(e).length<=hr,ir=(e)=>e?.trim().slice(0,fr)??"",Ht=(e)=>{let t=e.id.trim().slice(0,lr),n=e.title.trim().slice(0,dr),o=e.url.trim().slice(0,Bn),r=e.text?.trim().slice(0,ur),a=e.author?.trim().slice(0,pr),s=e.kind==="pull"?"pull":"issue",l={providerId:e.providerId.trim(),id:t,title:n||t,url:o,kind:s};if(r)l.text=r;if(a)l.author=a;if(s==="pull"){let u=ir(e.branches?.head),p=ir(e.branches?.base);if(u&&p)l.branches={head:u,base:p}}if(br(e.data))l.data=e.data;return l},Jo=(e)=>{let t=Ht(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},Qo=(e)=>{let t={text:e.text.trim().slice(0,cr)};if(e.send)t.send=!0;return t},Zo=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(Er,Math.max(0,Math.round(e)))},es=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(mr,Math.max(0,Math.ceil(e)))};var sn=(e)=>e.length>0&&e.length<=Wn&&!e.includes("\x00")&&!e.includes("\\");var On=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>_r)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},Vi=new Set(Tr),ts=(e)=>Boolean(e&&"status"in e&&Vi.has(String(e.status))&&!("body"in e)),ns=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),os=(e)=>Boolean(e&&"written"in e&&e.written===!0),ss=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Bi=new Set(ar),rs=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Bi.has(String(e.kind))&&Number.isFinite(e.size)),is=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Wi=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),Ki=(e)=>Object(e)===e?e:null,Bo=(e)=>String(e)===e&&e.length>0,ji=(e)=>{if(!Bo(e.id))return null;if(e.ok===!0){let t={channel:j,v:z,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&Bo(e.error))return{channel:j,v:z,type:"result",id:e.id,ok:!1,error:e.error,code:Ar(Bo(e.code)?e.code:void 0)};return null},as=(e)=>{let t=Ki(e);if(!t||t.channel!==j||t.v!==z)return null;if(t.type==="result")return ji(t);if(!Wi.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var Or=(e,t,n,o)=>{let r={channel:j,v:z},a=(l)=>l!==void 0&&(!l.trim()||l.length>1024),s=()=>n("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(l)=>{if(a(l.sessionId))return n("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(l.sessionId!==void 0&&!o())return s();return e({...r,type:"session-link",id:t(),payload:{...Ht(l),sessionId:l.sessionId}})},sessionUnlink:({url:l,sessionId:u})=>{if(a(u))return n("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!o())return s();let p=l.trim().slice(0,Bn);if(!p)return n("BAD_PATH","A link URL is required.");return e({...r,type:"session-unlink",id:t(),payload:{url:p,sessionId:u}})}}};var cs=67108864,xr=300000,qn=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Rr=(e)=>Boolean(e&&"status"in e&&"bytes"in e&&Number.isInteger(e.status)&&e.bytes instanceof Uint8Array),yr=(e,t,n,o,r)=>{async function a(s){if(!On(s.path))return o();let l=s.responseType==="bytes",u=s.bytes!==void 0||l;if(u&&!r())return n("UNSUPPORTED","This OpenChamber cannot move bytes between a panel and its service.");if(s.bytes!==void 0){if(!(s.bytes instanceof Uint8Array)||s.body!==void 0||s.method==="GET")return n("HOST_REJECTED","Send bytes as a Uint8Array, without a body, on a method other than GET.");if(s.bytes.byteLength>cs)return n("FILE_TOO_LARGE",`Bytes are over ${cs}.`)}let p={channel:j,v:z,type:"service-request",id:t(),payload:s},f=await(u?e(p,xr):e(p));if(l){if(Rr(f))return f}else if(qn(f))return f;return n("HOST_REJECTED","Host service request result was empty.")}return a};var vr=(e)=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let n=String(t.mime),o=String(t.dataUrl),r=t.background===null?null:String(t.background);return n===t.mime&&n.length>0&&o===t.dataUrl&&o.startsWith("data:")&&(r===null||r===t.background)}if(t.kind==="symbol"){let n=String(t.symbol),o=t.color===null?null:String(t.color);return n===t.symbol&&n.length>0&&(o===null||o===t.color)}return!1};var kr=(e,t,n,o)=>{let r={channel:j,v:z},a=async(s)=>{if(s.kind!=="projects")n(s.projectId);let l=await e({...r,type:"workspace-read",id:t(),payload:s});if(!l||!("kind"in l)||!("state"in l)||l.kind!==s.kind)return o("Host did not return workspace data.");return l};return{listProjects:async()=>{let s=await a({kind:"projects"});if(s.kind!=="projects")return o("Expected projects.");return s},getProjectIcon:async(s)=>{n(s);let l=await e({...r,type:"project-icon",id:t(),payload:{projectId:s}});if(!vr(l))return o("Host did not return a project icon.");return l},listWorktrees:async(s)=>{let l=await a({kind:"worktrees",projectId:s});if(l.kind!=="worktrees")return o("Expected worktrees.");return l},listSessions:async(s)=>{let l=await a({kind:"sessions",projectId:s});if(l.kind!=="sessions")return o("Expected sessions.");return l}}};var Mr=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),zi=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class w extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var Cr=()=>Promise.reject(new w("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Yn=()=>Promise.reject(new w("BAD_PATH",`File path must be 1 to ${Wn} characters without NUL or backslash.`)),Jn=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new w("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},V=(e)=>(e.value+=1,`oc-${e.value}`),ls=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new w("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((i)=>i===t.parent),o=e.requestTimeoutMs??zo,r=new Set,a=new Set,s=new Set,l=new Set,u=new Set,p=new Set,f=new Set,A=new Set,g=new Set,S=new Set,T=new Set,I=new Set,P=[],F=null,h=null,x=new Set,q=new Set,D=null,W=null,Z=!1,Y=new Map,B=new Map,J=new Map,se=!1,R={value:0},E=null,k=null,y=!1,L=!1,oe=null,Q=null,Ee=(i)=>{if(!i)return null;return{sessionId:i.id,phase:i.busy?"started":"completed"}},ee=(i)=>{t.parent.postMessage(i,"*")},X=()=>{if(se||t.parent===t||I.size===0||E?.features?.lateGenerateResults!==!0)return;ee({channel:j,v:z,type:"generate-late-listen"})},O=(i,d)=>{for(let C of i)try{C(d)}catch(v){console.error(v)}},K=(i)=>{if(!(i instanceof MessageEvent))return;if(!n(i.source))return;let d=as(i.data);if(!d)return;if(d.type==="workspace"){let v=B.get(d.payload.subscriptionId);if(v)O([v],d.payload.snapshot);return}if(d.type==="shells"){let v=J.get(d.payload.subscriptionId);if(v)O([v],d.payload.snapshot);return}if(d.type==="microphone-audio"){Q?.queue.push(d.payload.samples);return}if(d.type==="microphone-ended"){let v=Q;if(!v)return;Q=null,v.release(),O(v.endedListeners,d.payload.reason);return}if(d.type==="ready"){if(E=d.payload,k=Ee(d.payload.session),O(r,d.payload),O(a,d.payload.directory),O(s,d.payload.session),k)O(l,k);if(O(u,d.payload.connection),O(p,d.payload.settings),O(f,d.payload.item),d.payload.block)O(A,d.payload.block);X();return}if(d.type==="service-event"){O(g,d.payload);return}if(d.type==="generate-late"){if(I.size===0)P.push(d.payload);else O(I,d.payload);return}if(d.type==="directory"){if(E)E={...E,directory:d.payload.directory};O(a,d.payload.directory);return}if(d.type==="session"){if(E)E={...E,session:d.payload.session};if(!d.payload.session)k=null;else if(k?.sessionId!==d.payload.session.id)k=Ee(d.payload.session);O(s,d.payload.session);return}if(d.type==="session-lifecycle"){k=d.payload,O(l,d.payload);return}if(d.type==="connection"){if(E)E={...E,connection:d.payload.connection};O(u,d.payload.connection);return}if(d.type==="settings"){if(E)E={...E,settings:d.payload.settings};O(p,d.payload.settings);return}if(d.type==="item"){if(E)E={...E,item:d.payload.item};O(f,d.payload.item);let v=i.ports[0];v?.postMessage(null),v?.close();return}if(d.type==="status-control-event"){O(S,d.payload);return}if(d.type==="popover-closed"){O(T,d.payload);return}if(d.type==="action"){let v=(ce)=>{if(!se)ee({channel:j,v:z,type:"action-result",id:d.id,payload:ce})},ie=h;if(!ie){v({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>ie(d.payload)).then(()=>v({ok:!0}),(ce)=>{let ue=(ce instanceof Error?ce.message:String(ce)).trim();v({ok:!1,error:(ue||"Action failed.").slice(0,bn)})});return}if(d.type==="file-open"){let v=d.payload;if(W&&Zs(W,v))return;W=v,O(x,d.payload);return}if(d.type==="file-saved"){O(q,d.payload.version);return}if(d.type==="file-snapshot"){let v=(ue)=>{if(!se)ee({channel:j,v:z,type:"file-snapshot-result",id:d.id,payload:ue})},ie=(ue)=>v({error:(ue.trim()||"Could not read the edited file.").slice(0,bn)}),ce=D;if(!ce){ie("This extension does not edit files.");return}Promise.resolve().then(()=>ce(d.payload.purpose)).then((ue)=>{if(Ho(ue)>Hn){ie(`The file is over ${Hn} ${"bytes"in ue?"bytes":"characters"}.`);return}if(ue.version.length>Fn){ie(`The snapshot version is over ${Fn} characters.`);return}v({snapshot:"bytes"in ue?{bytes:ue.bytes,version:ue.version}:{content:ue.content,version:ue.version}})},(ue)=>ie(ue instanceof Error?ue.message:String(ue)));return}if(d.type==="resolve"){let v=(ce)=>{ee({channel:j,v:z,type:"resolve-result",id:d.id,payload:ce})},ie=F;if(!ie){v({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>ie(d.payload)).then((ce)=>v({item:ce?Ht(ce):null}),(ce)=>{let ue=(ce instanceof Error?ce.message:String(ce)).trim();v({error:(ue||"Command failed.").slice(0,bn)})});return}let C=Y.get(d.id);if(!C)return;if(clearTimeout(C.timer),Y.delete(d.id),d.ok){C.resolve(d.payload);return}C.reject(new w(d.code,d.error))};t.addEventListener("message",K),ee({channel:j,v:z,type:"hello"});let U=(i,d=o)=>{if(se||t.parent===t)return Promise.reject(new w("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((C,v)=>{let ie=setTimeout(()=>{Y.delete(i.id),v(new w("HOST_TIMEOUT","Host did not answer in time."))},d);Y.set(i.id,{resolve:C,reject:v,timer:ie}),ee(i)})},N=(i)=>U(i).then(()=>{return}),G={channel:j,v:z},fe=(i)=>{if(!se&&t.parent!==t)ee(i)},we=()=>fe({...G,type:"file-save"}),re=()=>{if(!se&&t.parent!==t)ee({...G,type:"microphone-close",id:V(R)})},Pe=async()=>{if(Q)throw new w("HOST_REJECTED","The microphone is already open in this frame.");if(E?.features?.microphone!==!0)throw new w("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let i=globalThis.AudioContext;if(typeof i!=="function")throw new w("UNSUPPORTED","This frame has no Web Audio.");let d=new i;if(d.sampleRate<$o||d.sampleRate>Po)throw d.close().catch(()=>{return}),new w("UNSUPPORTED",`Audio at ${d.sampleRate} Hz is not supported.`);let C=d.state==="suspended"?d.resume().catch(()=>{return}):void 0,v=Ws(Math.round(d.sampleRate/4)),ie=d.createScriptProcessor(1024,1,1);ie.onaudioprocess=(De)=>v.pull(De.outputBuffer.getChannelData(0));let ce=d.createMediaStreamDestination();ie.connect(ce);let ue=new Set,yt={queue:v,endedListeners:ue,release:()=>{ie.onaudioprocess=null,ie.disconnect(),v.clear();for(let De of ce.stream.getTracks())De.stop();d.close().catch(()=>{return})}};Q=yt;try{let De=await U({...G,type:"microphone-open",id:V(R),payload:{sampleRate:d.sampleRate}},Do);if(!De||!("opened"in De)||De.opened!==!0)throw new w("HOST_REJECTED","Host did not open the microphone.");if(await C,Q!==yt)throw new w("DISCONNECTED","The microphone closed while it was opening.")}catch(De){if(Q===yt)Q=null;throw yt.release(),re(),De}return{stream:ce.stream,close:()=>{if(Q!==yt)return;Q=null,yt.release(),re()},onEnded:(De)=>(ue.add(De),()=>{ue.delete(De)})}},Oe=(i)=>{if(!Mr(i)||!zi(i))return;i.preventDefault(),we()},ht=(i)=>{if(!Mr(i)||i.key!=="Escape"||E?.surface!=="popover"||!E.popover)return;i.preventDefault(),Ye(E.popover.id,"escape").catch(()=>{return})},M=()=>{let i=E?.surface==="popover"?E.popover:void 0;if(!i)return;let d=y||L;if(oe===d)return;oe=d,Pn(i.id,d).catch(()=>{return})},de=()=>{if(E?.surface!=="popover"||y)return;y=!0,M()},xe=(i)=>{if(E?.surface!=="popover"||i.relatedTarget!==null||!y)return;y=!1,M()},Fe=()=>{if(E?.surface!=="popover"||L)return;L=!0,M()},Xe=()=>{if(E?.surface!=="popover"||!L)return;L=!1,M()},$e=(i,d=1024)=>{if(!i.trim()||i.length>d)throw new w("HOST_REJECTED",`Identity must contain 1 to ${d} characters.`)},Qt=async(i,d)=>{if(i.kind!=="projects")$e(i.projectId);let C=V(R);B.set(C,d);try{await N({...G,type:"workspace-subscribe",id:V(R),payload:{subscriptionId:C,query:i}})}catch(v){if(B.delete(C),!se)ee({...G,type:"workspace-unsubscribe",id:V(R),payload:{subscriptionId:C}});throw v}return()=>{if(!B.delete(C)||se)return;ee({...G,type:"workspace-unsubscribe",id:V(R),payload:{subscriptionId:C}})}},Zt=async(i,d)=>{if(i.kind==="session")$e(i.sessionId);if(i.kind==="project")$e(i.projectId);let C=V(R);J.set(C,d);try{await N({...G,type:"shells-subscribe",id:V(R),payload:{subscriptionId:C,scope:i}})}catch(v){if(J.delete(C),!se)ee({...G,type:"shells-unsubscribe",id:V(R),payload:{subscriptionId:C}});throw v}return()=>{if(!J.delete(C)||se)return;ee({...G,type:"shells-unsubscribe",id:V(R),payload:{subscriptionId:C}})}},Gt=async(i)=>{if("key"in i&&(i.key.length===0||i.key.length>No))throw new w("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(i.op==="set"&&!on(i.value))throw new w("HOST_REJECTED","Storage values must be JSON.");if(i.op==="set"&&new TextEncoder().encode(JSON.stringify(i.value)).length>Lo)throw new w("HOST_REJECTED","Storage value exceeds 64 KiB.");if(i.scope==="device"&&E?.features?.deviceStorage!==!0)throw new w("UNSUPPORTED","This host does not support device storage.");let d=await U({...G,type:"storage",id:V(R),payload:i});if(!d||!("storage"in d)||d.op!==i.op)throw new w("HOST_REJECTED","Host did not return storage data.");return d},Ye=(i,d)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===i)?Promise.reject(new w("UNSUPPORTED","This host does not support popovers.")):N({...G,type:"popover-close",id:V(R),payload:d?{id:i,reason:d}:{id:i}}),Pn=(i,d)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===i)?Promise.reject(new w("UNSUPPORTED","This host does not support popovers.")):N({...G,type:"popover-anchor",id:V(R),payload:{id:i,active:d}});return t.addEventListener("keydown",ht,!0),t.addEventListener("pointerover",de),t.addEventListener("pointermove",de),t.addEventListener("pointerout",xe),t.addEventListener("focus",Fe),t.addEventListener("blur",Xe),{onAction:(i)=>(h=i,()=>{if(h===i)h=null}),...kr(U,()=>V(R),$e,(i)=>Promise.reject(new w("HOST_REJECTED",i))),onProjects:(i)=>Qt({kind:"projects"},(d)=>{if(d.kind==="projects")i(d)}),onWorktrees:(i,d)=>Qt({kind:"worktrees",projectId:i},(C)=>{if(C.kind==="worktrees")d(C)}),onSessions:(i,d)=>Qt({kind:"sessions",projectId:i},(C)=>{if(C.kind==="sessions")d(C)}),onRunningShells:(i,d)=>Zt(i,d),readShellOutput:async(i,d)=>{$e(i,Dn);let C=d?.cursor;if(C!==void 0&&(!Number.isInteger(C)||C<0))throw new w("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let v=d?.tailBytes;if(v!==void 0&&(!Number.isInteger(v)||v<1||v>Gn))throw new w("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Gn}.`);let ce=await U({...G,type:"shell-output",id:V(R),payload:{shellId:i,cursor:C,tailBytes:v}});if(!ce||typeof ce.output!=="string"||!Number.isFinite(ce.cursor))throw new w("HOST_REJECTED","Host did not return shell output.");return ce},stopShell:async(i)=>{if($e(i,Dn),(await U({...G,type:"shell-stop",id:V(R),payload:{shellId:i}}))?.stopped!==!0)throw new w("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(i,d)=>{$e(i),await N({...G,type:"open-session",id:V(R),payload:{sessionId:i,messageId:d?.messageId}})},storage:{get:async(i,d)=>{let C=Jn(d),v={op:"get",key:i};if(C)v.scope=C;let ie=await Gt(v);return ie.op==="get"&&ie.found?ie.value:void 0},set:async(i,d,C)=>{let v=Jn(C),ie={op:"set",key:i,value:d};if(v)ie.scope=v;await Gt(ie)},delete:async(i,d)=>{let C=Jn(d),v={op:"delete",key:i};if(C)v.scope=C;await Gt(v)},keys:async(i)=>{let d=Jn(i),C={op:"keys"};if(d)C.scope=d;let v=await Gt(C);if(v.op!=="keys")throw new w("HOST_REJECTED","Expected storage keys.");return v.keys}},onReady:(i)=>{if(r.add(i),E)i(E);return()=>{r.delete(i)}},onDirectory:(i)=>{if(a.add(i),E)i(E.directory);return()=>{a.delete(i)}},onSession:(i)=>{if(s.add(i),E)i(E.session);return()=>{s.delete(i)}},onSessionLifecycle:(i)=>{if(l.add(i),k)i(k);return()=>{l.delete(i)}},onConnection:(i)=>{if(u.add(i),E)i(E.connection);return()=>{u.delete(i)}},onSettings:(i)=>{if(p.add(i),E)i(E.settings);return()=>{p.delete(i)}},onItem:(i)=>{if(f.add(i),E)i(E.item);return()=>{f.delete(i)}},onBlock:(i)=>{if(A.add(i),E?.block)i(E.block);return()=>{A.delete(i)}},onServiceEvent:(i)=>(g.add(i),()=>{g.delete(i)}),onStatusControl:(i)=>(S.add(i),()=>{S.delete(i)}),onPopoverClosed:(i)=>(T.add(i),()=>{T.delete(i)}),setStatusControls:(i)=>{if(E?.features?.statusControls!==!0)return Promise.reject(new w("UNSUPPORTED","This host does not support status controls."));if(!Ys(i))return Promise.reject(new w("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return N({...G,type:"status-controls",id:V(R),payload:{controls:i}})},openPopover:(i)=>{if(E?.features?.popovers!==!0)return Promise.reject(new w("UNSUPPORTED","This host does not support popovers."));if(!Xo(i))return Promise.reject(new w("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return N({...G,type:"popover-open",id:V(R),payload:i})},closePopover:Ye,setPopoverAnchorActive:Pn,onResolve:(i)=>(F=i,()=>{if(F===i)F=null}),toast:(i)=>{let d=i.message.trim();if(!d||d.length>Xn)return Promise.reject(new w("HOST_REJECTED",`Toast message must contain 1 to ${Xn} characters.`));if(i.copy&&i.copy!==!0&&(!i.copy.text.length||i.copy.text.length>Vn))return Promise.reject(new w("HOST_REJECTED",`Toast copy text must contain 1 to ${Vn} characters.`));return N({channel:j,v:z,type:"toast",id:V(R),payload:{...i,message:d}})},openUrl:(i)=>N({channel:j,v:z,type:"open-url",id:V(R),payload:{url:i}}),...rr(N,()=>V(R),(i)=>Promise.reject(new w("HOST_REJECTED",i))),answerBlock:(i)=>N({channel:j,v:z,type:"block-answer",id:V(R),payload:{text:i.trim().slice(0,Wo)}}),writeClipboard:(i)=>N({channel:j,v:z,type:"clipboard-write",id:V(R),payload:{text:i}}),compose:(i)=>N({channel:j,v:z,type:"compose",id:V(R),payload:i}),attach:(i)=>N({channel:j,v:z,type:"attach",id:V(R),payload:Ht(i)}),startSession:async(i)=>{if(i.projectId!==void 0)$e(i.projectId);let d=i.worktree;if(d&&d!==!0)if(d.kind==="existing")$e(d.directory);else{if(d.name!==void 0)$e(d.name,200);if(d.baseBranch!==void 0)$e(d.baseBranch,200)}let C=await U({channel:j,v:z,type:"start-session",id:V(R),payload:Jo(i)},e.requestTimeoutMs??180000);if(!Ko(C))throw new w("HOST_REJECTED","Host did not return a session.");return C},prompt:(i)=>U({channel:j,v:z,type:"prompt",id:V(R),payload:Qo(i)}).then((d)=>{if(!jo(d))throw new w("HOST_REJECTED","Host did not return a prompt result.");return d}),...Or(N,()=>V(R),(i,d)=>Promise.reject(new w(i,d)),()=>E?.features?.sessionLinks===!0),close:()=>N({channel:j,v:z,type:"close",id:V(R)}),oauthStart:()=>N({channel:j,v:z,type:"oauth-start",id:V(R)}),oauthDisconnect:()=>N({channel:j,v:z,type:"oauth-disconnect",id:V(R)}),request:(i)=>(On(i.path)?U({channel:j,v:z,type:"request",id:V(R),payload:i}):Cr()).then((d)=>{if(!qn(d))throw new w("HOST_REJECTED","Host request result was empty.");return d}),serviceRequest:yr(U,()=>V(R),(i,d)=>Promise.reject(new w(i,d)),Cr,()=>E?.features?.serviceBytes===!0),serviceStatus:()=>U({channel:j,v:z,type:"service-status",id:V(R)}).then((i)=>{if(!ts(i))throw new w("HOST_REJECTED","Host did not return service status.");return i}),readFile:(i)=>(sn(i)?U({channel:j,v:z,type:"file-read",id:V(R),payload:{path:i}}):Yn()).then((d)=>{if(!ns(d))throw new w("HOST_REJECTED","Host did not return file content.");return d}),writeFile:(i,d)=>{if(!sn(i))return Yn();if(d.length>Kn)return Promise.reject(new w("FILE_TOO_LARGE",`Content is over ${Kn} characters.`));return U({channel:j,v:z,type:"file-write",id:V(R),payload:{path:i,content:d}}).then((C)=>{if(!os(C))throw new w("HOST_REJECTED","Host did not confirm the write.");return C})},listDir:(i)=>(sn(i)?U({channel:j,v:z,type:"file-list",id:V(R),payload:{path:i}}):Yn()).then((d)=>{if(!ss(d))throw new w("HOST_REJECTED","Host did not return directory entries.");return d}),stat:(i)=>(sn(i)?U({channel:j,v:z,type:"file-stat",id:V(R),payload:{path:i}}):Yn()).then((d)=>{if(!rs(d))throw new w("HOST_REJECTED","Host did not return file status.");return d}),generate:(i)=>{let d=i.prompt.trim(),C=i.system?.trim();if(d.length===0||d.length>jn)return Promise.reject(new w("HOST_REJECTED",`Prompt must be 1 to ${jn} characters.`));if(C!==void 0&&(C.length===0||C.length>zn))return Promise.reject(new w("HOST_REJECTED",`System prompt must be 1 to ${zn} characters.`));let v=i.maxOutputTokens===void 0?void 0:Math.min(qo,Math.max(1,Math.floor(i.maxOutputTokens)));if(v!==void 0&&!Number.isFinite(v))return Promise.reject(new w("HOST_REJECTED","maxOutputTokens must be a number."));let ie={prompt:d};if(C!==void 0)ie.system=C;if(v!==void 0)ie.maxOutputTokens=v;return U({channel:j,v:z,type:"generate",id:V(R),payload:ie},e.requestTimeoutMs??Yo).then((ce)=>{if(!is(ce))throw new w("HOST_REJECTED","Host did not return generated text.");return ce})},onLateGenerateResult:(i)=>{I.add(i);for(let d of P.splice(0))O([i],d);return X(),()=>{I.delete(i)}},openMicrophone:Pe,setBadge:(i)=>N({channel:j,v:z,type:"badge",id:V(R),payload:{count:Zo(i)}}),setHeight:(i)=>N({channel:j,v:z,type:"resize",id:V(R),payload:{height:es(i)}}),onFileOpen:(i)=>{if(x.add(i),!Z)Z=!0,t.addEventListener("keydown",Oe,!0);if(W)i(W);return()=>{x.delete(i)}},onFileSnapshot:(i)=>(D=i,()=>{if(D===i)D=null}),onFileSaved:(i)=>(q.add(i),()=>{q.delete(i)}),reportFileChange:(i)=>fe({...G,type:"file-change",payload:{dirty:i.dirty,edited:i.edited}}),requestFileSave:we,reportFileUnsupported:()=>fe({...G,type:"file-unsupported"}),dispose:()=>{for(let i of B.keys())ee({...G,type:"workspace-unsubscribe",id:V(R),payload:{subscriptionId:i}});B.clear();for(let i of J.keys())ee({...G,type:"shells-unsubscribe",id:V(R),payload:{subscriptionId:i}});if(J.clear(),Q)re(),Q.release(),Q=null;if(se=!0,F=null,h=null,D=null,x.clear(),q.clear(),Z)t.removeEventListener("keydown",Oe,!0);t.removeEventListener("message",K),t.removeEventListener("keydown",ht,!0),t.removeEventListener("pointerover",de),t.removeEventListener("pointermove",de),t.removeEventListener("pointerout",xe),t.removeEventListener("focus",Fe),t.removeEventListener("blur",Xe);for(let i of Y.values())clearTimeout(i.timer),i.reject(new w("HOST_UNAVAILABLE","Host client was disposed."));Y.clear(),r.clear(),a.clear(),s.clear(),l.clear(),u.clear(),p.clear(),f.clear(),A.clear(),g.clear(),S.clear(),T.clear(),I.clear(),P.length=0}}};var Ir=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Nc=new Set(Ir);var wr=["none","agent","user"];var $c=new Set(wr);var qi=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Yi=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Ur=(e,t)=>{t.style.colorScheme=e.mode;for(let[n,o]of qi)t.style.setProperty(n,e.tokens[o]);for(let[n,o,r]of Yi){let a=e.tokens[r]??"";t.style.setProperty(n,a),t.style.setProperty(o,a)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},ds=(e,t)=>{if(Ur(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var Ji={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},_e=(e,t)=>`var(--${e}, var(--oc-${Ji[e]}, ${t}))`,gt=_e("surface-background","transparent"),Zn=_e("surface-elevated","transparent"),rn=_e("surface-elevated-foreground","inherit"),je=_e("surface-foreground","inherit"),me=_e("surface-muted-foreground","gray"),Qi=_e("surface-muted","transparent"),Ft=_e("interactive-border","currentColor"),Ge=_e("interactive-hover","transparent"),Xt=_e("interactive-active","transparent"),us=_e("interactive-selection","transparent"),ps=_e("interactive-selection-foreground","inherit"),Tt=_e("primary","currentColor"),fs=_e("primary-text","inherit"),hs=_e("error-text","inherit"),Zi=_e("font-sans","inherit"),_s=_e("font-mono","monospace"),Pr=_e("radius","9px"),Es=`calc(${Pr} - 2px)`,Nr=`calc(${Pr} - 4px)`,Se=(e,t,n="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${n})`,Lr=`background-image: linear-gradient(${Ge}, ${Ge});`,ms=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,Ss="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",$r="box-shadow: var(--oc-sdk-lit);",Ts=`inset 0 0.5px 0 0 ${Se(je,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,ea=`
:root {
  --oc-sdk-edge: ${Se(je,16)};
  --oc-sdk-field-bg: ${Zn};
  --oc-sdk-raised-bg: ${gt};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${Se(je,14)};
  --oc-sdk-field-bg: ${Se(gt,50,Zn)};
  --oc-sdk-raised-bg: ${Zn};
  --oc-sdk-field-lift: ${Ts};
  --oc-sdk-raised-lift: ${Ts};
  --oc-sdk-lit: ${Ts};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Qn=(e)=>{let t=_e(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${_e(`${e}-text`,"inherit")}; }`},_=(e)=>`calc(${e}rem / 14)`,ta=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${_(8)}; height: ${_(32)}; padding: 0 ${_(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${_(6)}; height: ${_(28)}; padding: 0 ${_(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${_(4)}; height: ${_(24)}; padding: 0 ${_(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${_(14)}; height: ${_(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${_(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${_(32)}; padding: 0 ${_(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${_(8)} ${_(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${_(34)}; padding-right: ${_(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${_(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${_(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${_(24)}; height: ${_(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${_(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${_(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${_(28)}; padding: 0 ${_(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${_(2)}; min-width: ${_(160)}; max-width: calc(100vw - ${_(16)}); max-height: min(${_(320)}, calc(100vh - ${_(16)})); overflow: auto; padding: ${_(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${_(2)} ${_(2)} ${_(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${_(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${_(8)}; width: 100%; padding: ${_(6)} ${_(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${_(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${_(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${_(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${_(14)}; height: ${_(14)}; margin-top: ${_(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${_(36)}; height: ${_(20)}; --oc-sdk-thumb-travel: ${_(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${_(2)}; left: ${_(2)}; width: ${_(16)}; height: ${_(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${_(2)}; padding: ${_(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${_(6)}; height: ${_(28)}; padding: 0 ${_(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${_(1)} ${_(6)}; font-size: ${_(11)}; font-weight: 500; line-height: ${_(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${_(8)}; width: 100%; padding: ${_(6)} ${_(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${_(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${_(16)} ${_(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${_(4)}; padding: ${_(40)} ${_(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${_(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${_(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${_(16)}; height: ${_(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${_(12)}; height: ${_(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${_(12)}; padding: ${_(8)} ${_(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${_(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${_(8)}; width: 100%; margin: ${_(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${_(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${_(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${_(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${_(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${_(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${_(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${_(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${_(36)}; height: ${_(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${_(44)}; }
  .oc-sdk-check { min-height: ${_(36)}; padding: ${_(8)} 0; }
}
`,Dr=`${ea}
.oc-sdk { color: ${je}; font-family: ${Zi}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Lr} }
.oc-sdk-mono { font-family: ${_s}; }
.oc-sdk-muted { color: ${me}; }
${Qn("success")}${Qn("warning")}${Qn("error")}${Qn("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${Tt}; --oc-sdk-tone-text: ${fs}; }

.oc-sdk-btn { border-radius: ${Es}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Nr}; }
.oc-sdk-btn[data-variant="default"] { color: ${fs}; background: ${Se(Tt,10,gt)}; border-color: ${Se(Tt,12)}; ${$r} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${Se(Tt,16,gt)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${Se(Tt,22,gt)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Qi}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${Ge}, ${Ge}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${Xt}, ${Xt}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${rn}; ${Ss} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${Ge}, ${Ge}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${Xt}, ${Xt}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${Ge}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${Xt}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${_e("status-error","red")}; color: ${hs}; background: ${Se("var(--oc-sdk-tone)",7,gt)}; border-color: ${Se("var(--oc-sdk-tone)",12)}; ${$r} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${Se("var(--oc-sdk-tone)",9,gt)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${Se("var(--oc-sdk-tone)",11,gt)}; box-shadow: none; }

.oc-sdk-field-note { color: ${me}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${hs}; }
.oc-sdk-input { border-radius: ${Es}; background: var(--oc-sdk-field-bg); color: ${rn}; ${ms("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${me}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${Ge}, ${Ge}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${ms(Se(je,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${ms(_e("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${_s}; }

.oc-sdk-search-icon { color: ${me}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${Tt}; }
.oc-sdk-search-clear { border-radius: ${Nr}; color: ${me}; }
.oc-sdk-search-clear:hover { background: ${Ge}; color: ${je}; }

.oc-sdk-trigger { border-radius: ${Es}; background: var(--oc-sdk-raised-bg); color: ${rn}; ${Ss} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${Ge}, ${Ge}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${Xt}, ${Xt}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${me}; }
.oc-sdk-trigger-chevron { color: ${me}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${rn}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Zn}; background-clip: padding-box; color: ${rn}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${Ge}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${us}; color: ${ps}; }
.oc-sdk-option-check { color: ${je}; }
.oc-sdk-option[data-destructive="true"] { color: ${hs}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${Se(_e("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${me}; }
.oc-sdk-popup-empty { color: ${me}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Ft}; border-radius: 4px; color: ${je}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${Se(je,60,Ft)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Ft}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${gt}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${Tt}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Lr} }
.oc-sdk-check-desc { color: ${me}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${Se(je,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${me}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${je}; }
.oc-sdk-tab[aria-selected="true"] { color: ${ps}; background: ${us}; border-color: ${Ft}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${rn}; background: var(--oc-sdk-raised-bg); ${Ss} }
.oc-sdk-tab-count { color: ${me}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${Se(je,6)}; color: ${me}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${Se("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${Ge}; }
.oc-sdk-row[aria-selected="true"] { background: ${us}; color: ${ps}; }
.oc-sdk-row-lead { font-family: ${_s}; color: ${me}; }
.oc-sdk-row-sub { color: ${me}; }
.oc-sdk-row-meta { color: ${me}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${me}; }

.oc-sdk-empty-body { color: ${me}; }

.oc-sdk-spinner { color: ${me}; }
.oc-sdk-spinner-ring { border-color: ${Ft}; border-top-color: ${Tt}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${Se("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${me}; }

.oc-sdk-separator { color: ${me}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${Se(Ft,40)}; }

.oc-sdk-progress-label { color: ${me}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${Se(je,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${Tt}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${_e("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${_e("success-text","inherit")}; }

.oc-sdk-text a { color: ${fs}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${Se(Ft,60)}; }
`,Re=`
${wo}
${ta}
${Dr}`;var Gr="oc-sdk-ui-style";var ye=(e)=>{let t=document.getElementById(Gr);if(t instanceof HTMLStyleElement){if(t.textContent!==e)t.textContent=e;return}Uo(document);let n=document.createElement("style");n.id=Gr,n.textContent=e,document.head.appendChild(n)},le=(e,t)=>{let n=document.createElement(e);if(t)n.className=t;return n},It=(e)=>{let t=le("button",e);return t.type="button",t},Ne=(e,t)=>{let n=t??"";if(e.textContent!==n)e.textContent=n},Vt=(e,t,n)=>{if(n===void 0||n===null||n==="")e.removeAttribute(t);else if(e.getAttribute(t)!==n)e.setAttribute(t,n)};var na=()=>{let e=document.createElement("span");return e.className="oc-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},At=(e,t)=>{ye(Re);let n=t,o=It("oc-sdk oc-sdk-btn"),r=na(),a=document.createElement("span");o.append(a),e.append(o);let s=()=>{if(o.dataset.variant=n.variant??"default",o.dataset.size=n.size??"default",o.disabled=Boolean(n.disabled)||Boolean(n.loading),o.dataset.loading=n.loading?"true":"false",o.setAttribute("aria-busy",n.loading?"true":"false"),n.loading&&r.parentNode!==o)o.prepend(r);else if(!n.loading&&r.parentNode===o)r.remove();Ne(a,n.label)},l=()=>{if(n.disabled||n.loading)return;n.onClick()};return o.addEventListener("click",l),s(),{update:(u)=>{n={...n,...u},s()},dispose:()=>{o.removeEventListener("click",l),o.remove()}}};var eo=(e,t)=>{ye(Re);let n=t,o=le("label","oc-sdk oc-sdk-field"),r=le("span","oc-sdk-field-label"),a=n.multiline?le("textarea","oc-sdk-input"):le("input","oc-sdk-input"),s=le("span","oc-sdk-field-note");o.append(r,a,s),e.append(o);let l=()=>{if(Ne(r,n.label),r.hidden=!n.label,a instanceof HTMLInputElement)a.type=n.password?"password":"text";else a.rows=n.rows??3;if(a.value!==n.value)a.value=n.value;a.disabled=Boolean(n.disabled),Vt(a,"placeholder",n.placeholder),a.dataset.mono=n.mono?"true":"false";let p=Boolean(n.error);o.dataset.invalid=p?"true":"false",a.setAttribute("aria-invalid",p?"true":"false");let f=n.error??n.helper??"";Ne(s,f),s.hidden=f===""},u=()=>{n.onChange(a.value)};return a.addEventListener("input",u),l(),{update:(p)=>{n={...n,...p},l()},dispose:()=>{a.removeEventListener("input",u),o.remove()}}};var gs=(e,t)=>{ye(Re);let n=t,o=le("div","oc-sdk oc-sdk-empty"),r=le("h2","oc-sdk-empty-title"),a=le("p","oc-sdk-empty-body"),s=le("div","oc-sdk-empty-action");o.append(r,a,s),e.append(o);let l=null,u=()=>{if(Ne(r,n.title),Ne(a,n.body),a.hidden=!n.body,s.hidden=!n.action,!n.action){l?.dispose(),l=null;return}let p={label:n.action.label,onClick:n.action.onClick};if(l)l.update(p);else l=At(s,{...p,variant:"outline",size:"sm"})};return u(),{update:(p)=>{n={...n,...p},u()},dispose:()=>{l?.dispose(),l=null,o.remove()}}};var As=(e,t)=>{ye(Re);let n=t,o=le("div","oc-sdk oc-sdk-banner"),r=le("div","oc-sdk-banner-text"),a=le("div","oc-sdk-banner-title"),s=le("div","oc-sdk-banner-body"),l=le("div","oc-sdk-banner-action");r.append(a,s),o.append(r,l),e.append(o);let u=null,p=()=>{if(o.dataset.tone=n.tone,o.setAttribute("role",n.tone==="error"||n.tone==="warning"?"alert":"status"),Ne(a,n.title),Ne(s,n.body),s.hidden=!n.body,l.hidden=!n.action,!n.action){u?.dispose(),u=null;return}let f={label:n.action.label,onClick:n.action.onClick};if(u)u.update(f);else u=At(l,{...f,variant:"outline",size:"xs"})};return p(),{update:(f)=>{n={...n,...f},p()},dispose:()=>{u?.dispose(),u=null,o.remove()}}};function pe(e){let t=Number(e)||0;if(t>=1e9)return`${(t/1e9).toFixed(t>=10000000000?0:1)}B`;if(t>=1e6)return`${(t/1e6).toFixed(t>=1e8?0:1)}M`;if(t>=1e4){let n=Math.round(t/1000);return n>=1000?`${(t/1e6).toFixed(1)}M`:`${n}k`}if(t>=1000)return`${(t/1000).toFixed(1)}k`;return String(Math.round(t))}function bt(e,t=0){let o=((Number(e)||0)*100).toFixed(t);if(t>0)o=o.replace(/\.?0+$/,"");return`${o}%`}function wt(e){let t=Number(e)||0;if(t<=0)return"—";if(t<1000)return`${Math.round(t)} ms`;return`${(t/1000).toFixed(t<1e4?1:0)} s`}function it(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`$${e.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}`;return`$${e.toFixed(Math.abs(e)>=10?2:4)}`}function an(e){let t=Number(e);if(!Number.isFinite(t)||t<1000)return"";let n=Math.floor(t/1000);if(n<60)return`${n}s`;let o=Math.floor(n/60);if(o<60)return`${o}m ${String(n%60).padStart(2,"0")}s`;return`${Math.floor(o/60)}h ${String(o%60).padStart(2,"0")}m`}function xn(e){return Number.isFinite(e)&&e>0?Math.max(1,e):1}function cn(e,t){let n=xn(t),o=Number.isFinite(e)?Math.min(n,Math.max(0,e)):0;if(n<=100)return o/n;return o<=100?0.35*o/100:0.35+0.65*Math.log10(o/100)/Math.log10(n/100)}function ro(e){return e>=1000?`${Number((e/1000).toPrecision(3))}k`:String(e)}function Hr(e,t,n=22){let o=xn(e),r=new Set([0,10,20,25,50,75,100].filter((p)=>p<=o));for(let p=2;p<=Math.floor(Math.log10(o));p+=1)for(let f of[1,2,2.5,3,5]){let A=f*10**p;if(A>=250&&A<=o)r.add(A)}let a=[],s=1/0;for(let p of[...r].sort((f,A)=>f-A)){let f=cn(p,o),A=t-f*t,g=A<10?A+10:A-3;if(!a.length||s-g>=n)a.push({value:p,share:f,label:ro(p)}),s=g}let l={value:o,share:1,label:ro(Math.round(o))},u=(p)=>{let f=t-p*t;return f<10?f+10:f-3};while(a.length&&u(a[a.length-1].share)-u(1)<n)a.pop();return a.push(l),a}function bs(e,t,n,o=160,r=0.4){let a=1-Math.exp(-Math.max(0,n)/o),s=e+(t-e)*a;return Math.abs(t-s)<r?t:s}function io(){let e=new Map,t=null,n=null,o=null;return(r,a,s=!1)=>{if(!r.length)return e.clear(),t=n=o=null,[];let l=t===null?0:Math.min(200,Math.max(0,a-t)),u=new Map,p=o,f=r.map((A)=>{let g=Number.isFinite(A.v)?Math.min(1,Math.max(0,A.v)):0,S=e.get(A.t)??(n!==null&&A.t>n?p??g:g),T=s?g:bs(S,g,l,160,0.0001);return u.set(A.t,T),p=T,{t:A.t,v:T}});return e=u,t=a,n=r.at(-1).t,o=f.at(-1).v,f}}function Fr(e,t,n=100){let o=Math.max(1,...t);if(!Number.isFinite(e)||e<=0)return o;if(o>=e)return o;return e+(o-e)*(1-0.94**(Math.max(0,n)/100))}function ln(e,t="series"){let n=e[t];if(!n||!Array.isArray(n.v))return[];let o=t==="seriesWide"?1e4:t==="seriesLong"?1000:250,r=n.step>0?n.step:o,a=Array.isArray(n.d)&&n.d.length===n.v.length?n.d:null;return n.v.map((s,l)=>({t:n.t0+(a?a[l]:l*r),v:s}))}function Os(e){let t=Array.isArray(e)?e:[],n=t.length;if(n<2)return[];let o=[],r=[];for(let s=0;s<n-1;s+=1)o[s]=t[s+1].x-t[s].x,r[s]=(t[s+1].y-t[s].y)/o[s];let a=Array(n);a[0]=r[0],a[n-1]=r[n-2];for(let s=1;s<n-1;s+=1)a[s]=r[s-1]*r[s]<=0?0:(r[s-1]+r[s])/2;for(let s=0;s<n-1;s+=1)if(r[s]===0)a[s]=0,a[s+1]=0;else{let l=a[s]/r[s],u=a[s+1]/r[s],p=l*l+u*u;if(p>9){let f=3/Math.sqrt(p);a[s]=f*l*r[s],a[s+1]=f*u*r[s]}}return t.slice(0,-1).map((s,l)=>({c1x:s.x+o[l]/3,c1y:s.y+a[l]*o[l]/3,c2x:t[l+1].x-o[l]/3,c2y:t[l+1].y-a[l+1]*o[l]/3,x:t[l+1].x,y:t[l+1].y}))}function Xr(e){let t=Array.isArray(e)?e:[],n=(r)=>r.toFixed(1);if(t.length===0)return"";if(t.length===1)return`M ${n(t[0].x)},${n(t[0].y)}`;let o=`M ${n(t[0].x)},${n(t[0].y)}`;for(let r of Os(t))o+=` C ${n(r.c1x)},${n(r.c1y)} ${n(r.c2x)},${n(r.c2y)} ${n(r.x)},${n(r.y)}`;return o}var b=(e,t,n)=>{let o=document.createElement(e);if(t)o.className=t;if(n!==void 0)o.textContent=n;return o};var Vr=`.totals-grid {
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
`;var Br=[{key:"input",label:"In",share:"prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included, and their share of the prompt"},{key:"output",label:"Out",share:"generated",hint:"tokens written in the answers, subagents included, and their share of the generated tokens"},{key:"reasoning",label:"Think",share:"generated",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}],ca={streaming:"streaming",tool:"tool","waiting-permission":"waiting","waiting-question":"waiting",failed:"error",idle:"idle"},xs=(e)=>ca[e]??"idle";function ao(e){let t=e.getRootNode();(t.head??t).append(b("style","",Vr));let n=new Map;e.textContent="";for(let o of Br){let r=b("div",["cell",o.top?"cell-top":""].filter(Boolean).join(" ")),a=b("span","cell-label",o.label),s=b("span","cell-value","0"),l=b("i","cell-share","");s.append(l),r.append(a,s),r.title=o.hint,e.append(r),n.set(o.key,{value:s,share:l})}return n}function Rn(e,t){let n=t.totals??{},o=n.prompt||0,r=n.generated||0;for(let a of Br){let s=e.get(a.key);if(!s)continue;if(!t.totals){s.value.firstChild.textContent="—",s.share.textContent="";continue}let l=n[a.key]??0;if(a.key==="ttft"){s.value.firstChild.textContent=t.live?.ttftMs>0?wt(t.live.ttftMs):"—",s.share.textContent="";continue}if(a.key==="cacheHitRate"){s.value.firstChild.textContent=o>0?bt(l,2):"—",s.share.textContent="";continue}if(s.value.firstChild.textContent=pe(l),a.key==="cacheRead"){s.share.textContent=n.cacheWrite>0?`write ${pe(n.cacheWrite)}`:"";continue}let u=a.share==="prompt"?o:a.share==="generated"?r:0;s.share.textContent=u>0?bt(l/u,1):""}}var Wr=`/* Gauge 3 "Instrument": one flat face for the Work Status strip and the rail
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
:host([data-dial="large"]) .chev { position: absolute; inset-inline-end: 0; bottom: .9rem; }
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
}
`;var co=`/* Gauge 3 "Instrument" tokens: the phase colours of the dial, the trace and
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
}
:root[data-oc-theme="dark"], :host([data-oc-theme="dark"]) {
  --g-write: #62d0ff;
  --g-read: #ffb547;
  --g-tool: #b48cff;
  --g-land: #79e3a3;
  --g-land-ink: var(--g-land);
  --g-render: #ff8fc7;
  --g-peak: #f2f2f3;
}
`;var dn={zh:{unit:"tok/s",now:"当前",toolRunning:"工具执行中",runningTool:"运行",compactingNow:"正在整理上下文",waitingPermission:"等授权",waitingQuestion:"等回答",connecting:"连接中",reconnecting:"重连中",noService:"需在 设置 → 扩展 里允许本地服务",noAccess:"需在 设置 → 扩展 里允许 Gauge 读取会话",unreachable:"连不上服务端事件流",measured:"实测",estimated:"估计",noReasoning:"无推理数据",lastReply:"上轮",lastStep:"上一步",engineSpeed:"引擎速度",tooShort:"时长不足，无法测速",ended:"已结束",failed:"上轮失败",sessionTotals:"会话用量",facts:"引擎与设备",took:"用时",mostly:"主要是",totalMemory:"总内存",askYou:"等你",read:"读取提示",wait:"等待",write:"生成",tool:"工具",speed:"平均速度",avg:"平均",firstWord:"首字",reading:"读取提示",compacting:"正在整理上下文",noReplyYet:"尚无回复",render:"渲染",queued:"排队",left:"剩余",model:"模型",cost:"已计费",tokens:"tokens",listValue:"按表价计",noPrice:"无公开价格",unpricedSteps:"无公开价格",olderNotPriced:"更早的步骤未计价",cacheHit:"缓存命中",clock30:"30秒",clock5:"5分钟",clock60:"1小时",clockAria:"生成速度时间轴，点按切换窗口",step:"单步",total:"累计",tree:"子代理",subagent:"子代理",engineHolds:"引擎载有",thisModel:"当前模型",ago:"前",memory:"内存",swap:"交换",pressure:"压力",normal:"正常",warning:"警告",critical:"严重"},en:{unit:"tok/s",now:"now",toolRunning:"running tool",runningTool:"Running",compactingNow:"Compacting",waitingPermission:"waiting for permission",waitingQuestion:"waiting for answer",connecting:"connecting",reconnecting:"reconnecting",noService:"Allow the local service in Settings → Extensions",noAccess:"Allow Gauge to read your sessions in Settings → Extensions",unreachable:"cannot reach the server stream",measured:"measured",estimated:"estimated",noReasoning:"no reasoning data",lastReply:"Last reply",lastStep:"Last step",engineSpeed:"Engine speed",tooShort:"too short to rate",ended:"ended",failed:"last turn failed",sessionTotals:"Session totals",facts:"Engine & machine",took:"Took",mostly:"Mostly",totalMemory:"Total",askYou:"waiting on you",read:"reading",wait:"waiting",write:"writing",tool:"tools",speed:"Average",avg:"avg",firstWord:"First word",reading:"reading prompt",compacting:"compacting",noReplyYet:"no reply yet",render:"render",queued:"queued",left:"left",model:"Model",cost:"Billed",tokens:"tokens",listValue:"At list price",noPrice:"no published price",unpricedSteps:"with no published price",olderNotPriced:"older steps not priced",cacheHit:"Cache hit",clock30:"30s",clock5:"5m",clock60:"1h",clockAria:"Generation clock. Tap to change the window",step:"step",total:"total",tree:"Subagents",subagent:"subagent",engineHolds:"Engine holds",thisModel:"this model",ago:"ago",memory:"Memory",swap:"Swap",pressure:"Pressure",normal:"normal",warning:"warning",critical:"critical"}};function lo(e,t=dn.en){if(!e||e.state==="open")return"";if(e.state==="retrying")return t.reconnecting;return e.state==="off"?t.unreachable:t.connecting}var Te=window.matchMedia("(prefers-reduced-motion: reduce)"),yn=(e)=>Boolean(e?.turn?.active||e?.status==="streaming"||e?.status==="tool");function Ut(e,t){return e?.state==="saved"&&e.endedAt>0&&t-e.endedAt>=60000?e.endedAt:null}function Kr(e,t,n,o,r,a,s){let l=[];for(let[p,f]of t??[]){if(f<=n||p>=o)continue;let A=(g)=>(r+(g-n)*(a-r)/(o-n)).toFixed(1);l.push(`M${A(Math.max(n,p))},${s}H${A(Math.min(o,f))}`)}let u=l.join(" ");if(e.getAttribute("d")!==u)e.setAttribute("d",u)}var ua={width:92,height:54,cx:46,cy:48,radius:42,ticks:25,stroke:2},pa={width:270,height:150,cx:135,cy:138,radius:124,ticks:41,stroke:3};function vn(e){let t=e.ownerDocument.createElement("i");t.style.position="absolute",t.style.width="0",t.style.height="0",t.style.visibility="hidden",e.append(t);let n=(r,a)=>{t.style.color=`var(${r}, ${a})`,t.style.color=`color-mix(in srgb, var(${r}, ${a}), transparent 0%)`;let s=getComputedStyle(t).color,l=(s.match(/-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi)||[]).map(Number);if(l.length<3)return[128,128,128,1];let u=s.startsWith("color(srgb ")?255:1;return[l[0]*u,l[1]*u,l[2]*u,l[3]??1]},o={write:n("--g-write","#62d0ff"),read:n("--g-read","#ffb547"),tool:n("--g-tool","#b48cff"),land:n("--g-land","#79e3a3"),render:n("--g-render","#ff8fc7"),tick:n("--g-tick","rgba(128,128,128,.12)"),peak:n("--g-peak","#f2f2f3"),bg:n("--oc-bg","#08090a"),muted:n("--oc-muted","#888"),warning:n("--oc-warning","#fb0"),error:n("--oc-error","#f66")};return t.remove(),o}var Le=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,jr=(e)=>1-(1-e)**3;function zr(e,t,n){let o=e.getContext("2d"),r=vn(t),{width:a,height:s,cx:l,cy:u,radius:p,ticks:f,stroke:A}=n?pa:ua,g=Array.from({length:f},(X,O)=>{let K=O/(f-1),U=Math.PI+K*Math.PI,N=Math.cos(U),G=Math.sin(U),fe=p*(O%5===0||O===f-1?0.66:0.76);return{f:K,x1:l+N*fe,y1:u+G*fe,x2:l+N*p,y2:u+G*p}}),S="idle",T=0,I=0,P=0,F=50,h=50,x=0,q=0,D=1/0,W=0,Z=0,Y="";function B(){let X=Math.min(2,window.devicePixelRatio||1),O=Math.round(a*X),K=Math.round(s*X);if(e.width!==O||e.height!==K)e.width=O,e.height=K;o.setTransform(X,0,0,X,0,0)}function J(){if(!Number.isFinite(D))return 0;return D<0.32?jr(D/0.32):D<0.95?1-jr((D-0.32)/0.63):0}let se=()=>S==="writing"?I/Math.max(1,F):0,R=()=>(S==="tool"||S==="chase-read")&&!Te.matches;function E(){return Math.abs(q)>0.001||Math.abs(se()-x)>0.001||Number.isFinite(D)||W>0||F!==h||R()}function k(X){B(),o.clearRect(0,0,a,s);let O=x,K=r.write,U="v",N=null;if(S==="reading")O=T,K=r.read;else if(S==="render")O=T,K=r.render;else if(S==="chase-read")U="chase",K=r.read;else if(S==="tool")U="chase",K=r.tool;else if(S==="waiting")N=r.warning;else if(S==="failed")N=r.error;else if(S==="writing")O=Math.max(x,J());else if(S==="dropped")O=0;if(n){let re=S==="reading"||S==="render"?"100%":S==="writing"||S==="idle"?String(h):"";if(n.textContent!==re)n.textContent=re,n.parentElement.dataset.active=String(Boolean(re))}let G=S==="idle"&&P>0?Math.min(1,P/Math.max(1,F)):0,fe=Te.matches?5:X/1000*16%f;o.lineWidth=A,o.lineCap="round";for(let re=0;re<f;re++){let{f:Pe,x1:Oe,y1:ht,x2:M,y2:de}=g[re],xe=Le(r.tick,r.tick[3]);if(N)xe=Le(N,0.35);else if(U==="chase"){let Fe=(fe-re+f)%f;if(Fe<6)xe=Le(K,Te.matches?1:1-Fe/6)}else if(O>0&&Pe<=O+0.001)xe=Le(K,0.5+0.5*(Pe/Math.max(O,0.01))**2);else if(Pe<=G)xe=Le(r.write,0.22);if(W>0&&Pe<=Math.max(O,G)+0.02)xe=Le(r.land,0.35+0.65*W);o.strokeStyle=xe,o.beginPath(),o.moveTo(Oe,ht),o.lineTo(M,de),o.stroke()}let we=Math.PI+Math.max(-0.02,Math.min(1.03,x))*Math.PI;o.strokeStyle=Le(r.peak,1),o.beginPath(),o.moveTo(l,u),o.lineTo(l+Math.cos(we)*p*0.84,u+Math.sin(we)*p*0.84),o.stroke(),o.fillStyle=Le(r.bg,1),o.beginPath(),o.arc(l,u,A*2.4,0,7),o.fill(),o.stroke()}function y(X){let O=S;S=X.phase,T=Number.isFinite(X.share)?Math.max(0,Math.min(1,X.share)):0,I=Number.isFinite(X.speed)?Math.max(0,X.speed):0,P=Number.isFinite(X.lastSpeed)?Math.max(0,X.lastSpeed):0;let K=Math.max(50,X.peak||0,P,S==="writing"?I:0);if(h=Math.ceil(K/50)*50,X.still||Te.matches)F=h,x=se(),q=0,D=1/0,W=0;else{if(S==="writing"&&O!=="writing")D=0;if(S!=="writing")D=1/0}e.classList.toggle("dim",S==="dropped");let U=[S,T.toFixed(3),P,h,Te.matches,e.width].join("|");if(U!==Y||E())Y=U,k(Z)}function L(){if(!Te.matches)W=1}function oe(X,O){Z=O;let K=!1;if(F!==h){if(F+=(h-F)*Math.min(1,X*2.5),Math.abs(h-F)<=0.5)F=h;K=!0}let U=se();if(Te.matches){if(x!==U||q!==0)x=U,q=0,K=!0}else if(Math.abs(q)>0.001||Math.abs(U-x)>0.001)q+=((U-x)*95-q*10)*X,x+=q*X,K=!0;else if(x!==U||q!==0)x=U,q=0,K=!0;if(Number.isFinite(D)){if(D+=X,D>=0.95)D=1/0;K=!0}if(W>0)W=Math.max(0,W-X*1.2),K=!0;if(R())K=!0;if(K)k(O);return K}function Q(){S="idle",T=I=P=0,x=q=0,D=1/0,W=0,F=h=50,Y="",e.classList.remove("dim"),k(Z)}function Ee(){r=vn(t),Y="",k(Z)}function ee(){D=1/0,W=0,F=h,x=se(),q=0,Y="",k(Z)}return e.__gaugeDial=()=>({phase:S,pos:x,vel:q,target:se(),ceiling:F,ig:Number.isFinite(D)?D:null,env:J(),lit:S==="writing"?Math.max(x,J()):null}),{set:y,frame:oe,busy:E,land:L,reset:Q,retheme:Ee,still:ee}}var Qe=30,fa=3,kn=2;function qr(e,t,n){let o=e.querySelector("canvas"),r=o.getContext("2d"),a=e.querySelector(".win"),s=vn(n),l=io(),u=[30,300,3600],p=u[0],f=null,A=[],g=1,S=0,T=0,I=null,P,F="idle",h="",x=!1,q=()=>F==="reading"||F==="chase-read"?s.read:F==="tool"?s.tool:F==="render"?s.render:s.write;function D(){let k=Math.min(2,window.devicePixelRatio||1),y=Math.max(1,o.getBoundingClientRect().width),L=Math.round(y*k),oe=Math.round(Qe*k);if(o.width!==L||o.height!==oe)o.width=L,o.height=oe;return r.setTransform(k,0,0,k,0,0),y}function W(k){r.moveTo(k[0].x,k[0].y);for(let y of Os(k))r.bezierCurveTo(y.c1x,y.c1y,y.c2x,y.c2y,y.x,y.y)}function Z(k,y,L,oe,Q,Ee,ee){r.clearRect(0,0,k,Qe);for(let[N,G]of Ee??[]){if(G<=y||N>=y+L)continue;let fe=(Math.max(y,N)-y)*k/L,we=(Math.min(y+L,G)-y)*k/L,re=Math.max(2,we-fe);if(r.fillStyle=Le(s.read,0.7),r.beginPath(),r.roundRect)r.roundRect(fe,Qe-2,re,2,1);else r.rect(fe,Qe-2,re,2);r.fill()}if(ee||oe.length<2){r.beginPath(),r.moveTo(0,Qe-kn),r.lineTo(k,Qe-kn),r.strokeStyle=ee?Le(s.muted,0.8):Le(q(),0.45),r.lineWidth=1.4,r.lineCap="round",r.stroke();return}let X=Q.map((N)=>({x:(N.t-y)*k/L,y:Qe-kn-Math.min(1,Math.max(0,N.v))*(Qe-fa-kn)}));if(oe.at(-1).v===0)X.at(-1).y=Qe-kn;let O=q(),K=r.createLinearGradient(0,0,0,Qe);K.addColorStop(0,Le(O,0.3)),K.addColorStop(1,Le(O,0)),r.beginPath(),W(X),r.lineTo(X.at(-1).x,Qe),r.lineTo(X[0].x,Qe),r.closePath(),r.fillStyle=K,r.fill();let U=r.createLinearGradient(0,0,k,0);U.addColorStop(0,Le(O,0.25)),U.addColorStop(1,Le(O,1)),r.beginPath(),W(X),r.strokeStyle=ee?Le(s.muted,0.8):U,r.lineWidth=1.4,r.lineJoin="round",r.lineCap="round",r.stroke()}let Y=()=>I===null&&!Te.matches&&(f?.status==="streaming"||Boolean(f?.turn?.active));function B(k,y=!1){if(!f||e.disabled)return;let L=Y(),oe=f.status==="streaming"&&p===30?30:200;if(L&&!y&&k-T<oe)return;let Q=!L&&x;x=L;let Ee=L?Math.min(1500,Math.max(0,k-S)):0,ee=p*1000,X=A.at(-1)?.t,O=I!==null?I:L?f.generatedAt+Ee:X&&f.generatedAt-X<ee?X:f.generatedAt,K=O-ee,U=D(),N=A.filter((Oe)=>Oe.t>=K&&Oe.t<=O),G=Math.max(1,...N.map((Oe)=>Oe.v));g=L?Fr(g,[G],Math.min(200,k-T)):G,T=k;let fe=l(N.map((Oe)=>({t:Oe.t,v:Oe.v/g})),k,!L),we=!N.some((Oe)=>Oe.v>0),re=f.gauge?.bands,Pe=[p,I??"",o.width,o.height,F,we,N.length,N[0]?.t??0,N.at(-1)?.t??0,N.at(-1)?.v??0,Math.round(g*10),re?.length??0,re?.at(-1)?.[1]??0].join("|");if(!y&&!L&&!Q&&Pe===h)return;h=Pe,Z(U,K,ee,N,fe,re,we)}function J(k,y,L,oe=!1){let Q=performance.now();if(L)F=L;if(f!==k)S=Q;f=k,P=y,I=k?Ut(k.recording,k.generatedAt):null;let Ee=p===3600&&k?.seriesWide?.v?.length?"seriesWide":p>30?"seriesLong":"series";A=k?ln(k,k[Ee]?.v?.length?Ee:"series"):[];let ee=p===30?P.clock30:p===300?P.clock5:P.clock60;a.textContent=I===null?ee:`${ee} · ${P.ended}`,e.setAttribute("aria-label",`${P.clockAria}: ${a.textContent}`),e.title=I===null?a.textContent:`${a.textContent} · ${new Date(I).toLocaleString()}`,B(Q,oe)}function se(){p=u[0],g=1,f=null,F="idle",h="",x=!1,l([],0),r.clearRect(0,0,o.width,o.height)}function R(){s=vn(n),h="",B(performance.now(),!0)}e.addEventListener("click",()=>{p=u[(u.indexOf(p)+1)%u.length],g=1,l([],0),J(f,P,void 0,!0),t?.()});function E(){return Y()}return{update:J,paint:B,reset:se,retheme:R,animating:E,get seconds(){return p}}}var Yr=24;function Qr(e){let t=Number(e?.total)||0,n=Number(e?.cache)||0,o=Number(e?.processed)||0,r=Number(e?.timeMs)||0,a=t-n;if(!(a>0))return{share:1,leftMs:null};let s=Math.min(a,Math.max(0,o-n)),l=s/a,u=s>0&&r>0&&l<1?(a-s)*r/s:null;return{share:l,leftMs:u}}var Jr=(e,t)=>t?`${e} · ${t}`:e,ha=(e)=>e.length>Yr?`${e.slice(0,Yr-1)}…`:e;function Rs(e,t){if(!e)return null;let n=an(e.ms);if(e.kind==="compaction")return Jr(t.compactingNow,n);if(e.kind==="tool"){let o=typeof e.name==="string"&&e.name?ha(e.name):"";return Jr(o?`${t.runningTool} ${o}`:t.toolRunning,n)}return null}var Zr=(e)=>{let t=e.trim();if(!t)return"";let o=(t.split(":")[0]??"").toLowerCase();return o.endsWith("-gguf")?o.slice(0,-5):o},ei=(e,t)=>{let n=Zr(e),o=Zr(t);if(!n||!o)return!1;if(n===o)return!0;return n.endsWith(`/${o}`)||o.endsWith(`/${n}`)};var Mn=["read","wait","write","tool"],Nt=(e,t)=>t==="read"?e.readMs:t==="wait"?e.waitMs:t==="write"?e.writeMs:e.toolMs,ti=(e)=>{let t=null;for(let n of Mn)if(Nt(e,n)>0&&(t===null||Nt(e,n)>Nt(e,t)))t=n;return t},ni=(e)=>{let t=e;if(!t||typeof t!=="object")return null;if(![t.totalMs,t.readMs,t.waitMs,t.writeMs,t.toolMs].every((r)=>typeof r==="number"&&Number.isFinite(r)&&r>=0))return null;let o=t;if(o.totalMs<=0||Math.abs(o.readMs+o.waitMs+o.writeMs+o.toolMs-o.totalMs)>1)return null;return o};var Ze="—",Bt=(e)=>Number.isFinite(e)?e===0?"0":e.toFixed(e>=100?0:1):Ze,ys=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:Ze,uo=(e)=>`${100*Math.max(0,Math.min(1,e||0))}%`,Wt=(e)=>{if(!Number.isFinite(e))return Ze;let t=Math.round(e/1000);if(t<60)return`${e<1e4?(e/1000).toFixed(1):t}s`;if(t<3600)return`${Math.floor(t/60)}m${t%60?` ${t%60}s`:""}`;return`${Math.floor(t/3600)}h ${t%3600/60}m`},ke=(e,t)=>{if(e.textContent!==t)e.textContent=t};function oi(e,{onWindow:t,totals:n=!1,expandedClock:o}={}){if(o)e.dataset.dial="large";let r=e.attachShadow({mode:"open"}),a=b("div");a.id="root",a.innerHTML=`
    <button type="button" class="hero" aria-expanded="false" aria-controls="facts">
      <span class="dial-face" aria-hidden="true">
        <canvas class="dial"></canvas>
        ${o?'<span class="dial-scale"><span>0</span><span class="dial-limit"></span></span>':""}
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
    <div class="fold"><div class="fold-in"><div class="rows" id="facts" role="group"></div></div></div>`,r.append(b("style","",`${co}
${Wr}`),a);let s=(m)=>a.querySelector(m),l=s(".hero"),u=s(".value"),p=s(".unit"),f=s(".state"),A=s(".sparkrow"),g=s(".receipt"),S=s(".fold"),T=zr(s(".dial"),a,s(".dial-limit")),I=qr(A,t,a),P=s(".rows"),F=new Map,h=dn.en,x=!1,q=null,D=!0,W=null,Z="",Y="",B=null,J=null,se=null,R=null,E=null,k=0,y=null,L=!1,oe=null,Q=()=>!D&&!document.hidden&&!Te.matches;function Ee(m=!1){let te=document.documentElement?.dataset?.ocTheme??"";if(!m&&(e.dataset.ocTheme??"")===te)return;e.dataset.ocTheme=te,T.retheme(),I.retheme()}new MutationObserver(()=>Ee()).observe(document.documentElement,{attributes:!0,attributeFilter:["data-oc-theme"]});function ee(){let m=W?.gauge?.mac,te=m?.pressure==="warning"||m?.pressure==="critical",he=0,ne=x;l.setAttribute("aria-expanded",String(x));for(let[ae,Ae]of F){let be=x;if(ae==="memory"){if(be=W?.gauge?.macSupported!==!1&&(x||te),be&&!x)ne=!0}if(ae==="tree")be=x&&W?.subagents?.running>0;if(!be&&q===ae)q=null;let Ve=be&&q===ae;if(Ae.row.hidden=!be,Ae.row.inert=!be,be)Ae.row.style.setProperty("--i",String(he++));Ae.row.classList.toggle("open",Ve),Ae.button.setAttribute("aria-expanded",String(Ve)),Ae.detail.inert=!Ve}a.dataset.fold=ne?"open":"closed"}l.addEventListener("click",()=>{if(x=!x,!x)q=null;ee()});function X(m){let te=b("div","row");te.dataset.fact=m,te.innerHTML=`<button type="button" class="line" aria-expanded="false" aria-controls="detail-${m}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${m}"></div></div>`;let he=te.querySelector("button"),ne={row:te,button:he,label:te.querySelector(".k"),value:te.querySelector(".v"),detail:te.querySelector(".in")};return he.addEventListener("click",()=>{q=q===m?null:m,ee()}),F.set(m,ne),P.append(te),ne}function O(m){let te=b("div","item"),he=b("span","k"),ne=b("span","v");return te.append(he,ne),m.append(te),(ae,Ae,be=!1)=>{te.hidden=be,ke(he,h[ae]),ke(ne,Ae)}}function K(m,te){let he=b("div","meters"),ne=Array.from({length:te},()=>{let ae=b("div","meter"),Ae=b("i","fill");return ae.append(Ae),he.append(ae),Ae});return m.append(he),ne}let U=X("reply"),N=X("tree"),G=X("model"),fe=X("memory"),we=b("div","segs"),re=b("div","sub"),Pe=Mn.map((m)=>b("i",`seg ${m}`));we.append(...Pe),U.detail.append(we,re);let Oe=O(U.detail),ht=O(U.detail),M=O(U.detail),de=O(U.detail),xe=O(G.detail),Fe=O(G.detail),Xe=O(G.detail),[$e,Qt]=K(G.detail,2),Zt=O(G.detail),Gt=b("div","sub id");G.detail.append(Gt);let Ye=n?b("div","totals-grid"):null;if(Ye)Ye.setAttribute("role","group"),S.after(Ye);let Pn=Ye&&ao(Ye),[i]=K(fe.detail,1),d=O(fe.detail),C=O(fe.detail),v=O(fe.detail),ie="";function ce(m,te){let he=m?.gauge,ne=he?.lastTurn,ae=ni(ne?.split),Ae=yn(m),be=ne?.askMs>=1000?ne.askMs:0,Ve=ae?ti(ae):null,Je=be>0&&(!Ve||be>Nt(ae,Ve));ke(U.label,h.took),ke(U.value,ae?Wt(ae.totalMs+(Je?be:0)):Ze);let rt=Mn.filter((Ke)=>ae&&Nt(ae,Ke)>=50).map((Ke)=>`${Wt(Nt(ae,Ke))} ${h[Ke]}`);if(be)rt.push(`${Wt(be)} ${h.askYou}`);ke(re,rt.join(" · ")),we.hidden=!ae,Pe.forEach((Ke,Io)=>{Ke.style.width=uo(ae?Nt(ae,Mn[Io])/ae.totalMs:0)});let _t=!te&&!Ae&&ne?.endedAt&&ne.endedAt!==oe&&L;if(_t)T.land();if(_t&&Q())se?.cancel(),se=we.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});let vt=ae?[`${h.took} <b>${Wt(ae.totalMs+(Je?be:0))}</b>`,Number.isFinite(ne?.tokensPerSecond)?`<b>${Bt(ne.tokensPerSecond)}</b> ${h.unit} ${h.avg}`:"",Number.isSafeInteger(ne?.tokens)&&ne.tokens>0?`<b>${ne.tokens}</b> ${h.tokens}`:""].filter(Boolean).join(" · "):"";if(vt&&!Ae){if(g.dataset.body!==vt)g.dataset.body=vt,g.innerHTML=vt;if(g.hidden){if(g.hidden=!1,!D&&_t&&Q())g.classList.remove("on"),g.offsetWidth,g.classList.add("on")}}else if(!g.hidden)g.hidden=!0,g.classList.remove("on"),g.dataset.body="";oe=ne?.endedAt,L=Ae,Oe("mostly",Je?h.askYou:Ve?h[Ve]:Ze);let kt=ne?.tokensPerSecond;ht("speed",Number.isFinite(kt)?`${Bt(kt)} ${h.unit} · ${ne.source==="estimate"?h.estimated:h.measured}`:Ze),M("firstWord",Wt(Ae?m.live?.ttftMs:ne?.ttftMs??m?.live?.ttftMs));let Et=he?.engineTps,Mt=m?.live?.lastStep?.tps;de(Et>0?"engineSpeed":"lastStep",`${Bt(Et>0?Et:Mt)} ${h.unit}`,!(Et>0||Mt>0));let mt=he?.chatModel,lt=he?.model,ve=m?.cost;ke(G.label,h.model),ke(G.value,mt?.name||Ze),ke(Gt,mt?.id||"");let St=[mt&&lt&&ei(mt.id,lt.id)?h.thisModel:lt?.name,lt?.quant].filter(Boolean).join(" · ");G.button.title=[mt?.id,lt&&`${h.engineHolds}: ${St}`].filter(Boolean).join(" · "),Zt("engineHolds",St||Ze),xe("cost",it(ve?.billed?.total));let gn=ve?.mode==="api"&&Number.isFinite(ve.total)&&(ve.coverage>0||!ve.lowerBound);Fe("listValue",gn?`${ve.lowerBound?"≥ ":""}${it(ve.total)}`:m?.totals?.steps?h.noPrice:Ze);let Be=m?.live?.lastStep,tn=Be&&Be.total-Be.tokens+Be.cacheRead+Be.cacheWrite,An=tn>0?Be.cacheRead/tn:null,nn=m?.totals?.prompt>0?m.totals.cacheHitRate:null;if(Xe("cacheHit",nn===null?Ze:`${An===null?Ze:bt(An,1)} ${h.step} · ${bt(nn,1)} ${h.total}`),$e.style.width=uo(An),Qt.style.width=uo(nn),Ye){if(Ye.hidden=!m?.totals,!Ye.hidden)Rn(Pn,m)}let We=he?.mac;ke(fe.label,h.memory);let Ct=["warning","critical"].includes(We?.pressure);ke(fe.value,`${ys(We?.usedBytes)}${Ct?` · ${h[We.pressure]}`:""}`),fe.row.classList.toggle("warning",We?.pressure==="warning"),fe.row.classList.toggle("critical",We?.pressure==="critical"),d("totalMemory",ys(We?.totalBytes)),C("swap",ys(We?.swapUsedBytes)),v("pressure",h[We?.pressure]??Ze),i.style.width=uo(We?.totalBytes>0?We.usedBytes/We.totalBytes:0);let Mo=m?.subagents?.active??[];ke(N.label,h.tree),ke(N.value,String(m?.subagents?.running??0));let Co=Mo.map((Ke,Io)=>[Ke.title||`${h.subagent} ${Io+1}`,`${Bt(Ke.tps)} ${h.unit}`,Number.isFinite(Ke.generated)&&`${pe(Ke.generated)} ${h.tokens}`].filter(Boolean).join(" · "));if(m?.subagents?.running>Mo.length)Co.push(`+${m.subagents.running-Mo.length}`);let Bs=JSON.stringify(Co);if(Bs!==ie)ie=Bs,N.detail.replaceChildren(...Co.map((Ke)=>b("div","sub",Ke)));return ee(),Boolean(_t)}function ue(m,te,he){return Q()?m.animate([{opacity:te},{opacity:he}],{duration:200,easing:"ease-out"}):null}function yt(m,te){if(f.title=te||"",te)f.hidden=!1,f.removeAttribute("aria-hidden"),ke(f,te);if(Y===m&&(te&&B===f||!te&&!B))return;let he=B;if(Y=m,J?.cancel(),J=null,!te){if(B=null,he===f&&Q())f.setAttribute("aria-hidden","true"),J=ue(f,1,0),J.onfinish=()=>{if(!B)f.hidden=!0,ke(f,""),J=null};else f.hidden=!0,ke(f,"");return}if(B=f,Q())J=ue(f,0,1)}function De(m){if(y=null,document.hidden)return;let te=Math.min(0.05,Math.max(0,(m-k)/1000));if(R!==E)R=Q()?bs(R,E,Math.min(250,m-k),140,0.05):E,ke(u,Bt(R));let he=T.frame(te,m);if(k=m,I.paint(m),Q()&&(he||R!==E||!A.hidden&&!A.disabled&&Hs()))y=requestAnimationFrame(De)}let Gs=0,Hs=()=>performance.now()<Gs;function en(m,te=""){W=m,Z=te;let he=Boolean(Ut(m?.recording,m?.generatedAt)),ne=m?.status,ae=m?.gauge,Ae=m?.live?.lastStep,be=ne==="idle",Ve=ne?.startsWith("waiting-"),Je=!Ve&&ae?.prompt?.total>0?ae.prompt:null,rt=be&&!Je?ae?.render:null,_t=m?.doing??null,vt=!Ve&&_t?.kind==="compaction",kt=Je?Qr(Je):null,Et=ae?.engineTps??Ae?.tps,Mt=lo(m?.stream,h),mt=ae?.lastTurn?.tokensPerSecond,lt=!yn(m)&&!Je&&!vt&&!Mt&&Number.isFinite(mt),ve=ne,Ue="",St=null;if(!m)ve="notice",Ue=te||h.connecting;else if(Mt&&!Je&&!rt)ve="connection",Ue=Mt;else if(Ve)Ue=ne==="waiting-question"?h.waitingQuestion:h.waitingPermission;else if(vt)ve="compaction",Ue=Rs(_t,h),St=kt?kt.share:null;else if(Je){if(ve=Je.kind,St=kt.share,Ue=`${ve==="compaction"?h.compacting:h.reading} ${bt(St)}`,kt.leftMs!==null)Ue+=` · ${Wt(kt.leftMs)} ${h.left}`}else if(_t?.kind==="tool")ve="tool",Ue=Rs(_t,h);else if(ne==="tool")Ue=h.toolRunning;else if(ne==="failed")Ue=h.failed;else if(rt){ve="render";let Ct=rt.step;if(Ct?.max>0)St=Ct.value/Ct.max;Ue=[Ct?`${h.render} ${Ct.value} / ${Ct.max}`:h.render,rt.state!=="queued"&&rt.startedAt&&Wt(m.generatedAt-rt.startedAt),rt.queued>0&&`${rt.queued} ${h.queued}`].filter(Boolean).join(" · ")}else if(be&&lt)Ue=Ae&&!Number.isFinite(Et)?h.tooShort:h.lastReply;else if(ne==="streaming"&&Number.isFinite(m?.live?.tps)&&m.live.tps>0)Ue=h.write;else if(Number.isFinite(Et)){if(!o?.open)Ue=`${h.lastStep} ${Bt(Et)} ${h.unit}`}else if(be)if(Ae)Ue=h.tooShort;else Ue=ae?.lastTurn||m.totals?.steps?h.lastReply:h.noReplyYet;yt(ve,Ue);let gn=!m?"idle":Mt?"dropped":Ve?"waiting":vt?St!==null?"reading":"chase-read":Je?"reading":ve==="tool"?"tool":ne==="failed"?"failed":ve==="render"?"render":ne==="streaming"?"writing":"idle",Be=gn==="writing",tn=!Mt&&Number.isFinite(m?.live?.tps)?Math.max(0,m.live.tps):null;if(E=lt?mt:Be||tn===null?tn:0,!Be||!Q()||R===null||E===null)R=E;ke(u,Bt(R)),ke(p,`${h.unit}${lt?` ${h.avg}`:Be?` ${h.now}`:""}`),p.hidden=E===null,u.classList.toggle("stale",!Be||!(E>0)),T.set({phase:gn,share:St,speed:Be?tn:0,peak:m?.rates?.peak,lastSpeed:lt?mt:Et,still:D||he});let An=m&&(m.series?.v?.length||Ae||ae?.lastTurn||Be),nn=Boolean(An)&&!o?.open;A.hidden=!nn,A.disabled=!nn,I.update(m,h,gn);let We=ce(m,he);if(m&&D)a.getBoundingClientRect(),a.removeAttribute("data-still"),D=!1;return Gs=m?.series?.v?.length&&I.animating()?performance.now()+1500:0,Fs(),We}function Fs(){if(y!==null||!Q())return;if(E===R&&!T.busy()&&(A.hidden||A.disabled||!Hs()))return;k=performance.now(),y=requestAnimationFrame(De)}document.addEventListener("visibilitychange",()=>{if(!document.hidden)Fs()});function Xs(){if(y!==null)cancelAnimationFrame(y);y=null,D=!0,a.setAttribute("data-still","");for(let m of[J,se])m?.cancel();J=se=null,q=B=oe=E=R=null,Y="",x=L=!1,g.hidden=!0,g.classList.remove("on"),g.dataset.body="",T.reset(),I.reset(),en(null)}function Ii(m){h=m.locale?.toLowerCase().startsWith("zh")?dn.zh:dn.en,e.lang=h===dn.zh?"zh":"en",e.dataset.pointer=m.device?.pointer??"",l.title=h.facts,P.setAttribute("aria-label",h.facts),Ye?.setAttribute("aria-label",h.sessionTotals),Ee(!0),en(W,Z)}Te.addEventListener("change",()=>{if(Te.matches){for(let m of[J,se])m?.cancel();J=null,f.hidden=B!==f,T.still()}en(W,Z)});let Vs=-1;return new ResizeObserver(()=>{if(e.clientWidth===Vs)return;Vs=e.clientWidth,requestAnimationFrame(()=>en(W,Z))}).observe(e),o?.addEventListener("toggle",()=>en(W,Z)),Ee(),Xs(),{render:en,reset:Xs,configure:Ii,get seconds(){return I.seconds}}}var Rt=ls(),Cs=document.querySelector("#root");if(!Cs)throw Error("Missing #root");var si=250,pt=null,Ei="",mo=null,So=!1,Is=!1,Yt=null,bo=null,c=null,H=null,In=new Map,mi=0,ws=[],Us=-1,yo=!1,qe="",qt=null,Dt=60000,vs=3600000,ri=1.18,_a=170,Ie=30,Kt=()=>Number(window.__zoomResetMs)||60000,nt=Dt,ot=Dt,wn=!1,fn=0,To=20,ct=0,st=0,at=0,Un=!1,Lt=0,et=0,Ce=null,dt=null,En=null,go="session",Oo="",ft=!1,Ns=0,zt="",tt=null,hn=null,po=null,fo="",ho=0,_o=0,un=null,ii=0,mn=[],_n=0,jt=[],He=null,pn=null,Ln=[],Sn=null,Nn=0,Ea=io();function Si(e){return Ut(e.recording,e.generatedAt)??(e.generatedAt||Date.now())+Math.min(1500,performance.now()-mi)}var Ls={streaming:"generating",idle:"idle",tool:"running a tool","waiting-permission":"waiting for permission","waiting-question":"waiting for answer",failed:"last turn failed"};function ma(){Yt=b("div","notice"),Cs.append(Yt);let e=b("div","meter");return e.innerHTML=`
    <div class="meter-layout">
    <header class="instrument-face">
      <div class="current-model"></div>
      <div class="gauge-face"></div>
    </header>
    <div class="chart-stack">
    <details class="rail-section live" data-default-open>
      <summary>Output history<span class="block-meta status-label"></span></summary>
      <div class="block">
        <div class="plot-head">
          <div class="plot-notes"><span class="tps-sub"></span><span class="speed-last last-line"><span class="last-rate"></span><span class="last-rest"></span></span></div>
          <button type="button" class="chip live-range" title="Change the output history window">1 min</button>
        </div>
        <div class="chart-wrap"><svg class="chart" data-chart="live" role="img" aria-label="Output speed over time"></svg></div>
        <div class="axis"><span class="axis-from">60 s ago</span><span class="axis-peak"></span><span class="axis-to">now</span></div>
        <div class="live-refs" role="group" aria-label="Output reference rates" hidden>
          <span class="ref peak" data-ref="peak" hidden></span>
          <span class="ref average" data-ref="avg" hidden></span>
          <span class="ref peak main-ref" data-ref="main-peak" hidden></span>
          <span class="ref average main-ref" data-ref="main-avg" hidden></span>
        </div>
      </div>
    </details>

    <details class="rail-section steps" data-default-open>
      <summary>Step history<span class="block-meta steps-count"></span></summary>
      <div class="block">
        <div class="plot-head"><span class="step-refs"><span class="steps-avg"></span><span class="steps-peak"></span></span><button type="button" class="chip step-range" title="Change how many steps are shown">All steps</button></div>
        <div class="chart-wrap"><svg class="chart" data-chart="steps" role="img" aria-label="Output speed per step, linear and logarithmic scale"></svg></div>
        <div class="steps-axis" hidden><span class="steps-start"></span><span class="steps-now"></span><span class="steps-hover" hidden></span></div>
        <div class="legend" hidden><span><i class="swatch main"></i>session</span><span><i class="swatch sub"></i>subagent</span></div>
      </div>
    </details>
    </div>

    <div class="ledger-stack">
    <details class="rail-section session-details" data-default-open>
      <summary>Session details<span class="block-meta session-count"></span></summary>
      <div class="block">
        <div class="totals-grid" role="group" aria-label="Session totals"></div>
        <div class="block-head" title="Every step since the session started, subagents included"><span class="block-meta totals-source"></span><button type="button" class="chip subs-toggle" hidden></button></div>
      </div>
      <div class="block subagents" hidden>
        <div class="block-head" title="Each subagent still working, with its own rate; the headline adds them up"><span>Subagents</span><span class="block-meta subs-meta"></span></div>
        <div class="subs-list"></div>
      </div>
      <section class="block subs-detail" hidden>
        <div class="block-head" title="Every subagent session in this tree"><span>Subagent sessions</span><span class="block-meta subs-detail-meta"></span></div>
        <div class="subs-detail-list"></div>
      </section>
    </details>

    <details class="rail-section cost">
      <summary>Cost<span class="block-meta cost-summary"></span></summary>
      <div class="block">
        <div class="block-head"><span class="block-meta">Session and subagents</span><button type="button" class="chip budget-chip" disabled>set budget</button></div>
        <div class="budget-form" hidden></div>
        <div class="grid cost-grid">
          <div class="cell"><span class="cell-label">At list price</span><span class="cell-value cost-total">—</span></div>
          <div class="cell"><span class="cell-label">Billed</span><span class="cell-value cost-billed">—</span></div>
          <div class="cell"><span class="cell-label">Last turn at list</span><span class="cell-value cost-turn">—</span></div>
          <div class="cell"><span class="cell-label">Model</span><span class="cell-value cost-model">—</span></div>
          <div class="cell"><span class="cell-label">Effective</span><span class="cell-value cost-rate">—</span></div>
        </div>
        <div class="price-note" hidden></div>
        <div class="cost-rates"></div>
        <div class="custom-rates" hidden></div>
      </div>
    </details>

    <details class="rail-section models" hidden>
      <summary>Models<span class="block-meta models-meta"></span></summary>
      <div class="block models-list"></div>
    </details>
    </div>

    <div class="foot">
      <span class="foot-text">reading OpenCode usage</span>
      <span class="foot-actions">
        <button type="button" class="chip foot-copy" title="this session's numbers as a markdown table">copy stats</button>
        <button type="button" class="chip foot-ceiling" title="the chart's ceiling: the whole tree, or this turn">tree peak</button>
      </span>
      <span class="foot-clock"></span>
    </div>
    </div>
  `,Cs.append(e),{app:e,model:e.querySelector(".current-model"),face:oi(e.querySelector(".gauge-face"),{expandedClock:e.querySelector(".live")}),output:e.querySelector(".live"),history:e.querySelector(".steps"),sessionCount:e.querySelector(".session-count"),costSummary:e.querySelector(".cost-summary"),statusLabel:e.querySelector(".status-label"),tpsSub:e.querySelector(".tps-sub"),lastRate:e.querySelector(".last-rate"),lastRest:e.querySelector(".last-rest"),live:e.querySelector('[data-chart="live"]'),liveRange:e.querySelector(".live-range"),liveRefs:e.querySelector(".live-refs"),refLabels:Object.fromEntries([...e.querySelectorAll("[data-ref]")].map((t)=>[t.dataset.ref,t])),peak:e.querySelector(".axis-peak"),axisFrom:e.querySelector(".axis-from"),axisTo:e.querySelector(".axis-to"),grid:e.querySelector(".totals-grid"),source:e.querySelector(".totals-source"),costTotal:e.querySelector(".cost-total"),costTurn:e.querySelector(".cost-turn"),costModel:e.querySelector(".cost-model"),costRate:e.querySelector(".cost-rate"),costRates:e.querySelector(".cost-rates"),priceNote:e.querySelector(".price-note"),customRates:e.querySelector(".custom-rates"),costBilled:e.querySelector(".cost-billed"),budgetChip:e.querySelector(".budget-chip"),budgetForm:e.querySelector(".budget-form"),footClock:e.querySelector(".foot-clock"),subsBlock:e.querySelector(".subagents"),subsMeta:e.querySelector(".subs-meta"),subsList:e.querySelector(".subs-list"),models:e.querySelector(".models"),modelsMeta:e.querySelector(".models-meta"),modelsList:e.querySelector(".models-list"),subsToggle:e.querySelector(".subs-toggle"),subsDetail:e.querySelector(".subs-detail"),subsDetailMeta:e.querySelector(".subs-detail-meta"),subsDetailList:e.querySelector(".subs-detail-list"),legend:e.querySelector(".legend"),stepsChart:e.querySelector('[data-chart="steps"]'),stepRange:e.querySelector(".step-range"),stepsCount:e.querySelector(".steps-count"),stepsAvg:e.querySelector(".steps-avg"),stepsPeak:e.querySelector(".steps-peak"),stepsAxis:e.querySelector(".steps-axis"),stepsStart:e.querySelector(".steps-start"),stepsNow:e.querySelector(".steps-now"),stepsHover:e.querySelector(".steps-hover"),foot:e.querySelector(".foot-text"),footCopy:e.querySelector(".foot-copy"),footCeiling:e.querySelector(".foot-ceiling")}}function Tn(e){return`$${(Number(e)||0).toFixed(4)}`}function Ti(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"";let n=new Date(t);return[n.getHours(),n.getMinutes(),n.getSeconds()].map((o)=>String(o).padStart(2,"0")).join(":")}var Sa=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function Ao(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"";let n=new Date(t);return`${n.getDate()} ${Sa[n.getMonth()]} ${Ti(t)}`}function gi(){let e=new Date;return`${e.toLocaleDateString(void 0,{day:"numeric",month:"short",weekday:"short"})} · ${e.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit",second:"2-digit"})}`}function ai(e){let t=Number(e)||0;if(!t)return"$0";if(t<0.01)return`$${t.toFixed(4)}`;return`$${t<1?t.toFixed(2):t.toFixed(1)}`}function Me(e){let t=Number(e)||0;if(!t)return"$0";if(t<0.001)return`$${t.toFixed(4)}`;if(t<0.01)return`$${t.toFixed(3)}`;return`$${t.toFixed(2)}`}function ks(e,t,n={}){let o=b("div","rate-row");if(n.tier)o.dataset.tier=n.tier,o.dataset.active=n.active?"true":"false";return o.append(b("span","rate-name",e),b("span","rate-num",Me(t.input)),b("span","rate-num",Me(t.output)),b("span","rate-num",Me(t.cacheRead)),b("span","rate-num",Me(t.cacheWrite))),o}function ci(){let e=b("div","rate-row rate-head");return e.append(b("span","rate-name","rates / 1M"),b("span","rate-num","in"),b("span","rate-num","out"),b("span","rate-num","read"),b("span","rate-num","write")),e}function li(e,t){let n=b("div","rate-source"),o=[t??"published"];if(e.rates?.checkedAt)o.push(e.rates.checkedAt);let r=Array.isArray(e.models)?e.models:null;if(r&&r.length>1)o.push(`+${r.length-1} model${r.length===2?"":"s"}`);if(n.textContent=o.join(" · "),e.drift)n.append(b("span","rate-flag"," price drift"));return n}function Ai(e){let t=Date.parse(`${e.rates?.checkedAt??""}T00:00:00Z`);if(!Number.isFinite(t))return"";let n=Math.floor((Date.now()-t)/86400000);return n>30?`, ${n} days old`:""}function Ta(e,t){let n=[];if(t)n.push(t);if(e.rates?.checkedAt)n.push(`snapshot ${e.rates.checkedAt}${Ai(e)}`);if(e.rates?.match)n.push(`matched by ${e.rates.match}`);if(e.rates?.tier)n.push(`above ${pe(e.rates.tier.minContext)} tokens the context tier applies`);if(e.drift)n.push(`API value $${e.total.toFixed(4)} against $${(e.billed?.total??0).toFixed(4)} recorded (${(e.drift.relative*100).toFixed(1)}%)`);let o=Array.isArray(e.models)?e.models:null;if(o&&o.length>1)n.push(`this total covers ${o.map((r)=>`${r.name??r.model} ${it(r.apiValue)}`).join(", ")}`);return n.join(" · ")}function bi(e){let t=e.cost??{},n=e.turn??{},o=t.mode==="api",r=typeof t.total==="number",a=t.lowerBound?"≥ ":"",s=t.models?.length?"published":t.rates?.source??null,l=o?it:Tn;c.costBilled.textContent=typeof t.billed?.total==="number"?it(t.billed.total):"—";let u=t.unpriced?.map((x)=>x.model||x.provider||"unknown model")??[];c.priceNote.textContent=u.length?`no published price · ${u.join(", ")}`:"",c.priceNote.hidden=!u.length;let p=t.customRates;c.customRates.textContent=p?`Manual comparison / 1M · in ${Me(p.input)} · out ${Me(p.output)} · read ${Me(p.cacheRead)} · write ${Me(p.cacheWrite)}`:"",c.customRates.hidden=!p,c.costTotal.textContent=o&&r?`${a}${l(t.total)}`:"—",c.costTotal.title=o?r?[`API value at ${s??"published"} rates`,`billed ${it(t.billed?.total??0)}`,t.lowerBound?`${Math.round((t.coverage??0)*100)}% of these tokens have a published rate, so this is a lower bound${Array.isArray(t.unpriced)&&t.unpriced.length?` · no rate for ${t.unpriced.slice(0,3).map((x)=>x.model??x.provider??"an unknown model").join(", ")}${t.unpriced.length>3?` and ${t.unpriced.length-3} more`:""}`:""}`:"",t.drift?"the rate table disagrees with the recorded cost; open the rates line for both numbers":""].filter(Boolean).join(" · "):`no step has a published rate; billed ${it(t.billed?.total??0)}`:t.tariff?"OpenCode’s recorded cost; the active side of the rate table is what the provider charges":"this session and its subagents, as OpenCode recorded it",c.costTurn.textContent=typeof t.lastTurn==="number"?`${t.turnLowerBound?"≥ ":""}${l(t.lastTurn)}`:"—",c.costTurn.title=(e.subagents?.loading??0)>0||(e.subagents?.partial??0)>0||e.historyPartial?"history is partial; the last turn can grow":n.steps>0?`${n.steps} step${n.steps===1?"":"s"} · ${pe(n.tokens)} generated tokens${o?" · API value, not the bill":""}`:"",c.costModel.textContent=t.rates?.name||qe||t.rates?.model||"—",c.costModel.title=t.rates?`${t.rates.provider}/${t.rates.model}${t.rates.source?` · ${t.rates.source}`:""}`:qe||"";let f=typeof t.perMillion==="number"?`${ai(t.perMillion)} / 1M`:"—";c.costRate.textContent=t.lowerBound&&typeof t.perMillion==="number"?`~${f}`:f,c.costRate.title=o?`API value divided by ${t.lowerBound?"the tokens that have a published rate":"the tokens in the priced steps"} · billed ${ai(t.billed?.perMillion??0)} / 1M${e.stepsKnown&&e.steps?.length&&e.stepsKnown>e.steps.length?` · the record holds ${pe(e.stepsKnown)} steps, ${pe(e.steps.length)} kept`:""}`:"effective: this session’s cost divided by every token it processed";let A=!t.rates||!qe||t.rates.model===qe,g=Boolean(o&&t.rates&&t.rates.match!=="recovered"),S=t.tariff&&(g||A)&&(!qe||t.tariff.model===qe)?t.tariff:null,T=t.rates&&(g||A)?t.rates:null,I=e.stepsKnown??e.totals?.steps??0,P=(e.totals?.consumed??0)>0;if(!o){ga(t,T,S);return}if(I===0&&!P){let x=b("div","rate-source");x.textContent="waiting for the first step",c.costRates.replaceChildren(x),c.costRates.title="no step has finished yet; the first one brings this session’s rates";return}if(!T&&!S){let x=b("div","rate-source");x.textContent=u.length?"":"no published price",c.costRates.replaceChildren(x),c.costRates.title="this model has no published rate, and the meter does not guess one from a neighbour";return}if(t.priceNote==="free"&&T){let x=b("div","rate-source");x.textContent=`free · in ${Me(0)} · out ${Me(0)} · read ${Me(0)} · write ${Me(0)}`,c.costRates.replaceChildren(x),c.costRates.title=`${T.provider}/${T.model} is published at zero; these tokens would cost nothing at list price`;return}if(S?.tiers){let x=Boolean(S.peak),q=x?S.tiers.peak:S.tiers.offPeak,D=x?S.tiers.offPeak:S.tiers.peak,W=S.source==="recovered"?"billed rates":T?.source??"published card";c.costRates.replaceChildren(ci(),ks(x?"peak now":"off-peak now",q,{active:!0,tier:x?"peak":"off-peak"}),ks(x?"off-peak":"peak",D,{active:!1,tier:x?"off-peak":"peak"}),li({...t,rates:T??t.rates},W)),c.costRates.title=`${W} · ${S.provider==="opencode-go"?"OpenCode Go":S.provider} peak: ${S.window}; peak is ${S.multiplier}× off-peak. ${S.holidayYear?`Chinese public holidays are off-peak (${S.holidayYear} calendar${S.holidayStale?"; update it for the current year":""}). `:""}${S.source==="recovered"?"rates recovered from this session’s step costs":"rates from the published price card"}.${T?.checkedAt?` Snapshot ${T.checkedAt}${Ai({rates:T})}.`:""}`;return}let F=T.match==="recovered"?"billed":T.match==="override"?"manual":T.tier?`context >${pe(T.tier.minContext)}`:"list",h=T.tier?.rates?{...T,...T.tier.rates}:T;c.costRates.replaceChildren(ci(),ks(F,h),li(t,T.source)),c.costRates.title=Ta(t,T.source)}function ga(e,t,n){if(n?.tiers){let o=Boolean(n.peak),r=o?n.tiers.peak:n.tiers.offPeak,a=o?n.tiers.offPeak:n.tiers.peak,s=(u,p,f,A)=>{let g=b("div","rate-row");return g.dataset.tier=f,g.dataset.active=A?"true":"false",g.append(b("span","rate-name",u),b("span","rate-num",Me(p.input)),b("span","rate-num",Me(p.output)),b("span","rate-num",Me(p.cacheRead))),g},l=b("div","rate-row rate-head");l.append(b("span","rate-name","rates / 1M"),b("span","rate-num","in"),b("span","rate-num","out"),b("span","rate-num","cache")),c.costRates.replaceChildren(l,s(o?"peak now":"off-peak now",r,o?"peak":"off-peak",!0),s(o?"off-peak":"peak",a,o?"off-peak":"peak",!1)),c.costRates.title=`${n.provider==="opencode-go"?"OpenCode Go":n.provider} peak: ${n.window}; peak is ${n.multiplier}× off-peak. ${n.holidayYear?`Chinese public holidays are off-peak (${n.holidayYear} calendar${n.holidayStale?"; update it for the current year":""}). `:""}${n.source==="recovered"?"rates recovered from this session’s step costs":"rates from the published price card"}.`;return}c.costRates.replaceChildren(b("span","tier",t?`model rates / 1M · in ${Me(t.input)} · out ${Me(t.output)} · cache ${Me(t.cacheRead)}`:e.ratesNote==="nonLinear"?"model rates / 1M · multiple rates; no schedule":"model rates / 1M · —")),c.costRates.title=t?`recovered from this session's own step costs for ${t.model}`:e.rates?`the rates recovered so far are for ${e.rates.model}, not the session's current ${qe}`:e.tariff?`the tariff shown so far is for ${e.tariff.model}, not the session's current ${qe}`:e.ratesNote==="nonLinear"?"the step costs do not fit one linear price; this provider may charge tiers or a cache-write fee, and the meter has no published schedule for it":e.ratesNote==="noCache"?"no cache-read tokens yet; the fit cannot separate the cache rate":"not enough differently shaped steps to recover the model’s input, output and cache rates"}var $s="budget",ge={session:null,turn:null},di=new Set,$n=!0;function Ps(e){return typeof e==="number"&&Number.isFinite(e)&&e>0?e:null}function Aa(e){return{session:Ps(e?.session),turn:Ps(e?.turn)}}function ui(e){let t=String(e??"").trim().replace(/^\$/,"").trim();if(!t)return{value:null};let n=Number(t);return Ps(n)===null?{error:"a dollar amount above 0, like 5 or 0.50"}:{value:n}}function vo(e){let t=e?.cost??{},n=t.mode==="api"?it:Tn,o=typeof t.total==="number"?t.total:null,r=typeof t.lastTurn==="number"?t.lastTurn:null,a=ge.session!==null&&o!==null&&o>=ge.session,s=ge.turn!==null&&r!==null&&r>=ge.turn;if(c.costTotal.dataset.over=a?"true":"false",c.costTurn.dataset.over=s?"true":"false",a)c.costTotal.title=`${c.costTotal.title} · at or over your ${n(ge.session)} session budget`;if(s)c.costTurn.title=`${c.costTurn.title} · at or over your ${n(ge.turn)} turn budget`;let l=[],u=[];if(ge.session!==null){if(u.push(`session ${o===null?"—":n(o)} of ${n(ge.session)}`),o!==null)l.push(o/ge.session)}if(ge.turn!==null){if(u.push(`turn ${r===null?"—":n(r)} of ${n(ge.turn)}`),r!==null)l.push(r/ge.turn)}let p=c.budgetChip;if(!p.disabled)p.textContent=u.length===0?"set budget":l.length?`budget ${Math.round(Math.max(...l)*100)}%`:"budget set",p.title=u.length?`${u.join(" · ")} · click to change`:"warn when this session or one turn passes a dollar amount";if(p.dataset.over=a||s?"true":"false",!e||!pt)return;let f=[];if(a)f.push([`${pt}|session|${ge.session}`,`this session reached your ${n(ge.session)} budget (${n(o)})`]);if(s)f.push([`${pt}|turn|${e.turn?.startedAt??""}|${ge.turn}`,`this turn reached your ${n(ge.turn)} budget (${n(r)})`]);for(let[A,g]of f){if(di.has(A))continue;if(di.add(A),$n)continue;Rt.toast({kind:"info",message:`Gauge: ${g}`}).catch((S)=>{console.warn("gauge: the budget toast was refused",S)})}$n=!1}function ba(){let e=c.budgetForm,t={session:ge.session===null?"":String(ge.session),turn:ge.turn===null?"":String(ge.turn)},n=b("div","budget-fields"),o=b("div","budget-actions");e.replaceChildren(n,o);let r=eo(n,{label:"Session, $",value:t.session,placeholder:"no limit",onChange:(u)=>{t.session=u,r.update({error:void 0})}}),a=eo(n,{label:"Turn, $",value:t.turn,placeholder:"no limit",onChange:(u)=>{t.turn=u,a.update({error:void 0})}}),s=(u)=>(u.session===null&&u.turn===null?Rt.storage.delete($s):Rt.storage.set($s,u)).then(()=>{if(ge=u,$n=!0,Oi(),H)ko(H);else vo(null)}),l=(u)=>r.update({error:`not saved: ${u?.message??u}`});At(o,{label:"Save",size:"xs",onClick:()=>{let u=ui(t.session),p=ui(t.turn);if(r.update({error:u.error}),a.update({error:p.error}),u.error||p.error)return;s({session:u.value,turn:p.value}).catch(l)}}),At(o,{label:"Clear",size:"xs",variant:"ghost",onClick:()=>s({session:null,turn:null}).catch(l)}),e.hidden=!1,c.budgetChip.setAttribute("aria-expanded","true")}function Oi(){c.budgetForm.hidden=!0,c.budgetForm.replaceChildren(),c.budgetChip.setAttribute("aria-expanded","false")}var Ms=null,pi="";function Oa(e,t,n,o){let r=`${Math.round(t)}x${Math.round(n)}`;if(pi===r&&Ms)return Ms;pi=r;let a=[0.25,0.5,0.75].map((l)=>{let u=(Ie+(t-Ie)*l).toFixed(1);return`<line x1="${u}" y1="${o}" x2="${u}" y2="${n-o}" stroke="var(--g-tick)" data-role="time-grid" />`}).join("");e.innerHTML='<defs><linearGradient id="tm-live-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--g-write)" stop-opacity="0.30" /><stop offset="100%" stop-color="var(--g-write)" stop-opacity="0" /></linearGradient></defs><g data-n="scale"></g>'+a+`<line data-n="baseline" x1="${Ie}" x2="${t}" y1="${n-o}" y2="${n-o}" stroke="var(--g-write)" stroke-width="1.6" opacity="0.45" /><path data-n="fill" fill="url(#tm-live-fill)" data-role="live-fill" /><path data-n="line" fill="none" stroke="var(--g-write)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" data-role="live-line" /><path data-n="prefill" fill="none" stroke="var(--g-read)" stroke-width="2" stroke-linecap="round" opacity="0.7"><title>Reading prompt</title></path><circle data-n="dot" r="2.6" fill="var(--g-write)" />`+["main-avg","main-peak","avg","peak"].map((l)=>{let u=l.startsWith("main"),p=l.endsWith("peak");return`<line data-n="${l}" x1="${Ie}" x2="${t}" stroke="var(--g-ref-${p?"peak":"avg"})" stroke-dasharray="${u?"1 4":"4 3"}" opacity="${u?0.65:0.85}" data-role="live-${l}" />`}).join("")+'<line data-n="cross" stroke="var(--oc-fg)" opacity="0.35" stroke-width="1" data-role="live-cross" /><circle data-n="cross-dot" r="3" fill="var(--oc-fg)" data-role="live-cross-dot" />';let s={};for(let l of e.querySelectorAll("[data-n]"))s[l.getAttribute("data-n")]=l;return Ms=s,s}var ze=(e,t)=>{let n=t?"visible":"hidden";if(e.getAttribute("visibility")!==n)e.setAttribute("visibility",n)},Eo=(e)=>{e.setAttribute("visibility","hidden"),e.removeAttribute("d")},xa=(e,t)=>{let n=t.toFixed(1);if(e.getAttribute("y1")!==n)e.setAttribute("y1",n),e.setAttribute("y2",n)};function Ra(e){let t=!1;for(let n of e){let o=n.y!==null;if(ze(n.line,o),o)xa(n.line,n.y);if(n.label.hidden===o)n.label.hidden=!o;if(o&&n.label.textContent!==n.text)n.label.textContent=n.text;t||=o}if(c.liveRefs.hidden===t)c.liveRefs.hidden=!t}function xi(e,t,n,o){return(e>100?Hr(e,n-2*o):[0,0.25,0.5,0.75,1].map((a)=>({share:a,label:ro(Number((e*a).toPrecision(2)))}))).map((a)=>{let s=n-o-a.share*(n-2*o);return`<line x1="${Ie}" x2="${t}" y1="${s.toFixed(1)}" y2="${s.toFixed(1)}" stroke="var(--g-tick)" stroke-dasharray="2 4" /><text x="${Ie-7}" y="${s.toFixed(1)}" dominant-baseline="central" text-anchor="end" fill="var(--oc-muted)" font-size="10" data-role="grid-label">${a.label}</text>`}).join("")}function ya(e){if(e.turn?.peakStep!==void 0)return e.turn.peakStep;let t=e.turn?.startedAt;if(!t)return null;let n=null;for(let o of Array.isArray(e.steps)?e.steps:[])if(!o.aborted&&o.at>=t&&o.tps>(n?.tps??0))n=o;return n}function va(e,t,n,o,r){let a=Number.isFinite(n)?an(o-n):"",s=r?` · ${pe(r.tokens)} tok in ${wt(r.ms)}${r.sub?" · subagent":""}`:"";return`${e} ${Math.round(t)} t/s${s}${a?` · ${a} ago`:""}`}function fi(e,t){if(!e.dataset.label)e.dataset.label=e.textContent;e.textContent=t,clearTimeout(e.flashTimer),e.flashTimer=setTimeout(()=>{if(e.dataset.label)e.textContent=e.dataset.label},1200)}function ka(e){let t=e.totals??{},n=e.cost??{},o=[`**Gauge — ${Oo||e.session||"session"}**`,"","| | |","|---|---|",`| Session | ${Oo||e.session||"—"} |`,`| In | ${pe(t.input)} |`,`| Out | ${pe(t.output)} |`,`| Think | ${pe(t.reasoning)} |`,`| Total out | ${pe((t.output??0)+(t.reasoning??0))} |`,`| Cache | ${pe(t.cacheRead)} |`,`| Cache hit | ${bt(t.cacheHitRate??0,2)} |`,`| TTFT | ${wt(e.live?.ttftMs??0)||"—"} |`,`| Consumed | ${pe(t.consumed??0)} |`];if(n.rates?.name)o.push(`| Model | ${n.rates.name} |`);if(n.mode==="api"&&typeof n.total==="number")o.push(`| At list price | ${n.lowerBound?"≥ ":""}$${n.total.toFixed(4)} |`);if(n.unpriced?.length)o.push(`| No published price | ${n.unpriced.map((r)=>r.model||r.provider||"unknown model").join(", ")} |`);if(e.historyPartial||(e.subagents?.partial??0)>0)o.push("| Note | history is partial |");if(o.push(`| At | ${gi()} |`),typeof n.billed?.total==="number")o.push(`| Billed | $${n.billed.total.toFixed(4)} |`);return o.join(`
`)}function xt(e){if(!c.output.open)return;let t=c.live,n=Math.max(140,t.clientWidth||300),o=Math.max(110,t.clientHeight||110),r=8,a=`0 0 ${n} ${o}`;if(t.getAttribute("viewBox")!==a)t.setAttribute("viewBox",a);let s=Oa(t,n,o,r),l=nt>300500&&Array.isArray(e.pointsWide)?e.pointsWide:nt>Dt+500&&Array.isArray(e.pointsLong)?e.pointsLong:e.points,u=Array.isArray(l)?l:[],p=Si(e),f=p-nt,A=Math.round(nt/1000),g=A>=3600?"1 h":A>=60?`${Math.round(A/60)} min`:`${A} s`;Cn(c.liveRange,g),Cn(c.axisFrom,A>=3600?"1 h ago":A>=120?`${Math.floor(A/60)} min ago`:`${A} s ago`);let S=Ut(e.recording,e.generatedAt);Cn(c.axisTo,S?"ended":"now");let T=S?Ti(S):"";if(c.axisTo.title!==T)c.axisTo.title=T;let I=u.filter((M)=>M.t>=f&&M.t<=p),P=I.reduce((M,de)=>Math.max(M,de.v),0),F=e.rates??{},h=Number(F.avg)||0,x=e.rates?.main??null,q=Number(x?.avg)||0,D=Number(x?.peak)||0,W=go==="turn"?ya(e):null,Z=W?.tps??(Number(F.peak)||0),Y=W?.at??F.peakAt,B=[];for(let M of I){let de=B[B.length-1],xe=de===void 0?M.v:de+(M.v-de)*0.3;B.push(xe)}let J=I[I.length-1];if(J&&J.v===0&&B.length)B[B.length-1]=0;let se=0,R=null;for(let M=0;M<B.length;M+=1){if(B[M]<=se)continue;se=B[M],R=I[M].t}let E=Math.max(Z,se),k=se>Z,y=k?R:Y,L=k?"live peak":W?"turn peak":"total peak",oe=xn(Math.max(E,h,q)),Q=(M)=>cn(M,oe),Ee=(M)=>o-r-Q(M)*(o-r*2),ee=oe!==ii;ii=oe;let X=Ea(I.map((M,de)=>({t:M.t,v:Q(B[de])})),performance.now(),Te.matches||Boolean(S)||ee),O=(M)=>o-r-X[M].v*(o-r*2),K=(M)=>Ie+(M.t-f)/nt*(n-Ie),U=o-r;Kr(s.prefill,e.gauge?.bands,f,p,Ie,n,U);let N=E>0?`${oe}|${n}|${o}`:"";if(s.scale.dataset.key!==N)s.scale.dataset.key=N,s.scale.innerHTML=N?xi(oe,n,o,r):"";let G=D>0&&D<=oe?Ee(D):null,fe=E>0?Ee(E):null,we=[{line:s["main-avg"],label:c.refLabels["main-avg"],y:q>0?Ee(q):null,text:`Main avg ${Math.round(q)} t/s`},{line:s["main-peak"],label:c.refLabels["main-peak"],y:G,text:`Main peak ${Math.round(D)} t/s`},{line:s.avg,label:c.refLabels.avg,y:h>0&&h<=oe?Ee(h):null,text:`Total avg ${Math.round(h)} t/s`},{line:s.peak,label:c.refLabels.peak,y:fe,text:`${L[0].toUpperCase()}${L.slice(1)} ${Math.round(E)} t/s`}];Ra(we);let re=null;if(qt!==null&&B.length>1){let M=0;for(let de=1;de<I.length;de+=1)if(Math.abs(K(I[de])-qt)<Math.abs(K(I[M])-qt))M=de;re={x:K(I[M]),y:O(M),value:I[M].v,at:I[M].t}}if(re){let M=s.cross;M.setAttribute("x1",re.x.toFixed(1)),M.setAttribute("x2",re.x.toFixed(1)),M.setAttribute("y1",String(r)),M.setAttribute("y2",U.toFixed(1)),s["cross-dot"].setAttribute("cx",re.x.toFixed(1)),s["cross-dot"].setAttribute("cy",re.y.toFixed(1)),ze(M,!0),ze(s["cross-dot"],!0)}else ze(s.cross,!1),ze(s["cross-dot"],!1);if(B.length>1){let M=X.map((Qt,Zt)=>({x:K(I[Zt]),y:O(Zt)})),de=Xr(M),xe=M[0],Fe=M[M.length-1],Xe=Fe.x<n?`${de} L ${n},${Fe.y.toFixed(1)}`:de,$e=`${Xe} L ${n},${U.toFixed(1)} L ${xe.x.toFixed(1)},${U.toFixed(1)} Z`;if(s.line.getAttribute("d")!==Xe)s.line.setAttribute("d",Xe);if(s.fill.getAttribute("d")!==$e)s.fill.setAttribute("d",$e);s.dot.setAttribute("cx",String(n)),s.dot.setAttribute("cy",Fe.y.toFixed(1)),ze(s.line,!0),ze(s.fill,!0),ze(s.dot,!0),ze(s.baseline,!1)}else if(B.length===1)s.dot.setAttribute("cx",n.toFixed(1)),s.dot.setAttribute("cy",O(0).toFixed(1)),ze(s.dot,!0),Eo(s.line),Eo(s.fill),ze(s.baseline,!1);else ze(s.dot,!1),Eo(s.line),Eo(s.fill),ze(s.baseline,!0);let Pe=(M)=>En===null||M===null?1/0:Math.abs(En-M),Oe=Pe(G),ht=Pe(fe);if(Math.min(Oe,ht)<6){let M=Oe<ht,de=M?D:E,xe=M?x?.peakAt:y,Fe=!M&&k?null:!M&&W?W:(e.steps??[]).find((Xe)=>!Xe.aborted&&(!M||!Xe.sub)&&Math.abs(Xe.tps-de)<0.05&&(xe==null||Xe.at===xe));Cn(c.peak,va(M?"main peak":L,de,xe,p,Fe))}else Cn(c.peak,re?`${Math.round(re.value)} t/s · ${Math.max(0,Math.round((p-re.at)/1000))} s ago`:P>0?`live peak ${pe(P)} t/s`:"")}var Cn=(e,t)=>{if(e.textContent!==t)e.textContent=t};function Ma(e){let t=`${Math.round(e.tps)} t/s${Number.isFinite(e.in)?` · in ${pe(e.in)}`:""} · out ${pe(e.tokens)} in ${wt(e.ms)}`,n=Ao(e.at);if(n)t+=` · ${n}`;if(e.cost>0)t+=` · ${Tn(e.cost)}`;if(e.sub)t+=" · subagent";return t}function Jt(){for(let e of Ln)e.cancel();Ln=[]}function Ca(e){if(!e)return;let t=jt[mn.indexOf(e)];if(!t)return;let n=[...t.querySelectorAll("[data-segment]")];n.forEach((r,a)=>{let s=80+a/Math.max(1,n.length-1)*620;Ln.push(r.animate([{opacity:0},{opacity:1}],{delay:s,duration:94,fill:"backwards"}))});let o=t.querySelector(".thin-bar");if(o)Ln.push(o.animate([{transform:"scaleY(0)"},{transform:"scaleY(1)"}],{delay:80,duration:714,easing:"ease-out",fill:"backwards"}))}function Ia(e,t,n,o,r,a){let s=e.sub?"var(--oc-info)":"var(--g-write)",l=`x="${t.toFixed(2)}" width="${n.toFixed(2)}"`;if(n<3)return`<rect class="thin-bar" ${l} y="${(o-a).toFixed(1)}" height="${a.toFixed(1)}" fill="${s}" />`;let u=12,p=2,f=(r-p*(u-1))/u,A=[];for(let g=0;g<u;g+=1){let S=o-g*(f+p),T=Math.min(f,a-(o-S));if(A.push(`<rect ${l} y="${(S-f).toFixed(2)}" height="${f.toFixed(2)}" rx="1.5" fill="var(--g-tick)" />`),T>0){let I=g>=9?"var(--g-peak)":s;A.push(`<rect data-segment ${l} y="${(S-T).toFixed(2)}" height="${T.toFixed(2)}" rx="1.5" fill="${I}" fill-opacity="${(0.45+0.55*g/u).toFixed(2)}" />`)}}return A.join("")}var hi=(e,t,n)=>(e===n?1:0.68+0.32*e/Math.max(1,t-1)).toFixed(2);function ut(e){let t=Array.isArray(e.steps)?e.steps:[],n=e.stepsKnown??t.length;if(c.stepsCount.textContent=`${n} step${n===1?"":"s"}`,!c.history.open)return;let o=c.stepsChart,r=Math.max(140,o.clientWidth||300),a=Math.max(84,o.clientHeight||84),s=6;o.setAttribute("viewBox",`0 0 ${r} ${a}`);let l=t.filter((y)=>y.tps&&y.tps>0&&!y.aborted).filter((y)=>!Ce||y.sub===Ce);if(ct>=l.length)ct=0;let u=Math.max(0,l.length-at);st=st===0?l.length:Math.min(l.length,st+u),at=l.length;let p=Math.min(l.length,Math.max(1,Math.round(st))),f=p>=l.length?0:p,A=Math.max(0,l.length-p);et=Math.min(A,Math.max(0,et));let g=l.length-Math.round(et),S=Math.max(0,g-p),T=l.slice(S,g);c.stepRange.disabled=l.length<=To,c.stepRange.hidden=c.stepRange.disabled,c.stepRange.textContent=f?`${f} shown`:"All steps";let I=`${Ce??""}|${S}|${g}`;if(Ce)c.stepsCount.title="showing one subagent's steps";else c.stepsCount.title=(e.subagents?.loading??0)>0||(e.subagents?.partial??0)>0||e.historyPartial?"history is partial; the count is a lower bound":f?et>0?`zoomed in: ${f} of ${t.length} steps drawn, ending ${Math.round(et)} back`:`zoomed in: the last ${f} of ${t.length} steps are drawn`:n>t.length?`the last ${t.length} steps are drawn`:"every step the meter keeps";if(tt!==null&&tt>=T.length)tt=null;let P=tt;if(T.length===0){if(c.stepsAvg.textContent="",c.stepsPeak.textContent="",c.stepsAxis.hidden=!0,c.stepsHover.hidden=!0,c.stepsHover.textContent="",mn=[],_n=0,jt=[],He=null,tt=null,e.steps===hn&&f===po&&I===fo&&r===ho&&a===_o)return;hn=e.steps,po=f,fo=I,ho=r,_o=a,un=null;let y=Ce?"no rated steps for this subagent yet":t.length>0||n>0?"no rated steps yet":"no finished steps yet";o.innerHTML=`<text x="${(r/2).toFixed(1)}" y="${(a/2).toFixed(1)}" text-anchor="middle" fill="var(--oc-muted)" font-size="11">${y}</text>`;return}c.stepsAxis.hidden=!1;let F=T[0]?.at??e.stepsFrom;c.stepsStart.textContent=F?`start ${Ao(F)}`:"",c.stepsStart.title="the first step on the chart";let h=T.at(-1)?.at??null,x=et===0,q=Ut(e.recording,e.generatedAt);c.stepsNow.textContent=x&&!q?`now ${Ao(Date.now())}`:`last ${Ao(h)}`,c.stepsNow.title=x&&!q?"the current time":"the newest step on the chart";let D=T.reduce((y,L)=>y+L.tokens,0),W=T.reduce((y,L)=>y+L.ms,0),Z=W>0?D/W*1000:0,Y=T.reduce((y,L)=>Math.max(y,L.tps),0),B=xn(Y),J=(r-Ie)/T.length,se=T.length>40?1:4,R=Math.min(24,Math.max(Math.min(1,J),J-se));if(c.stepsAvg.textContent=Z>0?`Avg ${Math.round(Z)} t/s`:"",c.stepsPeak.textContent=Y>0?`Peak ${Math.round(Y)} t/s`:"",P===null)c.stepsHover.hidden=!0,c.stepsHover.textContent="",c.stepsStart.hidden=!1,c.stepsNow.hidden=!1;else c.stepsHover.hidden=!1,c.stepsHover.textContent=Ma(T[P]),c.stepsStart.hidden=!0,c.stepsNow.hidden=!0;mn=T,_n=J;let E=e.steps===hn&&f===po&&I===fo&&r===ho&&a===_o;if(E&&P===un)return;if(E&&jt.length===T.length){let y=(L)=>{let oe=jt[L];if(!oe)return;if(oe.setAttribute("opacity",hi(L,jt.length,P)),L===P)oe.setAttribute("data-role","step-hover");else oe.removeAttribute("data-role")};if(un!==null)y(un);if(P===null)He?.remove(),He=null;else{if(y(P),!He)He=document.createElementNS("http://www.w3.org/2000/svg","rect"),He.setAttribute("y","0"),He.setAttribute("height",String(a)),He.setAttribute("fill","var(--oc-fg)"),He.setAttribute("opacity","0.08"),He.setAttribute("data-role","step-hover-col"),o.insertBefore(He,jt[0]??null);He.setAttribute("x",(Ie+P*J).toFixed(1)),He.setAttribute("width",J.toFixed(1))}un=P;return}hn=e.steps,po=f,fo=I,ho=r,_o=a,un=P;let k=[xi(B,r,a,s)];if(P!==null)k.push(`<rect x="${(Ie+P*J).toFixed(1)}" y="0" width="${J.toFixed(1)}" height="${a}" fill="var(--oc-fg)" opacity="0.08" data-role="step-hover-col" />`);if(T.forEach((y,L)=>{let oe=a-2*s,Q=Math.max(1.5,cn(y.tps,B)*oe),Ee=Ie+L*J+(J-R)/2,ee=L===P?' data-role="step-hover"':"";k.push(`<g data-bar="step" opacity="${hi(L,T.length,P)}"${ee}>${Ia(y,Ee,R,a-s,oe,Q)}</g>`)}),Z>0){let y=a-s-cn(Z,B)*(a-s*2);k.push(`<line data-role="step-avg" x1="${Ie}" y1="${y.toFixed(1)}" x2="${r}" y2="${y.toFixed(1)}" stroke="var(--g-ref-avg)" stroke-width="1" stroke-dasharray="4 3" opacity="0.75" />`)}if(Y>0){let y=a-s-cn(Y,B)*(a-s*2);k.push(`<line data-role="step-peak" x1="${Ie}" y1="${y.toFixed(1)}" x2="${r}" y2="${y.toFixed(1)}" stroke="var(--g-ref-peak)" stroke-width="1" stroke-dasharray="4 3" opacity="0.75" />`)}o.innerHTML=k.join(""),jt=[...o.querySelectorAll('[data-bar="step"]')],He=o.querySelector('rect[data-role="step-hover-col"]')}var wa={tool:"tool","waiting-permission":"permission","waiting-question":"question"};function Ua(e){if(e.status==="streaming")return e.tps>=1?`${Math.round(e.tps)} t/s`:"thinking";return wa[e.status]??""}var Ot=new Map;function Na(){let e=c.subsDetail;e.hidden=!1,e.style.maxHeight="0px",e.style.opacity="0",requestAnimationFrame(()=>{e.style.maxHeight=`${e.scrollHeight}px`,e.style.opacity="1"}),setTimeout(()=>{if(!ft)return;e.style.maxHeight="none"},240)}function Ri(){let e=c.subsDetail;if(e.hidden)return;e.style.maxHeight=`${e.scrollHeight}px`,e.style.opacity="1",requestAnimationFrame(()=>{e.style.maxHeight="0px",e.style.opacity="0"}),setTimeout(()=>{if(ft)return;e.hidden=!0,e.style.maxHeight="",e.style.opacity=""},220)}function yi(e){let t=Array.isArray(e?.models)?e.models:[];if(t.length<2){c.models.hidden=!0;return}c.models.hidden=!1,c.modelsMeta.textContent=`${t.length} models`;let n=[];for(let o of t){let r=b("div","model-row"),a=b("span","model-name",o.name||o.model||"model");a.title=`${o.provider}/${o.model}`;let s=b("span","model-value",`$${(o.apiValue??0).toFixed(2)}`),l=b("span","model-meta"),u=o.drift?` · drift ${(o.drift*100).toFixed(1)}%`:"";l.textContent=`${pe(o.consumed??0)} tok · billed ${Tn(o.billed??0)}${u}`,r.append(a,s,l),n.push(r)}c.modelsList.replaceChildren(...n)}function Ds(e,t=0){let n=Array.isArray(e)?e:[];if(!ft||n.length===0){if(!ft&&c.subsDetail.hidden)c.subsDetailList.replaceChildren(),c.subsDetailMeta.textContent="",zt="";return}c.subsDetail.hidden=!1,c.subsDetailMeta.textContent=`${Math.max(n.length,t)} in this tree`;let o=n.map((u)=>`${u.id}:${u.steps}:${u.lastAt}:${u.cost}:${u.status}:${u.consumed}`).join("|");if(o===zt)return;zt=o;let r=Date.now(),a=[],s=c.subsDetailList.contains(document.activeElement)?document.activeElement.dataset.member:null,l=null;for(let u of n){let p=b("div","sub-detail");if(p.dataset.member=u.id,Ce===u.id)p.dataset.selected="true";if(p.setAttribute("role","button"),p.tabIndex=0,p.setAttribute("aria-pressed",Ce===u.id?"true":"false"),s===u.id)l=p;let f=()=>{if(Ce=Ce===u.id?null:u.id,Ce)c.history.open=!0;if(zt="",H)Ds(H.subagents?.members??[]),ut(H)};p.addEventListener("click",f),p.addEventListener("keydown",(h)=>{if(h.key!=="Enter"&&h.key!==" ")return;h.preventDefault(),f()});let A=b("div","sub-detail-head"),g=b("i","dot");g.dataset.state=xs(u.status);let S=b("span","sub-detail-title",u.title||u.id||"subagent");S.title=u.title||u.id||"";let T=u.lastAt?an(r-u.lastAt):"",I=b("span","sub-detail-when",!u.lastAt?"never":T?`${T} ago`:"just now");A.append(g,S,I);let P=b("div","sub-detail-stats"),F=u.steps>0?` · ${u.steps} step${u.steps===1?"":"s"}`:"";P.textContent=`${pe(u.consumed??0)} tokens · ${u.cost>0?Tn(u.cost):"$0"} billed · avg ${Math.round(u.avgTps??0)} t/s · peak ${Math.round(u.peakTps??0)} t/s${F}`,p.append(A,P),a.push(p)}c.subsDetailList.replaceChildren(...a),l?.focus()}function vi(e,t,n){if(c.legend.hidden=n===0,e.length===0){let s=Ot.size;for(let[l,u]of Ot)_i(l,u.node),Ot.delete(l);if(c.subsMore?.parentNode)c.subsMore.remove();if(!s)c.subsBlock.hidden=!0;else setTimeout(()=>{if(Ot.size===0)c.subsBlock.hidden=!0},160);return}c.subsBlock.hidden=!1,c.subsMeta.textContent=t<n?`${t} running · ${n} total`:`${t} running`;let o=e.slice(0,6),r=new Set(o.map((s)=>s.id));for(let[s,l]of Ot){if(r.has(s))continue;_i(s,l.node),Ot.delete(s)}for(let s of o){let l=c.subsList.querySelector(`[data-sub="${s.id}"]`),u=Ot.get(s.id);if(u&&u.node!==l)u=void 0,Ot.delete(s.id);if(l&&!u)l.remove();if(!u){let p=b("div","sub-row");p.dataset.sub=s.id;let f=b("i","dot"),A=b("span","sub-title"),g=b("span","sub-rate");p.append(f,A,g),u={dot:f,node:p,rate:g,title:A},Ot.set(s.id,u),p.classList.add("sub-in"),p.addEventListener("animationend",()=>p.classList.remove("sub-in"),{once:!0}),setTimeout(()=>p.classList.remove("sub-in"),220)}u.dot.dataset.state=xs(s.status),u.title.textContent=s.title||"subagent",u.title.title=s.title||s.id||"",u.rate.textContent=Ua(s),c.subsList.append(u.node)}let a=t>o.length?`+${t-o.length} more`:"";if(a){if(!c.subsMore)c.subsMore=b("div","sub-more");c.subsMore.textContent=a,c.subsList.append(c.subsMore)}else if(c.subsMore?.parentNode)c.subsMore.remove()}function _i(e,t){if(t.dataset.leaving===e)return;t.dataset.leaving=e,t.classList.add("sub-out");let n=()=>t.remove();t.addEventListener("animationend",n,{once:!0}),setTimeout(n,200)}function ki(){if(bo?.dispose(),bo=null,Yt)Yt.textContent=""}function xo(e,t,n,o){if(bo)return;bo=e==="empty"?gs(Yt,{title:n,body:o}):As(Yt,{tone:t,title:n,body:o})}function La(e){if(!wn&&e>fn)ot=Dt;if(!Un&&!dt&&e>Lt){if(ct=0,et>0)et=0,hn=null}if(ft&&e>Ns&&!c.subsDetail.matches(":hover")&&!c.subsDetail.contains(document.activeElement))ft=!1,zt="",Ri()}function $t(){if(Sn!==null||!H||c.app.hidden||document.hidden)return;let e=c.output.open&&(nt!==ot||yo&&!Te.matches),t=c.history.open&&Math.abs(st-(ct||at))>0.5;if(!e&&!t){Nn=0;return}Sn=requestAnimationFrame($a)}function $a(e){if(Sn=null,!H||c.app.hidden||document.hidden)return;let t=Nn?Math.min(200,e-Nn):16;Nn=e;let n=Te.matches?1:1-Math.exp(-t/_a);if(c.output.open&&nt!==ot){if(nt+=(ot-nt)*n,Math.abs(ot-nt)<40)nt=ot;xt(H)}else if(c.output.open&&yo&&!Te.matches)xt(H);let o=ct||at;if(c.history.open&&Math.abs(st-o)>0.5){if(st+=(o-st)*n,Math.abs(st-o)<0.5)st=o;ut(H)}$t()}function ko(e){if(!c)return;if(e.ok===!1){c.app.hidden=!0,Jt(),xo("banner","warning","Gauge cannot read this session",e.error||"OpenCode access is not available.");return}ki(),c.app.hidden=!1;let t=c.face.render(e);if(!qe&&e.cost?.rates?.model)qe=e.cost.rates.model;c.model.textContent=e.gauge?.chatModel?.name||qe;let n=(e.live?.charsPerSecond??0)<5,o=lo(e.stream),r=e.subagents??{count:0,running:0,loading:0,streaming:0,tool:0,active:[]},a=Array.isArray(r.active)?r.active:[],s=r.running??a.length,l=r.loading??0,u=r.partial??0,p=Boolean(e.historyPartial);if(c.statusLabel.textContent=o||(e.gauge?.prompt&&n?"working":Ls[e.status]??Ls.idle),!o&&e.turn?.active&&e.turn.startedAt){let Z=an(Si(e)-e.turn.startedAt);if(Z)c.statusLabel.textContent+=` · ${Z}`}yo=!o&&e.status==="streaming"&&!n,c.tpsSub.textContent=e.status==="streaming"?n?e.live?.subagent?"a subagent is thinking · nothing streamed in the last 3 s":"thinking · nothing streamed in the last 3 s":e.live?.subagent?`${r.streaming>1?`${r.streaming} subagents are`:"a subagent is"} generating · ~${pe(e.live?.charsPerSecond??0)} chars/s`:`last 3 s · ~${pe(e.live?.charsPerSecond??0)} chars/s`:e.status==="tool"?e.live?.subagent?"a subagent is running a tool · the model is not streaming":"a tool is running · the model is not streaming":e.status==="waiting-permission"?"paused on a permission request":e.status==="waiting-question"?"paused on a question":e.loading?"reading this session’s history":"";let f=Array.isArray(r.members)?r.members:[];if(Ce&&!f.some((Z)=>Z.id===Ce))Ce=null;La(performance.now()),xt(e),ut(e),$t(),c.app.removeAttribute("data-still"),vi(a,s,r.count??0);let A=Math.max(f.length,r.count??0);c.subsToggle.hidden=A===0,c.subsToggle.textContent=`${A} subagent${A===1?"":"s"}`,c.subsToggle.dataset.filtered=Ce?"true":"false",c.subsToggle.title=Ce?"the step chart is filtered to one subagent; open the list to change it":"every subagent session in this tree",Ds(f,r.count??0);let g=e.live?.lastStep,S=Number.isFinite(e.turn?.tokens)?e.turn.tokens:null,T=S===null?"":` · ${pe(S)} tok`,I=g?.sub?" · subagent":(e.subagents?.count??0)>0?" · main":"",P=typeof e.cost?.lastTurn==="number"?` · ${e.cost.turnLowerBound?"≥ ":""}${Tn(e.cost.lastTurn)} at list`:"",F=e.gauge?.engineTps;if(F>0||Number.isFinite(g?.tps))c.lastRate.textContent=F>0?`engine ${F.toFixed(1)} t/s`:`last ${Math.round(g.tps)} t/s`,c.lastRest.textContent=` · ${wt(g?.ms)}${T}${I}${P}`;else c.lastRate.textContent="",c.lastRest.textContent=g?`last step ${wt(g.ms)}${T} · too short to rate${I}${P}`:"no finished step yet";if(Rn(In,e),t&&pn&&!Te.matches&&!document.hidden){if(Jt(),c.history.open){let Z=e.steps?.findLast((Y)=>Y.tps>0&&!Y.aborted&&Y.at>pn.stepAt&&Y.at>=(e.turn?.startedAt??0)&&(!Ce||Y.sub===Ce));Ca(Z)}if(c.grid.closest("details").open){let Z=0;for(let[Y,B]of In){if(B.value.firstChild.textContent===pn.values.get(Y))continue;Ln.push(B.value.animate([{color:"var(--g-land-ink)"},{color:"var(--oc-fg)"}],{delay:160+Z++*40,duration:900,easing:"ease-out"}))}}}if(!yn(e)||!pn)pn={stepAt:e.steps?.at(-1)?.at??0,values:new Map([...In].map(([Z,Y])=>[Z,Y.value.firstChild.textContent]))};if(e.gauge?.prompt&&n)c.tpsSub.textContent="reading the prompt · no output streaming";else if(o)c.tpsSub.textContent="live rate unavailable";c.sessionCount.textContent=`${pe(e.totals?.consumed)} tokens`,c.costSummary.textContent=Number.isFinite(e.cost?.billed?.total)?`${it(e.cost.billed.total)} billed`:"",bi(e),yi(e.cost),vo(e);let h=e.totals??{},q=e.status==="streaming"||e.status==="tool"||e.status==="waiting-permission"||e.status==="waiting-question"?"live":h.source==="history"?"from history":"";c.source.textContent=q;let D=e.recording??null,W=!Array.isArray(e.points)||e.points.length===0;c.foot.textContent=e.error?`cannot read history: ${e.error}`:D?.error?`unable to save graph: ${D.error}`:l>0?`reading ${l} subagent histor${l===1?"y":"ies"}`:u>0?`${u} subagent histor${u===1?"y is":"ies are"} partial`:p?"history is partial":D?.state==="unrecorded"&&e.status==="idle"&&W?"no live recording yet · the next turn records automatically":e.stream?.state==="open"?"live from OpenCode events":e.stream?.state==="retrying"?"events reconnecting":e.stream?.state==="off"?"totals update each turn · live rate unavailable":"connecting to OpenCode events"}function Pa(e){c.app.hidden=!0,Jt();let t=e instanceof w?e.code:"",n=e instanceof Error?e.message:String(e);if(t==="NO_SERVICE"||t==="NOT_GRANTED"||t==="SERVICE_FAILED"||t==="DISABLED"){xo("banner","warning","The token service is not running",t==="SERVICE_FAILED"?`The local service stopped: ${n}`:"Open Settings → Extensions → Gauge and allow the local service, then reopen this panel.");return}xo("banner","error","Gauge could not read the session",n)}var Ro=0,Pt=0;function Mi(){if(Pt+=1,So=!1,mo)clearTimeout(mo);mo=null}function Da(){if(Mi(),!pt)return;let e=Pt,t=async()=>{if(e!==Pt||document.hidden)return;if(await Ci(),e!==Pt||!pt)return;let o=H&&(H.status==="streaming"||H.status==="tool")?si:1000,r=Ro>0?Math.min(5000,si*2**Math.min(4,Ro)):o;mo=setTimeout(()=>void t(),r)};t()}async function Ci(){if(!pt||So||document.hidden)return;let e=pt,t=Pt;So=!0;try{let n=await Rt.serviceRequest({method:"GET",path:"/state",query:{session:e,steps:String(Us),model:Ei}});if(t!==Pt)return;let o=JSON.parse(n.body);if(Array.isArray(o.steps))ws=o.steps,Us=o.stepsSeq;else o.steps=ws;o.points=ln(o),o.pointsWide=o.seriesWide?ln(o,"seriesWide"):null,o.pointsLong=o.seriesLong?ln(o,"seriesLong"):null,H=o,mi=performance.now(),Ro=0,ko(o)}catch(n){if(t!==Pt)return;Ro+=1,Pa(n)}finally{if(t===Pt)So=!1}}Rt.onReady((e)=>{if(ds(e,document.documentElement),document.documentElement.dataset.pointer=e.device?.pointer??"",document.documentElement.dataset.device=e.device?.formFactor??"",!Is){Is=!0,document.head.append(b("style","",co)),c=ma(),In=ao(c.grid),c.output.addEventListener("toggle",()=>{if(H)xt(H);$t()}),c.history.addEventListener("toggle",()=>{if(H)ut(H);$t()});let t=new ResizeObserver(()=>{if(H)xt(H),ut(H)});t.observe(c.live),t.observe(c.stepsChart);let n=(a)=>{let s=c.live.getScreenCTM();if(!s)return;let l=new DOMPoint(a.clientX,a.clientY).matrixTransform(s.inverse());if(qt=l.x>=Ie?l.x:null,En=l.y,H)xt(H)};c.live.addEventListener("pointermove",(a)=>{if(a.pointerType!=="touch")n(a)}),c.live.addEventListener("click",n),c.liveRange.addEventListener("click",()=>{ot=ot<300000?300000:ot<vs?vs:Dt,fn=1/0,qt=En=null,$t()}),c.stepRange.addEventListener("click",()=>{if(ct=ct?0:Math.min(To,at),et=0,tt=null,Lt=1/0,H)ut(H);$t()}),c.live.addEventListener("wheel",(a)=>{if(!H)return;a.preventDefault(),wn=!0;let s=a.deltaY>0?ri:1/ri;ot=Math.min(vs,Math.max(Dt,ot*s)),fn=performance.now()+Kt(),$t()},{passive:!1}),c.live.addEventListener("pointerenter",(a)=>{if(a.pointerType!=="touch")wn=!0}),c.live.addEventListener("pointerleave",(a)=>{if(a.pointerType==="touch")return;if(wn=!1,fn!==1/0)fn=performance.now()+Kt();if(qt=En=null,H)xt(H)}),c.stepsChart.addEventListener("wheel",(a)=>{if(!H)return;a.preventDefault(),Un=!0;let s=Math.min(To,at||To),l=ct>0?ct:at||s,u=a.deltaY<0?Math.max(s,l*0.8):Math.min(at||s,l*1.25);ct=u>=(at||s)-0.5?0:u,Lt=performance.now()+Kt(),$t()},{passive:!1}),c.stepsChart.addEventListener("pointerenter",(a)=>{if(a.pointerType!=="touch")Un=!0}),c.stepsChart.addEventListener("pointerleave",(a)=>{if(a.pointerType==="touch")return;if(Un=!1,Lt!==1/0)Lt=performance.now()+Kt()}),c.subsDetail.addEventListener("focusin",()=>{Ns=performance.now()+Kt()}),c.subsToggle.addEventListener("click",()=>{if(ft=!ft,zt="",Ns=performance.now()+Kt(),H)Ds(H.subagents?.members??[]);if(ft)Na();else Ri()}),c.footCopy.addEventListener("click",async()=>{if(!H)return;let a=ka(H);try{if(typeof Rt.writeClipboard==="function")await Rt.writeClipboard(a);else await navigator.clipboard.writeText(a);fi(c.footCopy,"copied")}catch(s){c.footCopy.title=String(s?.message??s),fi(c.footCopy,"copy failed")}}),c.budgetChip.setAttribute("aria-expanded","false"),Rt.storage.get($s).then((a)=>{if(ge=Aa(a),$n=!0,c.budgetChip.disabled=!1,H)ko(H);else vo(null)}).catch((a)=>{c.budgetChip.title=`budget unavailable: ${a?.message??a}`,console.warn("gauge: could not read the budget",a)}),c.budgetChip.addEventListener("click",()=>{if(c.budgetForm.hidden)ba();else Oi()}),c.footCeiling.addEventListener("click",()=>{if(go=go==="session"?"turn":"session",c.footCeiling.textContent=go==="turn"?"turn peak":"tree peak",H)xt(H)});let o=(a)=>{if(mn.length===0||!(_n>0))return;let s=a.clientX-c.stepsChart.getBoundingClientRect().left,l=s<Ie?null:Math.min(mn.length-1,Math.floor((s-Ie)/_n));if(l===tt)return;if(tt=l,H)ut(H)};c.stepsChart.addEventListener("pointerleave",(a)=>{if(a.pointerType==="touch")return;if(tt===null)return;if(tt=null,H)ut(H)}),c.stepsChart.addEventListener("pointerdown",(a)=>{if(!H||mn.length===0||!(_n>0))return;dt={pan:et,x:a.clientX,slot:_n},o(a),c.stepsChart.setPointerCapture?.(a.pointerId)}),c.stepsChart.addEventListener("pointermove",(a)=>{let s=dt?a.clientX-dt.x:0;if(!dt||st>=at||Math.abs(s)<5){if(a.pointerType!=="touch")o(a);return}let l=s/dt.slot;et=Math.max(0,dt.pan+l),tt=null,ut(H)});let r=()=>{if(!dt)return;if(dt=null,Lt!==1/0)Lt=performance.now()+Kt()};if(c.stepsChart.addEventListener("pointerup",r),c.stepsChart.addEventListener("pointercancel",r),c.footClock){let a=Intl.DateTimeFormat().resolvedOptions().timeZone;c.footClock.title=a?`your time · ${a}`:"your time";let s=()=>{if(c&&!document.hidden)c.footClock.textContent=gi()};s(),setInterval(s,1000)}}c.app.dataset.surface=e.surface,Jt(),c.face.configure(e)});Rt.onSession((e)=>{if(!Is)return;let t=e?.model;Ei=typeof t==="string"?t:"",Oo=typeof e?.title==="string"?e.title:"",qe=typeof t==="string"?t.replace(/^.*\//,""):typeof t?.name==="string"?t.name:"";let n=e?.id??null;if(n===pt&&(n||Yt.childNodes.length))return;c.face.reset(),Jt(),pn=null,c.app.setAttribute("data-still","");for(let o of c.app.querySelectorAll(".rail-section"))o.open=Boolean(n)&&(o.hasAttribute("data-default-open")||c.app.dataset.surface==="page"&&o.matches(".cost"));if(c.model.textContent=qe,c.model.title=Oo,yo=!1,c.lastRate.textContent="",c.lastRest.textContent="no finished step yet",ws=[],Us=-1,nt=Dt,ot=Dt,ct=0,st=0,at=0,et=0,dt=null,Ce=null,ft=!1,zt="",c.subsDetail.hidden=!0,c.subsDetail.style.maxHeight="",c.subsDetail.style.opacity="",c.subsDetailList.replaceChildren(),c.subsDetailMeta.textContent="",c.subsToggle.hidden=!0,hn=null,tt=null,wn=Un=!1,fn=Lt=0,qt=null,En=null,pt=n,H=null,ki(),Rn(In,{}),c.sessionCount.textContent="",c.costSummary.textContent="",bi({}),yi({}),$n=!0,vo(null),c.statusLabel.textContent=Ls.idle,c.tpsSub.textContent="",vi([],0,0),ut({steps:[],stepsKnown:0}),xt({points:[],rates:{avg:0,peak:0}}),c.source.textContent="",c.foot.textContent="",!pt){c.app.style.display="none",Mi(),xo("empty","neutral","No session open","Open a chat and this panel follows it.");return}c.app.style.display="",Da()});document.addEventListener("visibilitychange",()=>{if(document.hidden){if(Sn!==null)cancelAnimationFrame(Sn);Sn=null,Nn=0,Jt()}else Ci()});Te.addEventListener("change",()=>{if(Te.matches)Jt();if(H)ko(H)});})();
