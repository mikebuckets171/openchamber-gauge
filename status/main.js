(()=>{var g="openchamber.sdk",R=1;var oo=`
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
`;function tn(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let r=new WeakMap;e.addEventListener("scroll",(s)=>{let c=s.target===e?t:s.target;if(!(c instanceof Element))return;if(!c.hasAttribute("data-oc-scrolling"))c.setAttribute("data-oc-scrolling","");let d=r.get(c);if(d!==void 0)clearTimeout(d);r.set(c,setTimeout(()=>{r.delete(c),c.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Or=`(${tn.toString()})(document);`;var no=128,ro=65536;var bt=128;var It=65536;var so=8000,io=192000,ao=120000;var on=(e)=>{let t=[],r=0,s=0;return{push:(c)=>{t.push(c),s+=c.length;while(s-r>e&&t.length>1){let d=t.shift();s-=d?.length??0,r=0}},pull:(c)=>{let d=0;while(d<c.length&&t.length>0){let a=t[0],_=Math.min(c.length-d,a.length-r);if(c.set(a.subarray(r,r+_),d),d+=_,r+=_,r>=a.length)t.shift(),s-=a.length,r=0}c.fill(0,d)},clear:()=>{t.length=0,r=0,s=0},get size(){return s-r}}};var an=/^[a-z][a-z0-9-]{0,39}$/;var nn=(e)=>Object(e)===e&&!Array.isArray(e),co=(e,t)=>Object.keys(e).every((r)=>t.includes(r)),rn=(e)=>String(e)===e&&e.length>=1&&e.length<=60,sn=(e)=>String(e)===e&&e.length>=1&&e.length<=80,cn=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let r of e){if(!nn(r)||!an.test(r.id)||!rn(r.label))return!1;if(r.disabled!==void 0&&r.disabled!==!0&&r.disabled!==!1)return!1;if(t.has(r.id))return!1;if(t.add(r.id),r.kind==="button"){if(!co(r,["kind","id","label","disabled"]))return!1;continue}if(r.kind!=="select"||!co(r,["kind","id","label","value","options","disabled"]))return!1;if(!sn(r.value)||!Array.isArray(r.options)||r.options.length<1||r.options.length>16)return!1;let s=new Set;for(let c of r.options){if(!nn(c)||!co(c,["value","label"])||!sn(c.value)||!rn(c.label)||s.has(c.value))return!1;s.add(c.value)}if(!s.has(r.value))return!1}return!0};var ln=["{id}","{segment}","{segments+}"];var cs=new Set(ln);var dn=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var _s=new Set(dn);var kt=20000000,Mt=256;var lo=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,pn=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let r=0;r<e.bytes.byteLength;r+=1)if(e.bytes[r]!==t.bytes[r])return!1;return!0};var un=/^[A-Za-z0-9_-]{1,80}$/;var _n=["left","right","top","bottom"];var En=(e,t=0,r={remaining:16000})=>{if(--r.remaining<0||t>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let c of s)if(!En(c,t+1,r))return!1;return!0},po=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(po);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(po)}return String(e)===e||Number.isFinite(e)},uo=(e)=>{try{if(String(e.id)!==e.id||!un.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!_n.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!En(e.data)||!po(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Tn=/^[0-9a-f]{7,64}$/i,Sn=(e)=>Tn.test(e),_o=255,fn=(e,t,r)=>({openSurface:(s,c)=>e({channel:g,v:R,type:"open-surface",id:t(),payload:c===void 0?{surfaceId:s}:{surfaceId:s,options:c}}),openCommit:(s)=>Sn(s)?e({channel:g,v:R,type:"open-commit",id:t(),payload:{sha:s}}):r("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:s})=>{let c=s.trim();if(!c||c.length>_o)return r(`Base must contain 1 to ${_o} characters.`);return e({channel:g,v:R,type:"open-walkthrough",id:t(),payload:{base:c}})}});var To=2000;var mn=["file","directory","other","missing"],So=(e)=>Boolean(e&&"sessionId"in e),fo=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var yt=500,Ct=32000,An=16000,On=128,gn=200,vt=2000,Rn=16000,xn=80,bn=200,In=16000;var kn=2000;var ho=20000,Ut=1024,wt=2000000;var Nt=64000,Lt=8000,mo=4000;var Ao=960000;var Mn=999,yn=1e4,ut=500,Cn=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],vn=["stopped","starting","ready","failed"],vr=new Set(Cn),Un=(e)=>vr.has(e),wn=(e)=>e&&Un(e)?e:"HOST_REJECTED",tt=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(tt);if(Object(e)===e)return Object.values(e).every(tt);return!1},Nn=(e)=>tt(e)&&JSON.stringify(e).length<=In,hn=(e)=>e?.trim().slice(0,bn)??"",Ke=(e)=>{let t=e.id.trim().slice(0,On),r=e.title.trim().slice(0,gn),s=e.url.trim().slice(0,vt),c=e.text?.trim().slice(0,Rn),d=e.author?.trim().slice(0,xn),a=e.kind==="pull"?"pull":"issue",_={providerId:e.providerId.trim(),id:t,title:r||t,url:s,kind:a};if(c)_.text=c;if(d)_.author=d;if(a==="pull"){let l=hn(e.branches?.head),x=hn(e.branches?.base);if(l&&x)_.branches={head:l,base:x}}if(Nn(e.data))_.data=e.data;return _},Oo=(e)=>{let t=Ke(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},go=(e)=>{let t={text:e.text.trim().slice(0,An)};if(e.send)t.send=!0;return t},Ro=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(Mn,Math.max(0,Math.round(e)))},xo=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(yn,Math.max(0,Math.ceil(e)))};var ot=(e)=>e.length>0&&e.length<=Ut&&!e.includes("\x00")&&!e.includes("\\");var Pt=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>kn)return!1;return!e.split("/").some((r)=>r==="."||r==="..")},Ur=new Set(vn),bo=(e)=>Boolean(e&&"status"in e&&Ur.has(String(e.status))&&!("body"in e)),Gt=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Io=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),ko=(e)=>Boolean(e&&"written"in e&&e.written===!0),Mo=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),wr=new Set(mn),yo=(e)=>Boolean(e&&"kind"in e&&"size"in e&&wr.has(String(e.kind))&&Number.isFinite(e.size)),Co=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Nr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),Lr=(e)=>Object(e)===e?e:null,Eo=(e)=>String(e)===e&&e.length>0,Pr=(e)=>{if(!Eo(e.id))return null;if(e.ok===!0){let t={channel:g,v:R,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&Eo(e.error))return{channel:g,v:R,type:"result",id:e.id,ok:!1,error:e.error,code:wn(Eo(e.code)?e.code:void 0)};return null},vo=(e)=>{let t=Lr(e);if(!t||t.channel!==g||t.v!==R)return null;if(t.type==="result")return Pr(t);if(!Nr.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var Ln=(e,t,r,s)=>{let c={channel:g,v:R},d=(_)=>_!==void 0&&(!_.trim()||_.length>1024),a=()=>r("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(_)=>{if(d(_.sessionId))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(_.sessionId!==void 0&&!s())return a();return e({...c,type:"session-link",id:t(),payload:{...Ke(_),sessionId:_.sessionId}})},sessionUnlink:({url:_,sessionId:l})=>{if(d(l))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!s())return a();let x=_.trim().slice(0,vt);if(!x)return r("BAD_PATH","A link URL is required.");return e({...c,type:"session-unlink",id:t(),payload:{url:x,sessionId:l}})}}};var Pn=(e)=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let r=String(t.mime),s=String(t.dataUrl),c=t.background===null?null:String(t.background);return r===t.mime&&r.length>0&&s===t.dataUrl&&s.startsWith("data:")&&(c===null||c===t.background)}if(t.kind==="symbol"){let r=String(t.symbol),s=t.color===null?null:String(t.color);return r===t.symbol&&r.length>0&&(s===null||s===t.color)}return!1};var Gn=(e,t,r,s)=>{let c={channel:g,v:R},d=async(a)=>{if(a.kind!=="projects")r(a.projectId);let _=await e({...c,type:"workspace-read",id:t(),payload:a});if(!_||!("kind"in _)||!("state"in _)||_.kind!==a.kind)return s("Host did not return workspace data.");return _};return{listProjects:async()=>{let a=await d({kind:"projects"});if(a.kind!=="projects")return s("Expected projects.");return a},getProjectIcon:async(a)=>{r(a);let _=await e({...c,type:"project-icon",id:t(),payload:{projectId:a}});if(!Pn(_))return s("Host did not return a project icon.");return _},listWorktrees:async(a)=>{let _=await d({kind:"worktrees",projectId:a});if(_.kind!=="worktrees")return s("Expected worktrees.");return _},listSessions:async(a)=>{let _=await d({kind:"sessions",projectId:a});if(_.kind!=="sessions")return s("Expected sessions.");return _}}};var Dn=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),Gr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class f extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var $n=()=>Promise.reject(new f("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Dt=()=>Promise.reject(new f("BAD_PATH",`File path must be 1 to ${Ut} characters without NUL or backslash.`)),$t=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new f("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},m=(e)=>(e.value+=1,`oc-${e.value}`),Uo=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new f("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let r=e.acceptSource??((o)=>o===t.parent),s=e.requestTimeoutMs??ho,c=new Set,d=new Set,a=new Set,_=new Set,l=new Set,x=new Set,U=new Set,L=new Set,O=new Set,Q=new Set,te=new Set,q=new Set,re=[],ke=null,se=null,ge=new Set,P=new Set,Ae=null,T=null,Z=!1,j=new Map,ie=new Map,Y=new Map,J=!1,h={value:0},S=null,G=null,_e=!1,oe=!1,ne=null,y=null,we=(o)=>{if(!o)return null;return{sessionId:o.id,phase:o.busy?"started":"completed"}},N=(o)=>{t.parent.postMessage(o,"*")},Me=()=>{if(J||t.parent===t||q.size===0||S?.features?.lateGenerateResults!==!0)return;N({channel:g,v:R,type:"generate-late-listen"})},A=(o,n)=>{for(let u of o)try{u(n)}catch(E){console.error(E)}},Ee=(o)=>{if(!(o instanceof MessageEvent))return;if(!r(o.source))return;let n=vo(o.data);if(!n)return;if(n.type==="workspace"){let E=ie.get(n.payload.subscriptionId);if(E)A([E],n.payload.snapshot);return}if(n.type==="shells"){let E=Y.get(n.payload.subscriptionId);if(E)A([E],n.payload.snapshot);return}if(n.type==="microphone-audio"){y?.queue.push(n.payload.samples);return}if(n.type==="microphone-ended"){let E=y;if(!E)return;y=null,E.release(),A(E.endedListeners,n.payload.reason);return}if(n.type==="ready"){if(S=n.payload,G=we(n.payload.session),A(c,n.payload),A(d,n.payload.directory),A(a,n.payload.session),G)A(_,G);if(A(l,n.payload.connection),A(x,n.payload.settings),A(U,n.payload.item),n.payload.block)A(L,n.payload.block);Me();return}if(n.type==="service-event"){A(O,n.payload);return}if(n.type==="generate-late"){if(q.size===0)re.push(n.payload);else A(q,n.payload);return}if(n.type==="directory"){if(S)S={...S,directory:n.payload.directory};A(d,n.payload.directory);return}if(n.type==="session"){if(S)S={...S,session:n.payload.session};if(!n.payload.session)G=null;else if(G?.sessionId!==n.payload.session.id)G=we(n.payload.session);A(a,n.payload.session);return}if(n.type==="session-lifecycle"){G=n.payload,A(_,n.payload);return}if(n.type==="connection"){if(S)S={...S,connection:n.payload.connection};A(l,n.payload.connection);return}if(n.type==="settings"){if(S)S={...S,settings:n.payload.settings};A(x,n.payload.settings);return}if(n.type==="item"){if(S)S={...S,item:n.payload.item};A(U,n.payload.item);let E=o.ports[0];E?.postMessage(null),E?.close();return}if(n.type==="status-control-event"){A(Q,n.payload);return}if(n.type==="popover-closed"){A(te,n.payload);return}if(n.type==="action"){let E=(v)=>{if(!J)N({channel:g,v:R,type:"action-result",id:n.id,payload:v})},C=se;if(!C){E({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>C(n.payload)).then(()=>E({ok:!0}),(v)=>{let D=(v instanceof Error?v.message:String(v)).trim();E({ok:!1,error:(D||"Action failed.").slice(0,ut)})});return}if(n.type==="file-open"){let E=n.payload;if(T&&pn(T,E))return;T=E,A(ge,n.payload);return}if(n.type==="file-saved"){A(P,n.payload.version);return}if(n.type==="file-snapshot"){let E=(D)=>{if(!J)N({channel:g,v:R,type:"file-snapshot-result",id:n.id,payload:D})},C=(D)=>E({error:(D.trim()||"Could not read the edited file.").slice(0,ut)}),v=Ae;if(!v){C("This extension does not edit files.");return}Promise.resolve().then(()=>v(n.payload.purpose)).then((D)=>{if(lo(D)>kt){C(`The file is over ${kt} ${"bytes"in D?"bytes":"characters"}.`);return}if(D.version.length>Mt){C(`The snapshot version is over ${Mt} characters.`);return}E({snapshot:"bytes"in D?{bytes:D.bytes,version:D.version}:{content:D.content,version:D.version}})},(D)=>C(D instanceof Error?D.message:String(D)));return}if(n.type==="resolve"){let E=(v)=>{N({channel:g,v:R,type:"resolve-result",id:n.id,payload:v})},C=ke;if(!C){E({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>C(n.payload)).then((v)=>E({item:v?Ke(v):null}),(v)=>{let D=(v instanceof Error?v.message:String(v)).trim();E({error:(D||"Command failed.").slice(0,ut)})});return}let u=j.get(n.id);if(!u)return;if(clearTimeout(u.timer),j.delete(n.id),n.ok){u.resolve(n.payload);return}u.reject(new f(n.code,n.error))};t.addEventListener("message",Ee),N({channel:g,v:R,type:"hello"});let z=(o,n=s)=>{if(J||t.parent===t)return Promise.reject(new f("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((u,E)=>{let C=setTimeout(()=>{j.delete(o.id),E(new f("HOST_TIMEOUT","Host did not answer in time."))},n);j.set(o.id,{resolve:u,reject:E,timer:C}),N(o)})},H=(o)=>z(o).then(()=>{return}),M={channel:g,v:R},Qe=(o)=>{if(!J&&t.parent!==t)N(o)},ye=()=>Qe({...M,type:"file-save"}),Xe=()=>{if(!J&&t.parent!==t)N({...M,type:"microphone-close",id:m(h)})},Re=async()=>{if(y)throw new f("HOST_REJECTED","The microphone is already open in this frame.");if(S?.features?.microphone!==!0)throw new f("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let o=globalThis.AudioContext;if(typeof o!=="function")throw new f("UNSUPPORTED","This frame has no Web Audio.");let n=new o;if(n.sampleRate<so||n.sampleRate>io)throw n.close().catch(()=>{return}),new f("UNSUPPORTED",`Audio at ${n.sampleRate} Hz is not supported.`);let u=n.state==="suspended"?n.resume().catch(()=>{return}):void 0,E=on(Math.round(n.sampleRate/4)),C=n.createScriptProcessor(1024,1,1);C.onaudioprocess=(ae)=>E.pull(ae.outputBuffer.getChannelData(0));let v=n.createMediaStreamDestination();C.connect(v);let D=new Set,$e={queue:E,endedListeners:D,release:()=>{C.onaudioprocess=null,C.disconnect(),E.clear();for(let ae of v.stream.getTracks())ae.stop();n.close().catch(()=>{return})}};y=$e;try{let ae=await z({...M,type:"microphone-open",id:m(h),payload:{sampleRate:n.sampleRate}},ao);if(!ae||!("opened"in ae)||ae.opened!==!0)throw new f("HOST_REJECTED","Host did not open the microphone.");if(await u,y!==$e)throw new f("DISCONNECTED","The microphone closed while it was opening.")}catch(ae){if(y===$e)y=null;throw $e.release(),Xe(),ae}return{stream:v.stream,close:()=>{if(y!==$e)return;y=null,$e.release(),Xe()},onEnded:(ae)=>(D.add(ae),()=>{D.delete(ae)})}},xe=(o)=>{if(!Dn(o)||!Gr(o))return;o.preventDefault(),ye()},Ve=(o)=>{if(!Dn(o)||o.key!=="Escape"||S?.surface!=="popover"||!S.popover)return;o.preventDefault(),Rt(S.popover.id,"escape").catch(()=>{return})},Fe=()=>{let o=S?.surface==="popover"?S.popover:void 0;if(!o)return;let n=_e||oe;if(ne===n)return;ne=n,xt(o.id,n).catch(()=>{return})},Be=()=>{if(S?.surface!=="popover"||_e)return;_e=!0,Fe()},At=(o)=>{if(S?.surface!=="popover"||o.relatedTarget!==null||!_e)return;_e=!1,Fe()},Ot=()=>{if(S?.surface!=="popover"||oe)return;oe=!0,Fe()},gt=()=>{if(S?.surface!=="popover"||!oe)return;oe=!1,Fe()},Te=(o,n=1024)=>{if(!o.trim()||o.length>n)throw new f("HOST_REJECTED",`Identity must contain 1 to ${n} characters.`)},lt=async(o,n)=>{if(o.kind!=="projects")Te(o.projectId);let u=m(h);ie.set(u,n);try{await H({...M,type:"workspace-subscribe",id:m(h),payload:{subscriptionId:u,query:o}})}catch(E){if(ie.delete(u),!J)N({...M,type:"workspace-unsubscribe",id:m(h),payload:{subscriptionId:u}});throw E}return()=>{if(!ie.delete(u)||J)return;N({...M,type:"workspace-unsubscribe",id:m(h),payload:{subscriptionId:u}})}},Jt=async(o,n)=>{if(o.kind==="session")Te(o.sessionId);if(o.kind==="project")Te(o.projectId);let u=m(h);Y.set(u,n);try{await H({...M,type:"shells-subscribe",id:m(h),payload:{subscriptionId:u,scope:o}})}catch(E){if(Y.delete(u),!J)N({...M,type:"shells-unsubscribe",id:m(h),payload:{subscriptionId:u}});throw E}return()=>{if(!Y.delete(u)||J)return;N({...M,type:"shells-unsubscribe",id:m(h),payload:{subscriptionId:u}})}},qe=async(o)=>{if("key"in o&&(o.key.length===0||o.key.length>no))throw new f("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(o.op==="set"&&!tt(o.value))throw new f("HOST_REJECTED","Storage values must be JSON.");if(o.op==="set"&&new TextEncoder().encode(JSON.stringify(o.value)).length>ro)throw new f("HOST_REJECTED","Storage value exceeds 64 KiB.");if(o.scope==="device"&&S?.features?.deviceStorage!==!0)throw new f("UNSUPPORTED","This host does not support device storage.");let n=await z({...M,type:"storage",id:m(h),payload:o});if(!n||!("storage"in n)||n.op!==o.op)throw new f("HOST_REJECTED","Host did not return storage data.");return n},Rt=(o,n)=>S?.features?.popovers!==!0&&!(S?.surface==="popover"&&S.popover?.id===o)?Promise.reject(new f("UNSUPPORTED","This host does not support popovers.")):H({...M,type:"popover-close",id:m(h),payload:n?{id:o,reason:n}:{id:o}}),xt=(o,n)=>S?.features?.popovers!==!0&&!(S?.surface==="popover"&&S.popover?.id===o)?Promise.reject(new f("UNSUPPORTED","This host does not support popovers.")):H({...M,type:"popover-anchor",id:m(h),payload:{id:o,active:n}});return t.addEventListener("keydown",Ve,!0),t.addEventListener("pointerover",Be),t.addEventListener("pointermove",Be),t.addEventListener("pointerout",At),t.addEventListener("focus",Ot),t.addEventListener("blur",gt),{onAction:(o)=>(se=o,()=>{if(se===o)se=null}),...Gn(z,()=>m(h),Te,(o)=>Promise.reject(new f("HOST_REJECTED",o))),onProjects:(o)=>lt({kind:"projects"},(n)=>{if(n.kind==="projects")o(n)}),onWorktrees:(o,n)=>lt({kind:"worktrees",projectId:o},(u)=>{if(u.kind==="worktrees")n(u)}),onSessions:(o,n)=>lt({kind:"sessions",projectId:o},(u)=>{if(u.kind==="sessions")n(u)}),onRunningShells:(o,n)=>Jt(o,n),readShellOutput:async(o,n)=>{Te(o,bt);let u=n?.cursor;if(u!==void 0&&(!Number.isInteger(u)||u<0))throw new f("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let E=n?.tailBytes;if(E!==void 0&&(!Number.isInteger(E)||E<1||E>It))throw new f("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${It}.`);let v=await z({...M,type:"shell-output",id:m(h),payload:{shellId:o,cursor:u,tailBytes:E}});if(!v||typeof v.output!=="string"||!Number.isFinite(v.cursor))throw new f("HOST_REJECTED","Host did not return shell output.");return v},stopShell:async(o)=>{if(Te(o,bt),(await z({...M,type:"shell-stop",id:m(h),payload:{shellId:o}}))?.stopped!==!0)throw new f("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(o,n)=>{Te(o),await H({...M,type:"open-session",id:m(h),payload:{sessionId:o,messageId:n?.messageId}})},storage:{get:async(o,n)=>{let u=$t(n),E={op:"get",key:o};if(u)E.scope=u;let C=await qe(E);return C.op==="get"&&C.found?C.value:void 0},set:async(o,n,u)=>{let E=$t(u),C={op:"set",key:o,value:n};if(E)C.scope=E;await qe(C)},delete:async(o,n)=>{let u=$t(n),E={op:"delete",key:o};if(u)E.scope=u;await qe(E)},keys:async(o)=>{let n=$t(o),u={op:"keys"};if(n)u.scope=n;let E=await qe(u);if(E.op!=="keys")throw new f("HOST_REJECTED","Expected storage keys.");return E.keys}},onReady:(o)=>{if(c.add(o),S)o(S);return()=>{c.delete(o)}},onDirectory:(o)=>{if(d.add(o),S)o(S.directory);return()=>{d.delete(o)}},onSession:(o)=>{if(a.add(o),S)o(S.session);return()=>{a.delete(o)}},onSessionLifecycle:(o)=>{if(_.add(o),G)o(G);return()=>{_.delete(o)}},onConnection:(o)=>{if(l.add(o),S)o(S.connection);return()=>{l.delete(o)}},onSettings:(o)=>{if(x.add(o),S)o(S.settings);return()=>{x.delete(o)}},onItem:(o)=>{if(U.add(o),S)o(S.item);return()=>{U.delete(o)}},onBlock:(o)=>{if(L.add(o),S?.block)o(S.block);return()=>{L.delete(o)}},onServiceEvent:(o)=>(O.add(o),()=>{O.delete(o)}),onStatusControl:(o)=>(Q.add(o),()=>{Q.delete(o)}),onPopoverClosed:(o)=>(te.add(o),()=>{te.delete(o)}),setStatusControls:(o)=>{if(S?.features?.statusControls!==!0)return Promise.reject(new f("UNSUPPORTED","This host does not support status controls."));if(!cn(o))return Promise.reject(new f("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return H({...M,type:"status-controls",id:m(h),payload:{controls:o}})},openPopover:(o)=>{if(S?.features?.popovers!==!0)return Promise.reject(new f("UNSUPPORTED","This host does not support popovers."));if(!uo(o))return Promise.reject(new f("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return H({...M,type:"popover-open",id:m(h),payload:o})},closePopover:Rt,setPopoverAnchorActive:xt,onResolve:(o)=>(ke=o,()=>{if(ke===o)ke=null}),toast:(o)=>{let n=o.message.trim();if(!n||n.length>yt)return Promise.reject(new f("HOST_REJECTED",`Toast message must contain 1 to ${yt} characters.`));if(o.copy&&o.copy!==!0&&(!o.copy.text.length||o.copy.text.length>Ct))return Promise.reject(new f("HOST_REJECTED",`Toast copy text must contain 1 to ${Ct} characters.`));return H({channel:g,v:R,type:"toast",id:m(h),payload:{...o,message:n}})},openUrl:(o)=>H({channel:g,v:R,type:"open-url",id:m(h),payload:{url:o}}),...fn(H,()=>m(h),(o)=>Promise.reject(new f("HOST_REJECTED",o))),answerBlock:(o)=>H({channel:g,v:R,type:"block-answer",id:m(h),payload:{text:o.trim().slice(0,To)}}),writeClipboard:(o)=>H({channel:g,v:R,type:"clipboard-write",id:m(h),payload:{text:o}}),compose:(o)=>H({channel:g,v:R,type:"compose",id:m(h),payload:o}),attach:(o)=>H({channel:g,v:R,type:"attach",id:m(h),payload:Ke(o)}),startSession:async(o)=>{if(o.projectId!==void 0)Te(o.projectId);let n=o.worktree;if(n&&n!==!0)if(n.kind==="existing")Te(n.directory);else{if(n.name!==void 0)Te(n.name,200);if(n.baseBranch!==void 0)Te(n.baseBranch,200)}let u=await z({channel:g,v:R,type:"start-session",id:m(h),payload:Oo(o)},e.requestTimeoutMs??180000);if(!So(u))throw new f("HOST_REJECTED","Host did not return a session.");return u},prompt:(o)=>z({channel:g,v:R,type:"prompt",id:m(h),payload:go(o)}).then((n)=>{if(!fo(n))throw new f("HOST_REJECTED","Host did not return a prompt result.");return n}),...Ln(H,()=>m(h),(o,n)=>Promise.reject(new f(o,n)),()=>S?.features?.sessionLinks===!0),close:()=>H({channel:g,v:R,type:"close",id:m(h)}),oauthStart:()=>H({channel:g,v:R,type:"oauth-start",id:m(h)}),oauthDisconnect:()=>H({channel:g,v:R,type:"oauth-disconnect",id:m(h)}),request:(o)=>(Pt(o.path)?z({channel:g,v:R,type:"request",id:m(h),payload:o}):$n()).then((n)=>{if(!Gt(n))throw new f("HOST_REJECTED","Host request result was empty.");return n}),serviceRequest:(o)=>(Pt(o.path)?z({channel:g,v:R,type:"service-request",id:m(h),payload:o}):$n()).then((n)=>{if(!Gt(n))throw new f("HOST_REJECTED","Host service request result was empty.");return n}),serviceStatus:()=>z({channel:g,v:R,type:"service-status",id:m(h)}).then((o)=>{if(!bo(o))throw new f("HOST_REJECTED","Host did not return service status.");return o}),readFile:(o)=>(ot(o)?z({channel:g,v:R,type:"file-read",id:m(h),payload:{path:o}}):Dt()).then((n)=>{if(!Io(n))throw new f("HOST_REJECTED","Host did not return file content.");return n}),writeFile:(o,n)=>{if(!ot(o))return Dt();if(n.length>wt)return Promise.reject(new f("FILE_TOO_LARGE",`Content is over ${wt} characters.`));return z({channel:g,v:R,type:"file-write",id:m(h),payload:{path:o,content:n}}).then((u)=>{if(!ko(u))throw new f("HOST_REJECTED","Host did not confirm the write.");return u})},listDir:(o)=>(ot(o)?z({channel:g,v:R,type:"file-list",id:m(h),payload:{path:o}}):Dt()).then((n)=>{if(!Mo(n))throw new f("HOST_REJECTED","Host did not return directory entries.");return n}),stat:(o)=>(ot(o)?z({channel:g,v:R,type:"file-stat",id:m(h),payload:{path:o}}):Dt()).then((n)=>{if(!yo(n))throw new f("HOST_REJECTED","Host did not return file status.");return n}),generate:(o)=>{let n=o.prompt.trim(),u=o.system?.trim();if(n.length===0||n.length>Nt)return Promise.reject(new f("HOST_REJECTED",`Prompt must be 1 to ${Nt} characters.`));if(u!==void 0&&(u.length===0||u.length>Lt))return Promise.reject(new f("HOST_REJECTED",`System prompt must be 1 to ${Lt} characters.`));let E=o.maxOutputTokens===void 0?void 0:Math.min(mo,Math.max(1,Math.floor(o.maxOutputTokens)));if(E!==void 0&&!Number.isFinite(E))return Promise.reject(new f("HOST_REJECTED","maxOutputTokens must be a number."));let C={prompt:n};if(u!==void 0)C.system=u;if(E!==void 0)C.maxOutputTokens=E;return z({channel:g,v:R,type:"generate",id:m(h),payload:C},e.requestTimeoutMs??Ao).then((v)=>{if(!Co(v))throw new f("HOST_REJECTED","Host did not return generated text.");return v})},onLateGenerateResult:(o)=>{q.add(o);for(let n of re.splice(0))A([o],n);return Me(),()=>{q.delete(o)}},openMicrophone:Re,setBadge:(o)=>H({channel:g,v:R,type:"badge",id:m(h),payload:{count:Ro(o)}}),setHeight:(o)=>H({channel:g,v:R,type:"resize",id:m(h),payload:{height:xo(o)}}),onFileOpen:(o)=>{if(ge.add(o),!Z)Z=!0,t.addEventListener("keydown",xe,!0);if(T)o(T);return()=>{ge.delete(o)}},onFileSnapshot:(o)=>(Ae=o,()=>{if(Ae===o)Ae=null}),onFileSaved:(o)=>(P.add(o),()=>{P.delete(o)}),reportFileChange:(o)=>Qe({...M,type:"file-change",payload:{dirty:o.dirty,edited:o.edited}}),requestFileSave:ye,reportFileUnsupported:()=>Qe({...M,type:"file-unsupported"}),dispose:()=>{for(let o of ie.keys())N({...M,type:"workspace-unsubscribe",id:m(h),payload:{subscriptionId:o}});ie.clear();for(let o of Y.keys())N({...M,type:"shells-unsubscribe",id:m(h),payload:{subscriptionId:o}});if(Y.clear(),y)Xe(),y.release(),y=null;if(J=!0,ke=null,se=null,Ae=null,ge.clear(),P.clear(),Z)t.removeEventListener("keydown",xe,!0);t.removeEventListener("message",Ee),t.removeEventListener("keydown",Ve,!0),t.removeEventListener("pointerover",Be),t.removeEventListener("pointermove",Be),t.removeEventListener("pointerout",At),t.removeEventListener("focus",Ot),t.removeEventListener("blur",gt);for(let o of j.values())clearTimeout(o.timer),o.reject(new f("HOST_UNAVAILABLE","Host client was disposed."));j.clear(),c.clear(),d.clear(),a.clear(),_.clear(),l.clear(),x.clear(),U.clear(),L.clear(),O.clear(),Q.clear(),te.clear(),q.clear(),re.length=0}}};var Hn=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Vs=new Set(Hn);var Xn=["none","agent","user"];var Bs=new Set(Xn);var Dr=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],$r=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Vn=(e,t)=>{t.style.colorScheme=e.mode;for(let[r,s]of Dr)t.style.setProperty(r,e.tokens[s]);for(let[r,s,c]of $r){let d=e.tokens[c]??"";t.style.setProperty(r,d),t.style.setProperty(s,d)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},wo=(e,t)=>{if(Vn(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var Hr={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},X=(e,t)=>`var(--${e}, var(--oc-${Hr[e]}, ${t}))`,Ge=X("surface-background","transparent"),Xt=X("surface-elevated","transparent"),nt=X("surface-elevated-foreground","inherit"),me=X("surface-foreground","inherit"),F=X("surface-muted-foreground","gray"),Xr=X("surface-muted","transparent"),ze=X("interactive-border","currentColor"),de=X("interactive-hover","transparent"),je=X("interactive-active","transparent"),No=X("interactive-selection","transparent"),Lo=X("interactive-selection-foreground","inherit"),Pe=X("primary","currentColor"),Po=X("primary-text","inherit"),Go=X("error-text","inherit"),Vr=X("font-sans","inherit"),Do=X("font-mono","monospace"),Kn=X("radius","9px"),$o=`calc(${Kn} - 2px)`,Fn=`calc(${Kn} - 4px)`,B=(e,t,r="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${r})`,Bn=`background-image: linear-gradient(${de}, ${de});`,Ho=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,Xo="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Wn="box-shadow: var(--oc-sdk-lit);",Vo=`inset 0 0.5px 0 0 ${B(me,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Fr=`
:root {
  --oc-sdk-edge: ${B(me,16)};
  --oc-sdk-field-bg: ${Xt};
  --oc-sdk-raised-bg: ${Ge};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${B(me,14)};
  --oc-sdk-field-bg: ${B(Ge,50,Xt)};
  --oc-sdk-raised-bg: ${Xt};
  --oc-sdk-field-lift: ${Vo};
  --oc-sdk-raised-lift: ${Vo};
  --oc-sdk-lit: ${Vo};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Ht=(e)=>{let t=X(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${X(`${e}-text`,"inherit")}; }`},i=(e)=>`calc(${e}rem / 14)`,Br=`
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
`,zn=`${Fr}
.oc-sdk { color: ${me}; font-family: ${Vr}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Bn} }
.oc-sdk-mono { font-family: ${Do}; }
.oc-sdk-muted { color: ${F}; }
${Ht("success")}${Ht("warning")}${Ht("error")}${Ht("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${Pe}; --oc-sdk-tone-text: ${Po}; }

.oc-sdk-btn { border-radius: ${$o}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Fn}; }
.oc-sdk-btn[data-variant="default"] { color: ${Po}; background: ${B(Pe,10,Ge)}; border-color: ${B(Pe,12)}; ${Wn} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${B(Pe,16,Ge)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${B(Pe,22,Ge)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Xr}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${je}, ${je}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${nt}; ${Xo} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${je}, ${je}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${de}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${je}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${X("status-error","red")}; color: ${Go}; background: ${B("var(--oc-sdk-tone)",7,Ge)}; border-color: ${B("var(--oc-sdk-tone)",12)}; ${Wn} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${B("var(--oc-sdk-tone)",9,Ge)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${B("var(--oc-sdk-tone)",11,Ge)}; box-shadow: none; }

.oc-sdk-field-note { color: ${F}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Go}; }
.oc-sdk-input { border-radius: ${$o}; background: var(--oc-sdk-field-bg); color: ${nt}; ${Ho("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${F}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Ho(B(me,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Ho(X("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Do}; }

.oc-sdk-search-icon { color: ${F}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${Pe}; }
.oc-sdk-search-clear { border-radius: ${Fn}; color: ${F}; }
.oc-sdk-search-clear:hover { background: ${de}; color: ${me}; }

.oc-sdk-trigger { border-radius: ${$o}; background: var(--oc-sdk-raised-bg); color: ${nt}; ${Xo} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${je}, ${je}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${F}; }
.oc-sdk-trigger-chevron { color: ${F}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${nt}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Xt}; background-clip: padding-box; color: ${nt}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${de}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${No}; color: ${Lo}; }
.oc-sdk-option-check { color: ${me}; }
.oc-sdk-option[data-destructive="true"] { color: ${Go}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${B(X("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${F}; }
.oc-sdk-popup-empty { color: ${F}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${ze}; border-radius: 4px; color: ${me}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${B(me,60,ze)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${ze}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${Ge}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${Pe}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Bn} }
.oc-sdk-check-desc { color: ${F}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${B(me,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${F}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${me}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Lo}; background: ${No}; border-color: ${ze}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${nt}; background: var(--oc-sdk-raised-bg); ${Xo} }
.oc-sdk-tab-count { color: ${F}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${B(me,6)}; color: ${F}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${B("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${de}; }
.oc-sdk-row[aria-selected="true"] { background: ${No}; color: ${Lo}; }
.oc-sdk-row-lead { font-family: ${Do}; color: ${F}; }
.oc-sdk-row-sub { color: ${F}; }
.oc-sdk-row-meta { color: ${F}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${F}; }

.oc-sdk-empty-body { color: ${F}; }

.oc-sdk-spinner { color: ${F}; }
.oc-sdk-spinner-ring { border-color: ${ze}; border-top-color: ${Pe}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${B("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${F}; }

.oc-sdk-separator { color: ${F}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${B(ze,40)}; }

.oc-sdk-progress-label { color: ${F}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${B(me,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${Pe}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${X("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${X("success-text","inherit")}; }

.oc-sdk-text a { color: ${Po}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${B(ze,60)}; }
`,ce=`
${oo}
${Br}
${zn}`;var jn=`/* One motion rule: whatever appears, leaves or changes eases at this speed. */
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
`;var st={zh:{unit:"tok/s",now:"当前",toolRunning:"工具执行中",waitingPermission:"等授权",waitingQuestion:"等回答",connecting:"连接中",reconnecting:"重连中",noService:"需在 设置 → 扩展 里允许本地服务",noAccess:"需在 设置 → 扩展 里允许 Gauge 读取会话",unreachable:"连不上服务端事件流",measured:"实测",estimated:"估计",noReasoning:"无推理数据",lastReply:"上轮",lastStep:"上一步",engineSpeed:"引擎速度",tooShort:"时长不足，无法测速",ended:"已结束",failed:"上轮失败",sessionTotals:"会话用量",facts:"引擎与设备",took:"用时",mostly:"主要是",totalMemory:"总内存",askYou:"等你",read:"读取提示",wait:"等待",write:"生成",tool:"工具",speed:"平均速度",firstWord:"首字",reading:"读取提示",compacting:"正在整理上下文",noReplyYet:"尚无回复",render:"渲染",queued:"排队",left:"剩余",model:"模型",cost:"已计费",tokens:"tokens",listValue:"按表价计",noPrice:"无公开价格",unpricedSteps:"无公开价格",olderNotPriced:"更早的步骤未计价",cacheHit:"缓存命中",clock30:"30秒",clock5:"5分钟",clock60:"1小时",clockAria:"生成速度时间轴，点按切换窗口",step:"单步",total:"累计",tree:"子代理",subagent:"子代理",engineHolds:"引擎载有",thisModel:"当前模型",ago:"前",memory:"内存",swap:"交换",pressure:"压力",normal:"正常",warning:"警告",critical:"严重"},en:{unit:"tok/s",now:"now",toolRunning:"running tool",waitingPermission:"waiting for permission",waitingQuestion:"waiting for answer",connecting:"connecting",reconnecting:"reconnecting",noService:"Allow the local service in Settings → Extensions",noAccess:"Allow Gauge to read your sessions in Settings → Extensions",unreachable:"cannot reach the server stream",measured:"measured",estimated:"estimated",noReasoning:"no reasoning data",lastReply:"Last reply",lastStep:"Last step",engineSpeed:"Engine speed",tooShort:"too short to rate",ended:"ended",failed:"last turn failed",sessionTotals:"Session totals",facts:"Engine & machine",took:"Took",mostly:"Mostly",totalMemory:"Total",askYou:"waiting on you",read:"reading",wait:"waiting",write:"writing",tool:"tools",speed:"Average",firstWord:"First word",reading:"reading prompt",compacting:"compacting",noReplyYet:"no reply yet",render:"render",queued:"queued",left:"left",model:"Model",cost:"Billed",tokens:"tokens",listValue:"At list price",noPrice:"no published price",unpricedSteps:"with no published price",olderNotPriced:"older steps not priced",cacheHit:"Cache hit",clock30:"30s",clock5:"5m",clock60:"1h",clockAria:"Generation clock. Tap to change the window",step:"step",total:"total",tree:"Subagents",subagent:"subagent",engineHolds:"Engine holds",thisModel:"this model",ago:"ago",memory:"Memory",swap:"Swap",pressure:"Pressure",normal:"normal",warning:"warning",critical:"critical"}};function Yn(e,t=st.en){if(!e||e.state==="open")return"";if(e.state==="retrying")return t.reconnecting;return e.state==="off"?t.unreachable:t.connecting}function Bo(e,t,r,s=160,c=0.4){let d=1-Math.exp(-Math.max(0,r)/s),a=e+(t-e)*d;return Math.abs(t-a)<c?t:a}function Jn(){let e=new Map,t=null,r=null,s=null;return(c,d,a=!1)=>{if(!c.length)return e.clear(),t=r=s=null,[];let _=t===null?0:Math.min(200,Math.max(0,d-t)),l=new Map,x=s,U=c.map((L)=>{let O=Number.isFinite(L.v)?Math.min(1,Math.max(0,L.v)):0,Q=e.get(L.t)??(r!==null&&L.t>r?x??O:O),te=a?O:Bo(Q,O,_,160,0.0001);return l.set(L.t,te),x=te,{t:L.t,v:te}});return e=l,t=d,r=c.at(-1).t,s=U.at(-1).v,U}}function Qn(e,t,r=100){let s=Math.max(1,...t);if(!Number.isFinite(e)||e<=0)return s;if(s>=e)return s;return e+(s-e)*(1-0.94**(Math.max(0,r)/100))}function qn(e,t="series"){let r=e[t];if(!r||!Array.isArray(r.v))return[];let s=t==="seriesWide"?1e4:t==="seriesLong"?1000:250,c=r.step>0?r.step:s,d=Array.isArray(r.d)&&r.d.length===r.v.length?r.d:null;return r.v.map((a,_)=>({t:r.t0+(d?d[_]:_*c),v:a}))}function Zn(e){let t=Array.isArray(e)?e:[],r=(l)=>l.toFixed(1);if(t.length===0)return"";if(t.length===1)return`M ${r(t[0].x)},${r(t[0].y)}`;let s=t.length,c=[],d=[];for(let l=0;l<s-1;l+=1)c[l]=t[l+1].x-t[l].x,d[l]=(t[l+1].y-t[l].y)/c[l];let a=Array(s);a[0]=d[0],a[s-1]=d[s-2];for(let l=1;l<s-1;l+=1)a[l]=d[l-1]*d[l]<=0?0:(d[l-1]+d[l])/2;for(let l=0;l<s-1;l+=1)if(d[l]===0)a[l]=0,a[l+1]=0;else{let x=a[l]/d[l],U=a[l+1]/d[l],L=x*x+U*U;if(L>9){let O=3/Math.sqrt(L);a[l]=O*x*d[l],a[l+1]=O*U*d[l]}}let _=`M ${r(t[0].x)},${r(t[0].y)}`;for(let l=0;l<s-1;l+=1){let x=t[l].x,U=t[l].y,L=t[l+1].x,O=t[l+1].y,Q=x+c[l]/3,te=U+a[l]*c[l]/3,q=L-c[l]/3,re=O-a[l+1]*c[l]/3;_+=` C ${r(Q)},${r(te)} ${r(q)},${r(re)} ${r(L)},${r(O)}`}return _}var Ye=window.matchMedia("(prefers-reduced-motion: reduce)");function er(e,t){return e?.state==="saved"&&e.endedAt>0&&t-e.endedAt>=60000?e.endedAt:null}function tr(e,t,r,s,c){let d=[];for(let[_,l]of t??[]){if(l<=r||_>=s)continue;let x=(U)=>((U-r)*c/(s-r)).toFixed(1);d.push(`M${x(Math.max(r,_))},2H${x(Math.min(s,l))}`)}let a=d.join(" ");if(e.getAttribute("d")!==a)e.setAttribute("d",a)}function or(e,t){let r=e.querySelector("svg"),s=r.querySelector(".spark-line"),c=r.querySelector(".spark-area"),d=r.querySelector(".prompt-marks"),a=e.querySelector(".win"),_=Jn(),l=[30,300,3600],x=l[0],U=null,L=[],O=1,Q=0,te=0,q=null,re;function ke(P,Ae=!1){if(!U||e.disabled)return;let T=!Ye.matches&&q===null,Z=U.status==="streaming"&&x===30?30:200;if(!Ae&&(!T||P-te<Z))return;let j=T?Math.min(1500,Math.max(0,P-Q)):0,ie=x*1000,Y=L.at(-1)?.t,J=Ye.matches&&Y&&U.generatedAt-Y<ie?Y:U.generatedAt,h=q??J+j,S=h-ie,G=Math.max(1,r.clientWidth),_e=18;r.setAttribute("viewBox",`0 0 ${G} ${_e}`),tr(d,U.gauge?.bands,S,h,G);let oe=L.filter((A)=>A.t>=S&&A.t<=h),ne=Math.max(1,...oe.map((A)=>A.v));O=T?Qn(O,[ne],Math.min(200,P-te)):ne,te=P;let y=_(oe.map((A)=>({t:A.t,v:A.v/O})),P,!T),we=!oe.some((A)=>A.v>0);e.toggleAttribute("data-resting",we);let N=`M0,17 H${G}`,Me="";if(!we){let A=y.map((Ee)=>({x:(Ee.t-S)*G/ie,y:17-16*Ee.v}));if(oe.at(-1).v===0)A.at(-1).y=17;N=Zn(A),Me=`${N} L${A.at(-1).x.toFixed(1)},18 L${A[0].x.toFixed(1)},18 Z`}if(s.getAttribute("d")!==N)s.setAttribute("d",N);if(c.getAttribute("d")!==Me)c.setAttribute("d",Me)}function se(P,Ae){let T=performance.now();if(U!==P)Q=T;U=P,re=Ae,q=P?er(P.recording,P.generatedAt):null;let Z=x===3600&&P?.seriesWide?.v?.length?"seriesWide":x>30?"seriesLong":"series";L=P?qn(P,P[Z]?.v?.length?Z:"series"):[];let j=x===30?re.clock30:x===300?re.clock5:re.clock60;a.textContent=q===null?j:`${j} · ${re.ended}`,e.setAttribute("aria-label",`${re.clockAria}: ${a.textContent}`),e.title=q===null?a.textContent:`${a.textContent} · ${new Date(q).toLocaleString()}`,ke(T,!0)}function ge(){x=l[0],O=1,U=null,_([],0);for(let P of[s,c,d])P.removeAttribute("d")}return e.addEventListener("click",()=>{x=l[(l.indexOf(x)+1)%l.length],O=1,_([],0),se(U,re),t?.()}),{update:se,paint:ke,reset:ge,get seconds(){return x}}}var W=(e,t,r)=>{let s=document.createElement(e);if(t)s.className=t;if(r!==void 0)s.textContent=r;return s};function Et(e){let t=Number(e)||0;if(t>=1e9)return`${(t/1e9).toFixed(t>=10000000000?0:1)}B`;if(t>=1e6)return`${(t/1e6).toFixed(t>=1e8?0:1)}M`;if(t>=1e4){let r=Math.round(t/1000);return r>=1000?`${(t/1e6).toFixed(1)}M`:`${r}k`}if(t>=1000)return`${(t/1000).toFixed(1)}k`;return String(Math.round(t))}function Je(e,t=0){let s=((Number(e)||0)*100).toFixed(t);if(t>0)s=s.replace(/\.?0+$/,"");return`${s}%`}function nr(e){let t=Number(e)||0;if(t<=0)return"—";if(t<1000)return`${Math.round(t)} ms`;return`${(t/1000).toFixed(t<1e4?1:0)} s`}function Wo(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`$${e.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}`;return`$${e.toFixed(Math.abs(e)>=10?2:4)}`}var rr=`.totals-grid {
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
`;var sr=[{key:"input",label:"In",share:"prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included, and their share of the prompt"},{key:"output",label:"Out",share:"generated",hint:"tokens written in the answers, subagents included, and their share of the generated tokens"},{key:"reasoning",label:"Think",share:"generated",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}];function ir(e){let t=e.getRootNode();(t.head??t).append(W("style","",rr));let r=new Map;e.textContent="";for(let s of sr){let c=W("div",["cell",s.top?"cell-top":""].filter(Boolean).join(" ")),d=W("span","cell-label",s.label),a=W("span","cell-value","0"),_=W("i","cell-share","");a.append(_),c.append(d,a),c.title=s.hint,e.append(c),r.set(s.key,{value:a,share:_})}return r}function ar(e,t){let r=t.totals??{},s=r.prompt||0,c=r.generated||0;for(let d of sr){let a=e.get(d.key);if(!a)continue;if(!t.totals){a.value.firstChild.textContent="—",a.share.textContent="";continue}let _=r[d.key]??0;if(d.key==="ttft"){a.value.firstChild.textContent=t.live?.ttftMs>0?nr(t.live.ttftMs):"—",a.share.textContent="";continue}if(d.key==="cacheHitRate"){a.value.firstChild.textContent=s>0?Je(_,2):"—",a.share.textContent="";continue}if(a.value.firstChild.textContent=Et(_),d.key==="cacheRead"){a.share.textContent=r.cacheWrite>0?`write ${Et(r.cacheWrite)}`:"";continue}let l=d.share==="prompt"?s:d.share==="generated"?c:0;a.share.textContent=l>0?Je(_/l,1):""}}var cr=(e)=>{let t=e.trim();if(!t)return"";let s=(t.split(":")[0]??"").toLowerCase();return s.endsWith("-gguf")?s.slice(0,-5):s},lr=(e,t)=>{let r=cr(e),s=cr(t);if(!r||!s)return!1;if(r===s)return!0;return r.endsWith(`/${s}`)||s.endsWith(`/${r}`)};var Tt=["read","wait","write","tool"],He=(e,t)=>t==="read"?e.readMs:t==="wait"?e.waitMs:t==="write"?e.writeMs:e.toolMs,dr=(e)=>{let t=null;for(let r of Tt)if(He(e,r)>0&&(t===null||He(e,r)>He(e,t)))t=r;return t},pr=(e)=>{let t=e;if(!t||typeof t!=="object")return null;if(![t.totalMs,t.readMs,t.waitMs,t.writeMs,t.toolMs].every((c)=>typeof c==="number"&&Number.isFinite(c)&&c>=0))return null;let s=t;if(s.totalMs<=0||Math.abs(s.readMs+s.waitMs+s.writeMs+s.toolMs-s.totalMs)>1)return null;return s};var Oe="—",it=(e)=>Number.isFinite(e)?e===0?"0":e.toFixed(e>=100?0:1):Oe,Ko=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:Oe,St=(e)=>`${100*Math.max(0,Math.min(1,e||0))}%`,at=(e)=>{if(!Number.isFinite(e))return Oe;let t=Math.round(e/1000);if(t<60)return`${e<1e4?(e/1000).toFixed(1):t}s`;if(t<3600)return`${Math.floor(t/60)}m${t%60?` ${t%60}s`:""}`;return`${Math.floor(t/3600)}h ${Math.floor(t%3600/60)}m`},K=(e,t)=>{if(e.textContent!==t)e.textContent=t};function ur(e,{onWindow:t,totals:r=!1,expandedClock:s}={}){let c=e.attachShadow({mode:"open"}),d=W("div");d.id="root",d.innerHTML=`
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
    <div class="rows" id="facts" role="group"></div>`,c.append(W("style","",jn),d);let a=(p)=>d.querySelector(p),_=a(".hero"),l=a(".dot"),x=a(".value"),U=a(".unit"),L=a(".cap"),O=a(".state"),Q=a(".notice"),te=a(".notice-slot"),q=a(".band"),re=a(".rule"),ke=a(".rule .fill"),se=a(".sparkrow"),ge=or(se,t),P=a(".rows"),Ae=new Map,T=st.en,Z=!1,j=null,ie=!0,Y=null,J="",h="",S=null,G=null,_e=null,oe=null,ne=null,y=null,we=0,N=null,Me=!1,A=null,Ee=()=>!ie&&!document.hidden&&!Ye.matches;function z(){let p=Y?.gauge?.mac,k=p?.pressure==="warning"||p?.pressure==="critical",b=0;_.setAttribute("aria-expanded",String(Z));for(let[I,w]of Ae){let V=Z;if(I==="memory")V=Y?.gauge?.macSupported!==!1&&(Z||k);if(I==="tree")V=Z&&Y?.subagents?.running>0;if(!V&&j===I)j=null;let Se=V&&j===I;if(w.row.hidden=!V,w.row.inert=!V,V)w.row.style.setProperty("--row-delay",`${Math.min(b++,3)*40}ms`);w.row.classList.toggle("open",Se),w.button.setAttribute("aria-expanded",String(Se)),w.detail.inert=!Se}}_.addEventListener("click",()=>{if(Z=!Z,!Z)j=null;z()});function H(p){let k=W("div","row");k.dataset.fact=p,k.innerHTML=`<button type="button" class="line" aria-expanded="false" aria-controls="detail-${p}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${p}"></div></div>`;let b=k.querySelector("button"),I={row:k,button:b,label:k.querySelector(".k"),value:k.querySelector(".v"),detail:k.querySelector(".in")};return b.addEventListener("click",()=>{j=j===p?null:p,z()}),Ae.set(p,I),P.append(k),I}function M(p){let k=W("div","item"),b=W("span","k"),I=W("span","v");return k.append(b,I),p.append(k),(w,V,Se=!1)=>{k.hidden=Se,K(b,T[w]),K(I,V)}}function Qe(p,k){let b=W("div","meters"),I=Array.from({length:k},()=>{let w=W("div","meter"),V=W("i","fill");return w.append(V),b.append(w),V});return p.append(b),I}let ye=H("reply"),Xe=H("tree"),Re=H("model"),xe=H("memory"),Ve=W("div","segs"),Fe=W("div","sub"),Be=Tt.map((p)=>W("i",`seg ${p}`));Ve.append(...Be),ye.detail.append(Ve,Fe);let At=M(ye.detail),Ot=M(ye.detail),gt=M(ye.detail),Te=M(ye.detail),lt=M(Re.detail),Jt=M(Re.detail),qe=M(Re.detail),[Rt,xt]=Qe(Re.detail,2),o=M(Re.detail),n=W("div","sub id");Re.detail.append(n);let u=r?W("div","totals-grid"):null;if(u)u.setAttribute("role","group"),P.after(u);let E=u&&ir(u),[C]=Qe(xe.detail,1),v=M(xe.detail),D=M(xe.detail),$e=M(xe.detail),ae="";function fr(p){let k=p?.gauge,b=k?.lastTurn,I=pr(b?.split),w=Boolean(p?.turn?.active||p?.status==="streaming"||p?.status==="tool"),V=b?.askMs>=1000?b.askMs:0,Se=I?dr(I):null,We=V>0&&(!Se||V>He(I,Se));K(ye.label,T.took),K(ye.value,I?at(I.totalMs+(We?V:0)):Oe);let ee=Tt.filter((he)=>I&&He(I,he)>=50).map((he)=>`${at(He(I,he))} ${T[he]}`);if(V)ee.push(`${at(V)} ${T.askYou}`);if(K(Fe,ee.join(" · ")),Ve.hidden=!I,Be.forEach((he,to)=>{he.style.width=St(I?He(I,Tt[to])/I.totalMs:0)}),!w&&b?.endedAt&&b.endedAt!==A&&Me&&Ee())oe?.cancel(),oe=Ve.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});A=b?.endedAt,Me=w,At("mostly",We?T.askYou:Se?T[Se]:Oe);let be=b?.tokensPerSecond;Ot("speed",Number.isFinite(be)?`${it(be)} ${T.unit} · ${b.source==="estimate"?T.estimated:T.measured}`:Oe),gt("firstWord",at(w?p.live?.ttftMs:b?.ttftMs??p?.live?.ttftMs));let dt=k?.engineTps;Te("engineSpeed",`${it(dt)} ${T.unit}`,!(dt>0));let Ce=k?.chatModel,ve=k?.model,le=p?.cost;K(Re.label,T.model),K(Re.value,Ce?.name||Oe),K(n,Ce?.id||"");let Ne=[Ce&&ve&&lr(Ce.id,ve.id)?T.thisModel:ve?.name,ve?.quant].filter(Boolean).join(" · ");Re.button.title=[Ce?.id,ve&&`${T.engineHolds}: ${Ne}`].filter(Boolean).join(" · "),o("engineHolds",Ne||Oe),lt("cost",Wo(le?.billed?.total));let qt=le?.mode==="api"&&Number.isFinite(le.total)&&(le.coverage>0||!le.lowerBound);Jt("listValue",qt?`${le.lowerBound?"≥ ":""}${Wo(le.total)}`:p?.totals?.steps?T.noPrice:Oe);let Le=p?.live?.lastStep,pt=Le&&Le.total-Le.tokens+Le.cacheRead+Le.cacheWrite,et=pt>0?Le.cacheRead/pt:null,Ue=p?.totals?.prompt>0?p.totals.cacheHitRate:null;if(qe("cacheHit",Ue===null?Oe:`${et===null?Oe:Je(et,1)} ${T.step} · ${Je(Ue,1)} ${T.total}`),Rt.style.width=St(et),xt.style.width=St(Ue),u){if(u.hidden=!p?.totals,!u.hidden)ar(E,p)}let Ie=k?.mac;K(xe.label,T.memory);let Ar=["warning","critical"].includes(Ie?.pressure);K(xe.value,`${Ko(Ie?.usedBytes)}${Ar?` · ${T[Ie.pressure]}`:""}`),xe.row.classList.toggle("warning",Ie?.pressure==="warning"),xe.row.classList.toggle("critical",Ie?.pressure==="critical"),v("totalMemory",Ko(Ie?.totalBytes)),D("swap",Ko(Ie?.swapUsedBytes)),$e("pressure",T[Ie?.pressure]??Oe),C.style.width=St(Ie?.totalBytes>0?Ie.usedBytes/Ie.totalBytes:0);let Zt=p?.subagents?.active??[];K(Xe.label,T.tree),K(Xe.value,String(p?.subagents?.running??0));let eo=Zt.map((he,to)=>[he.title||`${T.subagent} ${to+1}`,`${it(he.tps)} ${T.unit}`,Number.isFinite(he.generated)&&`${Et(he.generated)} ${T.tokens}`].filter(Boolean).join(" · "));if(p?.subagents?.running>Zt.length)eo.push(`+${p.subagents.running-Zt.length}`);let en=JSON.stringify(eo);if(en!==ae)ae=en,Xe.detail.replaceChildren(...eo.map((he)=>W("div","sub",he)));z()}function Qt(p,k,b){return Ee()?p.animate([{opacity:k},{opacity:b}],{duration:200,easing:"ease-out"}):null}function hr(p,k,b=!1){let I=S;if(!k&&!I&&G)return;if(k&&!b)O.hidden=!1,K(O,k),b=O.scrollWidth>O.clientWidth+1;let w=k?b?Q:O:null;if(w===Q)O.hidden=!0,K(O,"");if(Q.hidden=w!==Q,K(Q,b?k:""),te.style.height=`${b?Q.offsetHeight:0}px`,h===p&&I===w)return;if(h=p,S=w,G?.cancel(),G=null,!w&&I===O&&Ee())O.setAttribute("aria-hidden","true"),G=Qt(O,1,0),G.onfinish=()=>{if(!S)O.hidden=!0,K(O,""),G=null};else{if(O.hidden=w!==O,O.removeAttribute("aria-hidden"),w!==O)K(O,"");if(w)G=Qt(w,0,1)}}function Yo(p){if(N=null,document.hidden)return;if(ne!==y)ne=Ee()?Bo(ne,y,Math.min(250,p-we),140,0.05):y,K(x,it(ne));if(we=p,ge.paint(p),Ee()&&(ne!==y||!se.disabled&&Qo()))N=requestAnimationFrame(Yo)}let Jo=0,Qo=()=>performance.now()<Jo;function Ze(p,k=""){Y=p,J=k;let b=p?.status,I=p?.gauge,w=p?.live?.lastStep,V=b==="streaming",Se=b==="idle",We=b?.startsWith("waiting-"),ee=!We&&I?.prompt?.total>0?I.prompt:null,be=Se&&!ee?I?.render:null,dt=I?.engineTps??w?.tps,Ce=Yn(p?.stream,T);if(y=null,!Ce&&Number.isFinite(p?.live?.tps))y=V?Math.max(0,p.live.tps):0;if(!Ee()||ne===null||y===null||ee&&y===0)ne=y;K(x,it(ne)),K(U,T.unit),U.hidden=y===null,x.classList.toggle("stale",!V||!(y>0));let ve=y===null?"":T.now;if(L.textContent!==ve)K(L,ve),L.hidden=!ve,_e?.cancel(),_e=ve?Qt(L,0,1):null;l.className=`dot ${Ce||We||b==="failed"?"wait":V||b==="tool"?"live":"idle"}`;let le=b,fe="",Ne=null;if(!p)le="notice",fe=k||T.connecting;else if(Ce&&!ee&&!be)le="connection",fe=Ce;else if(We)fe=b==="waiting-question"?T.waitingQuestion:T.waitingPermission;else if(ee){if(le=ee.kind,Ne=Math.min(1,Math.max(0,ee.processed/ee.total)),fe=`${le==="compaction"?T.compacting:T.reading} ${Je(Ne)}`,ee.processed>0&&ee.timeMs>0&&Ne<1)fe+=` · ${at((ee.total-ee.processed)*ee.timeMs/ee.processed)} ${T.left}`}else if(b==="tool")fe=T.toolRunning;else if(b==="failed")fe=T.failed;else if(be){le="render";let Ue=be.step;if(Ue?.max>0)Ne=Ue.value/Ue.max;fe=[Ue?`${T.render} ${Ue.value} / ${Ue.max}`:T.render,be.state!=="queued"&&be.startedAt&&at(p.generatedAt-be.startedAt),be.queued>0&&`${be.queued} ${T.queued}`].filter(Boolean).join(" · ")}else if(Number.isFinite(dt)){if(!s?.open)fe=`${T.lastStep} ${it(dt)} ${T.unit}`}else if(Se)if(w)fe=T.tooShort;else fe=I?.lastTurn||p.totals?.steps?T.lastReply:T.noReplyYet;hr(le,fe,Boolean(k));let qt=p&&(p.series?.v?.length||w||I?.lastTurn||V),Le=Ne!==null&&!(ee&&y>0),pt=Le?"progress":qt&&!We&&!s?.open?"curve":"none";if(q.dataset.view=pt,se.disabled=pt!=="curve",se.classList.toggle("tight",se.disabled),re.hidden=!Le,ke.style.width=St(Ne),ge.update(p,T),fr(p),p&&ie)d.getBoundingClientRect(),d.removeAttribute("data-still"),ie=!1;let et=p?.recording;if(Jo=p?.series?.v?.length&&!(et?.state==="saved"&&p.generatedAt-et.endedAt>=60000)?performance.now()+1500:0,N===null&&Ee()&&(y!==ne||!se.disabled&&Qo()))we=performance.now(),N=requestAnimationFrame(Yo)}function qo(){if(N!==null)cancelAnimationFrame(N);N=null,ie=!0,d.setAttribute("data-still","");for(let p of[G,_e,oe])p?.cancel();G=_e=oe=null,j=S=A=y=ne=null,h="",Z=Me=!1,ge.reset(),Ze(null)}function mr(p){T=p.locale?.toLowerCase().startsWith("zh")?st.zh:st.en,e.lang=T===st.zh?"zh":"en",e.dataset.pointer=p.device?.pointer??"",_.title=T.facts,P.setAttribute("aria-label",T.facts),u?.setAttribute("aria-label",T.sessionTotals),Ze(Y,J)}Ye.addEventListener("change",()=>{if(Ye.matches){for(let p of[G,_e,oe])p?.cancel();G=null,O.hidden=S!==O}Ze(Y,J)});let Zo=-1;return new ResizeObserver(()=>{if(e.clientWidth===Zo)return;Zo=e.clientWidth,requestAnimationFrame(()=>Ze(Y,J))}).observe(e),s?.addEventListener("toggle",()=>Ze(Y,J)),qo(),{render:Ze,reset:qo,configure:mr,get seconds(){return ge.seconds}}}var Yt=Uo(),jt=document.querySelector("#root"),ct=ur(jt,{totals:!0,onWindow:jo}),mt=null,zo="",ft=0,_r,ht=0,Kt=0,zt=!1,Er="Open a chat to read its usage.";new ResizeObserver(()=>{let e=Math.max(24,Math.ceil(jt.getBoundingClientRect().height)+2);if(!zt||e===Kt)return;Kt=e,Yt.setHeight(e).catch(()=>{if(e===Kt)Kt=0})}).observe(jt);async function Tr(e){if(e!==ft||!mt||document.hidden)return;try{let t=await Yt.serviceRequest({method:"GET",path:"/state",query:{session:mt,model:zo,surface:"status",window:String(ct.seconds)}});if(e!==ft)return;let r=JSON.parse(t.body);if(!r.ok)throw Error(r.error||"Gauge cannot read this session.");ct.render(r),ht=0}catch(t){if(e!==ft)return;ht++;let r=t instanceof f&&["NO_SERVICE","NOT_GRANTED","DISABLED"].includes(t.code);ct.render(null,r?"Allow the local service in Settings → Extensions.":t.message||"Gauge could not read this session.")}if(e===ft)_r=setTimeout(()=>void Tr(e),ht?Math.min(5000,500*2**ht):500)}function jo(){clearTimeout(_r),Tr(++ft)}function Sr(e){let t=e?.id??null,r=typeof e?.model==="string"?e.model:"";if(mt===t&&r===zo&&zt)return;if(!zt||mt!==t)ct.reset(),ht=0;if(zt=!0,mt=t,zo=r,!t)ct.render(null,Er);jo()}Yt.onReady((e)=>{wo(e,document.documentElement),ct.configure(e),Er=jt.lang==="zh"?"打开会话以查看用量。":"Open a chat to read its usage.",Sr(e.session)});Yt.onSession(Sr);document.addEventListener("visibilitychange",jo);})();
