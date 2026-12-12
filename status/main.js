(()=>{var X="openchamber.sdk",V=1;var Do=`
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
`;function Vn(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let r=new WeakMap;e.addEventListener("scroll",(n)=>{let i=n.target===e?t:n.target;if(!(i instanceof Element))return;if(!i.hasAttribute("data-oc-scrolling"))i.setAttribute("data-oc-scrolling","");let l=r.get(i);if(l!==void 0)clearTimeout(l);r.set(i,setTimeout(()=>{r.delete(i),i.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var fs=`(${Vn.toString()})(document);`;var $o=128,Ho=65536;var io=128;var ao=65536;var Xo=8000,Vo=192000,Fo=120000;var Fn=(e)=>{let t=[],r=0,n=0;return{push:(i)=>{t.push(i),n+=i.length;while(n-r>e&&t.length>1){let l=t.shift();n-=l?.length??0,r=0}},pull:(i)=>{let l=0;while(l<i.length&&t.length>0){let a=t[0],d=Math.min(i.length-l,a.length-r);if(i.set(a.subarray(r,r+d),l),l+=d,r+=d,r>=a.length)t.shift(),n-=a.length,r=0}i.fill(0,l)},clear:()=>{t.length=0,r=0,n=0},get size(){return n-r}}};var zn=/^[a-z][a-z0-9-]{0,39}$/;var Bn=(e)=>Object(e)===e&&!Array.isArray(e),Bo=(e,t)=>Object.keys(e).every((r)=>t.includes(r)),Wn=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Kn=(e)=>String(e)===e&&e.length>=1&&e.length<=80,jn=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let r of e){if(!Bn(r)||!zn.test(r.id)||!Wn(r.label))return!1;if(r.disabled!==void 0&&r.disabled!==!0&&r.disabled!==!1)return!1;if(t.has(r.id))return!1;if(t.add(r.id),r.kind==="button"){if(!Bo(r,["kind","id","label","disabled"]))return!1;continue}if(r.kind!=="select"||!Bo(r,["kind","id","label","value","options","disabled"]))return!1;if(!Kn(r.value)||!Array.isArray(r.options)||r.options.length<1||r.options.length>16)return!1;let n=new Set;for(let i of r.options){if(!Bn(i)||!Bo(i,["value","label"])||!Kn(i.value)||!Wn(i.label)||n.has(i.value))return!1;n.add(i.value)}if(!n.has(r.value))return!1}return!0};var Yn=["{id}","{segment}","{segments+}"];var Ei=new Set(Yn);var Jn=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var mi=new Set(Jn);var co=20000000,lo=256;var Wo=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Qn=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let r=0;r<e.bytes.byteLength;r+=1)if(e.bytes[r]!==t.bytes[r])return!1;return!0};var qn=/^[A-Za-z0-9_-]{1,80}$/;var Zn=["left","right","top","bottom"];var er=(e,t=0,r={remaining:16000})=>{if(--r.remaining<0||t>=32)return!1;if(e===null)return!0;let n=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let i of n)if(!er(i,t+1,r))return!1;return!0},Ko=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(Ko);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(Ko)}return String(e)===e||Number.isFinite(e)},zo=(e)=>{try{if(String(e.id)!==e.id||!qn.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Zn.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!er(e.data)||!Ko(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var tr=/^[0-9a-f]{7,64}$/i,or=(e)=>tr.test(e),jo=255,nr=(e,t,r)=>({openSurface:(n,i)=>e({channel:X,v:V,type:"open-surface",id:t(),payload:i===void 0?{surfaceId:n}:{surfaceId:n,options:i}}),openCommit:(n)=>or(n)?e({channel:X,v:V,type:"open-commit",id:t(),payload:{sha:n}}):r("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:n})=>{let i=n.trim();if(!i||i.length>jo)return r(`Base must contain 1 to ${jo} characters.`);return e({channel:X,v:V,type:"open-walkthrough",id:t(),payload:{base:i}})}});var Jo=2000;var sr=["file","directory","other","missing"],Qo=(e)=>Boolean(e&&"sessionId"in e),qo=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var uo=500,po=32000,ir=16000,ar=128,cr=200,_o=2000,lr=16000,dr=80,ur=200,pr=16000;var _r=2000;var Zo=20000,Eo=1024,fo=2000000;var ho=64000,So=8000,en=4000;var tn=960000;var Er=999,fr=1e4,Ft=500,hr=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Sr=["stopped","starting","ready","failed"],xs=new Set(hr),Tr=(e)=>xs.has(e),mr=(e)=>e&&Tr(e)?e:"HOST_REJECTED",kt=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(kt);if(Object(e)===e)return Object.values(e).every(kt);return!1},gr=(e)=>kt(e)&&JSON.stringify(e).length<=pr,rr=(e)=>e?.trim().slice(0,ur)??"",Rt=(e)=>{let t=e.id.trim().slice(0,ar),r=e.title.trim().slice(0,cr),n=e.url.trim().slice(0,_o),i=e.text?.trim().slice(0,lr),l=e.author?.trim().slice(0,dr),a=e.kind==="pull"?"pull":"issue",d={providerId:e.providerId.trim(),id:t,title:r||t,url:n,kind:a};if(i)d.text=i;if(l)d.author=l;if(a==="pull"){let S=rr(e.branches?.head),T=rr(e.branches?.base);if(S&&T)d.branches={head:S,base:T}}if(gr(e.data))d.data=e.data;return d},on=(e)=>{let t=Rt(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},nn=(e)=>{let t={text:e.text.trim().slice(0,ir)};if(e.send)t.send=!0;return t},rn=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(Er,Math.max(0,Math.round(e)))},sn=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(fr,Math.max(0,Math.ceil(e)))};var yt=(e)=>e.length>0&&e.length<=Eo&&!e.includes("\x00")&&!e.includes("\\");var Bt=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>_r)return!1;return!e.split("/").some((r)=>r==="."||r==="..")},Ms=new Set(Sr),an=(e)=>Boolean(e&&"status"in e&&Ms.has(String(e.status))&&!("body"in e)),cn=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),ln=(e)=>Boolean(e&&"written"in e&&e.written===!0),dn=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Is=new Set(sr),un=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Is.has(String(e.kind))&&Number.isFinite(e.size)),pn=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),ks=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),ys=(e)=>Object(e)===e?e:null,Yo=(e)=>String(e)===e&&e.length>0,Cs=(e)=>{if(!Yo(e.id))return null;if(e.ok===!0){let t={channel:X,v:V,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&Yo(e.error))return{channel:X,v:V,type:"result",id:e.id,ok:!1,error:e.error,code:mr(Yo(e.code)?e.code:void 0)};return null},_n=(e)=>{let t=ys(e);if(!t||t.channel!==X||t.v!==V)return null;if(t.type==="result")return Cs(t);if(!ks.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var Ar=(e,t,r,n)=>{let i={channel:X,v:V},l=(d)=>d!==void 0&&(!d.trim()||d.length>1024),a=()=>r("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(d)=>{if(l(d.sessionId))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(d.sessionId!==void 0&&!n())return a();return e({...i,type:"session-link",id:t(),payload:{...Rt(d),sessionId:d.sessionId}})},sessionUnlink:({url:d,sessionId:S})=>{if(l(S))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!n())return a();let T=d.trim().slice(0,_o);if(!T)return r("BAD_PATH","A link URL is required.");return e({...i,type:"session-unlink",id:t(),payload:{url:T,sessionId:S}})}}};var En=67108864,Or=300000,To=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Rr=(e)=>Boolean(e&&"status"in e&&"bytes"in e&&Number.isInteger(e.status)&&e.bytes instanceof Uint8Array),br=(e,t,r,n,i)=>{async function l(a){if(!Bt(a.path))return n();let d=a.responseType==="bytes",S=a.bytes!==void 0||d;if(S&&!i())return r("UNSUPPORTED","This OpenChamber cannot move bytes between a panel and its service.");if(a.bytes!==void 0){if(!(a.bytes instanceof Uint8Array)||a.body!==void 0||a.method==="GET")return r("HOST_REJECTED","Send bytes as a Uint8Array, without a body, on a method other than GET.");if(a.bytes.byteLength>En)return r("FILE_TOO_LARGE",`Bytes are over ${En}.`)}let T={channel:X,v:V,type:"service-request",id:t(),payload:a},f=await(S?e(T,Or):e(T));if(d){if(Rr(f))return f}else if(To(f))return f;return r("HOST_REJECTED","Host service request result was empty.")}return l};var xr=(e)=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let r=String(t.mime),n=String(t.dataUrl),i=t.background===null?null:String(t.background);return r===t.mime&&r.length>0&&n===t.dataUrl&&n.startsWith("data:")&&(i===null||i===t.background)}if(t.kind==="symbol"){let r=String(t.symbol),n=t.color===null?null:String(t.color);return r===t.symbol&&r.length>0&&(n===null||n===t.color)}return!1};var Mr=(e,t,r,n)=>{let i={channel:X,v:V},l=async(a)=>{if(a.kind!=="projects")r(a.projectId);let d=await e({...i,type:"workspace-read",id:t(),payload:a});if(!d||!("kind"in d)||!("state"in d)||d.kind!==a.kind)return n("Host did not return workspace data.");return d};return{listProjects:async()=>{let a=await l({kind:"projects"});if(a.kind!=="projects")return n("Expected projects.");return a},getProjectIcon:async(a)=>{r(a);let d=await e({...i,type:"project-icon",id:t(),payload:{projectId:a}});if(!xr(d))return n("Host did not return a project icon.");return d},listWorktrees:async(a)=>{let d=await l({kind:"worktrees",projectId:a});if(d.kind!=="worktrees")return n("Expected worktrees.");return d},listSessions:async(a)=>{let d=await l({kind:"sessions",projectId:a});if(d.kind!=="sessions")return n("Expected sessions.");return d}}};var Ir=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),vs=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class I extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var kr=()=>Promise.reject(new I("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),mo=()=>Promise.reject(new I("BAD_PATH",`File path must be 1 to ${Eo} characters without NUL or backslash.`)),go=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new I("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},D=(e)=>(e.value+=1,`oc-${e.value}`),fn=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new I("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let r=e.acceptSource??((o)=>o===t.parent),n=e.requestTimeoutMs??Zo,i=new Set,l=new Set,a=new Set,d=new Set,S=new Set,T=new Set,f=new Set,N=new Set,U=new Set,de=new Set,h=new Set,K=new Set,re=[],Se=null,g=null,ee=new Set,te=new Set,ue=null,z=null,w=!1,oe=new Map,Q=new Map,se=new Map,q=!1,R={value:0},b=null,pe=null,ye=!1,le=!1,Fe=null,Y=null,Be=(o)=>{if(!o)return null;return{sessionId:o.id,phase:o.busy?"started":"completed"}},B=(o)=>{t.parent.postMessage(o,"*")},ze=()=>{if(q||t.parent===t||K.size===0||b?.features?.lateGenerateResults!==!0)return;B({channel:X,v:V,type:"generate-late-listen"})},H=(o,s)=>{for(let p of o)try{p(s)}catch(A){console.error(A)}},it=(o)=>{if(!(o instanceof MessageEvent))return;if(!r(o.source))return;let s=_n(o.data);if(!s)return;if(s.type==="workspace"){let A=Q.get(s.payload.subscriptionId);if(A)H([A],s.payload.snapshot);return}if(s.type==="shells"){let A=se.get(s.payload.subscriptionId);if(A)H([A],s.payload.snapshot);return}if(s.type==="microphone-audio"){Y?.queue.push(s.payload.samples);return}if(s.type==="microphone-ended"){let A=Y;if(!A)return;Y=null,A.release(),H(A.endedListeners,s.payload.reason);return}if(s.type==="ready"){if(b=s.payload,pe=Be(s.payload.session),H(i,s.payload),H(l,s.payload.directory),H(a,s.payload.session),pe)H(d,pe);if(H(S,s.payload.connection),H(T,s.payload.settings),H(f,s.payload.item),s.payload.block)H(N,s.payload.block);ze();return}if(s.type==="service-event"){H(U,s.payload);return}if(s.type==="generate-late"){if(K.size===0)re.push(s.payload);else H(K,s.payload);return}if(s.type==="directory"){if(b)b={...b,directory:s.payload.directory};H(l,s.payload.directory);return}if(s.type==="session"){if(b)b={...b,session:s.payload.session};if(!s.payload.session)pe=null;else if(pe?.sessionId!==s.payload.session.id)pe=Be(s.payload.session);H(a,s.payload.session);return}if(s.type==="session-lifecycle"){pe=s.payload,H(d,s.payload);return}if(s.type==="connection"){if(b)b={...b,connection:s.payload.connection};H(S,s.payload.connection);return}if(s.type==="settings"){if(b)b={...b,settings:s.payload.settings};H(T,s.payload.settings);return}if(s.type==="item"){if(b)b={...b,item:s.payload.item};H(f,s.payload.item);let A=o.ports[0];A?.postMessage(null),A?.close();return}if(s.type==="status-control-event"){H(de,s.payload);return}if(s.type==="popover-closed"){H(h,s.payload);return}if(s.type==="action"){let A=(j)=>{if(!q)B({channel:X,v:V,type:"action-result",id:s.id,payload:j})},Z=g;if(!Z){A({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>Z(s.payload)).then(()=>A({ok:!0}),(j)=>{let ce=(j instanceof Error?j.message:String(j)).trim();A({ok:!1,error:(ce||"Action failed.").slice(0,Ft)})});return}if(s.type==="file-open"){let A=s.payload;if(z&&Qn(z,A))return;z=A,H(ee,s.payload);return}if(s.type==="file-saved"){H(te,s.payload.version);return}if(s.type==="file-snapshot"){let A=(ce)=>{if(!q)B({channel:X,v:V,type:"file-snapshot-result",id:s.id,payload:ce})},Z=(ce)=>A({error:(ce.trim()||"Could not read the edited file.").slice(0,Ft)}),j=ue;if(!j){Z("This extension does not edit files.");return}Promise.resolve().then(()=>j(s.payload.purpose)).then((ce)=>{if(Wo(ce)>co){Z(`The file is over ${co} ${"bytes"in ce?"bytes":"characters"}.`);return}if(ce.version.length>lo){Z(`The snapshot version is over ${lo} characters.`);return}A({snapshot:"bytes"in ce?{bytes:ce.bytes,version:ce.version}:{content:ce.content,version:ce.version}})},(ce)=>Z(ce instanceof Error?ce.message:String(ce)));return}if(s.type==="resolve"){let A=(j)=>{B({channel:X,v:V,type:"resolve-result",id:s.id,payload:j})},Z=Se;if(!Z){A({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>Z(s.payload)).then((j)=>A({item:j?Rt(j):null}),(j)=>{let ce=(j instanceof Error?j.message:String(j)).trim();A({error:(ce||"Command failed.").slice(0,Ft)})});return}let p=oe.get(s.id);if(!p)return;if(clearTimeout(p.timer),oe.delete(s.id),s.ok){p.resolve(s.payload);return}p.reject(new I(s.code,s.error))};t.addEventListener("message",it),B({channel:X,v:V,type:"hello"});let ie=(o,s=n)=>{if(q||t.parent===t)return Promise.reject(new I("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((p,A)=>{let Z=setTimeout(()=>{oe.delete(o.id),A(new I("HOST_TIMEOUT","Host did not answer in time."))},s);oe.set(o.id,{resolve:p,reject:A,timer:Z}),B(o)})},ne=(o)=>ie(o).then(()=>{return}),E={channel:X,v:V},x=(o)=>{if(!q&&t.parent!==t)B(o)},F=()=>x({...E,type:"file-save"}),Oe=()=>{if(!q&&t.parent!==t)B({...E,type:"microphone-close",id:D(R)})},ve=async()=>{if(Y)throw new I("HOST_REJECTED","The microphone is already open in this frame.");if(b?.features?.microphone!==!0)throw new I("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let o=globalThis.AudioContext;if(typeof o!=="function")throw new I("UNSUPPORTED","This frame has no Web Audio.");let s=new o;if(s.sampleRate<Xo||s.sampleRate>Vo)throw s.close().catch(()=>{return}),new I("UNSUPPORTED",`Audio at ${s.sampleRate} Hz is not supported.`);let p=s.state==="suspended"?s.resume().catch(()=>{return}):void 0,A=Fn(Math.round(s.sampleRate/4)),Z=s.createScriptProcessor(1024,1,1);Z.onaudioprocess=(Re)=>A.pull(Re.outputBuffer.getChannelData(0));let j=s.createMediaStreamDestination();Z.connect(j);let ce=new Set,nt={queue:A,endedListeners:ce,release:()=>{Z.onaudioprocess=null,Z.disconnect(),A.clear();for(let Re of j.stream.getTracks())Re.stop();s.close().catch(()=>{return})}};Y=nt;try{let Re=await ie({...E,type:"microphone-open",id:D(R),payload:{sampleRate:s.sampleRate}},Fo);if(!Re||!("opened"in Re)||Re.opened!==!0)throw new I("HOST_REJECTED","Host did not open the microphone.");if(await p,Y!==nt)throw new I("DISCONNECTED","The microphone closed while it was opening.")}catch(Re){if(Y===nt)Y=null;throw nt.release(),Oe(),Re}return{stream:j.stream,close:()=>{if(Y!==nt)return;Y=null,nt.release(),Oe()},onEnded:(Re)=>(ce.add(Re),()=>{ce.delete(Re)})}},_e=(o)=>{if(!Ir(o)||!vs(o))return;o.preventDefault(),F()},Ee=(o)=>{if(!Ir(o)||o.key!=="Escape"||b?.surface!=="popover"||!b.popover)return;o.preventDefault(),J(b.popover.id,"escape").catch(()=>{return})},Te=()=>{let o=b?.surface==="popover"?b.popover:void 0;if(!o)return;let s=ye||le;if(Fe===s)return;Fe=s,we(o.id,s).catch(()=>{return})},ae=()=>{if(b?.surface!=="popover"||ye)return;ye=!0,Te()},De=(o)=>{if(b?.surface!=="popover"||o.relatedTarget!==null||!ye)return;ye=!1,Te()},Le=()=>{if(b?.surface!=="popover"||le)return;le=!0,Te()},$e=()=>{if(b?.surface!=="popover"||!le)return;le=!1,Te()},me=(o,s=1024)=>{if(!o.trim()||o.length>s)throw new I("HOST_REJECTED",`Identity must contain 1 to ${s} characters.`)},He=async(o,s)=>{if(o.kind!=="projects")me(o.projectId);let p=D(R);Q.set(p,s);try{await ne({...E,type:"workspace-subscribe",id:D(R),payload:{subscriptionId:p,query:o}})}catch(A){if(Q.delete(p),!q)B({...E,type:"workspace-unsubscribe",id:D(R),payload:{subscriptionId:p}});throw A}return()=>{if(!Q.delete(p)||q)return;B({...E,type:"workspace-unsubscribe",id:D(R),payload:{subscriptionId:p}})}},be=async(o,s)=>{if(o.kind==="session")me(o.sessionId);if(o.kind==="project")me(o.projectId);let p=D(R);se.set(p,s);try{await ne({...E,type:"shells-subscribe",id:D(R),payload:{subscriptionId:p,scope:o}})}catch(A){if(se.delete(p),!q)B({...E,type:"shells-unsubscribe",id:D(R),payload:{subscriptionId:p}});throw A}return()=>{if(!se.delete(p)||q)return;B({...E,type:"shells-unsubscribe",id:D(R),payload:{subscriptionId:p}})}},C=async(o)=>{if("key"in o&&(o.key.length===0||o.key.length>$o))throw new I("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(o.op==="set"&&!kt(o.value))throw new I("HOST_REJECTED","Storage values must be JSON.");if(o.op==="set"&&new TextEncoder().encode(JSON.stringify(o.value)).length>Ho)throw new I("HOST_REJECTED","Storage value exceeds 64 KiB.");if(o.scope==="device"&&b?.features?.deviceStorage!==!0)throw new I("UNSUPPORTED","This host does not support device storage.");let s=await ie({...E,type:"storage",id:D(R),payload:o});if(!s||!("storage"in s)||s.op!==o.op)throw new I("HOST_REJECTED","Host did not return storage data.");return s},J=(o,s)=>b?.features?.popovers!==!0&&!(b?.surface==="popover"&&b.popover?.id===o)?Promise.reject(new I("UNSUPPORTED","This host does not support popovers.")):ne({...E,type:"popover-close",id:D(R),payload:s?{id:o,reason:s}:{id:o}}),we=(o,s)=>b?.features?.popovers!==!0&&!(b?.surface==="popover"&&b.popover?.id===o)?Promise.reject(new I("UNSUPPORTED","This host does not support popovers.")):ne({...E,type:"popover-anchor",id:D(R),payload:{id:o,active:s}});return t.addEventListener("keydown",Ee,!0),t.addEventListener("pointerover",ae),t.addEventListener("pointermove",ae),t.addEventListener("pointerout",De),t.addEventListener("focus",Le),t.addEventListener("blur",$e),{onAction:(o)=>(g=o,()=>{if(g===o)g=null}),...Mr(ie,()=>D(R),me,(o)=>Promise.reject(new I("HOST_REJECTED",o))),onProjects:(o)=>He({kind:"projects"},(s)=>{if(s.kind==="projects")o(s)}),onWorktrees:(o,s)=>He({kind:"worktrees",projectId:o},(p)=>{if(p.kind==="worktrees")s(p)}),onSessions:(o,s)=>He({kind:"sessions",projectId:o},(p)=>{if(p.kind==="sessions")s(p)}),onRunningShells:(o,s)=>be(o,s),readShellOutput:async(o,s)=>{me(o,io);let p=s?.cursor;if(p!==void 0&&(!Number.isInteger(p)||p<0))throw new I("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let A=s?.tailBytes;if(A!==void 0&&(!Number.isInteger(A)||A<1||A>ao))throw new I("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${ao}.`);let j=await ie({...E,type:"shell-output",id:D(R),payload:{shellId:o,cursor:p,tailBytes:A}});if(!j||typeof j.output!=="string"||!Number.isFinite(j.cursor))throw new I("HOST_REJECTED","Host did not return shell output.");return j},stopShell:async(o)=>{if(me(o,io),(await ie({...E,type:"shell-stop",id:D(R),payload:{shellId:o}}))?.stopped!==!0)throw new I("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(o,s)=>{me(o),await ne({...E,type:"open-session",id:D(R),payload:{sessionId:o,messageId:s?.messageId}})},storage:{get:async(o,s)=>{let p=go(s),A={op:"get",key:o};if(p)A.scope=p;let Z=await C(A);return Z.op==="get"&&Z.found?Z.value:void 0},set:async(o,s,p)=>{let A=go(p),Z={op:"set",key:o,value:s};if(A)Z.scope=A;await C(Z)},delete:async(o,s)=>{let p=go(s),A={op:"delete",key:o};if(p)A.scope=p;await C(A)},keys:async(o)=>{let s=go(o),p={op:"keys"};if(s)p.scope=s;let A=await C(p);if(A.op!=="keys")throw new I("HOST_REJECTED","Expected storage keys.");return A.keys}},onReady:(o)=>{if(i.add(o),b)o(b);return()=>{i.delete(o)}},onDirectory:(o)=>{if(l.add(o),b)o(b.directory);return()=>{l.delete(o)}},onSession:(o)=>{if(a.add(o),b)o(b.session);return()=>{a.delete(o)}},onSessionLifecycle:(o)=>{if(d.add(o),pe)o(pe);return()=>{d.delete(o)}},onConnection:(o)=>{if(S.add(o),b)o(b.connection);return()=>{S.delete(o)}},onSettings:(o)=>{if(T.add(o),b)o(b.settings);return()=>{T.delete(o)}},onItem:(o)=>{if(f.add(o),b)o(b.item);return()=>{f.delete(o)}},onBlock:(o)=>{if(N.add(o),b?.block)o(b.block);return()=>{N.delete(o)}},onServiceEvent:(o)=>(U.add(o),()=>{U.delete(o)}),onStatusControl:(o)=>(de.add(o),()=>{de.delete(o)}),onPopoverClosed:(o)=>(h.add(o),()=>{h.delete(o)}),setStatusControls:(o)=>{if(b?.features?.statusControls!==!0)return Promise.reject(new I("UNSUPPORTED","This host does not support status controls."));if(!jn(o))return Promise.reject(new I("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return ne({...E,type:"status-controls",id:D(R),payload:{controls:o}})},openPopover:(o)=>{if(b?.features?.popovers!==!0)return Promise.reject(new I("UNSUPPORTED","This host does not support popovers."));if(!zo(o))return Promise.reject(new I("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return ne({...E,type:"popover-open",id:D(R),payload:o})},closePopover:J,setPopoverAnchorActive:we,onResolve:(o)=>(Se=o,()=>{if(Se===o)Se=null}),toast:(o)=>{let s=o.message.trim();if(!s||s.length>uo)return Promise.reject(new I("HOST_REJECTED",`Toast message must contain 1 to ${uo} characters.`));if(o.copy&&o.copy!==!0&&(!o.copy.text.length||o.copy.text.length>po))return Promise.reject(new I("HOST_REJECTED",`Toast copy text must contain 1 to ${po} characters.`));return ne({channel:X,v:V,type:"toast",id:D(R),payload:{...o,message:s}})},openUrl:(o)=>ne({channel:X,v:V,type:"open-url",id:D(R),payload:{url:o}}),...nr(ne,()=>D(R),(o)=>Promise.reject(new I("HOST_REJECTED",o))),answerBlock:(o)=>ne({channel:X,v:V,type:"block-answer",id:D(R),payload:{text:o.trim().slice(0,Jo)}}),writeClipboard:(o)=>ne({channel:X,v:V,type:"clipboard-write",id:D(R),payload:{text:o}}),compose:(o)=>ne({channel:X,v:V,type:"compose",id:D(R),payload:o}),attach:(o)=>ne({channel:X,v:V,type:"attach",id:D(R),payload:Rt(o)}),startSession:async(o)=>{if(o.projectId!==void 0)me(o.projectId);let s=o.worktree;if(s&&s!==!0)if(s.kind==="existing")me(s.directory);else{if(s.name!==void 0)me(s.name,200);if(s.baseBranch!==void 0)me(s.baseBranch,200)}let p=await ie({channel:X,v:V,type:"start-session",id:D(R),payload:on(o)},e.requestTimeoutMs??180000);if(!Qo(p))throw new I("HOST_REJECTED","Host did not return a session.");return p},prompt:(o)=>ie({channel:X,v:V,type:"prompt",id:D(R),payload:nn(o)}).then((s)=>{if(!qo(s))throw new I("HOST_REJECTED","Host did not return a prompt result.");return s}),...Ar(ne,()=>D(R),(o,s)=>Promise.reject(new I(o,s)),()=>b?.features?.sessionLinks===!0),close:()=>ne({channel:X,v:V,type:"close",id:D(R)}),oauthStart:()=>ne({channel:X,v:V,type:"oauth-start",id:D(R)}),oauthDisconnect:()=>ne({channel:X,v:V,type:"oauth-disconnect",id:D(R)}),request:(o)=>(Bt(o.path)?ie({channel:X,v:V,type:"request",id:D(R),payload:o}):kr()).then((s)=>{if(!To(s))throw new I("HOST_REJECTED","Host request result was empty.");return s}),serviceRequest:br(ie,()=>D(R),(o,s)=>Promise.reject(new I(o,s)),kr,()=>b?.features?.serviceBytes===!0),serviceStatus:()=>ie({channel:X,v:V,type:"service-status",id:D(R)}).then((o)=>{if(!an(o))throw new I("HOST_REJECTED","Host did not return service status.");return o}),readFile:(o)=>(yt(o)?ie({channel:X,v:V,type:"file-read",id:D(R),payload:{path:o}}):mo()).then((s)=>{if(!cn(s))throw new I("HOST_REJECTED","Host did not return file content.");return s}),writeFile:(o,s)=>{if(!yt(o))return mo();if(s.length>fo)return Promise.reject(new I("FILE_TOO_LARGE",`Content is over ${fo} characters.`));return ie({channel:X,v:V,type:"file-write",id:D(R),payload:{path:o,content:s}}).then((p)=>{if(!ln(p))throw new I("HOST_REJECTED","Host did not confirm the write.");return p})},listDir:(o)=>(yt(o)?ie({channel:X,v:V,type:"file-list",id:D(R),payload:{path:o}}):mo()).then((s)=>{if(!dn(s))throw new I("HOST_REJECTED","Host did not return directory entries.");return s}),stat:(o)=>(yt(o)?ie({channel:X,v:V,type:"file-stat",id:D(R),payload:{path:o}}):mo()).then((s)=>{if(!un(s))throw new I("HOST_REJECTED","Host did not return file status.");return s}),generate:(o)=>{let s=o.prompt.trim(),p=o.system?.trim();if(s.length===0||s.length>ho)return Promise.reject(new I("HOST_REJECTED",`Prompt must be 1 to ${ho} characters.`));if(p!==void 0&&(p.length===0||p.length>So))return Promise.reject(new I("HOST_REJECTED",`System prompt must be 1 to ${So} characters.`));let A=o.maxOutputTokens===void 0?void 0:Math.min(en,Math.max(1,Math.floor(o.maxOutputTokens)));if(A!==void 0&&!Number.isFinite(A))return Promise.reject(new I("HOST_REJECTED","maxOutputTokens must be a number."));let Z={prompt:s};if(p!==void 0)Z.system=p;if(A!==void 0)Z.maxOutputTokens=A;return ie({channel:X,v:V,type:"generate",id:D(R),payload:Z},e.requestTimeoutMs??tn).then((j)=>{if(!pn(j))throw new I("HOST_REJECTED","Host did not return generated text.");return j})},onLateGenerateResult:(o)=>{K.add(o);for(let s of re.splice(0))H([o],s);return ze(),()=>{K.delete(o)}},openMicrophone:ve,setBadge:(o)=>ne({channel:X,v:V,type:"badge",id:D(R),payload:{count:rn(o)}}),setHeight:(o)=>ne({channel:X,v:V,type:"resize",id:D(R),payload:{height:sn(o)}}),onFileOpen:(o)=>{if(ee.add(o),!w)w=!0,t.addEventListener("keydown",_e,!0);if(z)o(z);return()=>{ee.delete(o)}},onFileSnapshot:(o)=>(ue=o,()=>{if(ue===o)ue=null}),onFileSaved:(o)=>(te.add(o),()=>{te.delete(o)}),reportFileChange:(o)=>x({...E,type:"file-change",payload:{dirty:o.dirty,edited:o.edited}}),requestFileSave:F,reportFileUnsupported:()=>x({...E,type:"file-unsupported"}),dispose:()=>{for(let o of Q.keys())B({...E,type:"workspace-unsubscribe",id:D(R),payload:{subscriptionId:o}});Q.clear();for(let o of se.keys())B({...E,type:"shells-unsubscribe",id:D(R),payload:{subscriptionId:o}});if(se.clear(),Y)Oe(),Y.release(),Y=null;if(q=!0,Se=null,g=null,ue=null,ee.clear(),te.clear(),w)t.removeEventListener("keydown",_e,!0);t.removeEventListener("message",it),t.removeEventListener("keydown",Ee,!0),t.removeEventListener("pointerover",ae),t.removeEventListener("pointermove",ae),t.removeEventListener("pointerout",De),t.removeEventListener("focus",Le),t.removeEventListener("blur",$e);for(let o of oe.values())clearTimeout(o.timer),o.reject(new I("HOST_UNAVAILABLE","Host client was disposed."));oe.clear(),i.clear(),l.clear(),a.clear(),d.clear(),S.clear(),T.clear(),f.clear(),N.clear(),U.clear(),de.clear(),h.clear(),K.clear(),re.length=0}}};var yr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var qi=new Set(yr);var Cr=["none","agent","user"];var ea=new Set(Cr);var ws=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Us=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],vr=(e,t)=>{t.style.colorScheme=e.mode;for(let[r,n]of ws)t.style.setProperty(r,e.tokens[n]);for(let[r,n,i]of Us){let l=e.tokens[i]??"";t.style.setProperty(r,l),t.style.setProperty(n,l)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},hn=(e,t)=>{if(vr(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var Ns={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},ge=(e,t)=>`var(--${e}, var(--oc-${Ns[e]}, ${t}))`,Et=ge("surface-background","transparent"),Oo=ge("surface-elevated","transparent"),Ct=ge("surface-elevated-foreground","inherit"),tt=ge("surface-foreground","inherit"),Ie=ge("surface-muted-foreground","gray"),Ls=ge("surface-muted","transparent"),bt=ge("interactive-border","currentColor"),Ye=ge("interactive-hover","transparent"),xt=ge("interactive-active","transparent"),Sn=ge("interactive-selection","transparent"),Tn=ge("interactive-selection-foreground","inherit"),_t=ge("primary","currentColor"),mn=ge("primary-text","inherit"),gn=ge("error-text","inherit"),Ps=ge("font-sans","inherit"),An=ge("font-mono","monospace"),Lr=ge("radius","9px"),On=`calc(${Lr} - 2px)`,wr=`calc(${Lr} - 4px)`,ke=(e,t,r="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${r})`,Ur=`background-image: linear-gradient(${Ye}, ${Ye});`,Rn=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,bn="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Nr="box-shadow: var(--oc-sdk-lit);",xn=`inset 0 0.5px 0 0 ${ke(tt,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Gs=`
:root {
  --oc-sdk-edge: ${ke(tt,16)};
  --oc-sdk-field-bg: ${Oo};
  --oc-sdk-raised-bg: ${Et};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${ke(tt,14)};
  --oc-sdk-field-bg: ${ke(Et,50,Oo)};
  --oc-sdk-raised-bg: ${Oo};
  --oc-sdk-field-lift: ${xn};
  --oc-sdk-raised-lift: ${xn};
  --oc-sdk-lit: ${xn};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Ao=(e)=>{let t=ge(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${ge(`${e}-text`,"inherit")}; }`},u=(e)=>`calc(${e}rem / 14)`,Ds=`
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
`,Pr=`${Gs}
.oc-sdk { color: ${tt}; font-family: ${Ps}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Ur} }
.oc-sdk-mono { font-family: ${An}; }
.oc-sdk-muted { color: ${Ie}; }
${Ao("success")}${Ao("warning")}${Ao("error")}${Ao("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${_t}; --oc-sdk-tone-text: ${mn}; }

.oc-sdk-btn { border-radius: ${On}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${wr}; }
.oc-sdk-btn[data-variant="default"] { color: ${mn}; background: ${ke(_t,10,Et)}; border-color: ${ke(_t,12)}; ${Nr} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${ke(_t,16,Et)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${ke(_t,22,Et)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Ls}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${Ye}, ${Ye}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${xt}, ${xt}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Ct}; ${bn} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${Ye}, ${Ye}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${xt}, ${xt}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${Ye}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${xt}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${ge("status-error","red")}; color: ${gn}; background: ${ke("var(--oc-sdk-tone)",7,Et)}; border-color: ${ke("var(--oc-sdk-tone)",12)}; ${Nr} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${ke("var(--oc-sdk-tone)",9,Et)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${ke("var(--oc-sdk-tone)",11,Et)}; box-shadow: none; }

.oc-sdk-field-note { color: ${Ie}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${gn}; }
.oc-sdk-input { border-radius: ${On}; background: var(--oc-sdk-field-bg); color: ${Ct}; ${Rn("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${Ie}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${Ye}, ${Ye}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Rn(ke(tt,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Rn(ge("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${An}; }

.oc-sdk-search-icon { color: ${Ie}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${_t}; }
.oc-sdk-search-clear { border-radius: ${wr}; color: ${Ie}; }
.oc-sdk-search-clear:hover { background: ${Ye}; color: ${tt}; }

.oc-sdk-trigger { border-radius: ${On}; background: var(--oc-sdk-raised-bg); color: ${Ct}; ${bn} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${Ye}, ${Ye}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${xt}, ${xt}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${Ie}; }
.oc-sdk-trigger-chevron { color: ${Ie}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${Ct}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Oo}; background-clip: padding-box; color: ${Ct}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${Ye}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Sn}; color: ${Tn}; }
.oc-sdk-option-check { color: ${tt}; }
.oc-sdk-option[data-destructive="true"] { color: ${gn}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${ke(ge("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${Ie}; }
.oc-sdk-popup-empty { color: ${Ie}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${bt}; border-radius: 4px; color: ${tt}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${ke(tt,60,bt)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${bt}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${Et}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${_t}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Ur} }
.oc-sdk-check-desc { color: ${Ie}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${ke(tt,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${Ie}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${tt}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Tn}; background: ${Sn}; border-color: ${bt}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Ct}; background: var(--oc-sdk-raised-bg); ${bn} }
.oc-sdk-tab-count { color: ${Ie}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${ke(tt,6)}; color: ${Ie}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${ke("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${Ye}; }
.oc-sdk-row[aria-selected="true"] { background: ${Sn}; color: ${Tn}; }
.oc-sdk-row-lead { font-family: ${An}; color: ${Ie}; }
.oc-sdk-row-sub { color: ${Ie}; }
.oc-sdk-row-meta { color: ${Ie}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${Ie}; }

.oc-sdk-empty-body { color: ${Ie}; }

.oc-sdk-spinner { color: ${Ie}; }
.oc-sdk-spinner-ring { border-color: ${bt}; border-top-color: ${_t}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${ke("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${Ie}; }

.oc-sdk-separator { color: ${Ie}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${ke(bt,40)}; }

.oc-sdk-progress-label { color: ${Ie}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${ke(tt,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${_t}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${ge("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${ge("success-text","inherit")}; }

.oc-sdk-text a { color: ${mn}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${ke(bt,60)}; }
`,We=`
${Do}
${Ds}
${Pr}`;var Gr=`/* Gauge 3 "Instrument": one flat face for the Work Status strip and the rail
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
.nm { display: flex; align-items: baseline; white-space: nowrap; position: relative; overflow: clip; }
.value, .previous::before {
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
.unit, .previous::after { color: var(--oc-muted, #888); font-size: 13px; margin-left: 5px; }
/* Different formats roll as whole readings. A decimal point cannot share
   a counter window with a digit, nor should 45.9 turn into a lone 9. */
.previous {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: baseline;
  justify-content: inherit;
  pointer-events: none;
}
.previous::before { content: attr(data-number); color: inherit; }
.previous::after { content: attr(data-unit); }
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
`;var Dr=`/* Gauge 3 "Instrument" tokens: the phase colours of the dial, the trace and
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
  /* On a light page the dial's lit arc is ink, not a wash of colour: the same
     hues a shade darker, and drawn nearly opaque. A half-transparent mid-tone
     laid over a 3.2:1 grey tick measures 1.2-1.3:1 against it — a difference
     of hue only, invisible to a colour-blind reader. These are at least 2:1
     darker than the unlit ticks they cross (measured 2.3-2.7:1 sampled), and
     keep --g-write/--g-read above for the trace, the digits and the chart. */
  --g-arc-write: #0a4f78;
  --g-arc-read: #744500;
  --g-arc-tool: #4a2f96;
  --g-arc-land: #115a38;
  --g-arc-render: #8a2459;
  /* The lit arc's floor alpha, and the dim amber the reading arc rests at. */
  --g-lit-floor: .9;
  --g-band-tint: .45;
  /* Reference lines (a chart's peak/average dashes) carry their meaning in
     their position alone, so they need the 3:1 a mark needs. Muted ink at the
     .55-.6 the charts draw it at composites to 2.4-2.7:1 on a light page;
     near-ink ink composites to 3.2-3.7:1 — the same weight as the dial's
     ticks, which is what a reference line should look like. */
  --g-ref: color-mix(in srgb, var(--oc-fg) 92%, transparent);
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
  /* And the arc keeps its own phase colours, the .45 floor it has always had
     and the 28% reading tint: nothing about the dark dial changes. */
  --g-arc-write: var(--g-write);
  --g-arc-read: var(--g-read);
  --g-arc-tool: var(--g-tool);
  --g-arc-land: var(--g-land);
  --g-arc-render: var(--g-render);
  --g-lit-floor: .45;
  --g-band-tint: .28;
  /* Dark keeps the muted ink the charts have always used for references. */
  --g-ref: var(--oc-muted);
}
`;var wt={zh:{unit:"tok/s",now:"当前",toolRunning:"工具执行中",runningTool:"运行",compactingNow:"正在整理上下文",waitingPermission:"等授权",waitingQuestion:"等回答",connecting:"连接中",reconnecting:"重连中",noService:"需在 设置 → 扩展 里允许本地服务",noAccess:"需在 设置 → 扩展 里允许 Gauge 读取会话",unreachable:"连不上服务端事件流",measured:"实测",estimated:"估计",noReasoning:"无推理数据",lastReply:"上轮",tooShort:"时长不足，无法测速",ended:"已结束",failed:"上轮失败",sessionTotals:"会话用量",facts:"引擎与设备",took:"用时",mostly:"主要是",totalMemory:"总内存",askYou:"等你",read:"读取提示",wait:"等待",write:"生成",tool:"工具",speed:"平均速度",avg:"平均",firstWord:"首字",reading:"读取提示",newTokens:"新 token",compacting:"正在整理上下文",noReplyYet:"尚无回复",render:"渲染",queued:"排队",left:"剩余",model:"模型",cost:"已计费",tokens:"tokens",listValue:"按表价计",noPrice:"无公开价格",unpricedSteps:"无公开价格",olderNotPriced:"更早的步骤未计价",cacheHit:"缓存命中",clock30:"30秒",clock5:"5分钟",clock60:"1小时",clockAria:"生成速度时间轴，点按切换窗口",step:"单步",total:"累计",tree:"子代理",subagent:"子代理",engineHolds:"引擎载有",thisModel:"当前模型",ago:"前",memory:"内存",swap:"交换",pressure:"压力",normal:"正常",warning:"警告",critical:"严重"},en:{unit:"tok/s",now:"now",toolRunning:"running tool",runningTool:"Running",compactingNow:"Compacting",waitingPermission:"waiting for permission",waitingQuestion:"waiting for answer",connecting:"connecting",reconnecting:"reconnecting",noService:"Allow the local service in Settings → Extensions",noAccess:"Allow Gauge to read your sessions in Settings → Extensions",unreachable:"cannot reach the server stream",measured:"measured",estimated:"estimated",noReasoning:"no reasoning data",lastReply:"Last reply",tooShort:"too short to rate",ended:"ended",failed:"last turn failed",sessionTotals:"Session totals",facts:"Engine & machine",took:"Took",mostly:"Mostly",totalMemory:"Total",askYou:"waiting on you",read:"reading",wait:"waiting",write:"writing",tool:"tools",speed:"Average",avg:"avg",firstWord:"First word",reading:"reading prompt",newTokens:"new tokens",compacting:"compacting",noReplyYet:"no reply yet",render:"render",queued:"queued",left:"left",model:"Model",cost:"Billed",tokens:"tokens",listValue:"At list price",noPrice:"no published price",unpricedSteps:"with no published price",olderNotPriced:"older steps not priced",cacheHit:"Cache hit",clock30:"30s",clock5:"5m",clock60:"1h",clockAria:"Generation clock. Tap to change the window",step:"step",total:"total",tree:"Subagents",subagent:"subagent",engineHolds:"Engine holds",thisModel:"this model",ago:"ago",memory:"Memory",swap:"Swap",pressure:"Pressure",normal:"normal",warning:"warning",critical:"critical"}};function $r(e,t=wt.en){if(!e||e.state==="open")return"";if(e.state==="retrying")return t.reconnecting;return e.state==="off"?t.unreachable:t.connecting}function Ws(e,t,r,n=160,i=0.4){let l=1-Math.exp(-Math.max(0,r)/n),a=e+(t-e)*l;return Math.abs(t-a)<i?t:a}function Hr(){let e=new Map,t=null,r=null,n=null;return(i,l,a=!1)=>{if(!i.length)return e.clear(),t=r=n=null,[];let d=t===null?0:Math.min(200,Math.max(0,l-t)),S=new Map,T=n,f=i.map((N)=>{let U=Number.isFinite(N.v)?Math.min(1,Math.max(0,N.v)):0,de=e.get(N.t)??(r!==null&&N.t>r?T??U:U),h=a?U:Ws(de,U,d,160,0.0001);return S.set(N.t,h),T=h,{t:N.t,v:h}});return e=S,t=l,r=i.at(-1).t,n=f.at(-1).v,f}}function Xr(e,t,r=100){let n=Math.max(1,...t);if(!Number.isFinite(e)||e<=0)return n;if(n>=e)return n;return e+(n-e)*(1-0.94**(Math.max(0,r)/100))}function Vr(e,t="series"){let r=e[t];if(!r||!Array.isArray(r.v))return[];let n=t==="seriesWide"?1e4:t==="seriesLong"?1000:250,i=r.step>0?r.step:n,l=Array.isArray(r.d)&&r.d.length===r.v.length?r.d:null;return r.v.map((a,d)=>({t:r.t0+(l?l[d]:d*i),v:a}))}function Fr(e){let t=Array.isArray(e)?e:[],r=t.length;if(r<2)return[];let n=[],i=[];for(let a=0;a<r-1;a+=1)n[a]=t[a+1].x-t[a].x,i[a]=(t[a+1].y-t[a].y)/n[a];let l=Array(r);l[0]=i[0],l[r-1]=i[r-2];for(let a=1;a<r-1;a+=1)l[a]=i[a-1]*i[a]<=0?0:(i[a-1]+i[a])/2;for(let a=0;a<r-1;a+=1)if(i[a]===0)l[a]=0,l[a+1]=0;else{let d=l[a]/i[a],S=l[a+1]/i[a],T=d*d+S*S;if(T>9){let f=3/Math.sqrt(T);l[a]=f*d*i[a],l[a+1]=f*S*i[a]}}return t.slice(0,-1).map((a,d)=>({c1x:a.x+n[d]/3,c1y:a.y+l[d]*n[d]/3,c2x:t[d+1].x-n[d]/3,c2y:t[d+1].y-l[d+1]*n[d]/3,x:t[d+1].x,y:t[d+1].y}))}var Ae=window.matchMedia("(prefers-reduced-motion: reduce)"),In=(e)=>Boolean(e?.turn?.active||e?.status==="streaming"||e?.status==="tool");function Kt(e,t){return e?.state==="saved"&&e.endedAt>0&&t-e.endedAt>=60000?e.endedAt:null}var he=(e,t,r)=>{let n=document.createElement(e);if(t)n.className=t;if(r!==void 0)n.textContent=r;return n};var Ks="cubic-bezier(.16, 1, .3, 1)",kn="cubic-bezier(.4, 0, 1, 1)",yn="cubic-bezier(.2, .7, .2, 1)",Io=180,zs=(e)=>e<=0.0031308?12.92*e:1.055*e**0.4166666666666667-0.055,js=(e)=>e<=0.04045?e/12.92:((e+0.055)/1.055)**2.4;function Br([e,t,r]){let[n,i,l]=[e,t,r].map((U)=>js(U/255)),a=Math.cbrt(0.4122214708*n+0.5363325363*i+0.0514459929*l),d=Math.cbrt(0.2119034982*n+0.6806995451*i+0.1073969566*l),S=Math.cbrt(0.0883024619*n+0.2817188376*i+0.6299787005*l),T=0.2104542553*a+0.793617785*d-0.0040720468*S,f=1.9779984951*a-2.428592205*d+0.4505937099*S,N=0.0259040371*a+0.7827717662*d-0.808675766*S;return[T,Math.hypot(f,N),(Math.atan2(N,f)*180/Math.PI+360)%360]}function Wr([e,t,r]){let n=r*Math.PI/180,i=t*Math.cos(n),l=t*Math.sin(n),a=(e+0.3963377774*i+0.2158037573*l)**3,d=(e-0.1055613458*i-0.0638541728*l)**3,S=(e-0.0894841775*i-1.291485548*l)**3,T=(f)=>255*Math.min(1,Math.max(0,zs(f)));return[T(4.0767416621*a-3.3077115913*d+0.2309699292*S),T(-1.2684380046*a+2.6097574011*d-0.3413193965*S),T(-0.0041960863*a-0.7034186147*d+1.707614701*S)]}function ko(e,t,r){let[n,i,l]=Br(e),[a,d,S]=Br(t);if(i<0.0001&&d<0.0001)return Wr([n+(a-n)*r,0,l]);let T=S-l;if(T>180)T-=360;else if(T<-180)T+=360;return Wr([n+(a-n)*r,i+(d-i)*r,l+T*r])}function Kr(e,t,{move:r=!0,direction:n=1,stagger:i=0,all:l=!1}={}){let a=e.textContent;if(a===t&&!l)return;let d=[...a],S=[...t],T=d.length-S.length,f=S.map((N,U)=>{let de=he("span","d");de.append(he("span","g",N));let h=d[U+T]??"";if(!r||h===N&&(!l||N==="."))return de;if(de.style.setProperty("--i",String(U)),de.style.setProperty("--dir",String(n)),de.style.setProperty("--stagger",`${i}ms`),h)de.dataset.was=h;de.classList.add("roll");let K=(re)=>{if(re.animationName!=="roll-in")return;de.removeEventListener("animationend",K),de.classList.remove("roll"),delete de.dataset.was};return de.addEventListener("animationend",K),de});e.replaceChildren(...f)}var zt=(e,{delay:t=0,distance:r=6,duration:n=460}={})=>e.animate([{opacity:0,transform:`translateY(${r}px)`},{opacity:1,transform:"none"}],{duration:n,delay:t,easing:Ks,fill:"backwards"});var zr=(e=0)=>({pos:e,vel:0,acc:0});function Cn(e,t,r){e.acc+=Math.min(0.05,Math.max(0,r));while(e.acc>=0.004166666666666667)e.vel+=((t-e.pos)*196-e.vel*15.4)*0.004166666666666667,e.pos+=e.vel*0.004166666666666667,e.acc-=0.004166666666666667}var vn=(e,t)=>Math.abs(e.pos-t)<=0.001&&Math.abs(e.vel)<=0.001;function ht(e,t){e.pos=t,e.vel=0,e.acc=0}var Ys={width:92,height:54,cx:41.5,cy:48,radius:40.5,ticks:25,stroke:2,inner:0.77,quarter:0.68,needle:0.71,tail:0.15,base:4,hub:4.8,orbit:0},Js={width:270,height:150,cx:135,cy:138,radius:117,ticks:61,stroke:2,inner:0.86,quarter:0.79,needle:0.77,tail:0.13,base:7,hub:8,orbit:9};function jt(e){let t=e.ownerDocument.createElement("i");t.style.position="absolute",t.style.width="0",t.style.height="0",t.style.visibility="hidden",e.append(t);let r=(l,a)=>{t.style.color=`var(${l}, ${a})`,t.style.color=`color-mix(in srgb, var(${l}, ${a}), transparent 0%)`;let d=getComputedStyle(t).color,S=(d.match(/-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi)||[]).map(Number);if(S.length<3)return[128,128,128,1];let T=d.startsWith("color(srgb ")?255:1;return[S[0]*T,S[1]*T,S[2]*T,S[3]??1]},n=(l,a)=>{let d=parseFloat(getComputedStyle(t).getPropertyValue(l));return Number.isFinite(d)?d:a},i={write:r("--g-write","#62d0ff"),read:r("--g-read","#ffb547"),tool:r("--g-tool","#b48cff"),land:r("--g-land","#79e3a3"),render:r("--g-render","#ff8fc7"),tick:r("--g-tick","rgba(128,128,128,.12)"),peak:r("--g-peak","#f2f2f3"),bg:r("--oc-bg","#08090a"),muted:r("--oc-muted","#888"),warning:r("--oc-warning","#fb0"),error:r("--oc-error","#f66"),arc:{write:r("--g-arc-write","var(--g-write)"),read:r("--g-arc-read","var(--g-read)"),tool:r("--g-arc-tool","var(--g-tool)"),land:r("--g-arc-land","var(--g-land)"),render:r("--g-arc-render","var(--g-render)")},litFloor:n("--g-lit-floor",0.45),bandTint:n("--g-band-tint",0.28)};return t.remove(),i}var Ce=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,yo=(e,t,r)=>[0,1,2].map((n)=>Math.round(e[n]+(t[n]-e[n])*r)),ot=(e)=>Math.max(0,Math.min(1,e)),Qs=(e)=>1-(1-e)**3,wn=(e)=>e<0.5?4*e**3:1-(-2*e+2)**3/2,Un=0.6,qs=0.8,jr=1.0166666666666666;function Yr(e,t,r){let n=e.getContext("2d"),i=jt(t),l=r?Js:Ys,{width:a,height:d,cx:S,cy:T,radius:f,ticks:N}=l,U=N-1,de=Array.from({length:N},(_,O)=>{let v=O/U,k=Math.PI+v*Math.PI,c=Math.cos(k),m=Math.sin(k),G=f*(O%(U/4)===0?l.quarter:l.inner);return{f:v,x1:S+c*G,y1:T+m*G,x2:S+c*f,y2:T+m*f}}),h="idle",K=0,re=0,Se=!1,g=0,ee=0,te=0,ue=50,z=50,w=zr(),oe=1/0,Q=1/0,se=1/0,q=1/0,R=0,b=0,pe=[...i.arc.write],ye=0,le=0,Fe=0,Y=new Float32Array(N),Be=new Float32Array(N),B=0,ze="";function H(){let _=Math.min(2,window.devicePixelRatio||1),O=Math.round(a*_),v=Math.round(d*_);if(e.width!==O||e.height!==v)e.width=O,e.height=v;n.setTransform(_,0,0,_,0,0)}function it(){if(!Number.isFinite(oe))return 0;return oe<0.36?wn(oe/0.36):oe<1?1-wn((oe-0.36)/0.64):0}let ie=(_)=>ot(_/Math.max(1,ue));function ne(){if(h==="writing")return g/Math.max(1,ue);if(h==="reading")return re+(Te()?He():0);if(h==="render")return re;if(h==="idle")return Number.isFinite(Q)?b:0;return 0}let E=()=>h==="idle"&&!J()&&ee>0?1:0,x=()=>(h==="tool"||h==="chase-read")&&!Ae.matches,F=1800,Oe=250,ve=150,_e=0.05,Ee=0.35,Te=()=>h==="reading"&&Se&&!Ae.matches&&!J(),ae=null,De=(_)=>Math.max(0,_-(ae??_))%(F+Oe),Le=(_)=>{let O=De(_);if(O>=F)return 1;let v=O/F;return v<0.5?2*v*v:1-(-2*v+2)**2/2},$e=(_)=>{let O=De(_);if(O<ve)return O/ve;if(O<=F)return 1;return 1-(O-F)/Oe},me=4,He=()=>Math.min(Math.sin(Math.PI*ot(Le(B)))*(me/180),0.027777777777777776),be=250,C=null,J=()=>Number.isFinite(se),we=()=>h==="reading"||h==="chase-read"?i.arc.read:h==="tool"?i.arc.tool:h==="render"?i.arc.render:h==="waiting"?i.warning:h==="failed"?i.error:i.arc.write,o=()=>J()||h==="writing"||h==="reading"||h==="render"?1:0;function s(){if(J())return ot(w.pos);if(h==="reading"||h==="render")return re;return h==="writing"?ot(w.pos):0}function p(_){if(C&&_-C.ts>=be)C=null;let O=s(),v=h==="waiting"||h==="failed",k=h==="tool"||h==="chase-read",c=Te(),m=c?Le(_):0,G=c?$e(_):0,y=U/4,L=Ae.matches?y:_/1500%1*N,M=i.litFloor,P=i.bandTint,W=(fe)=>O>0?ot((O-fe)*U+1)*(M+(1-M)*Math.min(1,fe/Math.max(O,0.01))**2):0;for(let fe=0;fe<N;fe++){let xe=fe/U,Me=0;if(v)Me=0.4;else if(k&&!J()){let Pe=(L-fe+N)%N;Me=Ae.matches?Pe<=y?1:0:Pe<y?(1-Pe/y)**1.3:Pe>N-1?Pe-(N-1):0}else if(c){let Pe=(xe-m)/_e;Me=Math.max(P,Math.exp(-Pe*Pe)*G)}else if(C){let Pe=ot((_-C.ts)/be),et=(xe-C.at)/_e;Me=Math.max(W(xe),Math.max(P,Math.exp(-et*et)*C.fade)*(1-Pe))}else if(O>0)Me=W(xe);else if(Se&&h==="reading")Me=P;Be[fe]=Me}}let A=()=>{for(let O=0;O<N;O++)if(Math.abs(Y[O]-Be[O])>0.004)return!0;let _=we();return Math.abs(s()-le)>0.002||Math.abs(o()-ye)>0.01||Math.abs(E()-Fe)>0.01||Math.abs(_[0]-pe[0])+Math.abs(_[1]-pe[1])+Math.abs(_[2]-pe[2])>2};function Z(_){let O=we(),v=Math.min(1,_*9);pe=ko(pe,O,v),ye+=(o()-ye)*Math.min(1,_*8),Fe+=(E()-Fe)*Math.min(1,_*9);let k=s();le+=(k-le)*Math.min(1,_*(k<le?11:28));let c=Te()||C?8:2.8;for(let m=0;m<N;m++)Y[m]=Be[m]>=Y[m]?Y[m]+(Be[m]-Y[m])*Math.min(1,_*30):Math.max(Be[m],Y[m]-_*c);if(!A())j()}function j(){pe=[...we()],ye=o(),Fe=E(),le=s(),Y.set(Be)}let ce=()=>pe.map(Math.round);function nt(){return Math.abs(w.vel)>0.001||Math.abs(ne()-w.pos)>0.001||Math.abs(K-re)>0.001||Number.isFinite(oe)||Number.isFinite(Q)||J()||Number.isFinite(q)||R>0||ue!==z||x()||Te()||Boolean(C)||A()}function Re(_,O,v,k,c,m){if(v-O<=0.001)return;n.strokeStyle=Ce(k,c),n.lineWidth=m,n.beginPath(),n.arc(S,T,_,Math.PI*(1+O),Math.PI*(1+v)),n.stroke()}function at(_,O,v,k,c){let m=Math.PI*(1+O);n.fillStyle=Ce(v,k),n.beginPath(),n.arc(S+Math.cos(m)*_,T+Math.sin(m)*_,c,0,7),n.fill()}function Dt(_,O){n.strokeStyle=O,n.lineWidth=l.stroke,n.beginPath(),n.moveTo(_.x1,_.y1),n.lineTo(_.x2,_.y2),n.stroke()}function ct(_,O,v,k){let c=f*(1-l.inner),m=l.orbit?10:2;n.lineCap="butt",Re(f-c/2,_,O,v,0.07*k,c+m),Re(f-c/2,_,O,v,0.11*k,c+2),n.lineCap="round"}function Mt(_,O,v){let k=Math.PI*(1+_),c=f*(1+l.inner)/2,m=S+c*Math.cos(k),G=T+c*Math.sin(k),y=-Math.sin(k)*c*0.28,L=Math.cos(k)*c*0.28,M=n.createLinearGradient(m-y,G-L,m+y,G+L);for(let P of[0,0.25,0.5,0.75,1])M.addColorStop(P,Ce(O,Ee*v*Math.sin(Math.PI*P)**2));n.lineCap="butt",n.lineWidth=f*(1-l.inner)+(l.orbit?8:2),n.strokeStyle=M,n.beginPath(),n.arc(S,T,c,Math.PI*(1+Math.max(0,_-0.1)),Math.PI*(1+Math.min(1,_+0.1))),n.stroke(),n.lineCap="round"}function Lo(_,O,v){let k=Math.PI+Math.max(-0.04,Math.min(1.03,_))*Math.PI,c=Math.cos(k),m=Math.sin(k),G=(y,L)=>[S+c*y-m*L,T+m*y+c*L];n.fillStyle=Ce(O,v),n.beginPath(),n.moveTo(...G(-f*l.tail,l.base*0.28)),n.lineTo(...G(0,l.base/2)),n.lineTo(...G(f*l.needle,0.6)),n.lineTo(...G(f*l.needle,-0.6)),n.lineTo(...G(0,-l.base/2)),n.lineTo(...G(-f*l.tail,-l.base*0.28)),n.closePath(),n.fill()}function Po(_,O){let v=Math.max(-0.04,w.pos);Lo(v,_,1),n.fillStyle=Ce(i.bg,1),n.strokeStyle=Ce(_,1),n.lineWidth=l.stroke,n.beginPath(),n.arc(S,T,l.hub,0,7),n.fill(),n.stroke(),n.fillStyle=Ce(O,1),n.beginPath(),n.arc(S,T,l.hub*0.36,0,7),n.fill()}function Zt(){if(!r)return;let _=h==="reading"&&!Se||h==="render"?"100%":h==="writing"||h==="idle"?String(z):"";if(r.textContent!==_)r.textContent=_,r.parentElement.dataset.active=String(Boolean(_))}function ut(_){H(),n.clearRect(0,0,a,d),n.lineCap="round",Zt();let O=ce(),v=(h==="tool"||h==="chase-read")&&!J(),k=f+l.orbit;if(l.orbit)Re(k,0,1,i.tick,i.tick[3],2);if(le>0.004)ct(0,le,O,1);if(Te())Mt(Le(_),O,$e(_));else if(C){let M=ot((_-C.ts)/be);Mt(C.at,O,C.fade*(1-M))}if(v&&!Ae.matches){let M=Math.min(1,_/1500%1*N/U);if(ct(Math.max(0,M-0.22),M,O,1),l.orbit)Re(k,Math.max(0,M-0.22),M,O,0.9,2.5),at(k,M,O,0.22,8),at(k,M,O,1,3)}let c=s(),m=yo(O,i.peak,0.45);for(let M=0;M<N;M++){let P=de[M];if(Dt(P,Ce(i.tick,i.tick[3])),Y[M]>0.004){let W=!v&&c>0&&P.f<=c+1/U&&P.f>c-1/U;Dt(P,Ce(W?m:O,Y[M]))}}let G=Math.max(b,ie(ee));if(R>0){let M=G*wn(Number.isFinite(Q)?ot(Q):1);ct(0,M,i.arc.land,1.5*R);for(let P of de){if(P.f>M+0.001)break;let W=Number.isFinite(Q)&&M-P.f<2.5/U;Dt(P,Ce(W?yo(i.arc.land,i.peak,0.65):i.arc.land,W?1:R))}if(l.orbit)Re(k,0,M,i.arc.land,R,2.5)}let y=ie(ee);if(Fe>0.004&&h==="idle"&&!J()&&ee>0){if(!(te>0&&Math.abs(y-ie(te))*U<=2)){let P=Math.PI*(1+y),W=Math.cos(P),fe=Math.sin(P),xe=l.orbit?k-5.5:f*l.inner-1,Me=l.orbit?k+5.5:f+1;n.strokeStyle=Ce(i.arc.write,0.9*Fe),n.lineWidth=l.stroke,n.beginPath(),n.moveTo(S+W*xe,T+fe*xe),n.lineTo(S+W*Me,T+fe*Me),n.stroke()}}if(l.orbit){if(le>0.004&&c>0)Re(k,0,le,O,0.9,2.5),at(k,le,O,0.22,8),at(k,le,O,1,3);else if(le>0.004)Re(k,0,le,O,0.9-0.5*(1-ye),2.5);if(te>0&&(h==="writing"||h==="idle")&&!J())at(k,ie(te),i.bg,1,4.5),at(k,ie(te),i.error,1,2.6)}else if(le>0.004&&c>0)at(f,le,O,0.25,5);if(Number.isFinite(q)){let M=Math.PI*(1+G),P=l.orbit?k:f,W=Qs(q);n.strokeStyle=Ce(i.arc.land,0.8*(1-W)),n.lineWidth=1.5,n.beginPath(),n.arc(S+Math.cos(M)*P,T+Math.sin(M)*P,2+W*(l.orbit?16:6),0,7),n.stroke()}let L=yo(i.peak,i.bg,0.38);Po(yo(L,i.peak,ye),ye>0.5?O:h==="idle"&&ee>0?i.arc.write:i.muted)}function eo(_){let O=h;h=_.phase,Se=Boolean(_.indeterminate),K=Number.isFinite(_.share)?ot(_.share):0,g=Number.isFinite(_.speed)?Math.max(0,_.speed):0,ee=Number.isFinite(_.lastSpeed)?Math.max(0,_.lastSpeed):0,te=Number.isFinite(_.peak)?Math.max(0,_.peak):0;let v=Math.max(50,te,ee,h==="writing"?g:0);if(z=Math.ceil(v/50)*50,h!=="reading"||Se||_.still||Ae.matches)C=null;else if(ae!==null)C={at:Le(B),fade:$e(B),ts:B};if(!Te())ae=null;if(Se||h!==O&&(h==="reading"||h==="render"))re=0;if(_.still||Ae.matches){if(ue=z,re=K,oe=Q=q=1/0,R=0,!J())ht(w,ne())}else{if(h==="writing"&&O!=="writing")Q=q=1/0,R=0;if(h!=="writing")oe=1/0}if(p(B),(_.still||Ae.matches)&&!J())j();e.classList.toggle("dim",h==="dropped");let k=[h,K.toFixed(3),ee,te,z,Ae.matches,e.width].join("|");if(k!==ze||nt())ze=k,ut(B)}function At(){if(Ae.matches)return;Q=0,q=1/0,R=1,b=ot(w.pos)}function $t(){if(Ae.matches||h==="dropped")return;se=0,ht(w,0),le=ye=0,Y.fill(0),p(B),ut(B)}function Ht(_,O){if(B=O,Te()&&ae===null)ae=O;let v=!1;if(ue!==z){if(ue+=(z-ue)*Math.min(1,_*2.5),Math.abs(z-ue)<=0.5)ue=z;v=!0}if(re!==K){if(re+=(K-re)*Math.min(1,_*7),Ae.matches||Math.abs(K-re)<=0.001)re=K;v=!0}let k=ne();if(J()){se+=_;let c=se<Un?1:k;if(Cn(w,c,_),w.pos>jr){if(w.pos=jr,w.vel>0)w.vel=0}if(se>=Un+qs||se>=Un&&vn(w,c))se=1/0,ht(w,ne());v=!0}else if(Ae.matches){if(w.pos!==k||w.vel!==0)ht(w,k),v=!0}else if(Math.abs(w.vel)>0.001||Math.abs(k-w.pos)>0.001){if(Cn(w,k,_),vn(w,k))ht(w,k);v=!0}else if(w.pos!==k||w.vel!==0)ht(w,k),v=!0;if(Number.isFinite(oe)){if(oe+=_,oe>=1)oe=1/0;v=!0}if(Number.isFinite(Q)){if(Q+=_/0.55,Q>=1)Q=1/0,q=0;v=!0}else if(R>0)R=Math.max(0,R-_*1.1),v=!0;if(Number.isFinite(q)){if(q+=_/0.7,q>=1)q=1/0;v=!0}if(x())v=!0;if(Te()||C)v=!0;if(p(O),A())Z(_),v=!0;if(v)ut(O);return v}function to(){h="idle",Se=!1,K=re=g=ee=te=0,C=null,ae=null,ht(w,0),oe=Q=se=q=1/0,R=0,ue=z=50,ze="",e.classList.remove("dim"),p(B),j(),ut(B)}function St(){i=jt(t),ze="",p(B),j(),ut(B)}function Go(){ae=C=null,oe=Q=se=q=1/0,R=0,ue=z,re=K,ht(w,ne()),ze="",p(B),j(),ut(B)}return e.__gaugeDial=()=>({phase:h,pos:w.pos,vel:w.vel,target:ne(),ceiling:ue,mark:Fe,markAt:ie(ee),ig:Number.isFinite(oe)?oe:null,env:it(),lit:h==="writing"?ot(w.pos):null,colour:ce(),bandAt:Te()?Le(B):null,dissolve:C?ot((B-C.ts)/be):null}),{set:eo,frame:Ht,busy:nt,land:At,ignite:$t,reset:to,retheme:St,still:Go}}var qe=30,Zs=3,Ut=2;function Jr(e,t,r){let n=e.querySelector("canvas"),i=n.getContext("2d"),l=e.querySelector(".win"),a=jt(r),d=Hr(),S=[30,300,3600],T=S[0],f=null,N=[],U=1,de=0,h=0,K=null,re,Se="idle",g="",ee=!1,te=null,ue=0,z=!1,w=null,oe=1,Q=8,se=()=>(te??R()).map(Math.round),q=(E)=>w===null?1:Math.min(1,Math.max(0,(E-w)/1000)),R=()=>Se==="reading"||Se==="chase-read"?a.read:Se==="tool"?a.tool:Se==="render"?a.render:a.write;function b(){oe=Math.max(1,n.getBoundingClientRect().width),Q=l.offsetWidth}function pe(){let E=Math.min(2,window.devicePixelRatio||1),x=Math.round(oe*E),F=Math.round(qe*E);if(n.width!==x||n.height!==F)n.width=x,n.height=F;return i.setTransform(E,0,0,E,0,0),oe}function ye(E){i.moveTo(E[0].x,E[0].y);for(let x of Fr(E))i.bezierCurveTo(x.c1x,x.c1y,x.c2x,x.c2y,x.x,x.y)}function le(E,x,F,Oe,ve,_e,Ee,Te,ae){if(i.clearRect(0,0,n.width,n.height),i.save(),ae<1)i.beginPath(),i.rect(0,0,E*(1-(1-ae)**3)+6,qe),i.clip();Y(E,x,F,Oe,ve,_e,Ee,Te),i.restore()}function Fe(E){let x=i.createLinearGradient(0,0,E*0.35,0);x.addColorStop(0,"rgba(0,0,0,1)"),x.addColorStop(1,"rgba(0,0,0,0)"),i.globalCompositeOperation="destination-out",i.fillStyle=x,i.fillRect(0,0,E*0.35,qe),i.globalCompositeOperation="source-over"}function Y(E,x,F,Oe,ve,_e,Ee,Te){for(let[C,J]of _e??[]){if(J<=x||C>=x+F)continue;let we=(Math.max(x,C)-x)*E/F,o=(Math.min(x+F,J)-x)*E/F,s=Math.max(2,o-we);if(i.fillStyle=Ce(a.read,0.7),i.beginPath(),i.roundRect)i.roundRect(we,qe-2,s,2,1);else i.rect(we,qe-2,s,2);i.fill()}if(Ee||Oe.length<2){i.beginPath(),i.moveTo(0,qe-Ut),i.lineTo(E,qe-Ut),i.strokeStyle=Ee?Ce(a.muted,0.8):Ce(se(),0.45),i.lineWidth=1.4,i.lineCap="round",i.stroke(),Fe(E);return}let ae=ve.map((C)=>({x:(C.t-x)*E/F,y:qe-Ut-Math.min(1,Math.max(0,C.v))*(qe-Zs-Ut)}));if(Oe[0].v===0&&ae[0].x>0.5)ae.unshift({x:0,y:qe-Ut});if(Oe.at(-1).v===0)ae.at(-1).y=qe-Ut;let De=i.createLinearGradient(0,0,0,qe);De.addColorStop(0,Ce(a.write,0.3)),De.addColorStop(1,Ce(a.write,0)),i.beginPath(),ye(ae),i.lineTo(ae.at(-1).x,qe),i.lineTo(ae[0].x,qe),i.closePath(),i.fillStyle=De,i.fill();let Le=i.createLinearGradient(0,0,E,0),$e=[];for(let[C,J]of _e??[]){let we=Math.max(x,C),o=Math.min(x+F,J);if(o>we)$e.push([(we-x)*E/F,"read"],[(o-x)*E/F,"write"])}let me=f?.doing;if(me?.kind==="tool"||me?.kind==="compaction"){let C=Math.max(x,x+F-me.ms);if(x+F>C)$e.push([(C-x)*E/F,me.kind==="tool"?"tool":"read"],[E,"write"])}$e.sort((C,J)=>C[0]-J[0]);let He="write",be=(C,J)=>Le.addColorStop(Math.max(0,Math.min(1,C/E)),Ce(a[J],0.25+0.75*Math.min(1,C/E)));be(0,He);for(let[C,J]of $e){if(J===He)continue;be(C,He),be(C,J),He=J}if(be(E,He),i.beginPath(),ye(ae),i.strokeStyle=Ee?Ce(a.muted,0.8):Le,i.lineWidth=1.4,i.lineJoin="round",i.lineCap="round",i.stroke(),Te&&!Ee){let C=ae.at(-1),J=Math.min(C.x,E-4),we=me?.kind==="tool"?a.tool:f?.gauge?.prompt||f?.gauge?.reading?a.read:f?.gauge?.render&&f?.status==="idle"?a.render:a.write;for(let[o,s]of[[5.5,0.22],[2.2,1]])i.fillStyle=Ce(we,s),i.beginPath(),i.arc(J,C.y,o,0,7),i.fill()}Fe(E)}let Be=()=>K===null&&!Ae.matches&&(f?.status==="streaming"||Boolean(f?.turn?.active));function B(E,x=!1){if(!f||e.disabled)return;let F=Be(),Oe=f.status==="streaming"&&T===30?0:200,ve=R();if(!te||Ae.matches)te=[...ve];else{let p=Math.min(0.3,Math.min(1,Math.max(0,E-ue)/1000*9));te=ko(te,ve,p)}if(ue=E,z=ve.some((p,A)=>Math.abs(p-te[A])>2),!z)te=[...ve];let _e=Ae.matches?1:q(E);if(_e>=1)w=null;let Ee=z||_e<1;if(F&&!x&&!Ee&&E-h<Oe)return;let Te=!F&&ee;ee=F;let ae=F?Math.min(1500,Math.max(0,E-de)):0,De=T*1000,Le=N.at(-1)?.t,$e=K!==null?K:F?f.generatedAt+ae:Le&&f.generatedAt-Le<De?Le:f.generatedAt,me=$e-De,He=Math.max(40,pe()-Q-8),be=N.filter((p)=>p.t>=me&&p.t<=$e),C=Math.max(1,...be.map((p)=>p.v));U=F?Xr(U,[C],Math.min(200,E-h)):C,h=E;let J=d(be.map((p)=>({t:p.t,v:p.v/U})),E,!F),we=!be.some((p)=>p.v>0),o=f.gauge?.bands,s=[T,K??"",He,n.width,n.height,Se,we,be.length,be[0]?.t??0,be.at(-1)?.t??0,be.at(-1)?.v??0,Math.round(U*10),o?.length??0,o?.at(-1)?.[1]??0,f?.doing?.kind??"",Math.round((f?.doing?.ms??0)/1000)].join("|");if(!x&&!F&&!Te&&!Ee&&s===g)return;g=s,le(He,me,De,be,J,o,we,F,_e)}function ze(E,x,F,Oe=!1){let ve=performance.now();if(F)Se=F;if(f!==E)de=ve;f=E,re=x,K=E?Kt(E.recording,E.generatedAt):null;let _e=T===3600&&E?.seriesWide?.v?.length?"seriesWide":T>30?"seriesLong":"series";N=E?Vr(E,E[_e]?.v?.length?_e:"series"):[];let Ee=T===30?re.clock30:T===300?re.clock5:re.clock60;if(l.textContent=K===null?Ee:`${Ee} · ${re.ended}`,!e.disabled)b();e.setAttribute("aria-label",`${re.clockAria}: ${l.textContent}`),e.title=K===null?l.textContent:`${l.textContent} · ${new Date(K).toLocaleString()}`,B(ve,Oe)}function H(){T=S[0],U=1,f=null,Se="idle",g="",ee=!1,te=null,z=!1,w=null,d([],0),i.clearRect(0,0,n.width,n.height)}function it(){a=jt(r),g="",te=null,B(performance.now(),!0)}e.addEventListener("click",()=>{T=S[(S.indexOf(T)+1)%S.length],U=1,d([],0),ze(f,re,void 0,!0),t?.()});function ie(){if(Ae.matches||!f)return;w=performance.now(),B(w)}function ne(){return Be()||z||w!==null}return{update:ze,paint:B,reset:H,retheme:it,reveal:ie,animating:ne,get seconds(){return T}}}function Nt(e){let t=Number(e)||0;if(t>=1e9)return`${(t/1e9).toFixed(t>=10000000000?0:1)}B`;if(t>=1e6)return`${(t/1e6).toFixed(t>=1e8?0:1)}M`;if(t>=1e4){let r=Math.round(t/1000);return r>=1000?`${(t/1e6).toFixed(1)}M`:`${r}k`}if(t>=1000)return`${(t/1000).toFixed(1)}k`;return String(Math.round(t))}function Lt(e,t=0){let n=((Number(e)||0)*100).toFixed(t);if(t>0)n=n.replace(/\.?0+$/,"");return`${n}%`}function Qr(e){let t=Number(e)||0;if(t<=0)return"—";if(t<1000)return`${Math.round(t)} ms`;return`${(t/1000).toFixed(t<1e4?1:0)} s`}function Nn(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`$${e.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}`;return`$${e.toFixed(Math.abs(e)>=10?2:4)}`}function qr(e){let t=Number(e);if(!Number.isFinite(t)||t<1000)return"";let r=Math.floor(t/1000);if(r<60)return`${r}s`;let n=Math.floor(r/60);if(n<60)return`${n}m ${String(r%60).padStart(2,"0")}s`;return`${Math.floor(n/60)}h ${String(n%60).padStart(2,"0")}m`}var Zr=`.totals-grid {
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
`;var es=[{key:"input",label:"In",share:"prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included, and their share of the prompt"},{key:"output",label:"Out",share:"generated",hint:"tokens written in the answers, subagents included, and their share of the generated tokens"},{key:"reasoning",label:"Think",share:"generated",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}];function ts(e){let t=e.getRootNode();(t.head??t).append(he("style","",Zr));let r=new Map;e.textContent="";for(let n of es){let i=he("div",["cell",n.top?"cell-top":""].filter(Boolean).join(" ")),l=he("span","cell-label",n.label),a=he("span","cell-value","0"),d=he("i","cell-share","");a.append(d),i.append(l,a),i.title=n.hint,e.append(i),r.set(n.key,{value:a,share:d})}return r}var Ln=new WeakMap;function os(e,t,r=!1){ti(e,t);for(let{value:n}of e.values()){let i=n.textContent;if(r&&Ln.has(n)&&Ln.get(n)!==i)n.animate([{opacity:0.45,transform:"translateY(.3em)"},{opacity:1,transform:"none"}],{duration:520,easing:"cubic-bezier(.16, 1, .3, 1)"});Ln.set(n,i)}}function ti(e,t){let r=t.totals??{},n=r.prompt||0,i=r.generated||0;for(let l of es){let a=e.get(l.key);if(!a)continue;if(!t.totals){a.value.firstChild.textContent="—",a.share.textContent="";continue}let d=r[l.key]??0;if(l.key==="ttft"){a.value.firstChild.textContent=t.live?.ttftMs>0?Qr(t.live.ttftMs):"—",a.share.textContent="";continue}if(l.key==="cacheHitRate"){a.value.firstChild.textContent=n>0?Lt(d,0):"—",a.share.textContent="";continue}if(a.value.firstChild.textContent=Nt(d),l.key==="cacheRead"){a.share.textContent=r.cacheWrite>0?`write ${Nt(r.cacheWrite)}`:"";continue}let S=l.share==="prompt"?n:l.share==="generated"?i:0;a.share.textContent=S>0?Lt(d/S,1):""}}var ns=24;function ss(e){let t=Number(e?.total)||0,r=Number(e?.cache)||0,n=Number(e?.processed)||0,i=Number(e?.timeMs)||0,l=t-r;if(!(l>0))return{share:1,leftMs:null};let a=Math.min(l,Math.max(0,n-r)),d=a/l,S=a>0&&i>0&&d<1?(l-a)*i/a:null;return{share:d,leftMs:S}}var rs=(e,t)=>t?`${e} · ${t}`:e,oi=(e)=>e.length>ns?`${e.slice(0,ns-1)}…`:e;function Pn(e,t){if(!e)return null;let r=qr(e.ms);if(e.kind==="compaction")return rs(t.compactingNow,r);if(e.kind==="tool"){let n=typeof e.name==="string"&&e.name?oi(e.name):"";return rs(n?`${t.runningTool} ${n}`:t.toolRunning,r)}return null}var is=(e)=>{let t=e.trim();if(!t)return"";let n=(t.split(":")[0]??"").toLowerCase();return n.endsWith("-gguf")?n.slice(0,-5):n},as=(e,t)=>{let r=is(e),n=is(t);if(!r||!n)return!1;if(r===n)return!0;return r.endsWith(`/${n}`)||n.endsWith(`/${r}`)};var Yt=["read","wait","write","tool"],gt=(e,t)=>t==="read"?e.readMs:t==="wait"?e.waitMs:t==="write"?e.writeMs:e.toolMs,cs=(e)=>{let t=null;for(let r of Yt)if(gt(e,r)>0&&(t===null||gt(e,r)>gt(e,t)))t=r;return t},ls=(e)=>{let t=e;if(!t||typeof t!=="object")return null;if(![t.totalMs,t.readMs,t.waitMs,t.writeMs,t.toolMs].every((i)=>typeof i==="number"&&Number.isFinite(i)&&i>=0))return null;let n=t;if(n.totalMs<=0||Math.abs(n.readMs+n.waitMs+n.writeMs+n.toolMs-n.totalMs)>1)return null;return n};var Ze="—",Gn=(e)=>Number.isFinite(e)?e===0?"0":e.toFixed(e>=100?0:1):Ze,Dn=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:Ze,Co=(e)=>`${100*Math.max(0,Math.min(1,e||0))}%`,Pt=(e)=>{if(!Number.isFinite(e))return Ze;let t=Math.round(e/1000);if(t<60)return`${e<1e4?(e/1000).toFixed(1):t}s`;if(t<3600)return`${Math.floor(t/60)}m${t%60?` ${t%60}s`:""}`;return`${Math.floor(t/3600)}h ${t%3600/60}m`},Ke=(e,t)=>{if(e.textContent!==t)e.textContent=t};function ds(e,{onWindow:t,totals:r=!1,expandedClock:n}={}){if(n)e.dataset.dial="large";let i=e.attachShadow({mode:"open"}),l=he("div");l.id="root",l.innerHTML=`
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
    <div class="fold"><div class="fold-in"><div class="rows" id="facts" role="group"></div></div></div>`,i.append(he("style","",`${Dr}
${Gr}`),l);let a=(c)=>l.querySelector(c),d=a(".hero"),S=a(".value"),T=a(".unit"),f=a(".state"),N=a(".sparkrow"),U=a(".receipt"),de=a(".fold"),h=Yr(a(".dial"),l,a(".dial-limit")),K=Jr(N,t,l),re=a(".rows"),Se=new Map,g=wt.en,ee=!1,te=null,ue=!0,z=null,w="",oe="",Q=null,se=null,q=null,R=null,b=0,pe=null,ye=!1,le=null,Fe=500,Y=null,Be=0,B=0,ze=!1,H=()=>!ue&&!document.hidden&&!Ae.matches;function it(c=!1){let m=document.documentElement?.dataset?.ocTheme??"";if(!c&&(e.dataset.ocTheme??"")===m)return;e.dataset.ocTheme=m,h.retheme(),K.retheme()}new MutationObserver(()=>it()).observe(document.documentElement,{attributes:!0,attributeFilter:["data-oc-theme"]});function ie(){let c=z?.gauge?.mac,m=c?.pressure==="warning"||c?.pressure==="critical",G=0,y=ee;d.setAttribute("aria-expanded",String(ee));for(let[L,M]of Se){let P=ee;if(L==="memory"){if(P=z?.gauge?.macSupported!==!1&&(ee||m),P&&!ee)y=!0}if(L==="tree")P=ee&&z?.subagents?.running>0;if(!P&&te===L)te=null;let W=P&&te===L;if(ne(M,P),M.row.inert=!P,P)M.row.style.setProperty("--i",String(G++));M.row.classList.toggle("open",W),M.button.setAttribute("aria-expanded",String(W)),M.detail.inert=!W}l.dataset.fold=y?"open":"closed"}function ne(c,m){if(m)c.leaving?.cancel(),c.leaving=null,c.row.hidden=!1;else if(!c.row.hidden&&!c.leaving){if(!H()){c.row.hidden=!0;return}c.leaving=c.row.animate([{opacity:1,transform:"none"},{opacity:0,transform:"translateY(-5px)"}],{duration:260,easing:kn,fill:"forwards"}),c.leaving.onfinish=()=>{c.row.hidden=!0,c.leaving?.cancel(),c.leaving=null}}}d.addEventListener("click",()=>{if(ee=!ee,!ee)te=null;if(ie(),z)at(z,Boolean(Kt(z.recording,z.generatedAt)))});function E(c){let m=he("div","row");m.dataset.fact=c,m.innerHTML=`<button type="button" class="line" aria-expanded="false" aria-controls="detail-${c}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${c}"></div></div>`;let G=m.querySelector("button"),y={row:m,button:G,label:m.querySelector(".k"),value:m.querySelector(".v"),detail:m.querySelector(".in")};return G.addEventListener("click",()=>{te=te===c?null:c,ie()}),Se.set(c,y),re.append(m),y}function x(c){let m=he("div","item"),G=he("span","k"),y=he("span","v");return m.append(G,y),c.append(m),(L,M,P=!1)=>{m.hidden=P,Ke(G,g[L]),Ke(y,M)}}function F(c,m){let G=he("div","meters"),y=Array.from({length:m},()=>{let L=he("div","meter"),M=he("i","fill");return L.append(M),G.append(L),M});return c.append(G),y}let Oe=E("reply"),ve=E("tree"),_e=E("model"),Ee=E("memory"),Te=he("div","segs"),ae=he("div","sub"),De=Yt.map((c)=>he("i",`seg ${c}`));Te.append(...De),Oe.detail.append(Te,ae);let Le=x(Oe.detail),$e=x(Oe.detail),me=x(Oe.detail),He=x(_e.detail),be=x(_e.detail),C=x(_e.detail),[J,we]=F(_e.detail,2),o=x(_e.detail),s=he("div","sub id");_e.detail.append(s);let p=r?he("div","totals-grid"):null;if(p)p.setAttribute("role","group"),de.after(p);let A=p&&ts(p),[Z]=F(Ee.detail,1),j=x(Ee.detail),ce=x(Ee.detail),nt=x(Ee.detail),Re="";function at(c,m){let G=c?.gauge,y=G?.lastTurn,L=ls(y?.split),M=In(c),P=y?.askMs>=1000?y.askMs:0,W=L?cs(L):null,fe=P>0&&(!W||P>gt(L,W));Ke(Oe.label,g.took);let xe=L?Pt(L.totalMs+(fe?P:0)):Ze,Me=Number.isSafeInteger(y?.tokens)&&y.tokens>0?y.tokens:null;Ke(Oe.value,ee&&Me!==null?`${xe} · ${Me.toLocaleString(e.lang==="zh"?"zh-CN":"en-US")} ${g.tokens}`:xe);let Pe=Yt.filter((Ve)=>L&&gt(L,Ve)>=50).map((Ve)=>`${Pt(gt(L,Ve))} ${g[Ve]}`);if(P)Pe.push(`${Pt(P)} ${g.askYou}`);Ke(ae,Pe.join(" · ")),Te.hidden=!L,De.forEach((Ve,Vt)=>{Ve.style.width=Co(L?gt(L,Yt[Vt])/L.totalMs:0)});let et=!m&&!M&&y?.endedAt&&y.endedAt!==le&&ye;if(et)h.land();if(et&&H())q?.cancel(),q=Te.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});let lt=L?[`${g.took} <b>${xe}</b>`,Me!==null?`<b>${Me.toLocaleString(e.lang==="zh"?"zh-CN":"en-US")}</b> ${g.tokens}`:""].filter(Boolean).join(" · "):"";Lo(M||ee?"":lt,Boolean(et)),le=y?.endedAt,ye=M,Le("mostly",fe?g.askYou:W?g[W]:Ze);let oo=y?.tokensPerSecond;$e("speed",Number.isFinite(oo)?`${Gn(oo)} ${g.unit} · ${y.source==="estimate"?g.estimated:g.measured}`:Ze),me("firstWord",Pt(M?c.live?.ttftMs:y?.ttftMs??c?.live?.ttftMs));let Tt=G?.chatModel,rt=G?.model,st=c?.cost;Ke(_e.label,g.model),Ke(_e.value,Tt?.name||Ze),Ke(s,Tt?.id||"");let Xe=[Tt&&rt&&as(Tt.id,rt.id)?g.thisModel:rt?.name,rt?.quant].filter(Boolean).join(" · ");_e.button.title=[Tt?.id,rt&&`${g.engineHolds}: ${Xe}`].filter(Boolean).join(" · "),o("engineHolds",Xe||Ze),He("cost",Nn(st?.billed?.total));let Ue=st?.mode==="api"&&Number.isFinite(st.total)&&(st.coverage>0||!st.lowerBound);be("listValue",Ue?`${st.lowerBound?"≥ ":""}${Nn(st.total)}`:c?.totals?.steps?g.noPrice:Ze);let Ne=c?.live?.lastStep,Ge=Ne&&Ne.total-Ne.tokens+Ne.cacheRead+Ne.cacheWrite,dt=Ge>0?Ne.cacheRead/Ge:null,Ot=c?.totals?.prompt>0?c.totals.cacheHitRate:null;if(C("cacheHit",Ot===null?Ze:`${dt===null?Ze:Lt(dt,0)} ${g.step} · ${Lt(Ot,0)} ${g.total}`),J.style.width=Co(dt),we.style.width=Co(Ot),p){if(p.hidden=!c?.totals,!p.hidden)os(A,c,H())}let je=G?.mac;Ke(Ee.label,g.memory);let mt=["warning","critical"].includes(je?.pressure);Ke(Ee.value,`${Dn(je?.usedBytes)}${mt?` · ${g[je.pressure]}`:""}`),Ee.row.classList.toggle("warning",je?.pressure==="warning"),Ee.row.classList.toggle("critical",je?.pressure==="critical"),j("totalMemory",Dn(je?.totalBytes)),ce("swap",Dn(je?.swapUsedBytes)),nt("pressure",g[je?.pressure]??Ze),Z.style.width=Co(je?.totalBytes>0?je.usedBytes/je.totalBytes:0);let pt=c?.subagents?.active??[];Ke(ve.label,g.tree),Ke(ve.value,String(c?.subagents?.running??0));let Xt=pt.map((Ve,Vt)=>[Ve.title||`${g.subagent} ${Vt+1}`,`${Gn(Ve.tps)} ${g.unit}`,Number.isFinite(Ve.generated)&&`${Nt(Ve.generated)} ${g.tokens}`].filter(Boolean).join(" · "));if(c?.subagents?.running>pt.length)Xt.push(`+${c.subagents.running-pt.length}`);let ro=JSON.stringify(Xt);if(ro!==Re)Re=ro,ve.detail.replaceChildren(...Xt.map((Ve)=>he("div","sub",Ve)));return ie(),Boolean(et)}let Dt=U.querySelector(".receipt-in"),ct=0;function Mt(){clearTimeout(ct),ct=0,R=null,U.hidden=!0,U.removeAttribute("data-open"),U.dataset.body=""}function Lo(c,m){if(c){if(U.dataset.body!==c)U.dataset.body=c,Dt.innerHTML=c;let G=Boolean(R);if(clearTimeout(ct),ct=0,R=null,!U.hidden&&!G)return;if(U.hidden=!1,U.removeAttribute("data-open"),U.getBoundingClientRect(),H()&&m)ct=setTimeout(()=>U.setAttribute("data-open",""),320);else U.setAttribute("data-open","")}else if(!U.hidden&&!R){if(!H()){Mt();return}U.removeAttribute("data-open"),R=!0,ct=setTimeout(Mt,340)}}function Po(c,m){if(f.title=m||"",m)f.hidden=!1,f.removeAttribute("aria-hidden"),Ke(f,m);if(oe===c&&(m&&Q===f||!m&&!Q))return;let G=Q;if(oe=c,se?.cancel(),se=null,!m){if(Q=null,G===f&&H())f.setAttribute("aria-hidden","true"),se=f.animate([{opacity:1},{opacity:0}],{duration:200,easing:kn}),se.onfinish=()=>{if(!Q)f.hidden=!0,Ke(f,""),se=null};else f.hidden=!0,Ke(f,"");return}if(Q=f,H())se=zt(f)}function Zt(c){if(pe=null,document.hidden)return;let m=Math.min(0.05,Math.max(0,(c-b)/1000)),G=h.frame(m,c);if(b=c,Y!==null&&c-Be>=Fe)to(Y,!1),Y=null;if(K.paint(c),H()&&(G||Y!==null||!N.hidden&&!N.disabled&&eo()))pe=requestAnimationFrame(Zt)}let ut=0,eo=()=>performance.now()<ut,At=null,$t=null;function Ht(){At?.remove(),$t?.cancel(),At=$t=null}function to(c,m,G=T.textContent){Ht();let y=S.textContent,L=Number(c)<Number(y)?-1:1,M=H(),P=M&&y!==Ze&&c!==Ze&&(y.length!==c.length||y.indexOf(".")!==c.indexOf("."));if(P){let W=he("span","previous");W.setAttribute("aria-hidden","true"),W.dataset.number=y,W.dataset.unit=T.textContent,W.style.color=getComputedStyle(S).color,S.parentNode.append(W),At=W;let fe={duration:Io,easing:yn,fill:"forwards"},xe=W.animate([{opacity:1,transform:"none"},{opacity:0,transform:`translateY(${-L*100}%)`}],fe);if(xe.onfinish=()=>{if(W.remove(),At===W)At=null},$t=S.animate([{opacity:0,transform:`translateY(${L*100}%)`},{opacity:1,transform:"none"}],{duration:Io,easing:yn}),T.textContent===G)zt(T,{distance:4,duration:Io})}Kr(S,c,{move:M&&!P,direction:L,all:m,stagger:m?55:0}),Be=performance.now()}function St(c,m=""){if(c!==z)B=performance.now();z=c,w=m;let G=Boolean(Kt(c?.recording,c?.generatedAt)),y=c?.status,L=c?.gauge,M=c?.live?.lastStep,P=y==="idle",W=y?.startsWith("waiting-"),fe=!W&&L?.prompt?.total>0?L.prompt:null,xe=P&&!fe?L?.render:null,Me=c?.doing??null,Pe=!W&&Me?.kind==="compaction",et=fe?ss(fe):null,lt=!W&&!fe?c?.gauge?.reading??null:null,oo=(c?.generatedAt??Date.now())+Math.min(1500,performance.now()-B),Tt=L?.engineTps??M?.tps,rt=$r(c?.stream,g),st=L?.lastTurn?.tokensPerSecond,no=!In(c)&&!fe&&!lt&&!Pe&&!rt&&Number.isFinite(st),Xe=y,Ue="",Ne=null;if(!c)Xe="notice",Ue=m||g.connecting;else if(rt&&!fe&&!xe)Xe="connection",Ue=rt;else if(W)Ue=y==="waiting-question"?g.waitingQuestion:g.waitingPermission;else if(Pe)Xe="compaction",Ne=et?et.share:null,Ue=Pn(Ne===null?{...Me,ms:null}:Me,g);else if(fe){if(Xe=fe.kind,Ne=et.share,Ue=Xe==="compaction"?g.compacting:g.reading,et.leftMs!==null)Ue+=` · ${Pt(et.leftMs)} ${g.left}`}else if(lt){if(Xe="reading",Ne=Number.isFinite(lt.share)?lt.share:null,Ue=g.reading,lt.newTokens>0)Ue+=` · ${Nt(lt.newTokens)} ${g.newTokens}`}else if(Me?.kind==="tool")Xe="tool",Ue=Pn({...Me,ms:null},g);else if(y==="tool")Ue=g.toolRunning;else if(y==="failed")Ue=g.failed;else if(xe){Xe="render";let It=xe.step;if(It?.max>0)Ne=It.value/It.max;Ue=[It?`${g.render} ${It.value} / ${It.max}`:g.render,xe.state!=="queued"&&xe.startedAt&&Pt(c.generatedAt-xe.startedAt),xe.queued>0&&`${xe.queued} ${g.queued}`].filter(Boolean).join(" · ")}else if(P&&no)Ue=M&&!Number.isFinite(Tt)?g.tooShort:g.lastReply;else if(y==="streaming"&&Number.isFinite(c?.live?.tps)&&c.live.tps>0)Ue=g.write;else if(P)if(M&&!Number.isFinite(Tt))Ue=g.tooShort;else Ue=L?.lastTurn||c.totals?.steps?g.lastReply:g.noReplyYet;Po(Xe,Ue);let Ge=!c?"idle":rt?"dropped":W?"waiting":Pe?Ne!==null?"reading":"chase-read":fe?"reading":Xe==="reading"?"reading":Xe==="tool"?"tool":y==="failed"?"failed":Xe==="render"?"render":y==="streaming"?"writing":"idle",dt=Ge==="writing",Ot=!rt&&Number.isFinite(c?.live?.tps)?Math.max(0,c.live.tps):null,je=no?st:dt||Ot===null?Ot:0,mt=Gn(je),pt=`${g.unit}${no?` ${g.avg}`:dt?` ${g.now}`:""}`;T.hidden=je===null;let Xt=dt||Ge==="reading"||Ge==="tool"||Ge==="compaction"||Ge==="chase-read"||Ge==="render";S.classList.toggle("stale",!Xt);let ro=l.dataset.phase==="writing";if(l.dataset.phase=Ge,(Ge==="reading"||Ge==="render")&&Ne!==null)mt=String(Math.round(Ne*100)),pt="%",T.hidden=!1,S.classList.remove("stale");let Ve=Xe==="compaction"&&Ne===null||Ge==="tool"?Me?.ms:Ge==="reading"&&Ne===null&&lt?oo-lt.since:null;if(Number.isFinite(Ve))mt=String(Math.max(0,Math.floor(Ve/1000))),pt="s",T.hidden=!1;h.set({phase:Ge,share:Ne,indeterminate:Ge==="reading"&&Ne===null,speed:dt?Ot:0,peak:c?.rates?.peak,lastSpeed:st,still:ue||G});let Vt=c&&(c.series?.v?.length||M||L?.lastTurn||dt),Xn=Boolean(Vt)&&!n?.open;N.hidden=!Xn,N.disabled=!Xn,K.update(c,g,Ge);let so=at(c,G);if(dt&&ro&&!so&&H()&&mt!==S.textContent)Y=mt;else if(Y=null,mt!==S.textContent||so)to(mt,so&&H(),pt);if(T.textContent!==pt){if(T.textContent=pt,H())zt(T,{distance:4,duration:360})}if(c&&ue)l.getBoundingClientRect(),l.removeAttribute("data-still"),ue=!1;if(c&&!ze&&!document.hidden)ze=!0,Go();return ut=c?.series?.v?.length&&K.animating()?performance.now()+1500:0,_(),so}function Go(){if(Ae.matches)return;h.ignite(),K.reveal(),[...p?.children??[]].forEach((c,m)=>zt(c,{delay:180+m*45,duration:620}))}function _(){if(pe!==null||!H())return;if(!h.busy()&&Y===null&&(N.hidden||N.disabled||!eo()))return;b=performance.now(),pe=requestAnimationFrame(Zt)}document.addEventListener("visibilitychange",()=>{if(!document.hidden)_()});function O(){if(pe!==null)cancelAnimationFrame(pe);pe=null,ue=!0,l.setAttribute("data-still","");for(let c of[se,q])c?.cancel();se=q=null,te=Q=le=null,oe="",ee=ye=!1,Ht(),Y=null,Mt();for(let c of Se.values())c.leaving?.cancel(),c.leaving=null;h.reset(),K.reset(),St(null)}function v(c){g=c.locale?.toLowerCase().startsWith("zh")?wt.zh:wt.en,e.lang=g===wt.zh?"zh":"en",e.dataset.pointer=c.device?.pointer??"",d.title=g.facts,re.setAttribute("aria-label",g.facts),p?.setAttribute("aria-label",g.sessionTotals),it(!0),St(z,w)}Ae.addEventListener("change",()=>{if(Ae.matches){Ht();for(let c of[se,q])c?.cancel();se=null,f.hidden=Q!==f,h.still()}St(z,w)});let k=-1;return new ResizeObserver(()=>{if(e.clientWidth===k)return;k=e.clientWidth,requestAnimationFrame(()=>St(z,w))}).observe(e),n?.addEventListener("toggle",()=>St(z,w)),it(),O(),{render:St,reset:O,configure:v,get seconds(){return K.seconds}}}var No=fn(),Uo=document.querySelector("#root"),Gt=ds(Uo,{totals:!0,onWindow:Hn}),qt=null,$n="",Jt=0,us,Qt=0,vo=0,wo=!1,ps="Open a chat to read its usage.";new ResizeObserver(()=>{let e=Math.max(24,Math.ceil(Uo.getBoundingClientRect().height)+2);if(!wo||e===vo)return;vo=e,No.setHeight(e).catch(()=>{if(e===vo)vo=0})}).observe(Uo);async function _s(e){if(e!==Jt||!qt||document.hidden)return;try{let t=await No.serviceRequest({method:"GET",path:"/state",query:{session:qt,model:$n,surface:"status",window:String(Gt.seconds)}});if(e!==Jt)return;let r=JSON.parse(t.body);if(!r.ok)throw Error(r.error||"Gauge cannot read this session.");Gt.render(r),Qt=0}catch(t){if(e!==Jt)return;Qt++;let r=t instanceof I&&["NO_SERVICE","NOT_GRANTED","DISABLED"].includes(t.code);Gt.render(null,r?"Allow the local service in Settings → Extensions.":t.message||"Gauge could not read this session.")}if(e===Jt)us=setTimeout(()=>void _s(e),Qt?Math.min(5000,500*2**Qt):500)}function Hn(){clearTimeout(us),_s(++Jt)}function Es(e){let t=e?.id??null,r=typeof e?.model==="string"?e.model:"";if(qt===t&&r===$n&&wo)return;if(!wo||qt!==t)Gt.reset(),Qt=0;if(wo=!0,qt=t,$n=r,!t)Gt.render(null,ps);Hn()}No.onReady((e)=>{hn(e,document.documentElement),Gt.configure(e),ps=Uo.lang==="zh"?"打开会话以查看用量。":"Open a chat to read its usage.",Es(e.session)});No.onSession(Es);document.addEventListener("visibilitychange",Hn);})();
