(()=>{var G="openchamber.sdk",D=1;var Do=`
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
`;function $n(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let r=new WeakMap;e.addEventListener("scroll",(n)=>{let i=n.target===e?t:n.target;if(!(i instanceof Element))return;if(!i.hasAttribute("data-oc-scrolling"))i.setAttribute("data-oc-scrolling","");let l=r.get(i);if(l!==void 0)clearTimeout(l);r.set(i,setTimeout(()=>{r.delete(i),i.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var ps=`(${$n.toString()})(document);`;var $o=128,Ho=65536;var so=128;var io=65536;var Xo=8000,Vo=192000,Fo=120000;var Hn=(e)=>{let t=[],r=0,n=0;return{push:(i)=>{t.push(i),n+=i.length;while(n-r>e&&t.length>1){let l=t.shift();n-=l?.length??0,r=0}},pull:(i)=>{let l=0;while(l<i.length&&t.length>0){let a=t[0],d=Math.min(i.length-l,a.length-r);if(i.set(a.subarray(r,r+d),l),l+=d,r+=d,r>=a.length)t.shift(),n-=a.length,r=0}i.fill(0,l)},clear:()=>{t.length=0,r=0,n=0},get size(){return n-r}}};var Bn=/^[a-z][a-z0-9-]{0,39}$/;var Xn=(e)=>Object(e)===e&&!Array.isArray(e),Bo=(e,t)=>Object.keys(e).every((r)=>t.includes(r)),Vn=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Fn=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Wn=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let r of e){if(!Xn(r)||!Bn.test(r.id)||!Vn(r.label))return!1;if(r.disabled!==void 0&&r.disabled!==!0&&r.disabled!==!1)return!1;if(t.has(r.id))return!1;if(t.add(r.id),r.kind==="button"){if(!Bo(r,["kind","id","label","disabled"]))return!1;continue}if(r.kind!=="select"||!Bo(r,["kind","id","label","value","options","disabled"]))return!1;if(!Fn(r.value)||!Array.isArray(r.options)||r.options.length<1||r.options.length>16)return!1;let n=new Set;for(let i of r.options){if(!Xn(i)||!Bo(i,["value","label"])||!Fn(i.value)||!Vn(i.label)||n.has(i.value))return!1;n.add(i.value)}if(!n.has(r.value))return!1}return!0};var Kn=["{id}","{segment}","{segments+}"];var ui=new Set(Kn);var zn=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var hi=new Set(zn);var ao=20000000,co=256;var Wo=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,jn=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let r=0;r<e.bytes.byteLength;r+=1)if(e.bytes[r]!==t.bytes[r])return!1;return!0};var Yn=/^[A-Za-z0-9_-]{1,80}$/;var Jn=["left","right","top","bottom"];var Qn=(e,t=0,r={remaining:16000})=>{if(--r.remaining<0||t>=32)return!1;if(e===null)return!0;let n=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let i of n)if(!Qn(i,t+1,r))return!1;return!0},Ko=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(Ko);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(Ko)}return String(e)===e||Number.isFinite(e)},zo=(e)=>{try{if(String(e.id)!==e.id||!Yn.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Jn.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Qn(e.data)||!Ko(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var qn=/^[0-9a-f]{7,64}$/i,Zn=(e)=>qn.test(e),jo=255,er=(e,t,r)=>({openSurface:(n,i)=>e({channel:G,v:D,type:"open-surface",id:t(),payload:i===void 0?{surfaceId:n}:{surfaceId:n,options:i}}),openCommit:(n)=>Zn(n)?e({channel:G,v:D,type:"open-commit",id:t(),payload:{sha:n}}):r("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:n})=>{let i=n.trim();if(!i||i.length>jo)return r(`Base must contain 1 to ${jo} characters.`);return e({channel:G,v:D,type:"open-walkthrough",id:t(),payload:{base:i}})}});var Jo=2000;var or=["file","directory","other","missing"],Qo=(e)=>Boolean(e&&"sessionId"in e),qo=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var lo=500,uo=32000,nr=16000,rr=128,sr=200,po=2000,ir=16000,ar=80,cr=200,lr=16000;var dr=2000;var Zo=20000,_o=1024,Eo=2000000;var fo=64000,ho=8000,en=4000;var tn=960000;var ur=999,pr=1e4,Bt=500,_r=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Er=["stopped","starting","ready","failed"],Os=new Set(_r),fr=(e)=>Os.has(e),hr=(e)=>e&&fr(e)?e:"HOST_REJECTED",vt=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(vt);if(Object(e)===e)return Object.values(e).every(vt);return!1},Sr=(e)=>vt(e)&&JSON.stringify(e).length<=lr,tr=(e)=>e?.trim().slice(0,cr)??"",Rt=(e)=>{let t=e.id.trim().slice(0,rr),r=e.title.trim().slice(0,sr),n=e.url.trim().slice(0,po),i=e.text?.trim().slice(0,ir),l=e.author?.trim().slice(0,ar),a=e.kind==="pull"?"pull":"issue",d={providerId:e.providerId.trim(),id:t,title:r||t,url:n,kind:a};if(i)d.text=i;if(l)d.author=l;if(a==="pull"){let m=tr(e.branches?.head),A=tr(e.branches?.base);if(m&&A)d.branches={head:m,base:A}}if(Sr(e.data))d.data=e.data;return d},on=(e)=>{let t=Rt(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},nn=(e)=>{let t={text:e.text.trim().slice(0,nr)};if(e.send)t.send=!0;return t},rn=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(ur,Math.max(0,Math.round(e)))},sn=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(pr,Math.max(0,Math.ceil(e)))};var wt=(e)=>e.length>0&&e.length<=_o&&!e.includes("\x00")&&!e.includes("\\");var Wt=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>dr)return!1;return!e.split("/").some((r)=>r==="."||r==="..")},Rs=new Set(Er),an=(e)=>Boolean(e&&"status"in e&&Rs.has(String(e.status))&&!("body"in e)),cn=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),ln=(e)=>Boolean(e&&"written"in e&&e.written===!0),dn=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),bs=new Set(or),un=(e)=>Boolean(e&&"kind"in e&&"size"in e&&bs.has(String(e.kind))&&Number.isFinite(e.size)),pn=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),xs=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),Ms=(e)=>Object(e)===e?e:null,Yo=(e)=>String(e)===e&&e.length>0,Is=(e)=>{if(!Yo(e.id))return null;if(e.ok===!0){let t={channel:G,v:D,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&Yo(e.error))return{channel:G,v:D,type:"result",id:e.id,ok:!1,error:e.error,code:hr(Yo(e.code)?e.code:void 0)};return null},_n=(e)=>{let t=Ms(e);if(!t||t.channel!==G||t.v!==D)return null;if(t.type==="result")return Is(t);if(!xs.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var Tr=(e,t,r,n)=>{let i={channel:G,v:D},l=(d)=>d!==void 0&&(!d.trim()||d.length>1024),a=()=>r("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(d)=>{if(l(d.sessionId))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(d.sessionId!==void 0&&!n())return a();return e({...i,type:"session-link",id:t(),payload:{...Rt(d),sessionId:d.sessionId}})},sessionUnlink:({url:d,sessionId:m})=>{if(l(m))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!n())return a();let A=d.trim().slice(0,po);if(!A)return r("BAD_PATH","A link URL is required.");return e({...i,type:"session-unlink",id:t(),payload:{url:A,sessionId:m}})}}};var En=67108864,mr=300000,So=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),gr=(e)=>Boolean(e&&"status"in e&&"bytes"in e&&Number.isInteger(e.status)&&e.bytes instanceof Uint8Array),Ar=(e,t,r,n,i)=>{async function l(a){if(!Wt(a.path))return n();let d=a.responseType==="bytes",m=a.bytes!==void 0||d;if(m&&!i())return r("UNSUPPORTED","This OpenChamber cannot move bytes between a panel and its service.");if(a.bytes!==void 0){if(!(a.bytes instanceof Uint8Array)||a.body!==void 0||a.method==="GET")return r("HOST_REJECTED","Send bytes as a Uint8Array, without a body, on a method other than GET.");if(a.bytes.byteLength>En)return r("FILE_TOO_LARGE",`Bytes are over ${En}.`)}let A={channel:G,v:D,type:"service-request",id:t(),payload:a},f=await(m?e(A,mr):e(A));if(d){if(gr(f))return f}else if(So(f))return f;return r("HOST_REJECTED","Host service request result was empty.")}return l};var Or=(e)=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let r=String(t.mime),n=String(t.dataUrl),i=t.background===null?null:String(t.background);return r===t.mime&&r.length>0&&n===t.dataUrl&&n.startsWith("data:")&&(i===null||i===t.background)}if(t.kind==="symbol"){let r=String(t.symbol),n=t.color===null?null:String(t.color);return r===t.symbol&&r.length>0&&(n===null||n===t.color)}return!1};var Rr=(e,t,r,n)=>{let i={channel:G,v:D},l=async(a)=>{if(a.kind!=="projects")r(a.projectId);let d=await e({...i,type:"workspace-read",id:t(),payload:a});if(!d||!("kind"in d)||!("state"in d)||d.kind!==a.kind)return n("Host did not return workspace data.");return d};return{listProjects:async()=>{let a=await l({kind:"projects"});if(a.kind!=="projects")return n("Expected projects.");return a},getProjectIcon:async(a)=>{r(a);let d=await e({...i,type:"project-icon",id:t(),payload:{projectId:a}});if(!Or(d))return n("Host did not return a project icon.");return d},listWorktrees:async(a)=>{let d=await l({kind:"worktrees",projectId:a});if(d.kind!=="worktrees")return n("Expected worktrees.");return d},listSessions:async(a)=>{let d=await l({kind:"sessions",projectId:a});if(d.kind!=="sessions")return n("Expected sessions.");return d}}};var br=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),ks=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class M extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var xr=()=>Promise.reject(new M("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),To=()=>Promise.reject(new M("BAD_PATH",`File path must be 1 to ${_o} characters without NUL or backslash.`)),mo=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new M("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},L=(e)=>(e.value+=1,`oc-${e.value}`),fn=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new M("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let r=e.acceptSource??((o)=>o===t.parent),n=e.requestTimeoutMs??Zo,i=new Set,l=new Set,a=new Set,d=new Set,m=new Set,A=new Set,f=new Set,U=new Set,v=new Set,_e=new Set,h=new Set,B=new Set,ie=[],Se=null,S=null,te=new Set,oe=new Set,Ee=null,W=null,y=!1,re=new Map,Q=new Map,ae=new Map,q=!1,g={value:0},b=null,fe=null,Me=!1,ue=!1,He=null,Z=null,Xe=(o)=>{if(!o)return null;return{sessionId:o.id,phase:o.busy?"started":"completed"}},N=(o)=>{t.parent.postMessage(o,"*")},ze=()=>{if(q||t.parent===t||B.size===0||b?.features?.lateGenerateResults!==!0)return;N({channel:G,v:D,type:"generate-late-listen"})},se=(o,s)=>{for(let p of o)try{p(s)}catch(T){console.error(T)}},ye=(o)=>{if(!(o instanceof MessageEvent))return;if(!r(o.source))return;let s=_n(o.data);if(!s)return;if(s.type==="workspace"){let T=Q.get(s.payload.subscriptionId);if(T)se([T],s.payload.snapshot);return}if(s.type==="shells"){let T=ae.get(s.payload.subscriptionId);if(T)se([T],s.payload.snapshot);return}if(s.type==="microphone-audio"){Z?.queue.push(s.payload.samples);return}if(s.type==="microphone-ended"){let T=Z;if(!T)return;Z=null,T.release(),se(T.endedListeners,s.payload.reason);return}if(s.type==="ready"){if(b=s.payload,fe=Xe(s.payload.session),se(i,s.payload),se(l,s.payload.directory),se(a,s.payload.session),fe)se(d,fe);if(se(m,s.payload.connection),se(A,s.payload.settings),se(f,s.payload.item),s.payload.block)se(U,s.payload.block);ze();return}if(s.type==="service-event"){se(v,s.payload);return}if(s.type==="generate-late"){if(B.size===0)ie.push(s.payload);else se(B,s.payload);return}if(s.type==="directory"){if(b)b={...b,directory:s.payload.directory};se(l,s.payload.directory);return}if(s.type==="session"){if(b)b={...b,session:s.payload.session};if(!s.payload.session)fe=null;else if(fe?.sessionId!==s.payload.session.id)fe=Xe(s.payload.session);se(a,s.payload.session);return}if(s.type==="session-lifecycle"){fe=s.payload,se(d,s.payload);return}if(s.type==="connection"){if(b)b={...b,connection:s.payload.connection};se(m,s.payload.connection);return}if(s.type==="settings"){if(b)b={...b,settings:s.payload.settings};se(A,s.payload.settings);return}if(s.type==="item"){if(b)b={...b,item:s.payload.item};se(f,s.payload.item);let T=o.ports[0];T?.postMessage(null),T?.close();return}if(s.type==="status-control-event"){se(_e,s.payload);return}if(s.type==="popover-closed"){se(h,s.payload);return}if(s.type==="action"){let T=(K)=>{if(!q)N({channel:G,v:D,type:"action-result",id:s.id,payload:K})},P=S;if(!P){T({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>P(s.payload)).then(()=>T({ok:!0}),(K)=>{let de=(K instanceof Error?K.message:String(K)).trim();T({ok:!1,error:(de||"Action failed.").slice(0,Bt)})});return}if(s.type==="file-open"){let T=s.payload;if(W&&jn(W,T))return;W=T,se(te,s.payload);return}if(s.type==="file-saved"){se(oe,s.payload.version);return}if(s.type==="file-snapshot"){let T=(de)=>{if(!q)N({channel:G,v:D,type:"file-snapshot-result",id:s.id,payload:de})},P=(de)=>T({error:(de.trim()||"Could not read the edited file.").slice(0,Bt)}),K=Ee;if(!K){P("This extension does not edit files.");return}Promise.resolve().then(()=>K(s.payload.purpose)).then((de)=>{if(Wo(de)>ao){P(`The file is over ${ao} ${"bytes"in de?"bytes":"characters"}.`);return}if(de.version.length>co){P(`The snapshot version is over ${co} characters.`);return}T({snapshot:"bytes"in de?{bytes:de.bytes,version:de.version}:{content:de.content,version:de.version}})},(de)=>P(de instanceof Error?de.message:String(de)));return}if(s.type==="resolve"){let T=(K)=>{N({channel:G,v:D,type:"resolve-result",id:s.id,payload:K})},P=Se;if(!P){T({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>P(s.payload)).then((K)=>T({item:K?Rt(K):null}),(K)=>{let de=(K instanceof Error?K.message:String(K)).trim();T({error:(de||"Command failed.").slice(0,Bt)})});return}let p=re.get(s.id);if(!p)return;if(clearTimeout(p.timer),re.delete(s.id),s.ok){p.resolve(s.payload);return}p.reject(new M(s.code,s.error))};t.addEventListener("message",ye),N({channel:G,v:D,type:"hello"});let ce=(o,s=n)=>{if(q||t.parent===t)return Promise.reject(new M("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((p,T)=>{let P=setTimeout(()=>{re.delete(o.id),T(new M("HOST_TIMEOUT","Host did not answer in time."))},s);re.set(o.id,{resolve:p,reject:T,timer:P}),N(o)})},ee=(o)=>ce(o).then(()=>{return}),E={channel:G,v:D},C=(o)=>{if(!q&&t.parent!==t)N(o)},I=()=>C({...E,type:"file-save"}),Ce=()=>{if(!q&&t.parent!==t)N({...E,type:"microphone-close",id:L(g)})},Te=async()=>{if(Z)throw new M("HOST_REJECTED","The microphone is already open in this frame.");if(b?.features?.microphone!==!0)throw new M("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let o=globalThis.AudioContext;if(typeof o!=="function")throw new M("UNSUPPORTED","This frame has no Web Audio.");let s=new o;if(s.sampleRate<Xo||s.sampleRate>Vo)throw s.close().catch(()=>{return}),new M("UNSUPPORTED",`Audio at ${s.sampleRate} Hz is not supported.`);let p=s.state==="suspended"?s.resume().catch(()=>{return}):void 0,T=Hn(Math.round(s.sampleRate/4)),P=s.createScriptProcessor(1024,1,1);P.onaudioprocess=(Re)=>T.pull(Re.outputBuffer.getChannelData(0));let K=s.createMediaStreamDestination();P.connect(K);let de=new Set,nt={queue:T,endedListeners:de,release:()=>{P.onaudioprocess=null,P.disconnect(),T.clear();for(let Re of K.stream.getTracks())Re.stop();s.close().catch(()=>{return})}};Z=nt;try{let Re=await ce({...E,type:"microphone-open",id:L(g),payload:{sampleRate:s.sampleRate}},Fo);if(!Re||!("opened"in Re)||Re.opened!==!0)throw new M("HOST_REJECTED","Host did not open the microphone.");if(await p,Z!==nt)throw new M("DISCONNECTED","The microphone closed while it was opening.")}catch(Re){if(Z===nt)Z=null;throw nt.release(),Ce(),Re}return{stream:K.stream,close:()=>{if(Z!==nt)return;Z=null,nt.release(),Ce()},onEnded:(Re)=>(de.add(Re),()=>{de.delete(Re)})}},Ie=(o)=>{if(!br(o)||!ks(o))return;o.preventDefault(),I()},le=(o)=>{if(!br(o)||o.key!=="Escape"||b?.surface!=="popover"||!b.popover)return;o.preventDefault(),Y(b.popover.id,"escape").catch(()=>{return})},Oe=()=>{let o=b?.surface==="popover"?b.popover:void 0;if(!o)return;let s=Me||ue;if(He===s)return;He=s,ve(o.id,s).catch(()=>{return})},ne=()=>{if(b?.surface!=="popover"||Me)return;Me=!0,Oe()},Ue=(o)=>{if(b?.surface!=="popover"||o.relatedTarget!==null||!Me)return;Me=!1,Oe()},Ve=()=>{if(b?.surface!=="popover"||ue)return;ue=!0,Oe()},je=()=>{if(b?.surface!=="popover"||!ue)return;ue=!1,Oe()},me=(o,s=1024)=>{if(!o.trim()||o.length>s)throw new M("HOST_REJECTED",`Identity must contain 1 to ${s} characters.`)},Ne=async(o,s)=>{if(o.kind!=="projects")me(o.projectId);let p=L(g);Q.set(p,s);try{await ee({...E,type:"workspace-subscribe",id:L(g),payload:{subscriptionId:p,query:o}})}catch(T){if(Q.delete(p),!q)N({...E,type:"workspace-unsubscribe",id:L(g),payload:{subscriptionId:p}});throw T}return()=>{if(!Q.delete(p)||q)return;N({...E,type:"workspace-unsubscribe",id:L(g),payload:{subscriptionId:p}})}},z=async(o,s)=>{if(o.kind==="session")me(o.sessionId);if(o.kind==="project")me(o.projectId);let p=L(g);ae.set(p,s);try{await ee({...E,type:"shells-subscribe",id:L(g),payload:{subscriptionId:p,scope:o}})}catch(T){if(ae.delete(p),!q)N({...E,type:"shells-unsubscribe",id:L(g),payload:{subscriptionId:p}});throw T}return()=>{if(!ae.delete(p)||q)return;N({...E,type:"shells-unsubscribe",id:L(g),payload:{subscriptionId:p}})}},j=async(o)=>{if("key"in o&&(o.key.length===0||o.key.length>$o))throw new M("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(o.op==="set"&&!vt(o.value))throw new M("HOST_REJECTED","Storage values must be JSON.");if(o.op==="set"&&new TextEncoder().encode(JSON.stringify(o.value)).length>Ho)throw new M("HOST_REJECTED","Storage value exceeds 64 KiB.");if(o.scope==="device"&&b?.features?.deviceStorage!==!0)throw new M("UNSUPPORTED","This host does not support device storage.");let s=await ce({...E,type:"storage",id:L(g),payload:o});if(!s||!("storage"in s)||s.op!==o.op)throw new M("HOST_REJECTED","Host did not return storage data.");return s},Y=(o,s)=>b?.features?.popovers!==!0&&!(b?.surface==="popover"&&b.popover?.id===o)?Promise.reject(new M("UNSUPPORTED","This host does not support popovers.")):ee({...E,type:"popover-close",id:L(g),payload:s?{id:o,reason:s}:{id:o}}),ve=(o,s)=>b?.features?.popovers!==!0&&!(b?.surface==="popover"&&b.popover?.id===o)?Promise.reject(new M("UNSUPPORTED","This host does not support popovers.")):ee({...E,type:"popover-anchor",id:L(g),payload:{id:o,active:s}});return t.addEventListener("keydown",le,!0),t.addEventListener("pointerover",ne),t.addEventListener("pointermove",ne),t.addEventListener("pointerout",Ue),t.addEventListener("focus",Ve),t.addEventListener("blur",je),{onAction:(o)=>(S=o,()=>{if(S===o)S=null}),...Rr(ce,()=>L(g),me,(o)=>Promise.reject(new M("HOST_REJECTED",o))),onProjects:(o)=>Ne({kind:"projects"},(s)=>{if(s.kind==="projects")o(s)}),onWorktrees:(o,s)=>Ne({kind:"worktrees",projectId:o},(p)=>{if(p.kind==="worktrees")s(p)}),onSessions:(o,s)=>Ne({kind:"sessions",projectId:o},(p)=>{if(p.kind==="sessions")s(p)}),onRunningShells:(o,s)=>z(o,s),readShellOutput:async(o,s)=>{me(o,so);let p=s?.cursor;if(p!==void 0&&(!Number.isInteger(p)||p<0))throw new M("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let T=s?.tailBytes;if(T!==void 0&&(!Number.isInteger(T)||T<1||T>io))throw new M("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${io}.`);let K=await ce({...E,type:"shell-output",id:L(g),payload:{shellId:o,cursor:p,tailBytes:T}});if(!K||typeof K.output!=="string"||!Number.isFinite(K.cursor))throw new M("HOST_REJECTED","Host did not return shell output.");return K},stopShell:async(o)=>{if(me(o,so),(await ce({...E,type:"shell-stop",id:L(g),payload:{shellId:o}}))?.stopped!==!0)throw new M("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(o,s)=>{me(o),await ee({...E,type:"open-session",id:L(g),payload:{sessionId:o,messageId:s?.messageId}})},storage:{get:async(o,s)=>{let p=mo(s),T={op:"get",key:o};if(p)T.scope=p;let P=await j(T);return P.op==="get"&&P.found?P.value:void 0},set:async(o,s,p)=>{let T=mo(p),P={op:"set",key:o,value:s};if(T)P.scope=T;await j(P)},delete:async(o,s)=>{let p=mo(s),T={op:"delete",key:o};if(p)T.scope=p;await j(T)},keys:async(o)=>{let s=mo(o),p={op:"keys"};if(s)p.scope=s;let T=await j(p);if(T.op!=="keys")throw new M("HOST_REJECTED","Expected storage keys.");return T.keys}},onReady:(o)=>{if(i.add(o),b)o(b);return()=>{i.delete(o)}},onDirectory:(o)=>{if(l.add(o),b)o(b.directory);return()=>{l.delete(o)}},onSession:(o)=>{if(a.add(o),b)o(b.session);return()=>{a.delete(o)}},onSessionLifecycle:(o)=>{if(d.add(o),fe)o(fe);return()=>{d.delete(o)}},onConnection:(o)=>{if(m.add(o),b)o(b.connection);return()=>{m.delete(o)}},onSettings:(o)=>{if(A.add(o),b)o(b.settings);return()=>{A.delete(o)}},onItem:(o)=>{if(f.add(o),b)o(b.item);return()=>{f.delete(o)}},onBlock:(o)=>{if(U.add(o),b?.block)o(b.block);return()=>{U.delete(o)}},onServiceEvent:(o)=>(v.add(o),()=>{v.delete(o)}),onStatusControl:(o)=>(_e.add(o),()=>{_e.delete(o)}),onPopoverClosed:(o)=>(h.add(o),()=>{h.delete(o)}),setStatusControls:(o)=>{if(b?.features?.statusControls!==!0)return Promise.reject(new M("UNSUPPORTED","This host does not support status controls."));if(!Wn(o))return Promise.reject(new M("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return ee({...E,type:"status-controls",id:L(g),payload:{controls:o}})},openPopover:(o)=>{if(b?.features?.popovers!==!0)return Promise.reject(new M("UNSUPPORTED","This host does not support popovers."));if(!zo(o))return Promise.reject(new M("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return ee({...E,type:"popover-open",id:L(g),payload:o})},closePopover:Y,setPopoverAnchorActive:ve,onResolve:(o)=>(Se=o,()=>{if(Se===o)Se=null}),toast:(o)=>{let s=o.message.trim();if(!s||s.length>lo)return Promise.reject(new M("HOST_REJECTED",`Toast message must contain 1 to ${lo} characters.`));if(o.copy&&o.copy!==!0&&(!o.copy.text.length||o.copy.text.length>uo))return Promise.reject(new M("HOST_REJECTED",`Toast copy text must contain 1 to ${uo} characters.`));return ee({channel:G,v:D,type:"toast",id:L(g),payload:{...o,message:s}})},openUrl:(o)=>ee({channel:G,v:D,type:"open-url",id:L(g),payload:{url:o}}),...er(ee,()=>L(g),(o)=>Promise.reject(new M("HOST_REJECTED",o))),answerBlock:(o)=>ee({channel:G,v:D,type:"block-answer",id:L(g),payload:{text:o.trim().slice(0,Jo)}}),writeClipboard:(o)=>ee({channel:G,v:D,type:"clipboard-write",id:L(g),payload:{text:o}}),compose:(o)=>ee({channel:G,v:D,type:"compose",id:L(g),payload:o}),attach:(o)=>ee({channel:G,v:D,type:"attach",id:L(g),payload:Rt(o)}),startSession:async(o)=>{if(o.projectId!==void 0)me(o.projectId);let s=o.worktree;if(s&&s!==!0)if(s.kind==="existing")me(s.directory);else{if(s.name!==void 0)me(s.name,200);if(s.baseBranch!==void 0)me(s.baseBranch,200)}let p=await ce({channel:G,v:D,type:"start-session",id:L(g),payload:on(o)},e.requestTimeoutMs??180000);if(!Qo(p))throw new M("HOST_REJECTED","Host did not return a session.");return p},prompt:(o)=>ce({channel:G,v:D,type:"prompt",id:L(g),payload:nn(o)}).then((s)=>{if(!qo(s))throw new M("HOST_REJECTED","Host did not return a prompt result.");return s}),...Tr(ee,()=>L(g),(o,s)=>Promise.reject(new M(o,s)),()=>b?.features?.sessionLinks===!0),close:()=>ee({channel:G,v:D,type:"close",id:L(g)}),oauthStart:()=>ee({channel:G,v:D,type:"oauth-start",id:L(g)}),oauthDisconnect:()=>ee({channel:G,v:D,type:"oauth-disconnect",id:L(g)}),request:(o)=>(Wt(o.path)?ce({channel:G,v:D,type:"request",id:L(g),payload:o}):xr()).then((s)=>{if(!So(s))throw new M("HOST_REJECTED","Host request result was empty.");return s}),serviceRequest:Ar(ce,()=>L(g),(o,s)=>Promise.reject(new M(o,s)),xr,()=>b?.features?.serviceBytes===!0),serviceStatus:()=>ce({channel:G,v:D,type:"service-status",id:L(g)}).then((o)=>{if(!an(o))throw new M("HOST_REJECTED","Host did not return service status.");return o}),readFile:(o)=>(wt(o)?ce({channel:G,v:D,type:"file-read",id:L(g),payload:{path:o}}):To()).then((s)=>{if(!cn(s))throw new M("HOST_REJECTED","Host did not return file content.");return s}),writeFile:(o,s)=>{if(!wt(o))return To();if(s.length>Eo)return Promise.reject(new M("FILE_TOO_LARGE",`Content is over ${Eo} characters.`));return ce({channel:G,v:D,type:"file-write",id:L(g),payload:{path:o,content:s}}).then((p)=>{if(!ln(p))throw new M("HOST_REJECTED","Host did not confirm the write.");return p})},listDir:(o)=>(wt(o)?ce({channel:G,v:D,type:"file-list",id:L(g),payload:{path:o}}):To()).then((s)=>{if(!dn(s))throw new M("HOST_REJECTED","Host did not return directory entries.");return s}),stat:(o)=>(wt(o)?ce({channel:G,v:D,type:"file-stat",id:L(g),payload:{path:o}}):To()).then((s)=>{if(!un(s))throw new M("HOST_REJECTED","Host did not return file status.");return s}),generate:(o)=>{let s=o.prompt.trim(),p=o.system?.trim();if(s.length===0||s.length>fo)return Promise.reject(new M("HOST_REJECTED",`Prompt must be 1 to ${fo} characters.`));if(p!==void 0&&(p.length===0||p.length>ho))return Promise.reject(new M("HOST_REJECTED",`System prompt must be 1 to ${ho} characters.`));let T=o.maxOutputTokens===void 0?void 0:Math.min(en,Math.max(1,Math.floor(o.maxOutputTokens)));if(T!==void 0&&!Number.isFinite(T))return Promise.reject(new M("HOST_REJECTED","maxOutputTokens must be a number."));let P={prompt:s};if(p!==void 0)P.system=p;if(T!==void 0)P.maxOutputTokens=T;return ce({channel:G,v:D,type:"generate",id:L(g),payload:P},e.requestTimeoutMs??tn).then((K)=>{if(!pn(K))throw new M("HOST_REJECTED","Host did not return generated text.");return K})},onLateGenerateResult:(o)=>{B.add(o);for(let s of ie.splice(0))se([o],s);return ze(),()=>{B.delete(o)}},openMicrophone:Te,setBadge:(o)=>ee({channel:G,v:D,type:"badge",id:L(g),payload:{count:rn(o)}}),setHeight:(o)=>ee({channel:G,v:D,type:"resize",id:L(g),payload:{height:sn(o)}}),onFileOpen:(o)=>{if(te.add(o),!y)y=!0,t.addEventListener("keydown",Ie,!0);if(W)o(W);return()=>{te.delete(o)}},onFileSnapshot:(o)=>(Ee=o,()=>{if(Ee===o)Ee=null}),onFileSaved:(o)=>(oe.add(o),()=>{oe.delete(o)}),reportFileChange:(o)=>C({...E,type:"file-change",payload:{dirty:o.dirty,edited:o.edited}}),requestFileSave:I,reportFileUnsupported:()=>C({...E,type:"file-unsupported"}),dispose:()=>{for(let o of Q.keys())N({...E,type:"workspace-unsubscribe",id:L(g),payload:{subscriptionId:o}});Q.clear();for(let o of ae.keys())N({...E,type:"shells-unsubscribe",id:L(g),payload:{subscriptionId:o}});if(ae.clear(),Z)Ce(),Z.release(),Z=null;if(q=!0,Se=null,S=null,Ee=null,te.clear(),oe.clear(),y)t.removeEventListener("keydown",Ie,!0);t.removeEventListener("message",ye),t.removeEventListener("keydown",le,!0),t.removeEventListener("pointerover",ne),t.removeEventListener("pointermove",ne),t.removeEventListener("pointerout",Ue),t.removeEventListener("focus",Ve),t.removeEventListener("blur",je);for(let o of re.values())clearTimeout(o.timer),o.reject(new M("HOST_UNAVAILABLE","Host client was disposed."));re.clear(),i.clear(),l.clear(),a.clear(),d.clear(),m.clear(),A.clear(),f.clear(),U.clear(),v.clear(),_e.clear(),h.clear(),B.clear(),ie.length=0}}};var Mr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Yi=new Set(Mr);var Ir=["none","agent","user"];var Qi=new Set(Ir);var ys=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Cs=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],kr=(e,t)=>{t.style.colorScheme=e.mode;for(let[r,n]of ys)t.style.setProperty(r,e.tokens[n]);for(let[r,n,i]of Cs){let l=e.tokens[i]??"";t.style.setProperty(r,l),t.style.setProperty(n,l)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},hn=(e,t)=>{if(kr(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var vs={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},ge=(e,t)=>`var(--${e}, var(--oc-${vs[e]}, ${t}))`,Et=ge("surface-background","transparent"),Ao=ge("surface-elevated","transparent"),Ut=ge("surface-elevated-foreground","inherit"),Ze=ge("surface-foreground","inherit"),be=ge("surface-muted-foreground","gray"),ws=ge("surface-muted","transparent"),bt=ge("interactive-border","currentColor"),Ye=ge("interactive-hover","transparent"),xt=ge("interactive-active","transparent"),Sn=ge("interactive-selection","transparent"),Tn=ge("interactive-selection-foreground","inherit"),_t=ge("primary","currentColor"),mn=ge("primary-text","inherit"),gn=ge("error-text","inherit"),Us=ge("font-sans","inherit"),An=ge("font-mono","monospace"),wr=ge("radius","9px"),On=`calc(${wr} - 2px)`,yr=`calc(${wr} - 4px)`,xe=(e,t,r="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${r})`,Cr=`background-image: linear-gradient(${Ye}, ${Ye});`,Rn=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,bn="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",vr="box-shadow: var(--oc-sdk-lit);",xn=`inset 0 0.5px 0 0 ${xe(Ze,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Ns=`
:root {
  --oc-sdk-edge: ${xe(Ze,16)};
  --oc-sdk-field-bg: ${Ao};
  --oc-sdk-raised-bg: ${Et};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${xe(Ze,14)};
  --oc-sdk-field-bg: ${xe(Et,50,Ao)};
  --oc-sdk-raised-bg: ${Ao};
  --oc-sdk-field-lift: ${xn};
  --oc-sdk-raised-lift: ${xn};
  --oc-sdk-lit: ${xn};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,go=(e)=>{let t=ge(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${ge(`${e}-text`,"inherit")}; }`},u=(e)=>`calc(${e}rem / 14)`,Ls=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${u(8)}; height: ${u(32)}; padding: 0 ${u(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${u(6)}; height: ${u(28)}; padding: 0 ${u(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${u(4)}; height: ${u(24)}; padding: 0 ${u(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${u(14)}; height: ${u(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${u(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${u(32)}; padding: 0 ${u(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${u(8)} ${u(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${u(34)}; padding-right: ${u(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${u(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${u(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${u(24)}; height: ${u(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${u(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${u(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${u(28)}; padding: 0 ${u(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${u(2)}; min-width: ${u(160)}; max-width: calc(100vw - ${u(16)}); max-height: min(${u(320)}, calc(100vh - ${u(16)})); overflow: auto; padding: ${u(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${u(2)} ${u(2)} ${u(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${u(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${u(8)}; width: 100%; padding: ${u(6)} ${u(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${u(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${u(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${u(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${u(14)}; height: ${u(14)}; margin-top: ${u(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${u(36)}; height: ${u(20)}; --oc-sdk-thumb-travel: ${u(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${u(2)}; left: ${u(2)}; width: ${u(16)}; height: ${u(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${u(2)}; padding: ${u(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${u(6)}; height: ${u(28)}; padding: 0 ${u(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${u(1)} ${u(6)}; font-size: ${u(11)}; font-weight: 500; line-height: ${u(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${u(8)}; width: 100%; padding: ${u(6)} ${u(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${u(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${u(16)} ${u(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${u(4)}; padding: ${u(40)} ${u(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${u(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${u(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${u(16)}; height: ${u(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${u(12)}; height: ${u(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${u(12)}; padding: ${u(8)} ${u(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${u(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${u(8)}; width: 100%; margin: ${u(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${u(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${u(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${u(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${u(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${u(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${u(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${u(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${u(36)}; height: ${u(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${u(44)}; }
  .oc-sdk-check { min-height: ${u(36)}; padding: ${u(8)} 0; }
}
`,Ur=`${Ns}
.oc-sdk { color: ${Ze}; font-family: ${Us}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Cr} }
.oc-sdk-mono { font-family: ${An}; }
.oc-sdk-muted { color: ${be}; }
${go("success")}${go("warning")}${go("error")}${go("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${_t}; --oc-sdk-tone-text: ${mn}; }

.oc-sdk-btn { border-radius: ${On}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${yr}; }
.oc-sdk-btn[data-variant="default"] { color: ${mn}; background: ${xe(_t,10,Et)}; border-color: ${xe(_t,12)}; ${vr} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${xe(_t,16,Et)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${xe(_t,22,Et)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${ws}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${Ye}, ${Ye}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${xt}, ${xt}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Ut}; ${bn} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${Ye}, ${Ye}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${xt}, ${xt}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${Ye}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${xt}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${ge("status-error","red")}; color: ${gn}; background: ${xe("var(--oc-sdk-tone)",7,Et)}; border-color: ${xe("var(--oc-sdk-tone)",12)}; ${vr} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${xe("var(--oc-sdk-tone)",9,Et)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${xe("var(--oc-sdk-tone)",11,Et)}; box-shadow: none; }

.oc-sdk-field-note { color: ${be}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${gn}; }
.oc-sdk-input { border-radius: ${On}; background: var(--oc-sdk-field-bg); color: ${Ut}; ${Rn("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${be}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${Ye}, ${Ye}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Rn(xe(Ze,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Rn(ge("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${An}; }

.oc-sdk-search-icon { color: ${be}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${_t}; }
.oc-sdk-search-clear { border-radius: ${yr}; color: ${be}; }
.oc-sdk-search-clear:hover { background: ${Ye}; color: ${Ze}; }

.oc-sdk-trigger { border-radius: ${On}; background: var(--oc-sdk-raised-bg); color: ${Ut}; ${bn} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${Ye}, ${Ye}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${xt}, ${xt}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${be}; }
.oc-sdk-trigger-chevron { color: ${be}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${Ut}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Ao}; background-clip: padding-box; color: ${Ut}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${Ye}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Sn}; color: ${Tn}; }
.oc-sdk-option-check { color: ${Ze}; }
.oc-sdk-option[data-destructive="true"] { color: ${gn}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${xe(ge("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${be}; }
.oc-sdk-popup-empty { color: ${be}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${bt}; border-radius: 4px; color: ${Ze}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${xe(Ze,60,bt)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${bt}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${Et}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${_t}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Cr} }
.oc-sdk-check-desc { color: ${be}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${xe(Ze,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${be}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${Ze}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Tn}; background: ${Sn}; border-color: ${bt}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Ut}; background: var(--oc-sdk-raised-bg); ${bn} }
.oc-sdk-tab-count { color: ${be}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${xe(Ze,6)}; color: ${be}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${xe("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${Ye}; }
.oc-sdk-row[aria-selected="true"] { background: ${Sn}; color: ${Tn}; }
.oc-sdk-row-lead { font-family: ${An}; color: ${be}; }
.oc-sdk-row-sub { color: ${be}; }
.oc-sdk-row-meta { color: ${be}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${be}; }

.oc-sdk-empty-body { color: ${be}; }

.oc-sdk-spinner { color: ${be}; }
.oc-sdk-spinner-ring { border-color: ${bt}; border-top-color: ${_t}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${xe("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${be}; }

.oc-sdk-separator { color: ${be}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${xe(bt,40)}; }

.oc-sdk-progress-label { color: ${be}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${xe(Ze,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${_t}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${ge("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${ge("success-text","inherit")}; }

.oc-sdk-text a { color: ${mn}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${xe(bt,60)}; }
`,We=`
${Do}
${Ls}
${Ur}`;var Nr=`/* Gauge 3 "Instrument": one flat face for the Work Status strip and the rail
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
`;var Lr=`/* Gauge 3 "Instrument" tokens: the phase colours of the dial, the trace and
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
  /* Light theme: the unlit ticks and the track are marks, not ghosts — but
     marks, not competitors: 3.0-3.5:1 against the page (WCAG non-text), so
     the lit arc keeps the hierarchy. Measured on sampled pixels: 50% ink
     composites to ~3.2:1 on white; 55% overshot at 3.7:1. */
  --g-tick: color-mix(in srgb, var(--oc-fg) 50%, transparent);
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
`;var Lt={zh:{unit:"tok/s",now:"当前",toolRunning:"工具执行中",runningTool:"运行",compactingNow:"正在整理上下文",waitingPermission:"等授权",waitingQuestion:"等回答",connecting:"连接中",reconnecting:"重连中",noService:"需在 设置 → 扩展 里允许本地服务",noAccess:"需在 设置 → 扩展 里允许 Gauge 读取会话",unreachable:"连不上服务端事件流",measured:"实测",estimated:"估计",noReasoning:"无推理数据",lastReply:"上轮",lastStep:"上一步",engineSpeed:"引擎速度",tooShort:"时长不足，无法测速",ended:"已结束",failed:"上轮失败",sessionTotals:"会话用量",facts:"引擎与设备",took:"用时",mostly:"主要是",totalMemory:"总内存",askYou:"等你",read:"读取提示",wait:"等待",write:"生成",tool:"工具",speed:"平均速度",avg:"平均",firstWord:"首字",reading:"读取提示",newTokens:"新 token",compacting:"正在整理上下文",noReplyYet:"尚无回复",render:"渲染",queued:"排队",left:"剩余",model:"模型",cost:"已计费",tokens:"tokens",listValue:"按表价计",noPrice:"无公开价格",unpricedSteps:"无公开价格",olderNotPriced:"更早的步骤未计价",cacheHit:"缓存命中",clock30:"30秒",clock5:"5分钟",clock60:"1小时",clockAria:"生成速度时间轴，点按切换窗口",step:"单步",total:"累计",tree:"子代理",subagent:"子代理",engineHolds:"引擎载有",thisModel:"当前模型",ago:"前",memory:"内存",swap:"交换",pressure:"压力",normal:"正常",warning:"警告",critical:"严重"},en:{unit:"tok/s",now:"now",toolRunning:"running tool",runningTool:"Running",compactingNow:"Compacting",waitingPermission:"waiting for permission",waitingQuestion:"waiting for answer",connecting:"connecting",reconnecting:"reconnecting",noService:"Allow the local service in Settings → Extensions",noAccess:"Allow Gauge to read your sessions in Settings → Extensions",unreachable:"cannot reach the server stream",measured:"measured",estimated:"estimated",noReasoning:"no reasoning data",lastReply:"Last reply",lastStep:"Last step",engineSpeed:"Engine speed",tooShort:"too short to rate",ended:"ended",failed:"last turn failed",sessionTotals:"Session totals",facts:"Engine & machine",took:"Took",mostly:"Mostly",totalMemory:"Total",askYou:"waiting on you",read:"reading",wait:"waiting",write:"writing",tool:"tools",speed:"Average",avg:"avg",firstWord:"First word",reading:"reading prompt",newTokens:"new tokens",compacting:"compacting",noReplyYet:"no reply yet",render:"render",queued:"queued",left:"left",model:"Model",cost:"Billed",tokens:"tokens",listValue:"At list price",noPrice:"no published price",unpricedSteps:"with no published price",olderNotPriced:"older steps not priced",cacheHit:"Cache hit",clock30:"30s",clock5:"5m",clock60:"1h",clockAria:"Generation clock. Tap to change the window",step:"step",total:"total",tree:"Subagents",subagent:"subagent",engineHolds:"Engine holds",thisModel:"this model",ago:"ago",memory:"Memory",swap:"Swap",pressure:"Pressure",normal:"normal",warning:"warning",critical:"critical"}};function Pr(e,t=Lt.en){if(!e||e.state==="open")return"";if(e.state==="retrying")return t.reconnecting;return e.state==="off"?t.unreachable:t.connecting}function Vs(e,t,r,n=160,i=0.4){let l=1-Math.exp(-Math.max(0,r)/n),a=e+(t-e)*l;return Math.abs(t-a)<i?t:a}function Gr(){let e=new Map,t=null,r=null,n=null;return(i,l,a=!1)=>{if(!i.length)return e.clear(),t=r=n=null,[];let d=t===null?0:Math.min(200,Math.max(0,l-t)),m=new Map,A=n,f=i.map((U)=>{let v=Number.isFinite(U.v)?Math.min(1,Math.max(0,U.v)):0,_e=e.get(U.t)??(r!==null&&U.t>r?A??v:v),h=a?v:Vs(_e,v,d,160,0.0001);return m.set(U.t,h),A=h,{t:U.t,v:h}});return e=m,t=l,r=i.at(-1).t,n=f.at(-1).v,f}}function Dr(e,t,r=100){let n=Math.max(1,...t);if(!Number.isFinite(e)||e<=0)return n;if(n>=e)return n;return e+(n-e)*(1-0.94**(Math.max(0,r)/100))}function $r(e,t="series"){let r=e[t];if(!r||!Array.isArray(r.v))return[];let n=t==="seriesWide"?1e4:t==="seriesLong"?1000:250,i=r.step>0?r.step:n,l=Array.isArray(r.d)&&r.d.length===r.v.length?r.d:null;return r.v.map((a,d)=>({t:r.t0+(l?l[d]:d*i),v:a}))}function Hr(e){let t=Array.isArray(e)?e:[],r=t.length;if(r<2)return[];let n=[],i=[];for(let a=0;a<r-1;a+=1)n[a]=t[a+1].x-t[a].x,i[a]=(t[a+1].y-t[a].y)/n[a];let l=Array(r);l[0]=i[0],l[r-1]=i[r-2];for(let a=1;a<r-1;a+=1)l[a]=i[a-1]*i[a]<=0?0:(i[a-1]+i[a])/2;for(let a=0;a<r-1;a+=1)if(i[a]===0)l[a]=0,l[a+1]=0;else{let d=l[a]/i[a],m=l[a+1]/i[a],A=d*d+m*m;if(A>9){let f=3/Math.sqrt(A);l[a]=f*d*i[a],l[a+1]=f*m*i[a]}}return t.slice(0,-1).map((a,d)=>({c1x:a.x+n[d]/3,c1y:a.y+l[d]*n[d]/3,c2x:t[d+1].x-n[d]/3,c2y:t[d+1].y-l[d+1]*n[d]/3,x:t[d+1].x,y:t[d+1].y}))}var Ae=window.matchMedia("(prefers-reduced-motion: reduce)"),In=(e)=>Boolean(e?.turn?.active||e?.status==="streaming"||e?.status==="tool");function zt(e,t){return e?.state==="saved"&&e.endedAt>0&&t-e.endedAt>=60000?e.endedAt:null}var he=(e,t,r)=>{let n=document.createElement(e);if(t)n.className=t;if(r!==void 0)n.textContent=r;return n};var Fs="cubic-bezier(.16, 1, .3, 1)",kn="cubic-bezier(.4, 0, 1, 1)";var Bs=(e)=>e<=0.0031308?12.92*e:1.055*e**0.4166666666666667-0.055,Ws=(e)=>e<=0.04045?e/12.92:((e+0.055)/1.055)**2.4;function Xr([e,t,r]){let[n,i,l]=[e,t,r].map((v)=>Ws(v/255)),a=Math.cbrt(0.4122214708*n+0.5363325363*i+0.0514459929*l),d=Math.cbrt(0.2119034982*n+0.6806995451*i+0.1073969566*l),m=Math.cbrt(0.0883024619*n+0.2817188376*i+0.6299787005*l),A=0.2104542553*a+0.793617785*d-0.0040720468*m,f=1.9779984951*a-2.428592205*d+0.4505937099*m,U=0.0259040371*a+0.7827717662*d-0.808675766*m;return[A,Math.hypot(f,U),(Math.atan2(U,f)*180/Math.PI+360)%360]}function Vr([e,t,r]){let n=r*Math.PI/180,i=t*Math.cos(n),l=t*Math.sin(n),a=(e+0.3963377774*i+0.2158037573*l)**3,d=(e-0.1055613458*i-0.0638541728*l)**3,m=(e-0.0894841775*i-1.291485548*l)**3,A=(f)=>Math.round(255*Math.min(1,Math.max(0,Bs(f))));return[A(4.0767416621*a-3.3077115913*d+0.2309699292*m),A(-1.2684380046*a+2.6097574011*d-0.3413193965*m),A(-0.0041960863*a-0.7034186147*d+1.707614701*m)]}function Mo(e,t,r){let[n,i,l]=Xr(e),[a,d,m]=Xr(t);if(i<0.0001&&d<0.0001)return Vr([n+(a-n)*r,0,l]);let A=m-l;if(A>180)A-=360;else if(A<-180)A+=360;return Vr([n+(a-n)*r,i+(d-i)*r,l+A*r])}function Fr(e,t,{move:r=!0,direction:n=1,stagger:i=0,all:l=!1}={}){let a=e.textContent;if(a===t&&!l)return;let d=[...a],m=[...t],A=d.length-m.length,f=m.map((U,v)=>{let _e=he("span","d");_e.append(he("span","g",U));let h=d[v+A]??"";if(!r||!l&&h===U)return _e;if(_e.style.setProperty("--i",String(v)),_e.style.setProperty("--dir",String(n)),_e.style.setProperty("--stagger",`${i}ms`),h&&h!==U)_e.dataset.was=h;_e.classList.add("roll");let B=(ie)=>{if(ie.animationName!=="roll-in")return;_e.removeEventListener("animationend",B),_e.classList.remove("roll"),delete _e.dataset.was};return _e.addEventListener("animationend",B),_e});e.replaceChildren(...f)}var Io=(e,{delay:t=0,distance:r=6,duration:n=460}={})=>e.animate([{opacity:0,transform:`translateY(${r}px)`},{opacity:1,transform:"none"}],{duration:n,delay:t,easing:Fs,fill:"backwards"});var Br=(e=0)=>({pos:e,vel:0,acc:0});function yn(e,t,r){e.acc+=Math.min(0.05,Math.max(0,r));while(e.acc>=0.004166666666666667)e.vel+=((t-e.pos)*196-e.vel*15.4)*0.004166666666666667,e.pos+=e.vel*0.004166666666666667,e.acc-=0.004166666666666667}var Cn=(e,t)=>Math.abs(e.pos-t)<=0.001&&Math.abs(e.vel)<=0.001;function ht(e,t){e.pos=t,e.vel=0,e.acc=0}var Ks={width:92,height:54,cx:41.5,cy:48,radius:40.5,ticks:25,stroke:2,inner:0.77,quarter:0.68,needle:0.71,tail:0.15,base:4,hub:4.8,orbit:0},zs={width:270,height:150,cx:135,cy:138,radius:117,ticks:61,stroke:2,inner:0.86,quarter:0.79,needle:0.77,tail:0.13,base:7,hub:8,orbit:9};function jt(e){let t=e.ownerDocument.createElement("i");t.style.position="absolute",t.style.width="0",t.style.height="0",t.style.visibility="hidden",e.append(t);let r=(i,l)=>{t.style.color=`var(${i}, ${l})`,t.style.color=`color-mix(in srgb, var(${i}, ${l}), transparent 0%)`;let a=getComputedStyle(t).color,d=(a.match(/-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi)||[]).map(Number);if(d.length<3)return[128,128,128,1];let m=a.startsWith("color(srgb ")?255:1;return[d[0]*m,d[1]*m,d[2]*m,d[3]??1]},n={write:r("--g-write","#62d0ff"),read:r("--g-read","#ffb547"),tool:r("--g-tool","#b48cff"),land:r("--g-land","#79e3a3"),render:r("--g-render","#ff8fc7"),tick:r("--g-tick","rgba(128,128,128,.12)"),peak:r("--g-peak","#f2f2f3"),bg:r("--oc-bg","#08090a"),muted:r("--oc-muted","#888"),warning:r("--oc-warning","#fb0"),error:r("--oc-error","#f66")};return t.remove(),n}var we=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,ko=(e,t,r)=>[0,1,2].map((n)=>Math.round(e[n]+(t[n]-e[n])*r)),tt=(e)=>Math.max(0,Math.min(1,e)),js=(e)=>1-(1-e)**3,vn=(e)=>e<0.5?4*e**3:1-(-2*e+2)**3/2,wn=0.6,Ys=0.8,Wr=1.0166666666666666;function Kr(e,t,r){let n=e.getContext("2d"),i=jt(t),l=r?zs:Ks,{width:a,height:d,cx:m,cy:A,radius:f,ticks:U}=l,v=U-1,_e=Array.from({length:U},(_,O)=>{let k=O/v,w=Math.PI+k*Math.PI,J=Math.cos(w),c=Math.sin(w),x=f*(O%(v/4)===0?l.quarter:l.inner);return{f:k,x1:m+J*x,y1:A+c*x,x2:m+J*f,y2:A+c*f}}),h="idle",B=0,ie=0,Se=!1,S=0,te=0,oe=0,Ee=50,W=50,y=Br(),re=1/0,Q=1/0,ae=1/0,q=1/0,g=0,b=0,fe=[...i.write],Me=0,ue=0,He=0,Z=new Float32Array(U),Xe=new Float32Array(U),N=0,ze="";function se(){let _=Math.min(2,window.devicePixelRatio||1),O=Math.round(a*_),k=Math.round(d*_);if(e.width!==O||e.height!==k)e.width=O,e.height=k;n.setTransform(_,0,0,_,0,0)}function ye(){if(!Number.isFinite(re))return 0;return re<0.36?vn(re/0.36):re<1?1-vn((re-0.36)/0.64):0}let ce=(_)=>tt(_/Math.max(1,Ee));function ee(){if(h==="writing")return S/Math.max(1,Ee);if(h==="reading")return ie+(ne()?me():0);if(h==="render")return ie;if(h==="idle")return Number.isFinite(Q)?b:0;return 0}let E=()=>h==="idle"&&!Y()&&te>0?1:0,C=()=>(h==="tool"||h==="chase-read")&&!Ae.matches,I=1800,Ce=250,Te=150,Ie=0.05,le=0.28,Oe=0.35,ne=()=>h==="reading"&&Se&&!Ae.matches&&!Y(),Ue=(_)=>{let O=_%(I+Ce);if(O>=I)return 1;let k=O/I;return k<0.5?2*k*k:1-(-2*k+2)**2/2},Ve=(_)=>{let O=_%(I+Ce);if(O<Te)return O/Te;if(O<=I)return 1;return 1-(O-I)/Ce},je=4,me=()=>Math.min(Math.sin(Math.PI*tt(Ue(N)))*(je/180),0.027777777777777776),Ne=250,z=null,j=!1,Y=()=>Number.isFinite(ae),ve=()=>h==="reading"||h==="chase-read"?i.read:h==="tool"?i.tool:h==="render"?i.render:h==="waiting"?i.warning:h==="failed"?i.error:i.write,o=()=>Y()||h==="writing"||h==="reading"||h==="render"?1:0;function s(){if(Y())return tt(y.pos);if(h==="reading"||h==="render")return ie;return h==="writing"?tt(y.pos):0}function p(_){if(z&&_-z.ts>=Ne)z=null;let O=s(),k=h==="waiting"||h==="failed",w=h==="tool"||h==="chase-read",J=ne(),c=J?Ue(_):0,x=J?Ve(_):0,F=v/4,X=Ae.matches?F:_/1500%1*U;for(let R=0;R<U;R++){let H=R/v,V=0;if(k)V=0.4;else if(w&&!Y()){let pe=(X-R+U)%U;V=Ae.matches?pe<=F?1:0:pe<F?(1-pe/F)**1.3:pe>U-1?pe-(U-1):0}else if(J){let pe=(H-c)/Ie;V=Math.max(le,Math.exp(-pe*pe)*x)}else if(z){let pe=tt((_-z.ts)/Ne),Pe=(H-z.at)/Ie;V=Math.max(le,Math.exp(-Pe*Pe))*(1-pe)}else if(O>0)V=tt((O-H)*v+1)*(0.45+0.55*Math.min(1,H/Math.max(O,0.01))**2);else if(Se&&h==="reading")V=le;Xe[R]=V}}let T=()=>{for(let O=0;O<U;O++)if(Math.abs(Z[O]-Xe[O])>0.004)return!0;let _=ve();return Math.abs(s()-ue)>0.002||Math.abs(o()-Me)>0.01||Math.abs(E()-He)>0.01||Math.abs(_[0]-fe[0])+Math.abs(_[1]-fe[1])+Math.abs(_[2]-fe[2])>2};function P(_){let O=ve(),k=Math.min(1,_*9);fe=Mo(fe,O,k),Me+=(o()-Me)*Math.min(1,_*8),He+=(E()-He)*Math.min(1,_*9);let w=s();ue+=(w-ue)*Math.min(1,_*(w<ue?11:28));let J=ne()||z?8:2.8;for(let c=0;c<U;c++)Z[c]=Xe[c]>=Z[c]?Z[c]+(Xe[c]-Z[c])*Math.min(1,_*30):Math.max(Xe[c],Z[c]-_*J);if(!T())K()}function K(){fe=[...ve()],Me=o(),He=E(),ue=s(),Z.set(Xe)}let de=()=>fe.map(Math.round);function nt(){return Math.abs(y.vel)>0.001||Math.abs(ee()-y.pos)>0.001||Math.abs(B-ie)>0.001||Number.isFinite(re)||Number.isFinite(Q)||Y()||Number.isFinite(q)||g>0||Ee!==W||C()||ne()||Boolean(z)||T()}function Re(_,O,k,w,J,c){if(k-O<=0.001)return;n.strokeStyle=we(w,J),n.lineWidth=c,n.beginPath(),n.arc(m,A,_,Math.PI*(1+O),Math.PI*(1+k)),n.stroke()}function dt(_,O,k,w,J){let c=Math.PI*(1+O);n.fillStyle=we(k,w),n.beginPath(),n.arc(m+Math.cos(c)*_,A+Math.sin(c)*_,J,0,7),n.fill()}function Mt(_,O){n.strokeStyle=O,n.lineWidth=l.stroke,n.beginPath(),n.moveTo(_.x1,_.y1),n.lineTo(_.x2,_.y2),n.stroke()}function St(_,O,k,w){let J=f*(1-l.inner),c=l.orbit?10:2;n.lineCap="butt",Re(f-J/2,_,O,k,0.07*w,J+c),Re(f-J/2,_,O,k,0.11*w,J+2),n.lineCap="round"}function No(_,O,k){let w=Math.PI+Math.max(-0.04,Math.min(1.03,_))*Math.PI,J=Math.cos(w),c=Math.sin(w),x=(F,X)=>[m+J*F-c*X,A+c*F+J*X];n.fillStyle=we(O,k),n.beginPath(),n.moveTo(...x(-f*l.tail,l.base*0.28)),n.lineTo(...x(0,l.base/2)),n.lineTo(...x(f*l.needle,0.6)),n.lineTo(...x(f*l.needle,-0.6)),n.lineTo(...x(0,-l.base/2)),n.lineTo(...x(-f*l.tail,-l.base*0.28)),n.closePath(),n.fill()}function Tt(_,O){let k=Math.max(-0.04,y.pos);No(k,_,1),n.fillStyle=we(i.bg,1),n.strokeStyle=we(_,1),n.lineWidth=l.stroke,n.beginPath(),n.arc(m,A,l.hub,0,7),n.fill(),n.stroke(),n.fillStyle=we(O,1),n.beginPath(),n.arc(m,A,l.hub*0.36,0,7),n.fill()}function Xt(){if(!r)return;let _=h==="reading"&&!Se||h==="render"?"100%":h==="writing"||h==="idle"?String(W):"";if(r.textContent!==_)r.textContent=_,r.parentElement.dataset.active=String(Boolean(_))}function mt(_){se(),n.clearRect(0,0,a,d),n.lineCap="round",Xt();let O=de(),k=(h==="tool"||h==="chase-read")&&!Y(),w=f+l.orbit;if(l.orbit)Re(w,0,1,i.tick,i.tick[3],2);if(ue>0.004)St(0,ue,O,1);if(ne()){let R=Ue(_);St(Math.max(0,R-0.09),Math.min(1,R+0.09),O,Oe/0.11*Ve(_))}else if(z){let R=tt((_-z.ts)/Ne);St(Math.max(0,z.at-0.09),Math.min(1,z.at+0.09),O,Oe/0.11*(1-R))}if(k&&!Ae.matches){let R=Math.min(1,_/1500%1*U/v);if(St(Math.max(0,R-0.22),R,O,1),l.orbit)Re(w,Math.max(0,R-0.22),R,O,0.9,2.5),dt(w,R,O,0.22,8),dt(w,R,O,1,3)}let J=s(),c=ko(O,i.peak,0.45);for(let R=0;R<U;R++){let H=_e[R];if(Mt(H,we(i.tick,i.tick[3])),Z[R]>0.004){let V=!k&&J>0&&H.f<=J+1/v&&H.f>J-1/v;Mt(H,we(V?c:O,Z[R]))}}let x=Math.max(b,ce(te));if(g>0){let R=x*vn(Number.isFinite(Q)?tt(Q):1);St(0,R,i.land,1.5*g);for(let H of _e){if(H.f>R+0.001)break;let V=Number.isFinite(Q)&&R-H.f<2.5/v;Mt(H,we(V?ko(i.land,i.peak,0.65):i.land,V?1:g))}if(l.orbit)Re(w,0,R,i.land,g,2.5)}let F=ce(te);if(He>0.004&&h==="idle"&&!Y()&&te>0){if(!(oe>0&&Math.abs(F-ce(oe))*v<=2)){let H=Math.PI*(1+F),V=Math.cos(H),pe=Math.sin(H),Pe=l.orbit?w-5.5:f*l.inner-1,Fe=l.orbit?w+5.5:f+1;n.strokeStyle=we(i.write,0.9*He),n.lineWidth=l.stroke,n.beginPath(),n.moveTo(m+V*Pe,A+pe*Pe),n.lineTo(m+V*Fe,A+pe*Fe),n.stroke()}}if(l.orbit){if(ue>0.004&&J>0)Re(w,0,ue,O,0.9,2.5),dt(w,ue,O,0.22,8),dt(w,ue,O,1,3);else if(ue>0.004)Re(w,0,ue,O,0.9-0.5*(1-Me),2.5);if(oe>0&&(h==="writing"||h==="idle")&&!Y())dt(w,ce(oe),i.bg,1,4.5),dt(w,ce(oe),i.error,1,2.6)}else if(ue>0.004&&J>0)dt(f,ue,O,0.25,5);if(Number.isFinite(q)){let R=Math.PI*(1+x),H=l.orbit?w:f,V=js(q);n.strokeStyle=we(i.land,0.8*(1-V)),n.lineWidth=1.5,n.beginPath(),n.arc(m+Math.cos(R)*H,A+Math.sin(R)*H,2+V*(l.orbit?16:6),0,7),n.stroke()}let X=ko(i.peak,i.bg,0.38);Tt(ko(X,i.peak,Me),Me>0.5?O:h==="idle"&&te>0?i.write:i.muted)}function Lo(_){let O=h;h=_.phase,Se=Boolean(_.indeterminate),B=Number.isFinite(_.share)?tt(_.share):0,S=Number.isFinite(_.speed)?Math.max(0,_.speed):0,te=Number.isFinite(_.lastSpeed)?Math.max(0,_.lastSpeed):0,oe=Number.isFinite(_.peak)?Math.max(0,_.peak):0;let k=Math.max(50,oe,te,h==="writing"?S:0);W=Math.ceil(k/50)*50;let w=ne();if(j&&!w&&h==="reading"&&!Se&&!Y())z={at:Ue(N),ts:N};if(j=w,h!==O&&(h==="reading"||h==="render"))ie=0;if(_.still||Ae.matches){if(Ee=W,ie=B,re=Q=q=1/0,g=0,!Y())ht(y,ee())}else{if(h==="writing"&&O!=="writing")Q=q=1/0,g=0;if(h!=="writing")re=1/0}if(p(N),(_.still||Ae.matches)&&!Y())K();e.classList.toggle("dim",h==="dropped");let J=[h,B.toFixed(3),te,oe,W,Ae.matches,e.width].join("|");if(J!==ze||nt())ze=J,mt(N)}function eo(){if(Ae.matches)return;Q=0,q=1/0,g=1,b=tt(y.pos)}function to(){if(Ae.matches||h==="dropped")return;ae=0,ht(y,0),ue=Me=0,Z.fill(0),p(N),mt(N)}function oo(_,O){N=O;let k=!1;if(Ee!==W){if(Ee+=(W-Ee)*Math.min(1,_*2.5),Math.abs(W-Ee)<=0.5)Ee=W;k=!0}if(ie!==B){if(ie+=(B-ie)*Math.min(1,_*7),Ae.matches||Math.abs(B-ie)<=0.001)ie=B;k=!0}let w=ee();if(Y()){ae+=_;let J=ae<wn?1:w;if(yn(y,J,_),y.pos>Wr){if(y.pos=Wr,y.vel>0)y.vel=0}if(ae>=wn+Ys||ae>=wn&&Cn(y,J))ae=1/0,ht(y,ee());k=!0}else if(Ae.matches){if(y.pos!==w||y.vel!==0)ht(y,w),k=!0}else if(Math.abs(y.vel)>0.001||Math.abs(w-y.pos)>0.001){if(yn(y,w,_),Cn(y,w))ht(y,w);k=!0}else if(y.pos!==w||y.vel!==0)ht(y,w),k=!0;if(Number.isFinite(re)){if(re+=_,re>=1)re=1/0;k=!0}if(Number.isFinite(Q)){if(Q+=_/0.55,Q>=1)Q=1/0,q=0;k=!0}else if(g>0)g=Math.max(0,g-_*1.1),k=!0;if(Number.isFinite(q)){if(q+=_/0.7,q>=1)q=1/0;k=!0}if(C())k=!0;if(ne()||z)k=!0;if(p(O),T())P(_),k=!0;if(k)mt(O);return k}function no(){h="idle",Se=!1,B=ie=S=te=oe=0,z=null,j=!1,ht(y,0),re=Q=ae=q=1/0,g=0,Ee=W=50,ze="",e.classList.remove("dim"),p(N),K(),mt(N)}function Po(){i=jt(t),ze="",p(N),K(),mt(N)}function gt(){re=Q=ae=q=1/0,g=0,Ee=W,ie=B,ht(y,ee()),ze="",p(N),K(),mt(N)}return e.__gaugeDial=()=>({phase:h,pos:y.pos,vel:y.vel,target:ee(),ceiling:Ee,mark:He,markAt:ce(te),ig:Number.isFinite(re)?re:null,env:ye(),lit:h==="writing"?tt(y.pos):null,colour:de(),bandAt:ne()?Ue(N):null,dissolve:z?tt((N-z.ts)/Ne):null}),{set:Lo,frame:oo,busy:nt,land:eo,ignite:to,reset:no,retheme:Po,still:gt}}var qe=30,Js=3,Pt=2;function zr(e,t,r){let n=e.querySelector("canvas"),i=n.getContext("2d"),l=e.querySelector(".win"),a=jt(r),d=Gr(),m=[30,300,3600],A=m[0],f=null,U=[],v=1,_e=0,h=0,B=null,ie,Se="idle",S="",te=!1,oe=null,Ee=0,W=!1,y=null,re=1,Q=8,ae=()=>(oe??g()).map(Math.round),q=(E)=>y===null?1:Math.min(1,Math.max(0,(E-y)/1000)),g=()=>Se==="reading"||Se==="chase-read"?a.read:Se==="tool"?a.tool:Se==="render"?a.render:a.write;function b(){re=Math.max(1,n.getBoundingClientRect().width),Q=l.offsetWidth}function fe(){let E=Math.min(2,window.devicePixelRatio||1),C=Math.round(re*E),I=Math.round(qe*E);if(n.width!==C||n.height!==I)n.width=C,n.height=I;return i.setTransform(E,0,0,E,0,0),re}function Me(E){i.moveTo(E[0].x,E[0].y);for(let C of Hr(E))i.bezierCurveTo(C.c1x,C.c1y,C.c2x,C.c2y,C.x,C.y)}function ue(E,C,I,Ce,Te,Ie,le,Oe,ne){if(i.clearRect(0,0,n.width,n.height),i.save(),ne<1)i.beginPath(),i.rect(0,0,E*(1-(1-ne)**3)+6,qe),i.clip();Z(E,C,I,Ce,Te,Ie,le,Oe),i.restore()}function He(E){let C=i.createLinearGradient(0,0,E*0.35,0);C.addColorStop(0,"rgba(0,0,0,1)"),C.addColorStop(1,"rgba(0,0,0,0)"),i.globalCompositeOperation="destination-out",i.fillStyle=C,i.fillRect(0,0,E*0.35,qe),i.globalCompositeOperation="source-over"}function Z(E,C,I,Ce,Te,Ie,le,Oe){for(let[j,Y]of Ie??[]){if(Y<=C||j>=C+I)continue;let ve=(Math.max(C,j)-C)*E/I,o=(Math.min(C+I,Y)-C)*E/I,s=Math.max(2,o-ve);if(i.fillStyle=we(a.read,0.7),i.beginPath(),i.roundRect)i.roundRect(ve,qe-2,s,2,1);else i.rect(ve,qe-2,s,2);i.fill()}if(le||Ce.length<2){i.beginPath(),i.moveTo(0,qe-Pt),i.lineTo(E,qe-Pt),i.strokeStyle=le?we(a.muted,0.8):we(ae(),0.45),i.lineWidth=1.4,i.lineCap="round",i.stroke(),He(E);return}let ne=Te.map((j)=>({x:(j.t-C)*E/I,y:qe-Pt-Math.min(1,Math.max(0,j.v))*(qe-Js-Pt)}));if(Ce[0].v===0&&ne[0].x>0.5)ne.unshift({x:0,y:qe-Pt});if(Ce.at(-1).v===0)ne.at(-1).y=qe-Pt;let Ue=i.createLinearGradient(0,0,0,qe);Ue.addColorStop(0,we(a.write,0.3)),Ue.addColorStop(1,we(a.write,0)),i.beginPath(),Me(ne),i.lineTo(ne.at(-1).x,qe),i.lineTo(ne[0].x,qe),i.closePath(),i.fillStyle=Ue,i.fill();let Ve=i.createLinearGradient(0,0,E,0),je=[];for(let[j,Y]of Ie??[]){let ve=Math.max(C,j),o=Math.min(C+I,Y);if(o>ve)je.push([(ve-C)*E/I,"read"],[(o-C)*E/I,"write"])}let me=f?.doing;if(me?.kind==="tool"||me?.kind==="compaction"){let j=Math.max(C,C+I-me.ms);if(C+I>j)je.push([(j-C)*E/I,me.kind==="tool"?"tool":"read"],[E,"write"])}je.sort((j,Y)=>j[0]-Y[0]);let Ne="write",z=(j,Y)=>Ve.addColorStop(Math.max(0,Math.min(1,j/E)),we(a[Y],0.25+0.75*Math.min(1,j/E)));z(0,Ne);for(let[j,Y]of je){if(Y===Ne)continue;z(j,Ne),z(j,Y),Ne=Y}if(z(E,Ne),i.beginPath(),Me(ne),i.strokeStyle=le?we(a.muted,0.8):Ve,i.lineWidth=1.4,i.lineJoin="round",i.lineCap="round",i.stroke(),Oe&&!le){let j=ne.at(-1),Y=Math.min(j.x,E-4),ve=me?.kind==="tool"?a.tool:f?.gauge?.prompt||f?.gauge?.reading?a.read:f?.gauge?.render&&f?.status==="idle"?a.render:a.write;for(let[o,s]of[[5.5,0.22],[2.2,1]])i.fillStyle=we(ve,s),i.beginPath(),i.arc(Y,j.y,o,0,7),i.fill()}He(E)}let Xe=()=>B===null&&!Ae.matches&&(f?.status==="streaming"||Boolean(f?.turn?.active));function N(E,C=!1){if(!f||e.disabled)return;let I=Xe(),Ce=f.status==="streaming"&&A===30?0:200,Te=g();if(!oe||Ae.matches)oe=[...Te];else{let p=Math.min(0.3,Math.min(1,Math.max(0,E-Ee)/1000*9));oe=Mo(oe,Te,p)}if(Ee=E,W=Te.some((p,T)=>Math.abs(p-oe[T])>2),!W)oe=[...Te];let Ie=Ae.matches?1:q(E);if(Ie>=1)y=null;let le=W||Ie<1;if(I&&!C&&!le&&E-h<Ce)return;let Oe=!I&&te;te=I;let ne=I?Math.min(1500,Math.max(0,E-_e)):0,Ue=A*1000,Ve=U.at(-1)?.t,je=B!==null?B:I?f.generatedAt+ne:Ve&&f.generatedAt-Ve<Ue?Ve:f.generatedAt,me=je-Ue,Ne=Math.max(40,fe()-Q-8),z=U.filter((p)=>p.t>=me&&p.t<=je),j=Math.max(1,...z.map((p)=>p.v));v=I?Dr(v,[j],Math.min(200,E-h)):j,h=E;let Y=d(z.map((p)=>({t:p.t,v:p.v/v})),E,!I),ve=!z.some((p)=>p.v>0),o=f.gauge?.bands,s=[A,B??"",Ne,n.width,n.height,Se,ve,z.length,z[0]?.t??0,z.at(-1)?.t??0,z.at(-1)?.v??0,Math.round(v*10),o?.length??0,o?.at(-1)?.[1]??0,f?.doing?.kind??"",Math.round((f?.doing?.ms??0)/1000)].join("|");if(!C&&!I&&!Oe&&!le&&s===S)return;S=s,ue(Ne,me,Ue,z,Y,o,ve,I,Ie)}function ze(E,C,I,Ce=!1){let Te=performance.now();if(I)Se=I;if(f!==E)_e=Te;f=E,ie=C,b(),B=E?zt(E.recording,E.generatedAt):null;let Ie=A===3600&&E?.seriesWide?.v?.length?"seriesWide":A>30?"seriesLong":"series";U=E?$r(E,E[Ie]?.v?.length?Ie:"series"):[];let le=A===30?ie.clock30:A===300?ie.clock5:ie.clock60;l.textContent=B===null?le:`${le} · ${ie.ended}`,e.setAttribute("aria-label",`${ie.clockAria}: ${l.textContent}`),e.title=B===null?l.textContent:`${l.textContent} · ${new Date(B).toLocaleString()}`,N(Te,Ce)}function se(){A=m[0],v=1,f=null,Se="idle",S="",te=!1,oe=null,W=!1,y=null,d([],0),i.clearRect(0,0,n.width,n.height)}function ye(){a=jt(r),S="",oe=null,N(performance.now(),!0)}e.addEventListener("click",()=>{A=m[(m.indexOf(A)+1)%m.length],v=1,d([],0),ze(f,ie,void 0,!0),t?.()});function ce(){if(Ae.matches||!f)return;y=performance.now(),N(y)}function ee(){return Xe()||W||y!==null}return{update:ze,paint:N,reset:se,retheme:ye,reveal:ce,animating:ee,get seconds(){return A}}}function Gt(e){let t=Number(e)||0;if(t>=1e9)return`${(t/1e9).toFixed(t>=10000000000?0:1)}B`;if(t>=1e6)return`${(t/1e6).toFixed(t>=1e8?0:1)}M`;if(t>=1e4){let r=Math.round(t/1000);return r>=1000?`${(t/1e6).toFixed(1)}M`:`${r}k`}if(t>=1000)return`${(t/1000).toFixed(1)}k`;return String(Math.round(t))}function Dt(e,t=0){let n=((Number(e)||0)*100).toFixed(t);if(t>0)n=n.replace(/\.?0+$/,"");return`${n}%`}function jr(e){let t=Number(e)||0;if(t<=0)return"—";if(t<1000)return`${Math.round(t)} ms`;return`${(t/1000).toFixed(t<1e4?1:0)} s`}function Un(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`$${e.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}`;return`$${e.toFixed(Math.abs(e)>=10?2:4)}`}function Yr(e){let t=Number(e);if(!Number.isFinite(t)||t<1000)return"";let r=Math.floor(t/1000);if(r<60)return`${r}s`;let n=Math.floor(r/60);if(n<60)return`${n}m ${String(r%60).padStart(2,"0")}s`;return`${Math.floor(n/60)}h ${String(n%60).padStart(2,"0")}m`}var Jr=`.totals-grid {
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
`;var Qr=[{key:"input",label:"In",share:"prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included, and their share of the prompt"},{key:"output",label:"Out",share:"generated",hint:"tokens written in the answers, subagents included, and their share of the generated tokens"},{key:"reasoning",label:"Think",share:"generated",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}];function qr(e){let t=e.getRootNode();(t.head??t).append(he("style","",Jr));let r=new Map;e.textContent="";for(let n of Qr){let i=he("div",["cell",n.top?"cell-top":""].filter(Boolean).join(" ")),l=he("span","cell-label",n.label),a=he("span","cell-value","0"),d=he("i","cell-share","");a.append(d),i.append(l,a),i.title=n.hint,e.append(i),r.set(n.key,{value:a,share:d})}return r}var Nn=new WeakMap;function Zr(e,t,r=!1){qs(e,t);for(let{value:n}of e.values()){let i=n.textContent;if(r&&Nn.has(n)&&Nn.get(n)!==i)n.animate([{opacity:0.45,transform:"translateY(.3em)"},{opacity:1,transform:"none"}],{duration:520,easing:"cubic-bezier(.16, 1, .3, 1)"});Nn.set(n,i)}}function qs(e,t){let r=t.totals??{},n=r.prompt||0,i=r.generated||0;for(let l of Qr){let a=e.get(l.key);if(!a)continue;if(!t.totals){a.value.firstChild.textContent="—",a.share.textContent="";continue}let d=r[l.key]??0;if(l.key==="ttft"){a.value.firstChild.textContent=t.live?.ttftMs>0?jr(t.live.ttftMs):"—",a.share.textContent="";continue}if(l.key==="cacheHitRate"){a.value.firstChild.textContent=n>0?Dt(d,0):"—",a.share.textContent="";continue}if(a.value.firstChild.textContent=Gt(d),l.key==="cacheRead"){a.share.textContent=r.cacheWrite>0?`write ${Gt(r.cacheWrite)}`:"";continue}let m=l.share==="prompt"?n:l.share==="generated"?i:0;a.share.textContent=m>0?Dt(d/m,1):""}}var es=24;function os(e){let t=Number(e?.total)||0,r=Number(e?.cache)||0,n=Number(e?.processed)||0,i=Number(e?.timeMs)||0,l=t-r;if(!(l>0))return{share:1,leftMs:null};let a=Math.min(l,Math.max(0,n-r)),d=a/l,m=a>0&&i>0&&d<1?(l-a)*i/a:null;return{share:d,leftMs:m}}var ts=(e,t)=>t?`${e} · ${t}`:e,Zs=(e)=>e.length>es?`${e.slice(0,es-1)}…`:e;function Ln(e,t){if(!e)return null;let r=Yr(e.ms);if(e.kind==="compaction")return ts(t.compactingNow,r);if(e.kind==="tool"){let n=typeof e.name==="string"&&e.name?Zs(e.name):"";return ts(n?`${t.runningTool} ${n}`:t.toolRunning,r)}return null}var ns=(e)=>{let t=e.trim();if(!t)return"";let n=(t.split(":")[0]??"").toLowerCase();return n.endsWith("-gguf")?n.slice(0,-5):n},rs=(e,t)=>{let r=ns(e),n=ns(t);if(!r||!n)return!1;if(r===n)return!0;return r.endsWith(`/${n}`)||n.endsWith(`/${r}`)};var Yt=["read","wait","write","tool"],Ot=(e,t)=>t==="read"?e.readMs:t==="wait"?e.waitMs:t==="write"?e.writeMs:e.toolMs,ss=(e)=>{let t=null;for(let r of Yt)if(Ot(e,r)>0&&(t===null||Ot(e,r)>Ot(e,t)))t=r;return t},is=(e)=>{let t=e;if(!t||typeof t!=="object")return null;if(![t.totalMs,t.readMs,t.waitMs,t.writeMs,t.toolMs].every((i)=>typeof i==="number"&&Number.isFinite(i)&&i>=0))return null;let n=t;if(n.totalMs<=0||Math.abs(n.readMs+n.waitMs+n.writeMs+n.toolMs-n.totalMs)>1)return null;return n};var ot="—",Jt=(e)=>Number.isFinite(e)?e===0?"0":e.toFixed(e>=100?0:1):ot,Pn=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:ot,yo=(e)=>`${100*Math.max(0,Math.min(1,e||0))}%`,$t=(e)=>{if(!Number.isFinite(e))return ot;let t=Math.round(e/1000);if(t<60)return`${e<1e4?(e/1000).toFixed(1):t}s`;if(t<3600)return`${Math.floor(t/60)}m${t%60?` ${t%60}s`:""}`;return`${Math.floor(t/3600)}h ${t%3600/60}m`},Ke=(e,t)=>{if(e.textContent!==t)e.textContent=t};function as(e,{onWindow:t,totals:r=!1,expandedClock:n}={}){if(n)e.dataset.dial="large";let i=e.attachShadow({mode:"open"}),l=he("div");l.id="root",l.innerHTML=`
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
    <div class="fold"><div class="fold-in"><div class="rows" id="facts" role="group"></div></div></div>`,i.append(he("style","",`${Lr}
${Nr}`),l);let a=(c)=>l.querySelector(c),d=a(".hero"),m=a(".value"),A=a(".unit"),f=a(".state"),U=a(".sparkrow"),v=a(".receipt"),_e=a(".fold"),h=Kr(a(".dial"),l,a(".dial-limit")),B=zr(U,t,l),ie=a(".rows"),Se=new Map,S=Lt.en,te=!1,oe=null,Ee=!0,W=null,y="",re="",Q=null,ae=null,q=null,g=null,b=0,fe=null,Me=!1,ue=null,He=500,Z=null,Xe=0,N=0,ze=0,se=!1,ye=()=>!Ee&&!document.hidden&&!Ae.matches;function ce(c=!1){let x=document.documentElement?.dataset?.ocTheme??"";if(!c&&(e.dataset.ocTheme??"")===x)return;e.dataset.ocTheme=x,h.retheme(),B.retheme()}new MutationObserver(()=>ce()).observe(document.documentElement,{attributes:!0,attributeFilter:["data-oc-theme"]});function ee(){let c=W?.gauge?.mac,x=c?.pressure==="warning"||c?.pressure==="critical",F=0,X=te;d.setAttribute("aria-expanded",String(te));for(let[R,H]of Se){let V=te;if(R==="memory"){if(V=W?.gauge?.macSupported!==!1&&(te||x),V&&!te)X=!0}if(R==="tree")V=te&&W?.subagents?.running>0;if(!V&&oe===R)oe=null;let pe=V&&oe===R;if(E(H,V),H.row.inert=!V,V)H.row.style.setProperty("--i",String(F++));H.row.classList.toggle("open",pe),H.button.setAttribute("aria-expanded",String(pe)),H.detail.inert=!pe}l.dataset.fold=X?"open":"closed"}function E(c,x){if(x)c.leaving?.cancel(),c.leaving=null,c.row.hidden=!1;else if(!c.row.hidden&&!c.leaving){if(!ye()){c.row.hidden=!0;return}c.leaving=c.row.animate([{opacity:1,transform:"none"},{opacity:0,transform:"translateY(-5px)"}],{duration:260,easing:kn,fill:"forwards"}),c.leaving.onfinish=()=>{c.row.hidden=!0,c.leaving?.cancel(),c.leaving=null}}}d.addEventListener("click",()=>{if(te=!te,!te)oe=null;if(ee(),W)St(W,Boolean(zt(W.recording,W.generatedAt)))});function C(c){let x=he("div","row");x.dataset.fact=c,x.innerHTML=`<button type="button" class="line" aria-expanded="false" aria-controls="detail-${c}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${c}"></div></div>`;let F=x.querySelector("button"),X={row:x,button:F,label:x.querySelector(".k"),value:x.querySelector(".v"),detail:x.querySelector(".in")};return F.addEventListener("click",()=>{oe=oe===c?null:c,ee()}),Se.set(c,X),ie.append(x),X}function I(c){let x=he("div","item"),F=he("span","k"),X=he("span","v");return x.append(F,X),c.append(x),(R,H,V=!1)=>{x.hidden=V,Ke(F,S[R]),Ke(X,H)}}function Ce(c,x){let F=he("div","meters"),X=Array.from({length:x},()=>{let R=he("div","meter"),H=he("i","fill");return R.append(H),F.append(R),H});return c.append(F),X}let Te=C("reply"),Ie=C("tree"),le=C("model"),Oe=C("memory"),ne=he("div","segs"),Ue=he("div","sub"),Ve=Yt.map((c)=>he("i",`seg ${c}`));ne.append(...Ve),Te.detail.append(ne,Ue);let je=I(Te.detail),me=I(Te.detail),Ne=I(Te.detail),z=I(Te.detail),j=I(le.detail),Y=I(le.detail),ve=I(le.detail),[o,s]=Ce(le.detail,2),p=I(le.detail),T=he("div","sub id");le.detail.append(T);let P=r?he("div","totals-grid"):null;if(P)P.setAttribute("role","group"),_e.after(P);let K=P&&qr(P),[de]=Ce(Oe.detail,1),nt=I(Oe.detail),Re=I(Oe.detail),dt=I(Oe.detail),Mt="";function St(c,x){let F=c?.gauge,X=F?.lastTurn,R=is(X?.split),H=In(c),V=X?.askMs>=1000?X.askMs:0,pe=R?ss(R):null,Pe=V>0&&(!pe||V>Ot(R,pe));Ke(Te.label,S.took);let Fe=R?$t(R.totalMs+(Pe?V:0)):ot,rt=Number.isSafeInteger(X?.tokens)&&X.tokens>0?X.tokens:null;Ke(Te.value,te&&rt!==null?`${Fe} · ${rt.toLocaleString(e.lang==="zh"?"zh-CN":"en-US")} ${S.tokens}`:Fe);let It=Yt.filter((Ge)=>R&&Ot(R,Ge)>=50).map((Ge)=>`${$t(Ot(R,Ge))} ${S[Ge]}`);if(V)It.push(`${$t(V)} ${S.askYou}`);Ke(Ue,It.join(" · ")),ne.hidden=!R,Ve.forEach((Ge,lt)=>{Ge.style.width=yo(R?Ot(R,Yt[lt])/R.totalMs:0)});let st=!x&&!H&&X?.endedAt&&X.endedAt!==ue&&Me;if(st)h.land();if(st&&ye())q?.cancel(),q=ne.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});let it=R?[`${S.took} <b>${Fe}</b>`,rt!==null?`<b>${rt.toLocaleString(e.lang==="zh"?"zh-CN":"en-US")}</b> ${S.tokens}`:""].filter(Boolean).join(" · "):"";mt(H||te?"":it,Boolean(st)),ue=X?.endedAt,Me=H,je("mostly",Pe?S.askYou:pe?S[pe]:ot);let ro=X?.tokensPerSecond;me("speed",Number.isFinite(ro)?`${Jt(ro)} ${S.unit} · ${X.source==="estimate"?S.estimated:S.measured}`:ot),Ne("firstWord",$t(H?c.live?.ttftMs:X?.ttftMs??c?.live?.ttftMs));let ut=F?.engineTps,At=c?.live?.lastStep?.tps;z(ut>0?"engineSpeed":"lastStep",`${Jt(ut>0?ut:At)} ${S.unit}`,!(ut>0||At>0));let pt=F?.chatModel,at=F?.model,ke=c?.cost;Ke(le.label,S.model),Ke(le.value,pt?.name||ot),Ke(T,pt?.id||"");let Be=[pt&&at&&rs(pt.id,at.id)?S.thisModel:at?.name,at?.quant].filter(Boolean).join(" · ");le.button.title=[pt?.id,at&&`${S.engineHolds}: ${Be}`].filter(Boolean).join(" · "),p("engineHolds",Be||ot),j("cost",Un(ke?.billed?.total));let De=ke?.mode==="api"&&Number.isFinite(ke.total)&&(ke.coverage>0||!ke.lowerBound);Y("listValue",De?`${ke.lowerBound?"≥ ":""}${Un(ke.total)}`:c?.totals?.steps?S.noPrice:ot);let et=c?.live?.lastStep,kt=et&&et.total-et.tokens+et.cacheRead+et.cacheWrite,yt=kt>0?et.cacheRead/kt:null,ct=c?.totals?.prompt>0?c.totals.cacheHitRate:null;if(ve("cacheHit",ct===null?ot:`${yt===null?ot:Dt(yt,0)} ${S.step} · ${Dt(ct,0)} ${S.total}`),o.style.width=yo(yt),s.style.width=yo(ct),P){if(P.hidden=!c?.totals,!P.hidden)Zr(K,c,ye())}let $e=F?.mac;Ke(Oe.label,S.memory);let Go=["warning","critical"].includes($e?.pressure);Ke(Oe.value,`${Pn($e?.usedBytes)}${Go?` · ${S[$e.pressure]}`:""}`),Oe.row.classList.toggle("warning",$e?.pressure==="warning"),Oe.row.classList.toggle("critical",$e?.pressure==="critical"),nt("totalMemory",Pn($e?.totalBytes)),Re("swap",Pn($e?.swapUsedBytes)),dt("pressure",S[$e?.pressure]??ot),de.style.width=yo($e?.totalBytes>0?$e.usedBytes/$e.totalBytes:0);let Ct=c?.subagents?.active??[];Ke(Ie.label,S.tree),Ke(Ie.value,String(c?.subagents?.running??0));let Vt=Ct.map((Ge,lt)=>[Ge.title||`${S.subagent} ${lt+1}`,`${Jt(Ge.tps)} ${S.unit}`,Number.isFinite(Ge.generated)&&`${Gt(Ge.generated)} ${S.tokens}`].filter(Boolean).join(" · "));if(c?.subagents?.running>Ct.length)Vt.push(`+${c.subagents.running-Ct.length}`);let Ft=JSON.stringify(Vt);if(Ft!==Mt)Mt=Ft,Ie.detail.replaceChildren(...Vt.map((Ge)=>he("div","sub",Ge)));return ee(),Boolean(st)}let No=v.querySelector(".receipt-in"),Tt=0;function Xt(){clearTimeout(Tt),Tt=0,g=null,v.hidden=!0,v.removeAttribute("data-open"),v.dataset.body=""}function mt(c,x){if(c){if(v.dataset.body!==c)v.dataset.body=c,No.innerHTML=c;let F=Boolean(g);if(clearTimeout(Tt),Tt=0,g=null,!v.hidden&&!F)return;if(v.hidden=!1,v.removeAttribute("data-open"),v.getBoundingClientRect(),ye()&&x)Tt=setTimeout(()=>v.setAttribute("data-open",""),320);else v.setAttribute("data-open","")}else if(!v.hidden&&!g){if(!ye()){Xt();return}v.removeAttribute("data-open"),g=!0,Tt=setTimeout(Xt,340)}}function Lo(c,x){if(f.title=x||"",x)f.hidden=!1,f.removeAttribute("aria-hidden"),Ke(f,x);if(re===c&&(x&&Q===f||!x&&!Q))return;let F=Q;if(re=c,ae?.cancel(),ae=null,!x){if(Q=null,F===f&&ye())f.setAttribute("aria-hidden","true"),ae=f.animate([{opacity:1},{opacity:0}],{duration:200,easing:kn}),ae.onfinish=()=>{if(!Q)f.hidden=!0,Ke(f,""),ae=null};else f.hidden=!0,Ke(f,"");return}if(Q=f,ye())ae=Io(f)}function eo(c){if(fe=null,document.hidden)return;let x=Math.min(0.05,Math.max(0,(c-b)/1000)),F=h.frame(x,c);if(b=c,B.paint(c),ye()&&(F||!U.hidden&&!U.disabled&&oo()))fe=requestAnimationFrame(eo)}let to=0,oo=()=>performance.now()<to;function no(c,x){let F=Number(c)<Number(m.textContent);Fr(m,c,{move:ye(),direction:F?-1:1,all:x,stagger:x?55:0}),Xe=performance.now()}function Po(){if(N=0,Z===null)return;let c=Z;Z=null,no(c,!1)}function gt(c,x=""){if(c!==W)ze=performance.now();W=c,y=x;let F=Boolean(zt(c?.recording,c?.generatedAt)),X=c?.status,R=c?.gauge,H=c?.live?.lastStep,V=X==="idle",pe=X?.startsWith("waiting-"),Pe=!pe&&R?.prompt?.total>0?R.prompt:null,Fe=V&&!Pe?R?.render:null,rt=c?.doing??null,It=!pe&&rt?.kind==="compaction",st=Pe?os(Pe):null,it=!pe&&!Pe?c?.gauge?.reading??null:null,ro=(c?.generatedAt??Date.now())+Math.min(1500,performance.now()-ze),ut=R?.engineTps??H?.tps,At=Pr(c?.stream,S),pt=R?.lastTurn?.tokensPerSecond,at=!In(c)&&!Pe&&!it&&!It&&!At&&Number.isFinite(pt),ke=X,Le="",Be=null;if(!c)ke="notice",Le=x||S.connecting;else if(At&&!Pe&&!Fe)ke="connection",Le=At;else if(pe)Le=X==="waiting-question"?S.waitingQuestion:S.waitingPermission;else if(It)ke="compaction",Be=st?st.share:null,Le=Ln(Be===null?{...rt,ms:null}:rt,S);else if(Pe){if(ke=Pe.kind,Be=st.share,Le=ke==="compaction"?S.compacting:S.reading,st.leftMs!==null)Le+=` · ${$t(st.leftMs)} ${S.left}`}else if(it){if(ke="reading",Be=Number.isFinite(it.share)?it.share:null,Le=S.reading,it.newTokens>0)Le+=` · ${Gt(it.newTokens)} ${S.newTokens}`}else if(rt?.kind==="tool")ke="tool",Le=Ln({...rt,ms:null},S);else if(X==="tool")Le=S.toolRunning;else if(X==="failed")Le=S.failed;else if(Fe){ke="render";let lt=Fe.step;if(lt?.max>0)Be=lt.value/lt.max;Le=[lt?`${S.render} ${lt.value} / ${lt.max}`:S.render,Fe.state!=="queued"&&Fe.startedAt&&$t(c.generatedAt-Fe.startedAt),Fe.queued>0&&`${Fe.queued} ${S.queued}`].filter(Boolean).join(" · ")}else if(V&&at)Le=H&&!Number.isFinite(ut)?S.tooShort:S.lastReply;else if(X==="streaming"&&Number.isFinite(c?.live?.tps)&&c.live.tps>0)Le=S.write;else if(Number.isFinite(ut)){if(!n?.open)Le=`${S.lastStep} ${Jt(ut)} ${S.unit}`}else if(V)if(H)Le=S.tooShort;else Le=R?.lastTurn||c.totals?.steps?S.lastReply:S.noReplyYet;Lo(ke,Le);let De=!c?"idle":At?"dropped":pe?"waiting":It?Be!==null?"reading":"chase-read":Pe?"reading":ke==="reading"?"reading":ke==="tool"?"tool":X==="failed"?"failed":ke==="render"?"render":X==="streaming"?"writing":"idle",et=De==="writing",kt=!At&&Number.isFinite(c?.live?.tps)?Math.max(0,c.live.tps):null,yt=at?pt:et||kt===null?kt:0,ct=Jt(yt),$e=`${S.unit}${at?` ${S.avg}`:et?` ${S.now}`:""}`;A.hidden=yt===null;let Go=et||De==="reading"||De==="tool"||De==="compaction"||De==="chase-read"||De==="render";if(m.classList.toggle("stale",!Go),l.dataset.phase=De,(De==="reading"||De==="render")&&Be!==null)ct=String(Math.round(Be*100)),$e="%",A.hidden=!1,m.classList.remove("stale");let Ct=ke==="compaction"&&Be===null||De==="tool"?rt?.ms:De==="reading"&&Be===null&&it?ro-it.since:null;if(Number.isFinite(Ct))ct=String(Math.max(0,Math.floor(Ct/1000))),$e="s",A.hidden=!1;h.set({phase:De,share:Be,indeterminate:De==="reading"&&Be===null,speed:et?kt:0,peak:c?.rates?.peak,lastSpeed:at?pt:ut,still:Ee||F});let Vt=c&&(c.series?.v?.length||H||R?.lastTurn||et),Ft=Boolean(Vt)&&!n?.open;U.hidden=!Ft,U.disabled=!Ft,B.update(c,S,De);let Ge=St(c,F);if(De==="writing"&&!Ge&&ye()&&ct!==m.textContent){if(Z=ct,N===0)N=setTimeout(Po,Math.max(0,Xe+He-performance.now()))}else if(clearTimeout(N),N=0,Z=null,ct!==m.textContent||Ge)no(ct,Ge&&ye());if(A.textContent!==$e){if(A.textContent=$e,ye())Io(A,{distance:4,duration:360})}if(c&&Ee)l.getBoundingClientRect(),l.removeAttribute("data-still"),Ee=!1;if(c&&!se&&!document.hidden)se=!0,_();return to=c?.series?.v?.length&&B.animating()?performance.now()+1500:0,O(),Ge}function _(){if(Ae.matches)return;h.ignite(),B.reveal(),[...P?.children??[]].forEach((c,x)=>Io(c,{delay:180+x*45,duration:620}))}function O(){if(fe!==null||!ye())return;if(!h.busy()&&(U.hidden||U.disabled||!oo()))return;b=performance.now(),fe=requestAnimationFrame(eo)}document.addEventListener("visibilitychange",()=>{if(!document.hidden)O()});function k(){if(fe!==null)cancelAnimationFrame(fe);fe=null,Ee=!0,l.setAttribute("data-still","");for(let c of[ae,q])c?.cancel();ae=q=null,oe=Q=ue=null,re="",te=Me=!1,clearTimeout(N),N=0,Z=null,Xt();for(let c of Se.values())c.leaving?.cancel(),c.leaving=null;h.reset(),B.reset(),gt(null)}function w(c){S=c.locale?.toLowerCase().startsWith("zh")?Lt.zh:Lt.en,e.lang=S===Lt.zh?"zh":"en",e.dataset.pointer=c.device?.pointer??"",d.title=S.facts,ie.setAttribute("aria-label",S.facts),P?.setAttribute("aria-label",S.sessionTotals),ce(!0),gt(W,y)}Ae.addEventListener("change",()=>{if(Ae.matches){for(let c of[ae,q])c?.cancel();ae=null,f.hidden=Q!==f,h.still()}gt(W,y)});let J=-1;return new ResizeObserver(()=>{if(e.clientWidth===J)return;J=e.clientWidth,requestAnimationFrame(()=>gt(W,y))}).observe(e),n?.addEventListener("toggle",()=>gt(W,y)),ce(),k(),{render:gt,reset:k,configure:w,get seconds(){return B.seconds}}}var Uo=fn(),wo=document.querySelector("#root"),Ht=as(wo,{totals:!0,onWindow:Dn}),Zt=null,Gn="",Qt=0,cs,qt=0,Co=0,vo=!1,ls="Open a chat to read its usage.";new ResizeObserver(()=>{let e=Math.max(24,Math.ceil(wo.getBoundingClientRect().height)+2);if(!vo||e===Co)return;Co=e,Uo.setHeight(e).catch(()=>{if(e===Co)Co=0})}).observe(wo);async function ds(e){if(e!==Qt||!Zt||document.hidden)return;try{let t=await Uo.serviceRequest({method:"GET",path:"/state",query:{session:Zt,model:Gn,surface:"status",window:String(Ht.seconds)}});if(e!==Qt)return;let r=JSON.parse(t.body);if(!r.ok)throw Error(r.error||"Gauge cannot read this session.");Ht.render(r),qt=0}catch(t){if(e!==Qt)return;qt++;let r=t instanceof M&&["NO_SERVICE","NOT_GRANTED","DISABLED"].includes(t.code);Ht.render(null,r?"Allow the local service in Settings → Extensions.":t.message||"Gauge could not read this session.")}if(e===Qt)cs=setTimeout(()=>void ds(e),qt?Math.min(5000,500*2**qt):500)}function Dn(){clearTimeout(cs),ds(++Qt)}function us(e){let t=e?.id??null,r=typeof e?.model==="string"?e.model:"";if(Zt===t&&r===Gn&&vo)return;if(!vo||Zt!==t)Ht.reset(),qt=0;if(vo=!0,Zt=t,Gn=r,!t)Ht.render(null,ls);Dn()}Uo.onReady((e)=>{hn(e,document.documentElement),Ht.configure(e),ls=wo.lang==="zh"?"打开会话以查看用量。":"Open a chat to read its usage.",us(e.session)});Uo.onSession(us);document.addEventListener("visibilitychange",Dn);})();
