(()=>{var H="openchamber.sdk",X=1;var vo=`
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
`;function Un(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let r=new WeakMap;e.addEventListener("scroll",(n)=>{let i=n.target===e?t:n.target;if(!(i instanceof Element))return;if(!i.hasAttribute("data-oc-scrolling"))i.setAttribute("data-oc-scrolling","");let c=r.get(i);if(c!==void 0)clearTimeout(c);r.set(i,setTimeout(()=>{r.delete(i),i.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var ns=`(${Un.toString()})(document);`;var Uo=128,wo=65536;var Zt=128;var eo=65536;var No=8000,Lo=192000,Po=120000;var wn=(e)=>{let t=[],r=0,n=0;return{push:(i)=>{t.push(i),n+=i.length;while(n-r>e&&t.length>1){let c=t.shift();n-=c?.length??0,r=0}},pull:(i)=>{let c=0;while(c<i.length&&t.length>0){let a=t[0],u=Math.min(i.length-c,a.length-r);if(i.set(a.subarray(r,r+u),c),c+=u,r+=u,r>=a.length)t.shift(),n-=a.length,r=0}i.fill(0,c)},clear:()=>{t.length=0,r=0,n=0},get size(){return n-r}}};var Gn=/^[a-z][a-z0-9-]{0,39}$/;var Nn=(e)=>Object(e)===e&&!Array.isArray(e),Go=(e,t)=>Object.keys(e).every((r)=>t.includes(r)),Ln=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Pn=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Dn=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let r of e){if(!Nn(r)||!Gn.test(r.id)||!Ln(r.label))return!1;if(r.disabled!==void 0&&r.disabled!==!0&&r.disabled!==!1)return!1;if(t.has(r.id))return!1;if(t.add(r.id),r.kind==="button"){if(!Go(r,["kind","id","label","disabled"]))return!1;continue}if(r.kind!=="select"||!Go(r,["kind","id","label","value","options","disabled"]))return!1;if(!Pn(r.value)||!Array.isArray(r.options)||r.options.length<1||r.options.length>16)return!1;let n=new Set;for(let i of r.options){if(!Nn(i)||!Go(i,["value","label"])||!Pn(i.value)||!Ln(i.label)||n.has(i.value))return!1;n.add(i.value)}if(!n.has(r.value))return!1}return!0};var $n=["{id}","{segment}","{segments+}"];var ei=new Set($n);var Hn=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var si=new Set(Hn);var to=20000000,oo=256;var Do=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Xn=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let r=0;r<e.bytes.byteLength;r+=1)if(e.bytes[r]!==t.bytes[r])return!1;return!0};var Vn=/^[A-Za-z0-9_-]{1,80}$/;var Fn=["left","right","top","bottom"];var Bn=(e,t=0,r={remaining:16000})=>{if(--r.remaining<0||t>=32)return!1;if(e===null)return!0;let n=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let i of n)if(!Bn(i,t+1,r))return!1;return!0},$o=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every($o);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every($o)}return String(e)===e||Number.isFinite(e)},Ho=(e)=>{try{if(String(e.id)!==e.id||!Vn.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Fn.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Bn(e.data)||!$o(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Wn=/^[0-9a-f]{7,64}$/i,Kn=(e)=>Wn.test(e),Xo=255,zn=(e,t,r)=>({openSurface:(n,i)=>e({channel:H,v:X,type:"open-surface",id:t(),payload:i===void 0?{surfaceId:n}:{surfaceId:n,options:i}}),openCommit:(n)=>Kn(n)?e({channel:H,v:X,type:"open-commit",id:t(),payload:{sha:n}}):r("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:n})=>{let i=n.trim();if(!i||i.length>Xo)return r(`Base must contain 1 to ${Xo} characters.`);return e({channel:H,v:X,type:"open-walkthrough",id:t(),payload:{base:i}})}});var Fo=2000;var Yn=["file","directory","other","missing"],Bo=(e)=>Boolean(e&&"sessionId"in e),Wo=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var no=500,ro=32000,Jn=16000,Qn=128,qn=200,so=2000,Zn=16000,er=80,tr=200,or=16000;var nr=2000;var Ko=20000,io=1024,ao=2000000;var co=64000,lo=8000,zo=4000;var jo=960000;var rr=999,sr=1e4,Vt=500,ir=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],ar=["stopped","starting","ready","failed"],_s=new Set(ir),cr=(e)=>_s.has(e),lr=(e)=>e&&cr(e)?e:"HOST_REJECTED",kt=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(kt);if(Object(e)===e)return Object.values(e).every(kt);return!1},dr=(e)=>kt(e)&&JSON.stringify(e).length<=or,jn=(e)=>e?.trim().slice(0,tr)??"",At=(e)=>{let t=e.id.trim().slice(0,Qn),r=e.title.trim().slice(0,qn),n=e.url.trim().slice(0,so),i=e.text?.trim().slice(0,Zn),c=e.author?.trim().slice(0,er),a=e.kind==="pull"?"pull":"issue",u={providerId:e.providerId.trim(),id:t,title:r||t,url:n,kind:a};if(i)u.text=i;if(c)u.author=c;if(a==="pull"){let x=jn(e.branches?.head),M=jn(e.branches?.base);if(x&&M)u.branches={head:x,base:M}}if(dr(e.data))u.data=e.data;return u},Yo=(e)=>{let t=At(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},Jo=(e)=>{let t={text:e.text.trim().slice(0,Jn)};if(e.send)t.send=!0;return t},Qo=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(rr,Math.max(0,Math.round(e)))},qo=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(sr,Math.max(0,Math.ceil(e)))};var yt=(e)=>e.length>0&&e.length<=io&&!e.includes("\x00")&&!e.includes("\\");var Ft=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>nr)return!1;return!e.split("/").some((r)=>r==="."||r==="..")},Es=new Set(ar),Zo=(e)=>Boolean(e&&"status"in e&&Es.has(String(e.status))&&!("body"in e)),en=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),tn=(e)=>Boolean(e&&"written"in e&&e.written===!0),on=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),fs=new Set(Yn),nn=(e)=>Boolean(e&&"kind"in e&&"size"in e&&fs.has(String(e.kind))&&Number.isFinite(e.size)),rn=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Ss=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),Ts=(e)=>Object(e)===e?e:null,Vo=(e)=>String(e)===e&&e.length>0,hs=(e)=>{if(!Vo(e.id))return null;if(e.ok===!0){let t={channel:H,v:X,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&Vo(e.error))return{channel:H,v:X,type:"result",id:e.id,ok:!1,error:e.error,code:lr(Vo(e.code)?e.code:void 0)};return null},sn=(e)=>{let t=Ts(e);if(!t||t.channel!==H||t.v!==X)return null;if(t.type==="result")return hs(t);if(!Ss.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var ur=(e,t,r,n)=>{let i={channel:H,v:X},c=(u)=>u!==void 0&&(!u.trim()||u.length>1024),a=()=>r("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(u)=>{if(c(u.sessionId))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(u.sessionId!==void 0&&!n())return a();return e({...i,type:"session-link",id:t(),payload:{...At(u),sessionId:u.sessionId}})},sessionUnlink:({url:u,sessionId:x})=>{if(c(x))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!n())return a();let M=u.trim().slice(0,so);if(!M)return r("BAD_PATH","A link URL is required.");return e({...i,type:"session-unlink",id:t(),payload:{url:M,sessionId:x}})}}};var an=67108864,pr=300000,uo=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),_r=(e)=>Boolean(e&&"status"in e&&"bytes"in e&&Number.isInteger(e.status)&&e.bytes instanceof Uint8Array),Er=(e,t,r,n,i)=>{async function c(a){if(!Ft(a.path))return n();let u=a.responseType==="bytes",x=a.bytes!==void 0||u;if(x&&!i())return r("UNSUPPORTED","This OpenChamber cannot move bytes between a panel and its service.");if(a.bytes!==void 0){if(!(a.bytes instanceof Uint8Array)||a.body!==void 0||a.method==="GET")return r("HOST_REJECTED","Send bytes as a Uint8Array, without a body, on a method other than GET.");if(a.bytes.byteLength>an)return r("FILE_TOO_LARGE",`Bytes are over ${an}.`)}let M={channel:H,v:X,type:"service-request",id:t(),payload:a},f=await(x?e(M,pr):e(M));if(u){if(_r(f))return f}else if(uo(f))return f;return r("HOST_REJECTED","Host service request result was empty.")}return c};var fr=(e)=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let r=String(t.mime),n=String(t.dataUrl),i=t.background===null?null:String(t.background);return r===t.mime&&r.length>0&&n===t.dataUrl&&n.startsWith("data:")&&(i===null||i===t.background)}if(t.kind==="symbol"){let r=String(t.symbol),n=t.color===null?null:String(t.color);return r===t.symbol&&r.length>0&&(n===null||n===t.color)}return!1};var Sr=(e,t,r,n)=>{let i={channel:H,v:X},c=async(a)=>{if(a.kind!=="projects")r(a.projectId);let u=await e({...i,type:"workspace-read",id:t(),payload:a});if(!u||!("kind"in u)||!("state"in u)||u.kind!==a.kind)return n("Host did not return workspace data.");return u};return{listProjects:async()=>{let a=await c({kind:"projects"});if(a.kind!=="projects")return n("Expected projects.");return a},getProjectIcon:async(a)=>{r(a);let u=await e({...i,type:"project-icon",id:t(),payload:{projectId:a}});if(!fr(u))return n("Host did not return a project icon.");return u},listWorktrees:async(a)=>{let u=await c({kind:"worktrees",projectId:a});if(u.kind!=="worktrees")return n("Expected worktrees.");return u},listSessions:async(a)=>{let u=await c({kind:"sessions",projectId:a});if(u.kind!=="sessions")return n("Expected sessions.");return u}}};var Tr=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),ms=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class I extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var hr=()=>Promise.reject(new I("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),po=()=>Promise.reject(new I("BAD_PATH",`File path must be 1 to ${io} characters without NUL or backslash.`)),_o=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new I("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},P=(e)=>(e.value+=1,`oc-${e.value}`),cn=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new I("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let r=e.acceptSource??((o)=>o===t.parent),n=e.requestTimeoutMs??Ko,i=new Set,c=new Set,a=new Set,u=new Set,x=new Set,M=new Set,f=new Set,G=new Set,w=new Set,ae=new Set,_=new Set,V=new Set,ne=[],Ae=null,E=null,Z=new Set,Y=new Set,ce=null,W=null,C=!1,re=new Map,J=new Map,ee=new Map,K=!1,h={value:0},A=null,ie=null,Me=!1,se=!1,we=null,te=null,fe=(o)=>{if(!o)return null;return{sessionId:o.id,phase:o.busy?"started":"completed"}},Q=(o)=>{t.parent.postMessage(o,"*")},Ke=()=>{if(K||t.parent===t||V.size===0||A?.features?.lateGenerateResults!==!0)return;Q({channel:H,v:X,type:"generate-late-listen"})},oe=(o,s)=>{for(let g of o)try{g(s)}catch(m){console.error(m)}},O=(o)=>{if(!(o instanceof MessageEvent))return;if(!r(o.source))return;let s=sn(o.data);if(!s)return;if(s.type==="workspace"){let m=J.get(s.payload.subscriptionId);if(m)oe([m],s.payload.snapshot);return}if(s.type==="shells"){let m=ee.get(s.payload.subscriptionId);if(m)oe([m],s.payload.snapshot);return}if(s.type==="microphone-audio"){te?.queue.push(s.payload.samples);return}if(s.type==="microphone-ended"){let m=te;if(!m)return;te=null,m.release(),oe(m.endedListeners,s.payload.reason);return}if(s.type==="ready"){if(A=s.payload,ie=fe(s.payload.session),oe(i,s.payload),oe(c,s.payload.directory),oe(a,s.payload.session),ie)oe(u,ie);if(oe(x,s.payload.connection),oe(M,s.payload.settings),oe(f,s.payload.item),s.payload.block)oe(G,s.payload.block);Ke();return}if(s.type==="service-event"){oe(w,s.payload);return}if(s.type==="generate-late"){if(V.size===0)ne.push(s.payload);else oe(V,s.payload);return}if(s.type==="directory"){if(A)A={...A,directory:s.payload.directory};oe(c,s.payload.directory);return}if(s.type==="session"){if(A)A={...A,session:s.payload.session};if(!s.payload.session)ie=null;else if(ie?.sessionId!==s.payload.session.id)ie=fe(s.payload.session);oe(a,s.payload.session);return}if(s.type==="session-lifecycle"){ie=s.payload,oe(u,s.payload);return}if(s.type==="connection"){if(A)A={...A,connection:s.payload.connection};oe(x,s.payload.connection);return}if(s.type==="settings"){if(A)A={...A,settings:s.payload.settings};oe(M,s.payload.settings);return}if(s.type==="item"){if(A)A={...A,item:s.payload.item};oe(f,s.payload.item);let m=o.ports[0];m?.postMessage(null),m?.close();return}if(s.type==="status-control-event"){oe(ae,s.payload);return}if(s.type==="popover-closed"){oe(_,s.payload);return}if(s.type==="action"){let m=(j)=>{if(!K)Q({channel:H,v:X,type:"action-result",id:s.id,payload:j})},z=E;if(!z){m({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>z(s.payload)).then(()=>m({ok:!0}),(j)=>{let B=(j instanceof Error?j.message:String(j)).trim();m({ok:!1,error:(B||"Action failed.").slice(0,Vt)})});return}if(s.type==="file-open"){let m=s.payload;if(W&&Xn(W,m))return;W=m,oe(Z,s.payload);return}if(s.type==="file-saved"){oe(Y,s.payload.version);return}if(s.type==="file-snapshot"){let m=(B)=>{if(!K)Q({channel:H,v:X,type:"file-snapshot-result",id:s.id,payload:B})},z=(B)=>m({error:(B.trim()||"Could not read the edited file.").slice(0,Vt)}),j=ce;if(!j){z("This extension does not edit files.");return}Promise.resolve().then(()=>j(s.payload.purpose)).then((B)=>{if(Do(B)>to){z(`The file is over ${to} ${"bytes"in B?"bytes":"characters"}.`);return}if(B.version.length>oo){z(`The snapshot version is over ${oo} characters.`);return}m({snapshot:"bytes"in B?{bytes:B.bytes,version:B.version}:{content:B.content,version:B.version}})},(B)=>z(B instanceof Error?B.message:String(B)));return}if(s.type==="resolve"){let m=(j)=>{Q({channel:H,v:X,type:"resolve-result",id:s.id,payload:j})},z=Ae;if(!z){m({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>z(s.payload)).then((j)=>m({item:j?At(j):null}),(j)=>{let B=(j instanceof Error?j.message:String(j)).trim();m({error:(B||"Command failed.").slice(0,Vt)})});return}let g=re.get(s.id);if(!g)return;if(clearTimeout(g.timer),re.delete(s.id),s.ok){g.resolve(s.payload);return}g.reject(new I(s.code,s.error))};t.addEventListener("message",O),Q({channel:H,v:X,type:"hello"});let S=(o,s=n)=>{if(K||t.parent===t)return Promise.reject(new I("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((g,m)=>{let z=setTimeout(()=>{re.delete(o.id),m(new I("HOST_TIMEOUT","Host did not answer in time."))},s);re.set(o.id,{resolve:g,reject:m,timer:z}),Q(o)})},R=(o)=>S(o).then(()=>{return}),U={channel:H,v:X},Oe=(o)=>{if(!K&&t.parent!==t)Q(o)},le=()=>Oe({...U,type:"file-save"}),de=()=>{if(!K&&t.parent!==t)Q({...U,type:"microphone-close",id:P(h)})},Ne=async()=>{if(te)throw new I("HOST_REJECTED","The microphone is already open in this frame.");if(A?.features?.microphone!==!0)throw new I("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let o=globalThis.AudioContext;if(typeof o!=="function")throw new I("UNSUPPORTED","This frame has no Web Audio.");let s=new o;if(s.sampleRate<No||s.sampleRate>Lo)throw s.close().catch(()=>{return}),new I("UNSUPPORTED",`Audio at ${s.sampleRate} Hz is not supported.`);let g=s.state==="suspended"?s.resume().catch(()=>{return}):void 0,m=wn(Math.round(s.sampleRate/4)),z=s.createScriptProcessor(1024,1,1);z.onaudioprocess=($e)=>m.pull($e.outputBuffer.getChannelData(0));let j=s.createMediaStreamDestination();z.connect(j);let B=new Set,ct={queue:m,endedListeners:B,release:()=>{z.onaudioprocess=null,z.disconnect(),m.clear();for(let $e of j.stream.getTracks())$e.stop();s.close().catch(()=>{return})}};te=ct;try{let $e=await S({...U,type:"microphone-open",id:P(h),payload:{sampleRate:s.sampleRate}},Po);if(!$e||!("opened"in $e)||$e.opened!==!0)throw new I("HOST_REJECTED","Host did not open the microphone.");if(await g,te!==ct)throw new I("DISCONNECTED","The microphone closed while it was opening.")}catch($e){if(te===ct)te=null;throw ct.release(),de(),$e}return{stream:j.stream,close:()=>{if(te!==ct)return;te=null,ct.release(),de()},onEnded:($e)=>(B.add($e),()=>{B.delete($e)})}},Re=(o)=>{if(!Tr(o)||!ms(o))return;o.preventDefault(),le()},De=(o)=>{if(!Tr(o)||o.key!=="Escape"||A?.surface!=="popover"||!A.popover)return;o.preventDefault(),Ve(A.popover.id,"escape").catch(()=>{return})},pe=()=>{let o=A?.surface==="popover"?A.popover:void 0;if(!o)return;let s=Me||se;if(we===s)return;we=s,ue(o.id,s).catch(()=>{return})},Le=()=>{if(A?.surface!=="popover"||Me)return;Me=!0,pe()},Pe=(o)=>{if(A?.surface!=="popover"||o.relatedTarget!==null||!Me)return;Me=!1,pe()},Ce=()=>{if(A?.surface!=="popover"||se)return;se=!0,pe()},_e=()=>{if(A?.surface!=="popover"||!se)return;se=!1,pe()},D=(o,s=1024)=>{if(!o.trim()||o.length>s)throw new I("HOST_REJECTED",`Identity must contain 1 to ${s} characters.`)},Se=async(o,s)=>{if(o.kind!=="projects")D(o.projectId);let g=P(h);J.set(g,s);try{await R({...U,type:"workspace-subscribe",id:P(h),payload:{subscriptionId:g,query:o}})}catch(m){if(J.delete(g),!K)Q({...U,type:"workspace-unsubscribe",id:P(h),payload:{subscriptionId:g}});throw m}return()=>{if(!J.delete(g)||K)return;Q({...U,type:"workspace-unsubscribe",id:P(h),payload:{subscriptionId:g}})}},Ie=async(o,s)=>{if(o.kind==="session")D(o.sessionId);if(o.kind==="project")D(o.projectId);let g=P(h);ee.set(g,s);try{await R({...U,type:"shells-subscribe",id:P(h),payload:{subscriptionId:g,scope:o}})}catch(m){if(ee.delete(g),!K)Q({...U,type:"shells-unsubscribe",id:P(h),payload:{subscriptionId:g}});throw m}return()=>{if(!ee.delete(g)||K)return;Q({...U,type:"shells-unsubscribe",id:P(h),payload:{subscriptionId:g}})}},ve=async(o)=>{if("key"in o&&(o.key.length===0||o.key.length>Uo))throw new I("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(o.op==="set"&&!kt(o.value))throw new I("HOST_REJECTED","Storage values must be JSON.");if(o.op==="set"&&new TextEncoder().encode(JSON.stringify(o.value)).length>wo)throw new I("HOST_REJECTED","Storage value exceeds 64 KiB.");if(o.scope==="device"&&A?.features?.deviceStorage!==!0)throw new I("UNSUPPORTED","This host does not support device storage.");let s=await S({...U,type:"storage",id:P(h),payload:o});if(!s||!("storage"in s)||s.op!==o.op)throw new I("HOST_REJECTED","Host did not return storage data.");return s},Ve=(o,s)=>A?.features?.popovers!==!0&&!(A?.surface==="popover"&&A.popover?.id===o)?Promise.reject(new I("UNSUPPORTED","This host does not support popovers.")):R({...U,type:"popover-close",id:P(h),payload:s?{id:o,reason:s}:{id:o}}),ue=(o,s)=>A?.features?.popovers!==!0&&!(A?.surface==="popover"&&A.popover?.id===o)?Promise.reject(new I("UNSUPPORTED","This host does not support popovers.")):R({...U,type:"popover-anchor",id:P(h),payload:{id:o,active:s}});return t.addEventListener("keydown",De,!0),t.addEventListener("pointerover",Le),t.addEventListener("pointermove",Le),t.addEventListener("pointerout",Pe),t.addEventListener("focus",Ce),t.addEventListener("blur",_e),{onAction:(o)=>(E=o,()=>{if(E===o)E=null}),...Sr(S,()=>P(h),D,(o)=>Promise.reject(new I("HOST_REJECTED",o))),onProjects:(o)=>Se({kind:"projects"},(s)=>{if(s.kind==="projects")o(s)}),onWorktrees:(o,s)=>Se({kind:"worktrees",projectId:o},(g)=>{if(g.kind==="worktrees")s(g)}),onSessions:(o,s)=>Se({kind:"sessions",projectId:o},(g)=>{if(g.kind==="sessions")s(g)}),onRunningShells:(o,s)=>Ie(o,s),readShellOutput:async(o,s)=>{D(o,Zt);let g=s?.cursor;if(g!==void 0&&(!Number.isInteger(g)||g<0))throw new I("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let m=s?.tailBytes;if(m!==void 0&&(!Number.isInteger(m)||m<1||m>eo))throw new I("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${eo}.`);let j=await S({...U,type:"shell-output",id:P(h),payload:{shellId:o,cursor:g,tailBytes:m}});if(!j||typeof j.output!=="string"||!Number.isFinite(j.cursor))throw new I("HOST_REJECTED","Host did not return shell output.");return j},stopShell:async(o)=>{if(D(o,Zt),(await S({...U,type:"shell-stop",id:P(h),payload:{shellId:o}}))?.stopped!==!0)throw new I("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(o,s)=>{D(o),await R({...U,type:"open-session",id:P(h),payload:{sessionId:o,messageId:s?.messageId}})},storage:{get:async(o,s)=>{let g=_o(s),m={op:"get",key:o};if(g)m.scope=g;let z=await ve(m);return z.op==="get"&&z.found?z.value:void 0},set:async(o,s,g)=>{let m=_o(g),z={op:"set",key:o,value:s};if(m)z.scope=m;await ve(z)},delete:async(o,s)=>{let g=_o(s),m={op:"delete",key:o};if(g)m.scope=g;await ve(m)},keys:async(o)=>{let s=_o(o),g={op:"keys"};if(s)g.scope=s;let m=await ve(g);if(m.op!=="keys")throw new I("HOST_REJECTED","Expected storage keys.");return m.keys}},onReady:(o)=>{if(i.add(o),A)o(A);return()=>{i.delete(o)}},onDirectory:(o)=>{if(c.add(o),A)o(A.directory);return()=>{c.delete(o)}},onSession:(o)=>{if(a.add(o),A)o(A.session);return()=>{a.delete(o)}},onSessionLifecycle:(o)=>{if(u.add(o),ie)o(ie);return()=>{u.delete(o)}},onConnection:(o)=>{if(x.add(o),A)o(A.connection);return()=>{x.delete(o)}},onSettings:(o)=>{if(M.add(o),A)o(A.settings);return()=>{M.delete(o)}},onItem:(o)=>{if(f.add(o),A)o(A.item);return()=>{f.delete(o)}},onBlock:(o)=>{if(G.add(o),A?.block)o(A.block);return()=>{G.delete(o)}},onServiceEvent:(o)=>(w.add(o),()=>{w.delete(o)}),onStatusControl:(o)=>(ae.add(o),()=>{ae.delete(o)}),onPopoverClosed:(o)=>(_.add(o),()=>{_.delete(o)}),setStatusControls:(o)=>{if(A?.features?.statusControls!==!0)return Promise.reject(new I("UNSUPPORTED","This host does not support status controls."));if(!Dn(o))return Promise.reject(new I("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return R({...U,type:"status-controls",id:P(h),payload:{controls:o}})},openPopover:(o)=>{if(A?.features?.popovers!==!0)return Promise.reject(new I("UNSUPPORTED","This host does not support popovers."));if(!Ho(o))return Promise.reject(new I("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return R({...U,type:"popover-open",id:P(h),payload:o})},closePopover:Ve,setPopoverAnchorActive:ue,onResolve:(o)=>(Ae=o,()=>{if(Ae===o)Ae=null}),toast:(o)=>{let s=o.message.trim();if(!s||s.length>no)return Promise.reject(new I("HOST_REJECTED",`Toast message must contain 1 to ${no} characters.`));if(o.copy&&o.copy!==!0&&(!o.copy.text.length||o.copy.text.length>ro))return Promise.reject(new I("HOST_REJECTED",`Toast copy text must contain 1 to ${ro} characters.`));return R({channel:H,v:X,type:"toast",id:P(h),payload:{...o,message:s}})},openUrl:(o)=>R({channel:H,v:X,type:"open-url",id:P(h),payload:{url:o}}),...zn(R,()=>P(h),(o)=>Promise.reject(new I("HOST_REJECTED",o))),answerBlock:(o)=>R({channel:H,v:X,type:"block-answer",id:P(h),payload:{text:o.trim().slice(0,Fo)}}),writeClipboard:(o)=>R({channel:H,v:X,type:"clipboard-write",id:P(h),payload:{text:o}}),compose:(o)=>R({channel:H,v:X,type:"compose",id:P(h),payload:o}),attach:(o)=>R({channel:H,v:X,type:"attach",id:P(h),payload:At(o)}),startSession:async(o)=>{if(o.projectId!==void 0)D(o.projectId);let s=o.worktree;if(s&&s!==!0)if(s.kind==="existing")D(s.directory);else{if(s.name!==void 0)D(s.name,200);if(s.baseBranch!==void 0)D(s.baseBranch,200)}let g=await S({channel:H,v:X,type:"start-session",id:P(h),payload:Yo(o)},e.requestTimeoutMs??180000);if(!Bo(g))throw new I("HOST_REJECTED","Host did not return a session.");return g},prompt:(o)=>S({channel:H,v:X,type:"prompt",id:P(h),payload:Jo(o)}).then((s)=>{if(!Wo(s))throw new I("HOST_REJECTED","Host did not return a prompt result.");return s}),...ur(R,()=>P(h),(o,s)=>Promise.reject(new I(o,s)),()=>A?.features?.sessionLinks===!0),close:()=>R({channel:H,v:X,type:"close",id:P(h)}),oauthStart:()=>R({channel:H,v:X,type:"oauth-start",id:P(h)}),oauthDisconnect:()=>R({channel:H,v:X,type:"oauth-disconnect",id:P(h)}),request:(o)=>(Ft(o.path)?S({channel:H,v:X,type:"request",id:P(h),payload:o}):hr()).then((s)=>{if(!uo(s))throw new I("HOST_REJECTED","Host request result was empty.");return s}),serviceRequest:Er(S,()=>P(h),(o,s)=>Promise.reject(new I(o,s)),hr,()=>A?.features?.serviceBytes===!0),serviceStatus:()=>S({channel:H,v:X,type:"service-status",id:P(h)}).then((o)=>{if(!Zo(o))throw new I("HOST_REJECTED","Host did not return service status.");return o}),readFile:(o)=>(yt(o)?S({channel:H,v:X,type:"file-read",id:P(h),payload:{path:o}}):po()).then((s)=>{if(!en(s))throw new I("HOST_REJECTED","Host did not return file content.");return s}),writeFile:(o,s)=>{if(!yt(o))return po();if(s.length>ao)return Promise.reject(new I("FILE_TOO_LARGE",`Content is over ${ao} characters.`));return S({channel:H,v:X,type:"file-write",id:P(h),payload:{path:o,content:s}}).then((g)=>{if(!tn(g))throw new I("HOST_REJECTED","Host did not confirm the write.");return g})},listDir:(o)=>(yt(o)?S({channel:H,v:X,type:"file-list",id:P(h),payload:{path:o}}):po()).then((s)=>{if(!on(s))throw new I("HOST_REJECTED","Host did not return directory entries.");return s}),stat:(o)=>(yt(o)?S({channel:H,v:X,type:"file-stat",id:P(h),payload:{path:o}}):po()).then((s)=>{if(!nn(s))throw new I("HOST_REJECTED","Host did not return file status.");return s}),generate:(o)=>{let s=o.prompt.trim(),g=o.system?.trim();if(s.length===0||s.length>co)return Promise.reject(new I("HOST_REJECTED",`Prompt must be 1 to ${co} characters.`));if(g!==void 0&&(g.length===0||g.length>lo))return Promise.reject(new I("HOST_REJECTED",`System prompt must be 1 to ${lo} characters.`));let m=o.maxOutputTokens===void 0?void 0:Math.min(zo,Math.max(1,Math.floor(o.maxOutputTokens)));if(m!==void 0&&!Number.isFinite(m))return Promise.reject(new I("HOST_REJECTED","maxOutputTokens must be a number."));let z={prompt:s};if(g!==void 0)z.system=g;if(m!==void 0)z.maxOutputTokens=m;return S({channel:H,v:X,type:"generate",id:P(h),payload:z},e.requestTimeoutMs??jo).then((j)=>{if(!rn(j))throw new I("HOST_REJECTED","Host did not return generated text.");return j})},onLateGenerateResult:(o)=>{V.add(o);for(let s of ne.splice(0))oe([o],s);return Ke(),()=>{V.delete(o)}},openMicrophone:Ne,setBadge:(o)=>R({channel:H,v:X,type:"badge",id:P(h),payload:{count:Qo(o)}}),setHeight:(o)=>R({channel:H,v:X,type:"resize",id:P(h),payload:{height:qo(o)}}),onFileOpen:(o)=>{if(Z.add(o),!C)C=!0,t.addEventListener("keydown",Re,!0);if(W)o(W);return()=>{Z.delete(o)}},onFileSnapshot:(o)=>(ce=o,()=>{if(ce===o)ce=null}),onFileSaved:(o)=>(Y.add(o),()=>{Y.delete(o)}),reportFileChange:(o)=>Oe({...U,type:"file-change",payload:{dirty:o.dirty,edited:o.edited}}),requestFileSave:le,reportFileUnsupported:()=>Oe({...U,type:"file-unsupported"}),dispose:()=>{for(let o of J.keys())Q({...U,type:"workspace-unsubscribe",id:P(h),payload:{subscriptionId:o}});J.clear();for(let o of ee.keys())Q({...U,type:"shells-unsubscribe",id:P(h),payload:{subscriptionId:o}});if(ee.clear(),te)de(),te.release(),te=null;if(K=!0,Ae=null,E=null,ce=null,Z.clear(),Y.clear(),C)t.removeEventListener("keydown",Re,!0);t.removeEventListener("message",O),t.removeEventListener("keydown",De,!0),t.removeEventListener("pointerover",Le),t.removeEventListener("pointermove",Le),t.removeEventListener("pointerout",Pe),t.removeEventListener("focus",Ce),t.removeEventListener("blur",_e);for(let o of re.values())clearTimeout(o.timer),o.reject(new I("HOST_UNAVAILABLE","Host client was disposed."));re.clear(),i.clear(),c.clear(),a.clear(),u.clear(),x.clear(),M.clear(),f.clear(),G.clear(),w.clear(),ae.clear(),_.clear(),V.clear(),ne.length=0}}};var mr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Di=new Set(mr);var gr=["none","agent","user"];var Hi=new Set(gr);var gs=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],As=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Ar=(e,t)=>{t.style.colorScheme=e.mode;for(let[r,n]of gs)t.style.setProperty(r,e.tokens[n]);for(let[r,n,i]of As){let c=e.tokens[i]??"";t.style.setProperty(r,c),t.style.setProperty(n,c)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},ln=(e,t)=>{if(Ar(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var Os={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},me=(e,t)=>`var(--${e}, var(--oc-${Os[e]}, ${t}))`,pt=me("surface-background","transparent"),fo=me("surface-elevated","transparent"),Ct=me("surface-elevated-foreground","inherit"),ot=me("surface-foreground","inherit"),be=me("surface-muted-foreground","gray"),Rs=me("surface-muted","transparent"),Ot=me("interactive-border","currentColor"),Ye=me("interactive-hover","transparent"),Rt=me("interactive-active","transparent"),dn=me("interactive-selection","transparent"),un=me("interactive-selection-foreground","inherit"),ut=me("primary","currentColor"),pn=me("primary-text","inherit"),_n=me("error-text","inherit"),bs=me("font-sans","inherit"),En=me("font-mono","monospace"),xr=me("radius","9px"),fn=`calc(${xr} - 2px)`,Or=`calc(${xr} - 4px)`,xe=(e,t,r="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${r})`,Rr=`background-image: linear-gradient(${Ye}, ${Ye});`,Sn=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,Tn="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",br="box-shadow: var(--oc-sdk-lit);",hn=`inset 0 0.5px 0 0 ${xe(ot,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,xs=`
:root {
  --oc-sdk-edge: ${xe(ot,16)};
  --oc-sdk-field-bg: ${fo};
  --oc-sdk-raised-bg: ${pt};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${xe(ot,14)};
  --oc-sdk-field-bg: ${xe(pt,50,fo)};
  --oc-sdk-raised-bg: ${fo};
  --oc-sdk-field-lift: ${hn};
  --oc-sdk-raised-lift: ${hn};
  --oc-sdk-lit: ${hn};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Eo=(e)=>{let t=me(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${me(`${e}-text`,"inherit")}; }`},d=(e)=>`calc(${e}rem / 14)`,Is=`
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
`,Ir=`${xs}
.oc-sdk { color: ${ot}; font-family: ${bs}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Rr} }
.oc-sdk-mono { font-family: ${En}; }
.oc-sdk-muted { color: ${be}; }
${Eo("success")}${Eo("warning")}${Eo("error")}${Eo("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${ut}; --oc-sdk-tone-text: ${pn}; }

.oc-sdk-btn { border-radius: ${fn}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Or}; }
.oc-sdk-btn[data-variant="default"] { color: ${pn}; background: ${xe(ut,10,pt)}; border-color: ${xe(ut,12)}; ${br} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${xe(ut,16,pt)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${xe(ut,22,pt)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Rs}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${Ye}, ${Ye}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${Rt}, ${Rt}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Ct}; ${Tn} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${Ye}, ${Ye}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${Rt}, ${Rt}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${Ye}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${Rt}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${me("status-error","red")}; color: ${_n}; background: ${xe("var(--oc-sdk-tone)",7,pt)}; border-color: ${xe("var(--oc-sdk-tone)",12)}; ${br} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${xe("var(--oc-sdk-tone)",9,pt)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${xe("var(--oc-sdk-tone)",11,pt)}; box-shadow: none; }

.oc-sdk-field-note { color: ${be}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${_n}; }
.oc-sdk-input { border-radius: ${fn}; background: var(--oc-sdk-field-bg); color: ${Ct}; ${Sn("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${be}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${Ye}, ${Ye}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Sn(xe(ot,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Sn(me("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${En}; }

.oc-sdk-search-icon { color: ${be}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${ut}; }
.oc-sdk-search-clear { border-radius: ${Or}; color: ${be}; }
.oc-sdk-search-clear:hover { background: ${Ye}; color: ${ot}; }

.oc-sdk-trigger { border-radius: ${fn}; background: var(--oc-sdk-raised-bg); color: ${Ct}; ${Tn} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${Ye}, ${Ye}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${Rt}, ${Rt}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${be}; }
.oc-sdk-trigger-chevron { color: ${be}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${Ct}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${fo}; background-clip: padding-box; color: ${Ct}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${Ye}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${dn}; color: ${un}; }
.oc-sdk-option-check { color: ${ot}; }
.oc-sdk-option[data-destructive="true"] { color: ${_n}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${xe(me("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${be}; }
.oc-sdk-popup-empty { color: ${be}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Ot}; border-radius: 4px; color: ${ot}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${xe(ot,60,Ot)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Ot}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${pt}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${ut}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Rr} }
.oc-sdk-check-desc { color: ${be}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${xe(ot,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${be}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${ot}; }
.oc-sdk-tab[aria-selected="true"] { color: ${un}; background: ${dn}; border-color: ${Ot}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Ct}; background: var(--oc-sdk-raised-bg); ${Tn} }
.oc-sdk-tab-count { color: ${be}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${xe(ot,6)}; color: ${be}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${xe("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${Ye}; }
.oc-sdk-row[aria-selected="true"] { background: ${dn}; color: ${un}; }
.oc-sdk-row-lead { font-family: ${En}; color: ${be}; }
.oc-sdk-row-sub { color: ${be}; }
.oc-sdk-row-meta { color: ${be}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${be}; }

.oc-sdk-empty-body { color: ${be}; }

.oc-sdk-spinner { color: ${be}; }
.oc-sdk-spinner-ring { border-color: ${Ot}; border-top-color: ${ut}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${xe("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${be}; }

.oc-sdk-separator { color: ${be}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${xe(Ot,40)}; }

.oc-sdk-progress-label { color: ${be}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${xe(ot,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${ut}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${me("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${me("success-text","inherit")}; }

.oc-sdk-text a { color: ${pn}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${xe(Ot,60)}; }
`,Be=`
${vo}
${Is}
${Ir}`;var Mr=`/* Gauge 3 "Instrument": one flat face for the Work Status strip and the rail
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
.d.roll .g { animation: roll-in 220ms cubic-bezier(.2, .7, .2, 1) both; animation-delay: calc(var(--i, 0) * var(--stagger, 0ms)); }
.d.roll::after { animation: roll-out 220ms cubic-bezier(.2, .7, .2, 1) both; animation-delay: calc(var(--i, 0) * var(--stagger, 0ms)); }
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
`;var kr=`/* Gauge 3 "Instrument" tokens: the phase colours of the dial, the trace and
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
`;var Ut={zh:{unit:"tok/s",now:"当前",toolRunning:"工具执行中",runningTool:"运行",compactingNow:"正在整理上下文",waitingPermission:"等授权",waitingQuestion:"等回答",connecting:"连接中",reconnecting:"重连中",noService:"需在 设置 → 扩展 里允许本地服务",noAccess:"需在 设置 → 扩展 里允许 Gauge 读取会话",unreachable:"连不上服务端事件流",measured:"实测",estimated:"估计",noReasoning:"无推理数据",lastReply:"上轮",lastStep:"上一步",engineSpeed:"引擎速度",tooShort:"时长不足，无法测速",ended:"已结束",failed:"上轮失败",sessionTotals:"会话用量",facts:"引擎与设备",took:"用时",mostly:"主要是",totalMemory:"总内存",askYou:"等你",read:"读取提示",wait:"等待",write:"生成",tool:"工具",speed:"平均速度",avg:"平均",firstWord:"首字",reading:"读取提示",newTokens:"新 token",compacting:"正在整理上下文",noReplyYet:"尚无回复",render:"渲染",queued:"排队",left:"剩余",model:"模型",cost:"已计费",tokens:"tokens",listValue:"按表价计",noPrice:"无公开价格",unpricedSteps:"无公开价格",olderNotPriced:"更早的步骤未计价",cacheHit:"缓存命中",clock30:"30秒",clock5:"5分钟",clock60:"1小时",clockAria:"生成速度时间轴，点按切换窗口",step:"单步",total:"累计",tree:"子代理",subagent:"子代理",engineHolds:"引擎载有",thisModel:"当前模型",ago:"前",memory:"内存",swap:"交换",pressure:"压力",normal:"正常",warning:"警告",critical:"严重"},en:{unit:"tok/s",now:"now",toolRunning:"running tool",runningTool:"Running",compactingNow:"Compacting",waitingPermission:"waiting for permission",waitingQuestion:"waiting for answer",connecting:"connecting",reconnecting:"reconnecting",noService:"Allow the local service in Settings → Extensions",noAccess:"Allow Gauge to read your sessions in Settings → Extensions",unreachable:"cannot reach the server stream",measured:"measured",estimated:"estimated",noReasoning:"no reasoning data",lastReply:"Last reply",lastStep:"Last step",engineSpeed:"Engine speed",tooShort:"too short to rate",ended:"ended",failed:"last turn failed",sessionTotals:"Session totals",facts:"Engine & machine",took:"Took",mostly:"Mostly",totalMemory:"Total",askYou:"waiting on you",read:"reading",wait:"waiting",write:"writing",tool:"tools",speed:"Average",avg:"avg",firstWord:"First word",reading:"reading prompt",newTokens:"new tokens",compacting:"compacting",noReplyYet:"no reply yet",render:"render",queued:"queued",left:"left",model:"Model",cost:"Billed",tokens:"tokens",listValue:"At list price",noPrice:"no published price",unpricedSteps:"with no published price",olderNotPriced:"older steps not priced",cacheHit:"Cache hit",clock30:"30s",clock5:"5m",clock60:"1h",clockAria:"Generation clock. Tap to change the window",step:"step",total:"total",tree:"Subagents",subagent:"subagent",engineHolds:"Engine holds",thisModel:"this model",ago:"ago",memory:"Memory",swap:"Swap",pressure:"Pressure",normal:"normal",warning:"warning",critical:"critical"}};function yr(e,t=Ut.en){if(!e||e.state==="open")return"";if(e.state==="retrying")return t.reconnecting;return e.state==="off"?t.unreachable:t.connecting}function ws(e,t,r,n=160,i=0.4){let c=1-Math.exp(-Math.max(0,r)/n),a=e+(t-e)*c;return Math.abs(t-a)<i?t:a}function Cr(){let e=new Map,t=null,r=null,n=null;return(i,c,a=!1)=>{if(!i.length)return e.clear(),t=r=n=null,[];let u=t===null?0:Math.min(200,Math.max(0,c-t)),x=new Map,M=n,f=i.map((G)=>{let w=Number.isFinite(G.v)?Math.min(1,Math.max(0,G.v)):0,ae=e.get(G.t)??(r!==null&&G.t>r?M??w:w),_=a?w:ws(ae,w,u,160,0.0001);return x.set(G.t,_),M=_,{t:G.t,v:_}});return e=x,t=c,r=i.at(-1).t,n=f.at(-1).v,f}}function vr(e,t,r=100){let n=Math.max(1,...t);if(!Number.isFinite(e)||e<=0)return n;if(n>=e)return n;return e+(n-e)*(1-0.94**(Math.max(0,r)/100))}function Ur(e,t="series"){let r=e[t];if(!r||!Array.isArray(r.v))return[];let n=t==="seriesWide"?1e4:t==="seriesLong"?1000:250,i=r.step>0?r.step:n,c=Array.isArray(r.d)&&r.d.length===r.v.length?r.d:null;return r.v.map((a,u)=>({t:r.t0+(c?c[u]:u*i),v:a}))}function wr(e){let t=Array.isArray(e)?e:[],r=t.length;if(r<2)return[];let n=[],i=[];for(let a=0;a<r-1;a+=1)n[a]=t[a+1].x-t[a].x,i[a]=(t[a+1].y-t[a].y)/n[a];let c=Array(r);c[0]=i[0],c[r-1]=i[r-2];for(let a=1;a<r-1;a+=1)c[a]=i[a-1]*i[a]<=0?0:(i[a-1]+i[a])/2;for(let a=0;a<r-1;a+=1)if(i[a]===0)c[a]=0,c[a+1]=0;else{let u=c[a]/i[a],x=c[a+1]/i[a],M=u*u+x*x;if(M>9){let f=3/Math.sqrt(M);c[a]=f*u*i[a],c[a+1]=f*x*i[a]}}return t.slice(0,-1).map((a,u)=>({c1x:a.x+n[u]/3,c1y:a.y+c[u]*n[u]/3,c2x:t[u+1].x-n[u]/3,c2y:t[u+1].y-c[u+1]*n[u]/3,x:t[u+1].x,y:t[u+1].y}))}var ge=window.matchMedia("(prefers-reduced-motion: reduce)"),gn=(e)=>Boolean(e?.turn?.active||e?.status==="streaming"||e?.status==="tool");function go(e,t){return e?.state==="saved"&&e.endedAt>0&&t-e.endedAt>=60000?e.endedAt:null}var Nr=(e=0)=>({pos:e,vel:0,acc:0});function An(e,t,r){e.acc+=Math.min(0.05,Math.max(0,r));while(e.acc>=0.004166666666666667)e.vel+=((t-e.pos)*196-e.vel*15.4)*0.004166666666666667,e.pos+=e.vel*0.004166666666666667,e.acc-=0.004166666666666667}var On=(e,t)=>Math.abs(e.pos-t)<=0.001&&Math.abs(e.vel)<=0.001;function Et(e,t){e.pos=t,e.vel=0,e.acc=0}var Ns={width:92,height:54,cx:41.5,cy:48,radius:40.5,ticks:25,stroke:2,inner:0.77,quarter:0.68,needle:0.71,tail:0.15,base:4,hub:4.8,orbit:0},Ls={width:270,height:150,cx:135,cy:138,radius:117,ticks:61,stroke:2,inner:0.86,quarter:0.79,needle:0.77,tail:0.13,base:7,hub:8,orbit:9};function Wt(e){let t=e.ownerDocument.createElement("i");t.style.position="absolute",t.style.width="0",t.style.height="0",t.style.visibility="hidden",e.append(t);let r=(i,c)=>{t.style.color=`var(${i}, ${c})`,t.style.color=`color-mix(in srgb, var(${i}, ${c}), transparent 0%)`;let a=getComputedStyle(t).color,u=(a.match(/-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi)||[]).map(Number);if(u.length<3)return[128,128,128,1];let x=a.startsWith("color(srgb ")?255:1;return[u[0]*x,u[1]*x,u[2]*x,u[3]??1]},n={write:r("--g-write","#62d0ff"),read:r("--g-read","#ffb547"),tool:r("--g-tool","#b48cff"),land:r("--g-land","#79e3a3"),render:r("--g-render","#ff8fc7"),tick:r("--g-tick","rgba(128,128,128,.12)"),peak:r("--g-peak","#f2f2f3"),bg:r("--oc-bg","#08090a"),muted:r("--oc-muted","#888"),warning:r("--oc-warning","#fb0"),error:r("--oc-error","#f66")};return t.remove(),n}var ye=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,Ao=(e,t,r)=>[0,1,2].map((n)=>Math.round(e[n]+(t[n]-e[n])*r)),ht=(e)=>Math.max(0,Math.min(1,e)),Ps=(e)=>1-(1-e)**3,Rn=(e)=>e<0.5?4*e**3:1-(-2*e+2)**3/2,bn=0.6,Gs=0.8;function Lr(e,t,r){let n=e.getContext("2d"),i=Wt(t),c=r?Ls:Ns,{width:a,height:u,cx:x,cy:M,radius:f,ticks:G}=c,w=G-1,ae=Array.from({length:G},(p,b)=>{let y=b/w,v=Math.PI+y*Math.PI,q=Math.cos(v),F=Math.sin(v),He=f*(b%(w/4)===0?c.quarter:c.inner);return{f:y,x1:x+q*He,y1:M+F*He,x2:x+q*f,y2:M+F*f}}),_="idle",V=0,ne=0,Ae=!1,E=0,Z=0,Y=0,ce=50,W=50,C=Nr(),re=1/0,J=1/0,ee=1/0,K=1/0,h=0,A=0,ie=[...i.write],Me=0,se=0,we=0,te=new Float32Array(G),fe=new Float32Array(G),Q=0,Ke="";function oe(){let p=Math.min(2,window.devicePixelRatio||1),b=Math.round(a*p),y=Math.round(u*p);if(e.width!==b||e.height!==y)e.width=b,e.height=y;n.setTransform(p,0,0,p,0,0)}function O(){if(!Number.isFinite(re))return 0;return re<0.36?Rn(re/0.36):re<1?1-Rn((re-0.36)/0.64):0}let S=(p)=>ht(p/Math.max(1,ce));function R(){if(_==="writing")return E/Math.max(1,ce);if(_==="reading"||_==="render")return ne;if(_==="idle")return Number.isFinite(J)?A:0;return 0}let U=()=>_==="idle"&&!pe()&&Z>0?1:0,Oe=()=>(_==="tool"||_==="chase-read")&&!ge.matches,le=1600,de=0.05,Ne=()=>_==="reading"&&Ae&&!ge.matches&&!pe(),Re=(p)=>{let b=p/le%1;return b<0.5?2*b*b:1-(-2*b+2)**2/2},De=(p)=>Math.sin(Math.PI*(p/le%1))**0.6,pe=()=>Number.isFinite(ee),Le=()=>_==="reading"||_==="chase-read"?i.read:_==="tool"?i.tool:_==="render"?i.render:_==="waiting"?i.warning:_==="failed"?i.error:i.write,Pe=()=>pe()||_==="writing"||_==="reading"||_==="render"?1:0;function Ce(){if(pe())return ht(C.pos);if(_==="reading"||_==="render")return ne;return _==="writing"?ht(C.pos):0}function _e(p){let b=Ce(),y=_==="waiting"||_==="failed",v=_==="tool"||_==="chase-read",q=Ne(),F=q?Re(p):0,He=q?De(p):0,Ze=w/4,l=ge.matches?Ze:p/1500%1*G;for(let T=0;T<G;T++){let N=T/w,k=0;if(y)k=0.4;else if(v&&!pe()){let L=(l-T+G)%G;k=ge.matches?L<=Ze?1:0:L<Ze?(1-L/Ze)**1.3:L>G-1?L-(G-1):0}else if(q){let L=(N-F)/de;k=Math.exp(-L*L)*He}else if(b>0)k=ht((b-N)*w+1)*(0.45+0.55*Math.min(1,N/Math.max(b,0.01))**2);fe[T]=k}}let D=()=>{for(let b=0;b<G;b++)if(Math.abs(te[b]-fe[b])>0.004)return!0;let p=Le();return Math.abs(Ce()-se)>0.002||Math.abs(Pe()-Me)>0.01||Math.abs(U()-we)>0.01||Math.abs(p[0]-ie[0])+Math.abs(p[1]-ie[1])+Math.abs(p[2]-ie[2])>2};function Se(p){let b=Le(),y=Math.min(1,p*9);for(let F=0;F<3;F++)ie[F]+=(b[F]-ie[F])*y;Me+=(Pe()-Me)*Math.min(1,p*8),we+=(U()-we)*Math.min(1,p*9);let v=Ce();se+=(v-se)*Math.min(1,p*(v<se?11:28));let q=Ne()?8:2.8;for(let F=0;F<G;F++)te[F]=fe[F]>=te[F]?te[F]+(fe[F]-te[F])*Math.min(1,p*30):Math.max(fe[F],te[F]-p*q);if(!D())Ie()}function Ie(){ie=[...Le()],Me=Pe(),we=U(),se=Ce(),te.set(fe)}let ve=()=>ie.map(Math.round);function Ve(){return Math.abs(C.vel)>0.001||Math.abs(R()-C.pos)>0.001||Math.abs(V-ne)>0.001||Number.isFinite(re)||Number.isFinite(J)||pe()||Number.isFinite(K)||h>0||ce!==W||Oe()||Ne()||D()}function ue(p,b,y,v,q,F){if(y-b<=0.001)return;n.strokeStyle=ye(v,q),n.lineWidth=F,n.beginPath(),n.arc(x,M,p,Math.PI*(1+b),Math.PI*(1+y)),n.stroke()}function o(p,b,y,v,q){let F=Math.PI*(1+b);n.fillStyle=ye(y,v),n.beginPath(),n.arc(x+Math.cos(F)*p,M+Math.sin(F)*p,q,0,7),n.fill()}function s(p,b){n.strokeStyle=b,n.lineWidth=c.stroke,n.beginPath(),n.moveTo(p.x1,p.y1),n.lineTo(p.x2,p.y2),n.stroke()}function g(p,b,y,v){let q=f*(1-c.inner),F=c.orbit?10:2;n.lineCap="butt",ue(f-q/2,p,b,y,0.07*v,q+F),ue(f-q/2,p,b,y,0.11*v,q+2),n.lineCap="round"}function m(p,b,y){let v=Math.PI+Math.max(-0.04,Math.min(1.03,p))*Math.PI,q=Math.cos(v),F=Math.sin(v),He=(Ze,l)=>[x+q*Ze-F*l,M+F*Ze+q*l];n.fillStyle=ye(b,y),n.beginPath(),n.moveTo(...He(-f*c.tail,c.base*0.28)),n.lineTo(...He(0,c.base/2)),n.lineTo(...He(f*c.needle,0.6)),n.lineTo(...He(f*c.needle,-0.6)),n.lineTo(...He(0,-c.base/2)),n.lineTo(...He(-f*c.tail,-c.base*0.28)),n.closePath(),n.fill()}function z(p,b){let y=Math.max(-0.04,C.pos);if(!ge.matches&&Math.abs(C.vel)>0.5)m(Math.max(-0.04,C.pos-C.vel*0.016),p,0.16);m(y,p,1),n.fillStyle=ye(i.bg,1),n.strokeStyle=ye(p,1),n.lineWidth=c.stroke,n.beginPath(),n.arc(x,M,c.hub,0,7),n.fill(),n.stroke(),n.fillStyle=ye(b,1),n.beginPath(),n.arc(x,M,c.hub*0.36,0,7),n.fill()}function j(){if(!r)return;let p=_==="reading"&&!Ae||_==="render"?"100%":_==="writing"||_==="idle"?String(W):"";if(r.textContent!==p)r.textContent=p,r.parentElement.dataset.active=String(Boolean(p))}function B(p){oe(),n.clearRect(0,0,a,u),n.lineCap="round",j();let b=ve(),y=(_==="tool"||_==="chase-read")&&!pe(),v=f+c.orbit;if(c.orbit)ue(v,0,1,i.tick,i.tick[3],2);if(se>0.004)g(0,se,b,1);if(Ne()){let T=Re(p);g(Math.max(0,T-0.09),Math.min(1,T+0.09),b,De(p))}if(y&&!ge.matches){let T=Math.min(1,p/1500%1*G/w);if(g(Math.max(0,T-0.22),T,b,1),c.orbit)ue(v,Math.max(0,T-0.22),T,b,0.9,2.5),o(v,T,b,0.22,8),o(v,T,b,1,3)}let q=Ce(),F=Ao(b,i.peak,0.45);for(let T=0;T<G;T++){let N=ae[T];if(s(N,ye(i.tick,i.tick[3])),te[T]>0.004){let k=!y&&q>0&&N.f<=q+1/w&&N.f>q-1/w;s(N,ye(k?F:b,te[T]))}}let He=Math.max(A,S(Z));if(h>0){let T=He*Rn(Number.isFinite(J)?ht(J):1);g(0,T,i.land,1.5*h);for(let N of ae){if(N.f>T+0.001)break;let k=Number.isFinite(J)&&T-N.f<2.5/w;s(N,ye(k?Ao(i.land,i.peak,0.65):i.land,k?1:h))}if(c.orbit)ue(v,0,T,i.land,h,2.5)}let Ze=S(Z);if(we>0.004&&_==="idle"&&!pe()&&Z>0){if(!(Y>0&&Math.abs(Ze-S(Y))*w<=2)){let N=Math.PI*(1+Ze),k=Math.cos(N),L=Math.sin(N),Te=c.orbit?v-5.5:f*c.inner-1,he=c.orbit?v+5.5:f+1;n.strokeStyle=ye(i.write,0.9*we),n.lineWidth=c.stroke,n.beginPath(),n.moveTo(x+k*Te,M+L*Te),n.lineTo(x+k*he,M+L*he),n.stroke()}}if(c.orbit){if(se>0.004&&q>0)ue(v,0,se,b,0.9,2.5),o(v,se,b,0.22,8),o(v,se,b,1,3);else if(se>0.004)ue(v,0,se,b,0.9-0.5*(1-Me),2.5);if(Y>0&&(_==="writing"||_==="idle")&&!pe())o(v,S(Y),i.bg,1,4.5),o(v,S(Y),i.error,1,2.6)}else if(se>0.004&&q>0)o(f,se,b,0.25,5);if(Number.isFinite(K)){let T=Math.PI*(1+He),N=c.orbit?v:f,k=Ps(K);n.strokeStyle=ye(i.land,0.8*(1-k)),n.lineWidth=1.5,n.beginPath(),n.arc(x+Math.cos(T)*N,M+Math.sin(T)*N,2+k*(c.orbit?16:6),0,7),n.stroke()}let l=Ao(i.peak,i.bg,0.38);z(Ao(l,i.peak,Me),Me>0.5?b:_==="idle"&&Z>0?i.write:i.muted)}function ct(p){let b=_;_=p.phase,Ae=Boolean(p.indeterminate),V=Number.isFinite(p.share)?ht(p.share):0,E=Number.isFinite(p.speed)?Math.max(0,p.speed):0,Z=Number.isFinite(p.lastSpeed)?Math.max(0,p.lastSpeed):0,Y=Number.isFinite(p.peak)?Math.max(0,p.peak):0;let y=Math.max(50,Y,Z,_==="writing"?E:0);if(W=Math.ceil(y/50)*50,_!==b&&(_==="reading"||_==="render"))ne=0;if(p.still||ge.matches){if(ce=W,ne=V,re=J=K=1/0,h=0,!pe())Et(C,R())}else{if(_==="writing"&&b!=="writing")J=K=1/0,h=0;if(_!=="writing")re=1/0}if(_e(Q),(p.still||ge.matches)&&!pe())Ie();e.classList.toggle("dim",_==="dropped");let v=[_,V.toFixed(3),Z,Y,W,ge.matches,e.width].join("|");if(v!==Ke||Ve())Ke=v,B(Q)}function $e(){if(ge.matches)return;J=0,K=1/0,h=1,A=ht(C.pos)}function ft(){if(ge.matches||_==="dropped")return;ee=0,Et(C,0),se=Me=0,te.fill(0),_e(Q),B(Q)}function Gt(p,b){Q=b;let y=!1;if(ce!==W){if(ce+=(W-ce)*Math.min(1,p*2.5),Math.abs(W-ce)<=0.5)ce=W;y=!0}if(ne!==V){if(ne+=(V-ne)*Math.min(1,p*7),ge.matches||Math.abs(V-ne)<=0.001)ne=V;y=!0}let v=R();if(pe()){ee+=p;let q=ee<bn?1:v;if(An(C,q,p),ee>=bn+Gs||ee>=bn&&On(C,q))ee=1/0,Et(C,R());y=!0}else if(ge.matches){if(C.pos!==v||C.vel!==0)Et(C,v),y=!0}else if(Math.abs(C.vel)>0.001||Math.abs(v-C.pos)>0.001){if(An(C,v,p),On(C,v))Et(C,v);y=!0}else if(C.pos!==v||C.vel!==0)Et(C,v),y=!0;if(Number.isFinite(re)){if(re+=p,re>=1)re=1/0;y=!0}if(Number.isFinite(J)){if(J+=p/0.55,J>=1)J=1/0,K=0;y=!0}else if(h>0)h=Math.max(0,h-p*1.1),y=!0;if(Number.isFinite(K)){if(K+=p/0.7,K>=1)K=1/0;y=!0}if(Oe())y=!0;if(Ne())y=!0;if(_e(b),D())Se(p),y=!0;if(y)B(b);return y}function ko(){_="idle",Ae=!1,V=ne=E=Z=Y=0,Et(C,0),re=J=ee=K=1/0,h=0,ce=W=50,Ke="",e.classList.remove("dim"),_e(Q),Ie(),B(Q)}function yo(){i=Wt(t),Ke="",_e(Q),Ie(),B(Q)}function Qt(){re=J=ee=K=1/0,h=0,ce=W,ne=V,Et(C,R()),Ke="",_e(Q),Ie(),B(Q)}return e.__gaugeDial=()=>({phase:_,pos:C.pos,vel:C.vel,target:R(),ceiling:ce,mark:we,markAt:S(Z),ig:Number.isFinite(re)?re:null,env:O(),lit:_==="writing"?ht(C.pos):null}),{set:ct,frame:Gt,busy:Ve,land:$e,ignite:ft,reset:ko,retheme:yo,still:Qt}}var qe=30,Ds=3,wt=2;function Pr(e,t,r){let n=e.querySelector("canvas"),i=n.getContext("2d"),c=e.querySelector(".win"),a=Wt(r),u=Cr(),x=[30,300,3600],M=x[0],f=null,G=[],w=1,ae=0,_=0,V=null,ne,Ae="idle",E="",Z=!1,Y=null,ce=0,W=!1,C=null,re=()=>(Y??ee()).map(Math.round),J=(O)=>C===null?1:Math.min(1,Math.max(0,(O-C)/1000)),ee=()=>Ae==="reading"||Ae==="chase-read"?a.read:Ae==="tool"?a.tool:Ae==="render"?a.render:a.write;function K(){let O=Math.min(2,window.devicePixelRatio||1),S=Math.max(1,n.getBoundingClientRect().width),R=Math.round(S*O),U=Math.round(qe*O);if(n.width!==R||n.height!==U)n.width=R,n.height=U;return i.setTransform(O,0,0,O,0,0),S}function h(O){i.moveTo(O[0].x,O[0].y);for(let S of wr(O))i.bezierCurveTo(S.c1x,S.c1y,S.c2x,S.c2y,S.x,S.y)}function A(O,S,R,U,Oe,le,de,Ne,Re){if(i.clearRect(0,0,n.width,n.height),i.save(),Re<1)i.beginPath(),i.rect(0,0,O*(1-(1-Re)**3)+6,qe),i.clip();Me(O,S,R,U,Oe,le,de,Ne),i.restore()}function ie(O){let S=i.createLinearGradient(0,0,O*0.35,0);S.addColorStop(0,"rgba(0,0,0,1)"),S.addColorStop(1,"rgba(0,0,0,0)"),i.globalCompositeOperation="destination-out",i.fillStyle=S,i.fillRect(0,0,O*0.35,qe),i.globalCompositeOperation="source-over"}function Me(O,S,R,U,Oe,le,de,Ne){for(let[D,Se]of le??[]){if(Se<=S||D>=S+R)continue;let Ie=(Math.max(S,D)-S)*O/R,ve=(Math.min(S+R,Se)-S)*O/R,Ve=Math.max(2,ve-Ie);if(i.fillStyle=ye(a.read,0.7),i.beginPath(),i.roundRect)i.roundRect(Ie,qe-2,Ve,2,1);else i.rect(Ie,qe-2,Ve,2);i.fill()}if(de||U.length<2){i.beginPath(),i.moveTo(0,qe-wt),i.lineTo(O,qe-wt),i.strokeStyle=de?ye(a.muted,0.8):ye(re(),0.45),i.lineWidth=1.4,i.lineCap="round",i.stroke(),ie(O);return}let Re=Oe.map((D)=>({x:(D.t-S)*O/R,y:qe-wt-Math.min(1,Math.max(0,D.v))*(qe-Ds-wt)}));if(U[0].v===0&&Re[0].x>0.5)Re.unshift({x:0,y:qe-wt});if(U.at(-1).v===0)Re.at(-1).y=qe-wt;let De=i.createLinearGradient(0,0,0,qe);De.addColorStop(0,ye(a.write,0.3)),De.addColorStop(1,ye(a.write,0)),i.beginPath(),h(Re),i.lineTo(Re.at(-1).x,qe),i.lineTo(Re[0].x,qe),i.closePath(),i.fillStyle=De,i.fill();let pe=i.createLinearGradient(0,0,O,0),Le=[];for(let[D,Se]of le??[]){let Ie=Math.max(S,D),ve=Math.min(S+R,Se);if(ve>Ie)Le.push([(Ie-S)*O/R,"read"],[(ve-S)*O/R,"write"])}let Pe=f?.doing;if(Pe?.kind==="tool"||Pe?.kind==="compaction"){let D=Math.max(S,S+R-Pe.ms);if(S+R>D)Le.push([(D-S)*O/R,Pe.kind==="tool"?"tool":"read"],[O,"write"])}Le.sort((D,Se)=>D[0]-Se[0]);let Ce="write",_e=(D,Se)=>pe.addColorStop(Math.max(0,Math.min(1,D/O)),ye(a[Se],0.25+0.75*Math.min(1,D/O)));_e(0,Ce);for(let[D,Se]of Le){if(Se===Ce)continue;_e(D,Ce),_e(D,Se),Ce=Se}if(_e(O,Ce),i.beginPath(),h(Re),i.strokeStyle=de?ye(a.muted,0.8):pe,i.lineWidth=1.4,i.lineJoin="round",i.lineCap="round",i.stroke(),Ne&&!de){let D=Re.at(-1),Se=Math.min(D.x,O-4),Ie=Pe?.kind==="tool"?a.tool:f?.gauge?.prompt||f?.gauge?.reading?a.read:f?.gauge?.render&&f?.status==="idle"?a.render:a.write;for(let[ve,Ve]of[[5.5,0.22],[2.2,1]])i.fillStyle=ye(Ie,Ve),i.beginPath(),i.arc(Se,D.y,ve,0,7),i.fill()}ie(O)}let se=()=>V===null&&!ge.matches&&(f?.status==="streaming"||Boolean(f?.turn?.active));function we(O,S=!1){if(!f||e.disabled)return;let R=se(),U=f.status==="streaming"&&M===30?0:200,Oe=ee();if(!Y||ge.matches)Y=[...Oe];else{let ue=Math.min(1,Math.max(0,O-ce)/1000*9);for(let o=0;o<3;o++)Y[o]+=(Oe[o]-Y[o])*Math.min(0.3,ue)}if(ce=O,W=Oe.some((ue,o)=>Math.abs(ue-Y[o])>2),!W)Y=[...Oe];let le=ge.matches?1:J(O);if(le>=1)C=null;let de=W||le<1;if(R&&!S&&!de&&O-_<U)return;let Ne=!R&&Z;Z=R;let Re=R?Math.min(1500,Math.max(0,O-ae)):0,De=M*1000,pe=G.at(-1)?.t,Le=V!==null?V:R?f.generatedAt+Re:pe&&f.generatedAt-pe<De?pe:f.generatedAt,Pe=Le-De,Ce=Math.max(40,K()-c.offsetWidth-8),_e=G.filter((ue)=>ue.t>=Pe&&ue.t<=Le),D=Math.max(1,..._e.map((ue)=>ue.v));w=R?vr(w,[D],Math.min(200,O-_)):D,_=O;let Se=u(_e.map((ue)=>({t:ue.t,v:ue.v/w})),O,!R),Ie=!_e.some((ue)=>ue.v>0),ve=f.gauge?.bands,Ve=[M,V??"",Ce,n.width,n.height,Ae,Ie,_e.length,_e[0]?.t??0,_e.at(-1)?.t??0,_e.at(-1)?.v??0,Math.round(w*10),ve?.length??0,ve?.at(-1)?.[1]??0,f?.doing?.kind??"",Math.round((f?.doing?.ms??0)/1000)].join("|");if(!S&&!R&&!Ne&&!de&&Ve===E)return;E=Ve,A(Ce,Pe,De,_e,Se,ve,Ie,R,le)}function te(O,S,R,U=!1){let Oe=performance.now();if(R)Ae=R;if(f!==O)ae=Oe;f=O,ne=S,V=O?go(O.recording,O.generatedAt):null;let le=M===3600&&O?.seriesWide?.v?.length?"seriesWide":M>30?"seriesLong":"series";G=O?Ur(O,O[le]?.v?.length?le:"series"):[];let de=M===30?ne.clock30:M===300?ne.clock5:ne.clock60;c.textContent=V===null?de:`${de} · ${ne.ended}`,e.setAttribute("aria-label",`${ne.clockAria}: ${c.textContent}`),e.title=V===null?c.textContent:`${c.textContent} · ${new Date(V).toLocaleString()}`,we(Oe,U)}function fe(){M=x[0],w=1,f=null,Ae="idle",E="",Z=!1,Y=null,W=!1,C=null,u([],0),i.clearRect(0,0,n.width,n.height)}function Q(){a=Wt(r),E="",Y=null,we(performance.now(),!0)}e.addEventListener("click",()=>{M=x[(x.indexOf(M)+1)%x.length],w=1,u([],0),te(f,ne,void 0,!0),t?.()});function Ke(){if(ge.matches||!f)return;C=performance.now(),we(C)}function oe(){return se()||W||C!==null}return{update:te,paint:we,reset:fe,retheme:Q,reveal:Ke,animating:oe,get seconds(){return M}}}var Ee=(e,t,r)=>{let n=document.createElement(e);if(t)n.className=t;if(r!==void 0)n.textContent=r;return n};function Nt(e){let t=Number(e)||0;if(t>=1e9)return`${(t/1e9).toFixed(t>=10000000000?0:1)}B`;if(t>=1e6)return`${(t/1e6).toFixed(t>=1e8?0:1)}M`;if(t>=1e4){let r=Math.round(t/1000);return r>=1000?`${(t/1e6).toFixed(1)}M`:`${r}k`}if(t>=1000)return`${(t/1000).toFixed(1)}k`;return String(Math.round(t))}function Lt(e,t=0){let n=((Number(e)||0)*100).toFixed(t);if(t>0)n=n.replace(/\.?0+$/,"");return`${n}%`}function Gr(e){let t=Number(e)||0;if(t<=0)return"—";if(t<1000)return`${Math.round(t)} ms`;return`${(t/1000).toFixed(t<1e4?1:0)} s`}function xn(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`$${e.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}`;return`$${e.toFixed(Math.abs(e)>=10?2:4)}`}function Dr(e){let t=Number(e);if(!Number.isFinite(t)||t<1000)return"";let r=Math.floor(t/1000);if(r<60)return`${r}s`;let n=Math.floor(r/60);if(n<60)return`${n}m ${String(r%60).padStart(2,"0")}s`;return`${Math.floor(n/60)}h ${String(n%60).padStart(2,"0")}m`}var $r=`.totals-grid {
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
`;var Hr=[{key:"input",label:"In",share:"prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included, and their share of the prompt"},{key:"output",label:"Out",share:"generated",hint:"tokens written in the answers, subagents included, and their share of the generated tokens"},{key:"reasoning",label:"Think",share:"generated",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}];function Xr(e){let t=e.getRootNode();(t.head??t).append(Ee("style","",$r));let r=new Map;e.textContent="";for(let n of Hr){let i=Ee("div",["cell",n.top?"cell-top":""].filter(Boolean).join(" ")),c=Ee("span","cell-label",n.label),a=Ee("span","cell-value","0"),u=Ee("i","cell-share","");a.append(u),i.append(c,a),i.title=n.hint,e.append(i),r.set(n.key,{value:a,share:u})}return r}var In=new WeakMap;function Vr(e,t,r=!1){Hs(e,t);for(let{value:n}of e.values()){let i=n.textContent;if(r&&In.has(n)&&In.get(n)!==i)n.animate([{opacity:0.45,transform:"translateY(.3em)"},{opacity:1,transform:"none"}],{duration:520,easing:"cubic-bezier(.16, 1, .3, 1)"});In.set(n,i)}}function Hs(e,t){let r=t.totals??{},n=r.prompt||0,i=r.generated||0;for(let c of Hr){let a=e.get(c.key);if(!a)continue;if(!t.totals){a.value.firstChild.textContent="—",a.share.textContent="";continue}let u=r[c.key]??0;if(c.key==="ttft"){a.value.firstChild.textContent=t.live?.ttftMs>0?Gr(t.live.ttftMs):"—",a.share.textContent="";continue}if(c.key==="cacheHitRate"){a.value.firstChild.textContent=n>0?Lt(u,0):"—",a.share.textContent="";continue}if(a.value.firstChild.textContent=Nt(u),c.key==="cacheRead"){a.share.textContent=r.cacheWrite>0?`write ${Nt(r.cacheWrite)}`:"";continue}let x=c.share==="prompt"?n:c.share==="generated"?i:0;a.share.textContent=x>0?Lt(u/x,1):""}}var Fr=24;function Wr(e){let t=Number(e?.total)||0,r=Number(e?.cache)||0,n=Number(e?.processed)||0,i=Number(e?.timeMs)||0,c=t-r;if(!(c>0))return{share:1,leftMs:null};let a=Math.min(c,Math.max(0,n-r)),u=a/c,x=a>0&&i>0&&u<1?(c-a)*i/a:null;return{share:u,leftMs:x}}var Br=(e,t)=>t?`${e} · ${t}`:e,Xs=(e)=>e.length>Fr?`${e.slice(0,Fr-1)}…`:e;function Mn(e,t){if(!e)return null;let r=Dr(e.ms);if(e.kind==="compaction")return Br(t.compactingNow,r);if(e.kind==="tool"){let n=typeof e.name==="string"&&e.name?Xs(e.name):"";return Br(n?`${t.runningTool} ${n}`:t.toolRunning,r)}return null}var Vs="cubic-bezier(.16, 1, .3, 1)",kn="cubic-bezier(.4, 0, 1, 1)";function Kr(e,t,{move:r=!0,direction:n=1,stagger:i=0,all:c=!1}={}){let a=e.textContent;if(a===t&&!c)return;let u=[...a],x=[...t],M=u.length-x.length,f=x.map((G,w)=>{let ae=Ee("span","d");ae.append(Ee("span","g",G));let _=u[w+M]??"";if(!r||!c&&_===G)return ae;if(ae.style.setProperty("--i",String(w)),ae.style.setProperty("--dir",String(n)),ae.style.setProperty("--stagger",`${i}ms`),_&&_!==G)ae.dataset.was=_;ae.classList.add("roll");let V=(ne)=>{if(ne.animationName!=="roll-in")return;ae.removeEventListener("animationend",V),ae.classList.remove("roll"),delete ae.dataset.was};return ae.addEventListener("animationend",V),ae});e.replaceChildren(...f)}var Oo=(e,{delay:t=0,distance:r=6,duration:n=460}={})=>e.animate([{opacity:0,transform:`translateY(${r}px)`},{opacity:1,transform:"none"}],{duration:n,delay:t,easing:Vs,fill:"backwards"});var zr=(e)=>{let t=e.trim();if(!t)return"";let n=(t.split(":")[0]??"").toLowerCase();return n.endsWith("-gguf")?n.slice(0,-5):n},jr=(e,t)=>{let r=zr(e),n=zr(t);if(!r||!n)return!1;if(r===n)return!0;return r.endsWith(`/${n}`)||n.endsWith(`/${r}`)};var Kt=["read","wait","write","tool"],mt=(e,t)=>t==="read"?e.readMs:t==="wait"?e.waitMs:t==="write"?e.writeMs:e.toolMs,Yr=(e)=>{let t=null;for(let r of Kt)if(mt(e,r)>0&&(t===null||mt(e,r)>mt(e,t)))t=r;return t},Jr=(e)=>{let t=e;if(!t||typeof t!=="object")return null;if(![t.totalMs,t.readMs,t.waitMs,t.writeMs,t.toolMs].every((i)=>typeof i==="number"&&Number.isFinite(i)&&i>=0))return null;let n=t;if(n.totalMs<=0||Math.abs(n.readMs+n.waitMs+n.writeMs+n.toolMs-n.totalMs)>1)return null;return n};var nt="—",zt=(e)=>Number.isFinite(e)?e===0?"0":e.toFixed(e>=100?0:1):nt,yn=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:nt,Ro=(e)=>`${100*Math.max(0,Math.min(1,e||0))}%`,bt=(e)=>{if(!Number.isFinite(e))return nt;let t=Math.round(e/1000);if(t<60)return`${e<1e4?(e/1000).toFixed(1):t}s`;if(t<3600)return`${Math.floor(t/60)}m${t%60?` ${t%60}s`:""}`;return`${Math.floor(t/3600)}h ${t%3600/60}m`},We=(e,t)=>{if(e.textContent!==t)e.textContent=t};function Qr(e,{onWindow:t,totals:r=!1,expandedClock:n}={}){if(n)e.dataset.dial="large";let i=e.attachShadow({mode:"open"}),c=Ee("div");c.id="root",c.innerHTML=`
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
    <div class="fold"><div class="fold-in"><div class="rows" id="facts" role="group"></div></div></div>`,i.append(Ee("style","",`${kr}
${Mr}`),c);let a=(l)=>c.querySelector(l),u=a(".hero"),x=a(".value"),M=a(".unit"),f=a(".state"),G=a(".sparkrow"),w=a(".receipt"),ae=a(".fold"),_=Lr(a(".dial"),c,a(".dial-limit")),V=Pr(G,t,c),ne=a(".rows"),Ae=new Map,E=Ut.en,Z=!1,Y=null,ce=!0,W=null,C="",re="",J=null,ee=null,K=null,h=null,A=0,ie=null,Me=!1,se=null,we=0,te=!1,fe=()=>!ce&&!document.hidden&&!ge.matches;function Q(l=!1){let T=document.documentElement?.dataset?.ocTheme??"";if(!l&&(e.dataset.ocTheme??"")===T)return;e.dataset.ocTheme=T,_.retheme(),V.retheme()}new MutationObserver(()=>Q()).observe(document.documentElement,{attributes:!0,attributeFilter:["data-oc-theme"]});function Ke(){let l=W?.gauge?.mac,T=l?.pressure==="warning"||l?.pressure==="critical",N=0,k=Z;u.setAttribute("aria-expanded",String(Z));for(let[L,Te]of Ae){let he=Z;if(L==="memory"){if(he=W?.gauge?.macSupported!==!1&&(Z||T),he&&!Z)k=!0}if(L==="tree")he=Z&&W?.subagents?.running>0;if(!he&&Y===L)Y=null;let ze=he&&Y===L;if(oe(Te,he),Te.row.inert=!he,he)Te.row.style.setProperty("--i",String(N++));Te.row.classList.toggle("open",ze),Te.button.setAttribute("aria-expanded",String(ze)),Te.detail.inert=!ze}c.dataset.fold=k?"open":"closed"}function oe(l,T){if(T)l.leaving?.cancel(),l.leaving=null,l.row.hidden=!1;else if(!l.row.hidden&&!l.leaving){if(!fe()){l.row.hidden=!0;return}l.leaving=l.row.animate([{opacity:1,transform:"none"},{opacity:0,transform:"translateY(-5px)"}],{duration:260,easing:kn,fill:"forwards"}),l.leaving.onfinish=()=>{l.row.hidden=!0,l.leaving?.cancel(),l.leaving=null}}}u.addEventListener("click",()=>{if(Z=!Z,!Z)Y=null;Ke()});function O(l){let T=Ee("div","row");T.dataset.fact=l,T.innerHTML=`<button type="button" class="line" aria-expanded="false" aria-controls="detail-${l}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${l}"></div></div>`;let N=T.querySelector("button"),k={row:T,button:N,label:T.querySelector(".k"),value:T.querySelector(".v"),detail:T.querySelector(".in")};return N.addEventListener("click",()=>{Y=Y===l?null:l,Ke()}),Ae.set(l,k),ne.append(T),k}function S(l){let T=Ee("div","item"),N=Ee("span","k"),k=Ee("span","v");return T.append(N,k),l.append(T),(L,Te,he=!1)=>{T.hidden=he,We(N,E[L]),We(k,Te)}}function R(l,T){let N=Ee("div","meters"),k=Array.from({length:T},()=>{let L=Ee("div","meter"),Te=Ee("i","fill");return L.append(Te),N.append(L),Te});return l.append(N),k}let U=O("reply"),Oe=O("tree"),le=O("model"),de=O("memory"),Ne=Ee("div","segs"),Re=Ee("div","sub"),De=Kt.map((l)=>Ee("i",`seg ${l}`));Ne.append(...De),U.detail.append(Ne,Re);let pe=S(U.detail),Le=S(U.detail),Pe=S(U.detail),Ce=S(U.detail),_e=S(le.detail),D=S(le.detail),Se=S(le.detail),[Ie,ve]=R(le.detail,2),Ve=S(le.detail),ue=Ee("div","sub id");le.detail.append(ue);let o=r?Ee("div","totals-grid"):null;if(o)o.setAttribute("role","group"),ae.after(o);let s=o&&Xr(o),[g]=R(de.detail,1),m=S(de.detail),z=S(de.detail),j=S(de.detail),B="";function ct(l,T){let N=l?.gauge,k=N?.lastTurn,L=Jr(k?.split),Te=gn(l),he=k?.askMs>=1000?k.askMs:0,ze=L?Yr(L):null,et=he>0&&(!ze||he>mt(L,ze));We(U.label,E.took),We(U.value,L?bt(L.totalMs+(et?he:0)):nt);let rt=Kt.filter((Fe)=>L&&mt(L,Fe)>=50).map((Fe)=>`${bt(mt(L,Fe))} ${E[Fe]}`);if(he)rt.push(`${bt(he)} ${E.askYou}`);We(Re,rt.join(" · ")),Ne.hidden=!L,De.forEach((Fe,It)=>{Fe.style.width=Ro(L?mt(L,Kt[It])/L.totalMs:0)});let st=!T&&!Te&&k?.endedAt&&k.endedAt!==se&&Me;if(st)_.land();if(st&&fe())K?.cancel(),K=Ne.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});let Dt=L?[`${E.took} <b>${bt(L.totalMs+(et?he:0))}</b>`,Number.isSafeInteger(k?.tokens)&&k.tokens>0?`<b>${k.tokens.toLocaleString(e.lang==="zh"?"zh-CN":"en-US")}</b> ${E.tokens}`:""].filter(Boolean).join(" · "):"";ko(Te?"":Dt,Boolean(st)),se=k?.endedAt,Me=Te,pe("mostly",et?E.askYou:ze?E[ze]:nt);let St=k?.tokensPerSecond;Le("speed",Number.isFinite(St)?`${zt(St)} ${E.unit} · ${k.source==="estimate"?E.estimated:E.measured}`:nt),Pe("firstWord",bt(Te?l.live?.ttftMs:k?.ttftMs??l?.live?.ttftMs));let tt=N?.engineTps,qt=l?.live?.lastStep?.tps;Ce(tt>0?"engineSpeed":"lastStep",`${zt(tt>0?tt:qt)} ${E.unit}`,!(tt>0||qt>0));let lt=N?.chatModel,it=N?.model,at=l?.cost;We(le.label,E.model),We(le.value,lt?.name||nt),We(ue,lt?.id||"");let Xe=[lt&&it&&jr(lt.id,it.id)?E.thisModel:it?.name,it?.quant].filter(Boolean).join(" · ");le.button.title=[lt?.id,it&&`${E.engineHolds}: ${Xe}`].filter(Boolean).join(" · "),Ve("engineHolds",Xe||nt),_e("cost",xn(at?.billed?.total));let ke=at?.mode==="api"&&Number.isFinite(at.total)&&(at.coverage>0||!at.lowerBound);D("listValue",ke?`${at.lowerBound?"≥ ":""}${xn(at.total)}`:l?.totals?.steps?E.noPrice:nt);let Ue=l?.live?.lastStep,Ge=Ue&&Ue.total-Ue.tokens+Ue.cacheRead+Ue.cacheWrite,dt=Ge>0?Ue.cacheRead/Ge:null,gt=l?.totals?.prompt>0?l.totals.cacheHitRate:null;if(Se("cacheHit",gt===null?nt:`${dt===null?nt:Lt(dt,0)} ${E.step} · ${Lt(gt,0)} ${E.total}`),Ie.style.width=Ro(dt),ve.style.width=Ro(gt),o){if(o.hidden=!l?.totals,!o.hidden)Vr(s,l,fe())}let je=N?.mac;We(de.label,E.memory);let xt=["warning","critical"].includes(je?.pressure);We(de.value,`${yn(je?.usedBytes)}${xt?` · ${E[je.pressure]}`:""}`),de.row.classList.toggle("warning",je?.pressure==="warning"),de.row.classList.toggle("critical",je?.pressure==="critical"),m("totalMemory",yn(je?.totalBytes)),z("swap",yn(je?.swapUsedBytes)),j("pressure",E[je?.pressure]??nt),g.style.width=Ro(je?.totalBytes>0?je.usedBytes/je.totalBytes:0);let Tt=l?.subagents?.active??[];We(Oe.label,E.tree),We(Oe.value,String(l?.subagents?.running??0));let Ht=Tt.map((Fe,It)=>[Fe.title||`${E.subagent} ${It+1}`,`${zt(Fe.tps)} ${E.unit}`,Number.isFinite(Fe.generated)&&`${Nt(Fe.generated)} ${E.tokens}`].filter(Boolean).join(" · "));if(l?.subagents?.running>Tt.length)Ht.push(`+${l.subagents.running-Tt.length}`);let Xt=JSON.stringify(Ht);if(Xt!==B)B=Xt,Oe.detail.replaceChildren(...Ht.map((Fe)=>Ee("div","sub",Fe)));return Ke(),Boolean(st)}let $e=w.querySelector(".receipt-in"),ft=0;function Gt(){clearTimeout(ft),ft=0,h=null,w.hidden=!0,w.removeAttribute("data-open"),w.dataset.body=""}function ko(l,T){if(l){if(w.dataset.body!==l)w.dataset.body=l,$e.innerHTML=l;let N=Boolean(h);if(clearTimeout(ft),ft=0,h=null,!w.hidden&&!N)return;if(w.hidden=!1,w.removeAttribute("data-open"),w.getBoundingClientRect(),fe()&&T)ft=setTimeout(()=>w.setAttribute("data-open",""),320);else w.setAttribute("data-open","")}else if(!w.hidden&&!h){if(!fe()){Gt();return}w.removeAttribute("data-open"),h=!0,ft=setTimeout(Gt,340)}}function yo(l,T){if(f.title=T||"",T)f.hidden=!1,f.removeAttribute("aria-hidden"),We(f,T);if(re===l&&(T&&J===f||!T&&!J))return;let N=J;if(re=l,ee?.cancel(),ee=null,!T){if(J=null,N===f&&fe())f.setAttribute("aria-hidden","true"),ee=f.animate([{opacity:1},{opacity:0}],{duration:200,easing:kn}),ee.onfinish=()=>{if(!J)f.hidden=!0,We(f,""),ee=null};else f.hidden=!0,We(f,"");return}if(J=f,fe())ee=Oo(f)}function Qt(l){if(ie=null,document.hidden)return;let T=Math.min(0.05,Math.max(0,(l-A)/1000)),N=_.frame(T,l);if(A=l,V.paint(l),fe()&&(N||!G.hidden&&!G.disabled&&b()))ie=requestAnimationFrame(Qt)}let p=0,b=()=>performance.now()<p;function y(l,T=""){if(l!==W)we=performance.now();W=l,C=T;let N=Boolean(go(l?.recording,l?.generatedAt)),k=l?.status,L=l?.gauge,Te=l?.live?.lastStep,he=k==="idle",ze=k?.startsWith("waiting-"),et=!ze&&L?.prompt?.total>0?L.prompt:null,rt=he&&!et?L?.render:null,st=l?.doing??null,Dt=!ze&&st?.kind==="compaction",St=et?Wr(et):null,tt=!ze&&!et?l?.gauge?.reading??null:null,qt=(l?.generatedAt??Date.now())+Math.min(1500,performance.now()-we),lt=L?.engineTps??Te?.tps,it=yr(l?.stream,E),at=L?.lastTurn?.tokensPerSecond,$t=!gn(l)&&!et&&!tt&&!Dt&&!it&&Number.isFinite(at),Xe=k,ke="",Ue=null;if(!l)Xe="notice",ke=T||E.connecting;else if(it&&!et&&!rt)Xe="connection",ke=it;else if(ze)ke=k==="waiting-question"?E.waitingQuestion:E.waitingPermission;else if(Dt)Xe="compaction",Ue=St?St.share:null,ke=Mn(Ue===null?{...st,ms:null}:st,E);else if(et){if(Xe=et.kind,Ue=St.share,ke=Xe==="compaction"?E.compacting:E.reading,St.leftMs!==null)ke+=` · ${bt(St.leftMs)} ${E.left}`}else if(tt){if(Xe="reading",Ue=Number.isFinite(tt.share)?tt.share:null,ke=E.reading,tt.newTokens>0)ke+=` · ${Nt(tt.newTokens)} ${E.newTokens}`}else if(st?.kind==="tool")Xe="tool",ke=Mn({...st,ms:null},E);else if(k==="tool")ke=E.toolRunning;else if(k==="failed")ke=E.failed;else if(rt){Xe="render";let Mt=rt.step;if(Mt?.max>0)Ue=Mt.value/Mt.max;ke=[Mt?`${E.render} ${Mt.value} / ${Mt.max}`:E.render,rt.state!=="queued"&&rt.startedAt&&bt(l.generatedAt-rt.startedAt),rt.queued>0&&`${rt.queued} ${E.queued}`].filter(Boolean).join(" · ")}else if(he&&$t)ke=Te&&!Number.isFinite(lt)?E.tooShort:E.lastReply;else if(k==="streaming"&&Number.isFinite(l?.live?.tps)&&l.live.tps>0)ke=E.write;else if(Number.isFinite(lt)){if(!n?.open)ke=`${E.lastStep} ${zt(lt)} ${E.unit}`}else if(he)if(Te)ke=E.tooShort;else ke=L?.lastTurn||l.totals?.steps?E.lastReply:E.noReplyYet;yo(Xe,ke);let Ge=!l?"idle":it?"dropped":ze?"waiting":Dt?Ue!==null?"reading":"chase-read":et?"reading":Xe==="reading"?"reading":Xe==="tool"?"tool":k==="failed"?"failed":Xe==="render"?"render":k==="streaming"?"writing":"idle",dt=Ge==="writing",gt=!it&&Number.isFinite(l?.live?.tps)?Math.max(0,l.live.tps):null,je=$t?at:dt||gt===null?gt:0,xt=zt(je),Tt=`${E.unit}${$t?` ${E.avg}`:dt?` ${E.now}`:""}`;M.hidden=je===null;let Ht=dt||Ge==="reading"||Ge==="tool"||Ge==="compaction"||Ge==="chase-read"||Ge==="render";if(x.classList.toggle("stale",!Ht),c.dataset.phase=Ge,(Ge==="reading"||Ge==="render")&&Ue!==null)xt=String(Math.round(Ue*100)),Tt="%",M.hidden=!1,x.classList.remove("stale");let Xt=Xe==="compaction"&&Ue===null||Ge==="tool"?st?.ms:Ge==="reading"&&Ue===null&&tt?qt-tt.since:null;if(Number.isFinite(Xt))xt=String(Math.max(0,Math.floor(Xt/1000))),Tt="s",M.hidden=!1;_.set({phase:Ge,share:Ue,indeterminate:Ge==="reading"&&Ue===null,speed:dt?gt:0,peak:l?.rates?.peak,lastSpeed:$t?at:lt,still:ce||N});let Fe=l&&(l.series?.v?.length||Te||L?.lastTurn||dt),It=Boolean(Fe)&&!n?.open;G.hidden=!It,G.disabled=!It,V.update(l,E,Ge);let Co=ct(l,N),os=Number(xt)<Number(x.textContent);if(Kr(x,xt,{move:fe(),direction:os?-1:1,all:Co&&fe(),stagger:Co?55:0}),M.textContent!==Tt){if(M.textContent=Tt,fe())Oo(M,{distance:4,duration:360})}if(l&&ce)c.getBoundingClientRect(),c.removeAttribute("data-still"),ce=!1;if(l&&!te&&!document.hidden)te=!0,v();return p=l?.series?.v?.length&&V.animating()?performance.now()+1500:0,q(),Co}function v(){if(ge.matches)return;_.ignite(),V.reveal(),[...o?.children??[]].forEach((l,T)=>Oo(l,{delay:180+T*45,duration:620}))}function q(){if(ie!==null||!fe())return;if(!_.busy()&&(G.hidden||G.disabled||!b()))return;A=performance.now(),ie=requestAnimationFrame(Qt)}document.addEventListener("visibilitychange",()=>{if(!document.hidden)q()});function F(){if(ie!==null)cancelAnimationFrame(ie);ie=null,ce=!0,c.setAttribute("data-still","");for(let l of[ee,K])l?.cancel();ee=K=null,Y=J=se=null,re="",Z=Me=!1,Gt();for(let l of Ae.values())l.leaving?.cancel(),l.leaving=null;_.reset(),V.reset(),y(null)}function He(l){E=l.locale?.toLowerCase().startsWith("zh")?Ut.zh:Ut.en,e.lang=E===Ut.zh?"zh":"en",e.dataset.pointer=l.device?.pointer??"",u.title=E.facts,ne.setAttribute("aria-label",E.facts),o?.setAttribute("aria-label",E.sessionTotals),Q(!0),y(W,C)}ge.addEventListener("change",()=>{if(ge.matches){for(let l of[ee,K])l?.cancel();ee=null,f.hidden=J!==f,_.still()}y(W,C)});let Ze=-1;return new ResizeObserver(()=>{if(e.clientWidth===Ze)return;Ze=e.clientWidth,requestAnimationFrame(()=>y(W,C))}).observe(e),n?.addEventListener("toggle",()=>y(W,C)),Q(),F(),{render:y,reset:F,configure:He,get seconds(){return V.seconds}}}var Mo=cn(),Io=document.querySelector("#root"),Pt=Qr(Io,{totals:!0,onWindow:vn}),Jt=null,Cn="",jt=0,qr,Yt=0,bo=0,xo=!1,Zr="Open a chat to read its usage.";new ResizeObserver(()=>{let e=Math.max(24,Math.ceil(Io.getBoundingClientRect().height)+2);if(!xo||e===bo)return;bo=e,Mo.setHeight(e).catch(()=>{if(e===bo)bo=0})}).observe(Io);async function es(e){if(e!==jt||!Jt||document.hidden)return;try{let t=await Mo.serviceRequest({method:"GET",path:"/state",query:{session:Jt,model:Cn,surface:"status",window:String(Pt.seconds)}});if(e!==jt)return;let r=JSON.parse(t.body);if(!r.ok)throw Error(r.error||"Gauge cannot read this session.");Pt.render(r),Yt=0}catch(t){if(e!==jt)return;Yt++;let r=t instanceof I&&["NO_SERVICE","NOT_GRANTED","DISABLED"].includes(t.code);Pt.render(null,r?"Allow the local service in Settings → Extensions.":t.message||"Gauge could not read this session.")}if(e===jt)qr=setTimeout(()=>void es(e),Yt?Math.min(5000,500*2**Yt):500)}function vn(){clearTimeout(qr),es(++jt)}function ts(e){let t=e?.id??null,r=typeof e?.model==="string"?e.model:"";if(Jt===t&&r===Cn&&xo)return;if(!xo||Jt!==t)Pt.reset(),Yt=0;if(xo=!0,Jt=t,Cn=r,!t)Pt.render(null,Zr);vn()}Mo.onReady((e)=>{ln(e,document.documentElement),Pt.configure(e),Zr=Io.lang==="zh"?"打开会话以查看用量。":"Open a chat to read its usage.",ts(e.session)});Mo.onSession(ts);document.addEventListener("visibilitychange",vn);})();
