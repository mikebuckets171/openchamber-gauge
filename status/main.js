(()=>{var g="openchamber.sdk",R=1;var no=`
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
`;function nn(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let r=new WeakMap;e.addEventListener("scroll",(s)=>{let c=s.target===e?t:s.target;if(!(c instanceof Element))return;if(!c.hasAttribute("data-oc-scrolling"))c.setAttribute("data-oc-scrolling","");let l=r.get(c);if(l!==void 0)clearTimeout(l);r.set(c,setTimeout(()=>{r.delete(c),c.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Ir=`(${nn.toString()})(document);`;var ro=128,so=65536;var Mt=128;var yt=65536;var io=8000,ao=192000,co=120000;var rn=(e)=>{let t=[],r=0,s=0;return{push:(c)=>{t.push(c),s+=c.length;while(s-r>e&&t.length>1){let l=t.shift();s-=l?.length??0,r=0}},pull:(c)=>{let l=0;while(l<c.length&&t.length>0){let a=t[0],p=Math.min(c.length-l,a.length-r);if(c.set(a.subarray(r,r+p),l),l+=p,r+=p,r>=a.length)t.shift(),s-=a.length,r=0}c.fill(0,l)},clear:()=>{t.length=0,r=0,s=0},get size(){return s-r}}};var ln=/^[a-z][a-z0-9-]{0,39}$/;var sn=(e)=>Object(e)===e&&!Array.isArray(e),lo=(e,t)=>Object.keys(e).every((r)=>t.includes(r)),an=(e)=>String(e)===e&&e.length>=1&&e.length<=60,cn=(e)=>String(e)===e&&e.length>=1&&e.length<=80,dn=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let r of e){if(!sn(r)||!ln.test(r.id)||!an(r.label))return!1;if(r.disabled!==void 0&&r.disabled!==!0&&r.disabled!==!1)return!1;if(t.has(r.id))return!1;if(t.add(r.id),r.kind==="button"){if(!lo(r,["kind","id","label","disabled"]))return!1;continue}if(r.kind!=="select"||!lo(r,["kind","id","label","value","options","disabled"]))return!1;if(!cn(r.value)||!Array.isArray(r.options)||r.options.length<1||r.options.length>16)return!1;let s=new Set;for(let c of r.options){if(!sn(c)||!lo(c,["value","label"])||!cn(c.value)||!an(c.label)||s.has(c.value))return!1;s.add(c.value)}if(!s.has(r.value))return!1}return!0};var un=["{id}","{segment}","{segments+}"];var Es=new Set(un);var pn=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var ms=new Set(pn);var Ct=20000000,vt=256;var uo=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,_n=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let r=0;r<e.bytes.byteLength;r+=1)if(e.bytes[r]!==t.bytes[r])return!1;return!0};var En=/^[A-Za-z0-9_-]{1,80}$/;var Tn=["left","right","top","bottom"];var Sn=(e,t=0,r={remaining:16000})=>{if(--r.remaining<0||t>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let c of s)if(!Sn(c,t+1,r))return!1;return!0},po=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(po);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(po)}return String(e)===e||Number.isFinite(e)},_o=(e)=>{try{if(String(e.id)!==e.id||!En.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Tn.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Sn(e.data)||!po(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var fn=/^[0-9a-f]{7,64}$/i,hn=(e)=>fn.test(e),Eo=255,mn=(e,t,r)=>({openSurface:(s,c)=>e({channel:g,v:R,type:"open-surface",id:t(),payload:c===void 0?{surfaceId:s}:{surfaceId:s,options:c}}),openCommit:(s)=>hn(s)?e({channel:g,v:R,type:"open-commit",id:t(),payload:{sha:s}}):r("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:s})=>{let c=s.trim();if(!c||c.length>Eo)return r(`Base must contain 1 to ${Eo} characters.`);return e({channel:g,v:R,type:"open-walkthrough",id:t(),payload:{base:c}})}});var So=2000;var On=["file","directory","other","missing"],fo=(e)=>Boolean(e&&"sessionId"in e),ho=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Ut=500,wt=32000,gn=16000,Rn=128,xn=200,Nt=2000,bn=16000,In=80,kn=200,Mn=16000;var yn=2000;var mo=20000,Lt=1024,Pt=2000000;var Gt=64000,Dt=8000,Ao=4000;var Oo=960000;var Cn=999,vn=1e4,Et=500,Un=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],wn=["stopped","starting","ready","failed"],Pr=new Set(Un),Nn=(e)=>Pr.has(e),Ln=(e)=>e&&Nn(e)?e:"HOST_REJECTED",nt=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(nt);if(Object(e)===e)return Object.values(e).every(nt);return!1},Pn=(e)=>nt(e)&&JSON.stringify(e).length<=Mn,An=(e)=>e?.trim().slice(0,kn)??"",ze=(e)=>{let t=e.id.trim().slice(0,Rn),r=e.title.trim().slice(0,xn),s=e.url.trim().slice(0,Nt),c=e.text?.trim().slice(0,bn),l=e.author?.trim().slice(0,In),a=e.kind==="pull"?"pull":"issue",p={providerId:e.providerId.trim(),id:t,title:r||t,url:s,kind:a};if(c)p.text=c;if(l)p.author=l;if(a==="pull"){let d=An(e.branches?.head),x=An(e.branches?.base);if(d&&x)p.branches={head:d,base:x}}if(Pn(e.data))p.data=e.data;return p},go=(e)=>{let t=ze(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},Ro=(e)=>{let t={text:e.text.trim().slice(0,gn)};if(e.send)t.send=!0;return t},xo=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(Cn,Math.max(0,Math.round(e)))},bo=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(vn,Math.max(0,Math.ceil(e)))};var rt=(e)=>e.length>0&&e.length<=Lt&&!e.includes("\x00")&&!e.includes("\\");var $t=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>yn)return!1;return!e.split("/").some((r)=>r==="."||r==="..")},Gr=new Set(wn),Io=(e)=>Boolean(e&&"status"in e&&Gr.has(String(e.status))&&!("body"in e)),Ht=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),ko=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Mo=(e)=>Boolean(e&&"written"in e&&e.written===!0),yo=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Dr=new Set(On),Co=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Dr.has(String(e.kind))&&Number.isFinite(e.size)),vo=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),$r=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),Hr=(e)=>Object(e)===e?e:null,To=(e)=>String(e)===e&&e.length>0,Xr=(e)=>{if(!To(e.id))return null;if(e.ok===!0){let t={channel:g,v:R,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&To(e.error))return{channel:g,v:R,type:"result",id:e.id,ok:!1,error:e.error,code:Ln(To(e.code)?e.code:void 0)};return null},Uo=(e)=>{let t=Hr(e);if(!t||t.channel!==g||t.v!==R)return null;if(t.type==="result")return Xr(t);if(!$r.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var Gn=(e,t,r,s)=>{let c={channel:g,v:R},l=(p)=>p!==void 0&&(!p.trim()||p.length>1024),a=()=>r("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(p)=>{if(l(p.sessionId))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(p.sessionId!==void 0&&!s())return a();return e({...c,type:"session-link",id:t(),payload:{...ze(p),sessionId:p.sessionId}})},sessionUnlink:({url:p,sessionId:d})=>{if(l(d))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!s())return a();let x=p.trim().slice(0,Nt);if(!x)return r("BAD_PATH","A link URL is required.");return e({...c,type:"session-unlink",id:t(),payload:{url:x,sessionId:d}})}}};var Dn=(e)=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let r=String(t.mime),s=String(t.dataUrl),c=t.background===null?null:String(t.background);return r===t.mime&&r.length>0&&s===t.dataUrl&&s.startsWith("data:")&&(c===null||c===t.background)}if(t.kind==="symbol"){let r=String(t.symbol),s=t.color===null?null:String(t.color);return r===t.symbol&&r.length>0&&(s===null||s===t.color)}return!1};var $n=(e,t,r,s)=>{let c={channel:g,v:R},l=async(a)=>{if(a.kind!=="projects")r(a.projectId);let p=await e({...c,type:"workspace-read",id:t(),payload:a});if(!p||!("kind"in p)||!("state"in p)||p.kind!==a.kind)return s("Host did not return workspace data.");return p};return{listProjects:async()=>{let a=await l({kind:"projects"});if(a.kind!=="projects")return s("Expected projects.");return a},getProjectIcon:async(a)=>{r(a);let p=await e({...c,type:"project-icon",id:t(),payload:{projectId:a}});if(!Dn(p))return s("Host did not return a project icon.");return p},listWorktrees:async(a)=>{let p=await l({kind:"worktrees",projectId:a});if(p.kind!=="worktrees")return s("Expected worktrees.");return p},listSessions:async(a)=>{let p=await l({kind:"sessions",projectId:a});if(p.kind!=="sessions")return s("Expected sessions.");return p}}};var Hn=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),Vr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class f extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var Xn=()=>Promise.reject(new f("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Xt=()=>Promise.reject(new f("BAD_PATH",`File path must be 1 to ${Lt} characters without NUL or backslash.`)),Vt=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new f("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},m=(e)=>(e.value+=1,`oc-${e.value}`),wo=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new f("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let r=e.acceptSource??((o)=>o===t.parent),s=e.requestTimeoutMs??mo,c=new Set,l=new Set,a=new Set,p=new Set,d=new Set,x=new Set,U=new Set,L=new Set,O=new Set,q=new Set,te=new Set,Z=new Set,re=[],ke=null,se=null,Oe=new Set,P=new Set,me=null,E=null,ee=!1,Y=new Map,ie=new Map,J=new Map,Q=!1,h={value:0},S=null,G=null,_e=!1,oe=!1,ne=null,y=null,we=(o)=>{if(!o)return null;return{sessionId:o.id,phase:o.busy?"started":"completed"}},N=(o)=>{t.parent.postMessage(o,"*")},Me=()=>{if(Q||t.parent===t||Z.size===0||S?.features?.lateGenerateResults!==!0)return;N({channel:g,v:R,type:"generate-late-listen"})},A=(o,n)=>{for(let _ of o)try{_(n)}catch(T){console.error(T)}},Ee=(o)=>{if(!(o instanceof MessageEvent))return;if(!r(o.source))return;let n=Uo(o.data);if(!n)return;if(n.type==="workspace"){let T=ie.get(n.payload.subscriptionId);if(T)A([T],n.payload.snapshot);return}if(n.type==="shells"){let T=J.get(n.payload.subscriptionId);if(T)A([T],n.payload.snapshot);return}if(n.type==="microphone-audio"){y?.queue.push(n.payload.samples);return}if(n.type==="microphone-ended"){let T=y;if(!T)return;y=null,T.release(),A(T.endedListeners,n.payload.reason);return}if(n.type==="ready"){if(S=n.payload,G=we(n.payload.session),A(c,n.payload),A(l,n.payload.directory),A(a,n.payload.session),G)A(p,G);if(A(d,n.payload.connection),A(x,n.payload.settings),A(U,n.payload.item),n.payload.block)A(L,n.payload.block);Me();return}if(n.type==="service-event"){A(O,n.payload);return}if(n.type==="generate-late"){if(Z.size===0)re.push(n.payload);else A(Z,n.payload);return}if(n.type==="directory"){if(S)S={...S,directory:n.payload.directory};A(l,n.payload.directory);return}if(n.type==="session"){if(S)S={...S,session:n.payload.session};if(!n.payload.session)G=null;else if(G?.sessionId!==n.payload.session.id)G=we(n.payload.session);A(a,n.payload.session);return}if(n.type==="session-lifecycle"){G=n.payload,A(p,n.payload);return}if(n.type==="connection"){if(S)S={...S,connection:n.payload.connection};A(d,n.payload.connection);return}if(n.type==="settings"){if(S)S={...S,settings:n.payload.settings};A(x,n.payload.settings);return}if(n.type==="item"){if(S)S={...S,item:n.payload.item};A(U,n.payload.item);let T=o.ports[0];T?.postMessage(null),T?.close();return}if(n.type==="status-control-event"){A(q,n.payload);return}if(n.type==="popover-closed"){A(te,n.payload);return}if(n.type==="action"){let T=(v)=>{if(!Q)N({channel:g,v:R,type:"action-result",id:n.id,payload:v})},C=se;if(!C){T({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>C(n.payload)).then(()=>T({ok:!0}),(v)=>{let D=(v instanceof Error?v.message:String(v)).trim();T({ok:!1,error:(D||"Action failed.").slice(0,Et)})});return}if(n.type==="file-open"){let T=n.payload;if(E&&_n(E,T))return;E=T,A(Oe,n.payload);return}if(n.type==="file-saved"){A(P,n.payload.version);return}if(n.type==="file-snapshot"){let T=(D)=>{if(!Q)N({channel:g,v:R,type:"file-snapshot-result",id:n.id,payload:D})},C=(D)=>T({error:(D.trim()||"Could not read the edited file.").slice(0,Et)}),v=me;if(!v){C("This extension does not edit files.");return}Promise.resolve().then(()=>v(n.payload.purpose)).then((D)=>{if(uo(D)>Ct){C(`The file is over ${Ct} ${"bytes"in D?"bytes":"characters"}.`);return}if(D.version.length>vt){C(`The snapshot version is over ${vt} characters.`);return}T({snapshot:"bytes"in D?{bytes:D.bytes,version:D.version}:{content:D.content,version:D.version}})},(D)=>C(D instanceof Error?D.message:String(D)));return}if(n.type==="resolve"){let T=(v)=>{N({channel:g,v:R,type:"resolve-result",id:n.id,payload:v})},C=ke;if(!C){T({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>C(n.payload)).then((v)=>T({item:v?ze(v):null}),(v)=>{let D=(v instanceof Error?v.message:String(v)).trim();T({error:(D||"Command failed.").slice(0,Et)})});return}let _=Y.get(n.id);if(!_)return;if(clearTimeout(_.timer),Y.delete(n.id),n.ok){_.resolve(n.payload);return}_.reject(new f(n.code,n.error))};t.addEventListener("message",Ee),N({channel:g,v:R,type:"hello"});let z=(o,n=s)=>{if(Q||t.parent===t)return Promise.reject(new f("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((_,T)=>{let C=setTimeout(()=>{Y.delete(o.id),T(new f("HOST_TIMEOUT","Host did not answer in time."))},n);Y.set(o.id,{resolve:_,reject:T,timer:C}),N(o)})},H=(o)=>z(o).then(()=>{return}),M={channel:g,v:R},Ze=(o)=>{if(!Q&&t.parent!==t)N(o)},ye=()=>Ze({...M,type:"file-save"}),Fe=()=>{if(!Q&&t.parent!==t)N({...M,type:"microphone-close",id:m(h)})},ge=async()=>{if(y)throw new f("HOST_REJECTED","The microphone is already open in this frame.");if(S?.features?.microphone!==!0)throw new f("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let o=globalThis.AudioContext;if(typeof o!=="function")throw new f("UNSUPPORTED","This frame has no Web Audio.");let n=new o;if(n.sampleRate<io||n.sampleRate>ao)throw n.close().catch(()=>{return}),new f("UNSUPPORTED",`Audio at ${n.sampleRate} Hz is not supported.`);let _=n.state==="suspended"?n.resume().catch(()=>{return}):void 0,T=rn(Math.round(n.sampleRate/4)),C=n.createScriptProcessor(1024,1,1);C.onaudioprocess=(ae)=>T.pull(ae.outputBuffer.getChannelData(0));let v=n.createMediaStreamDestination();C.connect(v);let D=new Set,De={queue:T,endedListeners:D,release:()=>{C.onaudioprocess=null,C.disconnect(),T.clear();for(let ae of v.stream.getTracks())ae.stop();n.close().catch(()=>{return})}};y=De;try{let ae=await z({...M,type:"microphone-open",id:m(h),payload:{sampleRate:n.sampleRate}},co);if(!ae||!("opened"in ae)||ae.opened!==!0)throw new f("HOST_REJECTED","Host did not open the microphone.");if(await _,y!==De)throw new f("DISCONNECTED","The microphone closed while it was opening.")}catch(ae){if(y===De)y=null;throw De.release(),Fe(),ae}return{stream:v.stream,close:()=>{if(y!==De)return;y=null,De.release(),Fe()},onEnded:(ae)=>(D.add(ae),()=>{D.delete(ae)})}},Re=(o)=>{if(!Hn(o)||!Vr(o))return;o.preventDefault(),ye()},Be=(o)=>{if(!Hn(o)||o.key!=="Escape"||S?.surface!=="popover"||!S.popover)return;o.preventDefault(),bt(S.popover.id,"escape").catch(()=>{return})},We=()=>{let o=S?.surface==="popover"?S.popover:void 0;if(!o)return;let n=_e||oe;if(ne===n)return;ne=n,It(o.id,n).catch(()=>{return})},Ke=()=>{if(S?.surface!=="popover"||_e)return;_e=!0,We()},gt=(o)=>{if(S?.surface!=="popover"||o.relatedTarget!==null||!_e)return;_e=!1,We()},Rt=()=>{if(S?.surface!=="popover"||oe)return;oe=!0,We()},xt=()=>{if(S?.surface!=="popover"||!oe)return;oe=!1,We()},Te=(o,n=1024)=>{if(!o.trim()||o.length>n)throw new f("HOST_REJECTED",`Identity must contain 1 to ${n} characters.`)},ut=async(o,n)=>{if(o.kind!=="projects")Te(o.projectId);let _=m(h);ie.set(_,n);try{await H({...M,type:"workspace-subscribe",id:m(h),payload:{subscriptionId:_,query:o}})}catch(T){if(ie.delete(_),!Q)N({...M,type:"workspace-unsubscribe",id:m(h),payload:{subscriptionId:_}});throw T}return()=>{if(!ie.delete(_)||Q)return;N({...M,type:"workspace-unsubscribe",id:m(h),payload:{subscriptionId:_}})}},Zt=async(o,n)=>{if(o.kind==="session")Te(o.sessionId);if(o.kind==="project")Te(o.projectId);let _=m(h);J.set(_,n);try{await H({...M,type:"shells-subscribe",id:m(h),payload:{subscriptionId:_,scope:o}})}catch(T){if(J.delete(_),!Q)N({...M,type:"shells-unsubscribe",id:m(h),payload:{subscriptionId:_}});throw T}return()=>{if(!J.delete(_)||Q)return;N({...M,type:"shells-unsubscribe",id:m(h),payload:{subscriptionId:_}})}},et=async(o)=>{if("key"in o&&(o.key.length===0||o.key.length>ro))throw new f("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(o.op==="set"&&!nt(o.value))throw new f("HOST_REJECTED","Storage values must be JSON.");if(o.op==="set"&&new TextEncoder().encode(JSON.stringify(o.value)).length>so)throw new f("HOST_REJECTED","Storage value exceeds 64 KiB.");if(o.scope==="device"&&S?.features?.deviceStorage!==!0)throw new f("UNSUPPORTED","This host does not support device storage.");let n=await z({...M,type:"storage",id:m(h),payload:o});if(!n||!("storage"in n)||n.op!==o.op)throw new f("HOST_REJECTED","Host did not return storage data.");return n},bt=(o,n)=>S?.features?.popovers!==!0&&!(S?.surface==="popover"&&S.popover?.id===o)?Promise.reject(new f("UNSUPPORTED","This host does not support popovers.")):H({...M,type:"popover-close",id:m(h),payload:n?{id:o,reason:n}:{id:o}}),It=(o,n)=>S?.features?.popovers!==!0&&!(S?.surface==="popover"&&S.popover?.id===o)?Promise.reject(new f("UNSUPPORTED","This host does not support popovers.")):H({...M,type:"popover-anchor",id:m(h),payload:{id:o,active:n}});return t.addEventListener("keydown",Be,!0),t.addEventListener("pointerover",Ke),t.addEventListener("pointermove",Ke),t.addEventListener("pointerout",gt),t.addEventListener("focus",Rt),t.addEventListener("blur",xt),{onAction:(o)=>(se=o,()=>{if(se===o)se=null}),...$n(z,()=>m(h),Te,(o)=>Promise.reject(new f("HOST_REJECTED",o))),onProjects:(o)=>ut({kind:"projects"},(n)=>{if(n.kind==="projects")o(n)}),onWorktrees:(o,n)=>ut({kind:"worktrees",projectId:o},(_)=>{if(_.kind==="worktrees")n(_)}),onSessions:(o,n)=>ut({kind:"sessions",projectId:o},(_)=>{if(_.kind==="sessions")n(_)}),onRunningShells:(o,n)=>Zt(o,n),readShellOutput:async(o,n)=>{Te(o,Mt);let _=n?.cursor;if(_!==void 0&&(!Number.isInteger(_)||_<0))throw new f("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let T=n?.tailBytes;if(T!==void 0&&(!Number.isInteger(T)||T<1||T>yt))throw new f("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${yt}.`);let v=await z({...M,type:"shell-output",id:m(h),payload:{shellId:o,cursor:_,tailBytes:T}});if(!v||typeof v.output!=="string"||!Number.isFinite(v.cursor))throw new f("HOST_REJECTED","Host did not return shell output.");return v},stopShell:async(o)=>{if(Te(o,Mt),(await z({...M,type:"shell-stop",id:m(h),payload:{shellId:o}}))?.stopped!==!0)throw new f("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(o,n)=>{Te(o),await H({...M,type:"open-session",id:m(h),payload:{sessionId:o,messageId:n?.messageId}})},storage:{get:async(o,n)=>{let _=Vt(n),T={op:"get",key:o};if(_)T.scope=_;let C=await et(T);return C.op==="get"&&C.found?C.value:void 0},set:async(o,n,_)=>{let T=Vt(_),C={op:"set",key:o,value:n};if(T)C.scope=T;await et(C)},delete:async(o,n)=>{let _=Vt(n),T={op:"delete",key:o};if(_)T.scope=_;await et(T)},keys:async(o)=>{let n=Vt(o),_={op:"keys"};if(n)_.scope=n;let T=await et(_);if(T.op!=="keys")throw new f("HOST_REJECTED","Expected storage keys.");return T.keys}},onReady:(o)=>{if(c.add(o),S)o(S);return()=>{c.delete(o)}},onDirectory:(o)=>{if(l.add(o),S)o(S.directory);return()=>{l.delete(o)}},onSession:(o)=>{if(a.add(o),S)o(S.session);return()=>{a.delete(o)}},onSessionLifecycle:(o)=>{if(p.add(o),G)o(G);return()=>{p.delete(o)}},onConnection:(o)=>{if(d.add(o),S)o(S.connection);return()=>{d.delete(o)}},onSettings:(o)=>{if(x.add(o),S)o(S.settings);return()=>{x.delete(o)}},onItem:(o)=>{if(U.add(o),S)o(S.item);return()=>{U.delete(o)}},onBlock:(o)=>{if(L.add(o),S?.block)o(S.block);return()=>{L.delete(o)}},onServiceEvent:(o)=>(O.add(o),()=>{O.delete(o)}),onStatusControl:(o)=>(q.add(o),()=>{q.delete(o)}),onPopoverClosed:(o)=>(te.add(o),()=>{te.delete(o)}),setStatusControls:(o)=>{if(S?.features?.statusControls!==!0)return Promise.reject(new f("UNSUPPORTED","This host does not support status controls."));if(!dn(o))return Promise.reject(new f("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return H({...M,type:"status-controls",id:m(h),payload:{controls:o}})},openPopover:(o)=>{if(S?.features?.popovers!==!0)return Promise.reject(new f("UNSUPPORTED","This host does not support popovers."));if(!_o(o))return Promise.reject(new f("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return H({...M,type:"popover-open",id:m(h),payload:o})},closePopover:bt,setPopoverAnchorActive:It,onResolve:(o)=>(ke=o,()=>{if(ke===o)ke=null}),toast:(o)=>{let n=o.message.trim();if(!n||n.length>Ut)return Promise.reject(new f("HOST_REJECTED",`Toast message must contain 1 to ${Ut} characters.`));if(o.copy&&o.copy!==!0&&(!o.copy.text.length||o.copy.text.length>wt))return Promise.reject(new f("HOST_REJECTED",`Toast copy text must contain 1 to ${wt} characters.`));return H({channel:g,v:R,type:"toast",id:m(h),payload:{...o,message:n}})},openUrl:(o)=>H({channel:g,v:R,type:"open-url",id:m(h),payload:{url:o}}),...mn(H,()=>m(h),(o)=>Promise.reject(new f("HOST_REJECTED",o))),answerBlock:(o)=>H({channel:g,v:R,type:"block-answer",id:m(h),payload:{text:o.trim().slice(0,So)}}),writeClipboard:(o)=>H({channel:g,v:R,type:"clipboard-write",id:m(h),payload:{text:o}}),compose:(o)=>H({channel:g,v:R,type:"compose",id:m(h),payload:o}),attach:(o)=>H({channel:g,v:R,type:"attach",id:m(h),payload:ze(o)}),startSession:async(o)=>{if(o.projectId!==void 0)Te(o.projectId);let n=o.worktree;if(n&&n!==!0)if(n.kind==="existing")Te(n.directory);else{if(n.name!==void 0)Te(n.name,200);if(n.baseBranch!==void 0)Te(n.baseBranch,200)}let _=await z({channel:g,v:R,type:"start-session",id:m(h),payload:go(o)},e.requestTimeoutMs??180000);if(!fo(_))throw new f("HOST_REJECTED","Host did not return a session.");return _},prompt:(o)=>z({channel:g,v:R,type:"prompt",id:m(h),payload:Ro(o)}).then((n)=>{if(!ho(n))throw new f("HOST_REJECTED","Host did not return a prompt result.");return n}),...Gn(H,()=>m(h),(o,n)=>Promise.reject(new f(o,n)),()=>S?.features?.sessionLinks===!0),close:()=>H({channel:g,v:R,type:"close",id:m(h)}),oauthStart:()=>H({channel:g,v:R,type:"oauth-start",id:m(h)}),oauthDisconnect:()=>H({channel:g,v:R,type:"oauth-disconnect",id:m(h)}),request:(o)=>($t(o.path)?z({channel:g,v:R,type:"request",id:m(h),payload:o}):Xn()).then((n)=>{if(!Ht(n))throw new f("HOST_REJECTED","Host request result was empty.");return n}),serviceRequest:(o)=>($t(o.path)?z({channel:g,v:R,type:"service-request",id:m(h),payload:o}):Xn()).then((n)=>{if(!Ht(n))throw new f("HOST_REJECTED","Host service request result was empty.");return n}),serviceStatus:()=>z({channel:g,v:R,type:"service-status",id:m(h)}).then((o)=>{if(!Io(o))throw new f("HOST_REJECTED","Host did not return service status.");return o}),readFile:(o)=>(rt(o)?z({channel:g,v:R,type:"file-read",id:m(h),payload:{path:o}}):Xt()).then((n)=>{if(!ko(n))throw new f("HOST_REJECTED","Host did not return file content.");return n}),writeFile:(o,n)=>{if(!rt(o))return Xt();if(n.length>Pt)return Promise.reject(new f("FILE_TOO_LARGE",`Content is over ${Pt} characters.`));return z({channel:g,v:R,type:"file-write",id:m(h),payload:{path:o,content:n}}).then((_)=>{if(!Mo(_))throw new f("HOST_REJECTED","Host did not confirm the write.");return _})},listDir:(o)=>(rt(o)?z({channel:g,v:R,type:"file-list",id:m(h),payload:{path:o}}):Xt()).then((n)=>{if(!yo(n))throw new f("HOST_REJECTED","Host did not return directory entries.");return n}),stat:(o)=>(rt(o)?z({channel:g,v:R,type:"file-stat",id:m(h),payload:{path:o}}):Xt()).then((n)=>{if(!Co(n))throw new f("HOST_REJECTED","Host did not return file status.");return n}),generate:(o)=>{let n=o.prompt.trim(),_=o.system?.trim();if(n.length===0||n.length>Gt)return Promise.reject(new f("HOST_REJECTED",`Prompt must be 1 to ${Gt} characters.`));if(_!==void 0&&(_.length===0||_.length>Dt))return Promise.reject(new f("HOST_REJECTED",`System prompt must be 1 to ${Dt} characters.`));let T=o.maxOutputTokens===void 0?void 0:Math.min(Ao,Math.max(1,Math.floor(o.maxOutputTokens)));if(T!==void 0&&!Number.isFinite(T))return Promise.reject(new f("HOST_REJECTED","maxOutputTokens must be a number."));let C={prompt:n};if(_!==void 0)C.system=_;if(T!==void 0)C.maxOutputTokens=T;return z({channel:g,v:R,type:"generate",id:m(h),payload:C},e.requestTimeoutMs??Oo).then((v)=>{if(!vo(v))throw new f("HOST_REJECTED","Host did not return generated text.");return v})},onLateGenerateResult:(o)=>{Z.add(o);for(let n of re.splice(0))A([o],n);return Me(),()=>{Z.delete(o)}},openMicrophone:ge,setBadge:(o)=>H({channel:g,v:R,type:"badge",id:m(h),payload:{count:xo(o)}}),setHeight:(o)=>H({channel:g,v:R,type:"resize",id:m(h),payload:{height:bo(o)}}),onFileOpen:(o)=>{if(Oe.add(o),!ee)ee=!0,t.addEventListener("keydown",Re,!0);if(E)o(E);return()=>{Oe.delete(o)}},onFileSnapshot:(o)=>(me=o,()=>{if(me===o)me=null}),onFileSaved:(o)=>(P.add(o),()=>{P.delete(o)}),reportFileChange:(o)=>Ze({...M,type:"file-change",payload:{dirty:o.dirty,edited:o.edited}}),requestFileSave:ye,reportFileUnsupported:()=>Ze({...M,type:"file-unsupported"}),dispose:()=>{for(let o of ie.keys())N({...M,type:"workspace-unsubscribe",id:m(h),payload:{subscriptionId:o}});ie.clear();for(let o of J.keys())N({...M,type:"shells-unsubscribe",id:m(h),payload:{subscriptionId:o}});if(J.clear(),y)Fe(),y.release(),y=null;if(Q=!0,ke=null,se=null,me=null,Oe.clear(),P.clear(),ee)t.removeEventListener("keydown",Re,!0);t.removeEventListener("message",Ee),t.removeEventListener("keydown",Be,!0),t.removeEventListener("pointerover",Ke),t.removeEventListener("pointermove",Ke),t.removeEventListener("pointerout",gt),t.removeEventListener("focus",Rt),t.removeEventListener("blur",xt);for(let o of Y.values())clearTimeout(o.timer),o.reject(new f("HOST_UNAVAILABLE","Host client was disposed."));Y.clear(),c.clear(),l.clear(),a.clear(),p.clear(),d.clear(),x.clear(),U.clear(),L.clear(),O.clear(),q.clear(),te.clear(),Z.clear(),re.length=0}}};var Vn=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var zs=new Set(Vn);var Fn=["none","agent","user"];var Js=new Set(Fn);var Fr=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Br=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Bn=(e,t)=>{t.style.colorScheme=e.mode;for(let[r,s]of Fr)t.style.setProperty(r,e.tokens[s]);for(let[r,s,c]of Br){let l=e.tokens[c]??"";t.style.setProperty(r,l),t.style.setProperty(s,l)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},No=(e,t)=>{if(Bn(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var Wr={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},X=(e,t)=>`var(--${e}, var(--oc-${Wr[e]}, ${t}))`,Pe=X("surface-background","transparent"),Bt=X("surface-elevated","transparent"),st=X("surface-elevated-foreground","inherit"),he=X("surface-foreground","inherit"),F=X("surface-muted-foreground","gray"),Kr=X("surface-muted","transparent"),Ye=X("interactive-border","currentColor"),de=X("interactive-hover","transparent"),Je=X("interactive-active","transparent"),Lo=X("interactive-selection","transparent"),Po=X("interactive-selection-foreground","inherit"),Le=X("primary","currentColor"),Go=X("primary-text","inherit"),Do=X("error-text","inherit"),jr=X("font-sans","inherit"),$o=X("font-mono","monospace"),zn=X("radius","9px"),Ho=`calc(${zn} - 2px)`,Wn=`calc(${zn} - 4px)`,B=(e,t,r="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${r})`,Kn=`background-image: linear-gradient(${de}, ${de});`,Xo=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,Vo="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",jn="box-shadow: var(--oc-sdk-lit);",Fo=`inset 0 0.5px 0 0 ${B(he,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,zr=`
:root {
  --oc-sdk-edge: ${B(he,16)};
  --oc-sdk-field-bg: ${Bt};
  --oc-sdk-raised-bg: ${Pe};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${B(he,14)};
  --oc-sdk-field-bg: ${B(Pe,50,Bt)};
  --oc-sdk-raised-bg: ${Bt};
  --oc-sdk-field-lift: ${Fo};
  --oc-sdk-raised-lift: ${Fo};
  --oc-sdk-lit: ${Fo};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Ft=(e)=>{let t=X(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${X(`${e}-text`,"inherit")}; }`},i=(e)=>`calc(${e}rem / 14)`,Yr=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${i(8)}; height: ${i(32)}; padding: 0 ${i(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${i(6)}; height: ${i(28)}; padding: 0 ${i(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${i(4)}; height: ${i(24)}; padding: 0 ${i(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${i(14)}; height: ${i(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${i(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${i(32)}; padding: 0 ${i(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${i(8)} ${i(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${i(34)}; padding-right: ${i(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${i(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${i(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${i(24)}; height: ${i(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${i(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${i(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${i(28)}; padding: 0 ${i(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${i(2)}; min-width: ${i(160)}; max-width: calc(100vw - ${i(16)}); max-height: min(${i(320)}, calc(100vh - ${i(16)})); overflow: auto; padding: ${i(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${i(2)} ${i(2)} ${i(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${i(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${i(8)}; width: 100%; padding: ${i(6)} ${i(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${i(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${i(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${i(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${i(14)}; height: ${i(14)}; margin-top: ${i(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${i(36)}; height: ${i(20)}; --oc-sdk-thumb-travel: ${i(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${i(2)}; left: ${i(2)}; width: ${i(16)}; height: ${i(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${i(2)}; padding: ${i(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${i(6)}; height: ${i(28)}; padding: 0 ${i(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${i(1)} ${i(6)}; font-size: ${i(11)}; font-weight: 500; line-height: ${i(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${i(8)}; width: 100%; padding: ${i(6)} ${i(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${i(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${i(16)} ${i(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${i(4)}; padding: ${i(40)} ${i(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${i(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${i(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${i(16)}; height: ${i(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${i(12)}; height: ${i(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${i(12)}; padding: ${i(8)} ${i(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${i(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${i(8)}; width: 100%; margin: ${i(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${i(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${i(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${i(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${i(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${i(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${i(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${i(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${i(36)}; height: ${i(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${i(44)}; }
  .oc-sdk-check { min-height: ${i(36)}; padding: ${i(8)} 0; }
}
`,Yn=`${zr}
.oc-sdk { color: ${he}; font-family: ${jr}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Kn} }
.oc-sdk-mono { font-family: ${$o}; }
.oc-sdk-muted { color: ${F}; }
${Ft("success")}${Ft("warning")}${Ft("error")}${Ft("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${Le}; --oc-sdk-tone-text: ${Go}; }

.oc-sdk-btn { border-radius: ${Ho}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Wn}; }
.oc-sdk-btn[data-variant="default"] { color: ${Go}; background: ${B(Le,10,Pe)}; border-color: ${B(Le,12)}; ${jn} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${B(Le,16,Pe)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${B(Le,22,Pe)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Kr}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${Je}, ${Je}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${st}; ${Vo} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${Je}, ${Je}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${de}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${Je}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${X("status-error","red")}; color: ${Do}; background: ${B("var(--oc-sdk-tone)",7,Pe)}; border-color: ${B("var(--oc-sdk-tone)",12)}; ${jn} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${B("var(--oc-sdk-tone)",9,Pe)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${B("var(--oc-sdk-tone)",11,Pe)}; box-shadow: none; }

.oc-sdk-field-note { color: ${F}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Do}; }
.oc-sdk-input { border-radius: ${Ho}; background: var(--oc-sdk-field-bg); color: ${st}; ${Xo("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${F}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Xo(B(he,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Xo(X("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${$o}; }

.oc-sdk-search-icon { color: ${F}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${Le}; }
.oc-sdk-search-clear { border-radius: ${Wn}; color: ${F}; }
.oc-sdk-search-clear:hover { background: ${de}; color: ${he}; }

.oc-sdk-trigger { border-radius: ${Ho}; background: var(--oc-sdk-raised-bg); color: ${st}; ${Vo} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${Je}, ${Je}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${F}; }
.oc-sdk-trigger-chevron { color: ${F}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${st}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Bt}; background-clip: padding-box; color: ${st}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${de}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Lo}; color: ${Po}; }
.oc-sdk-option-check { color: ${he}; }
.oc-sdk-option[data-destructive="true"] { color: ${Do}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${B(X("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${F}; }
.oc-sdk-popup-empty { color: ${F}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Ye}; border-radius: 4px; color: ${he}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${B(he,60,Ye)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Ye}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${Pe}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${Le}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Kn} }
.oc-sdk-check-desc { color: ${F}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${B(he,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${F}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${he}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Po}; background: ${Lo}; border-color: ${Ye}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${st}; background: var(--oc-sdk-raised-bg); ${Vo} }
.oc-sdk-tab-count { color: ${F}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${B(he,6)}; color: ${F}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${B("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${de}; }
.oc-sdk-row[aria-selected="true"] { background: ${Lo}; color: ${Po}; }
.oc-sdk-row-lead { font-family: ${$o}; color: ${F}; }
.oc-sdk-row-sub { color: ${F}; }
.oc-sdk-row-meta { color: ${F}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${F}; }

.oc-sdk-empty-body { color: ${F}; }

.oc-sdk-spinner { color: ${F}; }
.oc-sdk-spinner-ring { border-color: ${Ye}; border-top-color: ${Le}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${B("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${F}; }

.oc-sdk-separator { color: ${F}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${B(Ye,40)}; }

.oc-sdk-progress-label { color: ${F}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${B(he,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${Le}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${X("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${X("success-text","inherit")}; }

.oc-sdk-text a { color: ${Go}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${B(Ye,60)}; }
`,ce=`
${no}
${Yr}
${Yn}`;var Jn=`/* One motion rule: whatever appears, leaves or changes eases at this speed. */
:host {
  color-scheme: light dark;
  --t: .2s;
  --e: cubic-bezier(.2, .7, .2, 1);
}
* { box-sizing: border-box; }
[hidden]:not(.row, .rule) { display: none !important; }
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

/* The speed stays anchored. Tapping anywhere on the line opens the Gauge facts. */
.hero {
  position: relative;
  display: flex;
  align-items: center;
  gap: .375rem;
  width: 100%;
  height: var(--speed-row, 2rem);
  margin: 0;
  padding: 0;
  padding-inline-end: 1.25rem;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;
  transition: opacity .12s ease;
}
/* A press dims the line it lands on: the answer a finger gets to a tap. */
.hero:active, .line:active { opacity: .6; }
.hero:focus-visible { outline: 1px solid var(--oc-focus, #6af); outline-offset: -1px; border-radius: .25rem; }
.measure { display: inline-flex; align-items: baseline; gap: .25rem; flex: none; }
.hero .chev { position: absolute; inset: 0 0 0 auto; margin-block: auto; }
.hero[aria-expanded="true"] .chev::before { transform: translateY(-.0625rem) rotate(135deg); }
.dot {
  display: inline-block;
  width: .4375rem;
  height: .4375rem;
  border-radius: 50%;
  background: var(--oc-primary, #888);
  /* The waiting ring grows out of nothing: with no colour of its own, its
     border would start as the text colour and flash before it settled. */
  border: 1px solid transparent;
  align-self: center;
  flex: none;
  transition: background-color var(--t) ease, border-color var(--t) ease, opacity var(--t) ease;
}
/* Steady: the curve and the number already move while a reply is written. */
.dot.live { background: var(--oc-primary, #888); }
.dot.wait { background: transparent; border: 1px solid var(--oc-primary, #888); }
/* Colour means tokens are arriving. Idle gets a quiet dot. */
.dot.idle { background: var(--oc-muted, #888); opacity: .55; }
.value {
  /* A little larger than the panel's other values, so the speed still leads. */
  font-size: var(--speed-size, 1.4286rem);
  font-weight: 600;
  letter-spacing: -.02em;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  transition: color var(--t) ease;
}
.value.stale { color: var(--oc-muted, #888); }
.unit { color: var(--oc-muted, #888); font-size: .8571rem; }
/* Keep the current reading's time label beside its unit. */
.cap { color: var(--oc-muted, #888); font-size: .8571rem; margin-left: .125rem; white-space: nowrap; }
.state {
  flex: 1;
  min-width: 0;
  text-align: right;
  color: var(--oc-muted, #888);
  font-size: .8125rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* One strip changes height. Its two layers crossfade against the same
   baseline, so a handoff never adds the height of both readings. */
.band {
  position: relative;
  height: 0;
  margin: 0;
  overflow: hidden;
  transition: height var(--t) var(--e), margin var(--t) var(--e);
}
.band[data-view="progress"] { height: .5rem; margin: .125rem 0 .25rem; }
.band[data-view="curve"], .band[data-view="resting"] { height: 1.5714rem; margin: .125rem 0 .25rem; }
/* The clock row is the drawn window and the window control at once: a flat
   button with no chrome, the spark its content. */
.sparkrow {
  position: absolute; inset: 0;
  display: flex; align-items: center; gap: .625rem;
  margin: 0; padding: 0; border: 0; background: none;
  color: var(--oc-primary, #888);
  font: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: opacity var(--t) ease;
}
.sparkrow.tight { opacity: 0; pointer-events: none; }
.sparkrow:active { opacity: .6; }
.sparkrow:focus-visible { outline: 1px solid var(--oc-focus, #6af); outline-offset: -1px; border-radius: .25rem; }
/* The settled line sits along the floor in the panel's quiet colour. */
.sparkrow[data-resting] { color: var(--oc-muted, #888); }
.prompt-marks { stroke: var(--oc-muted, #888); opacity: .55; }
/* The window label: the row's only text. */
.win {
  flex: none;
  align-self: end;
  margin-bottom: .125rem;
  min-width: 2.125rem;
  max-width: 45%;
  text-align: end;
  color: var(--oc-muted, #888);
  font-size: .75rem;
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
@media (hover: hover) {
  .sparkrow:hover .win { color: var(--oc-fg, inherit); }
}
/* A notice too long for the headline is read here, in full, on its own lines. */
.notice-slot { height: 0; overflow: hidden; transition: height var(--t) var(--e); }
.notice {
  color: var(--oc-muted, #888);
  font-size: .8125rem;
  line-height: 1.45;
  padding: .375rem 0 .5rem;
  text-wrap: pretty;
  overflow-wrap: anywhere;
}
.sparkrow svg {
  display: block;
  flex: 1;
  min-width: 0;
  width: 0;
  height: 1.5714rem;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 35%);
  mask-image: linear-gradient(90deg, transparent, #000 35%);
}
.spark-line { stroke: currentColor; }
/* A flat tint under the line, as the panel's own resource charts draw it. */
.spark-area { fill: url(#gauge-spark-fill); }
.spark-fill-top, .spark-fill-floor { stop-color: currentColor; stop-opacity: .2; }

/* The progress bar under the headline: drawn only while a prompt is read or
   a render runs, and gone the rest of the time. */
.rule {
  position: absolute; inset: auto 0 1px;
  height: .25rem;
  border-radius: .125rem;
  background: color-mix(in srgb, var(--oc-fg, #888) 12%, transparent);
  overflow: hidden;
  transition: opacity var(--t) ease;
}
.rule[hidden] { display: block; opacity: 0; }
/* Its fill empties only once the bar has closed, not while it is leaving. */
.rule[hidden] .fill { transition: width 0s var(--t); }
.rule .fill {
  display: block;
  height: 100%;
  width: 0%;
  border-radius: inherit;
  background: var(--oc-primary, #6af);
  transition: width var(--t) var(--e);
}

/* The lines: a label and the one value worth a glance. A tap opens the rest. */
.rows { font-size: .9286rem; }
.line {
  display: flex;
  align-items: center;
  gap: .75rem;
  width: 100%;
  height: 2rem;
  overflow: hidden;
  transition: height var(--t) var(--e), opacity var(--t) ease, visibility 0s;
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
.line:focus-visible { outline: 1px solid var(--oc-focus, #6af); outline-offset: -1px; border-radius: .25rem; }
.k { color: var(--oc-muted, #888); white-space: nowrap; flex: none; }
.v {
  flex: 1;
  min-width: 0;
  text-align: right;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.numeric { font-variant-numeric: tabular-nums; }
.chev {
  flex: none; display: grid; place-items: center; width: .875rem; height: .875rem;
  color: var(--oc-muted, #888); transition: color var(--t) ease;
}
.chev::before {
  content: ""; width: .375rem; height: .375rem; box-sizing: border-box;
  border: solid currentColor; border-width: 1.5px 1.5px 0 0;
  transform: translateX(-.0625rem) rotate(45deg);
  transition: transform var(--t) var(--e);
}
/* A folded line stays in the page at no height, so it slides instead of
   popping; \`hidden\` still says it is put away, and nothing in it can be
   reached. Opening, the three follow one another; folding, they go together. */
.row[hidden] { display: block; }
.row[hidden] .line { height: 0; opacity: 0; visibility: hidden; transition: height var(--t) var(--e), opacity var(--t) ease, visibility 0s var(--t); }
.row:not([hidden]) .line { transition-delay: var(--row-delay, 0s); }
/* Under a mouse, the line being pointed at says so quietly. */
@media (hover: hover) {
  .hero:hover .chev, .line:hover .k { color: var(--oc-fg, inherit); }
}
.k { transition: color var(--t) ease; }
/* A finger gets lines it can hit: 44 px, as the host asks for a coarse pointer. */
:host([data-pointer="coarse"]) .hero { height: max(44px, 2.75rem); padding-block: .375rem; }
:host([data-pointer="coarse"]) .row:not([hidden]) .line { height: max(44px, 2.75rem); }
/* The clock row too: the strip itself is the tap that changes the window. */
:host([data-pointer="coarse"]) .band[data-view="curve"],
:host([data-pointer="coarse"]) .band[data-view="resting"] { height: max(44px, 2.75rem); }
@media (pointer: coarse) {
  .hero { height: max(44px, 2.75rem); padding-block: .375rem; }
  .row:not([hidden]) .line { height: max(44px, 2.75rem); }
  .band[data-view="curve"], .band[data-view="resting"] { height: max(44px, 2.75rem); }
}
.line .v { transition: color var(--t) ease; }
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

/* The receipt: the reply's time, cut into reading, waiting, writing, tools. */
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

/* Mounting and switching sessions paint the current snapshot without an entrance. */
#root[data-still] *, #root[data-still] *::before, #root[data-still] *::after { animation: none !important; transition: none !important; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
`;var at={zh:{unit:"tok/s",now:"当前",toolRunning:"工具执行中",runningTool:"运行",compactingNow:"正在整理上下文",waitingPermission:"等授权",waitingQuestion:"等回答",connecting:"连接中",reconnecting:"重连中",noService:"需在 设置 → 扩展 里允许本地服务",noAccess:"需在 设置 → 扩展 里允许 Gauge 读取会话",unreachable:"连不上服务端事件流",measured:"实测",estimated:"估计",noReasoning:"无推理数据",lastReply:"上轮",lastStep:"上一步",engineSpeed:"引擎速度",tooShort:"时长不足，无法测速",ended:"已结束",failed:"上轮失败",sessionTotals:"会话用量",facts:"引擎与设备",took:"用时",mostly:"主要是",totalMemory:"总内存",askYou:"等你",read:"读取提示",wait:"等待",write:"生成",tool:"工具",speed:"平均速度",firstWord:"首字",reading:"读取提示",compacting:"正在整理上下文",noReplyYet:"尚无回复",render:"渲染",queued:"排队",left:"剩余",model:"模型",cost:"已计费",tokens:"tokens",listValue:"按表价计",noPrice:"无公开价格",unpricedSteps:"无公开价格",olderNotPriced:"更早的步骤未计价",cacheHit:"缓存命中",clock30:"30秒",clock5:"5分钟",clock60:"1小时",clockAria:"生成速度时间轴，点按切换窗口",step:"单步",total:"累计",tree:"子代理",subagent:"子代理",engineHolds:"引擎载有",thisModel:"当前模型",ago:"前",memory:"内存",swap:"交换",pressure:"压力",normal:"正常",warning:"警告",critical:"严重"},en:{unit:"tok/s",now:"now",toolRunning:"running tool",runningTool:"Running",compactingNow:"Compacting",waitingPermission:"waiting for permission",waitingQuestion:"waiting for answer",connecting:"connecting",reconnecting:"reconnecting",noService:"Allow the local service in Settings → Extensions",noAccess:"Allow Gauge to read your sessions in Settings → Extensions",unreachable:"cannot reach the server stream",measured:"measured",estimated:"estimated",noReasoning:"no reasoning data",lastReply:"Last reply",lastStep:"Last step",engineSpeed:"Engine speed",tooShort:"too short to rate",ended:"ended",failed:"last turn failed",sessionTotals:"Session totals",facts:"Engine & machine",took:"Took",mostly:"Mostly",totalMemory:"Total",askYou:"waiting on you",read:"reading",wait:"waiting",write:"writing",tool:"tools",speed:"Average",firstWord:"First word",reading:"reading prompt",compacting:"compacting",noReplyYet:"no reply yet",render:"render",queued:"queued",left:"left",model:"Model",cost:"Billed",tokens:"tokens",listValue:"At list price",noPrice:"no published price",unpricedSteps:"with no published price",olderNotPriced:"older steps not priced",cacheHit:"Cache hit",clock30:"30s",clock5:"5m",clock60:"1h",clockAria:"Generation clock. Tap to change the window",step:"step",total:"total",tree:"Subagents",subagent:"subagent",engineHolds:"Engine holds",thisModel:"this model",ago:"ago",memory:"Memory",swap:"Swap",pressure:"Pressure",normal:"normal",warning:"warning",critical:"critical"}};function Qn(e,t=at.en){if(!e||e.state==="open")return"";if(e.state==="retrying")return t.reconnecting;return e.state==="off"?t.unreachable:t.connecting}function Wo(e,t,r,s=160,c=0.4){let l=1-Math.exp(-Math.max(0,r)/s),a=e+(t-e)*l;return Math.abs(t-a)<c?t:a}function qn(){let e=new Map,t=null,r=null,s=null;return(c,l,a=!1)=>{if(!c.length)return e.clear(),t=r=s=null,[];let p=t===null?0:Math.min(200,Math.max(0,l-t)),d=new Map,x=s,U=c.map((L)=>{let O=Number.isFinite(L.v)?Math.min(1,Math.max(0,L.v)):0,q=e.get(L.t)??(r!==null&&L.t>r?x??O:O),te=a?O:Wo(q,O,p,160,0.0001);return d.set(L.t,te),x=te,{t:L.t,v:te}});return e=d,t=l,r=c.at(-1).t,s=U.at(-1).v,U}}function Zn(e,t,r=100){let s=Math.max(1,...t);if(!Number.isFinite(e)||e<=0)return s;if(s>=e)return s;return e+(s-e)*(1-0.94**(Math.max(0,r)/100))}function er(e,t="series"){let r=e[t];if(!r||!Array.isArray(r.v))return[];let s=t==="seriesWide"?1e4:t==="seriesLong"?1000:250,c=r.step>0?r.step:s,l=Array.isArray(r.d)&&r.d.length===r.v.length?r.d:null;return r.v.map((a,p)=>({t:r.t0+(l?l[p]:p*c),v:a}))}function tr(e){let t=Array.isArray(e)?e:[],r=(d)=>d.toFixed(1);if(t.length===0)return"";if(t.length===1)return`M ${r(t[0].x)},${r(t[0].y)}`;let s=t.length,c=[],l=[];for(let d=0;d<s-1;d+=1)c[d]=t[d+1].x-t[d].x,l[d]=(t[d+1].y-t[d].y)/c[d];let a=Array(s);a[0]=l[0],a[s-1]=l[s-2];for(let d=1;d<s-1;d+=1)a[d]=l[d-1]*l[d]<=0?0:(l[d-1]+l[d])/2;for(let d=0;d<s-1;d+=1)if(l[d]===0)a[d]=0,a[d+1]=0;else{let x=a[d]/l[d],U=a[d+1]/l[d],L=x*x+U*U;if(L>9){let O=3/Math.sqrt(L);a[d]=O*x*l[d],a[d+1]=O*U*l[d]}}let p=`M ${r(t[0].x)},${r(t[0].y)}`;for(let d=0;d<s-1;d+=1){let x=t[d].x,U=t[d].y,L=t[d+1].x,O=t[d+1].y,q=x+c[d]/3,te=U+a[d]*c[d]/3,Z=L-c[d]/3,re=O-a[d+1]*c[d]/3;p+=` C ${r(q)},${r(te)} ${r(Z)},${r(re)} ${r(L)},${r(O)}`}return p}var Qe=window.matchMedia("(prefers-reduced-motion: reduce)");function or(e,t){return e?.state==="saved"&&e.endedAt>0&&t-e.endedAt>=60000?e.endedAt:null}function nr(e,t,r,s,c){let l=[];for(let[p,d]of t??[]){if(d<=r||p>=s)continue;let x=(U)=>((U-r)*c/(s-r)).toFixed(1);l.push(`M${x(Math.max(r,p))},2H${x(Math.min(s,d))}`)}let a=l.join(" ");if(e.getAttribute("d")!==a)e.setAttribute("d",a)}function rr(e,t){let r=e.querySelector("svg"),s=r.querySelector(".spark-line"),c=r.querySelector(".spark-area"),l=r.querySelector(".prompt-marks"),a=e.querySelector(".win"),p=qn(),d=[30,300,3600],x=d[0],U=null,L=[],O=1,q=0,te=0,Z=null,re;function ke(P,me=!1){if(!U||e.disabled)return;let E=!Qe.matches&&Z===null,ee=U.status==="streaming"&&x===30?30:200;if(!me&&(!E||P-te<ee))return;let Y=E?Math.min(1500,Math.max(0,P-q)):0,ie=x*1000,J=L.at(-1)?.t,Q=Qe.matches&&J&&U.generatedAt-J<ie?J:U.generatedAt,h=Z??Q+Y,S=h-ie,G=Math.max(1,r.clientWidth),_e=18;r.setAttribute("viewBox",`0 0 ${G} ${_e}`),nr(l,U.gauge?.bands,S,h,G);let oe=L.filter((A)=>A.t>=S&&A.t<=h),ne=Math.max(1,...oe.map((A)=>A.v));O=E?Zn(O,[ne],Math.min(200,P-te)):ne,te=P;let y=p(oe.map((A)=>({t:A.t,v:A.v/O})),P,!E),we=!oe.some((A)=>A.v>0);e.toggleAttribute("data-resting",we);let N=`M0,17 H${G}`,Me="";if(!we){let A=y.map((Ee)=>({x:(Ee.t-S)*G/ie,y:17-16*Ee.v}));if(oe.at(-1).v===0)A.at(-1).y=17;N=tr(A),Me=`${N} L${A.at(-1).x.toFixed(1)},18 L${A[0].x.toFixed(1)},18 Z`}if(s.getAttribute("d")!==N)s.setAttribute("d",N);if(c.getAttribute("d")!==Me)c.setAttribute("d",Me)}function se(P,me){let E=performance.now();if(U!==P)q=E;U=P,re=me,Z=P?or(P.recording,P.generatedAt):null;let ee=x===3600&&P?.seriesWide?.v?.length?"seriesWide":x>30?"seriesLong":"series";L=P?er(P,P[ee]?.v?.length?ee:"series"):[];let Y=x===30?re.clock30:x===300?re.clock5:re.clock60;a.textContent=Z===null?Y:`${Y} · ${re.ended}`,e.setAttribute("aria-label",`${re.clockAria}: ${a.textContent}`),e.title=Z===null?a.textContent:`${a.textContent} · ${new Date(Z).toLocaleString()}`,ke(E,!0)}function Oe(){x=d[0],O=1,U=null,p([],0);for(let P of[s,c,l])P.removeAttribute("d")}return e.addEventListener("click",()=>{x=d[(d.indexOf(x)+1)%d.length],O=1,p([],0),se(U,re),t?.()}),{update:se,paint:ke,reset:Oe,get seconds(){return x}}}var W=(e,t,r)=>{let s=document.createElement(e);if(t)s.className=t;if(r!==void 0)s.textContent=r;return s};function St(e){let t=Number(e)||0;if(t>=1e9)return`${(t/1e9).toFixed(t>=10000000000?0:1)}B`;if(t>=1e6)return`${(t/1e6).toFixed(t>=1e8?0:1)}M`;if(t>=1e4){let r=Math.round(t/1000);return r>=1000?`${(t/1e6).toFixed(1)}M`:`${r}k`}if(t>=1000)return`${(t/1000).toFixed(1)}k`;return String(Math.round(t))}function qe(e,t=0){let s=((Number(e)||0)*100).toFixed(t);if(t>0)s=s.replace(/\.?0+$/,"");return`${s}%`}function sr(e){let t=Number(e)||0;if(t<=0)return"—";if(t<1000)return`${Math.round(t)} ms`;return`${(t/1000).toFixed(t<1e4?1:0)} s`}function Ko(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`$${e.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}`;return`$${e.toFixed(Math.abs(e)>=10?2:4)}`}function ir(e){let t=Number(e);if(!Number.isFinite(t)||t<1000)return"";let r=Math.floor(t/1000);if(r<60)return`${r}s`;let s=Math.floor(r/60);if(s<60)return`${s}m ${String(r%60).padStart(2,"0")}s`;return`${Math.floor(s/60)}h ${String(s%60).padStart(2,"0")}m`}var ar=`.totals-grid {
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
  font-size: var(--counter-size, 1rem);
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
`;var cr=[{key:"input",label:"In",share:"prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included, and their share of the prompt"},{key:"output",label:"Out",share:"generated",hint:"tokens written in the answers, subagents included, and their share of the generated tokens"},{key:"reasoning",label:"Think",share:"generated",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}];function lr(e){let t=e.getRootNode();(t.head??t).append(W("style","",ar));let r=new Map;e.textContent="";for(let s of cr){let c=W("div",["cell",s.top?"cell-top":""].filter(Boolean).join(" ")),l=W("span","cell-label",s.label),a=W("span","cell-value","0"),p=W("i","cell-share","");a.append(p),c.append(l,a),c.title=s.hint,e.append(c),r.set(s.key,{value:a,share:p})}return r}function dr(e,t){let r=t.totals??{},s=r.prompt||0,c=r.generated||0;for(let l of cr){let a=e.get(l.key);if(!a)continue;if(!t.totals){a.value.firstChild.textContent="—",a.share.textContent="";continue}let p=r[l.key]??0;if(l.key==="ttft"){a.value.firstChild.textContent=t.live?.ttftMs>0?sr(t.live.ttftMs):"—",a.share.textContent="";continue}if(l.key==="cacheHitRate"){a.value.firstChild.textContent=s>0?qe(p,2):"—",a.share.textContent="";continue}if(a.value.firstChild.textContent=St(p),l.key==="cacheRead"){a.share.textContent=r.cacheWrite>0?`write ${St(r.cacheWrite)}`:"";continue}let d=l.share==="prompt"?s:l.share==="generated"?c:0;a.share.textContent=d>0?qe(p/d,1):""}}var ur=24;function _r(e){let t=Number(e?.total)||0,r=Number(e?.cache)||0,s=Number(e?.processed)||0,c=Number(e?.timeMs)||0,l=t-r;if(!(l>0))return{share:1,leftMs:null};let a=Math.min(l,Math.max(0,s-r)),p=a/l,d=a>0&&c>0&&p<1?(l-a)*c/a:null;return{share:p,leftMs:d}}var pr=(e,t)=>t?`${e} · ${t}`:e,os=(e)=>e.length>ur?`${e.slice(0,ur-1)}…`:e;function jo(e,t){if(!e)return null;let r=ir(e.ms);if(e.kind==="compaction")return pr(t.compactingNow,r);if(e.kind==="tool"){let s=typeof e.name==="string"&&e.name?os(e.name):"";return pr(s?`${t.runningTool} ${s}`:t.toolRunning,r)}return null}var Er=(e)=>{let t=e.trim();if(!t)return"";let s=(t.split(":")[0]??"").toLowerCase();return s.endsWith("-gguf")?s.slice(0,-5):s},Tr=(e,t)=>{let r=Er(e),s=Er(t);if(!r||!s)return!1;if(r===s)return!0;return r.endsWith(`/${s}`)||s.endsWith(`/${r}`)};var ft=["read","wait","write","tool"],Ve=(e,t)=>t==="read"?e.readMs:t==="wait"?e.waitMs:t==="write"?e.writeMs:e.toolMs,Sr=(e)=>{let t=null;for(let r of ft)if(Ve(e,r)>0&&(t===null||Ve(e,r)>Ve(e,t)))t=r;return t},fr=(e)=>{let t=e;if(!t||typeof t!=="object")return null;if(![t.totalMs,t.readMs,t.waitMs,t.writeMs,t.toolMs].every((c)=>typeof c==="number"&&Number.isFinite(c)&&c>=0))return null;let s=t;if(s.totalMs<=0||Math.abs(s.readMs+s.waitMs+s.writeMs+s.toolMs-s.totalMs)>1)return null;return s};var Ae="—",ct=(e)=>Number.isFinite(e)?e===0?"0":e.toFixed(e>=100?0:1):Ae,zo=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:Ae,ht=(e)=>`${100*Math.max(0,Math.min(1,e||0))}%`,lt=(e)=>{if(!Number.isFinite(e))return Ae;let t=Math.round(e/1000);if(t<60)return`${e<1e4?(e/1000).toFixed(1):t}s`;if(t<3600)return`${Math.floor(t/60)}m${t%60?` ${t%60}s`:""}`;return`${Math.floor(t/3600)}h ${Math.floor(t%3600/60)}m`},j=(e,t)=>{if(e.textContent!==t)e.textContent=t};function hr(e,{onWindow:t,totals:r=!1,expandedClock:s}={}){let c=e.attachShadow({mode:"open"}),l=W("div");l.id="root",l.innerHTML=`
    <button type="button" class="hero" aria-expanded="false" aria-controls="facts">
      <span class="dot idle" aria-hidden="true"></span>
      <span class="measure"><span class="value">—</span><span class="unit" hidden></span><span class="cap" hidden></span></span>
      <span class="state"></span><span class="chev" aria-hidden="true"></span>
    </button>
    <div class="notice-slot"><div class="notice" hidden></div></div>
    <div class="band" data-view="none">
      <div class="rule" hidden aria-hidden="true"><i class="fill"></i></div>
      <button type="button" class="sparkrow tight" disabled>
        <svg aria-hidden="true" preserveAspectRatio="none" data-chart="clock">
          <defs><linearGradient id="gauge-spark-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" class="spark-fill-top"/><stop offset="1" class="spark-fill-floor"/>
          </linearGradient></defs>
          <path class="spark-area"/><path class="spark-line" fill="none" stroke-width="1.5" stroke-linejoin="round"/>
          <path class="prompt-marks" fill="none" stroke-width="2"/>
        </svg>
        <span class="win" aria-hidden="true"></span>
      </button>
    </div>
    <div class="rows" id="facts" role="group"></div>`,c.append(W("style","",Jn),l);let a=(u)=>l.querySelector(u),p=a(".hero"),d=a(".dot"),x=a(".value"),U=a(".unit"),L=a(".cap"),O=a(".state"),q=a(".notice"),te=a(".notice-slot"),Z=a(".band"),re=a(".rule"),ke=a(".rule .fill"),se=a(".sparkrow"),Oe=rr(se,t),P=a(".rows"),me=new Map,E=at.en,ee=!1,Y=null,ie=!0,J=null,Q="",h="",S=null,G=null,_e=null,oe=null,ne=null,y=null,we=0,N=null,Me=!1,A=null,Ee=()=>!ie&&!document.hidden&&!Qe.matches;function z(){let u=J?.gauge?.mac,k=u?.pressure==="warning"||u?.pressure==="critical",b=0;p.setAttribute("aria-expanded",String(ee));for(let[I,w]of me){let V=ee;if(I==="memory")V=J?.gauge?.macSupported!==!1&&(ee||k);if(I==="tree")V=ee&&J?.subagents?.running>0;if(!V&&Y===I)Y=null;let Se=V&&Y===I;if(w.row.hidden=!V,w.row.inert=!V,V)w.row.style.setProperty("--row-delay",`${Math.min(b++,3)*40}ms`);w.row.classList.toggle("open",Se),w.button.setAttribute("aria-expanded",String(Se)),w.detail.inert=!Se}}p.addEventListener("click",()=>{if(ee=!ee,!ee)Y=null;z()});function H(u){let k=W("div","row");k.dataset.fact=u,k.innerHTML=`<button type="button" class="line" aria-expanded="false" aria-controls="detail-${u}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${u}"></div></div>`;let b=k.querySelector("button"),I={row:k,button:b,label:k.querySelector(".k"),value:k.querySelector(".v"),detail:k.querySelector(".in")};return b.addEventListener("click",()=>{Y=Y===u?null:u,z()}),me.set(u,I),P.append(k),I}function M(u){let k=W("div","item"),b=W("span","k"),I=W("span","v");return k.append(b,I),u.append(k),(w,V,Se=!1)=>{k.hidden=Se,j(b,E[w]),j(I,V)}}function Ze(u,k){let b=W("div","meters"),I=Array.from({length:k},()=>{let w=W("div","meter"),V=W("i","fill");return w.append(V),b.append(w),V});return u.append(b),I}let ye=H("reply"),Fe=H("tree"),ge=H("model"),Re=H("memory"),Be=W("div","segs"),We=W("div","sub"),Ke=ft.map((u)=>W("i",`seg ${u}`));Be.append(...Ke),ye.detail.append(Be,We);let gt=M(ye.detail),Rt=M(ye.detail),xt=M(ye.detail),Te=M(ye.detail),ut=M(ge.detail),Zt=M(ge.detail),et=M(ge.detail),[bt,It]=Ze(ge.detail,2),o=M(ge.detail),n=W("div","sub id");ge.detail.append(n);let _=r?W("div","totals-grid"):null;if(_)_.setAttribute("role","group"),P.after(_);let T=_&&lr(_),[C]=Ze(Re.detail,1),v=M(Re.detail),D=M(Re.detail),De=M(Re.detail),ae="";function Rr(u){let k=u?.gauge,b=k?.lastTurn,I=fr(b?.split),w=Boolean(u?.turn?.active||u?.status==="streaming"||u?.status==="tool"),V=b?.askMs>=1000?b.askMs:0,Se=I?Sr(I):null,$e=V>0&&(!Se||V>Ve(I,Se));j(ye.label,E.took),j(ye.value,I?lt(I.totalMs+($e?V:0)):Ae);let xe=ft.filter((fe)=>I&&Ve(I,fe)>=50).map((fe)=>`${lt(Ve(I,fe))} ${E[fe]}`);if(V)xe.push(`${lt(V)} ${E.askYou}`);if(j(We,xe.join(" · ")),Be.hidden=!I,Ke.forEach((fe,oo)=>{fe.style.width=ht(I?Ve(I,ft[oo])/I.totalMs:0)}),!w&&b?.endedAt&&b.endedAt!==A&&Me&&Ee())oe?.cancel(),oe=Be.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});A=b?.endedAt,Me=w,gt("mostly",$e?E.askYou:Se?E[Se]:Ae);let be=b?.tokensPerSecond;Rt("speed",Number.isFinite(be)?`${ct(be)} ${E.unit} · ${b.source==="estimate"?E.estimated:E.measured}`:Ae),xt("firstWord",lt(w?u.live?.ttftMs:b?.ttftMs??u?.live?.ttftMs));let He=k?.engineTps;Te("engineSpeed",`${ct(He)} ${E.unit}`,!(He>0));let Xe=k?.chatModel,Ie=k?.model,Ce=u?.cost;j(ge.label,E.model),j(ge.value,Xe?.name||Ae),j(n,Xe?.id||"");let je=[Xe&&Ie&&Tr(Xe.id,Ie.id)?E.thisModel:Ie?.name,Ie?.quant].filter(Boolean).join(" · ");ge.button.title=[Xe?.id,Ie&&`${E.engineHolds}: ${je}`].filter(Boolean).join(" · "),o("engineHolds",je||Ae),ut("cost",Ko(Ce?.billed?.total));let ve=Ce?.mode==="api"&&Number.isFinite(Ce.total)&&(Ce.coverage>0||!Ce.lowerBound);Zt("listValue",ve?`${Ce.lowerBound?"≥ ":""}${Ko(Ce.total)}`:u?.totals?.steps?E.noPrice:Ae);let K=u?.live?.lastStep,Ne=K&&K.total-K.tokens+K.cacheRead+K.cacheWrite,_t=Ne>0?K.cacheRead/Ne:null,ot=u?.totals?.prompt>0?u.totals.cacheHitRate:null;if(et("cacheHit",ot===null?Ae:`${_t===null?Ae:qe(_t,1)} ${E.step} · ${qe(ot,1)} ${E.total}`),bt.style.width=ht(_t),It.style.width=ht(ot),_){if(_.hidden=!u?.totals,!_.hidden)dr(T,u)}let le=k?.mac;j(Re.label,E.memory);let kt=["warning","critical"].includes(le?.pressure);j(Re.value,`${zo(le?.usedBytes)}${kt?` · ${E[le.pressure]}`:""}`),Re.row.classList.toggle("warning",le?.pressure==="warning"),Re.row.classList.toggle("critical",le?.pressure==="critical"),v("totalMemory",zo(le?.totalBytes)),D("swap",zo(le?.swapUsedBytes)),De("pressure",E[le?.pressure]??Ae),C.style.width=ht(le?.totalBytes>0?le.usedBytes/le.totalBytes:0);let Ue=u?.subagents?.active??[];j(Fe.label,E.tree),j(Fe.value,String(u?.subagents?.running??0));let to=Ue.map((fe,oo)=>[fe.title||`${E.subagent} ${oo+1}`,`${ct(fe.tps)} ${E.unit}`,Number.isFinite(fe.generated)&&`${St(fe.generated)} ${E.tokens}`].filter(Boolean).join(" · "));if(u?.subagents?.running>Ue.length)to.push(`+${u.subagents.running-Ue.length}`);let on=JSON.stringify(to);if(on!==ae)ae=on,Fe.detail.replaceChildren(...to.map((fe)=>W("div","sub",fe)));z()}function eo(u,k,b){return Ee()?u.animate([{opacity:k},{opacity:b}],{duration:200,easing:"ease-out"}):null}function xr(u,k,b=!1){let I=S;if(!k&&!I&&G)return;if(k&&!b)O.hidden=!1,j(O,k),b=O.scrollWidth>O.clientWidth+1;let w=k?b?q:O:null;if(w===q)O.hidden=!0,j(O,"");if(q.hidden=w!==q,j(q,b?k:""),te.style.height=`${b?q.offsetHeight:0}px`,h===u&&I===w)return;if(h=u,S=w,G?.cancel(),G=null,!w&&I===O&&Ee())O.setAttribute("aria-hidden","true"),G=eo(O,1,0),G.onfinish=()=>{if(!S)O.hidden=!0,j(O,""),G=null};else{if(O.hidden=w!==O,O.removeAttribute("aria-hidden"),w!==O)j(O,"");if(w)G=eo(w,0,1)}}function Qo(u){if(N=null,document.hidden)return;if(ne!==y)ne=Ee()?Wo(ne,y,Math.min(250,u-we),140,0.05):y,j(x,ct(ne));if(we=u,Oe.paint(u),Ee()&&(ne!==y||!se.disabled&&Zo()))N=requestAnimationFrame(Qo)}let qo=0,Zo=()=>performance.now()<qo;function tt(u,k=""){J=u,Q=k;let b=u?.status,I=u?.gauge,w=u?.live?.lastStep,V=b==="streaming",Se=b==="idle",$e=b?.startsWith("waiting-"),xe=!$e&&I?.prompt?.total>0?I.prompt:null,be=Se&&!xe?I?.render:null,He=u?.doing??null,Xe=!$e&&He?.kind==="compaction",Ie=xe?_r(xe):null,Ce=I?.engineTps??w?.tps,pt=Qn(u?.stream,E);if(y=null,!pt&&Number.isFinite(u?.live?.tps))y=V?Math.max(0,u.live.tps):0;if(!Ee()||ne===null||y===null||xe&&y===0)ne=y;j(x,ct(ne)),j(U,E.unit),U.hidden=y===null,x.classList.toggle("stale",!V||!(y>0));let je=y===null?"":E.now;if(L.textContent!==je)j(L,je),L.hidden=!je,_e?.cancel(),_e=je?eo(L,0,1):null;d.className=`dot ${pt||$e||b==="failed"?"wait":V||b==="tool"||Xe||He?.kind==="tool"?"live":"idle"}`;let ve=b,K="",Ne=null;if(!u)ve="notice",K=k||E.connecting;else if(pt&&!xe&&!be)ve="connection",K=pt;else if($e)K=b==="waiting-question"?E.waitingQuestion:E.waitingPermission;else if(Xe)ve="compaction",K=jo(He,E),Ne=Ie?Ie.share:null;else if(xe){if(ve=xe.kind,Ne=Ie.share,K=`${ve==="compaction"?E.compacting:E.reading} ${qe(Ne)}`,Ie.leftMs!==null)K+=` · ${lt(Ie.leftMs)} ${E.left}`}else if(He?.kind==="tool")ve="tool",K=jo(He,E);else if(b==="tool")K=E.toolRunning;else if(b==="failed")K=E.failed;else if(be){ve="render";let Ue=be.step;if(Ue?.max>0)Ne=Ue.value/Ue.max;K=[Ue?`${E.render} ${Ue.value} / ${Ue.max}`:E.render,be.state!=="queued"&&be.startedAt&&lt(u.generatedAt-be.startedAt),be.queued>0&&`${be.queued} ${E.queued}`].filter(Boolean).join(" · ")}else if(Number.isFinite(Ce)){if(!s?.open)K=`${E.lastStep} ${ct(Ce)} ${E.unit}`}else if(Se)if(w)K=E.tooShort;else K=I?.lastTurn||u.totals?.steps?E.lastReply:E.noReplyYet;xr(ve,K,Boolean(k));let _t=u&&(u.series?.v?.length||w||I?.lastTurn||V),ot=Ne!==null&&!(xe&&y>0),le=ot?"progress":_t&&!$e&&!s?.open?"curve":"none";if(Z.dataset.view=le,se.disabled=le!=="curve",se.classList.toggle("tight",se.disabled),re.hidden=!ot,ke.style.width=ht(Ne),Oe.update(u,E),Rr(u),u&&ie)l.getBoundingClientRect(),l.removeAttribute("data-still"),ie=!1;let kt=u?.recording;if(qo=u?.series?.v?.length&&!(kt?.state==="saved"&&u.generatedAt-kt.endedAt>=60000)?performance.now()+1500:0,N===null&&Ee()&&(y!==ne||!se.disabled&&Zo()))we=performance.now(),N=requestAnimationFrame(Qo)}function en(){if(N!==null)cancelAnimationFrame(N);N=null,ie=!0,l.setAttribute("data-still","");for(let u of[G,_e,oe])u?.cancel();G=_e=oe=null,Y=S=A=y=ne=null,h="",ee=Me=!1,Oe.reset(),tt(null)}function br(u){E=u.locale?.toLowerCase().startsWith("zh")?at.zh:at.en,e.lang=E===at.zh?"zh":"en",e.dataset.pointer=u.device?.pointer??"",p.title=E.facts,P.setAttribute("aria-label",E.facts),_?.setAttribute("aria-label",E.sessionTotals),tt(J,Q)}Qe.addEventListener("change",()=>{if(Qe.matches){for(let u of[G,_e,oe])u?.cancel();G=null,O.hidden=S!==O}tt(J,Q)});let tn=-1;return new ResizeObserver(()=>{if(e.clientWidth===tn)return;tn=e.clientWidth,requestAnimationFrame(()=>tt(J,Q))}).observe(e),s?.addEventListener("toggle",()=>tt(J,Q)),en(),{render:tt,reset:en,configure:br,get seconds(){return Oe.seconds}}}var qt=wo(),Qt=document.querySelector("#root"),dt=hr(Qt,{totals:!0,onWindow:Jo}),Ot=null,Yo="",mt=0,mr,At=0,Yt=0,Jt=!1,Ar="Open a chat to read its usage.";new ResizeObserver(()=>{let e=Math.max(24,Math.ceil(Qt.getBoundingClientRect().height)+2);if(!Jt||e===Yt)return;Yt=e,qt.setHeight(e).catch(()=>{if(e===Yt)Yt=0})}).observe(Qt);async function Or(e){if(e!==mt||!Ot||document.hidden)return;try{let t=await qt.serviceRequest({method:"GET",path:"/state",query:{session:Ot,model:Yo,surface:"status",window:String(dt.seconds)}});if(e!==mt)return;let r=JSON.parse(t.body);if(!r.ok)throw Error(r.error||"Gauge cannot read this session.");dt.render(r),At=0}catch(t){if(e!==mt)return;At++;let r=t instanceof f&&["NO_SERVICE","NOT_GRANTED","DISABLED"].includes(t.code);dt.render(null,r?"Allow the local service in Settings → Extensions.":t.message||"Gauge could not read this session.")}if(e===mt)mr=setTimeout(()=>void Or(e),At?Math.min(5000,500*2**At):500)}function Jo(){clearTimeout(mr),Or(++mt)}function gr(e){let t=e?.id??null,r=typeof e?.model==="string"?e.model:"";if(Ot===t&&r===Yo&&Jt)return;if(!Jt||Ot!==t)dt.reset(),At=0;if(Jt=!0,Ot=t,Yo=r,!t)dt.render(null,Ar);Jo()}qt.onReady((e)=>{No(e,document.documentElement),dt.configure(e),Ar=Qt.lang==="zh"?"打开会话以查看用量。":"Open a chat to read its usage.",gr(e.session)});qt.onSession(gr);document.addEventListener("visibilitychange",Jo);})();
