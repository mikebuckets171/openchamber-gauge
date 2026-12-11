(()=>{var C="openchamber.sdk",v=1;var _o=`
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
`;function hn(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let r=new WeakMap;e.addEventListener("scroll",(s)=>{let i=s.target===e?t:s.target;if(!(i instanceof Element))return;if(!i.hasAttribute("data-oc-scrolling"))i.setAttribute("data-oc-scrolling","");let c=r.get(i);if(c!==void 0)clearTimeout(c);r.set(i,setTimeout(()=>{r.delete(i),i.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Vr=`(${hn.toString()})(document);`;var Eo=128,fo=65536;var Gt=128;var Dt=65536;var To=8000,So=192000,ho=120000;var mn=(e)=>{let t=[],r=0,s=0;return{push:(i)=>{t.push(i),s+=i.length;while(s-r>e&&t.length>1){let c=t.shift();s-=c?.length??0,r=0}},pull:(i)=>{let c=0;while(c<i.length&&t.length>0){let a=t[0],d=Math.min(i.length-c,a.length-r);if(i.set(a.subarray(r,r+d),c),c+=d,r+=d,r>=a.length)t.shift(),s-=a.length,r=0}i.fill(0,c)},clear:()=>{t.length=0,r=0,s=0},get size(){return s-r}}};var Rn=/^[a-z][a-z0-9-]{0,39}$/;var An=(e)=>Object(e)===e&&!Array.isArray(e),mo=(e,t)=>Object.keys(e).every((r)=>t.includes(r)),gn=(e)=>String(e)===e&&e.length>=1&&e.length<=60,On=(e)=>String(e)===e&&e.length>=1&&e.length<=80,bn=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let r of e){if(!An(r)||!Rn.test(r.id)||!gn(r.label))return!1;if(r.disabled!==void 0&&r.disabled!==!0&&r.disabled!==!1)return!1;if(t.has(r.id))return!1;if(t.add(r.id),r.kind==="button"){if(!mo(r,["kind","id","label","disabled"]))return!1;continue}if(r.kind!=="select"||!mo(r,["kind","id","label","value","options","disabled"]))return!1;if(!On(r.value)||!Array.isArray(r.options)||r.options.length<1||r.options.length>16)return!1;let s=new Set;for(let i of r.options){if(!An(i)||!mo(i,["value","label"])||!On(i.value)||!gn(i.label)||s.has(i.value))return!1;s.add(i.value)}if(!s.has(r.value))return!1}return!0};var xn=["{id}","{segment}","{segments+}"];var Ns=new Set(xn);var In=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var $s=new Set(In);var $t=20000000,Ht=256;var Ao=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Mn=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let r=0;r<e.bytes.byteLength;r+=1)if(e.bytes[r]!==t.bytes[r])return!1;return!0};var kn=/^[A-Za-z0-9_-]{1,80}$/;var yn=["left","right","top","bottom"];var Cn=(e,t=0,r={remaining:16000})=>{if(--r.remaining<0||t>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let i of s)if(!Cn(i,t+1,r))return!1;return!0},go=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(go);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(go)}return String(e)===e||Number.isFinite(e)},Oo=(e)=>{try{if(String(e.id)!==e.id||!kn.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!yn.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Cn(e.data)||!go(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var vn=/^[0-9a-f]{7,64}$/i,Un=(e)=>vn.test(e),Ro=255,wn=(e,t,r)=>({openSurface:(s,i)=>e({channel:C,v,type:"open-surface",id:t(),payload:i===void 0?{surfaceId:s}:{surfaceId:s,options:i}}),openCommit:(s)=>Un(s)?e({channel:C,v,type:"open-commit",id:t(),payload:{sha:s}}):r("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:s})=>{let i=s.trim();if(!i||i.length>Ro)return r(`Base must contain 1 to ${Ro} characters.`);return e({channel:C,v,type:"open-walkthrough",id:t(),payload:{base:i}})}});var xo=2000;var Ln=["file","directory","other","missing"],Io=(e)=>Boolean(e&&"sessionId"in e),Mo=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Xt=500,Vt=32000,Pn=16000,Gn=128,Dn=200,Ft=2000,$n=16000,Hn=80,Xn=200,Vn=16000;var Fn=2000;var ko=20000,Bt=1024,Wt=2000000;var Kt=64000,zt=8000,yo=4000;var Co=960000;var Bn=999,Wn=1e4,Mt=500,Kn=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],zn=["stopped","starting","ready","failed"],qr=new Set(Kn),jn=(e)=>qr.has(e),Yn=(e)=>e&&jn(e)?e:"HOST_REJECTED",St=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(St);if(Object(e)===e)return Object.values(e).every(St);return!1},Jn=(e)=>St(e)&&JSON.stringify(e).length<=Vn,Nn=(e)=>e?.trim().slice(0,Xn)??"",lt=(e)=>{let t=e.id.trim().slice(0,Gn),r=e.title.trim().slice(0,Dn),s=e.url.trim().slice(0,Ft),i=e.text?.trim().slice(0,$n),c=e.author?.trim().slice(0,Hn),a=e.kind==="pull"?"pull":"issue",d={providerId:e.providerId.trim(),id:t,title:r||t,url:s,kind:a};if(i)d.text=i;if(c)d.author=c;if(a==="pull"){let b=Nn(e.branches?.head),I=Nn(e.branches?.base);if(b&&I)d.branches={head:b,base:I}}if(Jn(e.data))d.data=e.data;return d},vo=(e)=>{let t=lt(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},Uo=(e)=>{let t={text:e.text.trim().slice(0,Pn)};if(e.send)t.send=!0;return t},wo=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(Bn,Math.max(0,Math.round(e)))},No=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Wn,Math.max(0,Math.ceil(e)))};var ht=(e)=>e.length>0&&e.length<=Bt&&!e.includes("\x00")&&!e.includes("\\");var kt=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>Fn)return!1;return!e.split("/").some((r)=>r==="."||r==="..")},Zr=new Set(zn),Lo=(e)=>Boolean(e&&"status"in e&&Zr.has(String(e.status))&&!("body"in e)),Po=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Go=(e)=>Boolean(e&&"written"in e&&e.written===!0),Do=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),es=new Set(Ln),$o=(e)=>Boolean(e&&"kind"in e&&"size"in e&&es.has(String(e.kind))&&Number.isFinite(e.size)),Ho=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),ts=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),os=(e)=>Object(e)===e?e:null,bo=(e)=>String(e)===e&&e.length>0,ns=(e)=>{if(!bo(e.id))return null;if(e.ok===!0){let t={channel:C,v,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&bo(e.error))return{channel:C,v,type:"result",id:e.id,ok:!1,error:e.error,code:Yn(bo(e.code)?e.code:void 0)};return null},Xo=(e)=>{let t=os(e);if(!t||t.channel!==C||t.v!==v)return null;if(t.type==="result")return ns(t);if(!ts.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var Qn=(e,t,r,s)=>{let i={channel:C,v},c=(d)=>d!==void 0&&(!d.trim()||d.length>1024),a=()=>r("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(d)=>{if(c(d.sessionId))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(d.sessionId!==void 0&&!s())return a();return e({...i,type:"session-link",id:t(),payload:{...lt(d),sessionId:d.sessionId}})},sessionUnlink:({url:d,sessionId:b})=>{if(c(b))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!s())return a();let I=d.trim().slice(0,Ft);if(!I)return r("BAD_PATH","A link URL is required.");return e({...i,type:"session-unlink",id:t(),payload:{url:I,sessionId:b}})}}};var Vo=67108864,qn=300000,jt=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Zn=(e)=>Boolean(e&&"status"in e&&"bytes"in e&&Number.isInteger(e.status)&&e.bytes instanceof Uint8Array),er=(e,t,r,s,i)=>{async function c(a){if(!kt(a.path))return s();let d=a.responseType==="bytes",b=a.bytes!==void 0||d;if(b&&!i())return r("UNSUPPORTED","This OpenChamber cannot move bytes between a panel and its service.");if(a.bytes!==void 0){if(!(a.bytes instanceof Uint8Array)||a.body!==void 0||a.method==="GET")return r("HOST_REJECTED","Send bytes as a Uint8Array, without a body, on a method other than GET.");if(a.bytes.byteLength>Vo)return r("FILE_TOO_LARGE",`Bytes are over ${Vo}.`)}let I={channel:C,v,type:"service-request",id:t(),payload:a},h=await(b?e(I,qn):e(I));if(d){if(Zn(h))return h}else if(jt(h))return h;return r("HOST_REJECTED","Host service request result was empty.")}return c};var tr=(e)=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let r=String(t.mime),s=String(t.dataUrl),i=t.background===null?null:String(t.background);return r===t.mime&&r.length>0&&s===t.dataUrl&&s.startsWith("data:")&&(i===null||i===t.background)}if(t.kind==="symbol"){let r=String(t.symbol),s=t.color===null?null:String(t.color);return r===t.symbol&&r.length>0&&(s===null||s===t.color)}return!1};var or=(e,t,r,s)=>{let i={channel:C,v},c=async(a)=>{if(a.kind!=="projects")r(a.projectId);let d=await e({...i,type:"workspace-read",id:t(),payload:a});if(!d||!("kind"in d)||!("state"in d)||d.kind!==a.kind)return s("Host did not return workspace data.");return d};return{listProjects:async()=>{let a=await c({kind:"projects"});if(a.kind!=="projects")return s("Expected projects.");return a},getProjectIcon:async(a)=>{r(a);let d=await e({...i,type:"project-icon",id:t(),payload:{projectId:a}});if(!tr(d))return s("Host did not return a project icon.");return d},listWorktrees:async(a)=>{let d=await c({kind:"worktrees",projectId:a});if(d.kind!=="worktrees")return s("Expected worktrees.");return d},listSessions:async(a)=>{let d=await c({kind:"sessions",projectId:a});if(d.kind!=="sessions")return s("Expected sessions.");return d}}};var nr=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),rs=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class g extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var rr=()=>Promise.reject(new g("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Yt=()=>Promise.reject(new g("BAD_PATH",`File path must be 1 to ${Bt} characters without NUL or backslash.`)),Jt=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new g("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},k=(e)=>(e.value+=1,`oc-${e.value}`),Fo=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new g("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let r=e.acceptSource??((o)=>o===t.parent),s=e.requestTimeoutMs??ko,i=new Set,c=new Set,a=new Set,d=new Set,b=new Set,I=new Set,h=new Set,K=new Set,U=new Set,Ue=new Set,T=new Set,H=new Set,ee=[],Se=null,p=null,oe=new Set,te=new Set,se=null,G=null,ie=!1,Y=new Map,X=new Map,z=new Map,V=!1,S={value:0},E=null,R=null,P=!1,D=!1,pe=null,Z=null,de=(o)=>{if(!o)return null;return{sessionId:o.id,phase:o.busy?"started":"completed"}},F=(o)=>{t.parent.postMessage(o,"*")},Ae=()=>{if(V||t.parent===t||H.size===0||E?.features?.lateGenerateResults!==!0)return;F({channel:C,v,type:"generate-late-listen"})},x=(o,n)=>{for(let f of o)try{f(n)}catch(_){console.error(_)}},q=(o)=>{if(!(o instanceof MessageEvent))return;if(!r(o.source))return;let n=Xo(o.data);if(!n)return;if(n.type==="workspace"){let _=X.get(n.payload.subscriptionId);if(_)x([_],n.payload.snapshot);return}if(n.type==="shells"){let _=z.get(n.payload.subscriptionId);if(_)x([_],n.payload.snapshot);return}if(n.type==="microphone-audio"){Z?.queue.push(n.payload.samples);return}if(n.type==="microphone-ended"){let _=Z;if(!_)return;Z=null,_.release(),x(_.endedListeners,n.payload.reason);return}if(n.type==="ready"){if(E=n.payload,R=de(n.payload.session),x(i,n.payload),x(c,n.payload.directory),x(a,n.payload.session),R)x(d,R);if(x(b,n.payload.connection),x(I,n.payload.settings),x(h,n.payload.item),n.payload.block)x(K,n.payload.block);Ae();return}if(n.type==="service-event"){x(U,n.payload);return}if(n.type==="generate-late"){if(H.size===0)ee.push(n.payload);else x(H,n.payload);return}if(n.type==="directory"){if(E)E={...E,directory:n.payload.directory};x(c,n.payload.directory);return}if(n.type==="session"){if(E)E={...E,session:n.payload.session};if(!n.payload.session)R=null;else if(R?.sessionId!==n.payload.session.id)R=de(n.payload.session);x(a,n.payload.session);return}if(n.type==="session-lifecycle"){R=n.payload,x(d,n.payload);return}if(n.type==="connection"){if(E)E={...E,connection:n.payload.connection};x(b,n.payload.connection);return}if(n.type==="settings"){if(E)E={...E,settings:n.payload.settings};x(I,n.payload.settings);return}if(n.type==="item"){if(E)E={...E,item:n.payload.item};x(h,n.payload.item);let _=o.ports[0];_?.postMessage(null),_?.close();return}if(n.type==="status-control-event"){x(Ue,n.payload);return}if(n.type==="popover-closed"){x(T,n.payload);return}if(n.type==="action"){let _=(M)=>{if(!V)F({channel:C,v,type:"action-result",id:n.id,payload:M})},w=p;if(!w){_({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>w(n.payload)).then(()=>_({ok:!0}),(M)=>{let Q=(M instanceof Error?M.message:String(M)).trim();_({ok:!1,error:(Q||"Action failed.").slice(0,Mt)})});return}if(n.type==="file-open"){let _=n.payload;if(G&&Mn(G,_))return;G=_,x(oe,n.payload);return}if(n.type==="file-saved"){x(te,n.payload.version);return}if(n.type==="file-snapshot"){let _=(Q)=>{if(!V)F({channel:C,v,type:"file-snapshot-result",id:n.id,payload:Q})},w=(Q)=>_({error:(Q.trim()||"Could not read the edited file.").slice(0,Mt)}),M=se;if(!M){w("This extension does not edit files.");return}Promise.resolve().then(()=>M(n.payload.purpose)).then((Q)=>{if(Ao(Q)>$t){w(`The file is over ${$t} ${"bytes"in Q?"bytes":"characters"}.`);return}if(Q.version.length>Ht){w(`The snapshot version is over ${Ht} characters.`);return}_({snapshot:"bytes"in Q?{bytes:Q.bytes,version:Q.version}:{content:Q.content,version:Q.version}})},(Q)=>w(Q instanceof Error?Q.message:String(Q)));return}if(n.type==="resolve"){let _=(M)=>{F({channel:C,v,type:"resolve-result",id:n.id,payload:M})},w=Se;if(!w){_({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>w(n.payload)).then((M)=>_({item:M?lt(M):null}),(M)=>{let Q=(M instanceof Error?M.message:String(M)).trim();_({error:(Q||"Command failed.").slice(0,Mt)})});return}let f=Y.get(n.id);if(!f)return;if(clearTimeout(f.timer),Y.delete(n.id),n.ok){f.resolve(n.payload);return}f.reject(new g(n.code,n.error))};t.addEventListener("message",q),F({channel:C,v,type:"hello"});let J=(o,n=s)=>{if(V||t.parent===t)return Promise.reject(new g("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((f,_)=>{let w=setTimeout(()=>{Y.delete(o.id),_(new g("HOST_TIMEOUT","Host did not answer in time."))},n);Y.set(o.id,{resolve:f,reject:_,timer:w}),F(o)})},y=(o)=>J(o).then(()=>{return}),N={channel:C,v},ne=(o)=>{if(!V&&t.parent!==t)F(o)},_e=()=>ne({...N,type:"file-save"}),Re=()=>{if(!V&&t.parent!==t)F({...N,type:"microphone-close",id:k(S)})},Xe=async()=>{if(Z)throw new g("HOST_REJECTED","The microphone is already open in this frame.");if(E?.features?.microphone!==!0)throw new g("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let o=globalThis.AudioContext;if(typeof o!=="function")throw new g("UNSUPPORTED","This frame has no Web Audio.");let n=new o;if(n.sampleRate<To||n.sampleRate>So)throw n.close().catch(()=>{return}),new g("UNSUPPORTED",`Audio at ${n.sampleRate} Hz is not supported.`);let f=n.state==="suspended"?n.resume().catch(()=>{return}):void 0,_=mn(Math.round(n.sampleRate/4)),w=n.createScriptProcessor(1024,1,1);w.onaudioprocess=(Ce)=>_.pull(Ce.outputBuffer.getChannelData(0));let M=n.createMediaStreamDestination();w.connect(M);let Q=new Set,Ke={queue:_,endedListeners:Q,release:()=>{w.onaudioprocess=null,w.disconnect(),_.clear();for(let Ce of M.stream.getTracks())Ce.stop();n.close().catch(()=>{return})}};Z=Ke;try{let Ce=await J({...N,type:"microphone-open",id:k(S),payload:{sampleRate:n.sampleRate}},ho);if(!Ce||!("opened"in Ce)||Ce.opened!==!0)throw new g("HOST_REJECTED","Host did not open the microphone.");if(await f,Z!==Ke)throw new g("DISCONNECTED","The microphone closed while it was opening.")}catch(Ce){if(Z===Ke)Z=null;throw Ke.release(),Re(),Ce}return{stream:M.stream,close:()=>{if(Z!==Ke)return;Z=null,Ke.release(),Re()},onEnded:(Ce)=>(Q.add(Ce),()=>{Q.delete(Ce)})}},Ie=(o)=>{if(!nr(o)||!rs(o))return;o.preventDefault(),_e()},_t=(o)=>{if(!nr(o)||o.key!=="Escape"||E?.surface!=="popover"||!E.popover)return;o.preventDefault(),ge(E.popover.id,"escape").catch(()=>{return})},tt=()=>{let o=E?.surface==="popover"?E.popover:void 0;if(!o)return;let n=P||D;if(pe===n)return;pe=n,Me(o.id,n).catch(()=>{return})},ot=()=>{if(E?.surface!=="popover"||P)return;P=!0,tt()},m=(o)=>{if(E?.surface!=="popover"||o.relatedTarget!==null||!P)return;P=!1,tt()},B=()=>{if(E?.surface!=="popover"||D)return;D=!0,tt()},A=()=>{if(E?.surface!=="popover"||!D)return;D=!1,tt()},O=(o,n=1024)=>{if(!o.trim()||o.length>n)throw new g("HOST_REJECTED",`Identity must contain 1 to ${n} characters.`)},ae=async(o,n)=>{if(o.kind!=="projects")O(o.projectId);let f=k(S);X.set(f,n);try{await y({...N,type:"workspace-subscribe",id:k(S),payload:{subscriptionId:f,query:o}})}catch(_){if(X.delete(f),!V)F({...N,type:"workspace-unsubscribe",id:k(S),payload:{subscriptionId:f}});throw _}return()=>{if(!X.delete(f)||V)return;F({...N,type:"workspace-unsubscribe",id:k(S),payload:{subscriptionId:f}})}},ce=async(o,n)=>{if(o.kind==="session")O(o.sessionId);if(o.kind==="project")O(o.projectId);let f=k(S);z.set(f,n);try{await y({...N,type:"shells-subscribe",id:k(S),payload:{subscriptionId:f,scope:o}})}catch(_){if(z.delete(f),!V)F({...N,type:"shells-unsubscribe",id:k(S),payload:{subscriptionId:f}});throw _}return()=>{if(!z.delete(f)||V)return;F({...N,type:"shells-unsubscribe",id:k(S),payload:{subscriptionId:f}})}},be=async(o)=>{if("key"in o&&(o.key.length===0||o.key.length>Eo))throw new g("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(o.op==="set"&&!St(o.value))throw new g("HOST_REJECTED","Storage values must be JSON.");if(o.op==="set"&&new TextEncoder().encode(JSON.stringify(o.value)).length>fo)throw new g("HOST_REJECTED","Storage value exceeds 64 KiB.");if(o.scope==="device"&&E?.features?.deviceStorage!==!0)throw new g("UNSUPPORTED","This host does not support device storage.");let n=await J({...N,type:"storage",id:k(S),payload:o});if(!n||!("storage"in n)||n.op!==o.op)throw new g("HOST_REJECTED","Host did not return storage data.");return n},ge=(o,n)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===o)?Promise.reject(new g("UNSUPPORTED","This host does not support popovers.")):y({...N,type:"popover-close",id:k(S),payload:n?{id:o,reason:n}:{id:o}}),Me=(o,n)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===o)?Promise.reject(new g("UNSUPPORTED","This host does not support popovers.")):y({...N,type:"popover-anchor",id:k(S),payload:{id:o,active:n}});return t.addEventListener("keydown",_t,!0),t.addEventListener("pointerover",ot),t.addEventListener("pointermove",ot),t.addEventListener("pointerout",m),t.addEventListener("focus",B),t.addEventListener("blur",A),{onAction:(o)=>(p=o,()=>{if(p===o)p=null}),...or(J,()=>k(S),O,(o)=>Promise.reject(new g("HOST_REJECTED",o))),onProjects:(o)=>ae({kind:"projects"},(n)=>{if(n.kind==="projects")o(n)}),onWorktrees:(o,n)=>ae({kind:"worktrees",projectId:o},(f)=>{if(f.kind==="worktrees")n(f)}),onSessions:(o,n)=>ae({kind:"sessions",projectId:o},(f)=>{if(f.kind==="sessions")n(f)}),onRunningShells:(o,n)=>ce(o,n),readShellOutput:async(o,n)=>{O(o,Gt);let f=n?.cursor;if(f!==void 0&&(!Number.isInteger(f)||f<0))throw new g("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let _=n?.tailBytes;if(_!==void 0&&(!Number.isInteger(_)||_<1||_>Dt))throw new g("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Dt}.`);let M=await J({...N,type:"shell-output",id:k(S),payload:{shellId:o,cursor:f,tailBytes:_}});if(!M||typeof M.output!=="string"||!Number.isFinite(M.cursor))throw new g("HOST_REJECTED","Host did not return shell output.");return M},stopShell:async(o)=>{if(O(o,Gt),(await J({...N,type:"shell-stop",id:k(S),payload:{shellId:o}}))?.stopped!==!0)throw new g("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(o,n)=>{O(o),await y({...N,type:"open-session",id:k(S),payload:{sessionId:o,messageId:n?.messageId}})},storage:{get:async(o,n)=>{let f=Jt(n),_={op:"get",key:o};if(f)_.scope=f;let w=await be(_);return w.op==="get"&&w.found?w.value:void 0},set:async(o,n,f)=>{let _=Jt(f),w={op:"set",key:o,value:n};if(_)w.scope=_;await be(w)},delete:async(o,n)=>{let f=Jt(n),_={op:"delete",key:o};if(f)_.scope=f;await be(_)},keys:async(o)=>{let n=Jt(o),f={op:"keys"};if(n)f.scope=n;let _=await be(f);if(_.op!=="keys")throw new g("HOST_REJECTED","Expected storage keys.");return _.keys}},onReady:(o)=>{if(i.add(o),E)o(E);return()=>{i.delete(o)}},onDirectory:(o)=>{if(c.add(o),E)o(E.directory);return()=>{c.delete(o)}},onSession:(o)=>{if(a.add(o),E)o(E.session);return()=>{a.delete(o)}},onSessionLifecycle:(o)=>{if(d.add(o),R)o(R);return()=>{d.delete(o)}},onConnection:(o)=>{if(b.add(o),E)o(E.connection);return()=>{b.delete(o)}},onSettings:(o)=>{if(I.add(o),E)o(E.settings);return()=>{I.delete(o)}},onItem:(o)=>{if(h.add(o),E)o(E.item);return()=>{h.delete(o)}},onBlock:(o)=>{if(K.add(o),E?.block)o(E.block);return()=>{K.delete(o)}},onServiceEvent:(o)=>(U.add(o),()=>{U.delete(o)}),onStatusControl:(o)=>(Ue.add(o),()=>{Ue.delete(o)}),onPopoverClosed:(o)=>(T.add(o),()=>{T.delete(o)}),setStatusControls:(o)=>{if(E?.features?.statusControls!==!0)return Promise.reject(new g("UNSUPPORTED","This host does not support status controls."));if(!bn(o))return Promise.reject(new g("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return y({...N,type:"status-controls",id:k(S),payload:{controls:o}})},openPopover:(o)=>{if(E?.features?.popovers!==!0)return Promise.reject(new g("UNSUPPORTED","This host does not support popovers."));if(!Oo(o))return Promise.reject(new g("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return y({...N,type:"popover-open",id:k(S),payload:o})},closePopover:ge,setPopoverAnchorActive:Me,onResolve:(o)=>(Se=o,()=>{if(Se===o)Se=null}),toast:(o)=>{let n=o.message.trim();if(!n||n.length>Xt)return Promise.reject(new g("HOST_REJECTED",`Toast message must contain 1 to ${Xt} characters.`));if(o.copy&&o.copy!==!0&&(!o.copy.text.length||o.copy.text.length>Vt))return Promise.reject(new g("HOST_REJECTED",`Toast copy text must contain 1 to ${Vt} characters.`));return y({channel:C,v,type:"toast",id:k(S),payload:{...o,message:n}})},openUrl:(o)=>y({channel:C,v,type:"open-url",id:k(S),payload:{url:o}}),...wn(y,()=>k(S),(o)=>Promise.reject(new g("HOST_REJECTED",o))),answerBlock:(o)=>y({channel:C,v,type:"block-answer",id:k(S),payload:{text:o.trim().slice(0,xo)}}),writeClipboard:(o)=>y({channel:C,v,type:"clipboard-write",id:k(S),payload:{text:o}}),compose:(o)=>y({channel:C,v,type:"compose",id:k(S),payload:o}),attach:(o)=>y({channel:C,v,type:"attach",id:k(S),payload:lt(o)}),startSession:async(o)=>{if(o.projectId!==void 0)O(o.projectId);let n=o.worktree;if(n&&n!==!0)if(n.kind==="existing")O(n.directory);else{if(n.name!==void 0)O(n.name,200);if(n.baseBranch!==void 0)O(n.baseBranch,200)}let f=await J({channel:C,v,type:"start-session",id:k(S),payload:vo(o)},e.requestTimeoutMs??180000);if(!Io(f))throw new g("HOST_REJECTED","Host did not return a session.");return f},prompt:(o)=>J({channel:C,v,type:"prompt",id:k(S),payload:Uo(o)}).then((n)=>{if(!Mo(n))throw new g("HOST_REJECTED","Host did not return a prompt result.");return n}),...Qn(y,()=>k(S),(o,n)=>Promise.reject(new g(o,n)),()=>E?.features?.sessionLinks===!0),close:()=>y({channel:C,v,type:"close",id:k(S)}),oauthStart:()=>y({channel:C,v,type:"oauth-start",id:k(S)}),oauthDisconnect:()=>y({channel:C,v,type:"oauth-disconnect",id:k(S)}),request:(o)=>(kt(o.path)?J({channel:C,v,type:"request",id:k(S),payload:o}):rr()).then((n)=>{if(!jt(n))throw new g("HOST_REJECTED","Host request result was empty.");return n}),serviceRequest:er(J,()=>k(S),(o,n)=>Promise.reject(new g(o,n)),rr,()=>E?.features?.serviceBytes===!0),serviceStatus:()=>J({channel:C,v,type:"service-status",id:k(S)}).then((o)=>{if(!Lo(o))throw new g("HOST_REJECTED","Host did not return service status.");return o}),readFile:(o)=>(ht(o)?J({channel:C,v,type:"file-read",id:k(S),payload:{path:o}}):Yt()).then((n)=>{if(!Po(n))throw new g("HOST_REJECTED","Host did not return file content.");return n}),writeFile:(o,n)=>{if(!ht(o))return Yt();if(n.length>Wt)return Promise.reject(new g("FILE_TOO_LARGE",`Content is over ${Wt} characters.`));return J({channel:C,v,type:"file-write",id:k(S),payload:{path:o,content:n}}).then((f)=>{if(!Go(f))throw new g("HOST_REJECTED","Host did not confirm the write.");return f})},listDir:(o)=>(ht(o)?J({channel:C,v,type:"file-list",id:k(S),payload:{path:o}}):Yt()).then((n)=>{if(!Do(n))throw new g("HOST_REJECTED","Host did not return directory entries.");return n}),stat:(o)=>(ht(o)?J({channel:C,v,type:"file-stat",id:k(S),payload:{path:o}}):Yt()).then((n)=>{if(!$o(n))throw new g("HOST_REJECTED","Host did not return file status.");return n}),generate:(o)=>{let n=o.prompt.trim(),f=o.system?.trim();if(n.length===0||n.length>Kt)return Promise.reject(new g("HOST_REJECTED",`Prompt must be 1 to ${Kt} characters.`));if(f!==void 0&&(f.length===0||f.length>zt))return Promise.reject(new g("HOST_REJECTED",`System prompt must be 1 to ${zt} characters.`));let _=o.maxOutputTokens===void 0?void 0:Math.min(yo,Math.max(1,Math.floor(o.maxOutputTokens)));if(_!==void 0&&!Number.isFinite(_))return Promise.reject(new g("HOST_REJECTED","maxOutputTokens must be a number."));let w={prompt:n};if(f!==void 0)w.system=f;if(_!==void 0)w.maxOutputTokens=_;return J({channel:C,v,type:"generate",id:k(S),payload:w},e.requestTimeoutMs??Co).then((M)=>{if(!Ho(M))throw new g("HOST_REJECTED","Host did not return generated text.");return M})},onLateGenerateResult:(o)=>{H.add(o);for(let n of ee.splice(0))x([o],n);return Ae(),()=>{H.delete(o)}},openMicrophone:Xe,setBadge:(o)=>y({channel:C,v,type:"badge",id:k(S),payload:{count:wo(o)}}),setHeight:(o)=>y({channel:C,v,type:"resize",id:k(S),payload:{height:No(o)}}),onFileOpen:(o)=>{if(oe.add(o),!ie)ie=!0,t.addEventListener("keydown",Ie,!0);if(G)o(G);return()=>{oe.delete(o)}},onFileSnapshot:(o)=>(se=o,()=>{if(se===o)se=null}),onFileSaved:(o)=>(te.add(o),()=>{te.delete(o)}),reportFileChange:(o)=>ne({...N,type:"file-change",payload:{dirty:o.dirty,edited:o.edited}}),requestFileSave:_e,reportFileUnsupported:()=>ne({...N,type:"file-unsupported"}),dispose:()=>{for(let o of X.keys())F({...N,type:"workspace-unsubscribe",id:k(S),payload:{subscriptionId:o}});X.clear();for(let o of z.keys())F({...N,type:"shells-unsubscribe",id:k(S),payload:{subscriptionId:o}});if(z.clear(),Z)Re(),Z.release(),Z=null;if(V=!0,Se=null,p=null,se=null,oe.clear(),te.clear(),ie)t.removeEventListener("keydown",Ie,!0);t.removeEventListener("message",q),t.removeEventListener("keydown",_t,!0),t.removeEventListener("pointerover",ot),t.removeEventListener("pointermove",ot),t.removeEventListener("pointerout",m),t.removeEventListener("focus",B),t.removeEventListener("blur",A);for(let o of Y.values())clearTimeout(o.timer),o.reject(new g("HOST_UNAVAILABLE","Host client was disposed."));Y.clear(),i.clear(),c.clear(),a.clear(),d.clear(),b.clear(),I.clear(),h.clear(),K.clear(),U.clear(),Ue.clear(),T.clear(),H.clear(),ee.length=0}}};var sr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var hi=new Set(sr);var ir=["none","agent","user"];var Ai=new Set(ir);var ss=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],is=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],ar=(e,t)=>{t.style.colorScheme=e.mode;for(let[r,s]of ss)t.style.setProperty(r,e.tokens[s]);for(let[r,s,i]of is){let c=e.tokens[i]??"";t.style.setProperty(r,c),t.style.setProperty(s,c)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},Bo=(e,t)=>{if(ar(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var as={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},le=(e,t)=>`var(--${e}, var(--oc-${as[e]}, ${t}))`,Ze=le("surface-background","transparent"),qt=le("surface-elevated","transparent"),mt=le("surface-elevated-foreground","inherit"),He=le("surface-foreground","inherit"),Ee=le("surface-muted-foreground","gray"),cs=le("surface-muted","transparent"),dt=le("interactive-border","currentColor"),Ne=le("interactive-hover","transparent"),ut=le("interactive-active","transparent"),Wo=le("interactive-selection","transparent"),Ko=le("interactive-selection-foreground","inherit"),qe=le("primary","currentColor"),zo=le("primary-text","inherit"),jo=le("error-text","inherit"),ls=le("font-sans","inherit"),Yo=le("font-mono","monospace"),ur=le("radius","9px"),Jo=`calc(${ur} - 2px)`,cr=`calc(${ur} - 4px)`,fe=(e,t,r="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${r})`,lr=`background-image: linear-gradient(${Ne}, ${Ne});`,Qo=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,qo="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",dr="box-shadow: var(--oc-sdk-lit);",Zo=`inset 0 0.5px 0 0 ${fe(He,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,ds=`
:root {
  --oc-sdk-edge: ${fe(He,16)};
  --oc-sdk-field-bg: ${qt};
  --oc-sdk-raised-bg: ${Ze};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${fe(He,14)};
  --oc-sdk-field-bg: ${fe(Ze,50,qt)};
  --oc-sdk-raised-bg: ${qt};
  --oc-sdk-field-lift: ${Zo};
  --oc-sdk-raised-lift: ${Zo};
  --oc-sdk-lit: ${Zo};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Qt=(e)=>{let t=le(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${le(`${e}-text`,"inherit")}; }`},l=(e)=>`calc(${e}rem / 14)`,us=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${l(8)}; height: ${l(32)}; padding: 0 ${l(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${l(6)}; height: ${l(28)}; padding: 0 ${l(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${l(4)}; height: ${l(24)}; padding: 0 ${l(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${l(14)}; height: ${l(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${l(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${l(32)}; padding: 0 ${l(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${l(8)} ${l(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${l(34)}; padding-right: ${l(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${l(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${l(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${l(24)}; height: ${l(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${l(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${l(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${l(28)}; padding: 0 ${l(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${l(2)}; min-width: ${l(160)}; max-width: calc(100vw - ${l(16)}); max-height: min(${l(320)}, calc(100vh - ${l(16)})); overflow: auto; padding: ${l(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${l(2)} ${l(2)} ${l(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${l(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${l(8)}; width: 100%; padding: ${l(6)} ${l(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${l(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${l(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${l(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${l(14)}; height: ${l(14)}; margin-top: ${l(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${l(36)}; height: ${l(20)}; --oc-sdk-thumb-travel: ${l(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${l(2)}; left: ${l(2)}; width: ${l(16)}; height: ${l(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${l(2)}; padding: ${l(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${l(6)}; height: ${l(28)}; padding: 0 ${l(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${l(1)} ${l(6)}; font-size: ${l(11)}; font-weight: 500; line-height: ${l(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${l(8)}; width: 100%; padding: ${l(6)} ${l(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${l(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${l(16)} ${l(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${l(4)}; padding: ${l(40)} ${l(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${l(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${l(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${l(16)}; height: ${l(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${l(12)}; height: ${l(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${l(12)}; padding: ${l(8)} ${l(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${l(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${l(8)}; width: 100%; margin: ${l(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${l(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${l(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${l(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${l(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${l(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${l(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${l(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${l(36)}; height: ${l(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${l(44)}; }
  .oc-sdk-check { min-height: ${l(36)}; padding: ${l(8)} 0; }
}
`,pr=`${ds}
.oc-sdk { color: ${He}; font-family: ${ls}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${lr} }
.oc-sdk-mono { font-family: ${Yo}; }
.oc-sdk-muted { color: ${Ee}; }
${Qt("success")}${Qt("warning")}${Qt("error")}${Qt("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${qe}; --oc-sdk-tone-text: ${zo}; }

.oc-sdk-btn { border-radius: ${Jo}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${cr}; }
.oc-sdk-btn[data-variant="default"] { color: ${zo}; background: ${fe(qe,10,Ze)}; border-color: ${fe(qe,12)}; ${dr} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${fe(qe,16,Ze)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${fe(qe,22,Ze)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${cs}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${Ne}, ${Ne}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${ut}, ${ut}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${mt}; ${qo} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${Ne}, ${Ne}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${ut}, ${ut}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${Ne}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${ut}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${le("status-error","red")}; color: ${jo}; background: ${fe("var(--oc-sdk-tone)",7,Ze)}; border-color: ${fe("var(--oc-sdk-tone)",12)}; ${dr} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${fe("var(--oc-sdk-tone)",9,Ze)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${fe("var(--oc-sdk-tone)",11,Ze)}; box-shadow: none; }

.oc-sdk-field-note { color: ${Ee}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${jo}; }
.oc-sdk-input { border-radius: ${Jo}; background: var(--oc-sdk-field-bg); color: ${mt}; ${Qo("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${Ee}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${Ne}, ${Ne}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Qo(fe(He,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Qo(le("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Yo}; }

.oc-sdk-search-icon { color: ${Ee}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${qe}; }
.oc-sdk-search-clear { border-radius: ${cr}; color: ${Ee}; }
.oc-sdk-search-clear:hover { background: ${Ne}; color: ${He}; }

.oc-sdk-trigger { border-radius: ${Jo}; background: var(--oc-sdk-raised-bg); color: ${mt}; ${qo} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${Ne}, ${Ne}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${ut}, ${ut}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${Ee}; }
.oc-sdk-trigger-chevron { color: ${Ee}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${mt}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${qt}; background-clip: padding-box; color: ${mt}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${Ne}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Wo}; color: ${Ko}; }
.oc-sdk-option-check { color: ${He}; }
.oc-sdk-option[data-destructive="true"] { color: ${jo}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${fe(le("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${Ee}; }
.oc-sdk-popup-empty { color: ${Ee}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${dt}; border-radius: 4px; color: ${He}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${fe(He,60,dt)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${dt}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${Ze}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${qe}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${lr} }
.oc-sdk-check-desc { color: ${Ee}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${fe(He,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${Ee}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${He}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Ko}; background: ${Wo}; border-color: ${dt}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${mt}; background: var(--oc-sdk-raised-bg); ${qo} }
.oc-sdk-tab-count { color: ${Ee}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${fe(He,6)}; color: ${Ee}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${fe("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${Ne}; }
.oc-sdk-row[aria-selected="true"] { background: ${Wo}; color: ${Ko}; }
.oc-sdk-row-lead { font-family: ${Yo}; color: ${Ee}; }
.oc-sdk-row-sub { color: ${Ee}; }
.oc-sdk-row-meta { color: ${Ee}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${Ee}; }

.oc-sdk-empty-body { color: ${Ee}; }

.oc-sdk-spinner { color: ${Ee}; }
.oc-sdk-spinner-ring { border-color: ${dt}; border-top-color: ${qe}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${fe("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${Ee}; }

.oc-sdk-separator { color: ${Ee}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${fe(dt,40)}; }

.oc-sdk-progress-label { color: ${Ee}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${fe(He,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${qe}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${le("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${le("success-text","inherit")}; }

.oc-sdk-text a { color: ${zo}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${fe(dt,60)}; }
`,ve=`
${_o}
${us}
${pr}`;var _r=`/* Gauge 3 "Instrument": one flat face for the Work Status strip and the rail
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
}
.value:not(.stale) { color: var(--oc-fg, inherit); }
#root[data-phase="reading"] .value { color: var(--g-read); }
#root[data-phase="render"] .value { color: var(--g-render); }
/* No fade into writing: it would show the new speed in the last phase's colour. */
#root[data-phase="writing"] .value { transition: none; }
.roll { display: inline-block; }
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
.receipt.on { animation: receipt-in .55s .3s cubic-bezier(.2, 1.3, .3, 1) backwards; }
@keyframes receipt-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: none; }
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
`;var Er=`/* Gauge 3 "Instrument" tokens: the phase colours of the dial, the trace and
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
`;var gt={zh:{unit:"tok/s",now:"当前",toolRunning:"工具执行中",runningTool:"运行",compactingNow:"正在整理上下文",waitingPermission:"等授权",waitingQuestion:"等回答",connecting:"连接中",reconnecting:"重连中",noService:"需在 设置 → 扩展 里允许本地服务",noAccess:"需在 设置 → 扩展 里允许 Gauge 读取会话",unreachable:"连不上服务端事件流",measured:"实测",estimated:"估计",noReasoning:"无推理数据",lastReply:"上轮",lastStep:"上一步",engineSpeed:"引擎速度",tooShort:"时长不足，无法测速",ended:"已结束",failed:"上轮失败",sessionTotals:"会话用量",facts:"引擎与设备",took:"用时",mostly:"主要是",totalMemory:"总内存",askYou:"等你",read:"读取提示",wait:"等待",write:"生成",tool:"工具",speed:"平均速度",avg:"平均",firstWord:"首字",reading:"读取提示",compacting:"正在整理上下文",noReplyYet:"尚无回复",render:"渲染",queued:"排队",left:"剩余",model:"模型",cost:"已计费",tokens:"tokens",listValue:"按表价计",noPrice:"无公开价格",unpricedSteps:"无公开价格",olderNotPriced:"更早的步骤未计价",cacheHit:"缓存命中",clock30:"30秒",clock5:"5分钟",clock60:"1小时",clockAria:"生成速度时间轴，点按切换窗口",step:"单步",total:"累计",tree:"子代理",subagent:"子代理",engineHolds:"引擎载有",thisModel:"当前模型",ago:"前",memory:"内存",swap:"交换",pressure:"压力",normal:"正常",warning:"警告",critical:"严重"},en:{unit:"tok/s",now:"now",toolRunning:"running tool",runningTool:"Running",compactingNow:"Compacting",waitingPermission:"waiting for permission",waitingQuestion:"waiting for answer",connecting:"connecting",reconnecting:"reconnecting",noService:"Allow the local service in Settings → Extensions",noAccess:"Allow Gauge to read your sessions in Settings → Extensions",unreachable:"cannot reach the server stream",measured:"measured",estimated:"estimated",noReasoning:"no reasoning data",lastReply:"Last reply",lastStep:"Last step",engineSpeed:"Engine speed",tooShort:"too short to rate",ended:"ended",failed:"last turn failed",sessionTotals:"Session totals",facts:"Engine & machine",took:"Took",mostly:"Mostly",totalMemory:"Total",askYou:"waiting on you",read:"reading",wait:"waiting",write:"writing",tool:"tools",speed:"Average",avg:"avg",firstWord:"First word",reading:"reading prompt",compacting:"compacting",noReplyYet:"no reply yet",render:"render",queued:"queued",left:"left",model:"Model",cost:"Billed",tokens:"tokens",listValue:"At list price",noPrice:"no published price",unpricedSteps:"with no published price",olderNotPriced:"older steps not priced",cacheHit:"Cache hit",clock30:"30s",clock5:"5m",clock60:"1h",clockAria:"Generation clock. Tap to change the window",step:"step",total:"total",tree:"Subagents",subagent:"subagent",engineHolds:"Engine holds",thisModel:"this model",ago:"ago",memory:"Memory",swap:"Swap",pressure:"Pressure",normal:"normal",warning:"warning",critical:"critical"}};function fr(e,t=gt.en){if(!e||e.state==="open")return"";if(e.state==="retrying")return t.reconnecting;return e.state==="off"?t.unreachable:t.connecting}function tn(e,t,r,s=160,i=0.4){let c=1-Math.exp(-Math.max(0,r)/s),a=e+(t-e)*c;return Math.abs(t-a)<i?t:a}function Tr(){let e=new Map,t=null,r=null,s=null;return(i,c,a=!1)=>{if(!i.length)return e.clear(),t=r=s=null,[];let d=t===null?0:Math.min(200,Math.max(0,c-t)),b=new Map,I=s,h=i.map((K)=>{let U=Number.isFinite(K.v)?Math.min(1,Math.max(0,K.v)):0,Ue=e.get(K.t)??(r!==null&&K.t>r?I??U:U),T=a?U:tn(Ue,U,d,160,0.0001);return b.set(K.t,T),I=T,{t:K.t,v:T}});return e=b,t=c,r=i.at(-1).t,s=h.at(-1).v,h}}function Sr(e,t,r=100){let s=Math.max(1,...t);if(!Number.isFinite(e)||e<=0)return s;if(s>=e)return s;return e+(s-e)*(1-0.94**(Math.max(0,r)/100))}function hr(e,t="series"){let r=e[t];if(!r||!Array.isArray(r.v))return[];let s=t==="seriesWide"?1e4:t==="seriesLong"?1000:250,i=r.step>0?r.step:s,c=Array.isArray(r.d)&&r.d.length===r.v.length?r.d:null;return r.v.map((a,d)=>({t:r.t0+(c?c[d]:d*i),v:a}))}function mr(e){let t=Array.isArray(e)?e:[],r=t.length;if(r<2)return[];let s=[],i=[];for(let a=0;a<r-1;a+=1)s[a]=t[a+1].x-t[a].x,i[a]=(t[a+1].y-t[a].y)/s[a];let c=Array(r);c[0]=i[0],c[r-1]=i[r-2];for(let a=1;a<r-1;a+=1)c[a]=i[a-1]*i[a]<=0?0:(i[a-1]+i[a])/2;for(let a=0;a<r-1;a+=1)if(i[a]===0)c[a]=0,c[a+1]=0;else{let d=c[a]/i[a],b=c[a+1]/i[a],I=d*d+b*b;if(I>9){let h=3/Math.sqrt(I);c[a]=h*d*i[a],c[a+1]=h*b*i[a]}}return t.slice(0,-1).map((a,d)=>({c1x:a.x+s[d]/3,c1y:a.y+c[d]*s[d]/3,c2x:t[d+1].x-s[d]/3,c2y:t[d+1].y-c[d+1]*s[d]/3,x:t[d+1].x,y:t[d+1].y}))}var ye=window.matchMedia("(prefers-reduced-motion: reduce)"),on=(e)=>Boolean(e?.turn?.active||e?.status==="streaming"||e?.status==="tool");function no(e,t){return e?.state==="saved"&&e.endedAt>0&&t-e.endedAt>=60000?e.endedAt:null}var hs={width:92,height:54,cx:46,cy:48,radius:42,ticks:25,stroke:2,inner:0.77,quarter:0.68,needle:0.71,tail:0.15,base:4,hub:4.8,orbit:0},ms={width:270,height:150,cx:135,cy:138,radius:117,ticks:61,stroke:2,inner:0.86,quarter:0.79,needle:0.77,tail:0.13,base:7,hub:8,orbit:9};function Ct(e){let t=e.ownerDocument.createElement("i");t.style.position="absolute",t.style.width="0",t.style.height="0",t.style.visibility="hidden",e.append(t);let r=(i,c)=>{t.style.color=`var(${i}, ${c})`,t.style.color=`color-mix(in srgb, var(${i}, ${c}), transparent 0%)`;let a=getComputedStyle(t).color,d=(a.match(/-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi)||[]).map(Number);if(d.length<3)return[128,128,128,1];let b=a.startsWith("color(srgb ")?255:1;return[d[0]*b,d[1]*b,d[2]*b,d[3]??1]},s={write:r("--g-write","#62d0ff"),read:r("--g-read","#ffb547"),tool:r("--g-tool","#b48cff"),land:r("--g-land","#79e3a3"),render:r("--g-render","#ff8fc7"),tick:r("--g-tick","rgba(128,128,128,.12)"),peak:r("--g-peak","#f2f2f3"),bg:r("--oc-bg","#08090a"),muted:r("--oc-muted","#888"),warning:r("--oc-warning","#fb0"),error:r("--oc-error","#f66")};return t.remove(),s}var Te=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,nn=(e,t,r)=>[0,1,2].map((s)=>Math.round(e[s]+(t[s]-e[s])*r)),Ot=(e)=>Math.max(0,Math.min(1,e)),rn=(e)=>1-(1-e)**3;function Ar(e,t,r){let s=e.getContext("2d"),i=Ct(t),c=r?ms:hs,{width:a,height:d,cx:b,cy:I,radius:h,ticks:K}=c,U=K-1,Ue=Array.from({length:K},(m,B)=>{let A=B/U,O=Math.PI+A*Math.PI,ae=Math.cos(O),ce=Math.sin(O),be=h*(B%(U/4)===0?c.quarter:c.inner);return{f:A,x1:b+ae*be,y1:I+ce*be,x2:b+ae*h,y2:I+ce*h}}),T="idle",H=0,ee=0,Se=0,p=0,oe=0,te=50,se=50,G=0,ie=0,Y=1/0,X=1/0,z=1/0,V=0,S=0,E=0,R="";function P(){let m=Math.min(2,window.devicePixelRatio||1),B=Math.round(a*m),A=Math.round(d*m);if(e.width!==B||e.height!==A)e.width=B,e.height=A;s.setTransform(m,0,0,m,0,0)}function D(){if(!Number.isFinite(Y))return 0;return Y<0.32?rn(Y/0.32):Y<0.95?1-rn((Y-0.32)/0.63):0}let pe=(m)=>Ot(m/Math.max(1,te));function Z(){if(z<0.42)return 1;if(T==="writing")return Se/Math.max(1,te);if(T==="reading"||T==="render")return ee;if(T==="idle")return pe(p);return 0}let de=()=>(T==="tool"||T==="chase-read")&&!ye.matches;function F(){return Math.abs(ie)>0.001||Math.abs(Z()-G)>0.001||Math.abs(H-ee)>0.001||Number.isFinite(Y)||Number.isFinite(X)||Number.isFinite(z)||V>0||te!==se||de()}function Ae(m,B,A,O,ae,ce){if(A-B<=0.001)return;s.strokeStyle=Te(O,ae),s.lineWidth=ce,s.beginPath(),s.arc(b,I,m,Math.PI*(1+B),Math.PI*(1+A)),s.stroke()}function x(m,B,A,O,ae){let ce=Math.PI*(1+B);s.fillStyle=Te(A,O),s.beginPath(),s.arc(b+Math.cos(ce)*m,I+Math.sin(ce)*m,ae,0,7),s.fill()}function q(m,B){s.strokeStyle=B,s.lineWidth=c.stroke,s.beginPath(),s.moveTo(m.x1,m.y1),s.lineTo(m.x2,m.y2),s.stroke()}function J(m,B,A,O){let ae=h*(1-c.inner);s.lineCap="butt",Ae(h-ae/2,m,B,A,0.07*O,ae+10),Ae(h-ae/2,m,B,A,0.11*O,ae+2),s.lineCap="round"}function y(m,B){let A=Math.PI+Math.max(-0.02,Math.min(1.03,G))*Math.PI,O=Math.cos(A),ae=Math.sin(A),ce=(be,ge)=>[b+O*be-ae*ge,I+ae*be+O*ge];s.fillStyle=Te(m,1),s.beginPath(),s.moveTo(...ce(-h*c.tail,c.base*0.28)),s.lineTo(...ce(0,c.base/2)),s.lineTo(...ce(h*c.needle,0.6)),s.lineTo(...ce(h*c.needle,-0.6)),s.lineTo(...ce(0,-c.base/2)),s.lineTo(...ce(-h*c.tail,-c.base*0.28)),s.closePath(),s.fill(),s.fillStyle=Te(i.bg,1),s.strokeStyle=Te(m,1),s.lineWidth=c.stroke,s.beginPath(),s.arc(b,I,c.hub,0,7),s.fill(),s.stroke(),s.fillStyle=Te(B,1),s.beginPath(),s.arc(b,I,c.hub*0.36,0,7),s.fill()}function N(){if(!r)return;let m=T==="reading"||T==="render"?"100%":T==="writing"||T==="idle"?String(se):"";if(r.textContent!==m)r.textContent=m,r.parentElement.dataset.active=String(Boolean(m))}function ne(m){P(),s.clearRect(0,0,a,d),s.lineCap="round",N();let B=Number.isFinite(z),A=i.write,O=0,ae=null,ce=!1;if(T==="reading")O=ee,A=i.read;else if(T==="render")O=ee,A=i.render;else if(T==="chase-read")ce=!0,A=i.read;else if(T==="tool")ce=!0,A=i.tool;else if(T==="waiting")ae=i.warning;else if(T==="failed")ae=i.error;else if(T==="writing")O=Math.max(G,D());if(B&&!ce&&!ae&&T!=="dropped")O=Ot(G);let be=T==="idle"&&!B?pe(p):0,ge=h+c.orbit;if(c.orbit)Ae(ge,0,1,i.tick,i.tick[3],2);let Me=U/4,o=ye.matches?Me:m/1500%1*K;if(O>0)J(0,O,A,1);if(be>0)J(0,be,i.write,0.45);if(ce&&!ye.matches){let f=Math.min(1,o/U);if(J(Math.max(0,f-0.22),f,A,1),c.orbit)Ae(ge,Math.max(0,f-0.22),f,A,0.9,2.5),x(ge,f,A,0.22,8),x(ge,f,A,1,3)}for(let f=0;f<K;f++){let _=Ue[f],{f:w}=_;if(q(_,Te(i.tick,i.tick[3])),ae)q(_,Te(ae,0.4));else if(ce){let M=(o-f+K)%K,Q=ye.matches?M<=Me?1:0:M<Me?(1-M/Me)**1.3:M>K-1?M-(K-1):0;if(Q>0)q(_,Te(A,Q))}else if(O>0){let M=Ot((O-w)*U+1),Q=w>O-1/U;if(M>0){let Ke=0.45+0.55*Math.min(1,w/Math.max(O,0.01))**2;q(_,Te(Q?nn(A,i.peak,0.45):A,Ke*M))}}else if(w<=be)q(_,Te(i.write,0.34))}if(V>0){let _=Math.max(S,pe(p))*rn(Number.isFinite(X)?Ot(X):1);J(0,_,i.land,1.5*V);for(let w of Ue){if(w.f>_+0.001)break;let M=Number.isFinite(X)&&_-w.f<2.5/U;q(w,Te(M?nn(i.land,i.peak,0.65):i.land,M?1:V))}if(c.orbit)Ae(ge,0,_,i.land,V,2.5)}if(c.orbit){if(O>0)Ae(ge,0,O,A,0.9,2.5),x(ge,O,A,0.22,8),x(ge,O,A,1,3);else if(be>0)Ae(ge,0,be,i.write,0.4,2.5);if(oe>0&&(T==="writing"||T==="idle")&&!B)x(ge,pe(oe),i.bg,1,4.5),x(ge,pe(oe),i.error,1,2.6)}else if(O>0)x(h,O,A,0.25,5);let n=T==="writing"||T==="reading"||T==="render"||B;y(n?i.peak:nn(i.peak,i.bg,0.38),n?A:T==="idle"&&p>0?i.write:i.muted)}function _e(m){let B=T;T=m.phase,H=Number.isFinite(m.share)?Ot(m.share):0,Se=Number.isFinite(m.speed)?Math.max(0,m.speed):0,p=Number.isFinite(m.lastSpeed)?Math.max(0,m.lastSpeed):0,oe=Number.isFinite(m.peak)?Math.max(0,m.peak):0;let A=Math.max(50,oe,p,T==="writing"?Se:0);if(se=Math.ceil(A/50)*50,T!==B&&(T==="reading"||T==="render"))ee=0;if(m.still||ye.matches){if(te=se,ee=H,Y=X=1/0,V=0,!Number.isFinite(z))G=Z(),ie=0}else{if(T==="writing"&&B!=="writing")Y=0,X=1/0,V=0;if(T!=="writing")Y=1/0}e.classList.toggle("dim",T==="dropped");let O=[T,H.toFixed(3),p,oe,se,ye.matches,e.width].join("|");if(O!==R||F())R=O,ne(E)}function Re(){if(ye.matches)return;X=0,V=1,S=Ot(G)}function Xe(){if(ye.matches||T==="dropped")return;z=0,G=ie=0,ne(E)}function Ie(m,B){E=B;let A=!1;if(te!==se){if(te+=(se-te)*Math.min(1,m*2.5),Math.abs(se-te)<=0.5)te=se;A=!0}if(ee!==H){if(ee+=(H-ee)*Math.min(1,m*7),ye.matches||Math.abs(H-ee)<=0.001)ee=H;A=!0}if(Number.isFinite(z)){if(z+=m,z>=1.1)z=1/0;A=!0}let O=Z();if(ye.matches){if(G!==O||ie!==0)G=O,ie=0,A=!0}else if(Math.abs(ie)>0.001||Math.abs(O-G)>0.001)ie+=((O-G)*95-ie*10)*m,G+=ie*m,A=!0;else if(G!==O||ie!==0)G=O,ie=0,A=!0;if(Number.isFinite(Y)){if(Y+=m,Y>=0.95)Y=1/0;A=!0}if(Number.isFinite(X)){if(X+=m/0.55,X>=1)X=1/0;A=!0}else if(V>0)V=Math.max(0,V-m*1.1),A=!0;if(de())A=!0;if(A)ne(B);return A}function _t(){T="idle",H=ee=Se=p=oe=0,G=ie=0,Y=X=z=1/0,V=0,te=se=50,R="",e.classList.remove("dim"),ne(E)}function tt(){i=Ct(t),R="",ne(E)}function ot(){Y=X=z=1/0,V=0,te=se,ee=H,G=Z(),ie=0,R="",ne(E)}return e.__gaugeDial=()=>({phase:T,pos:G,vel:ie,target:Z(),ceiling:te,ig:Number.isFinite(Y)?Y:null,env:D(),lit:T==="writing"?Math.max(G,D()):null}),{set:_e,frame:Ie,busy:F,land:Re,ignite:Xe,reset:_t,retheme:tt,still:ot}}var We=30,As=3,vt=2;function gr(e,t,r){let s=e.querySelector("canvas"),i=s.getContext("2d"),c=e.querySelector(".win"),a=Ct(r),d=Tr(),b=[30,300,3600],I=b[0],h=null,K=[],U=1,Ue=0,T=0,H=null,ee,Se="idle",p="",oe=!1,te=()=>Se==="reading"||Se==="chase-read"?a.read:Se==="tool"?a.tool:Se==="render"?a.render:a.write;function se(){let R=Math.min(2,window.devicePixelRatio||1),P=Math.max(1,s.getBoundingClientRect().width),D=Math.round(P*R),pe=Math.round(We*R);if(s.width!==D||s.height!==pe)s.width=D,s.height=pe;return i.setTransform(R,0,0,R,0,0),P}function G(R){i.moveTo(R[0].x,R[0].y);for(let P of mr(R))i.bezierCurveTo(P.c1x,P.c1y,P.c2x,P.c2y,P.x,P.y)}function ie(R,P,D,pe,Z,de,F,Ae){i.clearRect(0,0,s.width,s.height);for(let[N,ne]of de??[]){if(ne<=P||N>=P+D)continue;let _e=(Math.max(P,N)-P)*R/D,Re=(Math.min(P+D,ne)-P)*R/D,Xe=Math.max(2,Re-_e);if(i.fillStyle=Te(a.read,0.7),i.beginPath(),i.roundRect)i.roundRect(_e,We-2,Xe,2,1);else i.rect(_e,We-2,Xe,2);i.fill()}if(F||pe.length<2){i.beginPath(),i.moveTo(0,We-vt),i.lineTo(R,We-vt),i.strokeStyle=F?Te(a.muted,0.8):Te(te(),0.45),i.lineWidth=1.4,i.lineCap="round",i.stroke();return}let x=Z.map((N)=>({x:(N.t-P)*R/D,y:We-vt-Math.min(1,Math.max(0,N.v))*(We-As-vt)}));if(pe.at(-1).v===0)x.at(-1).y=We-vt;let q=te(),J=i.createLinearGradient(0,0,0,We);J.addColorStop(0,Te(q,0.3)),J.addColorStop(1,Te(q,0)),i.beginPath(),G(x),i.lineTo(x.at(-1).x,We),i.lineTo(x[0].x,We),i.closePath(),i.fillStyle=J,i.fill();let y=i.createLinearGradient(0,0,R,0);if(y.addColorStop(0,Te(q,0.25)),y.addColorStop(1,Te(q,1)),i.beginPath(),G(x),i.strokeStyle=F?Te(a.muted,0.8):y,i.lineWidth=1.4,i.lineJoin="round",i.lineCap="round",i.stroke(),Ae&&!F){let N=x.at(-1),ne=Math.min(N.x,R-4);for(let[_e,Re]of[[5.5,0.22],[2.2,1]])i.fillStyle=Te(q,Re),i.beginPath(),i.arc(ne,N.y,_e,0,7),i.fill()}}let Y=()=>H===null&&!ye.matches&&(h?.status==="streaming"||Boolean(h?.turn?.active));function X(R,P=!1){if(!h||e.disabled)return;let D=Y(),pe=h.status==="streaming"&&I===30?30:200;if(D&&!P&&R-T<pe)return;let Z=!D&&oe;oe=D;let de=D?Math.min(1500,Math.max(0,R-Ue)):0,F=I*1000,Ae=K.at(-1)?.t,x=H!==null?H:D?h.generatedAt+de:Ae&&h.generatedAt-Ae<F?Ae:h.generatedAt,q=x-F,J=Math.max(40,se()-c.offsetWidth-8),y=K.filter((Ie)=>Ie.t>=q&&Ie.t<=x),N=Math.max(1,...y.map((Ie)=>Ie.v));U=D?Sr(U,[N],Math.min(200,R-T)):N,T=R;let ne=d(y.map((Ie)=>({t:Ie.t,v:Ie.v/U})),R,!D),_e=!y.some((Ie)=>Ie.v>0),Re=h.gauge?.bands,Xe=[I,H??"",J,s.width,s.height,Se,_e,y.length,y[0]?.t??0,y.at(-1)?.t??0,y.at(-1)?.v??0,Math.round(U*10),Re?.length??0,Re?.at(-1)?.[1]??0].join("|");if(!P&&!D&&!Z&&Xe===p)return;p=Xe,ie(J,q,F,y,ne,Re,_e,D)}function z(R,P,D,pe=!1){let Z=performance.now();if(D)Se=D;if(h!==R)Ue=Z;h=R,ee=P,H=R?no(R.recording,R.generatedAt):null;let de=I===3600&&R?.seriesWide?.v?.length?"seriesWide":I>30?"seriesLong":"series";K=R?hr(R,R[de]?.v?.length?de:"series"):[];let F=I===30?ee.clock30:I===300?ee.clock5:ee.clock60;c.textContent=H===null?F:`${F} · ${ee.ended}`,e.setAttribute("aria-label",`${ee.clockAria}: ${c.textContent}`),e.title=H===null?c.textContent:`${c.textContent} · ${new Date(H).toLocaleString()}`,X(Z,pe)}function V(){I=b[0],U=1,h=null,Se="idle",p="",oe=!1,d([],0),i.clearRect(0,0,s.width,s.height)}function S(){a=Ct(r),p="",X(performance.now(),!0)}e.addEventListener("click",()=>{I=b[(b.indexOf(I)+1)%b.length],U=1,d([],0),z(h,ee,void 0,!0),t?.()});function E(){return Y()}return{update:z,paint:X,reset:V,retheme:S,animating:E,get seconds(){return I}}}var ue=(e,t,r)=>{let s=document.createElement(e);if(t)s.className=t;if(r!==void 0)s.textContent=r;return s};function Ut(e){let t=Number(e)||0;if(t>=1e9)return`${(t/1e9).toFixed(t>=10000000000?0:1)}B`;if(t>=1e6)return`${(t/1e6).toFixed(t>=1e8?0:1)}M`;if(t>=1e4){let r=Math.round(t/1000);return r>=1000?`${(t/1e6).toFixed(1)}M`:`${r}k`}if(t>=1000)return`${(t/1000).toFixed(1)}k`;return String(Math.round(t))}function Rt(e,t=0){let s=((Number(e)||0)*100).toFixed(t);if(t>0)s=s.replace(/\.?0+$/,"");return`${s}%`}function Or(e){let t=Number(e)||0;if(t<=0)return"—";if(t<1000)return`${Math.round(t)} ms`;return`${(t/1000).toFixed(t<1e4?1:0)} s`}function sn(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`$${e.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}`;return`$${e.toFixed(Math.abs(e)>=10?2:4)}`}function Rr(e){let t=Number(e);if(!Number.isFinite(t)||t<1000)return"";let r=Math.floor(t/1000);if(r<60)return`${r}s`;let s=Math.floor(r/60);if(s<60)return`${s}m ${String(r%60).padStart(2,"0")}s`;return`${Math.floor(s/60)}h ${String(s%60).padStart(2,"0")}m`}var br=`.totals-grid {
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
`;var xr=[{key:"input",label:"In",share:"prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included, and their share of the prompt"},{key:"output",label:"Out",share:"generated",hint:"tokens written in the answers, subagents included, and their share of the generated tokens"},{key:"reasoning",label:"Think",share:"generated",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}];function Ir(e){let t=e.getRootNode();(t.head??t).append(ue("style","",br));let r=new Map;e.textContent="";for(let s of xr){let i=ue("div",["cell",s.top?"cell-top":""].filter(Boolean).join(" ")),c=ue("span","cell-label",s.label),a=ue("span","cell-value","0"),d=ue("i","cell-share","");a.append(d),i.append(c,a),i.title=s.hint,e.append(i),r.set(s.key,{value:a,share:d})}return r}function Mr(e,t){let r=t.totals??{},s=r.prompt||0,i=r.generated||0;for(let c of xr){let a=e.get(c.key);if(!a)continue;if(!t.totals){a.value.firstChild.textContent="—",a.share.textContent="";continue}let d=r[c.key]??0;if(c.key==="ttft"){a.value.firstChild.textContent=t.live?.ttftMs>0?Or(t.live.ttftMs):"—",a.share.textContent="";continue}if(c.key==="cacheHitRate"){a.value.firstChild.textContent=s>0?Rt(d,2):"—",a.share.textContent="";continue}if(a.value.firstChild.textContent=Ut(d),c.key==="cacheRead"){a.share.textContent=r.cacheWrite>0?`write ${Ut(r.cacheWrite)}`:"";continue}let b=c.share==="prompt"?s:c.share==="generated"?i:0;a.share.textContent=b>0?Rt(d/b,1):""}}var kr=24;function Cr(e){let t=Number(e?.total)||0,r=Number(e?.cache)||0,s=Number(e?.processed)||0,i=Number(e?.timeMs)||0,c=t-r;if(!(c>0))return{share:1,leftMs:null};let a=Math.min(c,Math.max(0,s-r)),d=a/c,b=a>0&&i>0&&d<1?(c-a)*i/a:null;return{share:d,leftMs:b}}var yr=(e,t)=>t?`${e} · ${t}`:e,Os=(e)=>e.length>kr?`${e.slice(0,kr-1)}…`:e;function an(e,t){if(!e)return null;let r=Rr(e.ms);if(e.kind==="compaction")return yr(t.compactingNow,r);if(e.kind==="tool"){let s=typeof e.name==="string"&&e.name?Os(e.name):"";return yr(s?`${t.runningTool} ${s}`:t.toolRunning,r)}return null}var vr=(e)=>{let t=e.trim();if(!t)return"";let s=(t.split(":")[0]??"").toLowerCase();return s.endsWith("-gguf")?s.slice(0,-5):s},Ur=(e,t)=>{let r=vr(e),s=vr(t);if(!r||!s)return!1;if(r===s)return!0;return r.endsWith(`/${s}`)||s.endsWith(`/${r}`)};var wt=["read","wait","write","tool"],ct=(e,t)=>t==="read"?e.readMs:t==="wait"?e.waitMs:t==="write"?e.writeMs:e.toolMs,wr=(e)=>{let t=null;for(let r of wt)if(ct(e,r)>0&&(t===null||ct(e,r)>ct(e,t)))t=r;return t},Nr=(e)=>{let t=e;if(!t||typeof t!=="object")return null;if(![t.totalMs,t.readMs,t.waitMs,t.writeMs,t.toolMs].every((i)=>typeof i==="number"&&Number.isFinite(i)&&i>=0))return null;let s=t;if(s.totalMs<=0||Math.abs(s.readMs+s.waitMs+s.writeMs+s.toolMs-s.totalMs)>1)return null;return s};var Fe="—",bt=(e)=>Number.isFinite(e)?e===0?"0":e.toFixed(e>=100?0:1):Fe,cn=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:Fe,ro=(e)=>`${100*Math.max(0,Math.min(1,e||0))}%`,pt=(e)=>{if(!Number.isFinite(e))return Fe;let t=Math.round(e/1000);if(t<60)return`${e<1e4?(e/1000).toFixed(1):t}s`;if(t<3600)return`${Math.floor(t/60)}m${t%60?` ${t%60}s`:""}`;return`${Math.floor(t/3600)}h ${t%3600/60}m`},Oe=(e,t)=>{if(e.textContent!==t)e.textContent=t};function Lr(e,{onWindow:t,totals:r=!1,expandedClock:s}={}){if(s)e.dataset.dial="large";let i=e.attachShadow({mode:"open"}),c=ue("div");c.id="root",c.innerHTML=`
    <button type="button" class="hero" aria-expanded="false" aria-controls="facts">
      <span class="dial-face" aria-hidden="true">
        <canvas class="dial"></canvas>
        ${s?'<span class="dial-scale"><span>0</span><span class="dial-limit"></span></span>':""}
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
    <div class="fold"><div class="fold-in"><div class="rows" id="facts" role="group"></div></div></div>`,i.append(ue("style","",`${Er}
${_r}`),c);let a=(u)=>c.querySelector(u),d=a(".hero"),b=a(".value"),I=a(".unit"),h=a(".state"),K=a(".sparkrow"),U=a(".receipt"),Ue=a(".fold"),T=Ar(a(".dial"),c,a(".dial-limit")),H=gr(K,t,c),ee=a(".rows"),Se=new Map,p=gt.en,oe=!1,te=null,se=!0,G=null,ie="",Y="",X=null,z=null,V=null,S=null,E=null,R=0,P=null,D=!1,pe=null,Z=!1,de=()=>!se&&!document.hidden&&!ye.matches;function F(u=!1){let L=document.documentElement?.dataset?.ocTheme??"";if(!u&&(e.dataset.ocTheme??"")===L)return;e.dataset.ocTheme=L,T.retheme(),H.retheme()}new MutationObserver(()=>F()).observe(document.documentElement,{attributes:!0,attributeFilter:["data-oc-theme"]});function Ae(){let u=G?.gauge?.mac,L=u?.pressure==="warning"||u?.pressure==="critical",re=0,W=oe;d.setAttribute("aria-expanded",String(oe));for(let[j,he]of Se){let me=oe;if(j==="memory"){if(me=G?.gauge?.macSupported!==!1&&(oe||L),me&&!oe)W=!0}if(j==="tree")me=oe&&G?.subagents?.running>0;if(!me&&te===j)te=null;let Ge=me&&te===j;if(he.row.hidden=!me,he.row.inert=!me,me)he.row.style.setProperty("--i",String(re++));he.row.classList.toggle("open",Ge),he.button.setAttribute("aria-expanded",String(Ge)),he.detail.inert=!Ge}c.dataset.fold=W?"open":"closed"}d.addEventListener("click",()=>{if(oe=!oe,!oe)te=null;Ae()});function x(u){let L=ue("div","row");L.dataset.fact=u,L.innerHTML=`<button type="button" class="line" aria-expanded="false" aria-controls="detail-${u}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${u}"></div></div>`;let re=L.querySelector("button"),W={row:L,button:re,label:L.querySelector(".k"),value:L.querySelector(".v"),detail:L.querySelector(".in")};return re.addEventListener("click",()=>{te=te===u?null:u,Ae()}),Se.set(u,W),ee.append(L),W}function q(u){let L=ue("div","item"),re=ue("span","k"),W=ue("span","v");return L.append(re,W),u.append(L),(j,he,me=!1)=>{L.hidden=me,Oe(re,p[j]),Oe(W,he)}}function J(u,L){let re=ue("div","meters"),W=Array.from({length:L},()=>{let j=ue("div","meter"),he=ue("i","fill");return j.append(he),re.append(j),he});return u.append(re),W}let y=x("reply"),N=x("tree"),ne=x("model"),_e=x("memory"),Re=ue("div","segs"),Xe=ue("div","sub"),Ie=wt.map((u)=>ue("i",`seg ${u}`));Re.append(...Ie),y.detail.append(Re,Xe);let _t=q(y.detail),tt=q(y.detail),ot=q(y.detail),m=q(y.detail),B=q(ne.detail),A=q(ne.detail),O=q(ne.detail),[ae,ce]=J(ne.detail,2),be=q(ne.detail),ge=ue("div","sub id");ne.detail.append(ge);let Me=r?ue("div","totals-grid"):null;if(Me)Me.setAttribute("role","group"),Ue.after(Me);let o=Me&&Ir(Me),[n]=J(_e.detail,1),f=q(_e.detail),_=q(_e.detail),w=q(_e.detail),M="";function Q(u,L){let re=u?.gauge,W=re?.lastTurn,j=Nr(W?.split),he=on(u),me=W?.askMs>=1000?W.askMs:0,Ge=j?wr(j):null,Ve=me>0&&(!Ge||me>ct(j,Ge));Oe(y.label,p.took),Oe(y.value,j?pt(j.totalMs+(Ve?me:0)):Fe);let Be=wt.filter(($e)=>j&&ct(j,$e)>=50).map(($e)=>`${pt(ct(j,$e))} ${p[$e]}`);if(me)Be.push(`${pt(me)} ${p.askYou}`);Oe(Xe,Be.join(" · ")),Re.hidden=!j,Ie.forEach(($e,po)=>{$e.style.width=ro(j?ct(j,wt[po])/j.totalMs:0)});let Ye=!L&&!he&&W?.endedAt&&W.endedAt!==pe&&D;if(Ye)T.land();if(Ye&&de())V?.cancel(),V=Re.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});let nt=j?[`${p.took} <b>${pt(j.totalMs+(Ve?me:0))}</b>`,Number.isSafeInteger(W?.tokens)&&W.tokens>0?`<b>${W.tokens.toLocaleString(e.lang==="zh"?"zh-CN":"en-US")}</b> ${p.tokens}`:""].filter(Boolean).join(" · "):"";if(nt&&!he){if(U.dataset.body!==nt)U.dataset.body=nt,U.innerHTML=nt;if(U.hidden){if(U.hidden=!1,!se&&Ye&&de())U.classList.remove("on"),U.offsetWidth,U.classList.add("on")}}else if(!U.hidden)U.hidden=!0,U.classList.remove("on"),U.dataset.body="";pe=W?.endedAt,D=he,_t("mostly",Ve?p.askYou:Ge?p[Ge]:Fe);let rt=W?.tokensPerSecond;tt("speed",Number.isFinite(rt)?`${bt(rt)} ${p.unit} · ${W.source==="estimate"?p.estimated:p.measured}`:Fe),ot("firstWord",pt(he?u.live?.ttftMs:W?.ttftMs??u?.live?.ttftMs));let Je=re?.engineTps,st=u?.live?.lastStep?.tps;m(Je>0?"engineSpeed":"lastStep",`${bt(Je>0?Je:st)} ${p.unit}`,!(Je>0||st>0));let Qe=re?.chatModel,ze=re?.model,xe=u?.cost;Oe(ne.label,p.model),Oe(ne.value,Qe?.name||Fe),Oe(ge,Qe?.id||"");let je=[Qe&&ze&&Ur(Qe.id,ze.id)?p.thisModel:ze?.name,ze?.quant].filter(Boolean).join(" · ");ne.button.title=[Qe?.id,ze&&`${p.engineHolds}: ${je}`].filter(Boolean).join(" · "),be("engineHolds",je||Fe),B("cost",sn(xe?.billed?.total));let it=xe?.mode==="api"&&Number.isFinite(xe.total)&&(xe.coverage>0||!xe.lowerBound);A("listValue",it?`${xe.lowerBound?"≥ ":""}${sn(xe.total)}`:u?.totals?.steps?p.noPrice:Fe);let De=u?.live?.lastStep,ft=De&&De.total-De.tokens+De.cacheRead+De.cacheWrite,It=ft>0?De.cacheRead/ft:null,Tt=u?.totals?.prompt>0?u.totals.cacheHitRate:null;if(O("cacheHit",Tt===null?Fe:`${It===null?Fe:Rt(It,1)} ${p.step} · ${Rt(Tt,1)} ${p.total}`),ae.style.width=ro(It),ce.style.width=ro(Tt),Me){if(Me.hidden=!u?.totals,!Me.hidden)Mr(o,u)}let we=re?.mac;Oe(_e.label,p.memory);let at=["warning","critical"].includes(we?.pressure);Oe(_e.value,`${cn(we?.usedBytes)}${at?` · ${p[we.pressure]}`:""}`),_e.row.classList.toggle("warning",we?.pressure==="warning"),_e.row.classList.toggle("critical",we?.pressure==="critical"),f("totalMemory",cn(we?.totalBytes)),_("swap",cn(we?.swapUsedBytes)),w("pressure",p[we?.pressure]??Fe),n.style.width=ro(we?.totalBytes>0?we.usedBytes/we.totalBytes:0);let lo=u?.subagents?.active??[];Oe(N.label,p.tree),Oe(N.value,String(u?.subagents?.running??0));let uo=lo.map(($e,po)=>[$e.title||`${p.subagent} ${po+1}`,`${bt($e.tps)} ${p.unit}`,Number.isFinite($e.generated)&&`${Ut($e.generated)} ${p.tokens}`].filter(Boolean).join(" · "));if(u?.subagents?.running>lo.length)uo.push(`+${u.subagents.running-lo.length}`);let Sn=JSON.stringify(uo);if(Sn!==M)M=Sn,N.detail.replaceChildren(...uo.map(($e)=>ue("div","sub",$e)));return Ae(),Boolean(Ye)}function Ke(u){u.replaceChildren(...[...u.textContent].map((L)=>ue("span","roll",L))),[...u.children].forEach((L,re)=>L.animate([{opacity:0,transform:"translateY(.45em)"},{opacity:1,transform:"none"}],{duration:400,delay:re*45,easing:"cubic-bezier(.2, 1.5, .35, 1)",fill:"backwards"}))}function Ce(u,L,re){return de()?u.animate([{opacity:L},{opacity:re}],{duration:200,easing:"ease-out"}):null}function Hr(u,L){if(h.title=L||"",L)h.hidden=!1,h.removeAttribute("aria-hidden"),Oe(h,L);if(Y===u&&(L&&X===h||!L&&!X))return;let re=X;if(Y=u,z?.cancel(),z=null,!L){if(X=null,re===h&&de())h.setAttribute("aria-hidden","true"),z=Ce(h,1,0),z.onfinish=()=>{if(!X)h.hidden=!0,Oe(h,""),z=null};else h.hidden=!0,Oe(h,"");return}if(X=h,de())z=Ce(h,0,1)}function un(u){if(P=null,document.hidden)return;let L=Math.min(0.05,Math.max(0,(u-R)/1000));if(S!==E)S=de()?tn(S,E,Math.min(250,u-R),140,0.05):E,Oe(b,bt(S));let re=T.frame(L,u);if(R=u,H.paint(u),de()&&(re||S!==E||!K.hidden&&!K.disabled&&_n()))P=requestAnimationFrame(un)}let pn=0,_n=()=>performance.now()<pn;function Et(u,L=""){G=u,ie=L;let re=Boolean(no(u?.recording,u?.generatedAt)),W=u?.status,j=u?.gauge,he=u?.live?.lastStep,me=W==="idle",Ge=W?.startsWith("waiting-"),Ve=!Ge&&j?.prompt?.total>0?j.prompt:null,Be=me&&!Ve?j?.render:null,Ye=u?.doing??null,nt=!Ge&&Ye?.kind==="compaction",rt=Ve?Cr(Ve):null,Je=j?.engineTps??he?.tps,st=fr(u?.stream,p),Qe=j?.lastTurn?.tokensPerSecond,ze=!on(u)&&!Ve&&!nt&&!st&&Number.isFinite(Qe),xe=W,ke="",je=null;if(!u)xe="notice",ke=L||p.connecting;else if(st&&!Ve&&!Be)xe="connection",ke=st;else if(Ge)ke=W==="waiting-question"?p.waitingQuestion:p.waitingPermission;else if(nt)xe="compaction",ke=an(Ye,p),je=rt?rt.share:null;else if(Ve){if(xe=Ve.kind,je=rt.share,ke=xe==="compaction"?p.compacting:p.reading,rt.leftMs!==null)ke+=` · ${pt(rt.leftMs)} ${p.left}`}else if(Ye?.kind==="tool")xe="tool",ke=an(Ye,p);else if(W==="tool")ke=p.toolRunning;else if(W==="failed")ke=p.failed;else if(Be){xe="render";let at=Be.step;if(at?.max>0)je=at.value/at.max;ke=[at?`${p.render} ${at.value} / ${at.max}`:p.render,Be.state!=="queued"&&Be.startedAt&&pt(u.generatedAt-Be.startedAt),Be.queued>0&&`${Be.queued} ${p.queued}`].filter(Boolean).join(" · ")}else if(me&&ze)ke=he&&!Number.isFinite(Je)?p.tooShort:p.lastReply;else if(W==="streaming"&&Number.isFinite(u?.live?.tps)&&u.live.tps>0)ke=p.write;else if(Number.isFinite(Je)){if(!s?.open)ke=`${p.lastStep} ${bt(Je)} ${p.unit}`}else if(me)if(he)ke=p.tooShort;else ke=j?.lastTurn||u.totals?.steps?p.lastReply:p.noReplyYet;Hr(xe,ke);let it=!u?"idle":st?"dropped":Ge?"waiting":nt?je!==null?"reading":"chase-read":Ve?"reading":xe==="tool"?"tool":W==="failed"?"failed":xe==="render"?"render":W==="streaming"?"writing":"idle",De=it==="writing",ft=!st&&Number.isFinite(u?.live?.tps)?Math.max(0,u.live.tps):null;if(E=ze?Qe:De||ft===null?ft:0,!De||!de()||S===null||E===null)S=E;if(Oe(b,bt(S)),Oe(I,`${p.unit}${ze?` ${p.avg}`:De?` ${p.now}`:""}`),I.hidden=E===null,b.classList.toggle("stale",!De||!(E>0)),c.dataset.phase=it,(it==="reading"||it==="render")&&je!==null)E=S=null,Oe(b,String(Math.round(je*100))),Oe(I,"%"),I.hidden=!1,b.classList.remove("stale");T.set({phase:it,share:je,speed:De?ft:0,peak:u?.rates?.peak,lastSpeed:ze?Qe:Je,still:se||re});let It=u&&(u.series?.v?.length||he||j?.lastTurn||De),Tt=Boolean(It)&&!s?.open;K.hidden=!Tt,K.disabled=!Tt,H.update(u,p,it);let we=Q(u,re);if(u&&se)c.getBoundingClientRect(),c.removeAttribute("data-still"),se=!1;if(u&&!Z&&!document.hidden)Z=!0,T.ignite();if(we&&de())Ke(b);return pn=u?.series?.v?.length&&H.animating()?performance.now()+1500:0,En(),we}function En(){if(P!==null||!de())return;if(E===S&&!T.busy()&&(K.hidden||K.disabled||!_n()))return;R=performance.now(),P=requestAnimationFrame(un)}document.addEventListener("visibilitychange",()=>{if(!document.hidden)En()});function fn(){if(P!==null)cancelAnimationFrame(P);P=null,se=!0,c.setAttribute("data-still","");for(let u of[z,V])u?.cancel();z=V=null,te=X=pe=E=S=null,Y="",oe=D=!1,U.hidden=!0,U.classList.remove("on"),U.dataset.body="",T.reset(),H.reset(),Et(null)}function Xr(u){p=u.locale?.toLowerCase().startsWith("zh")?gt.zh:gt.en,e.lang=p===gt.zh?"zh":"en",e.dataset.pointer=u.device?.pointer??"",d.title=p.facts,ee.setAttribute("aria-label",p.facts),Me?.setAttribute("aria-label",p.sessionTotals),F(!0),Et(G,ie)}ye.addEventListener("change",()=>{if(ye.matches){for(let u of[z,V])u?.cancel();z=null,h.hidden=X!==h,T.still()}Et(G,ie)});let Tn=-1;return new ResizeObserver(()=>{if(e.clientWidth===Tn)return;Tn=e.clientWidth,requestAnimationFrame(()=>Et(G,ie))}).observe(e),s?.addEventListener("toggle",()=>Et(G,ie)),F(),fn(),{render:Et,reset:fn,configure:Xr,get seconds(){return H.seconds}}}var co=Fo(),ao=document.querySelector("#root"),xt=Lr(ao,{totals:!0,onWindow:dn}),Pt=null,ln="",Nt=0,Pr,Lt=0,so=0,io=!1,Gr="Open a chat to read its usage.";new ResizeObserver(()=>{let e=Math.max(24,Math.ceil(ao.getBoundingClientRect().height)+2);if(!io||e===so)return;so=e,co.setHeight(e).catch(()=>{if(e===so)so=0})}).observe(ao);async function Dr(e){if(e!==Nt||!Pt||document.hidden)return;try{let t=await co.serviceRequest({method:"GET",path:"/state",query:{session:Pt,model:ln,surface:"status",window:String(xt.seconds)}});if(e!==Nt)return;let r=JSON.parse(t.body);if(!r.ok)throw Error(r.error||"Gauge cannot read this session.");xt.render(r),Lt=0}catch(t){if(e!==Nt)return;Lt++;let r=t instanceof g&&["NO_SERVICE","NOT_GRANTED","DISABLED"].includes(t.code);xt.render(null,r?"Allow the local service in Settings → Extensions.":t.message||"Gauge could not read this session.")}if(e===Nt)Pr=setTimeout(()=>void Dr(e),Lt?Math.min(5000,500*2**Lt):500)}function dn(){clearTimeout(Pr),Dr(++Nt)}function $r(e){let t=e?.id??null,r=typeof e?.model==="string"?e.model:"";if(Pt===t&&r===ln&&io)return;if(!io||Pt!==t)xt.reset(),Lt=0;if(io=!0,Pt=t,ln=r,!t)xt.render(null,Gr);dn()}co.onReady((e)=>{Bo(e,document.documentElement),xt.configure(e),Gr=ao.lang==="zh"?"打开会话以查看用量。":"Open a chat to read its usage.",$r(e.session)});co.onSession($r);document.addEventListener("visibilitychange",dn);})();
