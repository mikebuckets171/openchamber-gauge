(()=>{var N="openchamber.sdk",L=1;var ko=`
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
`;function In(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let r=new WeakMap;e.addEventListener("scroll",(n)=>{let i=n.target===e?t:n.target;if(!(i instanceof Element))return;if(!i.hasAttribute("data-oc-scrolling"))i.setAttribute("data-oc-scrolling","");let c=r.get(i);if(c!==void 0)clearTimeout(c);r.set(i,setTimeout(()=>{r.delete(i),i.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Qr=`(${In.toString()})(document);`;var yo=128,Co=65536;var Qt=128;var qt=65536;var vo=8000,Uo=192000,wo=120000;var Mn=(e)=>{let t=[],r=0,n=0;return{push:(i)=>{t.push(i),n+=i.length;while(n-r>e&&t.length>1){let c=t.shift();n-=c?.length??0,r=0}},pull:(i)=>{let c=0;while(c<i.length&&t.length>0){let a=t[0],u=Math.min(i.length-c,a.length-r);if(i.set(a.subarray(r,r+u),c),c+=u,r+=u,r>=a.length)t.shift(),n-=a.length,r=0}i.fill(0,c)},clear:()=>{t.length=0,r=0,n=0},get size(){return n-r}}};var vn=/^[a-z][a-z0-9-]{0,39}$/;var kn=(e)=>Object(e)===e&&!Array.isArray(e),No=(e,t)=>Object.keys(e).every((r)=>t.includes(r)),yn=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Cn=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Un=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let r of e){if(!kn(r)||!vn.test(r.id)||!yn(r.label))return!1;if(r.disabled!==void 0&&r.disabled!==!0&&r.disabled!==!1)return!1;if(t.has(r.id))return!1;if(t.add(r.id),r.kind==="button"){if(!No(r,["kind","id","label","disabled"]))return!1;continue}if(r.kind!=="select"||!No(r,["kind","id","label","value","options","disabled"]))return!1;if(!Cn(r.value)||!Array.isArray(r.options)||r.options.length<1||r.options.length>16)return!1;let n=new Set;for(let i of r.options){if(!kn(i)||!No(i,["value","label"])||!Cn(i.value)||!yn(i.label)||n.has(i.value))return!1;n.add(i.value)}if(!n.has(r.value))return!1}return!0};var wn=["{id}","{segment}","{segments+}"];var js=new Set(wn);var Nn=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var Zs=new Set(Nn);var Zt=20000000,eo=256;var Lo=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Ln=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let r=0;r<e.bytes.byteLength;r+=1)if(e.bytes[r]!==t.bytes[r])return!1;return!0};var Pn=/^[A-Za-z0-9_-]{1,80}$/;var Gn=["left","right","top","bottom"];var Dn=(e,t=0,r={remaining:16000})=>{if(--r.remaining<0||t>=32)return!1;if(e===null)return!0;let n=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let i of n)if(!Dn(i,t+1,r))return!1;return!0},Po=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(Po);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(Po)}return String(e)===e||Number.isFinite(e)},Go=(e)=>{try{if(String(e.id)!==e.id||!Pn.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Gn.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Dn(e.data)||!Po(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var $n=/^[0-9a-f]{7,64}$/i,Hn=(e)=>$n.test(e),Do=255,Xn=(e,t,r)=>({openSurface:(n,i)=>e({channel:N,v:L,type:"open-surface",id:t(),payload:i===void 0?{surfaceId:n}:{surfaceId:n,options:i}}),openCommit:(n)=>Hn(n)?e({channel:N,v:L,type:"open-commit",id:t(),payload:{sha:n}}):r("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:n})=>{let i=n.trim();if(!i||i.length>Do)return r(`Base must contain 1 to ${Do} characters.`);return e({channel:N,v:L,type:"open-walkthrough",id:t(),payload:{base:i}})}});var Ho=2000;var Fn=["file","directory","other","missing"],Xo=(e)=>Boolean(e&&"sessionId"in e),Vo=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var to=500,oo=32000,Bn=16000,Wn=128,Kn=200,no=2000,zn=16000,jn=80,Yn=200,Jn=16000;var Qn=2000;var Fo=20000,ro=1024,so=2000000;var io=64000,ao=8000,Bo=4000;var Wo=960000;var qn=999,Zn=1e4,Gt=500,er=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],tr=["stopped","starting","ready","failed"],as=new Set(er),or=(e)=>as.has(e),nr=(e)=>e&&or(e)?e:"HOST_REJECTED",yt=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(yt);if(Object(e)===e)return Object.values(e).every(yt);return!1},rr=(e)=>yt(e)&&JSON.stringify(e).length<=Jn,Vn=(e)=>e?.trim().slice(0,Yn)??"",Ot=(e)=>{let t=e.id.trim().slice(0,Wn),r=e.title.trim().slice(0,Kn),n=e.url.trim().slice(0,no),i=e.text?.trim().slice(0,zn),c=e.author?.trim().slice(0,jn),a=e.kind==="pull"?"pull":"issue",u={providerId:e.providerId.trim(),id:t,title:r||t,url:n,kind:a};if(i)u.text=i;if(c)u.author=c;if(a==="pull"){let R=Vn(e.branches?.head),b=Vn(e.branches?.base);if(R&&b)u.branches={head:R,base:b}}if(rr(e.data))u.data=e.data;return u},Ko=(e)=>{let t=Ot(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},zo=(e)=>{let t={text:e.text.trim().slice(0,Bn)};if(e.send)t.send=!0;return t},jo=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(qn,Math.max(0,Math.round(e)))},Yo=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Zn,Math.max(0,Math.ceil(e)))};var Ct=(e)=>e.length>0&&e.length<=ro&&!e.includes("\x00")&&!e.includes("\\");var Dt=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>Qn)return!1;return!e.split("/").some((r)=>r==="."||r==="..")},cs=new Set(tr),Jo=(e)=>Boolean(e&&"status"in e&&cs.has(String(e.status))&&!("body"in e)),Qo=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),qo=(e)=>Boolean(e&&"written"in e&&e.written===!0),Zo=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),ls=new Set(Fn),en=(e)=>Boolean(e&&"kind"in e&&"size"in e&&ls.has(String(e.kind))&&Number.isFinite(e.size)),tn=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),ds=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),us=(e)=>Object(e)===e?e:null,$o=(e)=>String(e)===e&&e.length>0,ps=(e)=>{if(!$o(e.id))return null;if(e.ok===!0){let t={channel:N,v:L,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&$o(e.error))return{channel:N,v:L,type:"result",id:e.id,ok:!1,error:e.error,code:nr($o(e.code)?e.code:void 0)};return null},on=(e)=>{let t=us(e);if(!t||t.channel!==N||t.v!==L)return null;if(t.type==="result")return ps(t);if(!ds.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var sr=(e,t,r,n)=>{let i={channel:N,v:L},c=(u)=>u!==void 0&&(!u.trim()||u.length>1024),a=()=>r("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(u)=>{if(c(u.sessionId))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(u.sessionId!==void 0&&!n())return a();return e({...i,type:"session-link",id:t(),payload:{...Ot(u),sessionId:u.sessionId}})},sessionUnlink:({url:u,sessionId:R})=>{if(c(R))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!n())return a();let b=u.trim().slice(0,no);if(!b)return r("BAD_PATH","A link URL is required.");return e({...i,type:"session-unlink",id:t(),payload:{url:b,sessionId:R}})}}};var nn=67108864,ir=300000,co=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),ar=(e)=>Boolean(e&&"status"in e&&"bytes"in e&&Number.isInteger(e.status)&&e.bytes instanceof Uint8Array),cr=(e,t,r,n,i)=>{async function c(a){if(!Dt(a.path))return n();let u=a.responseType==="bytes",R=a.bytes!==void 0||u;if(R&&!i())return r("UNSUPPORTED","This OpenChamber cannot move bytes between a panel and its service.");if(a.bytes!==void 0){if(!(a.bytes instanceof Uint8Array)||a.body!==void 0||a.method==="GET")return r("HOST_REJECTED","Send bytes as a Uint8Array, without a body, on a method other than GET.");if(a.bytes.byteLength>nn)return r("FILE_TOO_LARGE",`Bytes are over ${nn}.`)}let b={channel:N,v:L,type:"service-request",id:t(),payload:a},m=await(R?e(b,ir):e(b));if(u){if(ar(m))return m}else if(co(m))return m;return r("HOST_REJECTED","Host service request result was empty.")}return c};var lr=(e)=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let r=String(t.mime),n=String(t.dataUrl),i=t.background===null?null:String(t.background);return r===t.mime&&r.length>0&&n===t.dataUrl&&n.startsWith("data:")&&(i===null||i===t.background)}if(t.kind==="symbol"){let r=String(t.symbol),n=t.color===null?null:String(t.color);return r===t.symbol&&r.length>0&&(n===null||n===t.color)}return!1};var dr=(e,t,r,n)=>{let i={channel:N,v:L},c=async(a)=>{if(a.kind!=="projects")r(a.projectId);let u=await e({...i,type:"workspace-read",id:t(),payload:a});if(!u||!("kind"in u)||!("state"in u)||u.kind!==a.kind)return n("Host did not return workspace data.");return u};return{listProjects:async()=>{let a=await c({kind:"projects"});if(a.kind!=="projects")return n("Expected projects.");return a},getProjectIcon:async(a)=>{r(a);let u=await e({...i,type:"project-icon",id:t(),payload:{projectId:a}});if(!lr(u))return n("Host did not return a project icon.");return u},listWorktrees:async(a)=>{let u=await c({kind:"worktrees",projectId:a});if(u.kind!=="worktrees")return n("Expected worktrees.");return u},listSessions:async(a)=>{let u=await c({kind:"sessions",projectId:a});if(u.kind!=="sessions")return n("Expected sessions.");return u}}};var ur=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),_s=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class O extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var pr=()=>Promise.reject(new O("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),lo=()=>Promise.reject(new O("BAD_PATH",`File path must be 1 to ${ro} characters without NUL or backslash.`)),uo=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new O("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},v=(e)=>(e.value+=1,`oc-${e.value}`),rn=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new O("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let r=e.acceptSource??((o)=>o===t.parent),n=e.requestTimeoutMs??Fo,i=new Set,c=new Set,a=new Set,u=new Set,R=new Set,b=new Set,m=new Set,P=new Set,C=new Set,Ne=new Set,E=new Set,D=new Set,Z=[],Se=null,_=null,ie=new Set,X=new Set,ce=null,U=null,H=!1,Y=new Map,J=new Map,Q=new Map,B=!1,S={value:0},g=null,ae=null,Ae=!1,q=!1,ye=null,V=null,be=(o)=>{if(!o)return null;return{sessionId:o.id,phase:o.busy?"started":"completed"}},le=(o)=>{t.parent.postMessage(o,"*")},Et=()=>{if(B||t.parent===t||D.size===0||g?.features?.lateGenerateResults!==!0)return;le({channel:N,v:L,type:"generate-late-listen"})},f=(o,s)=>{for(let A of o)try{A(s)}catch(h){console.error(h)}},y=(o)=>{if(!(o instanceof MessageEvent))return;if(!r(o.source))return;let s=on(o.data);if(!s)return;if(s.type==="workspace"){let h=J.get(s.payload.subscriptionId);if(h)f([h],s.payload.snapshot);return}if(s.type==="shells"){let h=Q.get(s.payload.subscriptionId);if(h)f([h],s.payload.snapshot);return}if(s.type==="microphone-audio"){V?.queue.push(s.payload.samples);return}if(s.type==="microphone-ended"){let h=V;if(!h)return;V=null,h.release(),f(h.endedListeners,s.payload.reason);return}if(s.type==="ready"){if(g=s.payload,ae=be(s.payload.session),f(i,s.payload),f(c,s.payload.directory),f(a,s.payload.session),ae)f(u,ae);if(f(R,s.payload.connection),f(b,s.payload.settings),f(m,s.payload.item),s.payload.block)f(P,s.payload.block);Et();return}if(s.type==="service-event"){f(C,s.payload);return}if(s.type==="generate-late"){if(D.size===0)Z.push(s.payload);else f(D,s.payload);return}if(s.type==="directory"){if(g)g={...g,directory:s.payload.directory};f(c,s.payload.directory);return}if(s.type==="session"){if(g)g={...g,session:s.payload.session};if(!s.payload.session)ae=null;else if(ae?.sessionId!==s.payload.session.id)ae=be(s.payload.session);f(a,s.payload.session);return}if(s.type==="session-lifecycle"){ae=s.payload,f(u,s.payload);return}if(s.type==="connection"){if(g)g={...g,connection:s.payload.connection};f(R,s.payload.connection);return}if(s.type==="settings"){if(g)g={...g,settings:s.payload.settings};f(b,s.payload.settings);return}if(s.type==="item"){if(g)g={...g,item:s.payload.item};f(m,s.payload.item);let h=o.ports[0];h?.postMessage(null),h?.close();return}if(s.type==="status-control-event"){f(Ne,s.payload);return}if(s.type==="popover-closed"){f(E,s.payload);return}if(s.type==="action"){let h=(F)=>{if(!B)le({channel:N,v:L,type:"action-result",id:s.id,payload:F})},W=_;if(!W){h({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>W(s.payload)).then(()=>h({ok:!0}),(F)=>{let re=(F instanceof Error?F.message:String(F)).trim();h({ok:!1,error:(re||"Action failed.").slice(0,Gt)})});return}if(s.type==="file-open"){let h=s.payload;if(U&&Ln(U,h))return;U=h,f(ie,s.payload);return}if(s.type==="file-saved"){f(X,s.payload.version);return}if(s.type==="file-snapshot"){let h=(re)=>{if(!B)le({channel:N,v:L,type:"file-snapshot-result",id:s.id,payload:re})},W=(re)=>h({error:(re.trim()||"Could not read the edited file.").slice(0,Gt)}),F=ce;if(!F){W("This extension does not edit files.");return}Promise.resolve().then(()=>F(s.payload.purpose)).then((re)=>{if(Lo(re)>Zt){W(`The file is over ${Zt} ${"bytes"in re?"bytes":"characters"}.`);return}if(re.version.length>eo){W(`The snapshot version is over ${eo} characters.`);return}h({snapshot:"bytes"in re?{bytes:re.bytes,version:re.version}:{content:re.content,version:re.version}})},(re)=>W(re instanceof Error?re.message:String(re)));return}if(s.type==="resolve"){let h=(F)=>{le({channel:N,v:L,type:"resolve-result",id:s.id,payload:F})},W=Se;if(!W){h({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>W(s.payload)).then((F)=>h({item:F?Ot(F):null}),(F)=>{let re=(F instanceof Error?F.message:String(F)).trim();h({error:(re||"Command failed.").slice(0,Gt)})});return}let A=Y.get(s.id);if(!A)return;if(clearTimeout(A.timer),Y.delete(s.id),s.ok){A.resolve(s.payload);return}A.reject(new O(s.code,s.error))};t.addEventListener("message",y),le({channel:N,v:L,type:"hello"});let M=(o,s=n)=>{if(B||t.parent===t)return Promise.reject(new O("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((A,h)=>{let W=setTimeout(()=>{Y.delete(o.id),h(new O("HOST_TIMEOUT","Host did not answer in time."))},s);Y.set(o.id,{resolve:A,reject:h,timer:W}),le(o)})},w=(o)=>M(o).then(()=>{return}),k={channel:N,v:L},ee=(o)=>{if(!B&&t.parent!==t)le(o)},te=()=>ee({...k,type:"file-save"}),xe=()=>{if(!B&&t.parent!==t)le({...k,type:"microphone-close",id:v(S)})},Ee=async()=>{if(V)throw new O("HOST_REJECTED","The microphone is already open in this frame.");if(g?.features?.microphone!==!0)throw new O("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let o=globalThis.AudioContext;if(typeof o!=="function")throw new O("UNSUPPORTED","This frame has no Web Audio.");let s=new o;if(s.sampleRate<vo||s.sampleRate>Uo)throw s.close().catch(()=>{return}),new O("UNSUPPORTED",`Audio at ${s.sampleRate} Hz is not supported.`);let A=s.state==="suspended"?s.resume().catch(()=>{return}):void 0,h=Mn(Math.round(s.sampleRate/4)),W=s.createScriptProcessor(1024,1,1);W.onaudioprocess=(T)=>h.pull(T.outputBuffer.getChannelData(0));let F=s.createMediaStreamDestination();W.connect(F);let re=new Set,p={queue:h,endedListeners:re,release:()=>{W.onaudioprocess=null,W.disconnect(),h.clear();for(let T of F.stream.getTracks())T.stop();s.close().catch(()=>{return})}};V=p;try{let T=await M({...k,type:"microphone-open",id:v(S),payload:{sampleRate:s.sampleRate}},wo);if(!T||!("opened"in T)||T.opened!==!0)throw new O("HOST_REJECTED","Host did not open the microphone.");if(await A,V!==p)throw new O("DISCONNECTED","The microphone closed while it was opening.")}catch(T){if(V===p)V=null;throw p.release(),xe(),T}return{stream:F.stream,close:()=>{if(V!==p)return;V=null,p.release(),xe()},onEnded:(T)=>(re.add(T),()=>{re.delete(T)})}},Ce=(o)=>{if(!ur(o)||!_s(o))return;o.preventDefault(),te()},Fe=(o)=>{if(!ur(o)||o.key!=="Escape"||g?.surface!=="popover"||!g.popover)return;o.preventDefault(),ge(g.popover.id,"escape").catch(()=>{return})},ve=()=>{let o=g?.surface==="popover"?g.popover:void 0;if(!o)return;let s=Ae||q;if(ye===s)return;ye=s,ne(o.id,s).catch(()=>{return})},Ie=()=>{if(g?.surface!=="popover"||Ae)return;Ae=!0,ve()},De=(o)=>{if(g?.surface!=="popover"||o.relatedTarget!==null||!Ae)return;Ae=!1,ve()},oe=()=>{if(g?.surface!=="popover"||q)return;q=!0,ve()},Ue=()=>{if(g?.surface!=="popover"||!q)return;q=!1,ve()},Te=(o,s=1024)=>{if(!o.trim()||o.length>s)throw new O("HOST_REJECTED",`Identity must contain 1 to ${s} characters.`)},je=async(o,s)=>{if(o.kind!=="projects")Te(o.projectId);let A=v(S);J.set(A,s);try{await w({...k,type:"workspace-subscribe",id:v(S),payload:{subscriptionId:A,query:o}})}catch(h){if(J.delete(A),!B)le({...k,type:"workspace-unsubscribe",id:v(S),payload:{subscriptionId:A}});throw h}return()=>{if(!J.delete(A)||B)return;le({...k,type:"workspace-unsubscribe",id:v(S),payload:{subscriptionId:A}})}},nt=async(o,s)=>{if(o.kind==="session")Te(o.sessionId);if(o.kind==="project")Te(o.projectId);let A=v(S);Q.set(A,s);try{await w({...k,type:"shells-subscribe",id:v(S),payload:{subscriptionId:A,scope:o}})}catch(h){if(Q.delete(A),!B)le({...k,type:"shells-unsubscribe",id:v(S),payload:{subscriptionId:A}});throw h}return()=>{if(!Q.delete(A)||B)return;le({...k,type:"shells-unsubscribe",id:v(S),payload:{subscriptionId:A}})}},tt=async(o)=>{if("key"in o&&(o.key.length===0||o.key.length>yo))throw new O("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(o.op==="set"&&!yt(o.value))throw new O("HOST_REJECTED","Storage values must be JSON.");if(o.op==="set"&&new TextEncoder().encode(JSON.stringify(o.value)).length>Co)throw new O("HOST_REJECTED","Storage value exceeds 64 KiB.");if(o.scope==="device"&&g?.features?.deviceStorage!==!0)throw new O("UNSUPPORTED","This host does not support device storage.");let s=await M({...k,type:"storage",id:v(S),payload:o});if(!s||!("storage"in s)||s.op!==o.op)throw new O("HOST_REJECTED","Host did not return storage data.");return s},ge=(o,s)=>g?.features?.popovers!==!0&&!(g?.surface==="popover"&&g.popover?.id===o)?Promise.reject(new O("UNSUPPORTED","This host does not support popovers.")):w({...k,type:"popover-close",id:v(S),payload:s?{id:o,reason:s}:{id:o}}),ne=(o,s)=>g?.features?.popovers!==!0&&!(g?.surface==="popover"&&g.popover?.id===o)?Promise.reject(new O("UNSUPPORTED","This host does not support popovers.")):w({...k,type:"popover-anchor",id:v(S),payload:{id:o,active:s}});return t.addEventListener("keydown",Fe,!0),t.addEventListener("pointerover",Ie),t.addEventListener("pointermove",Ie),t.addEventListener("pointerout",De),t.addEventListener("focus",oe),t.addEventListener("blur",Ue),{onAction:(o)=>(_=o,()=>{if(_===o)_=null}),...dr(M,()=>v(S),Te,(o)=>Promise.reject(new O("HOST_REJECTED",o))),onProjects:(o)=>je({kind:"projects"},(s)=>{if(s.kind==="projects")o(s)}),onWorktrees:(o,s)=>je({kind:"worktrees",projectId:o},(A)=>{if(A.kind==="worktrees")s(A)}),onSessions:(o,s)=>je({kind:"sessions",projectId:o},(A)=>{if(A.kind==="sessions")s(A)}),onRunningShells:(o,s)=>nt(o,s),readShellOutput:async(o,s)=>{Te(o,Qt);let A=s?.cursor;if(A!==void 0&&(!Number.isInteger(A)||A<0))throw new O("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let h=s?.tailBytes;if(h!==void 0&&(!Number.isInteger(h)||h<1||h>qt))throw new O("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${qt}.`);let F=await M({...k,type:"shell-output",id:v(S),payload:{shellId:o,cursor:A,tailBytes:h}});if(!F||typeof F.output!=="string"||!Number.isFinite(F.cursor))throw new O("HOST_REJECTED","Host did not return shell output.");return F},stopShell:async(o)=>{if(Te(o,Qt),(await M({...k,type:"shell-stop",id:v(S),payload:{shellId:o}}))?.stopped!==!0)throw new O("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(o,s)=>{Te(o),await w({...k,type:"open-session",id:v(S),payload:{sessionId:o,messageId:s?.messageId}})},storage:{get:async(o,s)=>{let A=uo(s),h={op:"get",key:o};if(A)h.scope=A;let W=await tt(h);return W.op==="get"&&W.found?W.value:void 0},set:async(o,s,A)=>{let h=uo(A),W={op:"set",key:o,value:s};if(h)W.scope=h;await tt(W)},delete:async(o,s)=>{let A=uo(s),h={op:"delete",key:o};if(A)h.scope=A;await tt(h)},keys:async(o)=>{let s=uo(o),A={op:"keys"};if(s)A.scope=s;let h=await tt(A);if(h.op!=="keys")throw new O("HOST_REJECTED","Expected storage keys.");return h.keys}},onReady:(o)=>{if(i.add(o),g)o(g);return()=>{i.delete(o)}},onDirectory:(o)=>{if(c.add(o),g)o(g.directory);return()=>{c.delete(o)}},onSession:(o)=>{if(a.add(o),g)o(g.session);return()=>{a.delete(o)}},onSessionLifecycle:(o)=>{if(u.add(o),ae)o(ae);return()=>{u.delete(o)}},onConnection:(o)=>{if(R.add(o),g)o(g.connection);return()=>{R.delete(o)}},onSettings:(o)=>{if(b.add(o),g)o(g.settings);return()=>{b.delete(o)}},onItem:(o)=>{if(m.add(o),g)o(g.item);return()=>{m.delete(o)}},onBlock:(o)=>{if(P.add(o),g?.block)o(g.block);return()=>{P.delete(o)}},onServiceEvent:(o)=>(C.add(o),()=>{C.delete(o)}),onStatusControl:(o)=>(Ne.add(o),()=>{Ne.delete(o)}),onPopoverClosed:(o)=>(E.add(o),()=>{E.delete(o)}),setStatusControls:(o)=>{if(g?.features?.statusControls!==!0)return Promise.reject(new O("UNSUPPORTED","This host does not support status controls."));if(!Un(o))return Promise.reject(new O("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return w({...k,type:"status-controls",id:v(S),payload:{controls:o}})},openPopover:(o)=>{if(g?.features?.popovers!==!0)return Promise.reject(new O("UNSUPPORTED","This host does not support popovers."));if(!Go(o))return Promise.reject(new O("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return w({...k,type:"popover-open",id:v(S),payload:o})},closePopover:ge,setPopoverAnchorActive:ne,onResolve:(o)=>(Se=o,()=>{if(Se===o)Se=null}),toast:(o)=>{let s=o.message.trim();if(!s||s.length>to)return Promise.reject(new O("HOST_REJECTED",`Toast message must contain 1 to ${to} characters.`));if(o.copy&&o.copy!==!0&&(!o.copy.text.length||o.copy.text.length>oo))return Promise.reject(new O("HOST_REJECTED",`Toast copy text must contain 1 to ${oo} characters.`));return w({channel:N,v:L,type:"toast",id:v(S),payload:{...o,message:s}})},openUrl:(o)=>w({channel:N,v:L,type:"open-url",id:v(S),payload:{url:o}}),...Xn(w,()=>v(S),(o)=>Promise.reject(new O("HOST_REJECTED",o))),answerBlock:(o)=>w({channel:N,v:L,type:"block-answer",id:v(S),payload:{text:o.trim().slice(0,Ho)}}),writeClipboard:(o)=>w({channel:N,v:L,type:"clipboard-write",id:v(S),payload:{text:o}}),compose:(o)=>w({channel:N,v:L,type:"compose",id:v(S),payload:o}),attach:(o)=>w({channel:N,v:L,type:"attach",id:v(S),payload:Ot(o)}),startSession:async(o)=>{if(o.projectId!==void 0)Te(o.projectId);let s=o.worktree;if(s&&s!==!0)if(s.kind==="existing")Te(s.directory);else{if(s.name!==void 0)Te(s.name,200);if(s.baseBranch!==void 0)Te(s.baseBranch,200)}let A=await M({channel:N,v:L,type:"start-session",id:v(S),payload:Ko(o)},e.requestTimeoutMs??180000);if(!Xo(A))throw new O("HOST_REJECTED","Host did not return a session.");return A},prompt:(o)=>M({channel:N,v:L,type:"prompt",id:v(S),payload:zo(o)}).then((s)=>{if(!Vo(s))throw new O("HOST_REJECTED","Host did not return a prompt result.");return s}),...sr(w,()=>v(S),(o,s)=>Promise.reject(new O(o,s)),()=>g?.features?.sessionLinks===!0),close:()=>w({channel:N,v:L,type:"close",id:v(S)}),oauthStart:()=>w({channel:N,v:L,type:"oauth-start",id:v(S)}),oauthDisconnect:()=>w({channel:N,v:L,type:"oauth-disconnect",id:v(S)}),request:(o)=>(Dt(o.path)?M({channel:N,v:L,type:"request",id:v(S),payload:o}):pr()).then((s)=>{if(!co(s))throw new O("HOST_REJECTED","Host request result was empty.");return s}),serviceRequest:cr(M,()=>v(S),(o,s)=>Promise.reject(new O(o,s)),pr,()=>g?.features?.serviceBytes===!0),serviceStatus:()=>M({channel:N,v:L,type:"service-status",id:v(S)}).then((o)=>{if(!Jo(o))throw new O("HOST_REJECTED","Host did not return service status.");return o}),readFile:(o)=>(Ct(o)?M({channel:N,v:L,type:"file-read",id:v(S),payload:{path:o}}):lo()).then((s)=>{if(!Qo(s))throw new O("HOST_REJECTED","Host did not return file content.");return s}),writeFile:(o,s)=>{if(!Ct(o))return lo();if(s.length>so)return Promise.reject(new O("FILE_TOO_LARGE",`Content is over ${so} characters.`));return M({channel:N,v:L,type:"file-write",id:v(S),payload:{path:o,content:s}}).then((A)=>{if(!qo(A))throw new O("HOST_REJECTED","Host did not confirm the write.");return A})},listDir:(o)=>(Ct(o)?M({channel:N,v:L,type:"file-list",id:v(S),payload:{path:o}}):lo()).then((s)=>{if(!Zo(s))throw new O("HOST_REJECTED","Host did not return directory entries.");return s}),stat:(o)=>(Ct(o)?M({channel:N,v:L,type:"file-stat",id:v(S),payload:{path:o}}):lo()).then((s)=>{if(!en(s))throw new O("HOST_REJECTED","Host did not return file status.");return s}),generate:(o)=>{let s=o.prompt.trim(),A=o.system?.trim();if(s.length===0||s.length>io)return Promise.reject(new O("HOST_REJECTED",`Prompt must be 1 to ${io} characters.`));if(A!==void 0&&(A.length===0||A.length>ao))return Promise.reject(new O("HOST_REJECTED",`System prompt must be 1 to ${ao} characters.`));let h=o.maxOutputTokens===void 0?void 0:Math.min(Bo,Math.max(1,Math.floor(o.maxOutputTokens)));if(h!==void 0&&!Number.isFinite(h))return Promise.reject(new O("HOST_REJECTED","maxOutputTokens must be a number."));let W={prompt:s};if(A!==void 0)W.system=A;if(h!==void 0)W.maxOutputTokens=h;return M({channel:N,v:L,type:"generate",id:v(S),payload:W},e.requestTimeoutMs??Wo).then((F)=>{if(!tn(F))throw new O("HOST_REJECTED","Host did not return generated text.");return F})},onLateGenerateResult:(o)=>{D.add(o);for(let s of Z.splice(0))f([o],s);return Et(),()=>{D.delete(o)}},openMicrophone:Ee,setBadge:(o)=>w({channel:N,v:L,type:"badge",id:v(S),payload:{count:jo(o)}}),setHeight:(o)=>w({channel:N,v:L,type:"resize",id:v(S),payload:{height:Yo(o)}}),onFileOpen:(o)=>{if(ie.add(o),!H)H=!0,t.addEventListener("keydown",Ce,!0);if(U)o(U);return()=>{ie.delete(o)}},onFileSnapshot:(o)=>(ce=o,()=>{if(ce===o)ce=null}),onFileSaved:(o)=>(X.add(o),()=>{X.delete(o)}),reportFileChange:(o)=>ee({...k,type:"file-change",payload:{dirty:o.dirty,edited:o.edited}}),requestFileSave:te,reportFileUnsupported:()=>ee({...k,type:"file-unsupported"}),dispose:()=>{for(let o of J.keys())le({...k,type:"workspace-unsubscribe",id:v(S),payload:{subscriptionId:o}});J.clear();for(let o of Q.keys())le({...k,type:"shells-unsubscribe",id:v(S),payload:{subscriptionId:o}});if(Q.clear(),V)xe(),V.release(),V=null;if(B=!0,Se=null,_=null,ce=null,ie.clear(),X.clear(),H)t.removeEventListener("keydown",Ce,!0);t.removeEventListener("message",y),t.removeEventListener("keydown",Fe,!0),t.removeEventListener("pointerover",Ie),t.removeEventListener("pointermove",Ie),t.removeEventListener("pointerout",De),t.removeEventListener("focus",oe),t.removeEventListener("blur",Ue);for(let o of Y.values())clearTimeout(o.timer),o.reject(new O("HOST_UNAVAILABLE","Host client was disposed."));Y.clear(),i.clear(),c.clear(),a.clear(),u.clear(),R.clear(),b.clear(),m.clear(),P.clear(),C.clear(),Ne.clear(),E.clear(),D.clear(),Z.length=0}}};var _r=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Ui=new Set(_r);var Er=["none","agent","user"];var Ni=new Set(Er);var Es=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],fs=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],fr=(e,t)=>{t.style.colorScheme=e.mode;for(let[r,n]of Es)t.style.setProperty(r,e.tokens[n]);for(let[r,n,i]of fs){let c=e.tokens[i]??"";t.style.setProperty(r,c),t.style.setProperty(n,c)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},sn=(e,t)=>{if(fr(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var Ss={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},pe=(e,t)=>`var(--${e}, var(--oc-${Ss[e]}, ${t}))`,pt=pe("surface-background","transparent"),_o=pe("surface-elevated","transparent"),vt=pe("surface-elevated-foreground","inherit"),Je=pe("surface-foreground","inherit"),he=pe("surface-muted-foreground","gray"),Ts=pe("surface-muted","transparent"),Rt=pe("interactive-border","currentColor"),We=pe("interactive-hover","transparent"),bt=pe("interactive-active","transparent"),an=pe("interactive-selection","transparent"),cn=pe("interactive-selection-foreground","inherit"),ut=pe("primary","currentColor"),ln=pe("primary-text","inherit"),dn=pe("error-text","inherit"),hs=pe("font-sans","inherit"),un=pe("font-mono","monospace"),mr=pe("radius","9px"),pn=`calc(${mr} - 2px)`,Sr=`calc(${mr} - 4px)`,me=(e,t,r="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${r})`,Tr=`background-image: linear-gradient(${We}, ${We});`,_n=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,En="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",hr="box-shadow: var(--oc-sdk-lit);",fn=`inset 0 0.5px 0 0 ${me(Je,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,ms=`
:root {
  --oc-sdk-edge: ${me(Je,16)};
  --oc-sdk-field-bg: ${_o};
  --oc-sdk-raised-bg: ${pt};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${me(Je,14)};
  --oc-sdk-field-bg: ${me(pt,50,_o)};
  --oc-sdk-raised-bg: ${_o};
  --oc-sdk-field-lift: ${fn};
  --oc-sdk-raised-lift: ${fn};
  --oc-sdk-lit: ${fn};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,po=(e)=>{let t=pe(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${pe(`${e}-text`,"inherit")}; }`},d=(e)=>`calc(${e}rem / 14)`,As=`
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
`,Ar=`${ms}
.oc-sdk { color: ${Je}; font-family: ${hs}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Tr} }
.oc-sdk-mono { font-family: ${un}; }
.oc-sdk-muted { color: ${he}; }
${po("success")}${po("warning")}${po("error")}${po("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${ut}; --oc-sdk-tone-text: ${ln}; }

.oc-sdk-btn { border-radius: ${pn}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Sr}; }
.oc-sdk-btn[data-variant="default"] { color: ${ln}; background: ${me(ut,10,pt)}; border-color: ${me(ut,12)}; ${hr} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${me(ut,16,pt)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${me(ut,22,pt)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Ts}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${We}, ${We}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${bt}, ${bt}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${vt}; ${En} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${We}, ${We}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${bt}, ${bt}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${We}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${bt}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${pe("status-error","red")}; color: ${dn}; background: ${me("var(--oc-sdk-tone)",7,pt)}; border-color: ${me("var(--oc-sdk-tone)",12)}; ${hr} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${me("var(--oc-sdk-tone)",9,pt)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${me("var(--oc-sdk-tone)",11,pt)}; box-shadow: none; }

.oc-sdk-field-note { color: ${he}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${dn}; }
.oc-sdk-input { border-radius: ${pn}; background: var(--oc-sdk-field-bg); color: ${vt}; ${_n("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${he}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${We}, ${We}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${_n(me(Je,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${_n(pe("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${un}; }

.oc-sdk-search-icon { color: ${he}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${ut}; }
.oc-sdk-search-clear { border-radius: ${Sr}; color: ${he}; }
.oc-sdk-search-clear:hover { background: ${We}; color: ${Je}; }

.oc-sdk-trigger { border-radius: ${pn}; background: var(--oc-sdk-raised-bg); color: ${vt}; ${En} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${We}, ${We}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${bt}, ${bt}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${he}; }
.oc-sdk-trigger-chevron { color: ${he}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${vt}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${_o}; background-clip: padding-box; color: ${vt}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${We}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${an}; color: ${cn}; }
.oc-sdk-option-check { color: ${Je}; }
.oc-sdk-option[data-destructive="true"] { color: ${dn}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${me(pe("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${he}; }
.oc-sdk-popup-empty { color: ${he}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Rt}; border-radius: 4px; color: ${Je}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${me(Je,60,Rt)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Rt}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${pt}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${ut}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Tr} }
.oc-sdk-check-desc { color: ${he}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${me(Je,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${he}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${Je}; }
.oc-sdk-tab[aria-selected="true"] { color: ${cn}; background: ${an}; border-color: ${Rt}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${vt}; background: var(--oc-sdk-raised-bg); ${En} }
.oc-sdk-tab-count { color: ${he}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${me(Je,6)}; color: ${he}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${me("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${We}; }
.oc-sdk-row[aria-selected="true"] { background: ${an}; color: ${cn}; }
.oc-sdk-row-lead { font-family: ${un}; color: ${he}; }
.oc-sdk-row-sub { color: ${he}; }
.oc-sdk-row-meta { color: ${he}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${he}; }

.oc-sdk-empty-body { color: ${he}; }

.oc-sdk-spinner { color: ${he}; }
.oc-sdk-spinner-ring { border-color: ${Rt}; border-top-color: ${ut}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${me("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${he}; }

.oc-sdk-separator { color: ${he}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${me(Rt,40)}; }

.oc-sdk-progress-label { color: ${he}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${me(Je,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${ut}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${pe("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${pe("success-text","inherit")}; }

.oc-sdk-text a { color: ${ln}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${me(Rt,60)}; }
`,Xe=`
${ko}
${As}
${Ar}`;var gr=`/* Gauge 3 "Instrument": one flat face for the Work Status strip and the rail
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
`;var Or=`/* Gauge 3 "Instrument" tokens: the phase colours of the dial, the trace and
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
`;var wt={zh:{unit:"tok/s",now:"当前",toolRunning:"工具执行中",runningTool:"运行",compactingNow:"正在整理上下文",waitingPermission:"等授权",waitingQuestion:"等回答",connecting:"连接中",reconnecting:"重连中",noService:"需在 设置 → 扩展 里允许本地服务",noAccess:"需在 设置 → 扩展 里允许 Gauge 读取会话",unreachable:"连不上服务端事件流",measured:"实测",estimated:"估计",noReasoning:"无推理数据",lastReply:"上轮",lastStep:"上一步",engineSpeed:"引擎速度",tooShort:"时长不足，无法测速",ended:"已结束",failed:"上轮失败",sessionTotals:"会话用量",facts:"引擎与设备",took:"用时",mostly:"主要是",totalMemory:"总内存",askYou:"等你",read:"读取提示",wait:"等待",write:"生成",tool:"工具",speed:"平均速度",avg:"平均",firstWord:"首字",reading:"读取提示",compacting:"正在整理上下文",noReplyYet:"尚无回复",render:"渲染",queued:"排队",left:"剩余",model:"模型",cost:"已计费",tokens:"tokens",listValue:"按表价计",noPrice:"无公开价格",unpricedSteps:"无公开价格",olderNotPriced:"更早的步骤未计价",cacheHit:"缓存命中",clock30:"30秒",clock5:"5分钟",clock60:"1小时",clockAria:"生成速度时间轴，点按切换窗口",step:"单步",total:"累计",tree:"子代理",subagent:"子代理",engineHolds:"引擎载有",thisModel:"当前模型",ago:"前",memory:"内存",swap:"交换",pressure:"压力",normal:"正常",warning:"警告",critical:"严重"},en:{unit:"tok/s",now:"now",toolRunning:"running tool",runningTool:"Running",compactingNow:"Compacting",waitingPermission:"waiting for permission",waitingQuestion:"waiting for answer",connecting:"connecting",reconnecting:"reconnecting",noService:"Allow the local service in Settings → Extensions",noAccess:"Allow Gauge to read your sessions in Settings → Extensions",unreachable:"cannot reach the server stream",measured:"measured",estimated:"estimated",noReasoning:"no reasoning data",lastReply:"Last reply",lastStep:"Last step",engineSpeed:"Engine speed",tooShort:"too short to rate",ended:"ended",failed:"last turn failed",sessionTotals:"Session totals",facts:"Engine & machine",took:"Took",mostly:"Mostly",totalMemory:"Total",askYou:"waiting on you",read:"reading",wait:"waiting",write:"writing",tool:"tools",speed:"Average",avg:"avg",firstWord:"First word",reading:"reading prompt",compacting:"compacting",noReplyYet:"no reply yet",render:"render",queued:"queued",left:"left",model:"Model",cost:"Billed",tokens:"tokens",listValue:"At list price",noPrice:"no published price",unpricedSteps:"with no published price",olderNotPriced:"older steps not priced",cacheHit:"Cache hit",clock30:"30s",clock5:"5m",clock60:"1h",clockAria:"Generation clock. Tap to change the window",step:"step",total:"total",tree:"Subagents",subagent:"subagent",engineHolds:"Engine holds",thisModel:"this model",ago:"ago",memory:"Memory",swap:"Swap",pressure:"Pressure",normal:"normal",warning:"warning",critical:"critical"}};function Rr(e,t=wt.en){if(!e||e.state==="open")return"";if(e.state==="retrying")return t.reconnecting;return e.state==="off"?t.unreachable:t.connecting}function Ms(e,t,r,n=160,i=0.4){let c=1-Math.exp(-Math.max(0,r)/n),a=e+(t-e)*c;return Math.abs(t-a)<i?t:a}function br(){let e=new Map,t=null,r=null,n=null;return(i,c,a=!1)=>{if(!i.length)return e.clear(),t=r=n=null,[];let u=t===null?0:Math.min(200,Math.max(0,c-t)),R=new Map,b=n,m=i.map((P)=>{let C=Number.isFinite(P.v)?Math.min(1,Math.max(0,P.v)):0,Ne=e.get(P.t)??(r!==null&&P.t>r?b??C:C),E=a?C:Ms(Ne,C,u,160,0.0001);return R.set(P.t,E),b=E,{t:P.t,v:E}});return e=R,t=c,r=i.at(-1).t,n=m.at(-1).v,m}}function xr(e,t,r=100){let n=Math.max(1,...t);if(!Number.isFinite(e)||e<=0)return n;if(n>=e)return n;return e+(n-e)*(1-0.94**(Math.max(0,r)/100))}function Ir(e,t="series"){let r=e[t];if(!r||!Array.isArray(r.v))return[];let n=t==="seriesWide"?1e4:t==="seriesLong"?1000:250,i=r.step>0?r.step:n,c=Array.isArray(r.d)&&r.d.length===r.v.length?r.d:null;return r.v.map((a,u)=>({t:r.t0+(c?c[u]:u*i),v:a}))}function Mr(e){let t=Array.isArray(e)?e:[],r=t.length;if(r<2)return[];let n=[],i=[];for(let a=0;a<r-1;a+=1)n[a]=t[a+1].x-t[a].x,i[a]=(t[a+1].y-t[a].y)/n[a];let c=Array(r);c[0]=i[0],c[r-1]=i[r-2];for(let a=1;a<r-1;a+=1)c[a]=i[a-1]*i[a]<=0?0:(i[a-1]+i[a])/2;for(let a=0;a<r-1;a+=1)if(i[a]===0)c[a]=0,c[a+1]=0;else{let u=c[a]/i[a],R=c[a+1]/i[a],b=u*u+R*R;if(b>9){let m=3/Math.sqrt(b);c[a]=m*u*i[a],c[a+1]=m*R*i[a]}}return t.slice(0,-1).map((a,u)=>({c1x:a.x+n[u]/3,c1y:a.y+c[u]*n[u]/3,c2x:t[u+1].x-n[u]/3,c2y:t[u+1].y-c[u+1]*n[u]/3,x:t[u+1].x,y:t[u+1].y}))}var fe=window.matchMedia("(prefers-reduced-motion: reduce)"),Tn=(e)=>Boolean(e?.turn?.active||e?.status==="streaming"||e?.status==="tool");function ho(e,t){return e?.state==="saved"&&e.endedAt>0&&t-e.endedAt>=60000?e.endedAt:null}var ks={width:92,height:54,cx:46,cy:48,radius:42,ticks:25,stroke:2,inner:0.77,quarter:0.68,needle:0.71,tail:0.15,base:4,hub:4.8,orbit:0},ys={width:270,height:150,cx:135,cy:138,radius:117,ticks:61,stroke:2,inner:0.86,quarter:0.79,needle:0.77,tail:0.13,base:7,hub:8,orbit:9};function Xt(e){let t=e.ownerDocument.createElement("i");t.style.position="absolute",t.style.width="0",t.style.height="0",t.style.visibility="hidden",e.append(t);let r=(i,c)=>{t.style.color=`var(${i}, ${c})`,t.style.color=`color-mix(in srgb, var(${i}, ${c}), transparent 0%)`;let a=getComputedStyle(t).color,u=(a.match(/-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi)||[]).map(Number);if(u.length<3)return[128,128,128,1];let R=a.startsWith("color(srgb ")?255:1;return[u[0]*R,u[1]*R,u[2]*R,u[3]??1]},n={write:r("--g-write","#62d0ff"),read:r("--g-read","#ffb547"),tool:r("--g-tool","#b48cff"),land:r("--g-land","#79e3a3"),render:r("--g-render","#ff8fc7"),tick:r("--g-tick","rgba(128,128,128,.12)"),peak:r("--g-peak","#f2f2f3"),bg:r("--oc-bg","#08090a"),muted:r("--oc-muted","#888"),warning:r("--oc-warning","#fb0"),error:r("--oc-error","#f66")};return t.remove(),n}var ke=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,mo=(e,t,r)=>[0,1,2].map((n)=>Math.round(e[n]+(t[n]-e[n])*r)),xt=(e)=>Math.max(0,Math.min(1,e)),Cs=(e)=>1-(1-e)**3,Ht=(e)=>e<0.5?4*e**3:1-(-2*e+2)**3/2,vs=110,Us=13.5,Ao=0.55,kr=0.65;function yr(e,t,r){let n=e.getContext("2d"),i=Xt(t),c=r?ys:ks,{width:a,height:u,cx:R,cy:b,radius:m,ticks:P}=c,C=P-1,Ne=Array.from({length:P},(p,T)=>{let I=T/C,K=Math.PI+I*Math.PI,x=Math.cos(K),ue=Math.sin(K),Pe=m*(T%(C/4)===0?c.quarter:c.inner);return{f:I,x1:R+x*Pe,y1:b+ue*Pe,x2:R+x*m,y2:b+ue*m}}),E="idle",D=0,Z=0,Se=0,_=0,ie=0,X=50,ce=50,U=0,H=0,Y=1/0,J=1/0,Q=1/0,B=1/0,S=0,g=0,ae=[...i.write],Ae=0,q=0,ye=new Float32Array(P),V=new Float32Array(P),be=0,le="";function Et(){let p=Math.min(2,window.devicePixelRatio||1),T=Math.round(a*p),I=Math.round(u*p);if(e.width!==T||e.height!==I)e.width=T,e.height=I;n.setTransform(p,0,0,p,0,0)}function f(){if(!Number.isFinite(Y))return 0;return Y<0.36?Ht(Y/0.36):Y<1?1-Ht((Y-0.36)/0.64):0}let y=(p)=>xt(p/Math.max(1,X));function M(){if(E==="writing")return Se/Math.max(1,X);if(E==="reading"||E==="render")return Z;if(E==="idle")return y(_);return 0}let w=()=>(E==="tool"||E==="chase-read")&&!fe.matches,k=()=>Number.isFinite(Q),ee=()=>E==="reading"||E==="chase-read"?i.read:E==="tool"?i.tool:E==="render"?i.render:E==="waiting"?i.warning:E==="failed"?i.error:i.write,te=()=>k()||E==="writing"||E==="reading"||E==="render"?1:0;function xe(){if(k())return xt(U);if(E==="reading"||E==="render")return Z;return E==="writing"?Math.max(U,f()):0}function Ee(p){let T=xe(),I=E==="waiting"||E==="failed",K=E==="idle"&&!k()?y(_):0,x=E==="tool"||E==="chase-read",ue=C/4,Pe=fe.matches?ue:p/1500%1*P;for(let Be=0;Be<P;Be++){let $e=Be/C,se=0;if(I)se=0.4;else if(x&&!k()){let Me=(Pe-Be+P)%P;se=fe.matches?Me<=ue?1:0:Me<ue?(1-Me/ue)**1.3:Me>P-1?Me-(P-1):0}else if(T>0)se=xt((T-$e)*C+1)*(0.45+0.55*Math.min(1,$e/Math.max(T,0.01))**2);else if($e<=K)se=0.34;V[Be]=se}}let Ce=()=>{for(let T=0;T<P;T++)if(Math.abs(ye[T]-V[T])>0.004)return!0;let p=ee();return Math.abs(xe()-q)>0.002||Math.abs(te()-Ae)>0.01||Math.abs(p[0]-ae[0])+Math.abs(p[1]-ae[1])+Math.abs(p[2]-ae[2])>2};function Fe(p){let T=ee(),I=Math.min(1,p*9);for(let x=0;x<3;x++)ae[x]+=(T[x]-ae[x])*I;Ae+=(te()-Ae)*Math.min(1,p*8);let K=xe();q+=(K-q)*Math.min(1,p*(K<q?11:28));for(let x=0;x<P;x++)ye[x]=V[x]>=ye[x]?ye[x]+(V[x]-ye[x])*Math.min(1,p*30):Math.max(V[x],ye[x]-p*2.8);if(!Ce())ve()}function ve(){ae=[...ee()],Ae=te(),q=xe(),ye.set(V)}let Ie=()=>ae.map(Math.round);function De(){return Math.abs(H)>0.001||Math.abs(M()-U)>0.001||Math.abs(D-Z)>0.001||Number.isFinite(Y)||Number.isFinite(J)||k()||Number.isFinite(B)||S>0||X!==ce||w()||Ce()}function oe(p,T,I,K,x,ue){if(I-T<=0.001)return;n.strokeStyle=ke(K,x),n.lineWidth=ue,n.beginPath(),n.arc(R,b,p,Math.PI*(1+T),Math.PI*(1+I)),n.stroke()}function Ue(p,T,I,K,x){let ue=Math.PI*(1+T);n.fillStyle=ke(I,K),n.beginPath(),n.arc(R+Math.cos(ue)*p,b+Math.sin(ue)*p,x,0,7),n.fill()}function Te(p,T){n.strokeStyle=T,n.lineWidth=c.stroke,n.beginPath(),n.moveTo(p.x1,p.y1),n.lineTo(p.x2,p.y2),n.stroke()}function je(p,T,I,K){let x=m*(1-c.inner);n.lineCap="butt",oe(m-x/2,p,T,I,0.07*K,x+10),oe(m-x/2,p,T,I,0.11*K,x+2),n.lineCap="round"}function nt(p,T,I){let K=Math.PI+Math.max(-0.02,Math.min(1.03,p))*Math.PI,x=Math.cos(K),ue=Math.sin(K),Pe=(Be,$e)=>[R+x*Be-ue*$e,b+ue*Be+x*$e];n.fillStyle=ke(T,I),n.beginPath(),n.moveTo(...Pe(-m*c.tail,c.base*0.28)),n.lineTo(...Pe(0,c.base/2)),n.lineTo(...Pe(m*c.needle,0.6)),n.lineTo(...Pe(m*c.needle,-0.6)),n.lineTo(...Pe(0,-c.base/2)),n.lineTo(...Pe(-m*c.tail,-c.base*0.28)),n.closePath(),n.fill()}function tt(p,T){if(!fe.matches&&Math.abs(H)>0.5)for(let I=3;I>0;I--)nt(U-H*0.016*I,p,0.06*(4-I));nt(U,p,1),n.fillStyle=ke(i.bg,1),n.strokeStyle=ke(p,1),n.lineWidth=c.stroke,n.beginPath(),n.arc(R,b,c.hub,0,7),n.fill(),n.stroke(),n.fillStyle=ke(T,1),n.beginPath(),n.arc(R,b,c.hub*0.36,0,7),n.fill()}function ge(){if(!r)return;let p=E==="reading"||E==="render"?"100%":E==="writing"||E==="idle"?String(ce):"";if(r.textContent!==p)r.textContent=p,r.parentElement.dataset.active=String(Boolean(p))}function ne(p){Et(),n.clearRect(0,0,a,u),n.lineCap="round",ge();let T=Ie(),I=E==="idle"&&!k()?y(_):0,K=(E==="tool"||E==="chase-read")&&!k(),x=m+c.orbit;if(c.orbit)oe(x,0,1,i.tick,i.tick[3],2);if(q>0.004)je(0,q,T,1);if(I>0)je(0,I,T,0.45);if(K&&!fe.matches){let se=Math.min(1,p/1500%1*P/C);if(je(Math.max(0,se-0.22),se,T,1),c.orbit)oe(x,Math.max(0,se-0.22),se,T,0.9,2.5),Ue(x,se,T,0.22,8),Ue(x,se,T,1,3)}let ue=xe(),Pe=mo(T,i.peak,0.45);for(let se=0;se<P;se++){let Me=Ne[se];if(Te(Me,ke(i.tick,i.tick[3])),ye[se]>0.004){let rt=!K&&ue>0&&Me.f<=ue+1/C&&Me.f>ue-1/C;Te(Me,ke(rt?Pe:T,ye[se]))}}let Be=Math.max(g,y(_));if(S>0){let se=Be*Ht(Number.isFinite(J)?xt(J):1);je(0,se,i.land,1.5*S);for(let Me of Ne){if(Me.f>se+0.001)break;let rt=Number.isFinite(J)&&se-Me.f<2.5/C;Te(Me,ke(rt?mo(i.land,i.peak,0.65):i.land,rt?1:S))}if(c.orbit)oe(x,0,se,i.land,S,2.5)}if(c.orbit){if(q>0.004&&ue>0)oe(x,0,q,T,0.9,2.5),Ue(x,q,T,0.22,8),Ue(x,q,T,1,3);else if(q>0.004)oe(x,0,q,T,0.9-0.5*(1-Ae),2.5);else if(I>0)oe(x,0,I,T,0.4,2.5);if(ie>0&&(E==="writing"||E==="idle")&&!k())Ue(x,y(ie),i.bg,1,4.5),Ue(x,y(ie),i.error,1,2.6)}else if(q>0.004&&ue>0)Ue(m,q,T,0.25,5);if(Number.isFinite(B)){let se=Math.PI*(1+Be),Me=c.orbit?x:m,rt=Cs(B);n.strokeStyle=ke(i.land,0.8*(1-rt)),n.lineWidth=1.5,n.beginPath(),n.arc(R+Math.cos(se)*Me,b+Math.sin(se)*Me,2+rt*(c.orbit?16:6),0,7),n.stroke()}let $e=mo(i.peak,i.bg,0.38);tt(mo($e,i.peak,Ae),Ae>0.5?T:E==="idle"&&_>0?i.write:i.muted)}function o(p){let T=E;E=p.phase,D=Number.isFinite(p.share)?xt(p.share):0,Se=Number.isFinite(p.speed)?Math.max(0,p.speed):0,_=Number.isFinite(p.lastSpeed)?Math.max(0,p.lastSpeed):0,ie=Number.isFinite(p.peak)?Math.max(0,p.peak):0;let I=Math.max(50,ie,_,E==="writing"?Se:0);if(ce=Math.ceil(I/50)*50,E!==T&&(E==="reading"||E==="render"))Z=0;if(p.still||fe.matches){if(X=ce,Z=D,Y=J=B=1/0,S=0,!k())U=M(),H=0}else{if(E==="writing"&&T!=="writing")Y=0,J=B=1/0,S=0;if(E!=="writing")Y=1/0}if(Ee(be),(p.still||fe.matches)&&!k())ve();e.classList.toggle("dim",E==="dropped");let K=[E,D.toFixed(3),_,ie,ce,fe.matches,e.width].join("|");if(K!==le||De())le=K,ne(be)}function s(){if(fe.matches)return;J=0,B=1/0,S=1,g=xt(U)}function A(){if(fe.matches||E==="dropped")return;Q=0,U=H=q=Ae=0,ye.fill(0),Ee(be),ne(be)}function h(p,T){be=T;let I=!1;if(X!==ce){if(X+=(ce-X)*Math.min(1,p*2.5),Math.abs(ce-X)<=0.5)X=ce;I=!0}if(Z!==D){if(Z+=(D-Z)*Math.min(1,p*7),fe.matches||Math.abs(D-Z)<=0.001)Z=D;I=!0}let K=M();if(k()){Q+=p;let x=U;if(U=Q<Ao?Ht(Q/Ao):1+(K-1)*Ht(xt((Q-Ao)/kr)),H=p>0?(U-x)/p:0,Q>=Ao+kr)Q=1/0,H=0;I=!0}else if(fe.matches){if(U!==K||H!==0)U=K,H=0,I=!0}else if(Math.abs(H)>0.001||Math.abs(K-U)>0.001)H+=((K-U)*vs-H*Us)*p,U+=H*p,I=!0;else if(U!==K||H!==0)U=K,H=0,I=!0;if(Number.isFinite(Y)){if(Y+=p,Y>=1)Y=1/0;I=!0}if(Number.isFinite(J)){if(J+=p/0.55,J>=1)J=1/0,B=0;I=!0}else if(S>0)S=Math.max(0,S-p*1.1),I=!0;if(Number.isFinite(B)){if(B+=p/0.7,B>=1)B=1/0;I=!0}if(w())I=!0;if(Ee(T),Ce())Fe(p),I=!0;if(I)ne(T);return I}function W(){E="idle",D=Z=Se=_=ie=0,U=H=0,Y=J=Q=B=1/0,S=0,X=ce=50,le="",e.classList.remove("dim"),Ee(be),ve(),ne(be)}function F(){i=Xt(t),le="",Ee(be),ve(),ne(be)}function re(){Y=J=Q=B=1/0,S=0,X=ce,Z=D,U=M(),H=0,le="",Ee(be),ve(),ne(be)}return e.__gaugeDial=()=>({phase:E,pos:U,vel:H,target:M(),ceiling:X,ig:Number.isFinite(Y)?Y:null,env:f(),lit:E==="writing"?Math.max(U,f()):null}),{set:o,frame:h,busy:De,land:s,ignite:A,reset:W,retheme:F,still:re}}var Ze=30,ws=3,Vt=2;function Cr(e,t,r){let n=e.querySelector("canvas"),i=n.getContext("2d"),c=e.querySelector(".win"),a=Xt(r),u=br(),R=[30,300,3600],b=R[0],m=null,P=[],C=1,Ne=0,E=0,D=null,Z,Se="idle",_="",ie=!1,X=null,ce=0,U=!1,H=null,Y=()=>(X??Q()).map(Math.round),J=(f)=>H===null?1:Math.min(1,Math.max(0,(f-H)/1000)),Q=()=>Se==="reading"||Se==="chase-read"?a.read:Se==="tool"?a.tool:Se==="render"?a.render:a.write;function B(){let f=Math.min(2,window.devicePixelRatio||1),y=Math.max(1,n.getBoundingClientRect().width),M=Math.round(y*f),w=Math.round(Ze*f);if(n.width!==M||n.height!==w)n.width=M,n.height=w;return i.setTransform(f,0,0,f,0,0),y}function S(f){i.moveTo(f[0].x,f[0].y);for(let y of Mr(f))i.bezierCurveTo(y.c1x,y.c1y,y.c2x,y.c2y,y.x,y.y)}function g(f,y,M,w,k,ee,te,xe,Ee){if(i.clearRect(0,0,n.width,n.height),i.save(),Ee<1)i.beginPath(),i.rect(0,0,f*(1-(1-Ee)**3)+6,Ze),i.clip();ae(f,y,M,w,k,ee,te,xe),i.restore()}function ae(f,y,M,w,k,ee,te,xe){for(let[Ie,De]of ee??[]){if(De<=y||Ie>=y+M)continue;let oe=(Math.max(y,Ie)-y)*f/M,Ue=(Math.min(y+M,De)-y)*f/M,Te=Math.max(2,Ue-oe);if(i.fillStyle=ke(a.read,0.7),i.beginPath(),i.roundRect)i.roundRect(oe,Ze-2,Te,2,1);else i.rect(oe,Ze-2,Te,2);i.fill()}if(te||w.length<2){i.beginPath(),i.moveTo(0,Ze-Vt),i.lineTo(f,Ze-Vt),i.strokeStyle=te?ke(a.muted,0.8):ke(Y(),0.45),i.lineWidth=1.4,i.lineCap="round",i.stroke();return}let Ee=k.map((Ie)=>({x:(Ie.t-y)*f/M,y:Ze-Vt-Math.min(1,Math.max(0,Ie.v))*(Ze-ws-Vt)}));if(w.at(-1).v===0)Ee.at(-1).y=Ze-Vt;let Ce=Y(),Fe=i.createLinearGradient(0,0,0,Ze);Fe.addColorStop(0,ke(Ce,0.3)),Fe.addColorStop(1,ke(Ce,0)),i.beginPath(),S(Ee),i.lineTo(Ee.at(-1).x,Ze),i.lineTo(Ee[0].x,Ze),i.closePath(),i.fillStyle=Fe,i.fill();let ve=i.createLinearGradient(0,0,f,0);if(ve.addColorStop(0,ke(Ce,0.25)),ve.addColorStop(1,ke(Ce,1)),i.beginPath(),S(Ee),i.strokeStyle=te?ke(a.muted,0.8):ve,i.lineWidth=1.4,i.lineJoin="round",i.lineCap="round",i.stroke(),xe&&!te){let Ie=Ee.at(-1),De=Math.min(Ie.x,f-4);for(let[oe,Ue]of[[5.5,0.22],[2.2,1]])i.fillStyle=ke(Ce,Ue),i.beginPath(),i.arc(De,Ie.y,oe,0,7),i.fill()}}let Ae=()=>D===null&&!fe.matches&&(m?.status==="streaming"||Boolean(m?.turn?.active));function q(f,y=!1){if(!m||e.disabled)return;let M=Ae(),w=m.status==="streaming"&&b===30?0:200,k=Q();if(!X||fe.matches)X=[...k];else{let ge=Math.min(1,Math.max(0,f-ce)/1000*9);for(let ne=0;ne<3;ne++)X[ne]+=(k[ne]-X[ne])*Math.min(0.3,ge)}if(ce=f,U=k.some((ge,ne)=>Math.abs(ge-X[ne])>2),!U)X=[...k];let ee=fe.matches?1:J(f);if(ee>=1)H=null;let te=U||ee<1;if(M&&!y&&!te&&f-E<w)return;let xe=!M&&ie;ie=M;let Ee=M?Math.min(1500,Math.max(0,f-Ne)):0,Ce=b*1000,Fe=P.at(-1)?.t,ve=D!==null?D:M?m.generatedAt+Ee:Fe&&m.generatedAt-Fe<Ce?Fe:m.generatedAt,Ie=ve-Ce,De=Math.max(40,B()-c.offsetWidth-8),oe=P.filter((ge)=>ge.t>=Ie&&ge.t<=ve),Ue=Math.max(1,...oe.map((ge)=>ge.v));C=M?xr(C,[Ue],Math.min(200,f-E)):Ue,E=f;let Te=u(oe.map((ge)=>({t:ge.t,v:ge.v/C})),f,!M),je=!oe.some((ge)=>ge.v>0),nt=m.gauge?.bands,tt=[b,D??"",De,n.width,n.height,Se,je,oe.length,oe[0]?.t??0,oe.at(-1)?.t??0,oe.at(-1)?.v??0,Math.round(C*10),nt?.length??0,nt?.at(-1)?.[1]??0].join("|");if(!y&&!M&&!xe&&!te&&tt===_)return;_=tt,g(De,Ie,Ce,oe,Te,nt,je,M,ee)}function ye(f,y,M,w=!1){let k=performance.now();if(M)Se=M;if(m!==f)Ne=k;m=f,Z=y,D=f?ho(f.recording,f.generatedAt):null;let ee=b===3600&&f?.seriesWide?.v?.length?"seriesWide":b>30?"seriesLong":"series";P=f?Ir(f,f[ee]?.v?.length?ee:"series"):[];let te=b===30?Z.clock30:b===300?Z.clock5:Z.clock60;c.textContent=D===null?te:`${te} · ${Z.ended}`,e.setAttribute("aria-label",`${Z.clockAria}: ${c.textContent}`),e.title=D===null?c.textContent:`${c.textContent} · ${new Date(D).toLocaleString()}`,q(k,w)}function V(){b=R[0],C=1,m=null,Se="idle",_="",ie=!1,X=null,U=!1,H=null,u([],0),i.clearRect(0,0,n.width,n.height)}function be(){a=Xt(r),_="",X=null,q(performance.now(),!0)}e.addEventListener("click",()=>{b=R[(R.indexOf(b)+1)%R.length],C=1,u([],0),ye(m,Z,void 0,!0),t?.()});function le(){if(fe.matches||!m)return;H=performance.now(),q(H)}function Et(){return Ae()||U||H!==null}return{update:ye,paint:q,reset:V,retheme:be,reveal:le,animating:Et,get seconds(){return b}}}var _e=(e,t,r)=>{let n=document.createElement(e);if(t)n.className=t;if(r!==void 0)n.textContent=r;return n};function Ft(e){let t=Number(e)||0;if(t>=1e9)return`${(t/1e9).toFixed(t>=10000000000?0:1)}B`;if(t>=1e6)return`${(t/1e6).toFixed(t>=1e8?0:1)}M`;if(t>=1e4){let r=Math.round(t/1000);return r>=1000?`${(t/1e6).toFixed(1)}M`:`${r}k`}if(t>=1000)return`${(t/1000).toFixed(1)}k`;return String(Math.round(t))}function Nt(e,t=0){let n=((Number(e)||0)*100).toFixed(t);if(t>0)n=n.replace(/\.?0+$/,"");return`${n}%`}function vr(e){let t=Number(e)||0;if(t<=0)return"—";if(t<1000)return`${Math.round(t)} ms`;return`${(t/1000).toFixed(t<1e4?1:0)} s`}function hn(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`$${e.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}`;return`$${e.toFixed(Math.abs(e)>=10?2:4)}`}function Ur(e){let t=Number(e);if(!Number.isFinite(t)||t<1000)return"";let r=Math.floor(t/1000);if(r<60)return`${r}s`;let n=Math.floor(r/60);if(n<60)return`${n}m ${String(r%60).padStart(2,"0")}s`;return`${Math.floor(n/60)}h ${String(n%60).padStart(2,"0")}m`}var wr=`.totals-grid {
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
`;var Nr=[{key:"input",label:"In",share:"prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included, and their share of the prompt"},{key:"output",label:"Out",share:"generated",hint:"tokens written in the answers, subagents included, and their share of the generated tokens"},{key:"reasoning",label:"Think",share:"generated",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}];function Lr(e){let t=e.getRootNode();(t.head??t).append(_e("style","",wr));let r=new Map;e.textContent="";for(let n of Nr){let i=_e("div",["cell",n.top?"cell-top":""].filter(Boolean).join(" ")),c=_e("span","cell-label",n.label),a=_e("span","cell-value","0"),u=_e("i","cell-share","");a.append(u),i.append(c,a),i.title=n.hint,e.append(i),r.set(n.key,{value:a,share:u})}return r}var mn=new WeakMap;function Pr(e,t,r=!1){Ls(e,t);for(let{value:n}of e.values()){let i=n.textContent;if(r&&mn.has(n)&&mn.get(n)!==i)n.animate([{opacity:0.45,transform:"translateY(.3em)"},{opacity:1,transform:"none"}],{duration:520,easing:"cubic-bezier(.16, 1, .3, 1)"});mn.set(n,i)}}function Ls(e,t){let r=t.totals??{},n=r.prompt||0,i=r.generated||0;for(let c of Nr){let a=e.get(c.key);if(!a)continue;if(!t.totals){a.value.firstChild.textContent="—",a.share.textContent="";continue}let u=r[c.key]??0;if(c.key==="ttft"){a.value.firstChild.textContent=t.live?.ttftMs>0?vr(t.live.ttftMs):"—",a.share.textContent="";continue}if(c.key==="cacheHitRate"){a.value.firstChild.textContent=n>0?Nt(u,2):"—",a.share.textContent="";continue}if(a.value.firstChild.textContent=Ft(u),c.key==="cacheRead"){a.share.textContent=r.cacheWrite>0?`write ${Ft(r.cacheWrite)}`:"";continue}let R=c.share==="prompt"?n:c.share==="generated"?i:0;a.share.textContent=R>0?Nt(u/R,1):""}}var Gr=24;function $r(e){let t=Number(e?.total)||0,r=Number(e?.cache)||0,n=Number(e?.processed)||0,i=Number(e?.timeMs)||0,c=t-r;if(!(c>0))return{share:1,leftMs:null};let a=Math.min(c,Math.max(0,n-r)),u=a/c,R=a>0&&i>0&&u<1?(c-a)*i/a:null;return{share:u,leftMs:R}}var Dr=(e,t)=>t?`${e} · ${t}`:e,Ps=(e)=>e.length>Gr?`${e.slice(0,Gr-1)}…`:e;function An(e,t){if(!e)return null;let r=Ur(e.ms);if(e.kind==="compaction")return Dr(t.compactingNow,r);if(e.kind==="tool"){let n=typeof e.name==="string"&&e.name?Ps(e.name):"";return Dr(n?`${t.runningTool} ${n}`:t.toolRunning,r)}return null}var Bt="cubic-bezier(.16, 1, .3, 1)",gn="cubic-bezier(.4, 0, 1, 1)";function Hr(e,t,{move:r=!0,direction:n=1,stagger:i=0,all:c=!1,ghost:a=!0}={}){let u=e.textContent;if(u===t&&!c)return;let R=[...u],b=[...t].map((C)=>_e("span","d",C));if(e.replaceChildren(...b),!r)return;let m=R.length-b.length,P=0.7*n;b.forEach((C,Ne)=>{let E=R[Ne+m]??"";if(!c&&E===C.textContent)return;let D=Ne*i,Z=a&&E&&E!==C.textContent;if(C.animate([{opacity:Z?0.25:0,transform:`translateY(${P}em)`},{opacity:1,transform:"none"}],{duration:420,delay:D,easing:Bt,fill:"backwards"}),!Z)return;C.dataset.was=E,C.animate([{opacity:0.45,transform:"none"},{opacity:0,transform:`translateY(${-P}em)`}],{duration:170,delay:D,easing:"ease-out",fill:"both",pseudoElement:"::after"})})}var go=(e,{delay:t=0,distance:r=6,duration:n=460}={})=>e.animate([{opacity:0,transform:`translateY(${r}px)`},{opacity:1,transform:"none"}],{duration:n,delay:t,easing:Bt,fill:"backwards"});var Xr=(e)=>{let t=e.trim();if(!t)return"";let n=(t.split(":")[0]??"").toLowerCase();return n.endsWith("-gguf")?n.slice(0,-5):n},Vr=(e,t)=>{let r=Xr(e),n=Xr(t);if(!r||!n)return!1;if(r===n)return!0;return r.endsWith(`/${n}`)||n.endsWith(`/${r}`)};var Wt=["read","wait","write","tool"],mt=(e,t)=>t==="read"?e.readMs:t==="wait"?e.waitMs:t==="write"?e.writeMs:e.toolMs,Fr=(e)=>{let t=null;for(let r of Wt)if(mt(e,r)>0&&(t===null||mt(e,r)>mt(e,t)))t=r;return t},Br=(e)=>{let t=e;if(!t||typeof t!=="object")return null;if(![t.totalMs,t.readMs,t.waitMs,t.writeMs,t.toolMs].every((i)=>typeof i==="number"&&Number.isFinite(i)&&i>=0))return null;let n=t;if(n.totalMs<=0||Math.abs(n.readMs+n.waitMs+n.writeMs+n.toolMs-n.totalMs)>1)return null;return n};var et="—",Kt=(e)=>Number.isFinite(e)?e===0?"0":e.toFixed(e>=100?0:1):et,On=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:et,Oo=(e)=>`${100*Math.max(0,Math.min(1,e||0))}%`,It=(e)=>{if(!Number.isFinite(e))return et;let t=Math.round(e/1000);if(t<60)return`${e<1e4?(e/1000).toFixed(1):t}s`;if(t<3600)return`${Math.floor(t/60)}m${t%60?` ${t%60}s`:""}`;return`${Math.floor(t/3600)}h ${t%3600/60}m`},Ve=(e,t)=>{if(e.textContent!==t)e.textContent=t};function Wr(e,{onWindow:t,totals:r=!1,expandedClock:n}={}){if(n)e.dataset.dial="large";let i=e.attachShadow({mode:"open"}),c=_e("div");c.id="root",c.innerHTML=`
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
    <div class="fold"><div class="fold-in"><div class="rows" id="facts" role="group"></div></div></div>`,i.append(_e("style","",`${Or}
${gr}`),c);let a=(l)=>c.querySelector(l),u=a(".hero"),R=a(".value"),b=a(".unit"),m=a(".state"),P=a(".sparkrow"),C=a(".receipt"),Ne=a(".fold"),E=yr(a(".dial"),c,a(".dial-limit")),D=Cr(P,t,c),Z=a(".rows"),Se=new Map,_=wt.en,ie=!1,X=null,ce=!0,U=null,H="",Y="",J=null,Q=null,B=null,S=null,g=0,ae=null,Ae=!1,q=null,ye=!1,V=()=>!ce&&!document.hidden&&!fe.matches;function be(l=!1){let G=document.documentElement?.dataset?.ocTheme??"";if(!l&&(e.dataset.ocTheme??"")===G)return;e.dataset.ocTheme=G,E.retheme(),D.retheme()}new MutationObserver(()=>be()).observe(document.documentElement,{attributes:!0,attributeFilter:["data-oc-theme"]});function le(){let l=U?.gauge?.mac,G=l?.pressure==="warning"||l?.pressure==="critical",de=0,z=ie;u.setAttribute("aria-expanded",String(ie));for(let[j,Oe]of Se){let Re=ie;if(j==="memory"){if(Re=U?.gauge?.macSupported!==!1&&(ie||G),Re&&!ie)z=!0}if(j==="tree")Re=ie&&U?.subagents?.running>0;if(!Re&&X===j)X=null;let Ye=Re&&X===j;if(Et(Oe,Re),Oe.row.inert=!Re,Re)Oe.row.style.setProperty("--i",String(de++));Oe.row.classList.toggle("open",Ye),Oe.button.setAttribute("aria-expanded",String(Ye)),Oe.detail.inert=!Ye}c.dataset.fold=z?"open":"closed"}function Et(l,G){if(G)l.leaving?.cancel(),l.leaving=null,l.row.hidden=!1;else if(!l.row.hidden&&!l.leaving){if(!V()){l.row.hidden=!0;return}l.leaving=l.row.animate([{opacity:1,transform:"none"},{opacity:0,transform:"translateY(-5px)"}],{duration:260,easing:gn,fill:"forwards"}),l.leaving.onfinish=()=>{l.row.hidden=!0,l.leaving?.cancel(),l.leaving=null}}}u.addEventListener("click",()=>{if(ie=!ie,!ie)X=null;le()});function f(l){let G=_e("div","row");G.dataset.fact=l,G.innerHTML=`<button type="button" class="line" aria-expanded="false" aria-controls="detail-${l}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${l}"></div></div>`;let de=G.querySelector("button"),z={row:G,button:de,label:G.querySelector(".k"),value:G.querySelector(".v"),detail:G.querySelector(".in")};return de.addEventListener("click",()=>{X=X===l?null:l,le()}),Se.set(l,z),Z.append(G),z}function y(l){let G=_e("div","item"),de=_e("span","k"),z=_e("span","v");return G.append(de,z),l.append(G),(j,Oe,Re=!1)=>{G.hidden=Re,Ve(de,_[j]),Ve(z,Oe)}}function M(l,G){let de=_e("div","meters"),z=Array.from({length:G},()=>{let j=_e("div","meter"),Oe=_e("i","fill");return j.append(Oe),de.append(j),Oe});return l.append(de),z}let w=f("reply"),k=f("tree"),ee=f("model"),te=f("memory"),xe=_e("div","segs"),Ee=_e("div","sub"),Ce=Wt.map((l)=>_e("i",`seg ${l}`));xe.append(...Ce),w.detail.append(xe,Ee);let Fe=y(w.detail),ve=y(w.detail),Ie=y(w.detail),De=y(w.detail),oe=y(ee.detail),Ue=y(ee.detail),Te=y(ee.detail),[je,nt]=M(ee.detail,2),tt=y(ee.detail),ge=_e("div","sub id");ee.detail.append(ge);let ne=r?_e("div","totals-grid"):null;if(ne)ne.setAttribute("role","group"),Ne.after(ne);let o=ne&&Lr(ne),[s]=M(te.detail,1),A=y(te.detail),h=y(te.detail),W=y(te.detail),F="";function re(l,G){let de=l?.gauge,z=de?.lastTurn,j=Br(z?.split),Oe=Tn(l),Re=z?.askMs>=1000?z.askMs:0,Ye=j?Fr(j):null,Qe=Re>0&&(!Ye||Re>mt(j,Ye));Ve(w.label,_.took),Ve(w.value,j?It(j.totalMs+(Qe?Re:0)):et);let ot=Wt.filter((He)=>j&&mt(j,He)>=50).map((He)=>`${It(mt(j,He))} ${_[He]}`);if(Re)ot.push(`${It(Re)} ${_.askYou}`);Ve(Ee,ot.join(" · ")),xe.hidden=!j,Ce.forEach((He,at)=>{He.style.width=Oo(j?mt(j,Wt[at])/j.totalMs:0)});let ct=!G&&!Oe&&z?.endedAt&&z.endedAt!==q&&Ae;if(ct)E.land();if(ct&&V())B?.cancel(),B=xe.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});let Pt=j?[`${_.took} <b>${It(j.totalMs+(Qe?Re:0))}</b>`,Number.isSafeInteger(z?.tokens)&&z.tokens>0?`<b>${z.tokens.toLocaleString(e.lang==="zh"?"zh-CN":"en-US")}</b> ${_.tokens}`:""].filter(Boolean).join(" · "):"";K(Oe?"":Pt,Boolean(ct)),q=z?.endedAt,Ae=Oe,Fe("mostly",Qe?_.askYou:Ye?_[Ye]:et);let ft=z?.tokensPerSecond;ve("speed",Number.isFinite(ft)?`${Kt(ft)} ${_.unit} · ${z.source==="estimate"?_.estimated:_.measured}`:et),Ie("firstWord",It(Oe?l.live?.ttftMs:z?.ttftMs??l?.live?.ttftMs));let lt=de?.engineTps,St=l?.live?.lastStep?.tps;De(lt>0?"engineSpeed":"lastStep",`${Kt(lt>0?lt:St)} ${_.unit}`,!(lt>0||St>0));let dt=de?.chatModel,st=de?.model,we=l?.cost;Ve(ee.label,_.model),Ve(ee.value,dt?.name||et),Ve(ge,dt?.id||"");let it=[dt&&st&&Vr(dt.id,st.id)?_.thisModel:st?.name,st?.quant].filter(Boolean).join(" · ");ee.button.title=[dt?.id,st&&`${_.engineHolds}: ${it}`].filter(Boolean).join(" · "),tt("engineHolds",it||et),oe("cost",hn(we?.billed?.total));let Tt=we?.mode==="api"&&Number.isFinite(we.total)&&(we.coverage>0||!we.lowerBound);Ue("listValue",Tt?`${we.lowerBound?"≥ ":""}${hn(we.total)}`:l?.totals?.steps?_.noPrice:et);let qe=l?.live?.lastStep,Mt=qe&&qe.total-qe.tokens+qe.cacheRead+qe.cacheWrite,At=Mt>0?qe.cacheRead/Mt:null,gt=l?.totals?.prompt>0?l.totals.cacheHitRate:null;if(Te("cacheHit",gt===null?et:`${At===null?et:Nt(At,1)} ${_.step} · ${Nt(gt,1)} ${_.total}`),je.style.width=Oo(At),nt.style.width=Oo(gt),ne){if(ne.hidden=!l?.totals,!ne.hidden)Pr(o,l,V())}let Ge=de?.mac;Ve(te.label,_.memory);let Mo=["warning","critical"].includes(Ge?.pressure);Ve(te.value,`${On(Ge?.usedBytes)}${Mo?` · ${_[Ge.pressure]}`:""}`),te.row.classList.toggle("warning",Ge?.pressure==="warning"),te.row.classList.toggle("critical",Ge?.pressure==="critical"),A("totalMemory",On(Ge?.totalBytes)),h("swap",On(Ge?.swapUsedBytes)),W("pressure",_[Ge?.pressure]??et),s.style.width=Oo(Ge?.totalBytes>0?Ge.usedBytes/Ge.totalBytes:0);let kt=l?.subagents?.active??[];Ve(k.label,_.tree),Ve(k.value,String(l?.subagents?.running??0));let ht=kt.map((He,at)=>[He.title||`${_.subagent} ${at+1}`,`${Kt(He.tps)} ${_.unit}`,Number.isFinite(He.generated)&&`${Ft(He.generated)} ${_.tokens}`].filter(Boolean).join(" · "));if(l?.subagents?.running>kt.length)ht.push(`+${l.subagents.running-kt.length}`);let Jt=JSON.stringify(ht);if(Jt!==F)F=Jt,k.detail.replaceChildren(...ht.map((He)=>_e("div","sub",He)));return le(),Boolean(ct)}let p={height:"26px",opacity:1,transform:"none"},T={height:"0px",opacity:0,transform:"translateY(8px)"};function I(){S?.cancel(),S=null,C.hidden=!0,C.dataset.body=""}function K(l,G){if(l){if(C.dataset.body!==l)C.dataset.body=l,C.innerHTML=l;let de=Boolean(S);if(S?.cancel(),S=null,!C.hidden&&!de)return;if(C.hidden=!1,V())C.animate([T,p],{duration:620,delay:G?320:0,easing:Bt,fill:"backwards"})}else if(!C.hidden&&!S){if(!V()){I();return}S=C.animate([p,T],{duration:340,easing:Bt,fill:"forwards"}),S.onfinish=I}}function x(l,G){if(m.title=G||"",G)m.hidden=!1,m.removeAttribute("aria-hidden"),Ve(m,G);if(Y===l&&(G&&J===m||!G&&!J))return;let de=J;if(Y=l,Q?.cancel(),Q=null,!G){if(J=null,de===m&&V())m.setAttribute("aria-hidden","true"),Q=m.animate([{opacity:1},{opacity:0}],{duration:200,easing:gn}),Q.onfinish=()=>{if(!J)m.hidden=!0,Ve(m,""),Q=null};else m.hidden=!0,Ve(m,"");return}if(J=m,V())Q=go(m)}function ue(l){if(ae=null,document.hidden)return;let G=Math.min(0.05,Math.max(0,(l-g)/1000)),de=E.frame(G,l);if(g=l,D.paint(l),V()&&(de||!P.hidden&&!P.disabled&&Be()))ae=requestAnimationFrame(ue)}let Pe=0,Be=()=>performance.now()<Pe;function $e(l,G=""){U=l,H=G;let de=Boolean(ho(l?.recording,l?.generatedAt)),z=l?.status,j=l?.gauge,Oe=l?.live?.lastStep,Re=z==="idle",Ye=z?.startsWith("waiting-"),Qe=!Ye&&j?.prompt?.total>0?j.prompt:null,ot=Re&&!Qe?j?.render:null,ct=l?.doing??null,Pt=!Ye&&ct?.kind==="compaction",ft=Qe?$r(Qe):null,lt=j?.engineTps??Oe?.tps,St=Rr(l?.stream,_),dt=j?.lastTurn?.tokensPerSecond,st=!Tn(l)&&!Qe&&!Pt&&!St&&Number.isFinite(dt),we=z,Le="",it=null;if(!l)we="notice",Le=G||_.connecting;else if(St&&!Qe&&!ot)we="connection",Le=St;else if(Ye)Le=z==="waiting-question"?_.waitingQuestion:_.waitingPermission;else if(Pt)we="compaction",Le=An(ct,_),it=ft?ft.share:null;else if(Qe){if(we=Qe.kind,it=ft.share,Le=we==="compaction"?_.compacting:_.reading,ft.leftMs!==null)Le+=` · ${It(ft.leftMs)} ${_.left}`}else if(ct?.kind==="tool")we="tool",Le=An(ct,_);else if(z==="tool")Le=_.toolRunning;else if(z==="failed")Le=_.failed;else if(ot){we="render";let at=ot.step;if(at?.max>0)it=at.value/at.max;Le=[at?`${_.render} ${at.value} / ${at.max}`:_.render,ot.state!=="queued"&&ot.startedAt&&It(l.generatedAt-ot.startedAt),ot.queued>0&&`${ot.queued} ${_.queued}`].filter(Boolean).join(" · ")}else if(Re&&st)Le=Oe&&!Number.isFinite(lt)?_.tooShort:_.lastReply;else if(z==="streaming"&&Number.isFinite(l?.live?.tps)&&l.live.tps>0)Le=_.write;else if(Number.isFinite(lt)){if(!n?.open)Le=`${_.lastStep} ${Kt(lt)} ${_.unit}`}else if(Re)if(Oe)Le=_.tooShort;else Le=j?.lastTurn||l.totals?.steps?_.lastReply:_.noReplyYet;x(we,Le);let Tt=!l?"idle":St?"dropped":Ye?"waiting":Pt?it!==null?"reading":"chase-read":Qe?"reading":we==="tool"?"tool":z==="failed"?"failed":we==="render"?"render":z==="streaming"?"writing":"idle",qe=Tt==="writing",Mt=!St&&Number.isFinite(l?.live?.tps)?Math.max(0,l.live.tps):null,At=st?dt:qe||Mt===null?Mt:0,gt=Kt(At),Ge=`${_.unit}${st?` ${_.avg}`:qe?` ${_.now}`:""}`;if(b.hidden=At===null,R.classList.toggle("stale",!qe||!(At>0)),c.dataset.phase=Tt,(Tt==="reading"||Tt==="render")&&it!==null)gt=String(Math.round(it*100)),Ge="%",b.hidden=!1,R.classList.remove("stale");E.set({phase:Tt,share:it,speed:qe?Mt:0,peak:l?.rates?.peak,lastSpeed:st?dt:lt,still:ce||de});let Mo=l&&(l.series?.v?.length||Oe||j?.lastTurn||qe),kt=Boolean(Mo)&&!n?.open;P.hidden=!kt,P.disabled=!kt,D.update(l,_,Tt);let ht=re(l,de),Jt=Number(gt)<Number(R.textContent),He=b.textContent===Ge;if(Hr(R,gt,{move:V(),direction:Jt?-1:1,all:ht&&V(),stagger:ht?55:0,ghost:He&&!ht}),b.textContent!==Ge){if(b.textContent=Ge,V())go(b,{distance:4,duration:360})}if(l&&ce)c.getBoundingClientRect(),c.removeAttribute("data-still"),ce=!1;if(l&&!ye&&!document.hidden)ye=!0,se();return Pe=l?.series?.v?.length&&D.animating()?performance.now()+1500:0,Me(),ht}function se(){if(fe.matches)return;E.ignite(),D.reveal(),[...ne?.children??[]].forEach((l,G)=>go(l,{delay:180+G*45,duration:620}))}function Me(){if(ae!==null||!V())return;if(!E.busy()&&(P.hidden||P.disabled||!Be()))return;g=performance.now(),ae=requestAnimationFrame(ue)}document.addEventListener("visibilitychange",()=>{if(!document.hidden)Me()});function rt(){if(ae!==null)cancelAnimationFrame(ae);ae=null,ce=!0,c.setAttribute("data-still","");for(let l of[Q,B])l?.cancel();Q=B=null,X=J=q=null,Y="",ie=Ae=!1,I();for(let l of Se.values())l.leaving?.cancel(),l.leaving=null;E.reset(),D.reset(),$e(null)}function Jr(l){_=l.locale?.toLowerCase().startsWith("zh")?wt.zh:wt.en,e.lang=_===wt.zh?"zh":"en",e.dataset.pointer=l.device?.pointer??"",u.title=_.facts,Z.setAttribute("aria-label",_.facts),ne?.setAttribute("aria-label",_.sessionTotals),be(!0),$e(U,H)}fe.addEventListener("change",()=>{if(fe.matches){for(let l of[Q,B])l?.cancel();Q=null,m.hidden=J!==m,E.still()}$e(U,H)});let xn=-1;return new ResizeObserver(()=>{if(e.clientWidth===xn)return;xn=e.clientWidth,requestAnimationFrame(()=>$e(U,H))}).observe(e),n?.addEventListener("toggle",()=>$e(U,H)),be(),rt(),{render:$e,reset:rt,configure:Jr,get seconds(){return D.seconds}}}var Io=rn(),xo=document.querySelector("#root"),Lt=Wr(xo,{totals:!0,onWindow:bn}),Yt=null,Rn="",zt=0,Kr,jt=0,Ro=0,bo=!1,zr="Open a chat to read its usage.";new ResizeObserver(()=>{let e=Math.max(24,Math.ceil(xo.getBoundingClientRect().height)+2);if(!bo||e===Ro)return;Ro=e,Io.setHeight(e).catch(()=>{if(e===Ro)Ro=0})}).observe(xo);async function jr(e){if(e!==zt||!Yt||document.hidden)return;try{let t=await Io.serviceRequest({method:"GET",path:"/state",query:{session:Yt,model:Rn,surface:"status",window:String(Lt.seconds)}});if(e!==zt)return;let r=JSON.parse(t.body);if(!r.ok)throw Error(r.error||"Gauge cannot read this session.");Lt.render(r),jt=0}catch(t){if(e!==zt)return;jt++;let r=t instanceof O&&["NO_SERVICE","NOT_GRANTED","DISABLED"].includes(t.code);Lt.render(null,r?"Allow the local service in Settings → Extensions.":t.message||"Gauge could not read this session.")}if(e===zt)Kr=setTimeout(()=>void jr(e),jt?Math.min(5000,500*2**jt):500)}function bn(){clearTimeout(Kr),jr(++zt)}function Yr(e){let t=e?.id??null,r=typeof e?.model==="string"?e.model:"";if(Yt===t&&r===Rn&&bo)return;if(!bo||Yt!==t)Lt.reset(),jt=0;if(bo=!0,Yt=t,Rn=r,!t)Lt.render(null,zr);bn()}Io.onReady((e)=>{sn(e,document.documentElement),Lt.configure(e),zr=xo.lang==="zh"?"打开会话以查看用量。":"Open a chat to read its usage.",Yr(e.session)});Io.onSession(Yr);document.addEventListener("visibilitychange",bn);})();
