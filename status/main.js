(()=>{var I="openchamber.sdk",M=1;var po=`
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
`;function En(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(s)=>{let i=s.target===e?t:s.target;if(!(i instanceof Element))return;if(!i.hasAttribute("data-oc-scrolling"))i.setAttribute("data-oc-scrolling","");let d=n.get(i);if(d!==void 0)clearTimeout(d);n.set(i,setTimeout(()=>{n.delete(i),i.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Dr=`(${En.toString()})(document);`;var _o=128,Eo=65536;var Lt=128;var Pt=65536;var fo=8000,To=192000,So=120000;var fn=(e)=>{let t=[],n=0,s=0;return{push:(i)=>{t.push(i),s+=i.length;while(s-n>e&&t.length>1){let d=t.shift();s-=d?.length??0,n=0}},pull:(i)=>{let d=0;while(d<i.length&&t.length>0){let a=t[0],l=Math.min(i.length-d,a.length-n);if(i.set(a.subarray(n,n+l),d),d+=l,n+=l,n>=a.length)t.shift(),s-=a.length,n=0}i.fill(0,d)},clear:()=>{t.length=0,n=0,s=0},get size(){return s-n}}};var mn=/^[a-z][a-z0-9-]{0,39}$/;var Tn=(e)=>Object(e)===e&&!Array.isArray(e),ho=(e,t)=>Object.keys(e).every((n)=>t.includes(n)),Sn=(e)=>String(e)===e&&e.length>=1&&e.length<=60,hn=(e)=>String(e)===e&&e.length>=1&&e.length<=80,An=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let n of e){if(!Tn(n)||!mn.test(n.id)||!Sn(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(t.has(n.id))return!1;if(t.add(n.id),n.kind==="button"){if(!ho(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!ho(n,["kind","id","label","value","options","disabled"]))return!1;if(!hn(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let s=new Set;for(let i of n.options){if(!Tn(i)||!ho(i,["value","label"])||!hn(i.value)||!Sn(i.label)||s.has(i.value))return!1;s.add(i.value)}if(!s.has(n.value))return!1}return!0};var gn=["{id}","{segment}","{segments+}"];var Cs=new Set(gn);var On=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var Ls=new Set(On);var Gt=20000000,Dt=256;var mo=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Rn=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==t.bytes[n])return!1;return!0};var xn=/^[A-Za-z0-9_-]{1,80}$/;var bn=["left","right","top","bottom"];var In=(e,t=0,n={remaining:16000})=>{if(--n.remaining<0||t>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let i of s)if(!In(i,t+1,n))return!1;return!0},Ao=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(Ao);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(Ao)}return String(e)===e||Number.isFinite(e)},go=(e)=>{try{if(String(e.id)!==e.id||!xn.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!bn.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!In(e.data)||!Ao(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Mn=/^[0-9a-f]{7,64}$/i,kn=(e)=>Mn.test(e),Oo=255,yn=(e,t,n)=>({openSurface:(s,i)=>e({channel:I,v:M,type:"open-surface",id:t(),payload:i===void 0?{surfaceId:s}:{surfaceId:s,options:i}}),openCommit:(s)=>kn(s)?e({channel:I,v:M,type:"open-commit",id:t(),payload:{sha:s}}):n("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:s})=>{let i=s.trim();if(!i||i.length>Oo)return n(`Base must contain 1 to ${Oo} characters.`);return e({channel:I,v:M,type:"open-walkthrough",id:t(),payload:{base:i}})}});var xo=2000;var Un=["file","directory","other","missing"],bo=(e)=>Boolean(e&&"sessionId"in e),Io=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var $t=500,Ht=32000,vn=16000,wn=128,Nn=200,Xt=2000,Ln=16000,Pn=80,Gn=200,Dn=16000;var $n=2000;var Mo=20000,Vt=1024,Ft=2000000;var Bt=64000,Wt=8000,ko=4000;var yo=960000;var Hn=999,Xn=1e4,Rt=500,Vn=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Fn=["stopped","starting","ready","failed"],zr=new Set(Vn),Bn=(e)=>zr.has(e),Wn=(e)=>e&&Bn(e)?e:"HOST_REJECTED",Et=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(Et);if(Object(e)===e)return Object.values(e).every(Et);return!1},Kn=(e)=>Et(e)&&JSON.stringify(e).length<=Dn,Cn=(e)=>e?.trim().slice(0,Gn)??"",rt=(e)=>{let t=e.id.trim().slice(0,wn),n=e.title.trim().slice(0,Nn),s=e.url.trim().slice(0,Xt),i=e.text?.trim().slice(0,Ln),d=e.author?.trim().slice(0,Pn),a=e.kind==="pull"?"pull":"issue",l={providerId:e.providerId.trim(),id:t,title:n||t,url:s,kind:a};if(i)l.text=i;if(d)l.author=d;if(a==="pull"){let R=Cn(e.branches?.head),k=Cn(e.branches?.base);if(R&&k)l.branches={head:R,base:k}}if(Kn(e.data))l.data=e.data;return l},Co=(e)=>{let t=rt(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},Uo=(e)=>{let t={text:e.text.trim().slice(0,vn)};if(e.send)t.send=!0;return t},vo=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(Hn,Math.max(0,Math.round(e)))},wo=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Xn,Math.max(0,Math.ceil(e)))};var ft=(e)=>e.length>0&&e.length<=Vt&&!e.includes("\x00")&&!e.includes("\\");var xt=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>$n)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},Yr=new Set(Fn),No=(e)=>Boolean(e&&"status"in e&&Yr.has(String(e.status))&&!("body"in e)),Lo=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Po=(e)=>Boolean(e&&"written"in e&&e.written===!0),Go=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Jr=new Set(Un),Do=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Jr.has(String(e.kind))&&Number.isFinite(e.size)),$o=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Qr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),qr=(e)=>Object(e)===e?e:null,Ro=(e)=>String(e)===e&&e.length>0,Zr=(e)=>{if(!Ro(e.id))return null;if(e.ok===!0){let t={channel:I,v:M,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&Ro(e.error))return{channel:I,v:M,type:"result",id:e.id,ok:!1,error:e.error,code:Wn(Ro(e.code)?e.code:void 0)};return null},Ho=(e)=>{let t=qr(e);if(!t||t.channel!==I||t.v!==M)return null;if(t.type==="result")return Zr(t);if(!Qr.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var jn=(e,t,n,s)=>{let i={channel:I,v:M},d=(l)=>l!==void 0&&(!l.trim()||l.length>1024),a=()=>n("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(l)=>{if(d(l.sessionId))return n("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(l.sessionId!==void 0&&!s())return a();return e({...i,type:"session-link",id:t(),payload:{...rt(l),sessionId:l.sessionId}})},sessionUnlink:({url:l,sessionId:R})=>{if(d(R))return n("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!s())return a();let k=l.trim().slice(0,Xt);if(!k)return n("BAD_PATH","A link URL is required.");return e({...i,type:"session-unlink",id:t(),payload:{url:k,sessionId:R}})}}};var Xo=67108864,zn=300000,Kt=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Yn=(e)=>Boolean(e&&"status"in e&&"bytes"in e&&Number.isInteger(e.status)&&e.bytes instanceof Uint8Array),Jn=(e,t,n,s,i)=>{async function d(a){if(!xt(a.path))return s();let l=a.responseType==="bytes",R=a.bytes!==void 0||l;if(R&&!i())return n("UNSUPPORTED","This OpenChamber cannot move bytes between a panel and its service.");if(a.bytes!==void 0){if(!(a.bytes instanceof Uint8Array)||a.body!==void 0||a.method==="GET")return n("HOST_REJECTED","Send bytes as a Uint8Array, without a body, on a method other than GET.");if(a.bytes.byteLength>Xo)return n("FILE_TOO_LARGE",`Bytes are over ${Xo}.`)}let k={channel:I,v:M,type:"service-request",id:t(),payload:a},h=await(R?e(k,zn):e(k));if(l){if(Yn(h))return h}else if(Kt(h))return h;return n("HOST_REJECTED","Host service request result was empty.")}return d};var Qn=(e)=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let n=String(t.mime),s=String(t.dataUrl),i=t.background===null?null:String(t.background);return n===t.mime&&n.length>0&&s===t.dataUrl&&s.startsWith("data:")&&(i===null||i===t.background)}if(t.kind==="symbol"){let n=String(t.symbol),s=t.color===null?null:String(t.color);return n===t.symbol&&n.length>0&&(s===null||s===t.color)}return!1};var qn=(e,t,n,s)=>{let i={channel:I,v:M},d=async(a)=>{if(a.kind!=="projects")n(a.projectId);let l=await e({...i,type:"workspace-read",id:t(),payload:a});if(!l||!("kind"in l)||!("state"in l)||l.kind!==a.kind)return s("Host did not return workspace data.");return l};return{listProjects:async()=>{let a=await d({kind:"projects"});if(a.kind!=="projects")return s("Expected projects.");return a},getProjectIcon:async(a)=>{n(a);let l=await e({...i,type:"project-icon",id:t(),payload:{projectId:a}});if(!Qn(l))return s("Host did not return a project icon.");return l},listWorktrees:async(a)=>{let l=await d({kind:"worktrees",projectId:a});if(l.kind!=="worktrees")return s("Expected worktrees.");return l},listSessions:async(a)=>{let l=await d({kind:"sessions",projectId:a});if(l.kind!=="sessions")return s("Expected sessions.");return l}}};var Zn=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),es=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class m extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var er=()=>Promise.reject(new m("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),jt=()=>Promise.reject(new m("BAD_PATH",`File path must be 1 to ${Vt} characters without NUL or backslash.`)),zt=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new m("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},x=(e)=>(e.value+=1,`oc-${e.value}`),Vo=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new m("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((o)=>o===t.parent),s=e.requestTimeoutMs??Mo,i=new Set,d=new Set,a=new Set,l=new Set,R=new Set,k=new Set,h=new Set,J=new Set,P=new Set,C=new Set,Q=new Set,z=new Set,ae=[],W=null,u=null,w=new Set,K=new Set,G=null,j=null,fe=!1,ue=new Map,ce=new Map,ee=new Map,q=!1,T={value:0},_=null,A=null,U=!1,D=!1,pe=null,H=null,me=(o)=>{if(!o)return null;return{sessionId:o.id,phase:o.busy?"started":"completed"}},F=(o)=>{t.parent.postMessage(o,"*")},y=()=>{if(q||t.parent===t||z.size===0||_?.features?.lateGenerateResults!==!0)return;F({channel:I,v:M,type:"generate-late-listen"})},E=(o,r)=>{for(let S of o)try{S(r)}catch(f){console.error(f)}},v=(o)=>{if(!(o instanceof MessageEvent))return;if(!n(o.source))return;let r=Ho(o.data);if(!r)return;if(r.type==="workspace"){let f=ce.get(r.payload.subscriptionId);if(f)E([f],r.payload.snapshot);return}if(r.type==="shells"){let f=ee.get(r.payload.subscriptionId);if(f)E([f],r.payload.snapshot);return}if(r.type==="microphone-audio"){H?.queue.push(r.payload.samples);return}if(r.type==="microphone-ended"){let f=H;if(!f)return;H=null,f.release(),E(f.endedListeners,r.payload.reason);return}if(r.type==="ready"){if(_=r.payload,A=me(r.payload.session),E(i,r.payload),E(d,r.payload.directory),E(a,r.payload.session),A)E(l,A);if(E(R,r.payload.connection),E(k,r.payload.settings),E(h,r.payload.item),r.payload.block)E(J,r.payload.block);y();return}if(r.type==="service-event"){E(P,r.payload);return}if(r.type==="generate-late"){if(z.size===0)ae.push(r.payload);else E(z,r.payload);return}if(r.type==="directory"){if(_)_={..._,directory:r.payload.directory};E(d,r.payload.directory);return}if(r.type==="session"){if(_)_={..._,session:r.payload.session};if(!r.payload.session)A=null;else if(A?.sessionId!==r.payload.session.id)A=me(r.payload.session);E(a,r.payload.session);return}if(r.type==="session-lifecycle"){A=r.payload,E(l,r.payload);return}if(r.type==="connection"){if(_)_={..._,connection:r.payload.connection};E(R,r.payload.connection);return}if(r.type==="settings"){if(_)_={..._,settings:r.payload.settings};E(k,r.payload.settings);return}if(r.type==="item"){if(_)_={..._,item:r.payload.item};E(h,r.payload.item);let f=o.ports[0];f?.postMessage(null),f?.close();return}if(r.type==="status-control-event"){E(C,r.payload);return}if(r.type==="popover-closed"){E(Q,r.payload);return}if(r.type==="action"){let f=(B)=>{if(!q)F({channel:I,v:M,type:"action-result",id:r.id,payload:B})},X=u;if(!X){f({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>X(r.payload)).then(()=>f({ok:!0}),(B)=>{let Y=(B instanceof Error?B.message:String(B)).trim();f({ok:!1,error:(Y||"Action failed.").slice(0,Rt)})});return}if(r.type==="file-open"){let f=r.payload;if(j&&Rn(j,f))return;j=f,E(w,r.payload);return}if(r.type==="file-saved"){E(K,r.payload.version);return}if(r.type==="file-snapshot"){let f=(Y)=>{if(!q)F({channel:I,v:M,type:"file-snapshot-result",id:r.id,payload:Y})},X=(Y)=>f({error:(Y.trim()||"Could not read the edited file.").slice(0,Rt)}),B=G;if(!B){X("This extension does not edit files.");return}Promise.resolve().then(()=>B(r.payload.purpose)).then((Y)=>{if(mo(Y)>Gt){X(`The file is over ${Gt} ${"bytes"in Y?"bytes":"characters"}.`);return}if(Y.version.length>Dt){X(`The snapshot version is over ${Dt} characters.`);return}f({snapshot:"bytes"in Y?{bytes:Y.bytes,version:Y.version}:{content:Y.content,version:Y.version}})},(Y)=>X(Y instanceof Error?Y.message:String(Y)));return}if(r.type==="resolve"){let f=(B)=>{F({channel:I,v:M,type:"resolve-result",id:r.id,payload:B})},X=W;if(!X){f({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>X(r.payload)).then((B)=>f({item:B?rt(B):null}),(B)=>{let Y=(B instanceof Error?B.message:String(B)).trim();f({error:(Y||"Command failed.").slice(0,Rt)})});return}let S=ue.get(r.id);if(!S)return;if(clearTimeout(S.timer),ue.delete(r.id),r.ok){S.resolve(r.payload);return}S.reject(new m(r.code,r.error))};t.addEventListener("message",v),F({channel:I,v:M,type:"hello"});let g=(o,r=s)=>{if(q||t.parent===t)return Promise.reject(new m("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((S,f)=>{let X=setTimeout(()=>{ue.delete(o.id),f(new m("HOST_TIMEOUT","Host did not answer in time."))},r);ue.set(o.id,{resolve:S,reject:f,timer:X}),F(o)})},O=(o)=>g(o).then(()=>{return}),b={channel:I,v:M},oe=(o)=>{if(!q&&t.parent!==t)F(o)},Ae=()=>oe({...b,type:"file-save"}),ne=()=>{if(!q&&t.parent!==t)F({...b,type:"microphone-close",id:x(T)})},we=async()=>{if(H)throw new m("HOST_REJECTED","The microphone is already open in this frame.");if(_?.features?.microphone!==!0)throw new m("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let o=globalThis.AudioContext;if(typeof o!=="function")throw new m("UNSUPPORTED","This frame has no Web Audio.");let r=new o;if(r.sampleRate<fo||r.sampleRate>To)throw r.close().catch(()=>{return}),new m("UNSUPPORTED",`Audio at ${r.sampleRate} Hz is not supported.`);let S=r.state==="suspended"?r.resume().catch(()=>{return}):void 0,f=fn(Math.round(r.sampleRate/4)),X=r.createScriptProcessor(1024,1,1);X.onaudioprocess=(ge)=>f.pull(ge.outputBuffer.getChannelData(0));let B=r.createMediaStreamDestination();X.connect(B);let Y=new Set,Je={queue:f,endedListeners:Y,release:()=>{X.onaudioprocess=null,X.disconnect(),f.clear();for(let ge of B.stream.getTracks())ge.stop();r.close().catch(()=>{return})}};H=Je;try{let ge=await g({...b,type:"microphone-open",id:x(T),payload:{sampleRate:r.sampleRate}},So);if(!ge||!("opened"in ge)||ge.opened!==!0)throw new m("HOST_REJECTED","Host did not open the microphone.");if(await S,H!==Je)throw new m("DISCONNECTED","The microphone closed while it was opening.")}catch(ge){if(H===Je)H=null;throw Je.release(),ne(),ge}return{stream:B.stream,close:()=>{if(H!==Je)return;H=null,Je.release(),ne()},onEnded:(ge)=>(Y.add(ge),()=>{Y.delete(ge)})}},he=(o)=>{if(!Zn(o)||!es(o))return;o.preventDefault(),Ae()},dt=(o)=>{if(!Zn(o)||o.key!=="Escape"||_?.surface!=="popover"||!_.popover)return;o.preventDefault(),Ne(_.popover.id,"escape").catch(()=>{return})},ze=()=>{let o=_?.surface==="popover"?_.popover:void 0;if(!o)return;let r=U||D;if(pe===r)return;pe=r,Nt(o.id,r).catch(()=>{return})},Ye=()=>{if(_?.surface!=="popover"||U)return;U=!0,ze()},De=(o)=>{if(_?.surface!=="popover"||o.relatedTarget!==null||!U)return;U=!1,ze()},ot=()=>{if(_?.surface!=="popover"||D)return;D=!0,ze()},wt=()=>{if(_?.surface!=="popover"||!D)return;D=!1,ze()},Me=(o,r=1024)=>{if(!o.trim()||o.length>r)throw new m("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},At=async(o,r)=>{if(o.kind!=="projects")Me(o.projectId);let S=x(T);ce.set(S,r);try{await O({...b,type:"workspace-subscribe",id:x(T),payload:{subscriptionId:S,query:o}})}catch(f){if(ce.delete(S),!q)F({...b,type:"workspace-unsubscribe",id:x(T),payload:{subscriptionId:S}});throw f}return()=>{if(!ce.delete(S)||q)return;F({...b,type:"workspace-unsubscribe",id:x(T),payload:{subscriptionId:S}})}},ao=async(o,r)=>{if(o.kind==="session")Me(o.sessionId);if(o.kind==="project")Me(o.projectId);let S=x(T);ee.set(S,r);try{await O({...b,type:"shells-subscribe",id:x(T),payload:{subscriptionId:S,scope:o}})}catch(f){if(ee.delete(S),!q)F({...b,type:"shells-unsubscribe",id:x(T),payload:{subscriptionId:S}});throw f}return()=>{if(!ee.delete(S)||q)return;F({...b,type:"shells-unsubscribe",id:x(T),payload:{subscriptionId:S}})}},nt=async(o)=>{if("key"in o&&(o.key.length===0||o.key.length>_o))throw new m("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(o.op==="set"&&!Et(o.value))throw new m("HOST_REJECTED","Storage values must be JSON.");if(o.op==="set"&&new TextEncoder().encode(JSON.stringify(o.value)).length>Eo)throw new m("HOST_REJECTED","Storage value exceeds 64 KiB.");if(o.scope==="device"&&_?.features?.deviceStorage!==!0)throw new m("UNSUPPORTED","This host does not support device storage.");let r=await g({...b,type:"storage",id:x(T),payload:o});if(!r||!("storage"in r)||r.op!==o.op)throw new m("HOST_REJECTED","Host did not return storage data.");return r},Ne=(o,r)=>_?.features?.popovers!==!0&&!(_?.surface==="popover"&&_.popover?.id===o)?Promise.reject(new m("UNSUPPORTED","This host does not support popovers.")):O({...b,type:"popover-close",id:x(T),payload:r?{id:o,reason:r}:{id:o}}),Nt=(o,r)=>_?.features?.popovers!==!0&&!(_?.surface==="popover"&&_.popover?.id===o)?Promise.reject(new m("UNSUPPORTED","This host does not support popovers.")):O({...b,type:"popover-anchor",id:x(T),payload:{id:o,active:r}});return t.addEventListener("keydown",dt,!0),t.addEventListener("pointerover",Ye),t.addEventListener("pointermove",Ye),t.addEventListener("pointerout",De),t.addEventListener("focus",ot),t.addEventListener("blur",wt),{onAction:(o)=>(u=o,()=>{if(u===o)u=null}),...qn(g,()=>x(T),Me,(o)=>Promise.reject(new m("HOST_REJECTED",o))),onProjects:(o)=>At({kind:"projects"},(r)=>{if(r.kind==="projects")o(r)}),onWorktrees:(o,r)=>At({kind:"worktrees",projectId:o},(S)=>{if(S.kind==="worktrees")r(S)}),onSessions:(o,r)=>At({kind:"sessions",projectId:o},(S)=>{if(S.kind==="sessions")r(S)}),onRunningShells:(o,r)=>ao(o,r),readShellOutput:async(o,r)=>{Me(o,Lt);let S=r?.cursor;if(S!==void 0&&(!Number.isInteger(S)||S<0))throw new m("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let f=r?.tailBytes;if(f!==void 0&&(!Number.isInteger(f)||f<1||f>Pt))throw new m("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Pt}.`);let B=await g({...b,type:"shell-output",id:x(T),payload:{shellId:o,cursor:S,tailBytes:f}});if(!B||typeof B.output!=="string"||!Number.isFinite(B.cursor))throw new m("HOST_REJECTED","Host did not return shell output.");return B},stopShell:async(o)=>{if(Me(o,Lt),(await g({...b,type:"shell-stop",id:x(T),payload:{shellId:o}}))?.stopped!==!0)throw new m("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(o,r)=>{Me(o),await O({...b,type:"open-session",id:x(T),payload:{sessionId:o,messageId:r?.messageId}})},storage:{get:async(o,r)=>{let S=zt(r),f={op:"get",key:o};if(S)f.scope=S;let X=await nt(f);return X.op==="get"&&X.found?X.value:void 0},set:async(o,r,S)=>{let f=zt(S),X={op:"set",key:o,value:r};if(f)X.scope=f;await nt(X)},delete:async(o,r)=>{let S=zt(r),f={op:"delete",key:o};if(S)f.scope=S;await nt(f)},keys:async(o)=>{let r=zt(o),S={op:"keys"};if(r)S.scope=r;let f=await nt(S);if(f.op!=="keys")throw new m("HOST_REJECTED","Expected storage keys.");return f.keys}},onReady:(o)=>{if(i.add(o),_)o(_);return()=>{i.delete(o)}},onDirectory:(o)=>{if(d.add(o),_)o(_.directory);return()=>{d.delete(o)}},onSession:(o)=>{if(a.add(o),_)o(_.session);return()=>{a.delete(o)}},onSessionLifecycle:(o)=>{if(l.add(o),A)o(A);return()=>{l.delete(o)}},onConnection:(o)=>{if(R.add(o),_)o(_.connection);return()=>{R.delete(o)}},onSettings:(o)=>{if(k.add(o),_)o(_.settings);return()=>{k.delete(o)}},onItem:(o)=>{if(h.add(o),_)o(_.item);return()=>{h.delete(o)}},onBlock:(o)=>{if(J.add(o),_?.block)o(_.block);return()=>{J.delete(o)}},onServiceEvent:(o)=>(P.add(o),()=>{P.delete(o)}),onStatusControl:(o)=>(C.add(o),()=>{C.delete(o)}),onPopoverClosed:(o)=>(Q.add(o),()=>{Q.delete(o)}),setStatusControls:(o)=>{if(_?.features?.statusControls!==!0)return Promise.reject(new m("UNSUPPORTED","This host does not support status controls."));if(!An(o))return Promise.reject(new m("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return O({...b,type:"status-controls",id:x(T),payload:{controls:o}})},openPopover:(o)=>{if(_?.features?.popovers!==!0)return Promise.reject(new m("UNSUPPORTED","This host does not support popovers."));if(!go(o))return Promise.reject(new m("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return O({...b,type:"popover-open",id:x(T),payload:o})},closePopover:Ne,setPopoverAnchorActive:Nt,onResolve:(o)=>(W=o,()=>{if(W===o)W=null}),toast:(o)=>{let r=o.message.trim();if(!r||r.length>$t)return Promise.reject(new m("HOST_REJECTED",`Toast message must contain 1 to ${$t} characters.`));if(o.copy&&o.copy!==!0&&(!o.copy.text.length||o.copy.text.length>Ht))return Promise.reject(new m("HOST_REJECTED",`Toast copy text must contain 1 to ${Ht} characters.`));return O({channel:I,v:M,type:"toast",id:x(T),payload:{...o,message:r}})},openUrl:(o)=>O({channel:I,v:M,type:"open-url",id:x(T),payload:{url:o}}),...yn(O,()=>x(T),(o)=>Promise.reject(new m("HOST_REJECTED",o))),answerBlock:(o)=>O({channel:I,v:M,type:"block-answer",id:x(T),payload:{text:o.trim().slice(0,xo)}}),writeClipboard:(o)=>O({channel:I,v:M,type:"clipboard-write",id:x(T),payload:{text:o}}),compose:(o)=>O({channel:I,v:M,type:"compose",id:x(T),payload:o}),attach:(o)=>O({channel:I,v:M,type:"attach",id:x(T),payload:rt(o)}),startSession:async(o)=>{if(o.projectId!==void 0)Me(o.projectId);let r=o.worktree;if(r&&r!==!0)if(r.kind==="existing")Me(r.directory);else{if(r.name!==void 0)Me(r.name,200);if(r.baseBranch!==void 0)Me(r.baseBranch,200)}let S=await g({channel:I,v:M,type:"start-session",id:x(T),payload:Co(o)},e.requestTimeoutMs??180000);if(!bo(S))throw new m("HOST_REJECTED","Host did not return a session.");return S},prompt:(o)=>g({channel:I,v:M,type:"prompt",id:x(T),payload:Uo(o)}).then((r)=>{if(!Io(r))throw new m("HOST_REJECTED","Host did not return a prompt result.");return r}),...jn(O,()=>x(T),(o,r)=>Promise.reject(new m(o,r)),()=>_?.features?.sessionLinks===!0),close:()=>O({channel:I,v:M,type:"close",id:x(T)}),oauthStart:()=>O({channel:I,v:M,type:"oauth-start",id:x(T)}),oauthDisconnect:()=>O({channel:I,v:M,type:"oauth-disconnect",id:x(T)}),request:(o)=>(xt(o.path)?g({channel:I,v:M,type:"request",id:x(T),payload:o}):er()).then((r)=>{if(!Kt(r))throw new m("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:Jn(g,()=>x(T),(o,r)=>Promise.reject(new m(o,r)),er,()=>_?.features?.serviceBytes===!0),serviceStatus:()=>g({channel:I,v:M,type:"service-status",id:x(T)}).then((o)=>{if(!No(o))throw new m("HOST_REJECTED","Host did not return service status.");return o}),readFile:(o)=>(ft(o)?g({channel:I,v:M,type:"file-read",id:x(T),payload:{path:o}}):jt()).then((r)=>{if(!Lo(r))throw new m("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(o,r)=>{if(!ft(o))return jt();if(r.length>Ft)return Promise.reject(new m("FILE_TOO_LARGE",`Content is over ${Ft} characters.`));return g({channel:I,v:M,type:"file-write",id:x(T),payload:{path:o,content:r}}).then((S)=>{if(!Po(S))throw new m("HOST_REJECTED","Host did not confirm the write.");return S})},listDir:(o)=>(ft(o)?g({channel:I,v:M,type:"file-list",id:x(T),payload:{path:o}}):jt()).then((r)=>{if(!Go(r))throw new m("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(o)=>(ft(o)?g({channel:I,v:M,type:"file-stat",id:x(T),payload:{path:o}}):jt()).then((r)=>{if(!Do(r))throw new m("HOST_REJECTED","Host did not return file status.");return r}),generate:(o)=>{let r=o.prompt.trim(),S=o.system?.trim();if(r.length===0||r.length>Bt)return Promise.reject(new m("HOST_REJECTED",`Prompt must be 1 to ${Bt} characters.`));if(S!==void 0&&(S.length===0||S.length>Wt))return Promise.reject(new m("HOST_REJECTED",`System prompt must be 1 to ${Wt} characters.`));let f=o.maxOutputTokens===void 0?void 0:Math.min(ko,Math.max(1,Math.floor(o.maxOutputTokens)));if(f!==void 0&&!Number.isFinite(f))return Promise.reject(new m("HOST_REJECTED","maxOutputTokens must be a number."));let X={prompt:r};if(S!==void 0)X.system=S;if(f!==void 0)X.maxOutputTokens=f;return g({channel:I,v:M,type:"generate",id:x(T),payload:X},e.requestTimeoutMs??yo).then((B)=>{if(!$o(B))throw new m("HOST_REJECTED","Host did not return generated text.");return B})},onLateGenerateResult:(o)=>{z.add(o);for(let r of ae.splice(0))E([o],r);return y(),()=>{z.delete(o)}},openMicrophone:we,setBadge:(o)=>O({channel:I,v:M,type:"badge",id:x(T),payload:{count:vo(o)}}),setHeight:(o)=>O({channel:I,v:M,type:"resize",id:x(T),payload:{height:wo(o)}}),onFileOpen:(o)=>{if(w.add(o),!fe)fe=!0,t.addEventListener("keydown",he,!0);if(j)o(j);return()=>{w.delete(o)}},onFileSnapshot:(o)=>(G=o,()=>{if(G===o)G=null}),onFileSaved:(o)=>(K.add(o),()=>{K.delete(o)}),reportFileChange:(o)=>oe({...b,type:"file-change",payload:{dirty:o.dirty,edited:o.edited}}),requestFileSave:Ae,reportFileUnsupported:()=>oe({...b,type:"file-unsupported"}),dispose:()=>{for(let o of ce.keys())F({...b,type:"workspace-unsubscribe",id:x(T),payload:{subscriptionId:o}});ce.clear();for(let o of ee.keys())F({...b,type:"shells-unsubscribe",id:x(T),payload:{subscriptionId:o}});if(ee.clear(),H)ne(),H.release(),H=null;if(q=!0,W=null,u=null,G=null,w.clear(),K.clear(),fe)t.removeEventListener("keydown",he,!0);t.removeEventListener("message",v),t.removeEventListener("keydown",dt,!0),t.removeEventListener("pointerover",Ye),t.removeEventListener("pointermove",Ye),t.removeEventListener("pointerout",De),t.removeEventListener("focus",ot),t.removeEventListener("blur",wt);for(let o of ue.values())clearTimeout(o.timer),o.reject(new m("HOST_UNAVAILABLE","Host client was disposed."));ue.clear(),i.clear(),d.clear(),a.clear(),l.clear(),R.clear(),k.clear(),h.clear(),J.clear(),P.clear(),C.clear(),Q.clear(),z.clear(),ae.length=0}}};var tr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Ei=new Set(tr);var or=["none","agent","user"];var Ti=new Set(or);var ts=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],os=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],nr=(e,t)=>{t.style.colorScheme=e.mode;for(let[n,s]of ts)t.style.setProperty(n,e.tokens[s]);for(let[n,s,i]of os){let d=e.tokens[i]??"";t.style.setProperty(n,d),t.style.setProperty(s,d)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},Fo=(e,t)=>{if(nr(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var ns={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},te=(e,t)=>`var(--${e}, var(--oc-${ns[e]}, ${t}))`,Ke=te("surface-background","transparent"),Jt=te("surface-elevated","transparent"),Tt=te("surface-elevated-foreground","inherit"),ve=te("surface-foreground","inherit"),re=te("surface-muted-foreground","gray"),rs=te("surface-muted","transparent"),st=te("interactive-border","currentColor"),Re=te("interactive-hover","transparent"),it=te("interactive-active","transparent"),Bo=te("interactive-selection","transparent"),Wo=te("interactive-selection-foreground","inherit"),We=te("primary","currentColor"),Ko=te("primary-text","inherit"),jo=te("error-text","inherit"),ss=te("font-sans","inherit"),zo=te("font-mono","monospace"),ar=te("radius","9px"),Yo=`calc(${ar} - 2px)`,rr=`calc(${ar} - 4px)`,se=(e,t,n="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${n})`,sr=`background-image: linear-gradient(${Re}, ${Re});`,Jo=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,Qo="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",ir="box-shadow: var(--oc-sdk-lit);",qo=`inset 0 0.5px 0 0 ${se(ve,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,is=`
:root {
  --oc-sdk-edge: ${se(ve,16)};
  --oc-sdk-field-bg: ${Jt};
  --oc-sdk-raised-bg: ${Ke};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${se(ve,14)};
  --oc-sdk-field-bg: ${se(Ke,50,Jt)};
  --oc-sdk-raised-bg: ${Jt};
  --oc-sdk-field-lift: ${qo};
  --oc-sdk-raised-lift: ${qo};
  --oc-sdk-lit: ${qo};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Yt=(e)=>{let t=te(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${te(`${e}-text`,"inherit")}; }`},c=(e)=>`calc(${e}rem / 14)`,as=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${c(8)}; height: ${c(32)}; padding: 0 ${c(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${c(6)}; height: ${c(28)}; padding: 0 ${c(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${c(4)}; height: ${c(24)}; padding: 0 ${c(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${c(14)}; height: ${c(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${c(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${c(32)}; padding: 0 ${c(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${c(8)} ${c(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${c(34)}; padding-right: ${c(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${c(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${c(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${c(24)}; height: ${c(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${c(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${c(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${c(28)}; padding: 0 ${c(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${c(2)}; min-width: ${c(160)}; max-width: calc(100vw - ${c(16)}); max-height: min(${c(320)}, calc(100vh - ${c(16)})); overflow: auto; padding: ${c(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${c(2)} ${c(2)} ${c(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${c(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${c(8)}; width: 100%; padding: ${c(6)} ${c(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${c(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${c(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${c(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${c(14)}; height: ${c(14)}; margin-top: ${c(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${c(36)}; height: ${c(20)}; --oc-sdk-thumb-travel: ${c(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${c(2)}; left: ${c(2)}; width: ${c(16)}; height: ${c(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${c(2)}; padding: ${c(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${c(6)}; height: ${c(28)}; padding: 0 ${c(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${c(1)} ${c(6)}; font-size: ${c(11)}; font-weight: 500; line-height: ${c(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${c(8)}; width: 100%; padding: ${c(6)} ${c(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${c(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${c(16)} ${c(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${c(4)}; padding: ${c(40)} ${c(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${c(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${c(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${c(16)}; height: ${c(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${c(12)}; height: ${c(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${c(12)}; padding: ${c(8)} ${c(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${c(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${c(8)}; width: 100%; margin: ${c(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${c(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${c(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${c(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${c(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${c(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${c(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${c(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${c(36)}; height: ${c(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${c(44)}; }
  .oc-sdk-check { min-height: ${c(36)}; padding: ${c(8)} 0; }
}
`,cr=`${is}
.oc-sdk { color: ${ve}; font-family: ${ss}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${sr} }
.oc-sdk-mono { font-family: ${zo}; }
.oc-sdk-muted { color: ${re}; }
${Yt("success")}${Yt("warning")}${Yt("error")}${Yt("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${We}; --oc-sdk-tone-text: ${Ko}; }

.oc-sdk-btn { border-radius: ${Yo}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${rr}; }
.oc-sdk-btn[data-variant="default"] { color: ${Ko}; background: ${se(We,10,Ke)}; border-color: ${se(We,12)}; ${ir} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${se(We,16,Ke)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${se(We,22,Ke)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${rs}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${Re}, ${Re}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${it}, ${it}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Tt}; ${Qo} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${Re}, ${Re}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${it}, ${it}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${Re}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${it}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${te("status-error","red")}; color: ${jo}; background: ${se("var(--oc-sdk-tone)",7,Ke)}; border-color: ${se("var(--oc-sdk-tone)",12)}; ${ir} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${se("var(--oc-sdk-tone)",9,Ke)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${se("var(--oc-sdk-tone)",11,Ke)}; box-shadow: none; }

.oc-sdk-field-note { color: ${re}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${jo}; }
.oc-sdk-input { border-radius: ${Yo}; background: var(--oc-sdk-field-bg); color: ${Tt}; ${Jo("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${re}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${Re}, ${Re}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Jo(se(ve,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Jo(te("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${zo}; }

.oc-sdk-search-icon { color: ${re}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${We}; }
.oc-sdk-search-clear { border-radius: ${rr}; color: ${re}; }
.oc-sdk-search-clear:hover { background: ${Re}; color: ${ve}; }

.oc-sdk-trigger { border-radius: ${Yo}; background: var(--oc-sdk-raised-bg); color: ${Tt}; ${Qo} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${Re}, ${Re}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${it}, ${it}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${re}; }
.oc-sdk-trigger-chevron { color: ${re}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${Tt}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Jt}; background-clip: padding-box; color: ${Tt}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${Re}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Bo}; color: ${Wo}; }
.oc-sdk-option-check { color: ${ve}; }
.oc-sdk-option[data-destructive="true"] { color: ${jo}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${se(te("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${re}; }
.oc-sdk-popup-empty { color: ${re}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${st}; border-radius: 4px; color: ${ve}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${se(ve,60,st)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${st}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${Ke}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${We}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${sr} }
.oc-sdk-check-desc { color: ${re}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${se(ve,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${re}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${ve}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Wo}; background: ${Bo}; border-color: ${st}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Tt}; background: var(--oc-sdk-raised-bg); ${Qo} }
.oc-sdk-tab-count { color: ${re}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${se(ve,6)}; color: ${re}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${se("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${Re}; }
.oc-sdk-row[aria-selected="true"] { background: ${Bo}; color: ${Wo}; }
.oc-sdk-row-lead { font-family: ${zo}; color: ${re}; }
.oc-sdk-row-sub { color: ${re}; }
.oc-sdk-row-meta { color: ${re}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${re}; }

.oc-sdk-empty-body { color: ${re}; }

.oc-sdk-spinner { color: ${re}; }
.oc-sdk-spinner-ring { border-color: ${st}; border-top-color: ${We}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${se("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${re}; }

.oc-sdk-separator { color: ${re}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${se(st,40)}; }

.oc-sdk-progress-label { color: ${re}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${se(ve,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${We}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${te("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${te("success-text","inherit")}; }

.oc-sdk-text a { color: ${Ko}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${se(st,60)}; }
`,Oe=`
${po}
${as}
${cr}`;var lr=`/* Gauge 3 "Instrument": one flat face for the Work Status strip and the rail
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
`;var dr=`/* Gauge 3 "Instrument" tokens: the phase colours of the dial, the trace and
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
`;var ht={zh:{unit:"tok/s",now:"当前",toolRunning:"工具执行中",runningTool:"运行",compactingNow:"正在整理上下文",waitingPermission:"等授权",waitingQuestion:"等回答",connecting:"连接中",reconnecting:"重连中",noService:"需在 设置 → 扩展 里允许本地服务",noAccess:"需在 设置 → 扩展 里允许 Gauge 读取会话",unreachable:"连不上服务端事件流",measured:"实测",estimated:"估计",noReasoning:"无推理数据",lastReply:"上轮",lastStep:"上一步",engineSpeed:"引擎速度",tooShort:"时长不足，无法测速",ended:"已结束",failed:"上轮失败",sessionTotals:"会话用量",facts:"引擎与设备",took:"用时",mostly:"主要是",totalMemory:"总内存",askYou:"等你",read:"读取提示",wait:"等待",write:"生成",tool:"工具",speed:"平均速度",avg:"平均",firstWord:"首字",reading:"读取提示",compacting:"正在整理上下文",noReplyYet:"尚无回复",render:"渲染",queued:"排队",left:"剩余",model:"模型",cost:"已计费",tokens:"tokens",listValue:"按表价计",noPrice:"无公开价格",unpricedSteps:"无公开价格",olderNotPriced:"更早的步骤未计价",cacheHit:"缓存命中",clock30:"30秒",clock5:"5分钟",clock60:"1小时",clockAria:"生成速度时间轴，点按切换窗口",step:"单步",total:"累计",tree:"子代理",subagent:"子代理",engineHolds:"引擎载有",thisModel:"当前模型",ago:"前",memory:"内存",swap:"交换",pressure:"压力",normal:"正常",warning:"警告",critical:"严重"},en:{unit:"tok/s",now:"now",toolRunning:"running tool",runningTool:"Running",compactingNow:"Compacting",waitingPermission:"waiting for permission",waitingQuestion:"waiting for answer",connecting:"connecting",reconnecting:"reconnecting",noService:"Allow the local service in Settings → Extensions",noAccess:"Allow Gauge to read your sessions in Settings → Extensions",unreachable:"cannot reach the server stream",measured:"measured",estimated:"estimated",noReasoning:"no reasoning data",lastReply:"Last reply",lastStep:"Last step",engineSpeed:"Engine speed",tooShort:"too short to rate",ended:"ended",failed:"last turn failed",sessionTotals:"Session totals",facts:"Engine & machine",took:"Took",mostly:"Mostly",totalMemory:"Total",askYou:"waiting on you",read:"reading",wait:"waiting",write:"writing",tool:"tools",speed:"Average",avg:"avg",firstWord:"First word",reading:"reading prompt",compacting:"compacting",noReplyYet:"no reply yet",render:"render",queued:"queued",left:"left",model:"Model",cost:"Billed",tokens:"tokens",listValue:"At list price",noPrice:"no published price",unpricedSteps:"with no published price",olderNotPriced:"older steps not priced",cacheHit:"Cache hit",clock30:"30s",clock5:"5m",clock60:"1h",clockAria:"Generation clock. Tap to change the window",step:"step",total:"total",tree:"Subagents",subagent:"subagent",engineHolds:"Engine holds",thisModel:"this model",ago:"ago",memory:"Memory",swap:"Swap",pressure:"Pressure",normal:"normal",warning:"warning",critical:"critical"}};function ur(e,t=ht.en){if(!e||e.state==="open")return"";if(e.state==="retrying")return t.reconnecting;return e.state==="off"?t.unreachable:t.connecting}function en(e,t,n,s=160,i=0.4){let d=1-Math.exp(-Math.max(0,n)/s),a=e+(t-e)*d;return Math.abs(t-a)<i?t:a}function pr(){let e=new Map,t=null,n=null,s=null;return(i,d,a=!1)=>{if(!i.length)return e.clear(),t=n=s=null,[];let l=t===null?0:Math.min(200,Math.max(0,d-t)),R=new Map,k=s,h=i.map((J)=>{let P=Number.isFinite(J.v)?Math.min(1,Math.max(0,J.v)):0,C=e.get(J.t)??(n!==null&&J.t>n?k??P:P),Q=a?P:en(C,P,l,160,0.0001);return R.set(J.t,Q),k=Q,{t:J.t,v:Q}});return e=R,t=d,n=i.at(-1).t,s=h.at(-1).v,h}}function _r(e,t,n=100){let s=Math.max(1,...t);if(!Number.isFinite(e)||e<=0)return s;if(s>=e)return s;return e+(s-e)*(1-0.94**(Math.max(0,n)/100))}function Er(e,t="series"){let n=e[t];if(!n||!Array.isArray(n.v))return[];let s=t==="seriesWide"?1e4:t==="seriesLong"?1000:250,i=n.step>0?n.step:s,d=Array.isArray(n.d)&&n.d.length===n.v.length?n.d:null;return n.v.map((a,l)=>({t:n.t0+(d?d[l]:l*i),v:a}))}function fr(e){let t=Array.isArray(e)?e:[],n=t.length;if(n<2)return[];let s=[],i=[];for(let a=0;a<n-1;a+=1)s[a]=t[a+1].x-t[a].x,i[a]=(t[a+1].y-t[a].y)/s[a];let d=Array(n);d[0]=i[0],d[n-1]=i[n-2];for(let a=1;a<n-1;a+=1)d[a]=i[a-1]*i[a]<=0?0:(i[a-1]+i[a])/2;for(let a=0;a<n-1;a+=1)if(i[a]===0)d[a]=0,d[a+1]=0;else{let l=d[a]/i[a],R=d[a+1]/i[a],k=l*l+R*R;if(k>9){let h=3/Math.sqrt(k);d[a]=h*l*i[a],d[a+1]=h*R*i[a]}}return t.slice(0,-1).map((a,l)=>({c1x:a.x+s[l]/3,c1y:a.y+d[l]*s[l]/3,c2x:t[l+1].x-s[l]/3,c2y:t[l+1].y-d[l+1]*s[l]/3,x:t[l+1].x,y:t[l+1].y}))}var Ie=window.matchMedia("(prefers-reduced-motion: reduce)"),tn=(e)=>Boolean(e?.turn?.active||e?.status==="streaming"||e?.status==="tool");function to(e,t){return e?.state==="saved"&&e.endedAt>0&&t-e.endedAt>=60000?e.endedAt:null}var Es={width:92,height:54,cx:46,cy:48,radius:42,ticks:25,stroke:2},fs={width:270,height:150,cx:135,cy:138,radius:124,ticks:41,stroke:3};function It(e){let t=e.ownerDocument.createElement("i");t.style.position="absolute",t.style.width="0",t.style.height="0",t.style.visibility="hidden",e.append(t);let n=(i,d)=>{t.style.color=`var(${i}, ${d})`,t.style.color=`color-mix(in srgb, var(${i}, ${d}), transparent 0%)`;let a=getComputedStyle(t).color,l=(a.match(/-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi)||[]).map(Number);if(l.length<3)return[128,128,128,1];let R=a.startsWith("color(srgb ")?255:1;return[l[0]*R,l[1]*R,l[2]*R,l[3]??1]},s={write:n("--g-write","#62d0ff"),read:n("--g-read","#ffb547"),tool:n("--g-tool","#b48cff"),land:n("--g-land","#79e3a3"),render:n("--g-render","#ff8fc7"),tick:n("--g-tick","rgba(128,128,128,.12)"),peak:n("--g-peak","#f2f2f3"),bg:n("--oc-bg","#08090a"),muted:n("--oc-muted","#888"),warning:n("--oc-warning","#fb0"),error:n("--oc-error","#f66")};return t.remove(),s}var Se=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,Tr=(e)=>1-(1-e)**3;function Sr(e,t,n){let s=e.getContext("2d"),i=It(t),{width:d,height:a,cx:l,cy:R,radius:k,ticks:h,stroke:J}=n?fs:Es,P=Array.from({length:h},(y,E)=>{let v=E/(h-1),g=Math.PI+v*Math.PI,O=Math.cos(g),b=Math.sin(g),oe=k*(E%5===0||E===h-1?0.66:0.76);return{f:v,x1:l+O*oe,y1:R+b*oe,x2:l+O*k,y2:R+b*k}}),C="idle",Q=0,z=0,ae=0,W=50,u=50,w=0,K=0,G=1/0,j=0,fe=0,ue="";function ce(){let y=Math.min(2,window.devicePixelRatio||1),E=Math.round(d*y),v=Math.round(a*y);if(e.width!==E||e.height!==v)e.width=E,e.height=v;s.setTransform(y,0,0,y,0,0)}function ee(){if(!Number.isFinite(G))return 0;return G<0.32?Tr(G/0.32):G<0.95?1-Tr((G-0.32)/0.63):0}let q=()=>C==="writing"?z/Math.max(1,W):0,T=()=>(C==="tool"||C==="chase-read")&&!Ie.matches;function _(){return Math.abs(K)>0.001||Math.abs(q()-w)>0.001||Number.isFinite(G)||j>0||W!==u||T()}function A(y){ce(),s.clearRect(0,0,d,a);let E=w,v=i.write,g="v",O=null;if(C==="reading")E=Q,v=i.read;else if(C==="render")E=Q,v=i.render;else if(C==="chase-read")g="chase",v=i.read;else if(C==="tool")g="chase",v=i.tool;else if(C==="waiting")O=i.warning;else if(C==="failed")O=i.error;else if(C==="writing")E=Math.max(w,ee());else if(C==="dropped")E=0;if(n){let ne=C==="reading"||C==="render"?"100%":C==="writing"||C==="idle"?String(u):"";if(n.textContent!==ne)n.textContent=ne,n.parentElement.dataset.active=String(Boolean(ne))}let b=C==="idle"&&ae>0?Math.min(1,ae/Math.max(1,W)):0,oe=Ie.matches?5:y/1000*16%h;s.lineWidth=J,s.lineCap="round";for(let ne=0;ne<h;ne++){let{f:we,x1:he,y1:dt,x2:ze,y2:Ye}=P[ne],De=Se(i.tick,i.tick[3]);if(O)De=Se(O,0.35);else if(g==="chase"){let ot=(oe-ne+h)%h;if(ot<6)De=Se(v,Ie.matches?1:1-ot/6)}else if(E>0&&we<=E+0.001)De=Se(v,0.5+0.5*(we/Math.max(E,0.01))**2);else if(we<=b)De=Se(i.write,0.22);if(j>0&&we<=Math.max(E,b)+0.02)De=Se(i.land,0.35+0.65*j);s.strokeStyle=De,s.beginPath(),s.moveTo(he,dt),s.lineTo(ze,Ye),s.stroke()}let Ae=Math.PI+Math.max(-0.02,Math.min(1.03,w))*Math.PI;s.strokeStyle=Se(i.peak,1),s.beginPath(),s.moveTo(l,R),s.lineTo(l+Math.cos(Ae)*k*0.84,R+Math.sin(Ae)*k*0.84),s.stroke(),s.fillStyle=Se(i.bg,1),s.beginPath(),s.arc(l,R,J*2.4,0,7),s.fill(),s.stroke()}function U(y){let E=C;C=y.phase,Q=Number.isFinite(y.share)?Math.max(0,Math.min(1,y.share)):0,z=Number.isFinite(y.speed)?Math.max(0,y.speed):0,ae=Number.isFinite(y.lastSpeed)?Math.max(0,y.lastSpeed):0;let v=Math.max(50,y.peak||0,ae,C==="writing"?z:0);if(u=Math.ceil(v/50)*50,y.still||Ie.matches)W=u,w=q(),K=0,G=1/0,j=0;else{if(C==="writing"&&E!=="writing")G=0;if(C!=="writing")G=1/0}e.classList.toggle("dim",C==="dropped");let g=[C,Q.toFixed(3),ae,u,Ie.matches,e.width].join("|");if(g!==ue||_())ue=g,A(fe)}function D(){if(!Ie.matches)j=1}function pe(y,E){fe=E;let v=!1;if(W!==u){if(W+=(u-W)*Math.min(1,y*2.5),Math.abs(u-W)<=0.5)W=u;v=!0}let g=q();if(Ie.matches){if(w!==g||K!==0)w=g,K=0,v=!0}else if(Math.abs(K)>0.001||Math.abs(g-w)>0.001)K+=((g-w)*95-K*10)*y,w+=K*y,v=!0;else if(w!==g||K!==0)w=g,K=0,v=!0;if(Number.isFinite(G)){if(G+=y,G>=0.95)G=1/0;v=!0}if(j>0)j=Math.max(0,j-y*1.2),v=!0;if(T())v=!0;if(v)A(E);return v}function H(){C="idle",Q=z=ae=0,w=K=0,G=1/0,j=0,W=u=50,ue="",e.classList.remove("dim"),A(fe)}function me(){i=It(t),ue="",A(fe)}function F(){G=1/0,j=0,W=u,w=q(),K=0,ue="",A(fe)}return e.__gaugeDial=()=>({phase:C,pos:w,vel:K,target:q(),ceiling:W,ig:Number.isFinite(G)?G:null,env:ee(),lit:C==="writing"?Math.max(w,ee()):null}),{set:U,frame:pe,busy:_,land:D,reset:H,retheme:me,still:F}}var Pe=30,Ts=3,Mt=2;function hr(e,t,n){let s=e.querySelector("canvas"),i=s.getContext("2d"),d=e.querySelector(".win"),a=It(n),l=pr(),R=[30,300,3600],k=R[0],h=null,J=[],P=1,C=0,Q=0,z=null,ae,W="idle",u="",w=!1,K=()=>W==="reading"||W==="chase-read"?a.read:W==="tool"?a.tool:W==="render"?a.render:a.write;function G(){let A=Math.min(2,window.devicePixelRatio||1),U=Math.max(1,s.getBoundingClientRect().width),D=Math.round(U*A),pe=Math.round(Pe*A);if(s.width!==D||s.height!==pe)s.width=D,s.height=pe;return i.setTransform(A,0,0,A,0,0),U}function j(A){i.moveTo(A[0].x,A[0].y);for(let U of fr(A))i.bezierCurveTo(U.c1x,U.c1y,U.c2x,U.c2y,U.x,U.y)}function fe(A,U,D,pe,H,me,F){i.clearRect(0,0,A,Pe);for(let[O,b]of me??[]){if(b<=U||O>=U+D)continue;let oe=(Math.max(U,O)-U)*A/D,Ae=(Math.min(U+D,b)-U)*A/D,ne=Math.max(2,Ae-oe);if(i.fillStyle=Se(a.read,0.7),i.beginPath(),i.roundRect)i.roundRect(oe,Pe-2,ne,2,1);else i.rect(oe,Pe-2,ne,2);i.fill()}if(F||pe.length<2){i.beginPath(),i.moveTo(0,Pe-Mt),i.lineTo(A,Pe-Mt),i.strokeStyle=F?Se(a.muted,0.8):Se(K(),0.45),i.lineWidth=1.4,i.lineCap="round",i.stroke();return}let y=H.map((O)=>({x:(O.t-U)*A/D,y:Pe-Mt-Math.min(1,Math.max(0,O.v))*(Pe-Ts-Mt)}));if(pe.at(-1).v===0)y.at(-1).y=Pe-Mt;let E=K(),v=i.createLinearGradient(0,0,0,Pe);v.addColorStop(0,Se(E,0.3)),v.addColorStop(1,Se(E,0)),i.beginPath(),j(y),i.lineTo(y.at(-1).x,Pe),i.lineTo(y[0].x,Pe),i.closePath(),i.fillStyle=v,i.fill();let g=i.createLinearGradient(0,0,A,0);g.addColorStop(0,Se(E,0.25)),g.addColorStop(1,Se(E,1)),i.beginPath(),j(y),i.strokeStyle=F?Se(a.muted,0.8):g,i.lineWidth=1.4,i.lineJoin="round",i.lineCap="round",i.stroke()}let ue=()=>z===null&&!Ie.matches&&(h?.status==="streaming"||Boolean(h?.turn?.active));function ce(A,U=!1){if(!h||e.disabled)return;let D=ue(),pe=h.status==="streaming"&&k===30?30:200;if(D&&!U&&A-Q<pe)return;let H=!D&&w;w=D;let me=D?Math.min(1500,Math.max(0,A-C)):0,F=k*1000,y=J.at(-1)?.t,E=z!==null?z:D?h.generatedAt+me:y&&h.generatedAt-y<F?y:h.generatedAt,v=E-F,g=G(),O=J.filter((he)=>he.t>=v&&he.t<=E),b=Math.max(1,...O.map((he)=>he.v));P=D?_r(P,[b],Math.min(200,A-Q)):b,Q=A;let oe=l(O.map((he)=>({t:he.t,v:he.v/P})),A,!D),Ae=!O.some((he)=>he.v>0),ne=h.gauge?.bands,we=[k,z??"",s.width,s.height,W,Ae,O.length,O[0]?.t??0,O.at(-1)?.t??0,O.at(-1)?.v??0,Math.round(P*10),ne?.length??0,ne?.at(-1)?.[1]??0].join("|");if(!U&&!D&&!H&&we===u)return;u=we,fe(g,v,F,O,oe,ne,Ae)}function ee(A,U,D,pe=!1){let H=performance.now();if(D)W=D;if(h!==A)C=H;h=A,ae=U,z=A?to(A.recording,A.generatedAt):null;let me=k===3600&&A?.seriesWide?.v?.length?"seriesWide":k>30?"seriesLong":"series";J=A?Er(A,A[me]?.v?.length?me:"series"):[];let F=k===30?ae.clock30:k===300?ae.clock5:ae.clock60;d.textContent=z===null?F:`${F} · ${ae.ended}`,e.setAttribute("aria-label",`${ae.clockAria}: ${d.textContent}`),e.title=z===null?d.textContent:`${d.textContent} · ${new Date(z).toLocaleString()}`,ce(H,pe)}function q(){k=R[0],P=1,h=null,W="idle",u="",w=!1,l([],0),i.clearRect(0,0,s.width,s.height)}function T(){a=It(n),u="",ce(performance.now(),!0)}e.addEventListener("click",()=>{k=R[(R.indexOf(k)+1)%R.length],P=1,l([],0),ee(h,ae,void 0,!0),t?.()});function _(){return ue()}return{update:ee,paint:ce,reset:q,retheme:T,animating:_,get seconds(){return k}}}var ie=(e,t,n)=>{let s=document.createElement(e);if(t)s.className=t;if(n!==void 0)s.textContent=n;return s};function kt(e){let t=Number(e)||0;if(t>=1e9)return`${(t/1e9).toFixed(t>=10000000000?0:1)}B`;if(t>=1e6)return`${(t/1e6).toFixed(t>=1e8?0:1)}M`;if(t>=1e4){let n=Math.round(t/1000);return n>=1000?`${(t/1e6).toFixed(1)}M`:`${n}k`}if(t>=1000)return`${(t/1000).toFixed(1)}k`;return String(Math.round(t))}function at(e,t=0){let s=((Number(e)||0)*100).toFixed(t);if(t>0)s=s.replace(/\.?0+$/,"");return`${s}%`}function mr(e){let t=Number(e)||0;if(t<=0)return"—";if(t<1000)return`${Math.round(t)} ms`;return`${(t/1000).toFixed(t<1e4?1:0)} s`}function on(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`$${e.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}`;return`$${e.toFixed(Math.abs(e)>=10?2:4)}`}function Ar(e){let t=Number(e);if(!Number.isFinite(t)||t<1000)return"";let n=Math.floor(t/1000);if(n<60)return`${n}s`;let s=Math.floor(n/60);if(s<60)return`${s}m ${String(n%60).padStart(2,"0")}s`;return`${Math.floor(s/60)}h ${String(s%60).padStart(2,"0")}m`}var gr=`.totals-grid {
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
`;var Or=[{key:"input",label:"In",share:"prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included, and their share of the prompt"},{key:"output",label:"Out",share:"generated",hint:"tokens written in the answers, subagents included, and their share of the generated tokens"},{key:"reasoning",label:"Think",share:"generated",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}];function Rr(e){let t=e.getRootNode();(t.head??t).append(ie("style","",gr));let n=new Map;e.textContent="";for(let s of Or){let i=ie("div",["cell",s.top?"cell-top":""].filter(Boolean).join(" ")),d=ie("span","cell-label",s.label),a=ie("span","cell-value","0"),l=ie("i","cell-share","");a.append(l),i.append(d,a),i.title=s.hint,e.append(i),n.set(s.key,{value:a,share:l})}return n}function xr(e,t){let n=t.totals??{},s=n.prompt||0,i=n.generated||0;for(let d of Or){let a=e.get(d.key);if(!a)continue;if(!t.totals){a.value.firstChild.textContent="—",a.share.textContent="";continue}let l=n[d.key]??0;if(d.key==="ttft"){a.value.firstChild.textContent=t.live?.ttftMs>0?mr(t.live.ttftMs):"—",a.share.textContent="";continue}if(d.key==="cacheHitRate"){a.value.firstChild.textContent=s>0?at(l,2):"—",a.share.textContent="";continue}if(a.value.firstChild.textContent=kt(l),d.key==="cacheRead"){a.share.textContent=n.cacheWrite>0?`write ${kt(n.cacheWrite)}`:"";continue}let R=d.share==="prompt"?s:d.share==="generated"?i:0;a.share.textContent=R>0?at(l/R,1):""}}var br=24;function Mr(e){let t=Number(e?.total)||0,n=Number(e?.cache)||0,s=Number(e?.processed)||0,i=Number(e?.timeMs)||0,d=t-n;if(!(d>0))return{share:1,leftMs:null};let a=Math.min(d,Math.max(0,s-n)),l=a/d,R=a>0&&i>0&&l<1?(d-a)*i/a:null;return{share:l,leftMs:R}}var Ir=(e,t)=>t?`${e} · ${t}`:e,hs=(e)=>e.length>br?`${e.slice(0,br-1)}…`:e;function nn(e,t){if(!e)return null;let n=Ar(e.ms);if(e.kind==="compaction")return Ir(t.compactingNow,n);if(e.kind==="tool"){let s=typeof e.name==="string"&&e.name?hs(e.name):"";return Ir(s?`${t.runningTool} ${s}`:t.toolRunning,n)}return null}var kr=(e)=>{let t=e.trim();if(!t)return"";let s=(t.split(":")[0]??"").toLowerCase();return s.endsWith("-gguf")?s.slice(0,-5):s},yr=(e,t)=>{let n=kr(e),s=kr(t);if(!n||!s)return!1;if(n===s)return!0;return n.endsWith(`/${s}`)||s.endsWith(`/${n}`)};var yt=["read","wait","write","tool"],tt=(e,t)=>t==="read"?e.readMs:t==="wait"?e.waitMs:t==="write"?e.writeMs:e.toolMs,Cr=(e)=>{let t=null;for(let n of yt)if(tt(e,n)>0&&(t===null||tt(e,n)>tt(e,t)))t=n;return t},Ur=(e)=>{let t=e;if(!t||typeof t!=="object")return null;if(![t.totalMs,t.readMs,t.waitMs,t.writeMs,t.toolMs].every((i)=>typeof i==="number"&&Number.isFinite(i)&&i>=0))return null;let s=t;if(s.totalMs<=0||Math.abs(s.readMs+s.waitMs+s.writeMs+s.toolMs-s.totalMs)>1)return null;return s};var Ge="—",ct=(e)=>Number.isFinite(e)?e===0?"0":e.toFixed(e>=100?0:1):Ge,rn=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:Ge,oo=(e)=>`${100*Math.max(0,Math.min(1,e||0))}%`,lt=(e)=>{if(!Number.isFinite(e))return Ge;let t=Math.round(e/1000);if(t<60)return`${e<1e4?(e/1000).toFixed(1):t}s`;if(t<3600)return`${Math.floor(t/60)}m${t%60?` ${t%60}s`:""}`;return`${Math.floor(t/3600)}h ${t%3600/60}m`},Ee=(e,t)=>{if(e.textContent!==t)e.textContent=t};function vr(e,{onWindow:t,totals:n=!1,expandedClock:s}={}){if(s)e.dataset.dial="large";let i=e.attachShadow({mode:"open"}),d=ie("div");d.id="root",d.innerHTML=`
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
    <div class="fold"><div class="fold-in"><div class="rows" id="facts" role="group"></div></div></div>`,i.append(ie("style","",`${dr}
${lr}`),d);let a=(p)=>d.querySelector(p),l=a(".hero"),R=a(".value"),k=a(".unit"),h=a(".state"),J=a(".sparkrow"),P=a(".receipt"),C=a(".fold"),Q=Sr(a(".dial"),d,a(".dial-limit")),z=hr(J,t,d),ae=a(".rows"),W=new Map,u=ht.en,w=!1,K=null,G=!0,j=null,fe="",ue="",ce=null,ee=null,q=null,T=null,_=null,A=0,U=null,D=!1,pe=null,H=()=>!G&&!document.hidden&&!Ie.matches;function me(p=!1){let N=document.documentElement?.dataset?.ocTheme??"";if(!p&&(e.dataset.ocTheme??"")===N)return;e.dataset.ocTheme=N,Q.retheme(),z.retheme()}new MutationObserver(()=>me()).observe(document.documentElement,{attributes:!0,attributeFilter:["data-oc-theme"]});function F(){let p=j?.gauge?.mac,N=p?.pressure==="warning"||p?.pressure==="critical",Z=0,L=w;l.setAttribute("aria-expanded",String(w));for(let[V,le]of W){let de=w;if(V==="memory"){if(de=j?.gauge?.macSupported!==!1&&(w||N),de&&!w)L=!0}if(V==="tree")de=w&&j?.subagents?.running>0;if(!de&&K===V)K=null;let ke=de&&K===V;if(le.row.hidden=!de,le.row.inert=!de,de)le.row.style.setProperty("--i",String(Z++));le.row.classList.toggle("open",ke),le.button.setAttribute("aria-expanded",String(ke)),le.detail.inert=!ke}d.dataset.fold=L?"open":"closed"}l.addEventListener("click",()=>{if(w=!w,!w)K=null;F()});function y(p){let N=ie("div","row");N.dataset.fact=p,N.innerHTML=`<button type="button" class="line" aria-expanded="false" aria-controls="detail-${p}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${p}"></div></div>`;let Z=N.querySelector("button"),L={row:N,button:Z,label:N.querySelector(".k"),value:N.querySelector(".v"),detail:N.querySelector(".in")};return Z.addEventListener("click",()=>{K=K===p?null:p,F()}),W.set(p,L),ae.append(N),L}function E(p){let N=ie("div","item"),Z=ie("span","k"),L=ie("span","v");return N.append(Z,L),p.append(N),(V,le,de=!1)=>{N.hidden=de,Ee(Z,u[V]),Ee(L,le)}}function v(p,N){let Z=ie("div","meters"),L=Array.from({length:N},()=>{let V=ie("div","meter"),le=ie("i","fill");return V.append(le),Z.append(V),le});return p.append(Z),L}let g=y("reply"),O=y("tree"),b=y("model"),oe=y("memory"),Ae=ie("div","segs"),ne=ie("div","sub"),we=yt.map((p)=>ie("i",`seg ${p}`));Ae.append(...we),g.detail.append(Ae,ne);let he=E(g.detail),dt=E(g.detail),ze=E(g.detail),Ye=E(g.detail),De=E(b.detail),ot=E(b.detail),wt=E(b.detail),[Me,At]=v(b.detail,2),ao=E(b.detail),nt=ie("div","sub id");b.detail.append(nt);let Ne=n?ie("div","totals-grid"):null;if(Ne)Ne.setAttribute("role","group"),C.after(Ne);let Nt=Ne&&Rr(Ne),[o]=v(oe.detail,1),r=E(oe.detail),S=E(oe.detail),f=E(oe.detail),X="";function B(p,N){let Z=p?.gauge,L=Z?.lastTurn,V=Ur(L?.split),le=tn(p),de=L?.askMs>=1000?L.askMs:0,ke=V?Cr(V):null,Le=de>0&&(!ke||de>tt(V,ke));Ee(g.label,u.took),Ee(g.value,V?lt(V.totalMs+(Le?de:0)):Ge);let $e=yt.filter((Ue)=>V&&tt(V,Ue)>=50).map((Ue)=>`${lt(tt(V,Ue))} ${u[Ue]}`);if(de)$e.push(`${lt(de)} ${u.askYou}`);Ee(ne,$e.join(" · ")),Ae.hidden=!V,we.forEach((Ue,uo)=>{Ue.style.width=oo(V?tt(V,yt[uo])/V.totalMs:0)});let Xe=!N&&!le&&L?.endedAt&&L.endedAt!==pe&&D;if(Xe)Q.land();if(Xe&&H())q?.cancel(),q=Ae.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});let Qe=V?[`${u.took} <b>${lt(V.totalMs+(Le?de:0))}</b>`,Number.isFinite(L?.tokensPerSecond)?`<b>${ct(L.tokensPerSecond)}</b> ${u.unit} ${u.avg}`:"",Number.isSafeInteger(L?.tokens)&&L.tokens>0?`<b>${L.tokens}</b> ${u.tokens}`:""].filter(Boolean).join(" · "):"";if(Qe&&!le){if(P.dataset.body!==Qe)P.dataset.body=Qe,P.innerHTML=Qe;if(P.hidden){if(P.hidden=!1,!G&&Xe&&H())P.classList.remove("on"),P.offsetWidth,P.classList.add("on")}}else if(!P.hidden)P.hidden=!0,P.classList.remove("on"),P.dataset.body="";pe=L?.endedAt,D=le,he("mostly",Le?u.askYou:ke?u[ke]:Ge);let qe=L?.tokensPerSecond;dt("speed",Number.isFinite(qe)?`${ct(qe)} ${u.unit} · ${L.source==="estimate"?u.estimated:u.measured}`:Ge),ze("firstWord",lt(le?p.live?.ttftMs:L?.ttftMs??p?.live?.ttftMs));let Ve=Z?.engineTps,Ze=p?.live?.lastStep?.tps;Ye(Ve>0?"engineSpeed":"lastStep",`${ct(Ve>0?Ve:Ze)} ${u.unit}`,!(Ve>0||Ze>0));let Fe=Z?.chatModel,He=Z?.model,_e=p?.cost;Ee(b.label,u.model),Ee(b.value,Fe?.name||Ge),Ee(nt,Fe?.id||"");let Be=[Fe&&He&&yr(Fe.id,He.id)?u.thisModel:He?.name,He?.quant].filter(Boolean).join(" · ");b.button.title=[Fe?.id,He&&`${u.engineHolds}: ${Be}`].filter(Boolean).join(" · "),ao("engineHolds",Be||Ge),De("cost",on(_e?.billed?.total));let gt=_e?.mode==="api"&&Number.isFinite(_e.total)&&(_e.coverage>0||!_e.lowerBound);ot("listValue",gt?`${_e.lowerBound?"≥ ":""}${on(_e.total)}`:p?.totals?.steps?u.noPrice:Ge);let ye=p?.live?.lastStep,pt=ye&&ye.total-ye.tokens+ye.cacheRead+ye.cacheWrite,Ot=pt>0?ye.cacheRead/pt:null,_t=p?.totals?.prompt>0?p.totals.cacheHitRate:null;if(wt("cacheHit",_t===null?Ge:`${Ot===null?Ge:at(Ot,1)} ${u.step} · ${at(_t,1)} ${u.total}`),Me.style.width=oo(Ot),At.style.width=oo(_t),Ne){if(Ne.hidden=!p?.totals,!Ne.hidden)xr(Nt,p)}let Ce=Z?.mac;Ee(oe.label,u.memory);let et=["warning","critical"].includes(Ce?.pressure);Ee(oe.value,`${rn(Ce?.usedBytes)}${et?` · ${u[Ce.pressure]}`:""}`),oe.row.classList.toggle("warning",Ce?.pressure==="warning"),oe.row.classList.toggle("critical",Ce?.pressure==="critical"),r("totalMemory",rn(Ce?.totalBytes)),S("swap",rn(Ce?.swapUsedBytes)),f("pressure",u[Ce?.pressure]??Ge),o.style.width=oo(Ce?.totalBytes>0?Ce.usedBytes/Ce.totalBytes:0);let co=p?.subagents?.active??[];Ee(O.label,u.tree),Ee(O.value,String(p?.subagents?.running??0));let lo=co.map((Ue,uo)=>[Ue.title||`${u.subagent} ${uo+1}`,`${ct(Ue.tps)} ${u.unit}`,Number.isFinite(Ue.generated)&&`${kt(Ue.generated)} ${u.tokens}`].filter(Boolean).join(" · "));if(p?.subagents?.running>co.length)lo.push(`+${p.subagents.running-co.length}`);let _n=JSON.stringify(lo);if(_n!==X)X=_n,O.detail.replaceChildren(...lo.map((Ue)=>ie("div","sub",Ue)));return F(),Boolean(Xe)}function Y(p,N,Z){return H()?p.animate([{opacity:N},{opacity:Z}],{duration:200,easing:"ease-out"}):null}function Je(p,N){if(h.title=N||"",N)h.hidden=!1,h.removeAttribute("aria-hidden"),Ee(h,N);if(ue===p&&(N&&ce===h||!N&&!ce))return;let Z=ce;if(ue=p,ee?.cancel(),ee=null,!N){if(ce=null,Z===h&&H())h.setAttribute("aria-hidden","true"),ee=Y(h,1,0),ee.onfinish=()=>{if(!ce)h.hidden=!0,Ee(h,""),ee=null};else h.hidden=!0,Ee(h,"");return}if(ce=h,H())ee=Y(h,0,1)}function ge(p){if(U=null,document.hidden)return;let N=Math.min(0.05,Math.max(0,(p-A)/1000));if(T!==_)T=H()?en(T,_,Math.min(250,p-A),140,0.05):_,Ee(R,ct(T));let Z=Q.frame(N,p);if(A=p,z.paint(p),H()&&(Z||T!==_||!J.hidden&&!J.disabled&&ln()))U=requestAnimationFrame(ge)}let cn=0,ln=()=>performance.now()<cn;function ut(p,N=""){j=p,fe=N;let Z=Boolean(to(p?.recording,p?.generatedAt)),L=p?.status,V=p?.gauge,le=p?.live?.lastStep,de=L==="idle",ke=L?.startsWith("waiting-"),Le=!ke&&V?.prompt?.total>0?V.prompt:null,$e=de&&!Le?V?.render:null,Xe=p?.doing??null,Qe=!ke&&Xe?.kind==="compaction",qe=Le?Mr(Le):null,Ve=V?.engineTps??le?.tps,Ze=ur(p?.stream,u),Fe=V?.lastTurn?.tokensPerSecond,He=!tn(p)&&!Le&&!Qe&&!Ze&&Number.isFinite(Fe),_e=L,Te="",Be=null;if(!p)_e="notice",Te=N||u.connecting;else if(Ze&&!Le&&!$e)_e="connection",Te=Ze;else if(ke)Te=L==="waiting-question"?u.waitingQuestion:u.waitingPermission;else if(Qe)_e="compaction",Te=nn(Xe,u),Be=qe?qe.share:null;else if(Le){if(_e=Le.kind,Be=qe.share,Te=`${_e==="compaction"?u.compacting:u.reading} ${at(Be)}`,qe.leftMs!==null)Te+=` · ${lt(qe.leftMs)} ${u.left}`}else if(Xe?.kind==="tool")_e="tool",Te=nn(Xe,u);else if(L==="tool")Te=u.toolRunning;else if(L==="failed")Te=u.failed;else if($e){_e="render";let et=$e.step;if(et?.max>0)Be=et.value/et.max;Te=[et?`${u.render} ${et.value} / ${et.max}`:u.render,$e.state!=="queued"&&$e.startedAt&&lt(p.generatedAt-$e.startedAt),$e.queued>0&&`${$e.queued} ${u.queued}`].filter(Boolean).join(" · ")}else if(de&&He)Te=le&&!Number.isFinite(Ve)?u.tooShort:u.lastReply;else if(L==="streaming"&&Number.isFinite(p?.live?.tps)&&p.live.tps>0)Te=u.write;else if(Number.isFinite(Ve)){if(!s?.open)Te=`${u.lastStep} ${ct(Ve)} ${u.unit}`}else if(de)if(le)Te=u.tooShort;else Te=V?.lastTurn||p.totals?.steps?u.lastReply:u.noReplyYet;Je(_e,Te);let gt=!p?"idle":Ze?"dropped":ke?"waiting":Qe?Be!==null?"reading":"chase-read":Le?"reading":_e==="tool"?"tool":L==="failed"?"failed":_e==="render"?"render":L==="streaming"?"writing":"idle",ye=gt==="writing",pt=!Ze&&Number.isFinite(p?.live?.tps)?Math.max(0,p.live.tps):null;if(_=He?Fe:ye||pt===null?pt:0,!ye||!H()||T===null||_===null)T=_;Ee(R,ct(T)),Ee(k,`${u.unit}${He?` ${u.avg}`:ye?` ${u.now}`:""}`),k.hidden=_===null,R.classList.toggle("stale",!ye||!(_>0)),Q.set({phase:gt,share:Be,speed:ye?pt:0,peak:p?.rates?.peak,lastSpeed:He?Fe:Ve,still:G||Z});let Ot=p&&(p.series?.v?.length||le||V?.lastTurn||ye),_t=Boolean(Ot)&&!s?.open;J.hidden=!_t,J.disabled=!_t,z.update(p,u,gt);let Ce=B(p,Z);if(p&&G)d.getBoundingClientRect(),d.removeAttribute("data-still"),G=!1;return cn=p?.series?.v?.length&&z.animating()?performance.now()+1500:0,dn(),Ce}function dn(){if(U!==null||!H())return;if(_===T&&!Q.busy()&&(J.hidden||J.disabled||!ln()))return;A=performance.now(),U=requestAnimationFrame(ge)}document.addEventListener("visibilitychange",()=>{if(!document.hidden)dn()});function un(){if(U!==null)cancelAnimationFrame(U);U=null,G=!0,d.setAttribute("data-still","");for(let p of[ee,q])p?.cancel();ee=q=null,K=ce=pe=_=T=null,ue="",w=D=!1,P.hidden=!0,P.classList.remove("on"),P.dataset.body="",Q.reset(),z.reset(),ut(null)}function Gr(p){u=p.locale?.toLowerCase().startsWith("zh")?ht.zh:ht.en,e.lang=u===ht.zh?"zh":"en",e.dataset.pointer=p.device?.pointer??"",l.title=u.facts,ae.setAttribute("aria-label",u.facts),Ne?.setAttribute("aria-label",u.sessionTotals),me(!0),ut(j,fe)}Ie.addEventListener("change",()=>{if(Ie.matches){for(let p of[ee,q])p?.cancel();ee=null,h.hidden=ce!==h,Q.still()}ut(j,fe)});let pn=-1;return new ResizeObserver(()=>{if(e.clientWidth===pn)return;pn=e.clientWidth,requestAnimationFrame(()=>ut(j,fe))}).observe(e),s?.addEventListener("toggle",()=>ut(j,fe)),me(),un(),{render:ut,reset:un,configure:Gr,get seconds(){return z.seconds}}}var io=Vo(),so=document.querySelector("#root"),mt=vr(so,{totals:!0,onWindow:an}),vt=null,sn="",Ct=0,wr,Ut=0,no=0,ro=!1,Nr="Open a chat to read its usage.";new ResizeObserver(()=>{let e=Math.max(24,Math.ceil(so.getBoundingClientRect().height)+2);if(!ro||e===no)return;no=e,io.setHeight(e).catch(()=>{if(e===no)no=0})}).observe(so);async function Lr(e){if(e!==Ct||!vt||document.hidden)return;try{let t=await io.serviceRequest({method:"GET",path:"/state",query:{session:vt,model:sn,surface:"status",window:String(mt.seconds)}});if(e!==Ct)return;let n=JSON.parse(t.body);if(!n.ok)throw Error(n.error||"Gauge cannot read this session.");mt.render(n),Ut=0}catch(t){if(e!==Ct)return;Ut++;let n=t instanceof m&&["NO_SERVICE","NOT_GRANTED","DISABLED"].includes(t.code);mt.render(null,n?"Allow the local service in Settings → Extensions.":t.message||"Gauge could not read this session.")}if(e===Ct)wr=setTimeout(()=>void Lr(e),Ut?Math.min(5000,500*2**Ut):500)}function an(){clearTimeout(wr),Lr(++Ct)}function Pr(e){let t=e?.id??null,n=typeof e?.model==="string"?e.model:"";if(vt===t&&n===sn&&ro)return;if(!ro||vt!==t)mt.reset(),Ut=0;if(ro=!0,vt=t,sn=n,!t)mt.render(null,Nr);an()}io.onReady((e)=>{Fo(e,document.documentElement),mt.configure(e),Nr=so.lang==="zh"?"打开会话以查看用量。":"Open a chat to read its usage.",Pr(e.session)});io.onSession(Pr);document.addEventListener("visibilitychange",an);})();
