(()=>{var H="openchamber.sdk",X=1;var Do=`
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
`;function $n(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let r=new WeakMap;e.addEventListener("scroll",(n)=>{let i=n.target===e?t:n.target;if(!(i instanceof Element))return;if(!i.hasAttribute("data-oc-scrolling"))i.setAttribute("data-oc-scrolling","");let c=r.get(i);if(c!==void 0)clearTimeout(c);r.set(i,setTimeout(()=>{r.delete(i),i.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var ps=`(${$n.toString()})(document);`;var $o=128,Ho=65536;var ro=128;var so=65536;var Xo=8000,Vo=192000,Fo=120000;var Hn=(e)=>{let t=[],r=0,n=0;return{push:(i)=>{t.push(i),n+=i.length;while(n-r>e&&t.length>1){let c=t.shift();n-=c?.length??0,r=0}},pull:(i)=>{let c=0;while(c<i.length&&t.length>0){let a=t[0],d=Math.min(i.length-c,a.length-r);if(i.set(a.subarray(r,r+d),c),c+=d,r+=d,r>=a.length)t.shift(),n-=a.length,r=0}i.fill(0,c)},clear:()=>{t.length=0,r=0,n=0},get size(){return n-r}}};var Bn=/^[a-z][a-z0-9-]{0,39}$/;var Xn=(e)=>Object(e)===e&&!Array.isArray(e),Bo=(e,t)=>Object.keys(e).every((r)=>t.includes(r)),Vn=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Fn=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Wn=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let r of e){if(!Xn(r)||!Bn.test(r.id)||!Vn(r.label))return!1;if(r.disabled!==void 0&&r.disabled!==!0&&r.disabled!==!1)return!1;if(t.has(r.id))return!1;if(t.add(r.id),r.kind==="button"){if(!Bo(r,["kind","id","label","disabled"]))return!1;continue}if(r.kind!=="select"||!Bo(r,["kind","id","label","value","options","disabled"]))return!1;if(!Fn(r.value)||!Array.isArray(r.options)||r.options.length<1||r.options.length>16)return!1;let n=new Set;for(let i of r.options){if(!Xn(i)||!Bo(i,["value","label"])||!Fn(i.value)||!Vn(i.label)||n.has(i.value))return!1;n.add(i.value)}if(!n.has(r.value))return!1}return!0};var Kn=["{id}","{segment}","{segments+}"];var ui=new Set(Kn);var zn=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var hi=new Set(zn);var io=20000000,ao=256;var Wo=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,jn=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let r=0;r<e.bytes.byteLength;r+=1)if(e.bytes[r]!==t.bytes[r])return!1;return!0};var Yn=/^[A-Za-z0-9_-]{1,80}$/;var Jn=["left","right","top","bottom"];var Qn=(e,t=0,r={remaining:16000})=>{if(--r.remaining<0||t>=32)return!1;if(e===null)return!0;let n=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let i of n)if(!Qn(i,t+1,r))return!1;return!0},Ko=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(Ko);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(Ko)}return String(e)===e||Number.isFinite(e)},zo=(e)=>{try{if(String(e.id)!==e.id||!Yn.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Jn.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Qn(e.data)||!Ko(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var qn=/^[0-9a-f]{7,64}$/i,Zn=(e)=>qn.test(e),jo=255,er=(e,t,r)=>({openSurface:(n,i)=>e({channel:H,v:X,type:"open-surface",id:t(),payload:i===void 0?{surfaceId:n}:{surfaceId:n,options:i}}),openCommit:(n)=>Zn(n)?e({channel:H,v:X,type:"open-commit",id:t(),payload:{sha:n}}):r("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:n})=>{let i=n.trim();if(!i||i.length>jo)return r(`Base must contain 1 to ${jo} characters.`);return e({channel:H,v:X,type:"open-walkthrough",id:t(),payload:{base:i}})}});var Jo=2000;var or=["file","directory","other","missing"],Qo=(e)=>Boolean(e&&"sessionId"in e),qo=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var co=500,lo=32000,nr=16000,rr=128,sr=200,uo=2000,ir=16000,ar=80,cr=200,lr=16000;var dr=2000;var Zo=20000,po=1024,_o=2000000;var Eo=64000,fo=8000,en=4000;var tn=960000;var ur=999,pr=1e4,Vt=500,_r=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Er=["stopped","starting","ready","failed"],Os=new Set(_r),fr=(e)=>Os.has(e),hr=(e)=>e&&fr(e)?e:"HOST_REJECTED",yt=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(yt);if(Object(e)===e)return Object.values(e).every(yt);return!1},Sr=(e)=>yt(e)&&JSON.stringify(e).length<=lr,tr=(e)=>e?.trim().slice(0,cr)??"",Ot=(e)=>{let t=e.id.trim().slice(0,rr),r=e.title.trim().slice(0,sr),n=e.url.trim().slice(0,uo),i=e.text?.trim().slice(0,ir),c=e.author?.trim().slice(0,ar),a=e.kind==="pull"?"pull":"issue",d={providerId:e.providerId.trim(),id:t,title:r||t,url:n,kind:a};if(i)d.text=i;if(c)d.author=c;if(a==="pull"){let T=tr(e.branches?.head),g=tr(e.branches?.base);if(T&&g)d.branches={head:T,base:g}}if(Sr(e.data))d.data=e.data;return d},on=(e)=>{let t=Ot(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},nn=(e)=>{let t={text:e.text.trim().slice(0,nr)};if(e.send)t.send=!0;return t},rn=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(ur,Math.max(0,Math.round(e)))},sn=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(pr,Math.max(0,Math.ceil(e)))};var Ct=(e)=>e.length>0&&e.length<=po&&!e.includes("\x00")&&!e.includes("\\");var Ft=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>dr)return!1;return!e.split("/").some((r)=>r==="."||r==="..")},Rs=new Set(Er),an=(e)=>Boolean(e&&"status"in e&&Rs.has(String(e.status))&&!("body"in e)),cn=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),ln=(e)=>Boolean(e&&"written"in e&&e.written===!0),dn=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),bs=new Set(or),un=(e)=>Boolean(e&&"kind"in e&&"size"in e&&bs.has(String(e.kind))&&Number.isFinite(e.size)),pn=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),xs=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),Ms=(e)=>Object(e)===e?e:null,Yo=(e)=>String(e)===e&&e.length>0,Is=(e)=>{if(!Yo(e.id))return null;if(e.ok===!0){let t={channel:H,v:X,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&Yo(e.error))return{channel:H,v:X,type:"result",id:e.id,ok:!1,error:e.error,code:hr(Yo(e.code)?e.code:void 0)};return null},_n=(e)=>{let t=Ms(e);if(!t||t.channel!==H||t.v!==X)return null;if(t.type==="result")return Is(t);if(!xs.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var Tr=(e,t,r,n)=>{let i={channel:H,v:X},c=(d)=>d!==void 0&&(!d.trim()||d.length>1024),a=()=>r("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(d)=>{if(c(d.sessionId))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(d.sessionId!==void 0&&!n())return a();return e({...i,type:"session-link",id:t(),payload:{...Ot(d),sessionId:d.sessionId}})},sessionUnlink:({url:d,sessionId:T})=>{if(c(T))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!n())return a();let g=d.trim().slice(0,uo);if(!g)return r("BAD_PATH","A link URL is required.");return e({...i,type:"session-unlink",id:t(),payload:{url:g,sessionId:T}})}}};var En=67108864,mr=300000,ho=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),gr=(e)=>Boolean(e&&"status"in e&&"bytes"in e&&Number.isInteger(e.status)&&e.bytes instanceof Uint8Array),Ar=(e,t,r,n,i)=>{async function c(a){if(!Ft(a.path))return n();let d=a.responseType==="bytes",T=a.bytes!==void 0||d;if(T&&!i())return r("UNSUPPORTED","This OpenChamber cannot move bytes between a panel and its service.");if(a.bytes!==void 0){if(!(a.bytes instanceof Uint8Array)||a.body!==void 0||a.method==="GET")return r("HOST_REJECTED","Send bytes as a Uint8Array, without a body, on a method other than GET.");if(a.bytes.byteLength>En)return r("FILE_TOO_LARGE",`Bytes are over ${En}.`)}let g={channel:H,v:X,type:"service-request",id:t(),payload:a},f=await(T?e(g,mr):e(g));if(d){if(gr(f))return f}else if(ho(f))return f;return r("HOST_REJECTED","Host service request result was empty.")}return c};var Or=(e)=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let r=String(t.mime),n=String(t.dataUrl),i=t.background===null?null:String(t.background);return r===t.mime&&r.length>0&&n===t.dataUrl&&n.startsWith("data:")&&(i===null||i===t.background)}if(t.kind==="symbol"){let r=String(t.symbol),n=t.color===null?null:String(t.color);return r===t.symbol&&r.length>0&&(n===null||n===t.color)}return!1};var Rr=(e,t,r,n)=>{let i={channel:H,v:X},c=async(a)=>{if(a.kind!=="projects")r(a.projectId);let d=await e({...i,type:"workspace-read",id:t(),payload:a});if(!d||!("kind"in d)||!("state"in d)||d.kind!==a.kind)return n("Host did not return workspace data.");return d};return{listProjects:async()=>{let a=await c({kind:"projects"});if(a.kind!=="projects")return n("Expected projects.");return a},getProjectIcon:async(a)=>{r(a);let d=await e({...i,type:"project-icon",id:t(),payload:{projectId:a}});if(!Or(d))return n("Host did not return a project icon.");return d},listWorktrees:async(a)=>{let d=await c({kind:"worktrees",projectId:a});if(d.kind!=="worktrees")return n("Expected worktrees.");return d},listSessions:async(a)=>{let d=await c({kind:"sessions",projectId:a});if(d.kind!=="sessions")return n("Expected sessions.");return d}}};var br=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),ks=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class x extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var xr=()=>Promise.reject(new x("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),So=()=>Promise.reject(new x("BAD_PATH",`File path must be 1 to ${po} characters without NUL or backslash.`)),To=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new x("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},D=(e)=>(e.value+=1,`oc-${e.value}`),fn=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new x("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let r=e.acceptSource??((o)=>o===t.parent),n=e.requestTimeoutMs??Zo,i=new Set,c=new Set,a=new Set,d=new Set,T=new Set,g=new Set,f=new Set,L=new Set,U=new Set,_e=new Set,h=new Set,V=new Set,re=[],me=null,S=null,q=new Set,Z=new Set,Ee=null,F=null,C=!1,oe=new Map,j=new Map,ie=new Map,Y=!1,A={value:0},b=null,fe=null,ye=!1,de=!1,Fe=null,J=null,Be=(o)=>{if(!o)return null;return{sessionId:o.id,phase:o.busy?"started":"completed"}},G=(o)=>{t.parent.postMessage(o,"*")},je=()=>{if(Y||t.parent===t||V.size===0||b?.features?.lateGenerateResults!==!0)return;G({channel:H,v:X,type:"generate-late-listen"})},ne=(o,s)=>{for(let E of o)try{E(s)}catch(m){console.error(m)}},Ue=(o)=>{if(!(o instanceof MessageEvent))return;if(!r(o.source))return;let s=_n(o.data);if(!s)return;if(s.type==="workspace"){let m=j.get(s.payload.subscriptionId);if(m)ne([m],s.payload.snapshot);return}if(s.type==="shells"){let m=ie.get(s.payload.subscriptionId);if(m)ne([m],s.payload.snapshot);return}if(s.type==="microphone-audio"){J?.queue.push(s.payload.samples);return}if(s.type==="microphone-ended"){let m=J;if(!m)return;J=null,m.release(),ne(m.endedListeners,s.payload.reason);return}if(s.type==="ready"){if(b=s.payload,fe=Be(s.payload.session),ne(i,s.payload),ne(c,s.payload.directory),ne(a,s.payload.session),fe)ne(d,fe);if(ne(T,s.payload.connection),ne(g,s.payload.settings),ne(f,s.payload.item),s.payload.block)ne(L,s.payload.block);je();return}if(s.type==="service-event"){ne(U,s.payload);return}if(s.type==="generate-late"){if(V.size===0)re.push(s.payload);else ne(V,s.payload);return}if(s.type==="directory"){if(b)b={...b,directory:s.payload.directory};ne(c,s.payload.directory);return}if(s.type==="session"){if(b)b={...b,session:s.payload.session};if(!s.payload.session)fe=null;else if(fe?.sessionId!==s.payload.session.id)fe=Be(s.payload.session);ne(a,s.payload.session);return}if(s.type==="session-lifecycle"){fe=s.payload,ne(d,s.payload);return}if(s.type==="connection"){if(b)b={...b,connection:s.payload.connection};ne(T,s.payload.connection);return}if(s.type==="settings"){if(b)b={...b,settings:s.payload.settings};ne(g,s.payload.settings);return}if(s.type==="item"){if(b)b={...b,item:s.payload.item};ne(f,s.payload.item);let m=o.ports[0];m?.postMessage(null),m?.close();return}if(s.type==="status-control-event"){ne(_e,s.payload);return}if(s.type==="popover-closed"){ne(h,s.payload);return}if(s.type==="action"){let m=(W)=>{if(!Y)G({channel:H,v:X,type:"action-result",id:s.id,payload:W})},N=S;if(!N){m({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>N(s.payload)).then(()=>m({ok:!0}),(W)=>{let le=(W instanceof Error?W.message:String(W)).trim();m({ok:!1,error:(le||"Action failed.").slice(0,Vt)})});return}if(s.type==="file-open"){let m=s.payload;if(F&&jn(F,m))return;F=m,ne(q,s.payload);return}if(s.type==="file-saved"){ne(Z,s.payload.version);return}if(s.type==="file-snapshot"){let m=(le)=>{if(!Y)G({channel:H,v:X,type:"file-snapshot-result",id:s.id,payload:le})},N=(le)=>m({error:(le.trim()||"Could not read the edited file.").slice(0,Vt)}),W=Ee;if(!W){N("This extension does not edit files.");return}Promise.resolve().then(()=>W(s.payload.purpose)).then((le)=>{if(Wo(le)>io){N(`The file is over ${io} ${"bytes"in le?"bytes":"characters"}.`);return}if(le.version.length>ao){N(`The snapshot version is over ${ao} characters.`);return}m({snapshot:"bytes"in le?{bytes:le.bytes,version:le.version}:{content:le.content,version:le.version}})},(le)=>N(le instanceof Error?le.message:String(le)));return}if(s.type==="resolve"){let m=(W)=>{G({channel:H,v:X,type:"resolve-result",id:s.id,payload:W})},N=me;if(!N){m({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>N(s.payload)).then((W)=>m({item:W?Ot(W):null}),(W)=>{let le=(W instanceof Error?W.message:String(W)).trim();m({error:(le||"Command failed.").slice(0,Vt)})});return}let E=oe.get(s.id);if(!E)return;if(clearTimeout(E.timer),oe.delete(s.id),s.ok){E.resolve(s.payload);return}E.reject(new x(s.code,s.error))};t.addEventListener("message",Ue),G({channel:H,v:X,type:"hello"});let ae=(o,s=n)=>{if(Y||t.parent===t)return Promise.reject(new x("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((E,m)=>{let N=setTimeout(()=>{oe.delete(o.id),m(new x("HOST_TIMEOUT","Host did not answer in time."))},s);oe.set(o.id,{resolve:E,reject:m,timer:N}),G(o)})},Q=(o)=>ae(o).then(()=>{return}),_={channel:H,v:X},v=(o)=>{if(!Y&&t.parent!==t)G(o)},I=()=>v({..._,type:"file-save"}),Ne=()=>{if(!Y&&t.parent!==t)G({..._,type:"microphone-close",id:D(A)})},ge=async()=>{if(J)throw new x("HOST_REJECTED","The microphone is already open in this frame.");if(b?.features?.microphone!==!0)throw new x("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let o=globalThis.AudioContext;if(typeof o!=="function")throw new x("UNSUPPORTED","This frame has no Web Audio.");let s=new o;if(s.sampleRate<Xo||s.sampleRate>Vo)throw s.close().catch(()=>{return}),new x("UNSUPPORTED",`Audio at ${s.sampleRate} Hz is not supported.`);let E=s.state==="suspended"?s.resume().catch(()=>{return}):void 0,m=Hn(Math.round(s.sampleRate/4)),N=s.createScriptProcessor(1024,1,1);N.onaudioprocess=(xe)=>m.pull(xe.outputBuffer.getChannelData(0));let W=s.createMediaStreamDestination();N.connect(W);let le=new Set,Xe={queue:m,endedListeners:le,release:()=>{N.onaudioprocess=null,N.disconnect(),m.clear();for(let xe of W.stream.getTracks())xe.stop();s.close().catch(()=>{return})}};J=Xe;try{let xe=await ae({..._,type:"microphone-open",id:D(A),payload:{sampleRate:s.sampleRate}},Fo);if(!xe||!("opened"in xe)||xe.opened!==!0)throw new x("HOST_REJECTED","Host did not open the microphone.");if(await E,J!==Xe)throw new x("DISCONNECTED","The microphone closed while it was opening.")}catch(xe){if(J===Xe)J=null;throw Xe.release(),Ne(),xe}return{stream:W.stream,close:()=>{if(J!==Xe)return;J=null,Xe.release(),Ne()},onEnded:(xe)=>(le.add(xe),()=>{le.delete(xe)})}},Ce=(o)=>{if(!br(o)||!ks(o))return;o.preventDefault(),I()},ue=(o)=>{if(!br(o)||o.key!=="Escape"||b?.surface!=="popover"||!b.popover)return;o.preventDefault(),Se(b.popover.id,"escape").catch(()=>{return})},pe=()=>{let o=b?.surface==="popover"?b.popover:void 0;if(!o)return;let s=ye||de;if(Fe===s)return;Fe=s,Le(o.id,s).catch(()=>{return})},ce=()=>{if(b?.surface!=="popover"||ye)return;ye=!0,pe()},He=(o)=>{if(b?.surface!=="popover"||o.relatedTarget!==null||!ye)return;ye=!1,pe()},Ye=()=>{if(b?.surface!=="popover"||de)return;de=!0,pe()},Je=()=>{if(b?.surface!=="popover"||!de)return;de=!1,pe()},he=(o,s=1024)=>{if(!o.trim()||o.length>s)throw new x("HOST_REJECTED",`Identity must contain 1 to ${s} characters.`)},ee=async(o,s)=>{if(o.kind!=="projects")he(o.projectId);let E=D(A);j.set(E,s);try{await Q({..._,type:"workspace-subscribe",id:D(A),payload:{subscriptionId:E,query:o}})}catch(m){if(j.delete(E),!Y)G({..._,type:"workspace-unsubscribe",id:D(A),payload:{subscriptionId:E}});throw m}return()=>{if(!j.delete(E)||Y)return;G({..._,type:"workspace-unsubscribe",id:D(A),payload:{subscriptionId:E}})}},ve=async(o,s)=>{if(o.kind==="session")he(o.sessionId);if(o.kind==="project")he(o.projectId);let E=D(A);ie.set(E,s);try{await Q({..._,type:"shells-subscribe",id:D(A),payload:{subscriptionId:E,scope:o}})}catch(m){if(ie.delete(E),!Y)G({..._,type:"shells-unsubscribe",id:D(A),payload:{subscriptionId:E}});throw m}return()=>{if(!ie.delete(E)||Y)return;G({..._,type:"shells-unsubscribe",id:D(A),payload:{subscriptionId:E}})}},P=async(o)=>{if("key"in o&&(o.key.length===0||o.key.length>$o))throw new x("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(o.op==="set"&&!yt(o.value))throw new x("HOST_REJECTED","Storage values must be JSON.");if(o.op==="set"&&new TextEncoder().encode(JSON.stringify(o.value)).length>Ho)throw new x("HOST_REJECTED","Storage value exceeds 64 KiB.");if(o.scope==="device"&&b?.features?.deviceStorage!==!0)throw new x("UNSUPPORTED","This host does not support device storage.");let s=await ae({..._,type:"storage",id:D(A),payload:o});if(!s||!("storage"in s)||s.op!==o.op)throw new x("HOST_REJECTED","Host did not return storage data.");return s},Se=(o,s)=>b?.features?.popovers!==!0&&!(b?.surface==="popover"&&b.popover?.id===o)?Promise.reject(new x("UNSUPPORTED","This host does not support popovers.")):Q({..._,type:"popover-close",id:D(A),payload:s?{id:o,reason:s}:{id:o}}),Le=(o,s)=>b?.features?.popovers!==!0&&!(b?.surface==="popover"&&b.popover?.id===o)?Promise.reject(new x("UNSUPPORTED","This host does not support popovers.")):Q({..._,type:"popover-anchor",id:D(A),payload:{id:o,active:s}});return t.addEventListener("keydown",ue,!0),t.addEventListener("pointerover",ce),t.addEventListener("pointermove",ce),t.addEventListener("pointerout",He),t.addEventListener("focus",Ye),t.addEventListener("blur",Je),{onAction:(o)=>(S=o,()=>{if(S===o)S=null}),...Rr(ae,()=>D(A),he,(o)=>Promise.reject(new x("HOST_REJECTED",o))),onProjects:(o)=>ee({kind:"projects"},(s)=>{if(s.kind==="projects")o(s)}),onWorktrees:(o,s)=>ee({kind:"worktrees",projectId:o},(E)=>{if(E.kind==="worktrees")s(E)}),onSessions:(o,s)=>ee({kind:"sessions",projectId:o},(E)=>{if(E.kind==="sessions")s(E)}),onRunningShells:(o,s)=>ve(o,s),readShellOutput:async(o,s)=>{he(o,ro);let E=s?.cursor;if(E!==void 0&&(!Number.isInteger(E)||E<0))throw new x("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let m=s?.tailBytes;if(m!==void 0&&(!Number.isInteger(m)||m<1||m>so))throw new x("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${so}.`);let W=await ae({..._,type:"shell-output",id:D(A),payload:{shellId:o,cursor:E,tailBytes:m}});if(!W||typeof W.output!=="string"||!Number.isFinite(W.cursor))throw new x("HOST_REJECTED","Host did not return shell output.");return W},stopShell:async(o)=>{if(he(o,ro),(await ae({..._,type:"shell-stop",id:D(A),payload:{shellId:o}}))?.stopped!==!0)throw new x("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(o,s)=>{he(o),await Q({..._,type:"open-session",id:D(A),payload:{sessionId:o,messageId:s?.messageId}})},storage:{get:async(o,s)=>{let E=To(s),m={op:"get",key:o};if(E)m.scope=E;let N=await P(m);return N.op==="get"&&N.found?N.value:void 0},set:async(o,s,E)=>{let m=To(E),N={op:"set",key:o,value:s};if(m)N.scope=m;await P(N)},delete:async(o,s)=>{let E=To(s),m={op:"delete",key:o};if(E)m.scope=E;await P(m)},keys:async(o)=>{let s=To(o),E={op:"keys"};if(s)E.scope=s;let m=await P(E);if(m.op!=="keys")throw new x("HOST_REJECTED","Expected storage keys.");return m.keys}},onReady:(o)=>{if(i.add(o),b)o(b);return()=>{i.delete(o)}},onDirectory:(o)=>{if(c.add(o),b)o(b.directory);return()=>{c.delete(o)}},onSession:(o)=>{if(a.add(o),b)o(b.session);return()=>{a.delete(o)}},onSessionLifecycle:(o)=>{if(d.add(o),fe)o(fe);return()=>{d.delete(o)}},onConnection:(o)=>{if(T.add(o),b)o(b.connection);return()=>{T.delete(o)}},onSettings:(o)=>{if(g.add(o),b)o(b.settings);return()=>{g.delete(o)}},onItem:(o)=>{if(f.add(o),b)o(b.item);return()=>{f.delete(o)}},onBlock:(o)=>{if(L.add(o),b?.block)o(b.block);return()=>{L.delete(o)}},onServiceEvent:(o)=>(U.add(o),()=>{U.delete(o)}),onStatusControl:(o)=>(_e.add(o),()=>{_e.delete(o)}),onPopoverClosed:(o)=>(h.add(o),()=>{h.delete(o)}),setStatusControls:(o)=>{if(b?.features?.statusControls!==!0)return Promise.reject(new x("UNSUPPORTED","This host does not support status controls."));if(!Wn(o))return Promise.reject(new x("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return Q({..._,type:"status-controls",id:D(A),payload:{controls:o}})},openPopover:(o)=>{if(b?.features?.popovers!==!0)return Promise.reject(new x("UNSUPPORTED","This host does not support popovers."));if(!zo(o))return Promise.reject(new x("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return Q({..._,type:"popover-open",id:D(A),payload:o})},closePopover:Se,setPopoverAnchorActive:Le,onResolve:(o)=>(me=o,()=>{if(me===o)me=null}),toast:(o)=>{let s=o.message.trim();if(!s||s.length>co)return Promise.reject(new x("HOST_REJECTED",`Toast message must contain 1 to ${co} characters.`));if(o.copy&&o.copy!==!0&&(!o.copy.text.length||o.copy.text.length>lo))return Promise.reject(new x("HOST_REJECTED",`Toast copy text must contain 1 to ${lo} characters.`));return Q({channel:H,v:X,type:"toast",id:D(A),payload:{...o,message:s}})},openUrl:(o)=>Q({channel:H,v:X,type:"open-url",id:D(A),payload:{url:o}}),...er(Q,()=>D(A),(o)=>Promise.reject(new x("HOST_REJECTED",o))),answerBlock:(o)=>Q({channel:H,v:X,type:"block-answer",id:D(A),payload:{text:o.trim().slice(0,Jo)}}),writeClipboard:(o)=>Q({channel:H,v:X,type:"clipboard-write",id:D(A),payload:{text:o}}),compose:(o)=>Q({channel:H,v:X,type:"compose",id:D(A),payload:o}),attach:(o)=>Q({channel:H,v:X,type:"attach",id:D(A),payload:Ot(o)}),startSession:async(o)=>{if(o.projectId!==void 0)he(o.projectId);let s=o.worktree;if(s&&s!==!0)if(s.kind==="existing")he(s.directory);else{if(s.name!==void 0)he(s.name,200);if(s.baseBranch!==void 0)he(s.baseBranch,200)}let E=await ae({channel:H,v:X,type:"start-session",id:D(A),payload:on(o)},e.requestTimeoutMs??180000);if(!Qo(E))throw new x("HOST_REJECTED","Host did not return a session.");return E},prompt:(o)=>ae({channel:H,v:X,type:"prompt",id:D(A),payload:nn(o)}).then((s)=>{if(!qo(s))throw new x("HOST_REJECTED","Host did not return a prompt result.");return s}),...Tr(Q,()=>D(A),(o,s)=>Promise.reject(new x(o,s)),()=>b?.features?.sessionLinks===!0),close:()=>Q({channel:H,v:X,type:"close",id:D(A)}),oauthStart:()=>Q({channel:H,v:X,type:"oauth-start",id:D(A)}),oauthDisconnect:()=>Q({channel:H,v:X,type:"oauth-disconnect",id:D(A)}),request:(o)=>(Ft(o.path)?ae({channel:H,v:X,type:"request",id:D(A),payload:o}):xr()).then((s)=>{if(!ho(s))throw new x("HOST_REJECTED","Host request result was empty.");return s}),serviceRequest:Ar(ae,()=>D(A),(o,s)=>Promise.reject(new x(o,s)),xr,()=>b?.features?.serviceBytes===!0),serviceStatus:()=>ae({channel:H,v:X,type:"service-status",id:D(A)}).then((o)=>{if(!an(o))throw new x("HOST_REJECTED","Host did not return service status.");return o}),readFile:(o)=>(Ct(o)?ae({channel:H,v:X,type:"file-read",id:D(A),payload:{path:o}}):So()).then((s)=>{if(!cn(s))throw new x("HOST_REJECTED","Host did not return file content.");return s}),writeFile:(o,s)=>{if(!Ct(o))return So();if(s.length>_o)return Promise.reject(new x("FILE_TOO_LARGE",`Content is over ${_o} characters.`));return ae({channel:H,v:X,type:"file-write",id:D(A),payload:{path:o,content:s}}).then((E)=>{if(!ln(E))throw new x("HOST_REJECTED","Host did not confirm the write.");return E})},listDir:(o)=>(Ct(o)?ae({channel:H,v:X,type:"file-list",id:D(A),payload:{path:o}}):So()).then((s)=>{if(!dn(s))throw new x("HOST_REJECTED","Host did not return directory entries.");return s}),stat:(o)=>(Ct(o)?ae({channel:H,v:X,type:"file-stat",id:D(A),payload:{path:o}}):So()).then((s)=>{if(!un(s))throw new x("HOST_REJECTED","Host did not return file status.");return s}),generate:(o)=>{let s=o.prompt.trim(),E=o.system?.trim();if(s.length===0||s.length>Eo)return Promise.reject(new x("HOST_REJECTED",`Prompt must be 1 to ${Eo} characters.`));if(E!==void 0&&(E.length===0||E.length>fo))return Promise.reject(new x("HOST_REJECTED",`System prompt must be 1 to ${fo} characters.`));let m=o.maxOutputTokens===void 0?void 0:Math.min(en,Math.max(1,Math.floor(o.maxOutputTokens)));if(m!==void 0&&!Number.isFinite(m))return Promise.reject(new x("HOST_REJECTED","maxOutputTokens must be a number."));let N={prompt:s};if(E!==void 0)N.system=E;if(m!==void 0)N.maxOutputTokens=m;return ae({channel:H,v:X,type:"generate",id:D(A),payload:N},e.requestTimeoutMs??tn).then((W)=>{if(!pn(W))throw new x("HOST_REJECTED","Host did not return generated text.");return W})},onLateGenerateResult:(o)=>{V.add(o);for(let s of re.splice(0))ne([o],s);return je(),()=>{V.delete(o)}},openMicrophone:ge,setBadge:(o)=>Q({channel:H,v:X,type:"badge",id:D(A),payload:{count:rn(o)}}),setHeight:(o)=>Q({channel:H,v:X,type:"resize",id:D(A),payload:{height:sn(o)}}),onFileOpen:(o)=>{if(q.add(o),!C)C=!0,t.addEventListener("keydown",Ce,!0);if(F)o(F);return()=>{q.delete(o)}},onFileSnapshot:(o)=>(Ee=o,()=>{if(Ee===o)Ee=null}),onFileSaved:(o)=>(Z.add(o),()=>{Z.delete(o)}),reportFileChange:(o)=>v({..._,type:"file-change",payload:{dirty:o.dirty,edited:o.edited}}),requestFileSave:I,reportFileUnsupported:()=>v({..._,type:"file-unsupported"}),dispose:()=>{for(let o of j.keys())G({..._,type:"workspace-unsubscribe",id:D(A),payload:{subscriptionId:o}});j.clear();for(let o of ie.keys())G({..._,type:"shells-unsubscribe",id:D(A),payload:{subscriptionId:o}});if(ie.clear(),J)Ne(),J.release(),J=null;if(Y=!0,me=null,S=null,Ee=null,q.clear(),Z.clear(),C)t.removeEventListener("keydown",Ce,!0);t.removeEventListener("message",Ue),t.removeEventListener("keydown",ue,!0),t.removeEventListener("pointerover",ce),t.removeEventListener("pointermove",ce),t.removeEventListener("pointerout",He),t.removeEventListener("focus",Ye),t.removeEventListener("blur",Je);for(let o of oe.values())clearTimeout(o.timer),o.reject(new x("HOST_UNAVAILABLE","Host client was disposed."));oe.clear(),i.clear(),c.clear(),a.clear(),d.clear(),T.clear(),g.clear(),f.clear(),L.clear(),U.clear(),_e.clear(),h.clear(),V.clear(),re.length=0}}};var Mr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Yi=new Set(Mr);var Ir=["none","agent","user"];var Qi=new Set(Ir);var ys=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Cs=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],kr=(e,t)=>{t.style.colorScheme=e.mode;for(let[r,n]of ys)t.style.setProperty(r,e.tokens[n]);for(let[r,n,i]of Cs){let c=e.tokens[i]??"";t.style.setProperty(r,c),t.style.setProperty(n,c)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},hn=(e,t)=>{if(kr(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var vs={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},Ae=(e,t)=>`var(--${e}, var(--oc-${vs[e]}, ${t}))`,ft=Ae("surface-background","transparent"),go=Ae("surface-elevated","transparent"),vt=Ae("surface-elevated-foreground","inherit"),ot=Ae("surface-foreground","inherit"),Ie=Ae("surface-muted-foreground","gray"),ws=Ae("surface-muted","transparent"),Rt=Ae("interactive-border","currentColor"),qe=Ae("interactive-hover","transparent"),bt=Ae("interactive-active","transparent"),Sn=Ae("interactive-selection","transparent"),Tn=Ae("interactive-selection-foreground","inherit"),Et=Ae("primary","currentColor"),mn=Ae("primary-text","inherit"),gn=Ae("error-text","inherit"),Us=Ae("font-sans","inherit"),An=Ae("font-mono","monospace"),wr=Ae("radius","9px"),On=`calc(${wr} - 2px)`,yr=`calc(${wr} - 4px)`,ke=(e,t,r="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${r})`,Cr=`background-image: linear-gradient(${qe}, ${qe});`,Rn=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,bn="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",vr="box-shadow: var(--oc-sdk-lit);",xn=`inset 0 0.5px 0 0 ${ke(ot,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Ns=`
:root {
  --oc-sdk-edge: ${ke(ot,16)};
  --oc-sdk-field-bg: ${go};
  --oc-sdk-raised-bg: ${ft};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${ke(ot,14)};
  --oc-sdk-field-bg: ${ke(ft,50,go)};
  --oc-sdk-raised-bg: ${go};
  --oc-sdk-field-lift: ${xn};
  --oc-sdk-raised-lift: ${xn};
  --oc-sdk-lit: ${xn};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,mo=(e)=>{let t=Ae(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${Ae(`${e}-text`,"inherit")}; }`},u=(e)=>`calc(${e}rem / 14)`,Ls=`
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
.oc-sdk { color: ${ot}; font-family: ${Us}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Cr} }
.oc-sdk-mono { font-family: ${An}; }
.oc-sdk-muted { color: ${Ie}; }
${mo("success")}${mo("warning")}${mo("error")}${mo("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${Et}; --oc-sdk-tone-text: ${mn}; }

.oc-sdk-btn { border-radius: ${On}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${yr}; }
.oc-sdk-btn[data-variant="default"] { color: ${mn}; background: ${ke(Et,10,ft)}; border-color: ${ke(Et,12)}; ${vr} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${ke(Et,16,ft)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${ke(Et,22,ft)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${ws}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${qe}, ${qe}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${bt}, ${bt}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${vt}; ${bn} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${qe}, ${qe}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${bt}, ${bt}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${qe}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${bt}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${Ae("status-error","red")}; color: ${gn}; background: ${ke("var(--oc-sdk-tone)",7,ft)}; border-color: ${ke("var(--oc-sdk-tone)",12)}; ${vr} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${ke("var(--oc-sdk-tone)",9,ft)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${ke("var(--oc-sdk-tone)",11,ft)}; box-shadow: none; }

.oc-sdk-field-note { color: ${Ie}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${gn}; }
.oc-sdk-input { border-radius: ${On}; background: var(--oc-sdk-field-bg); color: ${vt}; ${Rn("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${Ie}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${qe}, ${qe}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Rn(ke(ot,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Rn(Ae("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${An}; }

.oc-sdk-search-icon { color: ${Ie}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${Et}; }
.oc-sdk-search-clear { border-radius: ${yr}; color: ${Ie}; }
.oc-sdk-search-clear:hover { background: ${qe}; color: ${ot}; }

.oc-sdk-trigger { border-radius: ${On}; background: var(--oc-sdk-raised-bg); color: ${vt}; ${bn} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${qe}, ${qe}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${bt}, ${bt}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${Ie}; }
.oc-sdk-trigger-chevron { color: ${Ie}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${vt}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${go}; background-clip: padding-box; color: ${vt}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${qe}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Sn}; color: ${Tn}; }
.oc-sdk-option-check { color: ${ot}; }
.oc-sdk-option[data-destructive="true"] { color: ${gn}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${ke(Ae("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${Ie}; }
.oc-sdk-popup-empty { color: ${Ie}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Rt}; border-radius: 4px; color: ${ot}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${ke(ot,60,Rt)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Rt}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${ft}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${Et}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Cr} }
.oc-sdk-check-desc { color: ${Ie}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${ke(ot,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${Ie}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${ot}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Tn}; background: ${Sn}; border-color: ${Rt}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${vt}; background: var(--oc-sdk-raised-bg); ${bn} }
.oc-sdk-tab-count { color: ${Ie}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${ke(ot,6)}; color: ${Ie}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${ke("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${qe}; }
.oc-sdk-row[aria-selected="true"] { background: ${Sn}; color: ${Tn}; }
.oc-sdk-row-lead { font-family: ${An}; color: ${Ie}; }
.oc-sdk-row-sub { color: ${Ie}; }
.oc-sdk-row-meta { color: ${Ie}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${Ie}; }

.oc-sdk-empty-body { color: ${Ie}; }

.oc-sdk-spinner { color: ${Ie}; }
.oc-sdk-spinner-ring { border-color: ${Rt}; border-top-color: ${Et}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${ke("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${Ie}; }

.oc-sdk-separator { color: ${Ie}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${ke(Rt,40)}; }

.oc-sdk-progress-label { color: ${Ie}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${ke(ot,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${Et}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${Ae("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${Ae("success-text","inherit")}; }

.oc-sdk-text a { color: ${mn}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${ke(Rt,60)}; }
`,Ke=`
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
`;var Ut={zh:{unit:"tok/s",now:"当前",toolRunning:"工具执行中",runningTool:"运行",compactingNow:"正在整理上下文",waitingPermission:"等授权",waitingQuestion:"等回答",connecting:"连接中",reconnecting:"重连中",noService:"需在 设置 → 扩展 里允许本地服务",noAccess:"需在 设置 → 扩展 里允许 Gauge 读取会话",unreachable:"连不上服务端事件流",measured:"实测",estimated:"估计",noReasoning:"无推理数据",lastReply:"上轮",lastStep:"上一步",engineSpeed:"引擎速度",tooShort:"时长不足，无法测速",ended:"已结束",failed:"上轮失败",sessionTotals:"会话用量",facts:"引擎与设备",took:"用时",mostly:"主要是",totalMemory:"总内存",askYou:"等你",read:"读取提示",wait:"等待",write:"生成",tool:"工具",speed:"平均速度",avg:"平均",firstWord:"首字",reading:"读取提示",newTokens:"新 token",compacting:"正在整理上下文",noReplyYet:"尚无回复",render:"渲染",queued:"排队",left:"剩余",model:"模型",cost:"已计费",tokens:"tokens",listValue:"按表价计",noPrice:"无公开价格",unpricedSteps:"无公开价格",olderNotPriced:"更早的步骤未计价",cacheHit:"缓存命中",clock30:"30秒",clock5:"5分钟",clock60:"1小时",clockAria:"生成速度时间轴，点按切换窗口",step:"单步",total:"累计",tree:"子代理",subagent:"子代理",engineHolds:"引擎载有",thisModel:"当前模型",ago:"前",memory:"内存",swap:"交换",pressure:"压力",normal:"正常",warning:"警告",critical:"严重"},en:{unit:"tok/s",now:"now",toolRunning:"running tool",runningTool:"Running",compactingNow:"Compacting",waitingPermission:"waiting for permission",waitingQuestion:"waiting for answer",connecting:"connecting",reconnecting:"reconnecting",noService:"Allow the local service in Settings → Extensions",noAccess:"Allow Gauge to read your sessions in Settings → Extensions",unreachable:"cannot reach the server stream",measured:"measured",estimated:"estimated",noReasoning:"no reasoning data",lastReply:"Last reply",lastStep:"Last step",engineSpeed:"Engine speed",tooShort:"too short to rate",ended:"ended",failed:"last turn failed",sessionTotals:"Session totals",facts:"Engine & machine",took:"Took",mostly:"Mostly",totalMemory:"Total",askYou:"waiting on you",read:"reading",wait:"waiting",write:"writing",tool:"tools",speed:"Average",avg:"avg",firstWord:"First word",reading:"reading prompt",newTokens:"new tokens",compacting:"compacting",noReplyYet:"no reply yet",render:"render",queued:"queued",left:"left",model:"Model",cost:"Billed",tokens:"tokens",listValue:"At list price",noPrice:"no published price",unpricedSteps:"with no published price",olderNotPriced:"older steps not priced",cacheHit:"Cache hit",clock30:"30s",clock5:"5m",clock60:"1h",clockAria:"Generation clock. Tap to change the window",step:"step",total:"total",tree:"Subagents",subagent:"subagent",engineHolds:"Engine holds",thisModel:"this model",ago:"ago",memory:"Memory",swap:"Swap",pressure:"Pressure",normal:"normal",warning:"warning",critical:"critical"}};function Pr(e,t=Ut.en){if(!e||e.state==="open")return"";if(e.state==="retrying")return t.reconnecting;return e.state==="off"?t.unreachable:t.connecting}function Vs(e,t,r,n=160,i=0.4){let c=1-Math.exp(-Math.max(0,r)/n),a=e+(t-e)*c;return Math.abs(t-a)<i?t:a}function Gr(){let e=new Map,t=null,r=null,n=null;return(i,c,a=!1)=>{if(!i.length)return e.clear(),t=r=n=null,[];let d=t===null?0:Math.min(200,Math.max(0,c-t)),T=new Map,g=n,f=i.map((L)=>{let U=Number.isFinite(L.v)?Math.min(1,Math.max(0,L.v)):0,_e=e.get(L.t)??(r!==null&&L.t>r?g??U:U),h=a?U:Vs(_e,U,d,160,0.0001);return T.set(L.t,h),g=h,{t:L.t,v:h}});return e=T,t=c,r=i.at(-1).t,n=f.at(-1).v,f}}function Dr(e,t,r=100){let n=Math.max(1,...t);if(!Number.isFinite(e)||e<=0)return n;if(n>=e)return n;return e+(n-e)*(1-0.94**(Math.max(0,r)/100))}function $r(e,t="series"){let r=e[t];if(!r||!Array.isArray(r.v))return[];let n=t==="seriesWide"?1e4:t==="seriesLong"?1000:250,i=r.step>0?r.step:n,c=Array.isArray(r.d)&&r.d.length===r.v.length?r.d:null;return r.v.map((a,d)=>({t:r.t0+(c?c[d]:d*i),v:a}))}function Hr(e){let t=Array.isArray(e)?e:[],r=t.length;if(r<2)return[];let n=[],i=[];for(let a=0;a<r-1;a+=1)n[a]=t[a+1].x-t[a].x,i[a]=(t[a+1].y-t[a].y)/n[a];let c=Array(r);c[0]=i[0],c[r-1]=i[r-2];for(let a=1;a<r-1;a+=1)c[a]=i[a-1]*i[a]<=0?0:(i[a-1]+i[a])/2;for(let a=0;a<r-1;a+=1)if(i[a]===0)c[a]=0,c[a+1]=0;else{let d=c[a]/i[a],T=c[a+1]/i[a],g=d*d+T*T;if(g>9){let f=3/Math.sqrt(g);c[a]=f*d*i[a],c[a+1]=f*T*i[a]}}return t.slice(0,-1).map((a,d)=>({c1x:a.x+n[d]/3,c1y:a.y+c[d]*n[d]/3,c2x:t[d+1].x-n[d]/3,c2y:t[d+1].y-c[d+1]*n[d]/3,x:t[d+1].x,y:t[d+1].y}))}var be=window.matchMedia("(prefers-reduced-motion: reduce)"),In=(e)=>Boolean(e?.turn?.active||e?.status==="streaming"||e?.status==="tool");function Wt(e,t){return e?.state==="saved"&&e.endedAt>0&&t-e.endedAt>=60000?e.endedAt:null}var Te=(e,t,r)=>{let n=document.createElement(e);if(t)n.className=t;if(r!==void 0)n.textContent=r;return n};var Fs="cubic-bezier(.16, 1, .3, 1)",kn="cubic-bezier(.4, 0, 1, 1)";var Bs=(e)=>e<=0.0031308?12.92*e:1.055*e**0.4166666666666667-0.055,Ws=(e)=>e<=0.04045?e/12.92:((e+0.055)/1.055)**2.4;function Xr([e,t,r]){let[n,i,c]=[e,t,r].map((U)=>Ws(U/255)),a=Math.cbrt(0.4122214708*n+0.5363325363*i+0.0514459929*c),d=Math.cbrt(0.2119034982*n+0.6806995451*i+0.1073969566*c),T=Math.cbrt(0.0883024619*n+0.2817188376*i+0.6299787005*c),g=0.2104542553*a+0.793617785*d-0.0040720468*T,f=1.9779984951*a-2.428592205*d+0.4505937099*T,L=0.0259040371*a+0.7827717662*d-0.808675766*T;return[g,Math.hypot(f,L),(Math.atan2(L,f)*180/Math.PI+360)%360]}function Vr([e,t,r]){let n=r*Math.PI/180,i=t*Math.cos(n),c=t*Math.sin(n),a=(e+0.3963377774*i+0.2158037573*c)**3,d=(e-0.1055613458*i-0.0638541728*c)**3,T=(e-0.0894841775*i-1.291485548*c)**3,g=(f)=>Math.round(255*Math.min(1,Math.max(0,Bs(f))));return[g(4.0767416621*a-3.3077115913*d+0.2309699292*T),g(-1.2684380046*a+2.6097574011*d-0.3413193965*T),g(-0.0041960863*a-0.7034186147*d+1.707614701*T)]}function xo(e,t,r){let[n,i,c]=Xr(e),[a,d,T]=Xr(t);if(i<0.0001&&d<0.0001)return Vr([n+(a-n)*r,0,c]);let g=T-c;if(g>180)g-=360;else if(g<-180)g+=360;return Vr([n+(a-n)*r,i+(d-i)*r,c+g*r])}function Fr(e,t,{move:r=!0,direction:n=1,stagger:i=0,all:c=!1}={}){let a=e.textContent;if(a===t&&!c)return;let d=[...a],T=[...t],g=d.length-T.length,f=T.map((L,U)=>{let _e=Te("span","d");_e.append(Te("span","g",L));let h=d[U+g]??"";if(!r||!c&&h===L)return _e;if(_e.style.setProperty("--i",String(U)),_e.style.setProperty("--dir",String(n)),_e.style.setProperty("--stagger",`${i}ms`),h&&h!==L)_e.dataset.was=h;_e.classList.add("roll");let V=(re)=>{if(re.animationName!=="roll-in")return;_e.removeEventListener("animationend",V),_e.classList.remove("roll"),delete _e.dataset.was};return _e.addEventListener("animationend",V),_e});e.replaceChildren(...f)}var Mo=(e,{delay:t=0,distance:r=6,duration:n=460}={})=>e.animate([{opacity:0,transform:`translateY(${r}px)`},{opacity:1,transform:"none"}],{duration:n,delay:t,easing:Fs,fill:"backwards"});var Br=(e=0)=>({pos:e,vel:0,acc:0});function yn(e,t,r){e.acc+=Math.min(0.05,Math.max(0,r));while(e.acc>=0.004166666666666667)e.vel+=((t-e.pos)*196-e.vel*15.4)*0.004166666666666667,e.pos+=e.vel*0.004166666666666667,e.acc-=0.004166666666666667}var Cn=(e,t)=>Math.abs(e.pos-t)<=0.001&&Math.abs(e.vel)<=0.001;function St(e,t){e.pos=t,e.vel=0,e.acc=0}var Ks={width:92,height:54,cx:41.5,cy:48,radius:40.5,ticks:25,stroke:2,inner:0.77,quarter:0.68,needle:0.71,tail:0.15,base:4,hub:4.8,orbit:0},zs={width:270,height:150,cx:135,cy:138,radius:117,ticks:61,stroke:2,inner:0.86,quarter:0.79,needle:0.77,tail:0.13,base:7,hub:8,orbit:9};function Kt(e){let t=e.ownerDocument.createElement("i");t.style.position="absolute",t.style.width="0",t.style.height="0",t.style.visibility="hidden",e.append(t);let r=(c,a)=>{t.style.color=`var(${c}, ${a})`,t.style.color=`color-mix(in srgb, var(${c}, ${a}), transparent 0%)`;let d=getComputedStyle(t).color,T=(d.match(/-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi)||[]).map(Number);if(T.length<3)return[128,128,128,1];let g=d.startsWith("color(srgb ")?255:1;return[T[0]*g,T[1]*g,T[2]*g,T[3]??1]},n=(c,a)=>{let d=Number(getComputedStyle(t).getPropertyValue(c));return Number.isFinite(d)?d:a},i={write:r("--g-write","#62d0ff"),read:r("--g-read","#ffb547"),tool:r("--g-tool","#b48cff"),land:r("--g-land","#79e3a3"),render:r("--g-render","#ff8fc7"),tick:r("--g-tick","rgba(128,128,128,.12)"),peak:r("--g-peak","#f2f2f3"),bg:r("--oc-bg","#08090a"),muted:r("--oc-muted","#888"),warning:r("--oc-warning","#fb0"),error:r("--oc-error","#f66"),arc:{write:r("--g-arc-write","var(--g-write)"),read:r("--g-arc-read","var(--g-read)"),tool:r("--g-arc-tool","var(--g-tool)"),land:r("--g-arc-land","var(--g-land)"),render:r("--g-arc-render","var(--g-render)")},litFloor:n("--g-lit-floor",0.45),bandTint:n("--g-band-tint",0.28)};return t.remove(),i}var Pe=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,Io=(e,t,r)=>[0,1,2].map((n)=>Math.round(e[n]+(t[n]-e[n])*r)),rt=(e)=>Math.max(0,Math.min(1,e)),js=(e)=>1-(1-e)**3,vn=(e)=>e<0.5?4*e**3:1-(-2*e+2)**3/2,wn=0.6,Ys=0.8,Wr=1.0166666666666666;function Kr(e,t,r){let n=e.getContext("2d"),i=Kt(t),c=r?zs:Ks,{width:a,height:d,cx:T,cy:g,radius:f,ticks:L}=c,U=L-1,_e=Array.from({length:L},(p,O)=>{let k=O/U,w=Math.PI+k*Math.PI,K=Math.cos(w),se=Math.sin(w),l=f*(O%(U/4)===0?c.quarter:c.inner);return{f:k,x1:T+K*l,y1:g+se*l,x2:T+K*f,y2:g+se*f}}),h="idle",V=0,re=0,me=!1,S=0,q=0,Z=0,Ee=50,F=50,C=Br(),oe=1/0,j=1/0,ie=1/0,Y=1/0,A=0,b=0,fe=[...i.arc.write],ye=0,de=0,Fe=0,J=new Float32Array(L),Be=new Float32Array(L),G=0,je="";function ne(){let p=Math.min(2,window.devicePixelRatio||1),O=Math.round(a*p),k=Math.round(d*p);if(e.width!==O||e.height!==k)e.width=O,e.height=k;n.setTransform(p,0,0,p,0,0)}function Ue(){if(!Number.isFinite(oe))return 0;return oe<0.36?vn(oe/0.36):oe<1?1-vn((oe-0.36)/0.64):0}let ae=(p)=>rt(p/Math.max(1,Ee));function Q(){if(h==="writing")return S/Math.max(1,Ee);if(h==="reading")return re+(pe()?Je():0);if(h==="render")return re;if(h==="idle")return Number.isFinite(j)?b:0;return 0}let _=()=>h==="idle"&&!P()&&q>0?1:0,v=()=>(h==="tool"||h==="chase-read")&&!be.matches,I=1800,Ne=250,ge=150,Ce=0.05,ue=0.35,pe=()=>h==="reading"&&me&&!be.matches&&!P(),ce=(p)=>{let O=p%(I+Ne);if(O>=I)return 1;let k=O/I;return k<0.5?2*k*k:1-(-2*k+2)**2/2},He=(p)=>{let O=p%(I+Ne);if(O<ge)return O/ge;if(O<=I)return 1;return 1-(O-I)/Ne},Ye=4,Je=()=>Math.min(Math.sin(Math.PI*rt(ce(G)))*(Ye/180),0.027777777777777776),he=250,ee=null,ve=!1,P=()=>Number.isFinite(ie),Se=()=>h==="reading"||h==="chase-read"?i.arc.read:h==="tool"?i.arc.tool:h==="render"?i.arc.render:h==="waiting"?i.warning:h==="failed"?i.error:i.arc.write,Le=()=>P()||h==="writing"||h==="reading"||h==="render"?1:0;function o(){if(P())return rt(C.pos);if(h==="reading"||h==="render")return re;return h==="writing"?rt(C.pos):0}function s(p){if(ee&&p-ee.ts>=he)ee=null;let O=o(),k=h==="waiting"||h==="failed",w=h==="tool"||h==="chase-read",K=pe(),se=K?ce(p):0,l=K?He(p):0,M=U/4,z=be.matches?M:p/1500%1*L,R=i.litFloor,y=i.bandTint,B=(te)=>O>0?rt((O-te)*U+1)*(R+(1-R)*Math.min(1,te/Math.max(O,0.01))**2):0;for(let te=0;te<L;te++){let Me=te/U,Oe=0;if(k)Oe=0.4;else if(w&&!P()){let Re=(z-te+L)%L;Oe=be.matches?Re<=M?1:0:Re<M?(1-Re/M)**1.3:Re>L-1?Re-(L-1):0}else if(K){let Re=(Me-se)/Ce;Oe=Math.max(y,Math.exp(-Re*Re)*l)}else if(ee){let Re=rt((p-ee.ts)/he),Qe=(Me-ee.at)/Ce;Oe=Math.max(B(Me),Math.max(y,Math.exp(-Qe*Qe))*(1-Re))}else if(O>0)Oe=B(Me);else if(me&&h==="reading")Oe=y;Be[te]=Oe}}let E=()=>{for(let O=0;O<L;O++)if(Math.abs(J[O]-Be[O])>0.004)return!0;let p=Se();return Math.abs(o()-de)>0.002||Math.abs(Le()-ye)>0.01||Math.abs(_()-Fe)>0.01||Math.abs(p[0]-fe[0])+Math.abs(p[1]-fe[1])+Math.abs(p[2]-fe[2])>2};function m(p){let O=Se(),k=Math.min(1,p*9);fe=xo(fe,O,k),ye+=(Le()-ye)*Math.min(1,p*8),Fe+=(_()-Fe)*Math.min(1,p*9);let w=o();de+=(w-de)*Math.min(1,p*(w<de?11:28));let K=pe()||ee?8:2.8;for(let se=0;se<L;se++)J[se]=Be[se]>=J[se]?J[se]+(Be[se]-J[se])*Math.min(1,p*30):Math.max(Be[se],J[se]-p*K);if(!E())N()}function N(){fe=[...Se()],ye=Le(),Fe=_(),de=o(),J.set(Be)}let W=()=>fe.map(Math.round);function le(){return Math.abs(C.vel)>0.001||Math.abs(Q()-C.pos)>0.001||Math.abs(V-re)>0.001||Number.isFinite(oe)||Number.isFinite(j)||P()||Number.isFinite(Y)||A>0||Ee!==F||v()||pe()||Boolean(ee)||E()}function Xe(p,O,k,w,K,se){if(k-O<=0.001)return;n.strokeStyle=Pe(w,K),n.lineWidth=se,n.beginPath(),n.arc(T,g,p,Math.PI*(1+O),Math.PI*(1+k)),n.stroke()}function xe(p,O,k,w,K){let se=Math.PI*(1+O);n.fillStyle=Pe(k,w),n.beginPath(),n.arc(T+Math.cos(se)*p,g+Math.sin(se)*p,K,0,7),n.fill()}function $t(p,O){n.strokeStyle=O,n.lineWidth=c.stroke,n.beginPath(),n.moveTo(p.x1,p.y1),n.lineTo(p.x2,p.y2),n.stroke()}function Tt(p,O,k,w){let K=f*(1-c.inner),se=c.orbit?10:2;n.lineCap="butt",Xe(f-K/2,p,O,k,0.07*w,K+se),Xe(f-K/2,p,O,k,0.11*w,K+2),n.lineCap="round"}function qt(p,O,k){let w=Math.PI+Math.max(-0.04,Math.min(1.03,p))*Math.PI,K=Math.cos(w),se=Math.sin(w),l=(M,z)=>[T+K*M-se*z,g+se*M+K*z];n.fillStyle=Pe(O,k),n.beginPath(),n.moveTo(...l(-f*c.tail,c.base*0.28)),n.lineTo(...l(0,c.base/2)),n.lineTo(...l(f*c.needle,0.6)),n.lineTo(...l(f*c.needle,-0.6)),n.lineTo(...l(0,-c.base/2)),n.lineTo(...l(-f*c.tail,-c.base*0.28)),n.closePath(),n.fill()}function Uo(p,O){let k=Math.max(-0.04,C.pos);qt(k,p,1),n.fillStyle=Pe(i.bg,1),n.strokeStyle=Pe(p,1),n.lineWidth=c.stroke,n.beginPath(),n.arc(T,g,c.hub,0,7),n.fill(),n.stroke(),n.fillStyle=Pe(O,1),n.beginPath(),n.arc(T,g,c.hub*0.36,0,7),n.fill()}function mt(){if(!r)return;let p=h==="reading"&&!me||h==="render"?"100%":h==="writing"||h==="idle"?String(F):"";if(r.textContent!==p)r.textContent=p,r.parentElement.dataset.active=String(Boolean(p))}function it(p){ne(),n.clearRect(0,0,a,d),n.lineCap="round",mt();let O=W(),k=(h==="tool"||h==="chase-read")&&!P(),w=f+c.orbit;if(c.orbit)Xe(w,0,1,i.tick,i.tick[3],2);if(de>0.004)Tt(0,de,O,1);if(pe()){let R=ce(p);Tt(Math.max(0,R-0.09),Math.min(1,R+0.09),O,ue/0.11*He(p))}else if(ee){let R=rt((p-ee.ts)/he);Tt(Math.max(0,ee.at-0.09),Math.min(1,ee.at+0.09),O,ue/0.11*(1-R))}if(k&&!be.matches){let R=Math.min(1,p/1500%1*L/U);if(Tt(Math.max(0,R-0.22),R,O,1),c.orbit)Xe(w,Math.max(0,R-0.22),R,O,0.9,2.5),xe(w,R,O,0.22,8),xe(w,R,O,1,3)}let K=o(),se=Io(O,i.peak,0.45);for(let R=0;R<L;R++){let y=_e[R];if($t(y,Pe(i.tick,i.tick[3])),J[R]>0.004){let B=!k&&K>0&&y.f<=K+1/U&&y.f>K-1/U;$t(y,Pe(B?se:O,J[R]))}}let l=Math.max(b,ae(q));if(A>0){let R=l*vn(Number.isFinite(j)?rt(j):1);Tt(0,R,i.arc.land,1.5*A);for(let y of _e){if(y.f>R+0.001)break;let B=Number.isFinite(j)&&R-y.f<2.5/U;$t(y,Pe(B?Io(i.arc.land,i.peak,0.65):i.arc.land,B?1:A))}if(c.orbit)Xe(w,0,R,i.arc.land,A,2.5)}let M=ae(q);if(Fe>0.004&&h==="idle"&&!P()&&q>0){if(!(Z>0&&Math.abs(M-ae(Z))*U<=2)){let y=Math.PI*(1+M),B=Math.cos(y),te=Math.sin(y),Me=c.orbit?w-5.5:f*c.inner-1,Oe=c.orbit?w+5.5:f+1;n.strokeStyle=Pe(i.arc.write,0.9*Fe),n.lineWidth=c.stroke,n.beginPath(),n.moveTo(T+B*Me,g+te*Me),n.lineTo(T+B*Oe,g+te*Oe),n.stroke()}}if(c.orbit){if(de>0.004&&K>0)Xe(w,0,de,O,0.9,2.5),xe(w,de,O,0.22,8),xe(w,de,O,1,3);else if(de>0.004)Xe(w,0,de,O,0.9-0.5*(1-ye),2.5);if(Z>0&&(h==="writing"||h==="idle")&&!P())xe(w,ae(Z),i.bg,1,4.5),xe(w,ae(Z),i.error,1,2.6)}else if(de>0.004&&K>0)xe(f,de,O,0.25,5);if(Number.isFinite(Y)){let R=Math.PI*(1+l),y=c.orbit?w:f,B=js(Y);n.strokeStyle=Pe(i.arc.land,0.8*(1-B)),n.lineWidth=1.5,n.beginPath(),n.arc(T+Math.cos(R)*y,g+Math.sin(R)*y,2+B*(c.orbit?16:6),0,7),n.stroke()}let z=Io(i.peak,i.bg,0.38);Uo(Io(z,i.peak,ye),ye>0.5?O:h==="idle"&&q>0?i.arc.write:i.muted)}function No(p){let O=h;h=p.phase,me=Boolean(p.indeterminate),V=Number.isFinite(p.share)?rt(p.share):0,S=Number.isFinite(p.speed)?Math.max(0,p.speed):0,q=Number.isFinite(p.lastSpeed)?Math.max(0,p.lastSpeed):0,Z=Number.isFinite(p.peak)?Math.max(0,p.peak):0;let k=Math.max(50,Z,q,h==="writing"?S:0);F=Math.ceil(k/50)*50;let w=pe();if(ve&&!w&&h==="reading"&&!me&&!P())ee={at:ce(G),ts:G};if(ve=w,h!==O&&(h==="reading"||h==="render"))re=0;if(p.still||be.matches){if(Ee=F,re=V,oe=j=Y=1/0,A=0,!P())St(C,Q())}else{if(h==="writing"&&O!=="writing")j=Y=1/0,A=0;if(h!=="writing")oe=1/0}if(s(G),(p.still||be.matches)&&!P())N();e.classList.toggle("dim",h==="dropped");let K=[h,V.toFixed(3),q,Z,F,be.matches,e.width].join("|");if(K!==je||le())je=K,it(G)}function Lo(){if(be.matches)return;j=0,Y=1/0,A=1,b=rt(C.pos)}function Zt(){if(be.matches||h==="dropped")return;ie=0,St(C,0),de=ye=0,J.fill(0),s(G),it(G)}function eo(p,O){G=O;let k=!1;if(Ee!==F){if(Ee+=(F-Ee)*Math.min(1,p*2.5),Math.abs(F-Ee)<=0.5)Ee=F;k=!0}if(re!==V){if(re+=(V-re)*Math.min(1,p*7),be.matches||Math.abs(V-re)<=0.001)re=V;k=!0}let w=Q();if(P()){ie+=p;let K=ie<wn?1:w;if(yn(C,K,p),C.pos>Wr){if(C.pos=Wr,C.vel>0)C.vel=0}if(ie>=wn+Ys||ie>=wn&&Cn(C,K))ie=1/0,St(C,Q());k=!0}else if(be.matches){if(C.pos!==w||C.vel!==0)St(C,w),k=!0}else if(Math.abs(C.vel)>0.001||Math.abs(w-C.pos)>0.001){if(yn(C,w,p),Cn(C,w))St(C,w);k=!0}else if(C.pos!==w||C.vel!==0)St(C,w),k=!0;if(Number.isFinite(oe)){if(oe+=p,oe>=1)oe=1/0;k=!0}if(Number.isFinite(j)){if(j+=p/0.55,j>=1)j=1/0,Y=0;k=!0}else if(A>0)A=Math.max(0,A-p*1.1),k=!0;if(Number.isFinite(Y)){if(Y+=p/0.7,Y>=1)Y=1/0;k=!0}if(v())k=!0;if(pe()||ee)k=!0;if(s(O),E())m(p),k=!0;if(k)it(O);return k}function to(){h="idle",me=!1,V=re=S=q=Z=0,ee=null,ve=!1,St(C,0),oe=j=ie=Y=1/0,A=0,Ee=F=50,je="",e.classList.remove("dim"),s(G),N(),it(G)}function oo(){i=Kt(t),je="",s(G),N(),it(G)}function Po(){oe=j=ie=Y=1/0,A=0,Ee=F,re=V,St(C,Q()),je="",s(G),N(),it(G)}return e.__gaugeDial=()=>({phase:h,pos:C.pos,vel:C.vel,target:Q(),ceiling:Ee,mark:Fe,markAt:ae(q),ig:Number.isFinite(oe)?oe:null,env:Ue(),lit:h==="writing"?rt(C.pos):null,colour:W(),bandAt:pe()?ce(G):null,dissolve:ee?rt((G-ee.ts)/he):null}),{set:No,frame:eo,busy:le,land:Lo,ignite:Zt,reset:to,retheme:oo,still:Po}}var tt=30,Js=3,Nt=2;function zr(e,t,r){let n=e.querySelector("canvas"),i=n.getContext("2d"),c=e.querySelector(".win"),a=Kt(r),d=Gr(),T=[30,300,3600],g=T[0],f=null,L=[],U=1,_e=0,h=0,V=null,re,me="idle",S="",q=!1,Z=null,Ee=0,F=!1,C=null,oe=1,j=8,ie=()=>(Z??A()).map(Math.round),Y=(_)=>C===null?1:Math.min(1,Math.max(0,(_-C)/1000)),A=()=>me==="reading"||me==="chase-read"?a.read:me==="tool"?a.tool:me==="render"?a.render:a.write;function b(){oe=Math.max(1,n.getBoundingClientRect().width),j=c.offsetWidth}function fe(){let _=Math.min(2,window.devicePixelRatio||1),v=Math.round(oe*_),I=Math.round(tt*_);if(n.width!==v||n.height!==I)n.width=v,n.height=I;return i.setTransform(_,0,0,_,0,0),oe}function ye(_){i.moveTo(_[0].x,_[0].y);for(let v of Hr(_))i.bezierCurveTo(v.c1x,v.c1y,v.c2x,v.c2y,v.x,v.y)}function de(_,v,I,Ne,ge,Ce,ue,pe,ce){if(i.clearRect(0,0,n.width,n.height),i.save(),ce<1)i.beginPath(),i.rect(0,0,_*(1-(1-ce)**3)+6,tt),i.clip();J(_,v,I,Ne,ge,Ce,ue,pe),i.restore()}function Fe(_){let v=i.createLinearGradient(0,0,_*0.35,0);v.addColorStop(0,"rgba(0,0,0,1)"),v.addColorStop(1,"rgba(0,0,0,0)"),i.globalCompositeOperation="destination-out",i.fillStyle=v,i.fillRect(0,0,_*0.35,tt),i.globalCompositeOperation="source-over"}function J(_,v,I,Ne,ge,Ce,ue,pe){for(let[P,Se]of Ce??[]){if(Se<=v||P>=v+I)continue;let Le=(Math.max(v,P)-v)*_/I,o=(Math.min(v+I,Se)-v)*_/I,s=Math.max(2,o-Le);if(i.fillStyle=Pe(a.read,0.7),i.beginPath(),i.roundRect)i.roundRect(Le,tt-2,s,2,1);else i.rect(Le,tt-2,s,2);i.fill()}if(ue||Ne.length<2){i.beginPath(),i.moveTo(0,tt-Nt),i.lineTo(_,tt-Nt),i.strokeStyle=ue?Pe(a.muted,0.8):Pe(ie(),0.45),i.lineWidth=1.4,i.lineCap="round",i.stroke(),Fe(_);return}let ce=ge.map((P)=>({x:(P.t-v)*_/I,y:tt-Nt-Math.min(1,Math.max(0,P.v))*(tt-Js-Nt)}));if(Ne[0].v===0&&ce[0].x>0.5)ce.unshift({x:0,y:tt-Nt});if(Ne.at(-1).v===0)ce.at(-1).y=tt-Nt;let He=i.createLinearGradient(0,0,0,tt);He.addColorStop(0,Pe(a.write,0.3)),He.addColorStop(1,Pe(a.write,0)),i.beginPath(),ye(ce),i.lineTo(ce.at(-1).x,tt),i.lineTo(ce[0].x,tt),i.closePath(),i.fillStyle=He,i.fill();let Ye=i.createLinearGradient(0,0,_,0),Je=[];for(let[P,Se]of Ce??[]){let Le=Math.max(v,P),o=Math.min(v+I,Se);if(o>Le)Je.push([(Le-v)*_/I,"read"],[(o-v)*_/I,"write"])}let he=f?.doing;if(he?.kind==="tool"||he?.kind==="compaction"){let P=Math.max(v,v+I-he.ms);if(v+I>P)Je.push([(P-v)*_/I,he.kind==="tool"?"tool":"read"],[_,"write"])}Je.sort((P,Se)=>P[0]-Se[0]);let ee="write",ve=(P,Se)=>Ye.addColorStop(Math.max(0,Math.min(1,P/_)),Pe(a[Se],0.25+0.75*Math.min(1,P/_)));ve(0,ee);for(let[P,Se]of Je){if(Se===ee)continue;ve(P,ee),ve(P,Se),ee=Se}if(ve(_,ee),i.beginPath(),ye(ce),i.strokeStyle=ue?Pe(a.muted,0.8):Ye,i.lineWidth=1.4,i.lineJoin="round",i.lineCap="round",i.stroke(),pe&&!ue){let P=ce.at(-1),Se=Math.min(P.x,_-4),Le=he?.kind==="tool"?a.tool:f?.gauge?.prompt||f?.gauge?.reading?a.read:f?.gauge?.render&&f?.status==="idle"?a.render:a.write;for(let[o,s]of[[5.5,0.22],[2.2,1]])i.fillStyle=Pe(Le,s),i.beginPath(),i.arc(Se,P.y,o,0,7),i.fill()}Fe(_)}let Be=()=>V===null&&!be.matches&&(f?.status==="streaming"||Boolean(f?.turn?.active));function G(_,v=!1){if(!f||e.disabled)return;let I=Be(),Ne=f.status==="streaming"&&g===30?0:200,ge=A();if(!Z||be.matches)Z=[...ge];else{let E=Math.min(0.3,Math.min(1,Math.max(0,_-Ee)/1000*9));Z=xo(Z,ge,E)}if(Ee=_,F=ge.some((E,m)=>Math.abs(E-Z[m])>2),!F)Z=[...ge];let Ce=be.matches?1:Y(_);if(Ce>=1)C=null;let ue=F||Ce<1;if(I&&!v&&!ue&&_-h<Ne)return;let pe=!I&&q;q=I;let ce=I?Math.min(1500,Math.max(0,_-_e)):0,He=g*1000,Ye=L.at(-1)?.t,Je=V!==null?V:I?f.generatedAt+ce:Ye&&f.generatedAt-Ye<He?Ye:f.generatedAt,he=Je-He,ee=Math.max(40,fe()-j-8),ve=L.filter((E)=>E.t>=he&&E.t<=Je),P=Math.max(1,...ve.map((E)=>E.v));U=I?Dr(U,[P],Math.min(200,_-h)):P,h=_;let Se=d(ve.map((E)=>({t:E.t,v:E.v/U})),_,!I),Le=!ve.some((E)=>E.v>0),o=f.gauge?.bands,s=[g,V??"",ee,n.width,n.height,me,Le,ve.length,ve[0]?.t??0,ve.at(-1)?.t??0,ve.at(-1)?.v??0,Math.round(U*10),o?.length??0,o?.at(-1)?.[1]??0,f?.doing?.kind??"",Math.round((f?.doing?.ms??0)/1000)].join("|");if(!v&&!I&&!pe&&!ue&&s===S)return;S=s,de(ee,he,He,ve,Se,o,Le,I,Ce)}function je(_,v,I,Ne=!1){let ge=performance.now();if(I)me=I;if(f!==_)_e=ge;f=_,re=v,b(),V=_?Wt(_.recording,_.generatedAt):null;let Ce=g===3600&&_?.seriesWide?.v?.length?"seriesWide":g>30?"seriesLong":"series";L=_?$r(_,_[Ce]?.v?.length?Ce:"series"):[];let ue=g===30?re.clock30:g===300?re.clock5:re.clock60;c.textContent=V===null?ue:`${ue} · ${re.ended}`,e.setAttribute("aria-label",`${re.clockAria}: ${c.textContent}`),e.title=V===null?c.textContent:`${c.textContent} · ${new Date(V).toLocaleString()}`,G(ge,Ne)}function ne(){g=T[0],U=1,f=null,me="idle",S="",q=!1,Z=null,F=!1,C=null,d([],0),i.clearRect(0,0,n.width,n.height)}function Ue(){a=Kt(r),S="",Z=null,G(performance.now(),!0)}e.addEventListener("click",()=>{g=T[(T.indexOf(g)+1)%T.length],U=1,d([],0),je(f,re,void 0,!0),t?.()});function ae(){if(be.matches||!f)return;C=performance.now(),G(C)}function Q(){return Be()||F||C!==null}return{update:je,paint:G,reset:ne,retheme:Ue,reveal:ae,animating:Q,get seconds(){return g}}}function Lt(e){let t=Number(e)||0;if(t>=1e9)return`${(t/1e9).toFixed(t>=10000000000?0:1)}B`;if(t>=1e6)return`${(t/1e6).toFixed(t>=1e8?0:1)}M`;if(t>=1e4){let r=Math.round(t/1000);return r>=1000?`${(t/1e6).toFixed(1)}M`:`${r}k`}if(t>=1000)return`${(t/1000).toFixed(1)}k`;return String(Math.round(t))}function Pt(e,t=0){let n=((Number(e)||0)*100).toFixed(t);if(t>0)n=n.replace(/\.?0+$/,"");return`${n}%`}function jr(e){let t=Number(e)||0;if(t<=0)return"—";if(t<1000)return`${Math.round(t)} ms`;return`${(t/1000).toFixed(t<1e4?1:0)} s`}function Un(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`$${e.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}`;return`$${e.toFixed(Math.abs(e)>=10?2:4)}`}function Yr(e){let t=Number(e);if(!Number.isFinite(t)||t<1000)return"";let r=Math.floor(t/1000);if(r<60)return`${r}s`;let n=Math.floor(r/60);if(n<60)return`${n}m ${String(r%60).padStart(2,"0")}s`;return`${Math.floor(n/60)}h ${String(n%60).padStart(2,"0")}m`}var Jr=`.totals-grid {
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
`;var Qr=[{key:"input",label:"In",share:"prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included, and their share of the prompt"},{key:"output",label:"Out",share:"generated",hint:"tokens written in the answers, subagents included, and their share of the generated tokens"},{key:"reasoning",label:"Think",share:"generated",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}];function qr(e){let t=e.getRootNode();(t.head??t).append(Te("style","",Jr));let r=new Map;e.textContent="";for(let n of Qr){let i=Te("div",["cell",n.top?"cell-top":""].filter(Boolean).join(" ")),c=Te("span","cell-label",n.label),a=Te("span","cell-value","0"),d=Te("i","cell-share","");a.append(d),i.append(c,a),i.title=n.hint,e.append(i),r.set(n.key,{value:a,share:d})}return r}var Nn=new WeakMap;function Zr(e,t,r=!1){qs(e,t);for(let{value:n}of e.values()){let i=n.textContent;if(r&&Nn.has(n)&&Nn.get(n)!==i)n.animate([{opacity:0.45,transform:"translateY(.3em)"},{opacity:1,transform:"none"}],{duration:520,easing:"cubic-bezier(.16, 1, .3, 1)"});Nn.set(n,i)}}function qs(e,t){let r=t.totals??{},n=r.prompt||0,i=r.generated||0;for(let c of Qr){let a=e.get(c.key);if(!a)continue;if(!t.totals){a.value.firstChild.textContent="—",a.share.textContent="";continue}let d=r[c.key]??0;if(c.key==="ttft"){a.value.firstChild.textContent=t.live?.ttftMs>0?jr(t.live.ttftMs):"—",a.share.textContent="";continue}if(c.key==="cacheHitRate"){a.value.firstChild.textContent=n>0?Pt(d,0):"—",a.share.textContent="";continue}if(a.value.firstChild.textContent=Lt(d),c.key==="cacheRead"){a.share.textContent=r.cacheWrite>0?`write ${Lt(r.cacheWrite)}`:"";continue}let T=c.share==="prompt"?n:c.share==="generated"?i:0;a.share.textContent=T>0?Pt(d/T,1):""}}var es=24;function os(e){let t=Number(e?.total)||0,r=Number(e?.cache)||0,n=Number(e?.processed)||0,i=Number(e?.timeMs)||0,c=t-r;if(!(c>0))return{share:1,leftMs:null};let a=Math.min(c,Math.max(0,n-r)),d=a/c,T=a>0&&i>0&&d<1?(c-a)*i/a:null;return{share:d,leftMs:T}}var ts=(e,t)=>t?`${e} · ${t}`:e,Zs=(e)=>e.length>es?`${e.slice(0,es-1)}…`:e;function Ln(e,t){if(!e)return null;let r=Yr(e.ms);if(e.kind==="compaction")return ts(t.compactingNow,r);if(e.kind==="tool"){let n=typeof e.name==="string"&&e.name?Zs(e.name):"";return ts(n?`${t.runningTool} ${n}`:t.toolRunning,r)}return null}var ns=(e)=>{let t=e.trim();if(!t)return"";let n=(t.split(":")[0]??"").toLowerCase();return n.endsWith("-gguf")?n.slice(0,-5):n},rs=(e,t)=>{let r=ns(e),n=ns(t);if(!r||!n)return!1;if(r===n)return!0;return r.endsWith(`/${n}`)||n.endsWith(`/${r}`)};var zt=["read","wait","write","tool"],At=(e,t)=>t==="read"?e.readMs:t==="wait"?e.waitMs:t==="write"?e.writeMs:e.toolMs,ss=(e)=>{let t=null;for(let r of zt)if(At(e,r)>0&&(t===null||At(e,r)>At(e,t)))t=r;return t},is=(e)=>{let t=e;if(!t||typeof t!=="object")return null;if(![t.totalMs,t.readMs,t.waitMs,t.writeMs,t.toolMs].every((i)=>typeof i==="number"&&Number.isFinite(i)&&i>=0))return null;let n=t;if(n.totalMs<=0||Math.abs(n.readMs+n.waitMs+n.writeMs+n.toolMs-n.totalMs)>1)return null;return n};var st="—",jt=(e)=>Number.isFinite(e)?e===0?"0":e.toFixed(e>=100?0:1):st,Pn=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:st,ko=(e)=>`${100*Math.max(0,Math.min(1,e||0))}%`,Gt=(e)=>{if(!Number.isFinite(e))return st;let t=Math.round(e/1000);if(t<60)return`${e<1e4?(e/1000).toFixed(1):t}s`;if(t<3600)return`${Math.floor(t/60)}m${t%60?` ${t%60}s`:""}`;return`${Math.floor(t/3600)}h ${t%3600/60}m`},ze=(e,t)=>{if(e.textContent!==t)e.textContent=t};function as(e,{onWindow:t,totals:r=!1,expandedClock:n}={}){if(n)e.dataset.dial="large";let i=e.attachShadow({mode:"open"}),c=Te("div");c.id="root",c.innerHTML=`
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
    <div class="fold"><div class="fold-in"><div class="rows" id="facts" role="group"></div></div></div>`,i.append(Te("style","",`${Lr}
${Nr}`),c);let a=(l)=>c.querySelector(l),d=a(".hero"),T=a(".value"),g=a(".unit"),f=a(".state"),L=a(".sparkrow"),U=a(".receipt"),_e=a(".fold"),h=Kr(a(".dial"),c,a(".dial-limit")),V=zr(L,t,c),re=a(".rows"),me=new Map,S=Ut.en,q=!1,Z=null,Ee=!0,F=null,C="",oe="",j=null,ie=null,Y=null,A=null,b=0,fe=null,ye=!1,de=null,Fe=500,J=null,Be=0,G=0,je=0,ne=!1,Ue=()=>!Ee&&!document.hidden&&!be.matches;function ae(l=!1){let M=document.documentElement?.dataset?.ocTheme??"";if(!l&&(e.dataset.ocTheme??"")===M)return;e.dataset.ocTheme=M,h.retheme(),V.retheme()}new MutationObserver(()=>ae()).observe(document.documentElement,{attributes:!0,attributeFilter:["data-oc-theme"]});function Q(){let l=F?.gauge?.mac,M=l?.pressure==="warning"||l?.pressure==="critical",z=0,R=q;d.setAttribute("aria-expanded",String(q));for(let[y,B]of me){let te=q;if(y==="memory"){if(te=F?.gauge?.macSupported!==!1&&(q||M),te&&!q)R=!0}if(y==="tree")te=q&&F?.subagents?.running>0;if(!te&&Z===y)Z=null;let Me=te&&Z===y;if(_(B,te),B.row.inert=!te,te)B.row.style.setProperty("--i",String(z++));B.row.classList.toggle("open",Me),B.button.setAttribute("aria-expanded",String(Me)),B.detail.inert=!Me}c.dataset.fold=R?"open":"closed"}function _(l,M){if(M)l.leaving?.cancel(),l.leaving=null,l.row.hidden=!1;else if(!l.row.hidden&&!l.leaving){if(!Ue()){l.row.hidden=!0;return}l.leaving=l.row.animate([{opacity:1,transform:"none"},{opacity:0,transform:"translateY(-5px)"}],{duration:260,easing:kn,fill:"forwards"}),l.leaving.onfinish=()=>{l.row.hidden=!0,l.leaving?.cancel(),l.leaving=null}}}d.addEventListener("click",()=>{if(q=!q,!q)Z=null;if(Q(),F)qt(F,Boolean(Wt(F.recording,F.generatedAt)))});function v(l){let M=Te("div","row");M.dataset.fact=l,M.innerHTML=`<button type="button" class="line" aria-expanded="false" aria-controls="detail-${l}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${l}"></div></div>`;let z=M.querySelector("button"),R={row:M,button:z,label:M.querySelector(".k"),value:M.querySelector(".v"),detail:M.querySelector(".in")};return z.addEventListener("click",()=>{Z=Z===l?null:l,Q()}),me.set(l,R),re.append(M),R}function I(l){let M=Te("div","item"),z=Te("span","k"),R=Te("span","v");return M.append(z,R),l.append(M),(y,B,te=!1)=>{M.hidden=te,ze(z,S[y]),ze(R,B)}}function Ne(l,M){let z=Te("div","meters"),R=Array.from({length:M},()=>{let y=Te("div","meter"),B=Te("i","fill");return y.append(B),z.append(y),B});return l.append(z),R}let ge=v("reply"),Ce=v("tree"),ue=v("model"),pe=v("memory"),ce=Te("div","segs"),He=Te("div","sub"),Ye=zt.map((l)=>Te("i",`seg ${l}`));ce.append(...Ye),ge.detail.append(ce,He);let Je=I(ge.detail),he=I(ge.detail),ee=I(ge.detail),ve=I(ge.detail),P=I(ue.detail),Se=I(ue.detail),Le=I(ue.detail),[o,s]=Ne(ue.detail,2),E=I(ue.detail),m=Te("div","sub id");ue.detail.append(m);let N=r?Te("div","totals-grid"):null;if(N)N.setAttribute("role","group"),_e.after(N);let W=N&&qr(N),[le]=Ne(pe.detail,1),Xe=I(pe.detail),xe=I(pe.detail),$t=I(pe.detail),Tt="";function qt(l,M){let z=l?.gauge,R=z?.lastTurn,y=is(R?.split),B=In(l),te=R?.askMs>=1000?R.askMs:0,Me=y?ss(y):null,Oe=te>0&&(!Me||te>At(y,Me));ze(ge.label,S.took);let Re=y?Gt(y.totalMs+(Oe?te:0)):st,Qe=Number.isSafeInteger(R?.tokens)&&R.tokens>0?R.tokens:null;ze(ge.value,q&&Qe!==null?`${Re} · ${Qe.toLocaleString(e.lang==="zh"?"zh-CN":"en-US")} ${S.tokens}`:Re);let xt=zt.filter((De)=>y&&At(y,De)>=50).map((De)=>`${Gt(At(y,De))} ${S[De]}`);if(te)xt.push(`${Gt(te)} ${S.askYou}`);ze(He,xt.join(" · ")),ce.hidden=!y,Ye.forEach((De,ut)=>{De.style.width=ko(y?At(y,zt[ut])/y.totalMs:0)});let at=!M&&!B&&R?.endedAt&&R.endedAt!==de&&ye;if(at)h.land();if(at&&Ue())Y?.cancel(),Y=ce.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});let ct=y?[`${S.took} <b>${Re}</b>`,Qe!==null?`<b>${Qe.toLocaleString(e.lang==="zh"?"zh-CN":"en-US")}</b> ${S.tokens}`:""].filter(Boolean).join(" · "):"";No(B||q?"":ct,Boolean(at)),de=R?.endedAt,ye=B,Je("mostly",Oe?S.askYou:Me?S[Me]:st);let no=R?.tokensPerSecond;he("speed",Number.isFinite(no)?`${jt(no)} ${S.unit} · ${R.source==="estimate"?S.estimated:S.measured}`:st),ee("firstWord",Gt(B?l.live?.ttftMs:R?.ttftMs??l?.live?.ttftMs));let pt=z?.engineTps,gt=l?.live?.lastStep?.tps;ve(pt>0?"engineSpeed":"lastStep",`${jt(pt>0?pt:gt)} ${S.unit}`,!(pt>0||gt>0));let _t=z?.chatModel,lt=z?.model,we=l?.cost;ze(ue.label,S.model),ze(ue.value,_t?.name||st),ze(m,_t?.id||"");let We=[_t&&lt&&rs(_t.id,lt.id)?S.thisModel:lt?.name,lt?.quant].filter(Boolean).join(" · ");ue.button.title=[_t?.id,lt&&`${S.engineHolds}: ${We}`].filter(Boolean).join(" · "),E("engineHolds",We||st),P("cost",Un(we?.billed?.total));let $e=we?.mode==="api"&&Number.isFinite(we.total)&&(we.coverage>0||!we.lowerBound);Se("listValue",$e?`${we.lowerBound?"≥ ":""}${Un(we.total)}`:l?.totals?.steps?S.noPrice:st);let nt=l?.live?.lastStep,Mt=nt&&nt.total-nt.tokens+nt.cacheRead+nt.cacheWrite,It=Mt>0?nt.cacheRead/Mt:null,dt=l?.totals?.prompt>0?l.totals.cacheHitRate:null;if(Le("cacheHit",dt===null?st:`${It===null?st:Pt(It,0)} ${S.step} · ${Pt(dt,0)} ${S.total}`),o.style.width=ko(It),s.style.width=ko(dt),N){if(N.hidden=!l?.totals,!N.hidden)Zr(W,l,Ue())}let Ve=z?.mac;ze(pe.label,S.memory);let Go=["warning","critical"].includes(Ve?.pressure);ze(pe.value,`${Pn(Ve?.usedBytes)}${Go?` · ${S[Ve.pressure]}`:""}`),pe.row.classList.toggle("warning",Ve?.pressure==="warning"),pe.row.classList.toggle("critical",Ve?.pressure==="critical"),Xe("totalMemory",Pn(Ve?.totalBytes)),xe("swap",Pn(Ve?.swapUsedBytes)),$t("pressure",S[Ve?.pressure]??st),le.style.width=ko(Ve?.totalBytes>0?Ve.usedBytes/Ve.totalBytes:0);let kt=l?.subagents?.active??[];ze(Ce.label,S.tree),ze(Ce.value,String(l?.subagents?.running??0));let Ht=kt.map((De,ut)=>[De.title||`${S.subagent} ${ut+1}`,`${jt(De.tps)} ${S.unit}`,Number.isFinite(De.generated)&&`${Lt(De.generated)} ${S.tokens}`].filter(Boolean).join(" · "));if(l?.subagents?.running>kt.length)Ht.push(`+${l.subagents.running-kt.length}`);let Xt=JSON.stringify(Ht);if(Xt!==Tt)Tt=Xt,Ce.detail.replaceChildren(...Ht.map((De)=>Te("div","sub",De)));return Q(),Boolean(at)}let Uo=U.querySelector(".receipt-in"),mt=0;function it(){clearTimeout(mt),mt=0,A=null,U.hidden=!0,U.removeAttribute("data-open"),U.dataset.body=""}function No(l,M){if(l){if(U.dataset.body!==l)U.dataset.body=l,Uo.innerHTML=l;let z=Boolean(A);if(clearTimeout(mt),mt=0,A=null,!U.hidden&&!z)return;if(U.hidden=!1,U.removeAttribute("data-open"),U.getBoundingClientRect(),Ue()&&M)mt=setTimeout(()=>U.setAttribute("data-open",""),320);else U.setAttribute("data-open","")}else if(!U.hidden&&!A){if(!Ue()){it();return}U.removeAttribute("data-open"),A=!0,mt=setTimeout(it,340)}}function Lo(l,M){if(f.title=M||"",M)f.hidden=!1,f.removeAttribute("aria-hidden"),ze(f,M);if(oe===l&&(M&&j===f||!M&&!j))return;let z=j;if(oe=l,ie?.cancel(),ie=null,!M){if(j=null,z===f&&Ue())f.setAttribute("aria-hidden","true"),ie=f.animate([{opacity:1},{opacity:0}],{duration:200,easing:kn}),ie.onfinish=()=>{if(!j)f.hidden=!0,ze(f,""),ie=null};else f.hidden=!0,ze(f,"");return}if(j=f,Ue())ie=Mo(f)}function Zt(l){if(fe=null,document.hidden)return;let M=Math.min(0.05,Math.max(0,(l-b)/1000)),z=h.frame(M,l);if(b=l,V.paint(l),Ue()&&(z||!L.hidden&&!L.disabled&&to()))fe=requestAnimationFrame(Zt)}let eo=0,to=()=>performance.now()<eo;function oo(l,M){let z=Number(l)<Number(T.textContent);Fr(T,l,{move:Ue(),direction:z?-1:1,all:M,stagger:M?55:0}),Be=performance.now()}function Po(){if(G=0,J===null)return;let l=J;J=null,oo(l,!1)}function p(l,M=""){if(l!==F)je=performance.now();F=l,C=M;let z=Boolean(Wt(l?.recording,l?.generatedAt)),R=l?.status,y=l?.gauge,B=l?.live?.lastStep,te=R==="idle",Me=R?.startsWith("waiting-"),Oe=!Me&&y?.prompt?.total>0?y.prompt:null,Re=te&&!Oe?y?.render:null,Qe=l?.doing??null,xt=!Me&&Qe?.kind==="compaction",at=Oe?os(Oe):null,ct=!Me&&!Oe?l?.gauge?.reading??null:null,no=(l?.generatedAt??Date.now())+Math.min(1500,performance.now()-je),pt=y?.engineTps??B?.tps,gt=Pr(l?.stream,S),_t=y?.lastTurn?.tokensPerSecond,lt=!In(l)&&!Oe&&!ct&&!xt&&!gt&&Number.isFinite(_t),we=R,Ge="",We=null;if(!l)we="notice",Ge=M||S.connecting;else if(gt&&!Oe&&!Re)we="connection",Ge=gt;else if(Me)Ge=R==="waiting-question"?S.waitingQuestion:S.waitingPermission;else if(xt)we="compaction",We=at?at.share:null,Ge=Ln(We===null?{...Qe,ms:null}:Qe,S);else if(Oe){if(we=Oe.kind,We=at.share,Ge=we==="compaction"?S.compacting:S.reading,at.leftMs!==null)Ge+=` · ${Gt(at.leftMs)} ${S.left}`}else if(ct){if(we="reading",We=Number.isFinite(ct.share)?ct.share:null,Ge=S.reading,ct.newTokens>0)Ge+=` · ${Lt(ct.newTokens)} ${S.newTokens}`}else if(Qe?.kind==="tool")we="tool",Ge=Ln({...Qe,ms:null},S);else if(R==="tool")Ge=S.toolRunning;else if(R==="failed")Ge=S.failed;else if(Re){we="render";let ut=Re.step;if(ut?.max>0)We=ut.value/ut.max;Ge=[ut?`${S.render} ${ut.value} / ${ut.max}`:S.render,Re.state!=="queued"&&Re.startedAt&&Gt(l.generatedAt-Re.startedAt),Re.queued>0&&`${Re.queued} ${S.queued}`].filter(Boolean).join(" · ")}else if(te&&lt)Ge=B&&!Number.isFinite(pt)?S.tooShort:S.lastReply;else if(R==="streaming"&&Number.isFinite(l?.live?.tps)&&l.live.tps>0)Ge=S.write;else if(Number.isFinite(pt)){if(!n?.open)Ge=`${S.lastStep} ${jt(pt)} ${S.unit}`}else if(te)if(B)Ge=S.tooShort;else Ge=y?.lastTurn||l.totals?.steps?S.lastReply:S.noReplyYet;Lo(we,Ge);let $e=!l?"idle":gt?"dropped":Me?"waiting":xt?We!==null?"reading":"chase-read":Oe?"reading":we==="reading"?"reading":we==="tool"?"tool":R==="failed"?"failed":we==="render"?"render":R==="streaming"?"writing":"idle",nt=$e==="writing",Mt=!gt&&Number.isFinite(l?.live?.tps)?Math.max(0,l.live.tps):null,It=lt?_t:nt||Mt===null?Mt:0,dt=jt(It),Ve=`${S.unit}${lt?` ${S.avg}`:nt?` ${S.now}`:""}`;g.hidden=It===null;let Go=nt||$e==="reading"||$e==="tool"||$e==="compaction"||$e==="chase-read"||$e==="render";if(T.classList.toggle("stale",!Go),c.dataset.phase=$e,($e==="reading"||$e==="render")&&We!==null)dt=String(Math.round(We*100)),Ve="%",g.hidden=!1,T.classList.remove("stale");let kt=we==="compaction"&&We===null||$e==="tool"?Qe?.ms:$e==="reading"&&We===null&&ct?no-ct.since:null;if(Number.isFinite(kt))dt=String(Math.max(0,Math.floor(kt/1000))),Ve="s",g.hidden=!1;h.set({phase:$e,share:We,indeterminate:$e==="reading"&&We===null,speed:nt?Mt:0,peak:l?.rates?.peak,lastSpeed:lt?_t:pt,still:Ee||z});let Ht=l&&(l.series?.v?.length||B||y?.lastTurn||nt),Xt=Boolean(Ht)&&!n?.open;L.hidden=!Xt,L.disabled=!Xt,V.update(l,S,$e);let De=qt(l,z);if($e==="writing"&&!De&&Ue()&&dt!==T.textContent){if(J=dt,G===0)G=setTimeout(Po,Math.max(0,Be+Fe-performance.now()))}else if(clearTimeout(G),G=0,J=null,dt!==T.textContent||De)oo(dt,De&&Ue());if(g.textContent!==Ve){if(g.textContent=Ve,Ue())Mo(g,{distance:4,duration:360})}if(l&&Ee)c.getBoundingClientRect(),c.removeAttribute("data-still"),Ee=!1;if(l&&!ne&&!document.hidden)ne=!0,O();return eo=l?.series?.v?.length&&V.animating()?performance.now()+1500:0,k(),De}function O(){if(be.matches)return;h.ignite(),V.reveal(),[...N?.children??[]].forEach((l,M)=>Mo(l,{delay:180+M*45,duration:620}))}function k(){if(fe!==null||!Ue())return;if(!h.busy()&&(L.hidden||L.disabled||!to()))return;b=performance.now(),fe=requestAnimationFrame(Zt)}document.addEventListener("visibilitychange",()=>{if(!document.hidden)k()});function w(){if(fe!==null)cancelAnimationFrame(fe);fe=null,Ee=!0,c.setAttribute("data-still","");for(let l of[ie,Y])l?.cancel();ie=Y=null,Z=j=de=null,oe="",q=ye=!1,clearTimeout(G),G=0,J=null,it();for(let l of me.values())l.leaving?.cancel(),l.leaving=null;h.reset(),V.reset(),p(null)}function K(l){S=l.locale?.toLowerCase().startsWith("zh")?Ut.zh:Ut.en,e.lang=S===Ut.zh?"zh":"en",e.dataset.pointer=l.device?.pointer??"",d.title=S.facts,re.setAttribute("aria-label",S.facts),N?.setAttribute("aria-label",S.sessionTotals),ae(!0),p(F,C)}be.addEventListener("change",()=>{if(be.matches){for(let l of[ie,Y])l?.cancel();ie=null,f.hidden=j!==f,h.still()}p(F,C)});let se=-1;return new ResizeObserver(()=>{if(e.clientWidth===se)return;se=e.clientWidth,requestAnimationFrame(()=>p(F,C))}).observe(e),n?.addEventListener("toggle",()=>p(F,C)),ae(),w(),{render:p,reset:w,configure:K,get seconds(){return V.seconds}}}var wo=fn(),vo=document.querySelector("#root"),Dt=as(vo,{totals:!0,onWindow:Dn}),Qt=null,Gn="",Yt=0,cs,Jt=0,yo=0,Co=!1,ls="Open a chat to read its usage.";new ResizeObserver(()=>{let e=Math.max(24,Math.ceil(vo.getBoundingClientRect().height)+2);if(!Co||e===yo)return;yo=e,wo.setHeight(e).catch(()=>{if(e===yo)yo=0})}).observe(vo);async function ds(e){if(e!==Yt||!Qt||document.hidden)return;try{let t=await wo.serviceRequest({method:"GET",path:"/state",query:{session:Qt,model:Gn,surface:"status",window:String(Dt.seconds)}});if(e!==Yt)return;let r=JSON.parse(t.body);if(!r.ok)throw Error(r.error||"Gauge cannot read this session.");Dt.render(r),Jt=0}catch(t){if(e!==Yt)return;Jt++;let r=t instanceof x&&["NO_SERVICE","NOT_GRANTED","DISABLED"].includes(t.code);Dt.render(null,r?"Allow the local service in Settings → Extensions.":t.message||"Gauge could not read this session.")}if(e===Yt)cs=setTimeout(()=>void ds(e),Jt?Math.min(5000,500*2**Jt):500)}function Dn(){clearTimeout(cs),ds(++Yt)}function us(e){let t=e?.id??null,r=typeof e?.model==="string"?e.model:"";if(Qt===t&&r===Gn&&Co)return;if(!Co||Qt!==t)Dt.reset(),Jt=0;if(Co=!0,Qt=t,Gn=r,!t)Dt.render(null,ls);Dn()}wo.onReady((e)=>{hn(e,document.documentElement),Dt.configure(e),ls=vo.lang==="zh"?"打开会话以查看用量。":"Open a chat to read its usage.",us(e.session)});wo.onSession(us);document.addEventListener("visibilitychange",Dn);})();
