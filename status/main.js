(()=>{var R="openchamber.sdk",x=1;var oo=`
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
`;function tn(e){let o=e.documentElement;if(o.hasAttribute("data-oc-scrollbar-activity"))return;o.setAttribute("data-oc-scrollbar-activity","");let r=new WeakMap;e.addEventListener("scroll",(i)=>{let c=i.target===e?o:i.target;if(!(c instanceof Element))return;if(!c.hasAttribute("data-oc-scrolling"))c.setAttribute("data-oc-scrolling","");let p=r.get(c);if(p!==void 0)clearTimeout(p);r.set(c,setTimeout(()=>{r.delete(c),c.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var hr=`(${tn.toString()})(document);`;var no=128,ro=65536;var It=128;var kt=65536;var so=8000,io=192000,ao=120000;var on=(e)=>{let o=[],r=0,i=0;return{push:(c)=>{o.push(c),i+=c.length;while(i-r>e&&o.length>1){let p=o.shift();i-=p?.length??0,r=0}},pull:(c)=>{let p=0;while(p<c.length&&o.length>0){let d=o[0],A=Math.min(c.length-p,d.length-r);if(c.set(d.subarray(r,r+A),p),p+=A,r+=A,r>=d.length)o.shift(),i-=d.length,r=0}c.fill(0,p)},clear:()=>{o.length=0,r=0,i=0},get size(){return i-r}}};var an=/^[a-z][a-z0-9-]{0,39}$/;var nn=(e)=>Object(e)===e&&!Array.isArray(e),co=(e,o)=>Object.keys(e).every((r)=>o.includes(r)),rn=(e)=>String(e)===e&&e.length>=1&&e.length<=60,sn=(e)=>String(e)===e&&e.length>=1&&e.length<=80,cn=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let r of e){if(!nn(r)||!an.test(r.id)||!rn(r.label))return!1;if(r.disabled!==void 0&&r.disabled!==!0&&r.disabled!==!1)return!1;if(o.has(r.id))return!1;if(o.add(r.id),r.kind==="button"){if(!co(r,["kind","id","label","disabled"]))return!1;continue}if(r.kind!=="select"||!co(r,["kind","id","label","value","options","disabled"]))return!1;if(!sn(r.value)||!Array.isArray(r.options)||r.options.length<1||r.options.length>16)return!1;let i=new Set;for(let c of r.options){if(!nn(c)||!co(c,["value","label"])||!sn(c.value)||!rn(c.label)||i.has(c.value))return!1;i.add(c.value)}if(!i.has(r.value))return!1}return!0};var ln=["{id}","{segment}","{segments+}"];var Qr=new Set(ln);var dn=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var ts=new Set(dn);var Mt=20000000,yt=256;var lo=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,pn=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let r=0;r<e.bytes.byteLength;r+=1)if(e.bytes[r]!==o.bytes[r])return!1;return!0};var un=/^[A-Za-z0-9_-]{1,80}$/;var _n=["left","right","top","bottom"];var En=(e,o=0,r={remaining:16000})=>{if(--r.remaining<0||o>=32)return!1;if(e===null)return!0;let i=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let c of i)if(!En(c,o+1,r))return!1;return!0},po=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(po);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(po)}return String(e)===e||Number.isFinite(e)},uo=(e)=>{try{if(String(e.id)!==e.id||!un.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!_n.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!En(e.data)||!po(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Tn=/^[0-9a-f]{7,64}$/i,Sn=(e)=>Tn.test(e),_o=255,fn=(e,o,r)=>({openCommit:(i)=>Sn(i)?e({channel:R,v:x,type:"open-commit",id:o(),payload:{sha:i}}):r("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:i})=>{let c=i.trim();if(!c||c.length>_o)return r(`Base must contain 1 to ${_o} characters.`);return e({channel:R,v:x,type:"open-walkthrough",id:o(),payload:{base:c}})}});var To=2000;var mn=["file","directory","other","missing"],So=(e)=>Boolean(e&&"sessionId"in e),fo=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Ct=500,vt=32000,An=16000,On=128,gn=200,Rn=2000,xn=16000,bn=80,In=200,kn=16000;var Mn=2000;var ho=20000,Ut=1024,wt=2000000;var Nt=64000,Lt=8000,mo=4000;var Ao=960000;var yn=999,Cn=1e4,_t=500,vn=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Un=["stopped","starting","ready","failed"],Or=new Set(vn),wn=(e)=>Or.has(e),Nn=(e)=>e&&wn(e)?e:"HOST_REJECTED",et=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(et);if(Object(e)===e)return Object.values(e).every(et);return!1},Ln=(e)=>et(e)&&JSON.stringify(e).length<=kn,hn=(e)=>e?.trim().slice(0,In)??"",tt=(e)=>{let o=e.id.trim().slice(0,On),r=e.title.trim().slice(0,gn),i=e.url.trim().slice(0,Rn),c=e.text?.trim().slice(0,xn),p=e.author?.trim().slice(0,bn),d=e.kind==="pull"?"pull":"issue",A={providerId:e.providerId.trim(),id:o,title:r||o,url:i,kind:d};if(c)A.text=c;if(p)A.author=p;if(d==="pull"){let a=hn(e.branches?.head),I=hn(e.branches?.base);if(a&&I)A.branches={head:a,base:I}}if(Ln(e.data))A.data=e.data;return A},Oo=(e)=>{let o=tt(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},go=(e)=>{let o={text:e.text.trim().slice(0,An)};if(e.send)o.send=!0;return o},Ro=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(yn,Math.max(0,Math.round(e)))},xo=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Cn,Math.max(0,Math.ceil(e)))};var ot=(e)=>e.length>0&&e.length<=Ut&&!e.includes("\x00")&&!e.includes("\\");var Pt=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>Mn)return!1;return!e.split("/").some((r)=>r==="."||r==="..")},gr=new Set(Un),bo=(e)=>Boolean(e&&"status"in e&&gr.has(String(e.status))&&!("body"in e)),Gt=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Io=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),ko=(e)=>Boolean(e&&"written"in e&&e.written===!0),Mo=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Rr=new Set(mn),yo=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Rr.has(String(e.kind))&&Number.isFinite(e.size)),Co=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),xr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),br=(e)=>Object(e)===e?e:null,Eo=(e)=>String(e)===e&&e.length>0,Ir=(e)=>{if(!Eo(e.id))return null;if(e.ok===!0){let o={channel:R,v:x,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&Eo(e.error))return{channel:R,v:x,type:"result",id:e.id,ok:!1,error:e.error,code:Nn(Eo(e.code)?e.code:void 0)};return null},vo=(e)=>{let o=br(e);if(!o||o.channel!==R||o.v!==x)return null;if(o.type==="result")return Ir(o);if(!xr.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var Pn=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),kr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class S extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var Gn=()=>Promise.reject(new S("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Dt=()=>Promise.reject(new S("BAD_PATH",`File path must be 1 to ${Ut} characters without NUL or backslash.`)),$t=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new S("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},h=(e)=>(e.value+=1,`oc-${e.value}`),Uo=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new S("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let r=e.acceptSource??((t)=>t===o.parent),i=e.requestTimeoutMs??ho,c=new Set,p=new Set,d=new Set,A=new Set,a=new Set,I=new Set,U=new Set,L=new Set,O=new Set,Q=new Set,te=new Set,q=new Set,re=[],ke=null,se=null,ge=new Set,P=new Set,Ae=null,u=null,Z=!1,j=new Map,ie=new Map,Y=new Map,J=!1,f={value:0},E=null,G=null,_e=!1,oe=!1,ne=null,y=null,we=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},N=(t)=>{o.parent.postMessage(t,"*")},Me=()=>{if(J||o.parent===o||q.size===0||E?.features?.lateGenerateResults!==!0)return;N({channel:R,v:x,type:"generate-late-listen"})},m=(t,n)=>{for(let T of t)try{T(n)}catch(_){console.error(_)}},Ee=(t)=>{if(!(t instanceof MessageEvent))return;if(!r(t.source))return;let n=vo(t.data);if(!n)return;if(n.type==="workspace"){let _=ie.get(n.payload.subscriptionId);if(_)m([_],n.payload.snapshot);return}if(n.type==="shells"){let _=Y.get(n.payload.subscriptionId);if(_)m([_],n.payload.snapshot);return}if(n.type==="microphone-audio"){y?.queue.push(n.payload.samples);return}if(n.type==="microphone-ended"){let _=y;if(!_)return;y=null,_.release(),m(_.endedListeners,n.payload.reason);return}if(n.type==="ready"){if(E=n.payload,G=we(n.payload.session),m(c,n.payload),m(p,n.payload.directory),m(d,n.payload.session),G)m(A,G);if(m(a,n.payload.connection),m(I,n.payload.settings),m(U,n.payload.item),n.payload.block)m(L,n.payload.block);Me();return}if(n.type==="service-event"){m(O,n.payload);return}if(n.type==="generate-late"){if(q.size===0)re.push(n.payload);else m(q,n.payload);return}if(n.type==="directory"){if(E)E={...E,directory:n.payload.directory};m(p,n.payload.directory);return}if(n.type==="session"){if(E)E={...E,session:n.payload.session};if(!n.payload.session)G=null;else if(G?.sessionId!==n.payload.session.id)G=we(n.payload.session);m(d,n.payload.session);return}if(n.type==="session-lifecycle"){G=n.payload,m(A,n.payload);return}if(n.type==="connection"){if(E)E={...E,connection:n.payload.connection};m(a,n.payload.connection);return}if(n.type==="settings"){if(E)E={...E,settings:n.payload.settings};m(I,n.payload.settings);return}if(n.type==="item"){if(E)E={...E,item:n.payload.item};m(U,n.payload.item);return}if(n.type==="status-control-event"){m(Q,n.payload);return}if(n.type==="popover-closed"){m(te,n.payload);return}if(n.type==="action"){let _=(v)=>{if(!J)N({channel:R,v:x,type:"action-result",id:n.id,payload:v})},C=se;if(!C){_({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>C(n.payload)).then(()=>_({ok:!0}),(v)=>{let X=(v instanceof Error?v.message:String(v)).trim();_({ok:!1,error:(X||"Action failed.").slice(0,_t)})});return}if(n.type==="file-open"){let _=n.payload;if(u&&pn(u,_))return;u=_,m(ge,n.payload);return}if(n.type==="file-saved"){m(P,n.payload.version);return}if(n.type==="file-snapshot"){let _=(X)=>{if(!J)N({channel:R,v:x,type:"file-snapshot-result",id:n.id,payload:X})},C=(X)=>_({error:(X.trim()||"Could not read the edited file.").slice(0,_t)}),v=Ae;if(!v){C("This extension does not edit files.");return}Promise.resolve().then(()=>v(n.payload.purpose)).then((X)=>{if(lo(X)>Mt){C(`The file is over ${Mt} ${"bytes"in X?"bytes":"characters"}.`);return}if(X.version.length>yt){C(`The snapshot version is over ${yt} characters.`);return}_({snapshot:"bytes"in X?{bytes:X.bytes,version:X.version}:{content:X.content,version:X.version}})},(X)=>C(X instanceof Error?X.message:String(X)));return}if(n.type==="resolve"){let _=(v)=>{N({channel:R,v:x,type:"resolve-result",id:n.id,payload:v})},C=ke;if(!C){_({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>C(n.payload)).then((v)=>_({item:v?tt(v):null}),(v)=>{let X=(v instanceof Error?v.message:String(v)).trim();_({error:(X||"Command failed.").slice(0,_t)})});return}let T=j.get(n.id);if(!T)return;if(clearTimeout(T.timer),j.delete(n.id),n.ok){T.resolve(n.payload);return}T.reject(new S(n.code,n.error))};o.addEventListener("message",Ee),N({channel:R,v:x,type:"hello"});let z=(t,n=i)=>{if(J||o.parent===o)return Promise.reject(new S("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((T,_)=>{let C=setTimeout(()=>{j.delete(t.id),_(new S("HOST_TIMEOUT","Host did not answer in time."))},n);j.set(t.id,{resolve:T,reject:_,timer:C}),N(t)})},D=(t)=>z(t).then(()=>{return}),k={channel:R,v:x},Je=(t)=>{if(!J&&o.parent!==o)N(t)},ye=()=>Je({...k,type:"file-save"}),He=()=>{if(!J&&o.parent!==o)N({...k,type:"microphone-close",id:h(f)})},Re=async()=>{if(y)throw new S("HOST_REJECTED","The microphone is already open in this frame.");if(E?.features?.microphone!==!0)throw new S("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let t=globalThis.AudioContext;if(typeof t!=="function")throw new S("UNSUPPORTED","This frame has no Web Audio.");let n=new t;if(n.sampleRate<so||n.sampleRate>io)throw n.close().catch(()=>{return}),new S("UNSUPPORTED",`Audio at ${n.sampleRate} Hz is not supported.`);let T=n.state==="suspended"?n.resume().catch(()=>{return}):void 0,_=on(Math.round(n.sampleRate/4)),C=n.createScriptProcessor(1024,1,1);C.onaudioprocess=(ce)=>_.pull(ce.outputBuffer.getChannelData(0));let v=n.createMediaStreamDestination();C.connect(v);let X=new Set,Ne={queue:_,endedListeners:X,release:()=>{C.onaudioprocess=null,C.disconnect(),_.clear();for(let ce of v.stream.getTracks())ce.stop();n.close().catch(()=>{return})}};y=Ne;try{let ce=await z({...k,type:"microphone-open",id:h(f),payload:{sampleRate:n.sampleRate}},ao);if(!ce||!("opened"in ce)||ce.opened!==!0)throw new S("HOST_REJECTED","Host did not open the microphone.");if(await T,y!==Ne)throw new S("DISCONNECTED","The microphone closed while it was opening.")}catch(ce){if(y===Ne)y=null;throw Ne.release(),He(),ce}return{stream:v.stream,close:()=>{if(y!==Ne)return;y=null,Ne.release(),He()},onEnded:(ce)=>(X.add(ce),()=>{X.delete(ce)})}},xe=(t)=>{if(!Pn(t)||!kr(t))return;t.preventDefault(),ye()},Ve=(t)=>{if(!Pn(t)||t.key!=="Escape"||E?.surface!=="popover"||!E.popover)return;t.preventDefault(),xt(E.popover.id,"escape").catch(()=>{return})},Fe=()=>{let t=E?.surface==="popover"?E.popover:void 0;if(!t)return;let n=_e||oe;if(ne===n)return;ne=n,bt(t.id,n).catch(()=>{return})},Be=()=>{if(E?.surface!=="popover"||_e)return;_e=!0,Fe()},Ot=(t)=>{if(E?.surface!=="popover"||t.relatedTarget!==null||!_e)return;_e=!1,Fe()},gt=()=>{if(E?.surface!=="popover"||oe)return;oe=!0,Fe()},Rt=()=>{if(E?.surface!=="popover"||!oe)return;oe=!1,Fe()},Te=(t,n=1024)=>{if(!t.trim()||t.length>n)throw new S("HOST_REJECTED",`Identity must contain 1 to ${n} characters.`)},lt=async(t)=>{if(t.kind!=="projects")Te(t.projectId);let n=await z({...k,type:"workspace-read",id:h(f),payload:t});if(!n||!("kind"in n)||!("state"in n)||n.kind!==t.kind)throw new S("HOST_REJECTED","Host did not return workspace data.");return n},dt=async(t,n)=>{if(t.kind!=="projects")Te(t.projectId);let T=h(f);ie.set(T,n);try{await D({...k,type:"workspace-subscribe",id:h(f),payload:{subscriptionId:T,query:t}})}catch(_){if(ie.delete(T),!J)N({...k,type:"workspace-unsubscribe",id:h(f),payload:{subscriptionId:T}});throw _}return()=>{if(!ie.delete(T)||J)return;N({...k,type:"workspace-unsubscribe",id:h(f),payload:{subscriptionId:T}})}},Jt=async(t,n)=>{if(t.kind==="session")Te(t.sessionId);if(t.kind==="project")Te(t.projectId);let T=h(f);Y.set(T,n);try{await D({...k,type:"shells-subscribe",id:h(f),payload:{subscriptionId:T,scope:t}})}catch(_){if(Y.delete(T),!J)N({...k,type:"shells-unsubscribe",id:h(f),payload:{subscriptionId:T}});throw _}return()=>{if(!Y.delete(T)||J)return;N({...k,type:"shells-unsubscribe",id:h(f),payload:{subscriptionId:T}})}},Qe=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>no))throw new S("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!et(t.value))throw new S("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>ro)throw new S("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&E?.features?.deviceStorage!==!0)throw new S("UNSUPPORTED","This host does not support device storage.");let n=await z({...k,type:"storage",id:h(f),payload:t});if(!n||!("storage"in n)||n.op!==t.op)throw new S("HOST_REJECTED","Host did not return storage data.");return n},xt=(t,n)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===t)?Promise.reject(new S("UNSUPPORTED","This host does not support popovers.")):D({...k,type:"popover-close",id:h(f),payload:n?{id:t,reason:n}:{id:t}}),bt=(t,n)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===t)?Promise.reject(new S("UNSUPPORTED","This host does not support popovers.")):D({...k,type:"popover-anchor",id:h(f),payload:{id:t,active:n}});return o.addEventListener("keydown",Ve,!0),o.addEventListener("pointerover",Be),o.addEventListener("pointermove",Be),o.addEventListener("pointerout",Ot),o.addEventListener("focus",gt),o.addEventListener("blur",Rt),{onAction:(t)=>(se=t,()=>{if(se===t)se=null}),listProjects:async()=>{let t=await lt({kind:"projects"});if(t.kind!=="projects")throw new S("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let n=await lt({kind:"worktrees",projectId:t});if(n.kind!=="worktrees")throw new S("HOST_REJECTED","Expected worktrees.");return n},listSessions:async(t)=>{let n=await lt({kind:"sessions",projectId:t});if(n.kind!=="sessions")throw new S("HOST_REJECTED","Expected sessions.");return n},onProjects:(t)=>dt({kind:"projects"},(n)=>{if(n.kind==="projects")t(n)}),onWorktrees:(t,n)=>dt({kind:"worktrees",projectId:t},(T)=>{if(T.kind==="worktrees")n(T)}),onSessions:(t,n)=>dt({kind:"sessions",projectId:t},(T)=>{if(T.kind==="sessions")n(T)}),onRunningShells:(t,n)=>Jt(t,n),readShellOutput:async(t,n)=>{Te(t,It);let T=n?.cursor;if(T!==void 0&&(!Number.isInteger(T)||T<0))throw new S("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let _=n?.tailBytes;if(_!==void 0&&(!Number.isInteger(_)||_<1||_>kt))throw new S("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${kt}.`);let v=await z({...k,type:"shell-output",id:h(f),payload:{shellId:t,cursor:T,tailBytes:_}});if(!v||typeof v.output!=="string"||!Number.isFinite(v.cursor))throw new S("HOST_REJECTED","Host did not return shell output.");return v},stopShell:async(t)=>{if(Te(t,It),(await z({...k,type:"shell-stop",id:h(f),payload:{shellId:t}}))?.stopped!==!0)throw new S("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{Te(t),await D({...k,type:"open-session",id:h(f),payload:{sessionId:t}})},storage:{get:async(t,n)=>{let T=$t(n),_={op:"get",key:t};if(T)_.scope=T;let C=await Qe(_);return C.op==="get"&&C.found?C.value:void 0},set:async(t,n,T)=>{let _=$t(T),C={op:"set",key:t,value:n};if(_)C.scope=_;await Qe(C)},delete:async(t,n)=>{let T=$t(n),_={op:"delete",key:t};if(T)_.scope=T;await Qe(_)},keys:async(t)=>{let n=$t(t),T={op:"keys"};if(n)T.scope=n;let _=await Qe(T);if(_.op!=="keys")throw new S("HOST_REJECTED","Expected storage keys.");return _.keys}},onReady:(t)=>{if(c.add(t),E)t(E);return()=>{c.delete(t)}},onDirectory:(t)=>{if(p.add(t),E)t(E.directory);return()=>{p.delete(t)}},onSession:(t)=>{if(d.add(t),E)t(E.session);return()=>{d.delete(t)}},onSessionLifecycle:(t)=>{if(A.add(t),G)t(G);return()=>{A.delete(t)}},onConnection:(t)=>{if(a.add(t),E)t(E.connection);return()=>{a.delete(t)}},onSettings:(t)=>{if(I.add(t),E)t(E.settings);return()=>{I.delete(t)}},onItem:(t)=>{if(U.add(t),E)t(E.item);return()=>{U.delete(t)}},onBlock:(t)=>{if(L.add(t),E?.block)t(E.block);return()=>{L.delete(t)}},onServiceEvent:(t)=>(O.add(t),()=>{O.delete(t)}),onStatusControl:(t)=>(Q.add(t),()=>{Q.delete(t)}),onPopoverClosed:(t)=>(te.add(t),()=>{te.delete(t)}),setStatusControls:(t)=>{if(E?.features?.statusControls!==!0)return Promise.reject(new S("UNSUPPORTED","This host does not support status controls."));if(!cn(t))return Promise.reject(new S("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return D({...k,type:"status-controls",id:h(f),payload:{controls:t}})},openPopover:(t)=>{if(E?.features?.popovers!==!0)return Promise.reject(new S("UNSUPPORTED","This host does not support popovers."));if(!uo(t))return Promise.reject(new S("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return D({...k,type:"popover-open",id:h(f),payload:t})},closePopover:xt,setPopoverAnchorActive:bt,onResolve:(t)=>(ke=t,()=>{if(ke===t)ke=null}),toast:(t)=>{let n=t.message.trim();if(!n||n.length>Ct)return Promise.reject(new S("HOST_REJECTED",`Toast message must contain 1 to ${Ct} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>vt))return Promise.reject(new S("HOST_REJECTED",`Toast copy text must contain 1 to ${vt} characters.`));return D({channel:R,v:x,type:"toast",id:h(f),payload:{...t,message:n}})},openUrl:(t)=>D({channel:R,v:x,type:"open-url",id:h(f),payload:{url:t}}),...fn(D,()=>h(f),(t)=>Promise.reject(new S("HOST_REJECTED",t))),answerBlock:(t)=>D({channel:R,v:x,type:"block-answer",id:h(f),payload:{text:t.trim().slice(0,To)}}),openSurface:(t)=>D({channel:R,v:x,type:"open-surface",id:h(f),payload:{surfaceId:t}}),writeClipboard:(t)=>D({channel:R,v:x,type:"clipboard-write",id:h(f),payload:{text:t}}),compose:(t)=>D({channel:R,v:x,type:"compose",id:h(f),payload:t}),attach:(t)=>D({channel:R,v:x,type:"attach",id:h(f),payload:tt(t)}),startSession:async(t)=>{if(t.projectId!==void 0)Te(t.projectId);let n=t.worktree;if(n&&n!==!0)if(n.kind==="existing")Te(n.directory);else{if(n.name!==void 0)Te(n.name,200);if(n.baseBranch!==void 0)Te(n.baseBranch,200)}let T=await z({channel:R,v:x,type:"start-session",id:h(f),payload:Oo(t)},e.requestTimeoutMs??180000);if(!So(T))throw new S("HOST_REJECTED","Host did not return a session.");return T},prompt:(t)=>z({channel:R,v:x,type:"prompt",id:h(f),payload:go(t)}).then((n)=>{if(!fo(n))throw new S("HOST_REJECTED","Host did not return a prompt result.");return n}),sessionLink:(t)=>D({channel:R,v:x,type:"session-link",id:h(f),payload:tt(t)}),close:()=>D({channel:R,v:x,type:"close",id:h(f)}),oauthStart:()=>D({channel:R,v:x,type:"oauth-start",id:h(f)}),oauthDisconnect:()=>D({channel:R,v:x,type:"oauth-disconnect",id:h(f)}),request:(t)=>(Pt(t.path)?z({channel:R,v:x,type:"request",id:h(f),payload:t}):Gn()).then((n)=>{if(!Gt(n))throw new S("HOST_REJECTED","Host request result was empty.");return n}),serviceRequest:(t)=>(Pt(t.path)?z({channel:R,v:x,type:"service-request",id:h(f),payload:t}):Gn()).then((n)=>{if(!Gt(n))throw new S("HOST_REJECTED","Host service request result was empty.");return n}),serviceStatus:()=>z({channel:R,v:x,type:"service-status",id:h(f)}).then((t)=>{if(!bo(t))throw new S("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(ot(t)?z({channel:R,v:x,type:"file-read",id:h(f),payload:{path:t}}):Dt()).then((n)=>{if(!Io(n))throw new S("HOST_REJECTED","Host did not return file content.");return n}),writeFile:(t,n)=>{if(!ot(t))return Dt();if(n.length>wt)return Promise.reject(new S("FILE_TOO_LARGE",`Content is over ${wt} characters.`));return z({channel:R,v:x,type:"file-write",id:h(f),payload:{path:t,content:n}}).then((T)=>{if(!ko(T))throw new S("HOST_REJECTED","Host did not confirm the write.");return T})},listDir:(t)=>(ot(t)?z({channel:R,v:x,type:"file-list",id:h(f),payload:{path:t}}):Dt()).then((n)=>{if(!Mo(n))throw new S("HOST_REJECTED","Host did not return directory entries.");return n}),stat:(t)=>(ot(t)?z({channel:R,v:x,type:"file-stat",id:h(f),payload:{path:t}}):Dt()).then((n)=>{if(!yo(n))throw new S("HOST_REJECTED","Host did not return file status.");return n}),generate:(t)=>{let n=t.prompt.trim(),T=t.system?.trim();if(n.length===0||n.length>Nt)return Promise.reject(new S("HOST_REJECTED",`Prompt must be 1 to ${Nt} characters.`));if(T!==void 0&&(T.length===0||T.length>Lt))return Promise.reject(new S("HOST_REJECTED",`System prompt must be 1 to ${Lt} characters.`));let _=t.maxOutputTokens===void 0?void 0:Math.min(mo,Math.max(1,Math.floor(t.maxOutputTokens)));if(_!==void 0&&!Number.isFinite(_))return Promise.reject(new S("HOST_REJECTED","maxOutputTokens must be a number."));let C={prompt:n};if(T!==void 0)C.system=T;if(_!==void 0)C.maxOutputTokens=_;return z({channel:R,v:x,type:"generate",id:h(f),payload:C},e.requestTimeoutMs??Ao).then((v)=>{if(!Co(v))throw new S("HOST_REJECTED","Host did not return generated text.");return v})},onLateGenerateResult:(t)=>{q.add(t);for(let n of re.splice(0))m([t],n);return Me(),()=>{q.delete(t)}},openMicrophone:Re,setBadge:(t)=>D({channel:R,v:x,type:"badge",id:h(f),payload:{count:Ro(t)}}),setHeight:(t)=>D({channel:R,v:x,type:"resize",id:h(f),payload:{height:xo(t)}}),onFileOpen:(t)=>{if(ge.add(t),!Z)Z=!0,o.addEventListener("keydown",xe,!0);if(u)t(u);return()=>{ge.delete(t)}},onFileSnapshot:(t)=>(Ae=t,()=>{if(Ae===t)Ae=null}),onFileSaved:(t)=>(P.add(t),()=>{P.delete(t)}),reportFileChange:(t)=>Je({...k,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:ye,reportFileUnsupported:()=>Je({...k,type:"file-unsupported"}),dispose:()=>{for(let t of ie.keys())N({...k,type:"workspace-unsubscribe",id:h(f),payload:{subscriptionId:t}});ie.clear();for(let t of Y.keys())N({...k,type:"shells-unsubscribe",id:h(f),payload:{subscriptionId:t}});if(Y.clear(),y)He(),y.release(),y=null;if(J=!0,ke=null,se=null,Ae=null,ge.clear(),P.clear(),Z)o.removeEventListener("keydown",xe,!0);o.removeEventListener("message",Ee),o.removeEventListener("keydown",Ve,!0),o.removeEventListener("pointerover",Be),o.removeEventListener("pointermove",Be),o.removeEventListener("pointerout",Ot),o.removeEventListener("focus",gt),o.removeEventListener("blur",Rt);for(let t of j.values())clearTimeout(t.timer),t.reject(new S("HOST_UNAVAILABLE","Host client was disposed."));j.clear(),c.clear(),p.clear(),d.clear(),A.clear(),a.clear(),I.clear(),U.clear(),L.clear(),O.clear(),Q.clear(),te.clear(),q.clear(),re.length=0}}};var Dn=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Os=new Set(Dn);var $n=["none","agent","user"];var Rs=new Set($n);var Mr=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],yr=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Xn=(e,o)=>{o.style.colorScheme=e.mode;for(let[r,i]of Mr)o.style.setProperty(r,e.tokens[i]);for(let[r,i,c]of yr){let p=e.tokens[c]??"";o.style.setProperty(r,p),o.style.setProperty(i,p)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},wo=(e,o)=>{if(Xn(e.theme,o),o.dataset)o.dataset.ocSurface=e.surface,o.dataset.ocTheme=e.theme.mode};var Cr={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},H=(e,o)=>`var(--${e}, var(--oc-${Cr[e]}, ${o}))`,De=H("surface-background","transparent"),Ht=H("surface-elevated","transparent"),nt=H("surface-elevated-foreground","inherit"),me=H("surface-foreground","inherit"),F=H("surface-muted-foreground","gray"),vr=H("surface-muted","transparent"),Ke=H("interactive-border","currentColor"),de=H("interactive-hover","transparent"),ze=H("interactive-active","transparent"),No=H("interactive-selection","transparent"),Lo=H("interactive-selection-foreground","inherit"),Ge=H("primary","currentColor"),Po=H("primary-text","inherit"),Go=H("error-text","inherit"),Ur=H("font-sans","inherit"),Do=H("font-mono","monospace"),Bn=H("radius","9px"),$o=`calc(${Bn} - 2px)`,Hn=`calc(${Bn} - 4px)`,B=(e,o,r="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${r})`,Vn=`background-image: linear-gradient(${de}, ${de});`,Xo=(e,o="0.5px")=>`box-shadow: inset 0 0 0 ${o} ${e}, var(--oc-sdk-field-lift);`,Ho="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Fn="box-shadow: var(--oc-sdk-lit);",Vo=`inset 0 0.5px 0 0 ${B(me,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,wr=`
:root {
  --oc-sdk-edge: ${B(me,16)};
  --oc-sdk-field-bg: ${Ht};
  --oc-sdk-raised-bg: ${De};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${B(me,14)};
  --oc-sdk-field-bg: ${B(De,50,Ht)};
  --oc-sdk-raised-bg: ${Ht};
  --oc-sdk-field-lift: ${Vo};
  --oc-sdk-raised-lift: ${Vo};
  --oc-sdk-lit: ${Vo};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Xt=(e)=>{let o=H(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${o}; --oc-sdk-tone-text: ${H(`${e}-text`,"inherit")}; }`},s=(e)=>`calc(${e}rem / 14)`,Nr=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${s(8)}; height: ${s(32)}; padding: 0 ${s(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${s(6)}; height: ${s(28)}; padding: 0 ${s(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${s(4)}; height: ${s(24)}; padding: 0 ${s(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${s(14)}; height: ${s(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${s(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${s(32)}; padding: 0 ${s(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${s(8)} ${s(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${s(34)}; padding-right: ${s(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${s(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${s(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${s(24)}; height: ${s(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${s(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${s(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${s(28)}; padding: 0 ${s(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${s(2)}; min-width: ${s(160)}; max-width: calc(100vw - ${s(16)}); max-height: min(${s(320)}, calc(100vh - ${s(16)})); overflow: auto; padding: ${s(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${s(2)} ${s(2)} ${s(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${s(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${s(8)}; width: 100%; padding: ${s(6)} ${s(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${s(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${s(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${s(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${s(14)}; height: ${s(14)}; margin-top: ${s(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${s(36)}; height: ${s(20)}; --oc-sdk-thumb-travel: ${s(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${s(2)}; left: ${s(2)}; width: ${s(16)}; height: ${s(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${s(2)}; padding: ${s(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${s(6)}; height: ${s(28)}; padding: 0 ${s(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${s(1)} ${s(6)}; font-size: ${s(11)}; font-weight: 500; line-height: ${s(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${s(8)}; width: 100%; padding: ${s(6)} ${s(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${s(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${s(16)} ${s(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${s(4)}; padding: ${s(40)} ${s(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${s(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${s(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${s(16)}; height: ${s(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${s(12)}; height: ${s(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${s(12)}; padding: ${s(8)} ${s(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${s(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${s(8)}; width: 100%; margin: ${s(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${s(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${s(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${s(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${s(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${s(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${s(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${s(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${s(36)}; height: ${s(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${s(44)}; }
  .oc-sdk-check { min-height: ${s(36)}; padding: ${s(8)} 0; }
}
`,Wn=`${wr}
.oc-sdk { color: ${me}; font-family: ${Ur}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Vn} }
.oc-sdk-mono { font-family: ${Do}; }
.oc-sdk-muted { color: ${F}; }
${Xt("success")}${Xt("warning")}${Xt("error")}${Xt("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${Ge}; --oc-sdk-tone-text: ${Po}; }

.oc-sdk-btn { border-radius: ${$o}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Hn}; }
.oc-sdk-btn[data-variant="default"] { color: ${Po}; background: ${B(Ge,10,De)}; border-color: ${B(Ge,12)}; ${Fn} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${B(Ge,16,De)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${B(Ge,22,De)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${vr}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${ze}, ${ze}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${nt}; ${Ho} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${ze}, ${ze}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${de}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${ze}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${H("status-error","red")}; color: ${Go}; background: ${B("var(--oc-sdk-tone)",7,De)}; border-color: ${B("var(--oc-sdk-tone)",12)}; ${Fn} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${B("var(--oc-sdk-tone)",9,De)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${B("var(--oc-sdk-tone)",11,De)}; box-shadow: none; }

.oc-sdk-field-note { color: ${F}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Go}; }
.oc-sdk-input { border-radius: ${$o}; background: var(--oc-sdk-field-bg); color: ${nt}; ${Xo("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${F}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Xo(B(me,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Xo(H("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Do}; }

.oc-sdk-search-icon { color: ${F}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${Ge}; }
.oc-sdk-search-clear { border-radius: ${Hn}; color: ${F}; }
.oc-sdk-search-clear:hover { background: ${de}; color: ${me}; }

.oc-sdk-trigger { border-radius: ${$o}; background: var(--oc-sdk-raised-bg); color: ${nt}; ${Ho} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${de}, ${de}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${ze}, ${ze}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${F}; }
.oc-sdk-trigger-chevron { color: ${F}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${nt}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Ht}; background-clip: padding-box; color: ${nt}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${de}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${No}; color: ${Lo}; }
.oc-sdk-option-check { color: ${me}; }
.oc-sdk-option[data-destructive="true"] { color: ${Go}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${B(H("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${F}; }
.oc-sdk-popup-empty { color: ${F}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Ke}; border-radius: 4px; color: ${me}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${B(me,60,Ke)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Ke}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${De}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${Ge}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Vn} }
.oc-sdk-check-desc { color: ${F}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${B(me,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${F}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${me}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Lo}; background: ${No}; border-color: ${Ke}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${nt}; background: var(--oc-sdk-raised-bg); ${Ho} }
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
.oc-sdk-spinner-ring { border-color: ${Ke}; border-top-color: ${Ge}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${B("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${F}; }

.oc-sdk-separator { color: ${F}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${B(Ke,40)}; }

.oc-sdk-progress-label { color: ${F}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${B(me,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${Ge}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${H("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${H("success-text","inherit")}; }

.oc-sdk-text a { color: ${Po}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${B(Ke,60)}; }
`,ae=`
${oo}
${Nr}
${Wn}`;var Kn=`/* One motion rule: whatever appears, leaves or changes eases at this speed. */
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
`;var st={zh:{unit:"tok/s",now:"当前",toolRunning:"工具执行中",waitingPermission:"等授权",waitingQuestion:"等回答",connecting:"连接中",reconnecting:"重连中",noService:"需在 设置 → 扩展 里允许本地服务",noAccess:"需在 设置 → 扩展 里允许 Gauge 读取会话",unreachable:"连不上服务端事件流",measured:"实测",estimated:"估计",noReasoning:"无推理数据",lastReply:"上轮",lastStep:"上一步",engineSpeed:"引擎速度",tooShort:"时长不足，无法测速",ended:"已结束",failed:"上轮失败",sessionTotals:"会话用量",facts:"引擎与设备",took:"用时",mostly:"主要是",totalMemory:"总内存",askYou:"等你",read:"读取提示",wait:"等待",write:"生成",tool:"工具",speed:"平均速度",firstWord:"首字",reading:"读取提示",compacting:"正在整理上下文",noReplyYet:"尚无回复",render:"渲染",queued:"排队",left:"剩余",model:"模型",cost:"已计费",tokens:"tokens",listValue:"按表价计",noPrice:"无公开价格",unpricedSteps:"无公开价格",olderNotPriced:"更早的步骤未计价",cacheHit:"缓存命中",clock30:"30秒",clock5:"5分钟",clock60:"1小时",clockAria:"生成速度时间轴，点按切换窗口",step:"单步",total:"累计",tree:"子代理",subagent:"子代理",engineHolds:"引擎载有",thisModel:"当前模型",ago:"前",memory:"内存",swap:"交换",pressure:"压力",normal:"正常",warning:"警告",critical:"严重"},en:{unit:"tok/s",now:"now",toolRunning:"running tool",waitingPermission:"waiting for permission",waitingQuestion:"waiting for answer",connecting:"connecting",reconnecting:"reconnecting",noService:"Allow the local service in Settings → Extensions",noAccess:"Allow Gauge to read your sessions in Settings → Extensions",unreachable:"cannot reach the server stream",measured:"measured",estimated:"estimated",noReasoning:"no reasoning data",lastReply:"Last reply",lastStep:"Last step",engineSpeed:"Engine speed",tooShort:"too short to rate",ended:"ended",failed:"last turn failed",sessionTotals:"Session totals",facts:"Engine & machine",took:"Took",mostly:"Mostly",totalMemory:"Total",askYou:"waiting on you",read:"reading",wait:"waiting",write:"writing",tool:"tools",speed:"Average",firstWord:"First word",reading:"reading prompt",compacting:"compacting",noReplyYet:"no reply yet",render:"render",queued:"queued",left:"left",model:"Model",cost:"Billed",tokens:"tokens",listValue:"At list price",noPrice:"no published price",unpricedSteps:"with no published price",olderNotPriced:"older steps not priced",cacheHit:"Cache hit",clock30:"30s",clock5:"5m",clock60:"1h",clockAria:"Generation clock. Tap to change the window",step:"step",total:"total",tree:"Subagents",subagent:"subagent",engineHolds:"Engine holds",thisModel:"this model",ago:"ago",memory:"Memory",swap:"Swap",pressure:"Pressure",normal:"normal",warning:"warning",critical:"critical"}};function zn(e,o=st.en){if(!e||e.state==="open")return"";if(e.state==="retrying")return o.reconnecting;return e.state==="off"?o.unreachable:o.connecting}function Bo(e,o,r,i=160,c=0.4){let p=1-Math.exp(-Math.max(0,r)/i),d=e+(o-e)*p;return Math.abs(o-d)<c?o:d}function jn(){let e=new Map,o=null,r=null,i=null;return(c,p,d=!1)=>{if(!c.length)return e.clear(),o=r=i=null,[];let A=o===null?0:Math.min(200,Math.max(0,p-o)),a=new Map,I=i,U=c.map((L)=>{let O=Number.isFinite(L.v)?Math.min(1,Math.max(0,L.v)):0,Q=e.get(L.t)??(r!==null&&L.t>r?I??O:O),te=d?O:Bo(Q,O,A,160,0.0001);return a.set(L.t,te),I=te,{t:L.t,v:te}});return e=a,o=p,r=c.at(-1).t,i=U.at(-1).v,U}}function Yn(e,o,r=100){let i=Math.max(1,...o);if(!Number.isFinite(e)||e<=0)return i;if(i>=e)return i;return e+(i-e)*(1-0.94**(Math.max(0,r)/100))}function Jn(e,o="series"){let r=e[o];if(!r||!Array.isArray(r.v))return[];let i=o==="seriesWide"?1e4:o==="seriesLong"?1000:250,c=r.step>0?r.step:i,p=Array.isArray(r.d)&&r.d.length===r.v.length?r.d:null;return r.v.map((d,A)=>({t:r.t0+(p?p[A]:A*c),v:d}))}function Qn(e){let o=Array.isArray(e)?e:[],r=(a)=>a.toFixed(1);if(o.length===0)return"";if(o.length===1)return`M ${r(o[0].x)},${r(o[0].y)}`;let i=o.length,c=[],p=[];for(let a=0;a<i-1;a+=1)c[a]=o[a+1].x-o[a].x,p[a]=(o[a+1].y-o[a].y)/c[a];let d=Array(i);d[0]=p[0],d[i-1]=p[i-2];for(let a=1;a<i-1;a+=1)d[a]=p[a-1]*p[a]<=0?0:(p[a-1]+p[a])/2;for(let a=0;a<i-1;a+=1)if(p[a]===0)d[a]=0,d[a+1]=0;else{let I=d[a]/p[a],U=d[a+1]/p[a],L=I*I+U*U;if(L>9){let O=3/Math.sqrt(L);d[a]=O*I*p[a],d[a+1]=O*U*p[a]}}let A=`M ${r(o[0].x)},${r(o[0].y)}`;for(let a=0;a<i-1;a+=1){let I=o[a].x,U=o[a].y,L=o[a+1].x,O=o[a+1].y,Q=I+c[a]/3,te=U+d[a]*c[a]/3,q=L-c[a]/3,re=O-d[a+1]*c[a]/3;A+=` C ${r(Q)},${r(te)} ${r(q)},${r(re)} ${r(L)},${r(O)}`}return A}var je=window.matchMedia("(prefers-reduced-motion: reduce)");function qn(e,o){return e?.state==="saved"&&e.endedAt>0&&o-e.endedAt>=60000?e.endedAt:null}function Zn(e,o,r,i,c){let p=[];for(let[A,a]of o??[]){if(a<=r||A>=i)continue;let I=(U)=>((U-r)*c/(i-r)).toFixed(1);p.push(`M${I(Math.max(r,A))},2H${I(Math.min(i,a))}`)}let d=p.join(" ");if(e.getAttribute("d")!==d)e.setAttribute("d",d)}function er(e,o){let r=e.querySelector("svg"),i=r.querySelector(".spark-line"),c=r.querySelector(".spark-area"),p=r.querySelector(".prompt-marks"),d=e.querySelector(".win"),A=jn(),a=[30,300,3600],I=a[0],U=null,L=[],O=1,Q=0,te=0,q=null,re;function ke(P,Ae=!1){if(!U||e.disabled)return;let u=!je.matches&&q===null,Z=U.status==="streaming"&&I===30?30:200;if(!Ae&&(!u||P-te<Z))return;let j=u?Math.min(1500,Math.max(0,P-Q)):0,ie=I*1000,Y=L.at(-1)?.t,J=je.matches&&Y&&U.generatedAt-Y<ie?Y:U.generatedAt,f=q??J+j,E=f-ie,G=Math.max(1,r.clientWidth),_e=18;r.setAttribute("viewBox",`0 0 ${G} ${_e}`),Zn(p,U.gauge?.bands,E,f,G);let oe=L.filter((m)=>m.t>=E&&m.t<=f),ne=Math.max(1,...oe.map((m)=>m.v));O=u?Yn(O,[ne],Math.min(200,P-te)):ne,te=P;let y=A(oe.map((m)=>({t:m.t,v:m.v/O})),P,!u),we=!oe.some((m)=>m.v>0);e.toggleAttribute("data-resting",we);let N=`M0,17 H${G}`,Me="";if(!we){let m=y.map((Ee)=>({x:(Ee.t-E)*G/ie,y:17-16*Ee.v}));if(oe.at(-1).v===0)m.at(-1).y=17;N=Qn(m),Me=`${N} L${m.at(-1).x.toFixed(1)},18 L${m[0].x.toFixed(1)},18 Z`}if(i.getAttribute("d")!==N)i.setAttribute("d",N);if(c.getAttribute("d")!==Me)c.setAttribute("d",Me)}function se(P,Ae){let u=performance.now();if(U!==P)Q=u;U=P,re=Ae,q=P?qn(P.recording,P.generatedAt):null;let Z=I===3600&&P?.seriesWide?.v?.length?"seriesWide":I>30?"seriesLong":"series";L=P?Jn(P,P[Z]?.v?.length?Z:"series"):[];let j=I===30?re.clock30:I===300?re.clock5:re.clock60;d.textContent=q===null?j:`${j} · ${re.ended}`,e.setAttribute("aria-label",`${re.clockAria}: ${d.textContent}`),e.title=q===null?d.textContent:`${d.textContent} · ${new Date(q).toLocaleString()}`,ke(u,!0)}function ge(){I=a[0],O=1,U=null,A([],0);for(let P of[i,c,p])P.removeAttribute("d")}return e.addEventListener("click",()=>{I=a[(a.indexOf(I)+1)%a.length],O=1,A([],0),se(U,re),o?.()}),{update:se,paint:ke,reset:ge,get seconds(){return I}}}var W=(e,o,r)=>{let i=document.createElement(e);if(o)i.className=o;if(r!==void 0)i.textContent=r;return i};function Tt(e){let o=Number(e)||0;if(o>=1e9)return`${(o/1e9).toFixed(o>=10000000000?0:1)}B`;if(o>=1e6)return`${(o/1e6).toFixed(o>=1e8?0:1)}M`;if(o>=1e4){let r=Math.round(o/1000);return r>=1000?`${(o/1e6).toFixed(1)}M`:`${r}k`}if(o>=1000)return`${(o/1000).toFixed(1)}k`;return String(Math.round(o))}function Ye(e,o=0){let i=((Number(e)||0)*100).toFixed(o);if(o>0)i=i.replace(/\.?0+$/,"");return`${i}%`}function tr(e){let o=Number(e)||0;if(o<=0)return"—";if(o<1000)return`${Math.round(o)} ms`;return`${(o/1000).toFixed(o<1e4?1:0)} s`}function Wo(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`$${e.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}`;return`$${e.toFixed(Math.abs(e)>=10?2:4)}`}var or=`.totals-grid {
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
`;var nr=[{key:"input",label:"In",share:"prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included, and their share of the prompt"},{key:"output",label:"Out",share:"generated",hint:"tokens written in the answers, subagents included, and their share of the generated tokens"},{key:"reasoning",label:"Think",share:"generated",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}];function rr(e){let o=e.getRootNode();(o.head??o).append(W("style","",or));let r=new Map;e.textContent="";for(let i of nr){let c=W("div",["cell",i.top?"cell-top":""].filter(Boolean).join(" ")),p=W("span","cell-label",i.label),d=W("span","cell-value","0"),A=W("i","cell-share","");d.append(A),c.append(p,d),c.title=i.hint,e.append(c),r.set(i.key,{value:d,share:A})}return r}function sr(e,o){let r=o.totals??{},i=r.prompt||0,c=r.generated||0;for(let p of nr){let d=e.get(p.key);if(!d)continue;if(!o.totals){d.value.firstChild.textContent="—",d.share.textContent="";continue}let A=r[p.key]??0;if(p.key==="ttft"){d.value.firstChild.textContent=o.live?.ttftMs>0?tr(o.live.ttftMs):"—",d.share.textContent="";continue}if(p.key==="cacheHitRate"){d.value.firstChild.textContent=i>0?Ye(A,2):"—",d.share.textContent="";continue}if(d.value.firstChild.textContent=Tt(A),p.key==="cacheRead"){d.share.textContent=r.cacheWrite>0?`write ${Tt(r.cacheWrite)}`:"";continue}let a=p.share==="prompt"?i:p.share==="generated"?c:0;d.share.textContent=a>0?Ye(A/a,1):""}}var ir=(e)=>{let o=e.trim();if(!o)return"";let i=(o.split(":")[0]??"").toLowerCase();return i.endsWith("-gguf")?i.slice(0,-5):i},ar=(e,o)=>{let r=ir(e),i=ir(o);if(!r||!i)return!1;if(r===i)return!0;return r.endsWith(`/${i}`)||i.endsWith(`/${r}`)};var St=["read","wait","write","tool"],Xe=(e,o)=>o==="read"?e.readMs:o==="wait"?e.waitMs:o==="write"?e.writeMs:e.toolMs,cr=(e)=>{let o=null;for(let r of St)if(Xe(e,r)>0&&(o===null||Xe(e,r)>Xe(e,o)))o=r;return o},lr=(e)=>{let o=e;if(!o||typeof o!=="object")return null;if(![o.totalMs,o.readMs,o.waitMs,o.writeMs,o.toolMs].every((c)=>typeof c==="number"&&Number.isFinite(c)&&c>=0))return null;let i=o;if(i.totalMs<=0||Math.abs(i.readMs+i.waitMs+i.writeMs+i.toolMs-i.totalMs)>1)return null;return i};var Oe="—",it=(e)=>Number.isFinite(e)?e===0?"0":e.toFixed(e>=100?0:1):Oe,Ko=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:Oe,ft=(e)=>`${100*Math.max(0,Math.min(1,e||0))}%`,at=(e)=>{if(!Number.isFinite(e))return Oe;let o=Math.round(e/1000);if(o<60)return`${e<1e4?(e/1000).toFixed(1):o}s`;if(o<3600)return`${Math.floor(o/60)}m${o%60?` ${o%60}s`:""}`;return`${Math.floor(o/3600)}h ${Math.floor(o%3600/60)}m`},K=(e,o)=>{if(e.textContent!==o)e.textContent=o};function dr(e,{onWindow:o,totals:r=!1,expandedClock:i}={}){let c=e.attachShadow({mode:"open"}),p=W("div");p.id="root",p.innerHTML=`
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
    <div class="rows" id="facts" role="group"></div>`,c.append(W("style","",Kn),p);let d=(l)=>p.querySelector(l),A=d(".hero"),a=d(".dot"),I=d(".value"),U=d(".unit"),L=d(".cap"),O=d(".state"),Q=d(".notice"),te=d(".notice-slot"),q=d(".band"),re=d(".rule"),ke=d(".rule .fill"),se=d(".sparkrow"),ge=er(se,o),P=d(".rows"),Ae=new Map,u=st.en,Z=!1,j=null,ie=!0,Y=null,J="",f="",E=null,G=null,_e=null,oe=null,ne=null,y=null,we=0,N=null,Me=!1,m=null,Ee=()=>!ie&&!document.hidden&&!je.matches;function z(){let l=Y?.gauge?.mac,M=l?.pressure==="warning"||l?.pressure==="critical",g=0;A.setAttribute("aria-expanded",String(Z));for(let[b,w]of Ae){let V=Z;if(b==="memory")V=Y?.gauge?.macSupported!==!1&&(Z||M);if(b==="tree")V=Z&&Y?.subagents?.running>0;if(!V&&j===b)j=null;let Se=V&&j===b;if(w.row.hidden=!V,w.row.inert=!V,V)w.row.style.setProperty("--row-delay",`${Math.min(g++,3)*40}ms`);w.row.classList.toggle("open",Se),w.button.setAttribute("aria-expanded",String(Se)),w.detail.inert=!Se}}A.addEventListener("click",()=>{if(Z=!Z,!Z)j=null;z()});function D(l){let M=W("div","row");M.dataset.fact=l,M.innerHTML=`<button type="button" class="line" aria-expanded="false" aria-controls="detail-${l}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${l}"></div></div>`;let g=M.querySelector("button"),b={row:M,button:g,label:M.querySelector(".k"),value:M.querySelector(".v"),detail:M.querySelector(".in")};return g.addEventListener("click",()=>{j=j===l?null:l,z()}),Ae.set(l,b),P.append(M),b}function k(l){let M=W("div","item"),g=W("span","k"),b=W("span","v");return M.append(g,b),l.append(M),(w,V,Se=!1)=>{M.hidden=Se,K(g,u[w]),K(b,V)}}function Je(l,M){let g=W("div","meters"),b=Array.from({length:M},()=>{let w=W("div","meter"),V=W("i","fill");return w.append(V),g.append(w),V});return l.append(g),b}let ye=D("reply"),He=D("tree"),Re=D("model"),xe=D("memory"),Ve=W("div","segs"),Fe=W("div","sub"),Be=St.map((l)=>W("i",`seg ${l}`));Ve.append(...Be),ye.detail.append(Ve,Fe);let Ot=k(ye.detail),gt=k(ye.detail),Rt=k(ye.detail),Te=k(ye.detail),lt=k(Re.detail),dt=k(Re.detail),Jt=k(Re.detail),[Qe,xt]=Je(Re.detail,2),bt=k(Re.detail),t=W("div","sub id");Re.detail.append(t);let n=r?W("div","totals-grid"):null;if(n)n.setAttribute("role","group"),P.after(n);let T=n&&rr(n),[_]=Je(xe.detail,1),C=k(xe.detail),v=k(xe.detail),X=k(xe.detail),Ne="";function ce(l){let M=l?.gauge,g=M?.lastTurn,b=lr(g?.split),w=Boolean(l?.turn?.active||l?.status==="streaming"||l?.status==="tool"),V=g?.askMs>=1000?g.askMs:0,Se=b?cr(b):null,We=V>0&&(!Se||V>Xe(b,Se));K(ye.label,u.took),K(ye.value,b?at(b.totalMs+(We?V:0)):Oe);let ee=St.filter((he)=>b&&Xe(b,he)>=50).map((he)=>`${at(Xe(b,he))} ${u[he]}`);if(V)ee.push(`${at(V)} ${u.askYou}`);if(K(Fe,ee.join(" · ")),Ve.hidden=!b,Be.forEach((he,to)=>{he.style.width=ft(b?Xe(b,St[to])/b.totalMs:0)}),!w&&g?.endedAt&&g.endedAt!==m&&Me&&Ee())oe?.cancel(),oe=Ve.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});m=g?.endedAt,Me=w,Ot("mostly",We?u.askYou:Se?u[Se]:Oe);let be=g?.tokensPerSecond;gt("speed",Number.isFinite(be)?`${it(be)} ${u.unit} · ${g.source==="estimate"?u.estimated:u.measured}`:Oe),Rt("firstWord",at(w?l.live?.ttftMs:g?.ttftMs??l?.live?.ttftMs));let pt=M?.engineTps;Te("engineSpeed",`${it(pt)} ${u.unit}`,!(pt>0));let Ce=M?.chatModel,ve=M?.model,le=l?.cost;K(Re.label,u.model),K(Re.value,Ce?.name||Oe),K(t,Ce?.id||"");let Le=[Ce&&ve&&ar(Ce.id,ve.id)?u.thisModel:ve?.name,ve?.quant].filter(Boolean).join(" · ");Re.button.title=[Ce?.id,ve&&`${u.engineHolds}: ${Le}`].filter(Boolean).join(" · "),bt("engineHolds",Le||Oe),lt("cost",Wo(le?.billed?.total));let qt=le?.mode==="api"&&Number.isFinite(le.total)&&(le.coverage>0||!le.lowerBound);dt("listValue",qt?`${le.lowerBound?"≥ ":""}${Wo(le.total)}`:l?.totals?.steps?u.noPrice:Oe);let Pe=l?.live?.lastStep,ut=Pe&&Pe.total-Pe.tokens+Pe.cacheRead+Pe.cacheWrite,Ze=ut>0?Pe.cacheRead/ut:null,Ue=l?.totals?.prompt>0?l.totals.cacheHitRate:null;if(Jt("cacheHit",Ue===null?Oe:`${Ze===null?Oe:Ye(Ze,1)} ${u.step} · ${Ye(Ue,1)} ${u.total}`),Qe.style.width=ft(Ze),xt.style.width=ft(Ue),n){if(n.hidden=!l?.totals,!n.hidden)sr(T,l)}let Ie=M?.mac;K(xe.label,u.memory);let fr=["warning","critical"].includes(Ie?.pressure);K(xe.value,`${Ko(Ie?.usedBytes)}${fr?` · ${u[Ie.pressure]}`:""}`),xe.row.classList.toggle("warning",Ie?.pressure==="warning"),xe.row.classList.toggle("critical",Ie?.pressure==="critical"),C("totalMemory",Ko(Ie?.totalBytes)),v("swap",Ko(Ie?.swapUsedBytes)),X("pressure",u[Ie?.pressure]??Oe),_.style.width=ft(Ie?.totalBytes>0?Ie.usedBytes/Ie.totalBytes:0);let Zt=l?.subagents?.active??[];K(He.label,u.tree),K(He.value,String(l?.subagents?.running??0));let eo=Zt.map((he,to)=>[he.title||`${u.subagent} ${to+1}`,`${it(he.tps)} ${u.unit}`,Number.isFinite(he.generated)&&`${Tt(he.generated)} ${u.tokens}`].filter(Boolean).join(" · "));if(l?.subagents?.running>Zt.length)eo.push(`+${l.subagents.running-Zt.length}`);let en=JSON.stringify(eo);if(en!==Ne)Ne=en,He.detail.replaceChildren(...eo.map((he)=>W("div","sub",he)));z()}function Qt(l,M,g){return Ee()?l.animate([{opacity:M},{opacity:g}],{duration:200,easing:"ease-out"}):null}function Tr(l,M,g=!1){let b=E;if(!M&&!b&&G)return;if(M&&!g)O.hidden=!1,K(O,M),g=O.scrollWidth>O.clientWidth+1;let w=M?g?Q:O:null;if(w===Q)O.hidden=!0,K(O,"");if(Q.hidden=w!==Q,K(Q,g?M:""),te.style.height=`${g?Q.offsetHeight:0}px`,f===l&&b===w)return;if(f=l,E=w,G?.cancel(),G=null,!w&&b===O&&Ee())O.setAttribute("aria-hidden","true"),G=Qt(O,1,0),G.onfinish=()=>{if(!E)O.hidden=!0,K(O,""),G=null};else{if(O.hidden=w!==O,O.removeAttribute("aria-hidden"),w!==O)K(O,"");if(w)G=Qt(w,0,1)}}function Yo(l){if(N=null,document.hidden)return;if(ne!==y)ne=Ee()?Bo(ne,y,Math.min(250,l-we),140,0.05):y,K(I,it(ne));if(we=l,ge.paint(l),Ee()&&(ne!==y||!se.disabled&&Qo()))N=requestAnimationFrame(Yo)}let Jo=0,Qo=()=>performance.now()<Jo;function qe(l,M=""){Y=l,J=M;let g=l?.status,b=l?.gauge,w=l?.live?.lastStep,V=g==="streaming",Se=g==="idle",We=g?.startsWith("waiting-"),ee=!We&&b?.prompt?.total>0?b.prompt:null,be=Se&&!ee?b?.render:null,pt=b?.engineTps??w?.tps,Ce=zn(l?.stream,u);if(y=null,!Ce&&Number.isFinite(l?.live?.tps))y=V?Math.max(0,l.live.tps):0;if(!Ee()||ne===null||y===null||ee&&y===0)ne=y;K(I,it(ne)),K(U,u.unit),U.hidden=y===null,I.classList.toggle("stale",!V||!(y>0));let ve=y===null?"":u.now;if(L.textContent!==ve)K(L,ve),L.hidden=!ve,_e?.cancel(),_e=ve?Qt(L,0,1):null;a.className=`dot ${Ce||We||g==="failed"?"wait":V||g==="tool"?"live":"idle"}`;let le=g,fe="",Le=null;if(!l)le="notice",fe=M||u.connecting;else if(Ce&&!ee&&!be)le="connection",fe=Ce;else if(We)fe=g==="waiting-question"?u.waitingQuestion:u.waitingPermission;else if(ee){if(le=ee.kind,Le=Math.min(1,Math.max(0,ee.processed/ee.total)),fe=`${le==="compaction"?u.compacting:u.reading} ${Ye(Le)}`,ee.processed>0&&ee.timeMs>0&&Le<1)fe+=` · ${at((ee.total-ee.processed)*ee.timeMs/ee.processed)} ${u.left}`}else if(g==="tool")fe=u.toolRunning;else if(g==="failed")fe=u.failed;else if(be){le="render";let Ue=be.step;if(Ue?.max>0)Le=Ue.value/Ue.max;fe=[Ue?`${u.render} ${Ue.value} / ${Ue.max}`:u.render,be.state!=="queued"&&be.startedAt&&at(l.generatedAt-be.startedAt),be.queued>0&&`${be.queued} ${u.queued}`].filter(Boolean).join(" · ")}else if(Number.isFinite(pt)){if(!i?.open)fe=`${u.lastStep} ${it(pt)} ${u.unit}`}else if(Se)if(w)fe=u.tooShort;else fe=b?.lastTurn||l.totals?.steps?u.lastReply:u.noReplyYet;Tr(le,fe,Boolean(M));let qt=l&&(l.series?.v?.length||w||b?.lastTurn||V),Pe=Le!==null&&!(ee&&y>0),ut=Pe?"progress":qt&&!We&&!i?.open?"curve":"none";if(q.dataset.view=ut,se.disabled=ut!=="curve",se.classList.toggle("tight",se.disabled),re.hidden=!Pe,ke.style.width=ft(Le),ge.update(l,u),ce(l),l&&ie)p.getBoundingClientRect(),p.removeAttribute("data-still"),ie=!1;let Ze=l?.recording;if(Jo=l?.series?.v?.length&&!(Ze?.state==="saved"&&l.generatedAt-Ze.endedAt>=60000)?performance.now()+1500:0,N===null&&Ee()&&(y!==ne||!se.disabled&&Qo()))we=performance.now(),N=requestAnimationFrame(Yo)}function qo(){if(N!==null)cancelAnimationFrame(N);N=null,ie=!0,p.setAttribute("data-still","");for(let l of[G,_e,oe])l?.cancel();G=_e=oe=null,j=E=m=y=ne=null,f="",Z=Me=!1,ge.reset(),qe(null)}function Sr(l){u=l.locale?.toLowerCase().startsWith("zh")?st.zh:st.en,e.lang=u===st.zh?"zh":"en",e.dataset.pointer=l.device?.pointer??"",A.title=u.facts,P.setAttribute("aria-label",u.facts),n?.setAttribute("aria-label",u.sessionTotals),qe(Y,J)}je.addEventListener("change",()=>{if(je.matches){for(let l of[G,_e,oe])l?.cancel();G=null,O.hidden=E!==O}qe(Y,J)});let Zo=-1;return new ResizeObserver(()=>{if(e.clientWidth===Zo)return;Zo=e.clientWidth,requestAnimationFrame(()=>qe(Y,J))}).observe(e),i?.addEventListener("toggle",()=>qe(Y,J)),qo(),{render:qe,reset:qo,configure:Sr,get seconds(){return ge.seconds}}}var Yt=Uo(),jt=document.querySelector("#root"),ct=dr(jt,{totals:!0,onWindow:jo}),At=null,zo="",ht=0,pr,mt=0,Kt=0,zt=!1,ur="Open a chat to read its usage.";new ResizeObserver(()=>{let e=Math.max(24,Math.ceil(jt.getBoundingClientRect().height)+2);if(!zt||e===Kt)return;Kt=e,Yt.setHeight(e).catch(()=>{if(e===Kt)Kt=0})}).observe(jt);async function _r(e){if(e!==ht||!At||document.hidden)return;try{let o=await Yt.serviceRequest({method:"GET",path:"/state",query:{session:At,model:zo,surface:"status",window:String(ct.seconds)}});if(e!==ht)return;let r=JSON.parse(o.body);if(!r.ok)throw Error(r.error||"Gauge cannot read this session.");ct.render(r),mt=0}catch(o){if(e!==ht)return;mt++;let r=o instanceof S&&["NO_SERVICE","NOT_GRANTED","DISABLED"].includes(o.code);ct.render(null,r?"Allow the local service in Settings → Extensions.":o.message||"Gauge could not read this session.")}if(e===ht)pr=setTimeout(()=>void _r(e),mt?Math.min(5000,500*2**mt):500)}function jo(){clearTimeout(pr),_r(++ht)}function Er(e){let o=e?.id??null,r=typeof e?.model==="string"?e.model:"";if(At===o&&r===zo&&zt)return;if(!zt||At!==o)ct.reset(),mt=0;if(zt=!0,At=o,zo=r,!o)ct.render(null,ur);jo()}Yt.onReady((e)=>{wo(e,document.documentElement),ct.configure(e),ur=jt.lang==="zh"?"打开会话以查看用量。":"Open a chat to read its usage.",Er(e.session)});Yt.onSession(Er);document.addEventListener("visibilitychange",jo);})();
