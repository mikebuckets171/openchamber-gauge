(()=>{var I="openchamber.sdk",M=1;var ao=`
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
`;function ln(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(s)=>{let a=s.target===e?t:s.target;if(!(a instanceof Element))return;if(!a.hasAttribute("data-oc-scrolling"))a.setAttribute("data-oc-scrolling","");let l=n.get(a);if(l!==void 0)clearTimeout(l);n.set(a,setTimeout(()=>{n.delete(a),a.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var vr=`(${ln.toString()})(document);`;var co=128,lo=65536;var Ut=128;var vt=65536;var uo=8000,po=192000,_o=120000;var dn=(e)=>{let t=[],n=0,s=0;return{push:(a)=>{t.push(a),s+=a.length;while(s-n>e&&t.length>1){let l=t.shift();s-=l?.length??0,n=0}},pull:(a)=>{let l=0;while(l<a.length&&t.length>0){let i=t[0],d=Math.min(a.length-l,i.length-n);if(a.set(i.subarray(n,n+d),l),l+=d,n+=d,n>=i.length)t.shift(),s-=i.length,n=0}a.fill(0,l)},clear:()=>{t.length=0,n=0,s=0},get size(){return s-n}}};var En=/^[a-z][a-z0-9-]{0,39}$/;var un=(e)=>Object(e)===e&&!Array.isArray(e),Eo=(e,t)=>Object.keys(e).every((n)=>t.includes(n)),pn=(e)=>String(e)===e&&e.length>=1&&e.length<=60,_n=(e)=>String(e)===e&&e.length>=1&&e.length<=80,fn=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let n of e){if(!un(n)||!En.test(n.id)||!pn(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(t.has(n.id))return!1;if(t.add(n.id),n.kind==="button"){if(!Eo(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!Eo(n,["kind","id","label","value","options","disabled"]))return!1;if(!_n(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let s=new Set;for(let a of n.options){if(!un(a)||!Eo(a,["value","label"])||!_n(a.value)||!pn(a.label)||s.has(a.value))return!1;s.add(a.value)}if(!s.has(n.value))return!1}return!0};var Tn=["{id}","{segment}","{segments+}"];var Rs=new Set(Tn);var Sn=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var ks=new Set(Sn);var Nt=20000000,wt=256;var fo=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,hn=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==t.bytes[n])return!1;return!0};var mn=/^[A-Za-z0-9_-]{1,80}$/;var An=["left","right","top","bottom"];var On=(e,t=0,n={remaining:16000})=>{if(--n.remaining<0||t>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let a of s)if(!On(a,t+1,n))return!1;return!0},To=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(To);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(To)}return String(e)===e||Number.isFinite(e)},So=(e)=>{try{if(String(e.id)!==e.id||!mn.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!An.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!On(e.data)||!To(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var gn=/^[0-9a-f]{7,64}$/i,Rn=(e)=>gn.test(e),ho=255,xn=(e,t,n)=>({openSurface:(s,a)=>e({channel:I,v:M,type:"open-surface",id:t(),payload:a===void 0?{surfaceId:s}:{surfaceId:s,options:a}}),openCommit:(s)=>Rn(s)?e({channel:I,v:M,type:"open-commit",id:t(),payload:{sha:s}}):n("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:s})=>{let a=s.trim();if(!a||a.length>ho)return n(`Base must contain 1 to ${ho} characters.`);return e({channel:I,v:M,type:"open-walkthrough",id:t(),payload:{base:a}})}});var Ao=2000;var In=["file","directory","other","missing"],Oo=(e)=>Boolean(e&&"sessionId"in e),go=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Lt=500,Pt=32000,Mn=16000,kn=128,yn=200,Gt=2000,Cn=16000,Un=80,vn=200,Nn=16000;var wn=2000;var Ro=20000,Dt=1024,$t=2000000;var Xt=64000,Ht=8000,xo=4000;var bo=960000;var Ln=999,Pn=1e4,mt=500,Gn=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Dn=["stopped","starting","ready","failed"],Vr=new Set(Gn),$n=(e)=>Vr.has(e),Xn=(e)=>e&&$n(e)?e:"HOST_REJECTED",at=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(at);if(Object(e)===e)return Object.values(e).every(at);return!1},Hn=(e)=>at(e)&&JSON.stringify(e).length<=Nn,bn=(e)=>e?.trim().slice(0,vn)??"",qe=(e)=>{let t=e.id.trim().slice(0,kn),n=e.title.trim().slice(0,yn),s=e.url.trim().slice(0,Gt),a=e.text?.trim().slice(0,Cn),l=e.author?.trim().slice(0,Un),i=e.kind==="pull"?"pull":"issue",d={providerId:e.providerId.trim(),id:t,title:n||t,url:s,kind:i};if(a)d.text=a;if(l)d.author=l;if(i==="pull"){let k=bn(e.branches?.head),y=bn(e.branches?.base);if(k&&y)d.branches={head:k,base:y}}if(Hn(e.data))d.data=e.data;return d},Io=(e)=>{let t=qe(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},Mo=(e)=>{let t={text:e.text.trim().slice(0,Mn)};if(e.send)t.send=!0;return t},ko=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(Ln,Math.max(0,Math.round(e)))},yo=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Pn,Math.max(0,Math.ceil(e)))};var ct=(e)=>e.length>0&&e.length<=Dt&&!e.includes("\x00")&&!e.includes("\\");var Vt=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>wn)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},Fr=new Set(Dn),Co=(e)=>Boolean(e&&"status"in e&&Fr.has(String(e.status))&&!("body"in e)),Ft=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Uo=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),vo=(e)=>Boolean(e&&"written"in e&&e.written===!0),No=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Br=new Set(In),wo=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Br.has(String(e.kind))&&Number.isFinite(e.size)),Lo=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Wr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),Kr=(e)=>Object(e)===e?e:null,mo=(e)=>String(e)===e&&e.length>0,zr=(e)=>{if(!mo(e.id))return null;if(e.ok===!0){let t={channel:I,v:M,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&mo(e.error))return{channel:I,v:M,type:"result",id:e.id,ok:!1,error:e.error,code:Xn(mo(e.code)?e.code:void 0)};return null},Po=(e)=>{let t=Kr(e);if(!t||t.channel!==I||t.v!==M)return null;if(t.type==="result")return zr(t);if(!Wr.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var Vn=(e,t,n,s)=>{let a={channel:I,v:M},l=(d)=>d!==void 0&&(!d.trim()||d.length>1024),i=()=>n("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(d)=>{if(l(d.sessionId))return n("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(d.sessionId!==void 0&&!s())return i();return e({...a,type:"session-link",id:t(),payload:{...qe(d),sessionId:d.sessionId}})},sessionUnlink:({url:d,sessionId:k})=>{if(l(k))return n("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!s())return i();let y=d.trim().slice(0,Gt);if(!y)return n("BAD_PATH","A link URL is required.");return e({...a,type:"session-unlink",id:t(),payload:{url:y,sessionId:k}})}}};var Fn=(e)=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let n=String(t.mime),s=String(t.dataUrl),a=t.background===null?null:String(t.background);return n===t.mime&&n.length>0&&s===t.dataUrl&&s.startsWith("data:")&&(a===null||a===t.background)}if(t.kind==="symbol"){let n=String(t.symbol),s=t.color===null?null:String(t.color);return n===t.symbol&&n.length>0&&(s===null||s===t.color)}return!1};var Bn=(e,t,n,s)=>{let a={channel:I,v:M},l=async(i)=>{if(i.kind!=="projects")n(i.projectId);let d=await e({...a,type:"workspace-read",id:t(),payload:i});if(!d||!("kind"in d)||!("state"in d)||d.kind!==i.kind)return s("Host did not return workspace data.");return d};return{listProjects:async()=>{let i=await l({kind:"projects"});if(i.kind!=="projects")return s("Expected projects.");return i},getProjectIcon:async(i)=>{n(i);let d=await e({...a,type:"project-icon",id:t(),payload:{projectId:i}});if(!Fn(d))return s("Host did not return a project icon.");return d},listWorktrees:async(i)=>{let d=await l({kind:"worktrees",projectId:i});if(d.kind!=="worktrees")return s("Expected worktrees.");return d},listSessions:async(i)=>{let d=await l({kind:"sessions",projectId:i});if(d.kind!=="sessions")return s("Expected sessions.");return d}}};var Wn=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),jr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class h extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var Kn=()=>Promise.reject(new h("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Bt=()=>Promise.reject(new h("BAD_PATH",`File path must be 1 to ${Dt} characters without NUL or backslash.`)),Wt=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new h("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},x=(e)=>(e.value+=1,`oc-${e.value}`),Go=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new h("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((o)=>o===t.parent),s=e.requestTimeoutMs??Ro,a=new Set,l=new Set,i=new Set,d=new Set,k=new Set,y=new Set,R=new Set,O=new Set,C=new Set,he=new Set,K=new Set,w=new Set,J=[],P=null,p=null,v=new Set,z=new Set,le=null,Z=null,Me=!1,fe=new Map,ie=new Map,j=new Map,ee=!1,f={value:0},_=null,A=null,U=!1,G=!1,de=null,W=null,ae=(o)=>{if(!o)return null;return{sessionId:o.id,phase:o.busy?"started":"completed"}},m=(o)=>{t.parent.postMessage(o,"*")},L=()=>{if(ee||t.parent===t||w.size===0||_?.features?.lateGenerateResults!==!0)return;m({channel:I,v:M,type:"generate-late-listen"})},T=(o,r)=>{for(let S of o)try{S(r)}catch(E){console.error(E)}},H=(o)=>{if(!(o instanceof MessageEvent))return;if(!n(o.source))return;let r=Po(o.data);if(!r)return;if(r.type==="workspace"){let E=ie.get(r.payload.subscriptionId);if(E)T([E],r.payload.snapshot);return}if(r.type==="shells"){let E=j.get(r.payload.subscriptionId);if(E)T([E],r.payload.snapshot);return}if(r.type==="microphone-audio"){W?.queue.push(r.payload.samples);return}if(r.type==="microphone-ended"){let E=W;if(!E)return;W=null,E.release(),T(E.endedListeners,r.payload.reason);return}if(r.type==="ready"){if(_=r.payload,A=ae(r.payload.session),T(a,r.payload),T(l,r.payload.directory),T(i,r.payload.session),A)T(d,A);if(T(k,r.payload.connection),T(y,r.payload.settings),T(R,r.payload.item),r.payload.block)T(O,r.payload.block);L();return}if(r.type==="service-event"){T(C,r.payload);return}if(r.type==="generate-late"){if(w.size===0)J.push(r.payload);else T(w,r.payload);return}if(r.type==="directory"){if(_)_={..._,directory:r.payload.directory};T(l,r.payload.directory);return}if(r.type==="session"){if(_)_={..._,session:r.payload.session};if(!r.payload.session)A=null;else if(A?.sessionId!==r.payload.session.id)A=ae(r.payload.session);T(i,r.payload.session);return}if(r.type==="session-lifecycle"){A=r.payload,T(d,r.payload);return}if(r.type==="connection"){if(_)_={..._,connection:r.payload.connection};T(k,r.payload.connection);return}if(r.type==="settings"){if(_)_={..._,settings:r.payload.settings};T(y,r.payload.settings);return}if(r.type==="item"){if(_)_={..._,item:r.payload.item};T(R,r.payload.item);let E=o.ports[0];E?.postMessage(null),E?.close();return}if(r.type==="status-control-event"){T(he,r.payload);return}if(r.type==="popover-closed"){T(K,r.payload);return}if(r.type==="action"){let E=(V)=>{if(!ee)m({channel:I,v:M,type:"action-result",id:r.id,payload:V})},F=p;if(!F){E({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>F(r.payload)).then(()=>E({ok:!0}),(V)=>{let Y=(V instanceof Error?V.message:String(V)).trim();E({ok:!1,error:(Y||"Action failed.").slice(0,mt)})});return}if(r.type==="file-open"){let E=r.payload;if(Z&&hn(Z,E))return;Z=E,T(v,r.payload);return}if(r.type==="file-saved"){T(z,r.payload.version);return}if(r.type==="file-snapshot"){let E=(Y)=>{if(!ee)m({channel:I,v:M,type:"file-snapshot-result",id:r.id,payload:Y})},F=(Y)=>E({error:(Y.trim()||"Could not read the edited file.").slice(0,mt)}),V=le;if(!V){F("This extension does not edit files.");return}Promise.resolve().then(()=>V(r.payload.purpose)).then((Y)=>{if(fo(Y)>Nt){F(`The file is over ${Nt} ${"bytes"in Y?"bytes":"characters"}.`);return}if(Y.version.length>wt){F(`The snapshot version is over ${wt} characters.`);return}E({snapshot:"bytes"in Y?{bytes:Y.bytes,version:Y.version}:{content:Y.content,version:Y.version}})},(Y)=>F(Y instanceof Error?Y.message:String(Y)));return}if(r.type==="resolve"){let E=(V)=>{m({channel:I,v:M,type:"resolve-result",id:r.id,payload:V})},F=P;if(!F){E({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>F(r.payload)).then((V)=>E({item:V?qe(V):null}),(V)=>{let Y=(V instanceof Error?V.message:String(V)).trim();E({error:(Y||"Command failed.").slice(0,mt)})});return}let S=fe.get(r.id);if(!S)return;if(clearTimeout(S.timer),fe.delete(r.id),r.ok){S.resolve(r.payload);return}S.reject(new h(r.code,r.error))};t.addEventListener("message",H),m({channel:I,v:M,type:"hello"});let B=(o,r=s)=>{if(ee||t.parent===t)return Promise.reject(new h("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((S,E)=>{let F=setTimeout(()=>{fe.delete(o.id),E(new h("HOST_TIMEOUT","Host did not answer in time."))},r);fe.set(o.id,{resolve:S,reject:E,timer:F}),m(o)})},g=(o)=>B(o).then(()=>{return}),D={channel:I,v:M},te=(o)=>{if(!ee&&t.parent!==t)m(o)},oe=()=>te({...D,type:"file-save"}),ce=()=>{if(!ee&&t.parent!==t)m({...D,type:"microphone-close",id:x(f)})},Ne=async()=>{if(W)throw new h("HOST_REJECTED","The microphone is already open in this frame.");if(_?.features?.microphone!==!0)throw new h("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let o=globalThis.AudioContext;if(typeof o!=="function")throw new h("UNSUPPORTED","This frame has no Web Audio.");let r=new o;if(r.sampleRate<uo||r.sampleRate>po)throw r.close().catch(()=>{return}),new h("UNSUPPORTED",`Audio at ${r.sampleRate} Hz is not supported.`);let S=r.state==="suspended"?r.resume().catch(()=>{return}):void 0,E=dn(Math.round(r.sampleRate/4)),F=r.createScriptProcessor(1024,1,1);F.onaudioprocess=(Oe)=>E.pull(Oe.outputBuffer.getChannelData(0));let V=r.createMediaStreamDestination();F.connect(V);let Y=new Set,Fe={queue:E,endedListeners:Y,release:()=>{F.onaudioprocess=null,F.disconnect(),E.clear();for(let Oe of V.stream.getTracks())Oe.stop();r.close().catch(()=>{return})}};W=Fe;try{let Oe=await B({...D,type:"microphone-open",id:x(f),payload:{sampleRate:r.sampleRate}},_o);if(!Oe||!("opened"in Oe)||Oe.opened!==!0)throw new h("HOST_REJECTED","Host did not open the microphone.");if(await S,W!==Fe)throw new h("DISCONNECTED","The microphone closed while it was opening.")}catch(Oe){if(W===Fe)W=null;throw Fe.release(),ce(),Oe}return{stream:V.stream,close:()=>{if(W!==Fe)return;W=null,Fe.release(),ce()},onEnded:(Oe)=>(Y.add(Oe),()=>{Y.delete(Oe)})}},Te=(o)=>{if(!Wn(o)||!jr(o))return;o.preventDefault(),oe()},Qe=(o)=>{if(!Wn(o)||o.key!=="Escape"||_?.surface!=="popover"||!_.popover)return;o.preventDefault(),Et(_.popover.id,"escape").catch(()=>{return})},ke=()=>{let o=_?.surface==="popover"?_.popover:void 0;if(!o)return;let r=U||G;if(de===r)return;de=r,we(o.id,r).catch(()=>{return})},Ve=()=>{if(_?.surface!=="popover"||U)return;U=!0,ke()},kt=(o)=>{if(_?.surface!=="popover"||o.relatedTarget!==null||!U)return;U=!1,ke()},yt=()=>{if(_?.surface!=="popover"||G)return;G=!0,ke()},Ct=()=>{if(_?.surface!=="popover"||!G)return;G=!1,ke()},ye=(o,r=1024)=>{if(!o.trim()||o.length>r)throw new h("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},_t=async(o,r)=>{if(o.kind!=="projects")ye(o.projectId);let S=x(f);ie.set(S,r);try{await g({...D,type:"workspace-subscribe",id:x(f),payload:{subscriptionId:S,query:o}})}catch(E){if(ie.delete(S),!ee)m({...D,type:"workspace-unsubscribe",id:x(f),payload:{subscriptionId:S}});throw E}return()=>{if(!ie.delete(S)||ee)return;m({...D,type:"workspace-unsubscribe",id:x(f),payload:{subscriptionId:S}})}},no=async(o,r)=>{if(o.kind==="session")ye(o.sessionId);if(o.kind==="project")ye(o.projectId);let S=x(f);j.set(S,r);try{await g({...D,type:"shells-subscribe",id:x(f),payload:{subscriptionId:S,scope:o}})}catch(E){if(j.delete(S),!ee)m({...D,type:"shells-unsubscribe",id:x(f),payload:{subscriptionId:S}});throw E}return()=>{if(!j.delete(S)||ee)return;m({...D,type:"shells-unsubscribe",id:x(f),payload:{subscriptionId:S}})}},rt=async(o)=>{if("key"in o&&(o.key.length===0||o.key.length>co))throw new h("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(o.op==="set"&&!at(o.value))throw new h("HOST_REJECTED","Storage values must be JSON.");if(o.op==="set"&&new TextEncoder().encode(JSON.stringify(o.value)).length>lo)throw new h("HOST_REJECTED","Storage value exceeds 64 KiB.");if(o.scope==="device"&&_?.features?.deviceStorage!==!0)throw new h("UNSUPPORTED","This host does not support device storage.");let r=await B({...D,type:"storage",id:x(f),payload:o});if(!r||!("storage"in r)||r.op!==o.op)throw new h("HOST_REJECTED","Host did not return storage data.");return r},Et=(o,r)=>_?.features?.popovers!==!0&&!(_?.surface==="popover"&&_.popover?.id===o)?Promise.reject(new h("UNSUPPORTED","This host does not support popovers.")):g({...D,type:"popover-close",id:x(f),payload:r?{id:o,reason:r}:{id:o}}),we=(o,r)=>_?.features?.popovers!==!0&&!(_?.surface==="popover"&&_.popover?.id===o)?Promise.reject(new h("UNSUPPORTED","This host does not support popovers.")):g({...D,type:"popover-anchor",id:x(f),payload:{id:o,active:r}});return t.addEventListener("keydown",Qe,!0),t.addEventListener("pointerover",Ve),t.addEventListener("pointermove",Ve),t.addEventListener("pointerout",kt),t.addEventListener("focus",yt),t.addEventListener("blur",Ct),{onAction:(o)=>(p=o,()=>{if(p===o)p=null}),...Bn(B,()=>x(f),ye,(o)=>Promise.reject(new h("HOST_REJECTED",o))),onProjects:(o)=>_t({kind:"projects"},(r)=>{if(r.kind==="projects")o(r)}),onWorktrees:(o,r)=>_t({kind:"worktrees",projectId:o},(S)=>{if(S.kind==="worktrees")r(S)}),onSessions:(o,r)=>_t({kind:"sessions",projectId:o},(S)=>{if(S.kind==="sessions")r(S)}),onRunningShells:(o,r)=>no(o,r),readShellOutput:async(o,r)=>{ye(o,Ut);let S=r?.cursor;if(S!==void 0&&(!Number.isInteger(S)||S<0))throw new h("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let E=r?.tailBytes;if(E!==void 0&&(!Number.isInteger(E)||E<1||E>vt))throw new h("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${vt}.`);let V=await B({...D,type:"shell-output",id:x(f),payload:{shellId:o,cursor:S,tailBytes:E}});if(!V||typeof V.output!=="string"||!Number.isFinite(V.cursor))throw new h("HOST_REJECTED","Host did not return shell output.");return V},stopShell:async(o)=>{if(ye(o,Ut),(await B({...D,type:"shell-stop",id:x(f),payload:{shellId:o}}))?.stopped!==!0)throw new h("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(o,r)=>{ye(o),await g({...D,type:"open-session",id:x(f),payload:{sessionId:o,messageId:r?.messageId}})},storage:{get:async(o,r)=>{let S=Wt(r),E={op:"get",key:o};if(S)E.scope=S;let F=await rt(E);return F.op==="get"&&F.found?F.value:void 0},set:async(o,r,S)=>{let E=Wt(S),F={op:"set",key:o,value:r};if(E)F.scope=E;await rt(F)},delete:async(o,r)=>{let S=Wt(r),E={op:"delete",key:o};if(S)E.scope=S;await rt(E)},keys:async(o)=>{let r=Wt(o),S={op:"keys"};if(r)S.scope=r;let E=await rt(S);if(E.op!=="keys")throw new h("HOST_REJECTED","Expected storage keys.");return E.keys}},onReady:(o)=>{if(a.add(o),_)o(_);return()=>{a.delete(o)}},onDirectory:(o)=>{if(l.add(o),_)o(_.directory);return()=>{l.delete(o)}},onSession:(o)=>{if(i.add(o),_)o(_.session);return()=>{i.delete(o)}},onSessionLifecycle:(o)=>{if(d.add(o),A)o(A);return()=>{d.delete(o)}},onConnection:(o)=>{if(k.add(o),_)o(_.connection);return()=>{k.delete(o)}},onSettings:(o)=>{if(y.add(o),_)o(_.settings);return()=>{y.delete(o)}},onItem:(o)=>{if(R.add(o),_)o(_.item);return()=>{R.delete(o)}},onBlock:(o)=>{if(O.add(o),_?.block)o(_.block);return()=>{O.delete(o)}},onServiceEvent:(o)=>(C.add(o),()=>{C.delete(o)}),onStatusControl:(o)=>(he.add(o),()=>{he.delete(o)}),onPopoverClosed:(o)=>(K.add(o),()=>{K.delete(o)}),setStatusControls:(o)=>{if(_?.features?.statusControls!==!0)return Promise.reject(new h("UNSUPPORTED","This host does not support status controls."));if(!fn(o))return Promise.reject(new h("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return g({...D,type:"status-controls",id:x(f),payload:{controls:o}})},openPopover:(o)=>{if(_?.features?.popovers!==!0)return Promise.reject(new h("UNSUPPORTED","This host does not support popovers."));if(!So(o))return Promise.reject(new h("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return g({...D,type:"popover-open",id:x(f),payload:o})},closePopover:Et,setPopoverAnchorActive:we,onResolve:(o)=>(P=o,()=>{if(P===o)P=null}),toast:(o)=>{let r=o.message.trim();if(!r||r.length>Lt)return Promise.reject(new h("HOST_REJECTED",`Toast message must contain 1 to ${Lt} characters.`));if(o.copy&&o.copy!==!0&&(!o.copy.text.length||o.copy.text.length>Pt))return Promise.reject(new h("HOST_REJECTED",`Toast copy text must contain 1 to ${Pt} characters.`));return g({channel:I,v:M,type:"toast",id:x(f),payload:{...o,message:r}})},openUrl:(o)=>g({channel:I,v:M,type:"open-url",id:x(f),payload:{url:o}}),...xn(g,()=>x(f),(o)=>Promise.reject(new h("HOST_REJECTED",o))),answerBlock:(o)=>g({channel:I,v:M,type:"block-answer",id:x(f),payload:{text:o.trim().slice(0,Ao)}}),writeClipboard:(o)=>g({channel:I,v:M,type:"clipboard-write",id:x(f),payload:{text:o}}),compose:(o)=>g({channel:I,v:M,type:"compose",id:x(f),payload:o}),attach:(o)=>g({channel:I,v:M,type:"attach",id:x(f),payload:qe(o)}),startSession:async(o)=>{if(o.projectId!==void 0)ye(o.projectId);let r=o.worktree;if(r&&r!==!0)if(r.kind==="existing")ye(r.directory);else{if(r.name!==void 0)ye(r.name,200);if(r.baseBranch!==void 0)ye(r.baseBranch,200)}let S=await B({channel:I,v:M,type:"start-session",id:x(f),payload:Io(o)},e.requestTimeoutMs??180000);if(!Oo(S))throw new h("HOST_REJECTED","Host did not return a session.");return S},prompt:(o)=>B({channel:I,v:M,type:"prompt",id:x(f),payload:Mo(o)}).then((r)=>{if(!go(r))throw new h("HOST_REJECTED","Host did not return a prompt result.");return r}),...Vn(g,()=>x(f),(o,r)=>Promise.reject(new h(o,r)),()=>_?.features?.sessionLinks===!0),close:()=>g({channel:I,v:M,type:"close",id:x(f)}),oauthStart:()=>g({channel:I,v:M,type:"oauth-start",id:x(f)}),oauthDisconnect:()=>g({channel:I,v:M,type:"oauth-disconnect",id:x(f)}),request:(o)=>(Vt(o.path)?B({channel:I,v:M,type:"request",id:x(f),payload:o}):Kn()).then((r)=>{if(!Ft(r))throw new h("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:(o)=>(Vt(o.path)?B({channel:I,v:M,type:"service-request",id:x(f),payload:o}):Kn()).then((r)=>{if(!Ft(r))throw new h("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>B({channel:I,v:M,type:"service-status",id:x(f)}).then((o)=>{if(!Co(o))throw new h("HOST_REJECTED","Host did not return service status.");return o}),readFile:(o)=>(ct(o)?B({channel:I,v:M,type:"file-read",id:x(f),payload:{path:o}}):Bt()).then((r)=>{if(!Uo(r))throw new h("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(o,r)=>{if(!ct(o))return Bt();if(r.length>$t)return Promise.reject(new h("FILE_TOO_LARGE",`Content is over ${$t} characters.`));return B({channel:I,v:M,type:"file-write",id:x(f),payload:{path:o,content:r}}).then((S)=>{if(!vo(S))throw new h("HOST_REJECTED","Host did not confirm the write.");return S})},listDir:(o)=>(ct(o)?B({channel:I,v:M,type:"file-list",id:x(f),payload:{path:o}}):Bt()).then((r)=>{if(!No(r))throw new h("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(o)=>(ct(o)?B({channel:I,v:M,type:"file-stat",id:x(f),payload:{path:o}}):Bt()).then((r)=>{if(!wo(r))throw new h("HOST_REJECTED","Host did not return file status.");return r}),generate:(o)=>{let r=o.prompt.trim(),S=o.system?.trim();if(r.length===0||r.length>Xt)return Promise.reject(new h("HOST_REJECTED",`Prompt must be 1 to ${Xt} characters.`));if(S!==void 0&&(S.length===0||S.length>Ht))return Promise.reject(new h("HOST_REJECTED",`System prompt must be 1 to ${Ht} characters.`));let E=o.maxOutputTokens===void 0?void 0:Math.min(xo,Math.max(1,Math.floor(o.maxOutputTokens)));if(E!==void 0&&!Number.isFinite(E))return Promise.reject(new h("HOST_REJECTED","maxOutputTokens must be a number."));let F={prompt:r};if(S!==void 0)F.system=S;if(E!==void 0)F.maxOutputTokens=E;return B({channel:I,v:M,type:"generate",id:x(f),payload:F},e.requestTimeoutMs??bo).then((V)=>{if(!Lo(V))throw new h("HOST_REJECTED","Host did not return generated text.");return V})},onLateGenerateResult:(o)=>{w.add(o);for(let r of J.splice(0))T([o],r);return L(),()=>{w.delete(o)}},openMicrophone:Ne,setBadge:(o)=>g({channel:I,v:M,type:"badge",id:x(f),payload:{count:ko(o)}}),setHeight:(o)=>g({channel:I,v:M,type:"resize",id:x(f),payload:{height:yo(o)}}),onFileOpen:(o)=>{if(v.add(o),!Me)Me=!0,t.addEventListener("keydown",Te,!0);if(Z)o(Z);return()=>{v.delete(o)}},onFileSnapshot:(o)=>(le=o,()=>{if(le===o)le=null}),onFileSaved:(o)=>(z.add(o),()=>{z.delete(o)}),reportFileChange:(o)=>te({...D,type:"file-change",payload:{dirty:o.dirty,edited:o.edited}}),requestFileSave:oe,reportFileUnsupported:()=>te({...D,type:"file-unsupported"}),dispose:()=>{for(let o of ie.keys())m({...D,type:"workspace-unsubscribe",id:x(f),payload:{subscriptionId:o}});ie.clear();for(let o of j.keys())m({...D,type:"shells-unsubscribe",id:x(f),payload:{subscriptionId:o}});if(j.clear(),W)ce(),W.release(),W=null;if(ee=!0,P=null,p=null,le=null,v.clear(),z.clear(),Me)t.removeEventListener("keydown",Te,!0);t.removeEventListener("message",H),t.removeEventListener("keydown",Qe,!0),t.removeEventListener("pointerover",Ve),t.removeEventListener("pointermove",Ve),t.removeEventListener("pointerout",kt),t.removeEventListener("focus",yt),t.removeEventListener("blur",Ct);for(let o of fe.values())clearTimeout(o.timer),o.reject(new h("HOST_UNAVAILABLE","Host client was disposed."));fe.clear(),a.clear(),l.clear(),i.clear(),d.clear(),k.clear(),y.clear(),R.clear(),O.clear(),C.clear(),he.clear(),K.clear(),w.clear(),J.length=0}}};var zn=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var ni=new Set(zn);var jn=["none","agent","user"];var si=new Set(jn);var Yr=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Jr=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Yn=(e,t)=>{t.style.colorScheme=e.mode;for(let[n,s]of Yr)t.style.setProperty(n,e.tokens[s]);for(let[n,s,a]of Jr){let l=e.tokens[a]??"";t.style.setProperty(n,l),t.style.setProperty(s,l)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},Do=(e,t)=>{if(Yn(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var Qr={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},q=(e,t)=>`var(--${e}, var(--oc-${Qr[e]}, ${t}))`,ze=q("surface-background","transparent"),zt=q("surface-elevated","transparent"),lt=q("surface-elevated-foreground","inherit"),ve=q("surface-foreground","inherit"),ne=q("surface-muted-foreground","gray"),qr=q("surface-muted","transparent"),Ze=q("interactive-border","currentColor"),Re=q("interactive-hover","transparent"),et=q("interactive-active","transparent"),$o=q("interactive-selection","transparent"),Xo=q("interactive-selection-foreground","inherit"),Ke=q("primary","currentColor"),Ho=q("primary-text","inherit"),Vo=q("error-text","inherit"),Zr=q("font-sans","inherit"),Fo=q("font-mono","monospace"),Zn=q("radius","9px"),Bo=`calc(${Zn} - 2px)`,Jn=`calc(${Zn} - 4px)`,re=(e,t,n="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${n})`,Qn=`background-image: linear-gradient(${Re}, ${Re});`,Wo=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,Ko="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",qn="box-shadow: var(--oc-sdk-lit);",zo=`inset 0 0.5px 0 0 ${re(ve,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,es=`
:root {
  --oc-sdk-edge: ${re(ve,16)};
  --oc-sdk-field-bg: ${zt};
  --oc-sdk-raised-bg: ${ze};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${re(ve,14)};
  --oc-sdk-field-bg: ${re(ze,50,zt)};
  --oc-sdk-raised-bg: ${zt};
  --oc-sdk-field-lift: ${zo};
  --oc-sdk-raised-lift: ${zo};
  --oc-sdk-lit: ${zo};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Kt=(e)=>{let t=q(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${q(`${e}-text`,"inherit")}; }`},c=(e)=>`calc(${e}rem / 14)`,ts=`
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
`,er=`${es}
.oc-sdk { color: ${ve}; font-family: ${Zr}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Qn} }
.oc-sdk-mono { font-family: ${Fo}; }
.oc-sdk-muted { color: ${ne}; }
${Kt("success")}${Kt("warning")}${Kt("error")}${Kt("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${Ke}; --oc-sdk-tone-text: ${Ho}; }

.oc-sdk-btn { border-radius: ${Bo}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Jn}; }
.oc-sdk-btn[data-variant="default"] { color: ${Ho}; background: ${re(Ke,10,ze)}; border-color: ${re(Ke,12)}; ${qn} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${re(Ke,16,ze)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${re(Ke,22,ze)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${qr}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${Re}, ${Re}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${et}, ${et}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${lt}; ${Ko} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${Re}, ${Re}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${et}, ${et}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${Re}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${et}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${q("status-error","red")}; color: ${Vo}; background: ${re("var(--oc-sdk-tone)",7,ze)}; border-color: ${re("var(--oc-sdk-tone)",12)}; ${qn} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${re("var(--oc-sdk-tone)",9,ze)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${re("var(--oc-sdk-tone)",11,ze)}; box-shadow: none; }

.oc-sdk-field-note { color: ${ne}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Vo}; }
.oc-sdk-input { border-radius: ${Bo}; background: var(--oc-sdk-field-bg); color: ${lt}; ${Wo("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${ne}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${Re}, ${Re}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Wo(re(ve,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Wo(q("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Fo}; }

.oc-sdk-search-icon { color: ${ne}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${Ke}; }
.oc-sdk-search-clear { border-radius: ${Jn}; color: ${ne}; }
.oc-sdk-search-clear:hover { background: ${Re}; color: ${ve}; }

.oc-sdk-trigger { border-radius: ${Bo}; background: var(--oc-sdk-raised-bg); color: ${lt}; ${Ko} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${Re}, ${Re}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${et}, ${et}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${ne}; }
.oc-sdk-trigger-chevron { color: ${ne}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${lt}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${zt}; background-clip: padding-box; color: ${lt}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${Re}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${$o}; color: ${Xo}; }
.oc-sdk-option-check { color: ${ve}; }
.oc-sdk-option[data-destructive="true"] { color: ${Vo}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${re(q("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${ne}; }
.oc-sdk-popup-empty { color: ${ne}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Ze}; border-radius: 4px; color: ${ve}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${re(ve,60,Ze)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Ze}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${ze}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${Ke}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Qn} }
.oc-sdk-check-desc { color: ${ne}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${re(ve,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${ne}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${ve}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Xo}; background: ${$o}; border-color: ${Ze}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${lt}; background: var(--oc-sdk-raised-bg); ${Ko} }
.oc-sdk-tab-count { color: ${ne}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${re(ve,6)}; color: ${ne}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${re("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${Re}; }
.oc-sdk-row[aria-selected="true"] { background: ${$o}; color: ${Xo}; }
.oc-sdk-row-lead { font-family: ${Fo}; color: ${ne}; }
.oc-sdk-row-sub { color: ${ne}; }
.oc-sdk-row-meta { color: ${ne}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${ne}; }

.oc-sdk-empty-body { color: ${ne}; }

.oc-sdk-spinner { color: ${ne}; }
.oc-sdk-spinner-ring { border-color: ${Ze}; border-top-color: ${Ke}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${re("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${ne}; }

.oc-sdk-separator { color: ${ne}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${re(Ze,40)}; }

.oc-sdk-progress-label { color: ${ne}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${re(ve,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${Ke}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${q("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${q("success-text","inherit")}; }

.oc-sdk-text a { color: ${Ho}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${re(Ze,60)}; }
`,Ae=`
${ao}
${ts}
${er}`;var tr=`/* Gauge 3 "Instrument": one flat face for the Work Status strip and the rail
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
.hero .dial { display: block; width: 92px; height: 54px; flex: none; transition: opacity .2s ease; }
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
}`;var or=`/* Gauge 3 "Instrument" tokens: the phase colours of the dial, the trace and
   the receipt, shared by the Work Status strip and the rail hero. Dark or
   light comes from \`data-oc-theme\` on <html>; face.js mirrors that attribute
   onto the shadow host so a :host selector can see it from in here. The canvas
   code reads the resolved values once per theme change, never per frame.
   Error and warning stay the host's --oc-error / --oc-warning. */
:host {
  --g-write: #0a84c6;
  --g-read: #b86e00;
  --g-tool: #7a4fe0;
  --g-land: #1f9d5a;
  --g-render: #c2397f;
  --g-tick: color-mix(in srgb, var(--oc-fg) 12%, transparent);
  --g-peak: #1d1f22;
}
:host([data-oc-theme="dark"]) {
  --g-write: #62d0ff;
  --g-read: #ffb547;
  --g-tool: #b48cff;
  --g-land: #79e3a3;
  --g-render: #ff8fc7;
  --g-peak: #f2f2f3;
}`;var ut={zh:{unit:"tok/s",now:"当前",toolRunning:"工具执行中",runningTool:"运行",compactingNow:"正在整理上下文",waitingPermission:"等授权",waitingQuestion:"等回答",connecting:"连接中",reconnecting:"重连中",noService:"需在 设置 → 扩展 里允许本地服务",noAccess:"需在 设置 → 扩展 里允许 Gauge 读取会话",unreachable:"连不上服务端事件流",measured:"实测",estimated:"估计",noReasoning:"无推理数据",lastReply:"上轮",lastStep:"上一步",engineSpeed:"引擎速度",tooShort:"时长不足，无法测速",ended:"已结束",failed:"上轮失败",sessionTotals:"会话用量",facts:"引擎与设备",took:"用时",mostly:"主要是",totalMemory:"总内存",askYou:"等你",read:"读取提示",wait:"等待",write:"生成",tool:"工具",speed:"平均速度",avg:"平均",firstWord:"首字",reading:"读取提示",compacting:"正在整理上下文",noReplyYet:"尚无回复",render:"渲染",queued:"排队",left:"剩余",model:"模型",cost:"已计费",tokens:"tokens",listValue:"按表价计",noPrice:"无公开价格",unpricedSteps:"无公开价格",olderNotPriced:"更早的步骤未计价",cacheHit:"缓存命中",clock30:"30秒",clock5:"5分钟",clock60:"1小时",clockAria:"生成速度时间轴，点按切换窗口",step:"单步",total:"累计",tree:"子代理",subagent:"子代理",engineHolds:"引擎载有",thisModel:"当前模型",ago:"前",memory:"内存",swap:"交换",pressure:"压力",normal:"正常",warning:"警告",critical:"严重"},en:{unit:"tok/s",now:"now",toolRunning:"running tool",runningTool:"Running",compactingNow:"Compacting",waitingPermission:"waiting for permission",waitingQuestion:"waiting for answer",connecting:"connecting",reconnecting:"reconnecting",noService:"Allow the local service in Settings → Extensions",noAccess:"Allow Gauge to read your sessions in Settings → Extensions",unreachable:"cannot reach the server stream",measured:"measured",estimated:"estimated",noReasoning:"no reasoning data",lastReply:"Last reply",lastStep:"Last step",engineSpeed:"Engine speed",tooShort:"too short to rate",ended:"ended",failed:"last turn failed",sessionTotals:"Session totals",facts:"Engine & machine",took:"Took",mostly:"Mostly",totalMemory:"Total",askYou:"waiting on you",read:"reading",wait:"waiting",write:"writing",tool:"tools",speed:"Average",avg:"avg",firstWord:"First word",reading:"reading prompt",compacting:"compacting",noReplyYet:"no reply yet",render:"render",queued:"queued",left:"left",model:"Model",cost:"Billed",tokens:"tokens",listValue:"At list price",noPrice:"no published price",unpricedSteps:"with no published price",olderNotPriced:"older steps not priced",cacheHit:"Cache hit",clock30:"30s",clock5:"5m",clock60:"1h",clockAria:"Generation clock. Tap to change the window",step:"step",total:"total",tree:"Subagents",subagent:"subagent",engineHolds:"Engine holds",thisModel:"this model",ago:"ago",memory:"Memory",swap:"Swap",pressure:"Pressure",normal:"normal",warning:"warning",critical:"critical"}};function nr(e,t=ut.en){if(!e||e.state==="open")return"";if(e.state==="retrying")return t.reconnecting;return e.state==="off"?t.unreachable:t.connecting}function Yo(e,t,n,s=160,a=0.4){let l=1-Math.exp(-Math.max(0,n)/s),i=e+(t-e)*l;return Math.abs(t-i)<a?t:i}function rr(){let e=new Map,t=null,n=null,s=null;return(a,l,i=!1)=>{if(!a.length)return e.clear(),t=n=s=null,[];let d=t===null?0:Math.min(200,Math.max(0,l-t)),k=new Map,y=s,R=a.map((O)=>{let C=Number.isFinite(O.v)?Math.min(1,Math.max(0,O.v)):0,he=e.get(O.t)??(n!==null&&O.t>n?y??C:C),K=i?C:Yo(he,C,d,160,0.0001);return k.set(O.t,K),y=K,{t:O.t,v:K}});return e=k,t=l,n=a.at(-1).t,s=R.at(-1).v,R}}function sr(e,t,n=100){let s=Math.max(1,...t);if(!Number.isFinite(e)||e<=0)return s;if(s>=e)return s;return e+(s-e)*(1-0.94**(Math.max(0,n)/100))}function ir(e,t="series"){let n=e[t];if(!n||!Array.isArray(n.v))return[];let s=t==="seriesWide"?1e4:t==="seriesLong"?1000:250,a=n.step>0?n.step:s,l=Array.isArray(n.d)&&n.d.length===n.v.length?n.d:null;return n.v.map((i,d)=>({t:n.t0+(l?l[d]:d*a),v:i}))}function ar(e){let t=Array.isArray(e)?e:[],n=t.length;if(n<2)return[];let s=[],a=[];for(let i=0;i<n-1;i+=1)s[i]=t[i+1].x-t[i].x,a[i]=(t[i+1].y-t[i].y)/s[i];let l=Array(n);l[0]=a[0],l[n-1]=a[n-2];for(let i=1;i<n-1;i+=1)l[i]=a[i-1]*a[i]<=0?0:(a[i-1]+a[i])/2;for(let i=0;i<n-1;i+=1)if(a[i]===0)l[i]=0,l[i+1]=0;else{let d=l[i]/a[i],k=l[i+1]/a[i],y=d*d+k*k;if(y>9){let R=3/Math.sqrt(y);l[i]=R*d*a[i],l[i+1]=R*k*a[i]}}return t.slice(0,-1).map((i,d)=>({c1x:i.x+s[d]/3,c1y:i.y+l[d]*s[d]/3,c2x:t[d+1].x-s[d]/3,c2y:t[d+1].y-l[d+1]*s[d]/3,x:t[d+1].x,y:t[d+1].y}))}var Ie=window.matchMedia("(prefers-reduced-motion: reduce)");function cr(e,t){return e?.state==="saved"&&e.endedAt>0&&t-e.endedAt>=60000?e.endedAt:null}function Ot(e){let t=e.ownerDocument.createElement("i");t.style.position="absolute",t.style.width="0",t.style.height="0",t.style.visibility="hidden",e.append(t);let n=(a,l)=>{t.style.color="",t.style.color=`var(${a}, ${l})`;let i=(getComputedStyle(t).color.match(/[\d.]+/g)||[]).map(Number);if(i.length>=4)return[i[0],i[1],i[2],i[3]];if(i.length===3)return[i[0],i[1],i[2],1];return[128,128,128,1]},s={write:n("--g-write","#62d0ff"),read:n("--g-read","#ffb547"),tool:n("--g-tool","#b48cff"),land:n("--g-land","#79e3a3"),render:n("--g-render","#ff8fc7"),tick:n("--g-tick","rgba(128,128,128,.12)"),peak:n("--g-peak","#f2f2f3"),bg:n("--oc-bg","#08090a"),muted:n("--oc-muted","#888"),warning:n("--oc-warning","#fb0"),error:n("--oc-error","#f66")};return t.remove(),s}var Se=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,lr=(e)=>1-(1-e)**3,cs=[50,100,150,200];function dr(e,t){let n=e.getContext("2d"),s=Ot(t),a=92,l=54,i=46,d=48,k=42,y=25,R=2,O="idle",C=0,he=0,K=0,w=50,J=50,P=0,p=0,v=1/0,z=0,le=0,Z="";function Me(){let m=Math.min(2,window.devicePixelRatio||1),L=Math.round(a*m),T=Math.round(l*m);if(e.width!==L||e.height!==T)e.width=L,e.height=T;n.setTransform(m,0,0,m,0,0)}function fe(){if(!Number.isFinite(v))return 0;return v<0.32?lr(v/0.32):v<0.95?1-lr((v-0.32)/0.63):0}let ie=(m)=>cs.find((L)=>L>=m)??200,j=()=>O==="writing"?he/Math.max(1,w):0,ee=()=>(O==="tool"||O==="chase-read")&&!Ie.matches;function f(){return Math.abs(p)>0.001||Math.abs(j()-P)>0.001||Number.isFinite(v)||z>0||w!==J||ee()}function _(m){Me(),n.clearRect(0,0,a,l);let L=P,T=s.write,H="v",B=null;if(O==="reading")L=C,T=s.read;else if(O==="render")L=C,T=s.render;else if(O==="chase-read")H="chase",T=s.read;else if(O==="tool")H="chase",T=s.tool;else if(O==="waiting")B=s.warning;else if(O==="failed")B=s.error;else if(O==="writing")L=Math.max(P,fe());else if(O==="dropped")L=0;let g=O==="idle"&&K>0?Math.min(1,K/Math.max(1,w)):0,D=Ie.matches?5:m/1000*16%y;n.lineWidth=R,n.lineCap="round";for(let oe=0;oe<y;oe++){let ce=oe/(y-1),Ne=Math.PI+ce*Math.PI,Te=oe%5===0,Qe=k*(Te?0.66:0.76),ke=Se(s.tick,s.tick[3]);if(B)ke=Se(B,0.35);else if(H==="chase"){let Ve=(D-oe+y)%y;if(Ve<6)ke=Se(T,Ie.matches?1:1-Ve/6)}else if(L>0&&ce<=L+0.001)ke=Se(T,0.5+0.5*(ce/Math.max(L,0.01))**2);else if(ce<=g)ke=Se(s.write,0.22);if(z>0&&ce<=Math.max(L,g)+0.02)ke=Se(s.land,0.35+0.65*z);n.strokeStyle=ke,n.beginPath(),n.moveTo(i+Math.cos(Ne)*Qe,d+Math.sin(Ne)*Qe),n.lineTo(i+Math.cos(Ne)*k,d+Math.sin(Ne)*k),n.stroke()}let te=Math.PI+Math.max(-0.02,Math.min(1.03,P))*Math.PI;n.strokeStyle=Se(s.peak,1),n.beginPath(),n.moveTo(i,d),n.lineTo(i+Math.cos(te)*k*0.84,d+Math.sin(te)*k*0.84),n.stroke(),n.fillStyle=Se(s.bg,1),n.beginPath(),n.arc(i,d,R*2.4,0,7),n.fill(),n.stroke()}function A(m){let L=O;if(O=m.phase,C=Number.isFinite(m.share)?Math.max(0,Math.min(1,m.share)):0,he=Number.isFinite(m.speed)?Math.max(0,m.speed):0,Number.isFinite(m.lastSpeed))K=Math.max(0,m.lastSpeed);if(J=ie(Math.max(m.peak||0,O==="writing"?he:0)),Ie.matches)w=J,P=j(),p=0,v=1/0,z=0;else{if(O==="writing"&&L!=="writing")v=0;if(O!=="writing")v=1/0}e.classList.toggle("dim",O==="dropped");let T=[O,C.toFixed(3),K,J,Ie.matches,e.width].join("|");if(T!==Z||f())Z=T,_(le)}function U(){if(!Ie.matches)z=1}function G(m,L){le=L;let T=!1;if(w!==J){if(w+=(J-w)*Math.min(1,m*2.5),Math.abs(J-w)<=0.5)w=J;T=!0}let H=j();if(Ie.matches){if(P!==H||p!==0)P=H,p=0,T=!0}else if(Math.abs(p)>0.001||Math.abs(H-P)>0.001)p+=((H-P)*95-p*10)*m,P+=p*m,T=!0;else if(P!==H||p!==0)P=H,p=0,T=!0;if(Number.isFinite(v)){if(v+=m,v>=0.95)v=1/0;T=!0}if(z>0)z=Math.max(0,z-m*1.2),T=!0;if(ee())T=!0;if(T)_(L);return T}function de(){O="idle",C=he=K=0,P=p=0,v=1/0,z=0,w=J=50,Z="",e.classList.remove("dim"),_(le)}function W(){s=Ot(t),Z="",_(le)}function ae(){v=1/0,z=0,w=J,P=j(),p=0,Z="",_(le)}return e.__gaugeDial=()=>({phase:O,pos:P,vel:p,target:j(),ceiling:w,ig:Number.isFinite(v)?v:null,env:fe(),lit:O==="writing"?Math.max(P,fe()):null}),{set:A,frame:G,busy:f,land:U,reset:de,retheme:W,still:ae}}var Ge=30,ls=3,gt=2;function ur(e,t,n){let s=e.querySelector("canvas"),a=s.getContext("2d"),l=e.querySelector(".win"),i=Ot(n),d=rr(),k=[30,300,3600],y=k[0],R=null,O=[],C=1,he=0,K=0,w=null,J,P="idle",p="",v=!1,z=()=>P==="reading"||P==="chase-read"?i.read:P==="tool"?i.tool:P==="render"?i.render:i.write;function le(){let A=Math.min(2,window.devicePixelRatio||1),U=Math.max(1,s.getBoundingClientRect().width),G=Math.round(U*A),de=Math.round(Ge*A);if(s.width!==G||s.height!==de)s.width=G,s.height=de;return a.setTransform(A,0,0,A,0,0),U}function Z(A){a.moveTo(A[0].x,A[0].y);for(let U of ar(A))a.bezierCurveTo(U.c1x,U.c1y,U.c2x,U.c2y,U.x,U.y)}function Me(A,U,G,de,W,ae,m){a.clearRect(0,0,A,Ge);for(let[g,D]of ae??[]){if(D<=U||g>=U+G)continue;let te=(Math.max(U,g)-U)*A/G,oe=(Math.min(U+G,D)-U)*A/G,ce=Math.max(2,oe-te);if(a.fillStyle=Se(i.read,0.7),a.beginPath(),a.roundRect)a.roundRect(te,Ge-2,ce,2,1);else a.rect(te,Ge-2,ce,2);a.fill()}if(de.length<2){a.beginPath(),a.moveTo(0,Ge-gt),a.lineTo(A,Ge-gt),a.strokeStyle=m?Se(i.muted,0.8):Se(z(),0.45),a.lineWidth=1.4,a.lineCap="round",a.stroke();return}let L=W.map((g)=>({x:(g.t-U)*A/G,y:Ge-gt-Math.min(1,Math.max(0,g.v))*(Ge-ls-gt)}));if(de.at(-1).v===0)L.at(-1).y=Ge-gt;let T=z(),H=a.createLinearGradient(0,0,0,Ge);H.addColorStop(0,Se(T,0.3)),H.addColorStop(1,Se(T,0)),a.beginPath(),Z(L),a.lineTo(L.at(-1).x,Ge),a.lineTo(L[0].x,Ge),a.closePath(),a.fillStyle=H,a.fill();let B=a.createLinearGradient(0,0,A,0);B.addColorStop(0,Se(T,0.25)),B.addColorStop(1,Se(T,1)),a.beginPath(),Z(L),a.strokeStyle=m?Se(i.muted,0.8):B,a.lineWidth=1.4,a.lineJoin="round",a.lineCap="round",a.stroke()}let fe=()=>w===null&&!Ie.matches&&(R?.status==="streaming"||Boolean(R?.turn?.active));function ie(A,U=!1){if(!R||e.disabled)return;let G=fe(),de=R.status==="streaming"&&y===30?30:200;if(G&&!U&&A-K<de)return;let W=!G&&v;v=G;let ae=G?Math.min(1500,Math.max(0,A-he)):0,m=y*1000,L=O.at(-1)?.t,T=w!==null?w:G?R.generatedAt+ae:L&&R.generatedAt-L<m?L:R.generatedAt,H=T-m,B=le(),g=O.filter((Te)=>Te.t>=H&&Te.t<=T),D=Math.max(1,...g.map((Te)=>Te.v));C=G?sr(C,[D],Math.min(200,A-K)):D,K=A;let te=d(g.map((Te)=>({t:Te.t,v:Te.v/C})),A,!G),oe=!g.some((Te)=>Te.v>0),ce=R.gauge?.bands,Ne=[y,w??"",s.width,s.height,P,oe,g.length,g[0]?.t??0,g.at(-1)?.t??0,g.at(-1)?.v??0,Math.round(C*10),ce?.length??0,ce?.at(-1)?.[1]??0].join("|");if(!U&&!G&&!W&&Ne===p)return;p=Ne,Me(B,H,m,g,te,ce,oe)}function j(A,U,G,de=!1){let W=performance.now();if(G)P=G;if(R!==A)he=W;R=A,J=U,w=A?cr(A.recording,A.generatedAt):null;let ae=y===3600&&A?.seriesWide?.v?.length?"seriesWide":y>30?"seriesLong":"series";O=A?ir(A,A[ae]?.v?.length?ae:"series"):[];let m=y===30?J.clock30:y===300?J.clock5:J.clock60;l.textContent=w===null?m:`${m} · ${J.ended}`,e.setAttribute("aria-label",`${J.clockAria}: ${l.textContent}`),e.title=w===null?l.textContent:`${l.textContent} · ${new Date(w).toLocaleString()}`,ie(W,de)}function ee(){y=k[0],C=1,R=null,P="idle",p="",v=!1,d([],0),a.clearRect(0,0,s.width,s.height)}function f(){i=Ot(n),p="",ie(performance.now(),!0)}e.addEventListener("click",()=>{y=k[(k.indexOf(y)+1)%k.length],C=1,d([],0),j(R,J,void 0,!0),t?.()});function _(){return fe()}return{update:j,paint:ie,reset:ee,retheme:f,animating:_,get seconds(){return y}}}var se=(e,t,n)=>{let s=document.createElement(e);if(t)s.className=t;if(n!==void 0)s.textContent=n;return s};function Rt(e){let t=Number(e)||0;if(t>=1e9)return`${(t/1e9).toFixed(t>=10000000000?0:1)}B`;if(t>=1e6)return`${(t/1e6).toFixed(t>=1e8?0:1)}M`;if(t>=1e4){let n=Math.round(t/1000);return n>=1000?`${(t/1e6).toFixed(1)}M`:`${n}k`}if(t>=1000)return`${(t/1000).toFixed(1)}k`;return String(Math.round(t))}function tt(e,t=0){let s=((Number(e)||0)*100).toFixed(t);if(t>0)s=s.replace(/\.?0+$/,"");return`${s}%`}function pr(e){let t=Number(e)||0;if(t<=0)return"—";if(t<1000)return`${Math.round(t)} ms`;return`${(t/1000).toFixed(t<1e4?1:0)} s`}function Jo(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`$${e.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}`;return`$${e.toFixed(Math.abs(e)>=10?2:4)}`}function _r(e){let t=Number(e);if(!Number.isFinite(t)||t<1000)return"";let n=Math.floor(t/1000);if(n<60)return`${n}s`;let s=Math.floor(n/60);if(s<60)return`${s}m ${String(n%60).padStart(2,"0")}s`;return`${Math.floor(s/60)}h ${String(s%60).padStart(2,"0")}m`}var Er=`.totals-grid {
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
`;var fr=[{key:"input",label:"In",share:"prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included, and their share of the prompt"},{key:"output",label:"Out",share:"generated",hint:"tokens written in the answers, subagents included, and their share of the generated tokens"},{key:"reasoning",label:"Think",share:"generated",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}];function Tr(e){let t=e.getRootNode();(t.head??t).append(se("style","",Er));let n=new Map;e.textContent="";for(let s of fr){let a=se("div",["cell",s.top?"cell-top":""].filter(Boolean).join(" ")),l=se("span","cell-label",s.label),i=se("span","cell-value","0"),d=se("i","cell-share","");i.append(d),a.append(l,i),a.title=s.hint,e.append(a),n.set(s.key,{value:i,share:d})}return n}function Sr(e,t){let n=t.totals??{},s=n.prompt||0,a=n.generated||0;for(let l of fr){let i=e.get(l.key);if(!i)continue;if(!t.totals){i.value.firstChild.textContent="—",i.share.textContent="";continue}let d=n[l.key]??0;if(l.key==="ttft"){i.value.firstChild.textContent=t.live?.ttftMs>0?pr(t.live.ttftMs):"—",i.share.textContent="";continue}if(l.key==="cacheHitRate"){i.value.firstChild.textContent=s>0?tt(d,2):"—",i.share.textContent="";continue}if(i.value.firstChild.textContent=Rt(d),l.key==="cacheRead"){i.share.textContent=n.cacheWrite>0?`write ${Rt(n.cacheWrite)}`:"";continue}let k=l.share==="prompt"?s:l.share==="generated"?a:0;i.share.textContent=k>0?tt(d/k,1):""}}var hr=24;function Ar(e){let t=Number(e?.total)||0,n=Number(e?.cache)||0,s=Number(e?.processed)||0,a=Number(e?.timeMs)||0,l=t-n;if(!(l>0))return{share:1,leftMs:null};let i=Math.min(l,Math.max(0,s-n)),d=i/l,k=i>0&&a>0&&d<1?(l-i)*a/i:null;return{share:d,leftMs:k}}var mr=(e,t)=>t?`${e} · ${t}`:e,us=(e)=>e.length>hr?`${e.slice(0,hr-1)}…`:e;function Qo(e,t){if(!e)return null;let n=_r(e.ms);if(e.kind==="compaction")return mr(t.compactingNow,n);if(e.kind==="tool"){let s=typeof e.name==="string"&&e.name?us(e.name):"";return mr(s?`${t.runningTool} ${s}`:t.toolRunning,n)}return null}var Or=(e)=>{let t=e.trim();if(!t)return"";let s=(t.split(":")[0]??"").toLowerCase();return s.endsWith("-gguf")?s.slice(0,-5):s},gr=(e,t)=>{let n=Or(e),s=Or(t);if(!n||!s)return!1;if(n===s)return!0;return n.endsWith(`/${s}`)||s.endsWith(`/${n}`)};var xt=["read","wait","write","tool"],Je=(e,t)=>t==="read"?e.readMs:t==="wait"?e.waitMs:t==="write"?e.writeMs:e.toolMs,Rr=(e)=>{let t=null;for(let n of xt)if(Je(e,n)>0&&(t===null||Je(e,n)>Je(e,t)))t=n;return t},xr=(e)=>{let t=e;if(!t||typeof t!=="object")return null;if(![t.totalMs,t.readMs,t.waitMs,t.writeMs,t.toolMs].every((a)=>typeof a==="number"&&Number.isFinite(a)&&a>=0))return null;let s=t;if(s.totalMs<=0||Math.abs(s.readMs+s.waitMs+s.writeMs+s.toolMs-s.totalMs)>1)return null;return s};var De="—",ot=(e)=>Number.isFinite(e)?e===0?"0":e.toFixed(e>=100?0:1):De,qo=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:De,qt=(e)=>`${100*Math.max(0,Math.min(1,e||0))}%`,nt=(e)=>{if(!Number.isFinite(e))return De;let t=Math.round(e/1000);if(t<60)return`${e<1e4?(e/1000).toFixed(1):t}s`;if(t<3600)return`${Math.floor(t/60)}m${t%60?` ${t%60}s`:""}`;return`${Math.floor(t/3600)}h ${t%3600/60}m`},Ee=(e,t)=>{if(e.textContent!==t)e.textContent=t};function br(e,{onWindow:t,totals:n=!1,expandedClock:s}={}){let a=e.attachShadow({mode:"open"}),l=se("div");l.id="root",l.innerHTML=`
    <button type="button" class="hero" aria-expanded="false" aria-controls="facts">
      <canvas class="dial" aria-hidden="true"></canvas>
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
    <div class="fold"><div class="fold-in"><div class="rows" id="facts" role="group"></div></div></div>`,a.append(se("style","",`${or}
${tr}`),l);let i=(u)=>l.querySelector(u),d=i(".hero"),k=i(".value"),y=i(".unit"),R=i(".state"),O=i(".sparkrow"),C=i(".receipt"),he=i(".fold"),K=dr(i(".dial"),l),w=ur(O,t,l),J=i(".rows"),P=new Map,p=ut.en,v=!1,z=null,le=!0,Z=null,Me="",fe="",ie=null,j=null,ee=null,f=null,_=null,A=0,U=null,G=!1,de=null,W=null,ae=()=>!le&&!document.hidden&&!Ie.matches;function m(){let u=document.documentElement?.dataset?.ocTheme??"";if((e.dataset.ocTheme??"")===u)return;e.dataset.ocTheme=u,K.retheme(),w.retheme()}new MutationObserver(m).observe(document.documentElement,{attributes:!0,attributeFilter:["data-oc-theme"]});function L(){let u=Z?.gauge?.mac,N=u?.pressure==="warning"||u?.pressure==="critical",b=0,X=v;d.setAttribute("aria-expanded",String(v));for(let[ue,Q]of P){let pe=v;if(ue==="memory"){if(pe=Z?.gauge?.macSupported!==!1&&(v||N),pe&&!v)X=!0}if(ue==="tree")pe=v&&Z?.subagents?.running>0;if(!pe&&z===ue)z=null;let Le=pe&&z===ue;if(Q.row.hidden=!pe,Q.row.inert=!pe,pe)Q.row.style.setProperty("--i",String(b++));Q.row.classList.toggle("open",Le),Q.button.setAttribute("aria-expanded",String(Le)),Q.detail.inert=!Le}l.dataset.fold=X?"open":"closed"}d.addEventListener("click",()=>{if(v=!v,!v)z=null;L()});function T(u){let N=se("div","row");N.dataset.fact=u,N.innerHTML=`<button type="button" class="line" aria-expanded="false" aria-controls="detail-${u}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${u}"></div></div>`;let b=N.querySelector("button"),X={row:N,button:b,label:N.querySelector(".k"),value:N.querySelector(".v"),detail:N.querySelector(".in")};return b.addEventListener("click",()=>{z=z===u?null:u,L()}),P.set(u,X),J.append(N),X}function H(u){let N=se("div","item"),b=se("span","k"),X=se("span","v");return N.append(b,X),u.append(N),(ue,Q,pe=!1)=>{N.hidden=pe,Ee(b,p[ue]),Ee(X,Q)}}function B(u,N){let b=se("div","meters"),X=Array.from({length:N},()=>{let ue=se("div","meter"),Q=se("i","fill");return ue.append(Q),b.append(ue),Q});return u.append(b),X}let g=T("reply"),D=T("tree"),te=T("model"),oe=T("memory"),ce=se("div","segs"),Ne=se("div","sub"),Te=xt.map((u)=>se("i",`seg ${u}`));ce.append(...Te),g.detail.append(ce,Ne);let Qe=H(g.detail),ke=H(g.detail),Ve=H(g.detail),kt=H(g.detail),yt=H(te.detail),Ct=H(te.detail),ye=H(te.detail),[_t,no]=B(te.detail,2),rt=H(te.detail),Et=se("div","sub id");te.detail.append(Et);let we=n?se("div","totals-grid"):null;if(we)we.setAttribute("role","group"),he.after(we);let o=we&&Tr(we),[r]=B(oe.detail,1),S=H(oe.detail),E=H(oe.detail),F=H(oe.detail),V="";function Y(u){let N=u?.gauge,b=N?.lastTurn,X=xr(b?.split),ue=Boolean(u?.turn?.active||u?.status==="streaming"||u?.status==="tool"),Q=b?.askMs>=1000?b.askMs:0,pe=X?Rr(X):null,Le=Q>0&&(!pe||Q>Je(X,pe));Ee(g.label,p.took),Ee(g.value,X?nt(X.totalMs+(Le?Q:0)):De);let $e=xt.filter((Ue)=>X&&Je(X,Ue)>=50).map((Ue)=>`${nt(Je(X,Ue))} ${p[Ue]}`);if(Q)$e.push(`${nt(Q)} ${p.askYou}`);Ee(Ne,$e.join(" · ")),ce.hidden=!X,Te.forEach((Ue,io)=>{Ue.style.width=qt(X?Je(X,xt[io])/X.totalMs:0)});let Pe=!ue&&b?.endedAt&&b.endedAt!==de&&G;if(Pe)K.land();if(Pe&&ae())ee?.cancel(),ee=ce.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});let Be=X?[`${p.took} <b>${nt(X.totalMs+(Le?Q:0))}</b>`,Number.isFinite(b?.tokensPerSecond)?`<b>${ot(b.tokensPerSecond)}</b> ${p.unit} ${p.avg}`:"",Number.isSafeInteger(b?.tokens)&&b.tokens>0?`<b>${b.tokens}</b> ${p.tokens}`:""].filter(Boolean).join(" · "):"";if(Be&&!ue){if(C.dataset.body!==Be)C.dataset.body=Be,C.innerHTML=Be;if(C.hidden){if(C.hidden=!1,!le&&Pe&&ae())C.classList.remove("on"),C.offsetWidth,C.classList.add("on")}}else if(!C.hidden)C.hidden=!0,C.classList.remove("on"),C.dataset.body="";de=b?.endedAt,G=ue,Qe("mostly",Le?p.askYou:pe?p[pe]:De);let ft=b?.tokensPerSecond;ke("speed",Number.isFinite(ft)?`${ot(ft)} ${p.unit} · ${b.source==="estimate"?p.estimated:p.measured}`:De),Ve("firstWord",nt(ue?u.live?.ttftMs:b?.ttftMs??u?.live?.ttftMs));let Ye=N?.engineTps;kt("engineSpeed",`${ot(Ye)} ${p.unit}`,!(Ye>0));let He=N?.chatModel,Xe=N?.model,We=u?.cost;Ee(te.label,p.model),Ee(te.value,He?.name||De),Ee(Et,He?.id||"");let ge=[He&&Xe&&gr(He.id,Xe.id)?p.thisModel:Xe?.name,Xe?.quant].filter(Boolean).join(" · ");te.button.title=[He?.id,Xe&&`${p.engineHolds}: ${ge}`].filter(Boolean).join(" · "),rt("engineHolds",ge||De),yt("cost",Jo(We?.billed?.total));let me=We?.mode==="api"&&Number.isFinite(We.total)&&(We.coverage>0||!We.lowerBound);Ct("listValue",me?`${We.lowerBound?"≥ ":""}${Jo(We.total)}`:u?.totals?.steps?p.noPrice:De);let Ce=u?.live?.lastStep,St=Ce&&Ce.total-Ce.tokens+Ce.cacheRead+Ce.cacheWrite,ht=St>0?Ce.cacheRead/St:null,it=u?.totals?.prompt>0?u.totals.cacheHitRate:null;if(ye("cacheHit",it===null?De:`${ht===null?De:tt(ht,1)} ${p.step} · ${tt(it,1)} ${p.total}`),_t.style.width=qt(ht),no.style.width=qt(it),we){if(we.hidden=!u?.totals,!we.hidden)Sr(o,u)}let _e=N?.mac;Ee(oe.label,p.memory);let Ur=["warning","critical"].includes(_e?.pressure);Ee(oe.value,`${qo(_e?.usedBytes)}${Ur?` · ${p[_e.pressure]}`:""}`),oe.row.classList.toggle("warning",_e?.pressure==="warning"),oe.row.classList.toggle("critical",_e?.pressure==="critical"),S("totalMemory",qo(_e?.totalBytes)),E("swap",qo(_e?.swapUsedBytes)),F("pressure",p[_e?.pressure]??De),r.style.width=qt(_e?.totalBytes>0?_e.usedBytes/_e.totalBytes:0);let ro=u?.subagents?.active??[];Ee(D.label,p.tree),Ee(D.value,String(u?.subagents?.running??0));let so=ro.map((Ue,io)=>[Ue.title||`${p.subagent} ${io+1}`,`${ot(Ue.tps)} ${p.unit}`,Number.isFinite(Ue.generated)&&`${Rt(Ue.generated)} ${p.tokens}`].filter(Boolean).join(" · "));if(u?.subagents?.running>ro.length)so.push(`+${u.subagents.running-ro.length}`);let cn=JSON.stringify(so);if(cn!==V)V=cn,D.detail.replaceChildren(...so.map((Ue)=>se("div","sub",Ue)));L()}function Fe(u,N,b){return ae()?u.animate([{opacity:N},{opacity:b}],{duration:200,easing:"ease-out"}):null}function Oe(u,N){if(R.title=N||"",N)R.hidden=!1,R.removeAttribute("aria-hidden"),Ee(R,N);if(fe===u&&(N&&ie===R||!N&&!ie))return;let b=ie;if(fe=u,j?.cancel(),j=null,!N){if(ie=null,b===R&&ae())R.setAttribute("aria-hidden","true"),j=Fe(R,1,0),j.onfinish=()=>{if(!ie)R.hidden=!0,Ee(R,""),j=null};else R.hidden=!0,Ee(R,"");return}if(ie=R,ae())j=Fe(R,0,1)}function tn(u){if(U=null,document.hidden)return;let N=Math.min(0.05,Math.max(0,(u-A)/1000));if(f!==_)f=ae()?Yo(f,_,Math.min(250,u-A),140,0.05):_,Ee(k,ot(f));let b=K.frame(N,u);if(A=u,w.paint(u),ae()&&(b||f!==_||!O.hidden&&!O.disabled&&nn()))U=requestAnimationFrame(tn)}let on=0,nn=()=>performance.now()<on;function st(u,N=""){Z=u,Me=N;let b=u?.status,X=u?.gauge,ue=u?.live?.lastStep,Q=b==="streaming",pe=b==="idle",Le=b?.startsWith("waiting-"),$e=!Le&&X?.prompt?.total>0?X.prompt:null,Pe=pe&&!$e?X?.render:null,Be=u?.doing??null,ft=!Le&&Be?.kind==="compaction",Ye=$e?Ar($e):null,He=X?.engineTps??ue?.tps,Xe=nr(u?.stream,p),We=Boolean(u?.turn?.active||b==="streaming"||b==="tool"),Tt=u?.gauge?.lastTurn;if(We)W=null;else if(Tt?.endedAt&&Tt.endedAt!==de&&G&&Number.isFinite(Tt.tokensPerSecond))W=Tt.tokensPerSecond;if(_=null,!Xe&&Number.isFinite(u?.live?.tps))_=Q?Math.max(0,u.live.tps):0;if(W!==null&&!Xe)_=f=W;if(!ae()||f===null||_===null||$e&&_===0)f=_;Ee(k,ot(f)),Ee(y,p.unit),y.hidden=_===null,k.classList.toggle("stale",!Q||!(_>0));let ge=b,me="",Ce=null;if(!u)ge="notice",me=N||p.connecting;else if(Xe&&!$e&&!Pe)ge="connection",me=Xe;else if(Le)me=b==="waiting-question"?p.waitingQuestion:p.waitingPermission;else if(ft)ge="compaction",me=Qo(Be,p),Ce=Ye?Ye.share:null;else if($e){if(ge=$e.kind,Ce=Ye.share,me=`${ge==="compaction"?p.compacting:p.reading} ${tt(Ce)}`,Ye.leftMs!==null)me+=` · ${nt(Ye.leftMs)} ${p.left}`}else if(Be?.kind==="tool")ge="tool",me=Qo(Be,p);else if(b==="tool")me=p.toolRunning;else if(b==="failed")me=p.failed;else if(Pe){ge="render";let _e=Pe.step;if(_e?.max>0)Ce=_e.value/_e.max;me=[_e?`${p.render} ${_e.value} / ${_e.max}`:p.render,Pe.state!=="queued"&&Pe.startedAt&&nt(u.generatedAt-Pe.startedAt),Pe.queued>0&&`${Pe.queued} ${p.queued}`].filter(Boolean).join(" · ")}else if(Number.isFinite(He)){if(!s?.open)me=`${p.lastStep} ${ot(He)} ${p.unit}`}else if(pe)if(ue)me=p.tooShort;else me=X?.lastTurn||u.totals?.steps?p.lastReply:p.noReplyYet;Oe(ge,me);let St=!u?"idle":ge==="connection"?"dropped":Le?"waiting":ft?Ce!==null?"reading":"chase-read":$e?"reading":ge==="tool"?"tool":b==="failed"?"failed":ge==="render"?"render":Q?"writing":"idle";K.set({phase:St,share:Ce,speed:Q&&!Xe&&Number.isFinite(u?.live?.tps)?Math.max(0,u.live.tps):0,peak:u?.rates?.peak,lastSpeed:Number.isFinite(He)?He:X?.lastTurn?.tokensPerSecond});let ht=u&&(u.series?.v?.length||ue||X?.lastTurn||Q),it=Boolean(ht)&&!s?.open;if(O.hidden=!it,O.disabled=!it,w.update(u,p,St),Y(u),u&&le)l.getBoundingClientRect(),l.removeAttribute("data-still"),le=!1;on=u?.series?.v?.length&&w.animating()?performance.now()+1500:0,rn()}function rn(){if(U!==null||!ae())return;if(_===f&&!K.busy()&&(O.hidden||O.disabled||!nn()))return;A=performance.now(),U=requestAnimationFrame(tn)}document.addEventListener("visibilitychange",()=>{if(!document.hidden)rn()});function sn(){if(U!==null)cancelAnimationFrame(U);U=null,le=!0,l.setAttribute("data-still","");for(let u of[j,ee])u?.cancel();j=ee=null,z=ie=de=_=f=W=null,fe="",v=G=!1,C.hidden=!0,C.classList.remove("on"),C.dataset.body="",K.reset(),w.reset(),st(null)}function Cr(u){p=u.locale?.toLowerCase().startsWith("zh")?ut.zh:ut.en,e.lang=p===ut.zh?"zh":"en",e.dataset.pointer=u.device?.pointer??"",d.title=p.facts,J.setAttribute("aria-label",p.facts),we?.setAttribute("aria-label",p.sessionTotals),m(),st(Z,Me)}Ie.addEventListener("change",()=>{if(Ie.matches){for(let u of[j,ee])u?.cancel();j=null,R.hidden=ie!==R,K.still()}st(Z,Me)});let an=-1;return new ResizeObserver(()=>{if(e.clientWidth===an)return;an=e.clientWidth,requestAnimationFrame(()=>st(Z,Me))}).observe(e),s?.addEventListener("toggle",()=>st(Z,Me)),m(),sn(),{render:st,reset:sn,configure:Cr,get seconds(){return w.seconds}}}var oo=Go(),to=document.querySelector("#root"),pt=br(to,{totals:!0,onWindow:en}),Mt=null,Zo="",bt=0,Ir,It=0,Zt=0,eo=!1,Mr="Open a chat to read its usage.";new ResizeObserver(()=>{let e=Math.max(24,Math.ceil(to.getBoundingClientRect().height)+2);if(!eo||e===Zt)return;Zt=e,oo.setHeight(e).catch(()=>{if(e===Zt)Zt=0})}).observe(to);async function kr(e){if(e!==bt||!Mt||document.hidden)return;try{let t=await oo.serviceRequest({method:"GET",path:"/state",query:{session:Mt,model:Zo,surface:"status",window:String(pt.seconds)}});if(e!==bt)return;let n=JSON.parse(t.body);if(!n.ok)throw Error(n.error||"Gauge cannot read this session.");pt.render(n),It=0}catch(t){if(e!==bt)return;It++;let n=t instanceof h&&["NO_SERVICE","NOT_GRANTED","DISABLED"].includes(t.code);pt.render(null,n?"Allow the local service in Settings → Extensions.":t.message||"Gauge could not read this session.")}if(e===bt)Ir=setTimeout(()=>void kr(e),It?Math.min(5000,500*2**It):500)}function en(){clearTimeout(Ir),kr(++bt)}function yr(e){let t=e?.id??null,n=typeof e?.model==="string"?e.model:"";if(Mt===t&&n===Zo&&eo)return;if(!eo||Mt!==t)pt.reset(),It=0;if(eo=!0,Mt=t,Zo=n,!t)pt.render(null,Mr);en()}oo.onReady((e)=>{Do(e,document.documentElement),pt.configure(e),Mr=to.lang==="zh"?"打开会话以查看用量。":"Open a chat to read its usage.",yr(e.session)});oo.onSession(yr);document.addEventListener("visibilitychange",en);})();
