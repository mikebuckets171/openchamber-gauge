(()=>{var re="openchamber.sdk",se=1;var rr=`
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
`;function sr(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(o)=>{let r=o.target===e?t:o.target;if(!(r instanceof Element))return;if(!r.hasAttribute("data-oc-scrolling"))r.setAttribute("data-oc-scrolling","");let i=n.get(r);if(i!==void 0)clearTimeout(i);n.set(r,setTimeout(()=>{n.delete(r),r.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var fa=`(${sr.toString()})(document);`;var ir=128,ar=65536;var fo=128;var ho=65536;var lr=8000,cr=192000,dr=120000;var bs=(e)=>{let t=[],n=0,o=0;return{push:(r)=>{t.push(r),o+=r.length;while(o-n>e&&t.length>1){let i=t.shift();o-=i?.length??0,n=0}},pull:(r)=>{let i=0;while(i<r.length&&t.length>0){let s=t[0],d=Math.min(r.length-i,s.length-n);if(r.set(s.subarray(n,n+d),i),i+=d,n+=d,n>=s.length)t.shift(),o-=s.length,n=0}r.fill(0,i)},clear:()=>{t.length=0,n=0,o=0},get size(){return o-n}}};var vs=/^[a-z][a-z0-9-]{0,39}$/;var As=(e)=>Object(e)===e&&!Array.isArray(e),ur=(e,t)=>Object.keys(e).every((n)=>t.includes(n)),xs=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Os=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Rs=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let n of e){if(!As(n)||!vs.test(n.id)||!xs(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(t.has(n.id))return!1;if(t.add(n.id),n.kind==="button"){if(!ur(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!ur(n,["kind","id","label","value","options","disabled"]))return!1;if(!Os(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let o=new Set;for(let r of n.options){if(!As(r)||!ur(r,["value","label"])||!Os(r.value)||!xs(r.label)||o.has(r.value))return!1;o.add(r.value)}if(!o.has(n.value))return!1}return!0};var ys=["{id}","{segment}","{segments+}"];var Pl=new Set(ys);var ks=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var Hl=new Set(ks);var mo=20000000,_o=256;var pr=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Ms=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==t.bytes[n])return!1;return!0};var Cs=/^[A-Za-z0-9_-]{1,80}$/;var Is=["left","right","top","bottom"];var ws=(e,t=0,n={remaining:16000})=>{if(--n.remaining<0||t>=32)return!1;if(e===null)return!0;let o=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let r of o)if(!ws(r,t+1,n))return!1;return!0},fr=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(fr);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(fr)}return String(e)===e||Number.isFinite(e)},hr=(e)=>{try{if(String(e.id)!==e.id||!Cs.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Is.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!ws(e.data)||!fr(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Ns=/^[0-9a-f]{7,64}$/i,Us=(e)=>Ns.test(e),mr=255,Ls=(e,t,n)=>({openSurface:(o,r)=>e({channel:re,v:se,type:"open-surface",id:t(),payload:r===void 0?{surfaceId:o}:{surfaceId:o,options:r}}),openCommit:(o)=>Us(o)?e({channel:re,v:se,type:"open-commit",id:t(),payload:{sha:o}}):n("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:o})=>{let r=o.trim();if(!r||r.length>mr)return n(`Base must contain 1 to ${mr} characters.`);return e({channel:re,v:se,type:"open-walkthrough",id:t(),payload:{base:r}})}});var Er=2000;var $s=["file","directory","other","missing"],gr=(e)=>Boolean(e&&"sessionId"in e),Sr=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Eo=500,go=32000,Ds=16000,Gs=128,Fs=200,So=2000,Hs=16000,Xs=80,Bs=200,Vs=16000;var Ws=2000;var Tr=20000,To=1024,bo=2000000;var Ao=64000,xo=8000,br=4000;var Ar=960000;var Ks=999,js=1e4,Bn=500,zs=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],qs=["stopped","starting","ready","failed"],xa=new Set(zs),Ys=(e)=>xa.has(e),Js=(e)=>e&&Ys(e)?e:"HOST_REJECTED",xn=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(xn);if(Object(e)===e)return Object.values(e).every(xn);return!1},Qs=(e)=>xn(e)&&JSON.stringify(e).length<=Vs,Ps=(e)=>e?.trim().slice(0,Bs)??"",cn=(e)=>{let t=e.id.trim().slice(0,Gs),n=e.title.trim().slice(0,Fs),o=e.url.trim().slice(0,So),r=e.text?.trim().slice(0,Hs),i=e.author?.trim().slice(0,Xs),s=e.kind==="pull"?"pull":"issue",d={providerId:e.providerId.trim(),id:t,title:n||t,url:o,kind:s};if(r)d.text=r;if(i)d.author=i;if(s==="pull"){let u=Ps(e.branches?.head),p=Ps(e.branches?.base);if(u&&p)d.branches={head:u,base:p}}if(Qs(e.data))d.data=e.data;return d},xr=(e)=>{let t=cn(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},Or=(e)=>{let t={text:e.text.trim().slice(0,Ds)};if(e.send)t.send=!0;return t},vr=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(Ks,Math.max(0,Math.round(e)))},Rr=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(js,Math.max(0,Math.ceil(e)))};var On=(e)=>e.length>0&&e.length<=To&&!e.includes("\x00")&&!e.includes("\\");var Vn=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>Ws)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},Oa=new Set(qs),yr=(e)=>Boolean(e&&"status"in e&&Oa.has(String(e.status))&&!("body"in e)),kr=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Mr=(e)=>Boolean(e&&"written"in e&&e.written===!0),Cr=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),va=new Set($s),Ir=(e)=>Boolean(e&&"kind"in e&&"size"in e&&va.has(String(e.kind))&&Number.isFinite(e.size)),wr=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Ra=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),ya=(e)=>Object(e)===e?e:null,_r=(e)=>String(e)===e&&e.length>0,ka=(e)=>{if(!_r(e.id))return null;if(e.ok===!0){let t={channel:re,v:se,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&_r(e.error))return{channel:re,v:se,type:"result",id:e.id,ok:!1,error:e.error,code:Js(_r(e.code)?e.code:void 0)};return null},Nr=(e)=>{let t=ya(e);if(!t||t.channel!==re||t.v!==se)return null;if(t.type==="result")return ka(t);if(!Ra.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var Zs=(e,t,n,o)=>{let r={channel:re,v:se},i=(d)=>d!==void 0&&(!d.trim()||d.length>1024),s=()=>n("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(d)=>{if(i(d.sessionId))return n("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(d.sessionId!==void 0&&!o())return s();return e({...r,type:"session-link",id:t(),payload:{...cn(d),sessionId:d.sessionId}})},sessionUnlink:({url:d,sessionId:u})=>{if(i(u))return n("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!o())return s();let p=d.trim().slice(0,So);if(!p)return n("BAD_PATH","A link URL is required.");return e({...r,type:"session-unlink",id:t(),payload:{url:p,sessionId:u}})}}};var Ur=67108864,ei=300000,Oo=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),ti=(e)=>Boolean(e&&"status"in e&&"bytes"in e&&Number.isInteger(e.status)&&e.bytes instanceof Uint8Array),ni=(e,t,n,o,r)=>{async function i(s){if(!Vn(s.path))return o();let d=s.responseType==="bytes",u=s.bytes!==void 0||d;if(u&&!r())return n("UNSUPPORTED","This OpenChamber cannot move bytes between a panel and its service.");if(s.bytes!==void 0){if(!(s.bytes instanceof Uint8Array)||s.body!==void 0||s.method==="GET")return n("HOST_REJECTED","Send bytes as a Uint8Array, without a body, on a method other than GET.");if(s.bytes.byteLength>Ur)return n("FILE_TOO_LARGE",`Bytes are over ${Ur}.`)}let p={channel:re,v:se,type:"service-request",id:t(),payload:s},f=await(u?e(p,ei):e(p));if(d){if(ti(f))return f}else if(Oo(f))return f;return n("HOST_REJECTED","Host service request result was empty.")}return i};var oi=(e)=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let n=String(t.mime),o=String(t.dataUrl),r=t.background===null?null:String(t.background);return n===t.mime&&n.length>0&&o===t.dataUrl&&o.startsWith("data:")&&(r===null||r===t.background)}if(t.kind==="symbol"){let n=String(t.symbol),o=t.color===null?null:String(t.color);return n===t.symbol&&n.length>0&&(o===null||o===t.color)}return!1};var ri=(e,t,n,o)=>{let r={channel:re,v:se},i=async(s)=>{if(s.kind!=="projects")n(s.projectId);let d=await e({...r,type:"workspace-read",id:t(),payload:s});if(!d||!("kind"in d)||!("state"in d)||d.kind!==s.kind)return o("Host did not return workspace data.");return d};return{listProjects:async()=>{let s=await i({kind:"projects"});if(s.kind!=="projects")return o("Expected projects.");return s},getProjectIcon:async(s)=>{n(s);let d=await e({...r,type:"project-icon",id:t(),payload:{projectId:s}});if(!oi(d))return o("Host did not return a project icon.");return d},listWorktrees:async(s)=>{let d=await i({kind:"worktrees",projectId:s});if(d.kind!=="worktrees")return o("Expected worktrees.");return d},listSessions:async(s)=>{let d=await i({kind:"sessions",projectId:s});if(d.kind!=="sessions")return o("Expected sessions.");return d}}};var si=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),Ma=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class X extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var ii=()=>Promise.reject(new X("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),vo=()=>Promise.reject(new X("BAD_PATH",`File path must be 1 to ${To} characters without NUL or backslash.`)),Ro=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new X("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},te=(e)=>(e.value+=1,`oc-${e.value}`),Lr=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new X("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((l)=>l===t.parent),o=e.requestTimeoutMs??Tr,r=new Set,i=new Set,s=new Set,d=new Set,u=new Set,p=new Set,f=new Set,g=new Set,k=new Set,T=new Set,_=new Set,A=new Set,U=[],ee=null,F=null,E=new Set,z=new Set,ne=null,Z=null,I=!1,W=new Map,P=new Map,ie=new Map,q=!1,R={value:0},v=null,Ae=null,he=!1,fe=!1,xe=null,ce=null,L=(l)=>{if(!l)return null;return{sessionId:l.id,phase:l.busy?"started":"completed"}},w=(l)=>{t.parent.postMessage(l,"*")},Ne=()=>{if(q||t.parent===t||A.size===0||v?.features?.lateGenerateResults!==!0)return;w({channel:re,v:se,type:"generate-late-listen"})},de=(l,a)=>{for(let m of l)try{m(a)}catch(O){console.error(O)}},Se=(l)=>{if(!(l instanceof MessageEvent))return;if(!n(l.source))return;let a=Nr(l.data);if(!a)return;if(a.type==="workspace"){let O=P.get(a.payload.subscriptionId);if(O)de([O],a.payload.snapshot);return}if(a.type==="shells"){let O=ie.get(a.payload.subscriptionId);if(O)de([O],a.payload.snapshot);return}if(a.type==="microphone-audio"){ce?.queue.push(a.payload.samples);return}if(a.type==="microphone-ended"){let O=ce;if(!O)return;ce=null,O.release(),de(O.endedListeners,a.payload.reason);return}if(a.type==="ready"){if(v=a.payload,Ae=L(a.payload.session),de(r,a.payload),de(i,a.payload.directory),de(s,a.payload.session),Ae)de(d,Ae);if(de(u,a.payload.connection),de(p,a.payload.settings),de(f,a.payload.item),a.payload.block)de(g,a.payload.block);Ne();return}if(a.type==="service-event"){de(k,a.payload);return}if(a.type==="generate-late"){if(A.size===0)U.push(a.payload);else de(A,a.payload);return}if(a.type==="directory"){if(v)v={...v,directory:a.payload.directory};de(i,a.payload.directory);return}if(a.type==="session"){if(v)v={...v,session:a.payload.session};if(!a.payload.session)Ae=null;else if(Ae?.sessionId!==a.payload.session.id)Ae=L(a.payload.session);de(s,a.payload.session);return}if(a.type==="session-lifecycle"){Ae=a.payload,de(d,a.payload);return}if(a.type==="connection"){if(v)v={...v,connection:a.payload.connection};de(u,a.payload.connection);return}if(a.type==="settings"){if(v)v={...v,settings:a.payload.settings};de(p,a.payload.settings);return}if(a.type==="item"){if(v)v={...v,item:a.payload.item};de(f,a.payload.item);let O=l.ports[0];O?.postMessage(null),O?.close();return}if(a.type==="status-control-event"){de(T,a.payload);return}if(a.type==="popover-closed"){de(_,a.payload);return}if(a.type==="action"){let O=(J)=>{if(!q)w({channel:re,v:se,type:"action-result",id:a.id,payload:J})},oe=F;if(!oe){O({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>oe(a.payload)).then(()=>O({ok:!0}),(J)=>{let ge=(J instanceof Error?J.message:String(J)).trim();O({ok:!1,error:(ge||"Action failed.").slice(0,Bn)})});return}if(a.type==="file-open"){let O=a.payload;if(Z&&Ms(Z,O))return;Z=O,de(E,a.payload);return}if(a.type==="file-saved"){de(z,a.payload.version);return}if(a.type==="file-snapshot"){let O=(ge)=>{if(!q)w({channel:re,v:se,type:"file-snapshot-result",id:a.id,payload:ge})},oe=(ge)=>O({error:(ge.trim()||"Could not read the edited file.").slice(0,Bn)}),J=ne;if(!J){oe("This extension does not edit files.");return}Promise.resolve().then(()=>J(a.payload.purpose)).then((ge)=>{if(pr(ge)>mo){oe(`The file is over ${mo} ${"bytes"in ge?"bytes":"characters"}.`);return}if(ge.version.length>_o){oe(`The snapshot version is over ${_o} characters.`);return}O({snapshot:"bytes"in ge?{bytes:ge.bytes,version:ge.version}:{content:ge.content,version:ge.version}})},(ge)=>oe(ge instanceof Error?ge.message:String(ge)));return}if(a.type==="resolve"){let O=(J)=>{w({channel:re,v:se,type:"resolve-result",id:a.id,payload:J})},oe=ee;if(!oe){O({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>oe(a.payload)).then((J)=>O({item:J?cn(J):null}),(J)=>{let ge=(J instanceof Error?J.message:String(J)).trim();O({error:(ge||"Command failed.").slice(0,Bn)})});return}let m=W.get(a.id);if(!m)return;if(clearTimeout(m.timer),W.delete(a.id),a.ok){m.resolve(a.payload);return}m.reject(new X(a.code,a.error))};t.addEventListener("message",Se),w({channel:re,v:se,type:"hello"});let pe=(l,a=o)=>{if(q||t.parent===t)return Promise.reject(new X("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((m,O)=>{let oe=setTimeout(()=>{W.delete(l.id),O(new X("HOST_TIMEOUT","Host did not answer in time."))},a);W.set(l.id,{resolve:m,reject:O,timer:oe}),w(l)})},le=(l)=>pe(l).then(()=>{return}),x={channel:re,v:se},N=(l)=>{if(!q&&t.parent!==t)w(l)},Y=()=>N({...x,type:"file-save"}),ke=()=>{if(!q&&t.parent!==t)w({...x,type:"microphone-close",id:te(R)})},Ue=async()=>{if(ce)throw new X("HOST_REJECTED","The microphone is already open in this frame.");if(v?.features?.microphone!==!0)throw new X("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let l=globalThis.AudioContext;if(typeof l!=="function")throw new X("UNSUPPORTED","This frame has no Web Audio.");let a=new l;if(a.sampleRate<lr||a.sampleRate>cr)throw a.close().catch(()=>{return}),new X("UNSUPPORTED",`Audio at ${a.sampleRate} Hz is not supported.`);let m=a.state==="suspended"?a.resume().catch(()=>{return}):void 0,O=bs(Math.round(a.sampleRate/4)),oe=a.createScriptProcessor(1024,1,1);oe.onaudioprocess=(Ce)=>O.pull(Ce.outputBuffer.getChannelData(0));let J=a.createMediaStreamDestination();oe.connect(J);let ge=new Set,ht={queue:O,endedListeners:ge,release:()=>{oe.onaudioprocess=null,oe.disconnect(),O.clear();for(let Ce of J.stream.getTracks())Ce.stop();a.close().catch(()=>{return})}};ce=ht;try{let Ce=await pe({...x,type:"microphone-open",id:te(R),payload:{sampleRate:a.sampleRate}},dr);if(!Ce||!("opened"in Ce)||Ce.opened!==!0)throw new X("HOST_REJECTED","Host did not open the microphone.");if(await m,ce!==ht)throw new X("DISCONNECTED","The microphone closed while it was opening.")}catch(Ce){if(ce===ht)ce=null;throw ht.release(),ke(),Ce}return{stream:J.stream,close:()=>{if(ce!==ht)return;ce=null,ht.release(),ke()},onEnded:(Ce)=>(ge.add(Ce),()=>{ge.delete(Ce)})}},_e=(l)=>{if(!si(l)||!Ma(l))return;l.preventDefault(),Y()},ve=(l)=>{if(!si(l)||l.key!=="Escape"||v?.surface!=="popover"||!v.popover)return;l.preventDefault(),ue(v.popover.id,"escape").catch(()=>{return})},Re=()=>{let l=v?.surface==="popover"?v.popover:void 0;if(!l)return;let a=he||fe;if(xe===a)return;xe=a,Pe(l.id,a).catch(()=>{return})},Ee=()=>{if(v?.surface!=="popover"||he)return;he=!0,Re()},Ye=(l)=>{if(v?.surface!=="popover"||l.relatedTarget!==null||!he)return;he=!1,Re()},We=()=>{if(v?.surface!=="popover"||fe)return;fe=!0,Re()},Be=()=>{if(v?.surface!=="popover"||!fe)return;fe=!1,Re()},Oe=(l,a=1024)=>{if(!l.trim()||l.length>a)throw new X("HOST_REJECTED",`Identity must contain 1 to ${a} characters.`)},Me=async(l,a)=>{if(l.kind!=="projects")Oe(l.projectId);let m=te(R);P.set(m,a);try{await le({...x,type:"workspace-subscribe",id:te(R),payload:{subscriptionId:m,query:l}})}catch(O){if(P.delete(m),!q)w({...x,type:"workspace-unsubscribe",id:te(R),payload:{subscriptionId:m}});throw O}return()=>{if(!P.delete(m)||q)return;w({...x,type:"workspace-unsubscribe",id:te(R),payload:{subscriptionId:m}})}},ye=async(l,a)=>{if(l.kind==="session")Oe(l.sessionId);if(l.kind==="project")Oe(l.projectId);let m=te(R);ie.set(m,a);try{await le({...x,type:"shells-subscribe",id:te(R),payload:{subscriptionId:m,scope:l}})}catch(O){if(ie.delete(m),!q)w({...x,type:"shells-unsubscribe",id:te(R),payload:{subscriptionId:m}});throw O}return()=>{if(!ie.delete(m)||q)return;w({...x,type:"shells-unsubscribe",id:te(R),payload:{subscriptionId:m}})}},D=async(l)=>{if("key"in l&&(l.key.length===0||l.key.length>ir))throw new X("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(l.op==="set"&&!xn(l.value))throw new X("HOST_REJECTED","Storage values must be JSON.");if(l.op==="set"&&new TextEncoder().encode(JSON.stringify(l.value)).length>ar)throw new X("HOST_REJECTED","Storage value exceeds 64 KiB.");if(l.scope==="device"&&v?.features?.deviceStorage!==!0)throw new X("UNSUPPORTED","This host does not support device storage.");let a=await pe({...x,type:"storage",id:te(R),payload:l});if(!a||!("storage"in a)||a.op!==l.op)throw new X("HOST_REJECTED","Host did not return storage data.");return a},ue=(l,a)=>v?.features?.popovers!==!0&&!(v?.surface==="popover"&&v.popover?.id===l)?Promise.reject(new X("UNSUPPORTED","This host does not support popovers.")):le({...x,type:"popover-close",id:te(R),payload:a?{id:l,reason:a}:{id:l}}),Pe=(l,a)=>v?.features?.popovers!==!0&&!(v?.surface==="popover"&&v.popover?.id===l)?Promise.reject(new X("UNSUPPORTED","This host does not support popovers.")):le({...x,type:"popover-anchor",id:te(R),payload:{id:l,active:a}});return t.addEventListener("keydown",ve,!0),t.addEventListener("pointerover",Ee),t.addEventListener("pointermove",Ee),t.addEventListener("pointerout",Ye),t.addEventListener("focus",We),t.addEventListener("blur",Be),{onAction:(l)=>(F=l,()=>{if(F===l)F=null}),...ri(pe,()=>te(R),Oe,(l)=>Promise.reject(new X("HOST_REJECTED",l))),onProjects:(l)=>Me({kind:"projects"},(a)=>{if(a.kind==="projects")l(a)}),onWorktrees:(l,a)=>Me({kind:"worktrees",projectId:l},(m)=>{if(m.kind==="worktrees")a(m)}),onSessions:(l,a)=>Me({kind:"sessions",projectId:l},(m)=>{if(m.kind==="sessions")a(m)}),onRunningShells:(l,a)=>ye(l,a),readShellOutput:async(l,a)=>{Oe(l,fo);let m=a?.cursor;if(m!==void 0&&(!Number.isInteger(m)||m<0))throw new X("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let O=a?.tailBytes;if(O!==void 0&&(!Number.isInteger(O)||O<1||O>ho))throw new X("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${ho}.`);let J=await pe({...x,type:"shell-output",id:te(R),payload:{shellId:l,cursor:m,tailBytes:O}});if(!J||typeof J.output!=="string"||!Number.isFinite(J.cursor))throw new X("HOST_REJECTED","Host did not return shell output.");return J},stopShell:async(l)=>{if(Oe(l,fo),(await pe({...x,type:"shell-stop",id:te(R),payload:{shellId:l}}))?.stopped!==!0)throw new X("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(l,a)=>{Oe(l),await le({...x,type:"open-session",id:te(R),payload:{sessionId:l,messageId:a?.messageId}})},storage:{get:async(l,a)=>{let m=Ro(a),O={op:"get",key:l};if(m)O.scope=m;let oe=await D(O);return oe.op==="get"&&oe.found?oe.value:void 0},set:async(l,a,m)=>{let O=Ro(m),oe={op:"set",key:l,value:a};if(O)oe.scope=O;await D(oe)},delete:async(l,a)=>{let m=Ro(a),O={op:"delete",key:l};if(m)O.scope=m;await D(O)},keys:async(l)=>{let a=Ro(l),m={op:"keys"};if(a)m.scope=a;let O=await D(m);if(O.op!=="keys")throw new X("HOST_REJECTED","Expected storage keys.");return O.keys}},onReady:(l)=>{if(r.add(l),v)l(v);return()=>{r.delete(l)}},onDirectory:(l)=>{if(i.add(l),v)l(v.directory);return()=>{i.delete(l)}},onSession:(l)=>{if(s.add(l),v)l(v.session);return()=>{s.delete(l)}},onSessionLifecycle:(l)=>{if(d.add(l),Ae)l(Ae);return()=>{d.delete(l)}},onConnection:(l)=>{if(u.add(l),v)l(v.connection);return()=>{u.delete(l)}},onSettings:(l)=>{if(p.add(l),v)l(v.settings);return()=>{p.delete(l)}},onItem:(l)=>{if(f.add(l),v)l(v.item);return()=>{f.delete(l)}},onBlock:(l)=>{if(g.add(l),v?.block)l(v.block);return()=>{g.delete(l)}},onServiceEvent:(l)=>(k.add(l),()=>{k.delete(l)}),onStatusControl:(l)=>(T.add(l),()=>{T.delete(l)}),onPopoverClosed:(l)=>(_.add(l),()=>{_.delete(l)}),setStatusControls:(l)=>{if(v?.features?.statusControls!==!0)return Promise.reject(new X("UNSUPPORTED","This host does not support status controls."));if(!Rs(l))return Promise.reject(new X("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return le({...x,type:"status-controls",id:te(R),payload:{controls:l}})},openPopover:(l)=>{if(v?.features?.popovers!==!0)return Promise.reject(new X("UNSUPPORTED","This host does not support popovers."));if(!hr(l))return Promise.reject(new X("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return le({...x,type:"popover-open",id:te(R),payload:l})},closePopover:ue,setPopoverAnchorActive:Pe,onResolve:(l)=>(ee=l,()=>{if(ee===l)ee=null}),toast:(l)=>{let a=l.message.trim();if(!a||a.length>Eo)return Promise.reject(new X("HOST_REJECTED",`Toast message must contain 1 to ${Eo} characters.`));if(l.copy&&l.copy!==!0&&(!l.copy.text.length||l.copy.text.length>go))return Promise.reject(new X("HOST_REJECTED",`Toast copy text must contain 1 to ${go} characters.`));return le({channel:re,v:se,type:"toast",id:te(R),payload:{...l,message:a}})},openUrl:(l)=>le({channel:re,v:se,type:"open-url",id:te(R),payload:{url:l}}),...Ls(le,()=>te(R),(l)=>Promise.reject(new X("HOST_REJECTED",l))),answerBlock:(l)=>le({channel:re,v:se,type:"block-answer",id:te(R),payload:{text:l.trim().slice(0,Er)}}),writeClipboard:(l)=>le({channel:re,v:se,type:"clipboard-write",id:te(R),payload:{text:l}}),compose:(l)=>le({channel:re,v:se,type:"compose",id:te(R),payload:l}),attach:(l)=>le({channel:re,v:se,type:"attach",id:te(R),payload:cn(l)}),startSession:async(l)=>{if(l.projectId!==void 0)Oe(l.projectId);let a=l.worktree;if(a&&a!==!0)if(a.kind==="existing")Oe(a.directory);else{if(a.name!==void 0)Oe(a.name,200);if(a.baseBranch!==void 0)Oe(a.baseBranch,200)}let m=await pe({channel:re,v:se,type:"start-session",id:te(R),payload:xr(l)},e.requestTimeoutMs??180000);if(!gr(m))throw new X("HOST_REJECTED","Host did not return a session.");return m},prompt:(l)=>pe({channel:re,v:se,type:"prompt",id:te(R),payload:Or(l)}).then((a)=>{if(!Sr(a))throw new X("HOST_REJECTED","Host did not return a prompt result.");return a}),...Zs(le,()=>te(R),(l,a)=>Promise.reject(new X(l,a)),()=>v?.features?.sessionLinks===!0),close:()=>le({channel:re,v:se,type:"close",id:te(R)}),oauthStart:()=>le({channel:re,v:se,type:"oauth-start",id:te(R)}),oauthDisconnect:()=>le({channel:re,v:se,type:"oauth-disconnect",id:te(R)}),request:(l)=>(Vn(l.path)?pe({channel:re,v:se,type:"request",id:te(R),payload:l}):ii()).then((a)=>{if(!Oo(a))throw new X("HOST_REJECTED","Host request result was empty.");return a}),serviceRequest:ni(pe,()=>te(R),(l,a)=>Promise.reject(new X(l,a)),ii,()=>v?.features?.serviceBytes===!0),serviceStatus:()=>pe({channel:re,v:se,type:"service-status",id:te(R)}).then((l)=>{if(!yr(l))throw new X("HOST_REJECTED","Host did not return service status.");return l}),readFile:(l)=>(On(l)?pe({channel:re,v:se,type:"file-read",id:te(R),payload:{path:l}}):vo()).then((a)=>{if(!kr(a))throw new X("HOST_REJECTED","Host did not return file content.");return a}),writeFile:(l,a)=>{if(!On(l))return vo();if(a.length>bo)return Promise.reject(new X("FILE_TOO_LARGE",`Content is over ${bo} characters.`));return pe({channel:re,v:se,type:"file-write",id:te(R),payload:{path:l,content:a}}).then((m)=>{if(!Mr(m))throw new X("HOST_REJECTED","Host did not confirm the write.");return m})},listDir:(l)=>(On(l)?pe({channel:re,v:se,type:"file-list",id:te(R),payload:{path:l}}):vo()).then((a)=>{if(!Cr(a))throw new X("HOST_REJECTED","Host did not return directory entries.");return a}),stat:(l)=>(On(l)?pe({channel:re,v:se,type:"file-stat",id:te(R),payload:{path:l}}):vo()).then((a)=>{if(!Ir(a))throw new X("HOST_REJECTED","Host did not return file status.");return a}),generate:(l)=>{let a=l.prompt.trim(),m=l.system?.trim();if(a.length===0||a.length>Ao)return Promise.reject(new X("HOST_REJECTED",`Prompt must be 1 to ${Ao} characters.`));if(m!==void 0&&(m.length===0||m.length>xo))return Promise.reject(new X("HOST_REJECTED",`System prompt must be 1 to ${xo} characters.`));let O=l.maxOutputTokens===void 0?void 0:Math.min(br,Math.max(1,Math.floor(l.maxOutputTokens)));if(O!==void 0&&!Number.isFinite(O))return Promise.reject(new X("HOST_REJECTED","maxOutputTokens must be a number."));let oe={prompt:a};if(m!==void 0)oe.system=m;if(O!==void 0)oe.maxOutputTokens=O;return pe({channel:re,v:se,type:"generate",id:te(R),payload:oe},e.requestTimeoutMs??Ar).then((J)=>{if(!wr(J))throw new X("HOST_REJECTED","Host did not return generated text.");return J})},onLateGenerateResult:(l)=>{A.add(l);for(let a of U.splice(0))de([l],a);return Ne(),()=>{A.delete(l)}},openMicrophone:Ue,setBadge:(l)=>le({channel:re,v:se,type:"badge",id:te(R),payload:{count:vr(l)}}),setHeight:(l)=>le({channel:re,v:se,type:"resize",id:te(R),payload:{height:Rr(l)}}),onFileOpen:(l)=>{if(E.add(l),!I)I=!0,t.addEventListener("keydown",_e,!0);if(Z)l(Z);return()=>{E.delete(l)}},onFileSnapshot:(l)=>(ne=l,()=>{if(ne===l)ne=null}),onFileSaved:(l)=>(z.add(l),()=>{z.delete(l)}),reportFileChange:(l)=>N({...x,type:"file-change",payload:{dirty:l.dirty,edited:l.edited}}),requestFileSave:Y,reportFileUnsupported:()=>N({...x,type:"file-unsupported"}),dispose:()=>{for(let l of P.keys())w({...x,type:"workspace-unsubscribe",id:te(R),payload:{subscriptionId:l}});P.clear();for(let l of ie.keys())w({...x,type:"shells-unsubscribe",id:te(R),payload:{subscriptionId:l}});if(ie.clear(),ce)ke(),ce.release(),ce=null;if(q=!0,ee=null,F=null,ne=null,E.clear(),z.clear(),I)t.removeEventListener("keydown",_e,!0);t.removeEventListener("message",Se),t.removeEventListener("keydown",ve,!0),t.removeEventListener("pointerover",Ee),t.removeEventListener("pointermove",Ee),t.removeEventListener("pointerout",Ye),t.removeEventListener("focus",We),t.removeEventListener("blur",Be);for(let l of W.values())clearTimeout(l.timer),l.reject(new X("HOST_UNAVAILABLE","Host client was disposed."));W.clear(),r.clear(),i.clear(),s.clear(),d.clear(),u.clear(),p.clear(),f.clear(),g.clear(),k.clear(),T.clear(),_.clear(),A.clear(),U.length=0}}};var ai=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Tc=new Set(ai);var li=["none","agent","user"];var Ac=new Set(li);var Ca=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Ia=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],ci=(e,t)=>{t.style.colorScheme=e.mode;for(let[n,o]of Ca)t.style.setProperty(n,e.tokens[o]);for(let[n,o,r]of Ia){let i=e.tokens[r]??"";t.style.setProperty(n,i),t.style.setProperty(o,i)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},Pr=(e,t)=>{if(ci(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var wa={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},Le=(e,t)=>`var(--${e}, var(--oc-${wa[e]}, ${t}))`,Gt=Le("surface-background","transparent"),ko=Le("surface-elevated","transparent"),vn=Le("surface-elevated-foreground","inherit"),pt=Le("surface-foreground","inherit"),Fe=Le("surface-muted-foreground","gray"),Na=Le("surface-muted","transparent"),dn=Le("interactive-border","currentColor"),it=Le("interactive-hover","transparent"),un=Le("interactive-active","transparent"),$r=Le("interactive-selection","transparent"),Dr=Le("interactive-selection-foreground","inherit"),Dt=Le("primary","currentColor"),Gr=Le("primary-text","inherit"),Fr=Le("error-text","inherit"),Ua=Le("font-sans","inherit"),Hr=Le("font-mono","monospace"),fi=Le("radius","9px"),Xr=`calc(${fi} - 2px)`,di=`calc(${fi} - 4px)`,He=(e,t,n="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${n})`,ui=`background-image: linear-gradient(${it}, ${it});`,Br=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,Vr="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",pi="box-shadow: var(--oc-sdk-lit);",Wr=`inset 0 0.5px 0 0 ${He(pt,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,La=`
:root {
  --oc-sdk-edge: ${He(pt,16)};
  --oc-sdk-field-bg: ${ko};
  --oc-sdk-raised-bg: ${Gt};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${He(pt,14)};
  --oc-sdk-field-bg: ${He(Gt,50,ko)};
  --oc-sdk-raised-bg: ${ko};
  --oc-sdk-field-lift: ${Wr};
  --oc-sdk-raised-lift: ${Wr};
  --oc-sdk-lit: ${Wr};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,yo=(e)=>{let t=Le(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${Le(`${e}-text`,"inherit")}; }`},S=(e)=>`calc(${e}rem / 14)`,Pa=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${S(8)}; height: ${S(32)}; padding: 0 ${S(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${S(6)}; height: ${S(28)}; padding: 0 ${S(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${S(4)}; height: ${S(24)}; padding: 0 ${S(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${S(14)}; height: ${S(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${S(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${S(32)}; padding: 0 ${S(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${S(8)} ${S(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${S(34)}; padding-right: ${S(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${S(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${S(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${S(24)}; height: ${S(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${S(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${S(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${S(28)}; padding: 0 ${S(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${S(2)}; min-width: ${S(160)}; max-width: calc(100vw - ${S(16)}); max-height: min(${S(320)}, calc(100vh - ${S(16)})); overflow: auto; padding: ${S(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${S(2)} ${S(2)} ${S(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${S(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${S(8)}; width: 100%; padding: ${S(6)} ${S(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${S(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${S(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${S(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${S(14)}; height: ${S(14)}; margin-top: ${S(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${S(36)}; height: ${S(20)}; --oc-sdk-thumb-travel: ${S(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${S(2)}; left: ${S(2)}; width: ${S(16)}; height: ${S(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${S(2)}; padding: ${S(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${S(6)}; height: ${S(28)}; padding: 0 ${S(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${S(1)} ${S(6)}; font-size: ${S(11)}; font-weight: 500; line-height: ${S(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${S(8)}; width: 100%; padding: ${S(6)} ${S(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${S(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${S(16)} ${S(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${S(4)}; padding: ${S(40)} ${S(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${S(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${S(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${S(16)}; height: ${S(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${S(12)}; height: ${S(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${S(12)}; padding: ${S(8)} ${S(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${S(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${S(8)}; width: 100%; margin: ${S(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${S(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${S(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${S(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${S(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${S(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${S(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${S(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${S(36)}; height: ${S(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${S(44)}; }
  .oc-sdk-check { min-height: ${S(36)}; padding: ${S(8)} 0; }
}
`,hi=`${La}
.oc-sdk { color: ${pt}; font-family: ${Ua}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${ui} }
.oc-sdk-mono { font-family: ${Hr}; }
.oc-sdk-muted { color: ${Fe}; }
${yo("success")}${yo("warning")}${yo("error")}${yo("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${Dt}; --oc-sdk-tone-text: ${Gr}; }

.oc-sdk-btn { border-radius: ${Xr}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${di}; }
.oc-sdk-btn[data-variant="default"] { color: ${Gr}; background: ${He(Dt,10,Gt)}; border-color: ${He(Dt,12)}; ${pi} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${He(Dt,16,Gt)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${He(Dt,22,Gt)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Na}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${it}, ${it}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${un}, ${un}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${vn}; ${Vr} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${it}, ${it}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${un}, ${un}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${it}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${un}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${Le("status-error","red")}; color: ${Fr}; background: ${He("var(--oc-sdk-tone)",7,Gt)}; border-color: ${He("var(--oc-sdk-tone)",12)}; ${pi} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${He("var(--oc-sdk-tone)",9,Gt)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${He("var(--oc-sdk-tone)",11,Gt)}; box-shadow: none; }

.oc-sdk-field-note { color: ${Fe}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Fr}; }
.oc-sdk-input { border-radius: ${Xr}; background: var(--oc-sdk-field-bg); color: ${vn}; ${Br("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${Fe}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${it}, ${it}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Br(He(pt,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Br(Le("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Hr}; }

.oc-sdk-search-icon { color: ${Fe}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${Dt}; }
.oc-sdk-search-clear { border-radius: ${di}; color: ${Fe}; }
.oc-sdk-search-clear:hover { background: ${it}; color: ${pt}; }

.oc-sdk-trigger { border-radius: ${Xr}; background: var(--oc-sdk-raised-bg); color: ${vn}; ${Vr} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${it}, ${it}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${un}, ${un}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${Fe}; }
.oc-sdk-trigger-chevron { color: ${Fe}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${vn}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${ko}; background-clip: padding-box; color: ${vn}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${it}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${$r}; color: ${Dr}; }
.oc-sdk-option-check { color: ${pt}; }
.oc-sdk-option[data-destructive="true"] { color: ${Fr}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${He(Le("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${Fe}; }
.oc-sdk-popup-empty { color: ${Fe}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${dn}; border-radius: 4px; color: ${pt}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${He(pt,60,dn)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${dn}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${Gt}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${Dt}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${ui} }
.oc-sdk-check-desc { color: ${Fe}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${He(pt,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${Fe}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${pt}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Dr}; background: ${$r}; border-color: ${dn}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${vn}; background: var(--oc-sdk-raised-bg); ${Vr} }
.oc-sdk-tab-count { color: ${Fe}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${He(pt,6)}; color: ${Fe}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${He("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${it}; }
.oc-sdk-row[aria-selected="true"] { background: ${$r}; color: ${Dr}; }
.oc-sdk-row-lead { font-family: ${Hr}; color: ${Fe}; }
.oc-sdk-row-sub { color: ${Fe}; }
.oc-sdk-row-meta { color: ${Fe}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${Fe}; }

.oc-sdk-empty-body { color: ${Fe}; }

.oc-sdk-spinner { color: ${Fe}; }
.oc-sdk-spinner-ring { border-color: ${dn}; border-top-color: ${Dt}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${He("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${Fe}; }

.oc-sdk-separator { color: ${Fe}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${He(dn,40)}; }

.oc-sdk-progress-label { color: ${Fe}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${He(pt,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${Dt}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${Le("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${Le("success-text","inherit")}; }

.oc-sdk-text a { color: ${Gr}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${He(dn,60)}; }
`,ze=`
${rr}
${Pa}
${hi}`;var mi="oc-sdk-ui-style";var qe=(e)=>{let t=document.getElementById(mi);if(t instanceof HTMLStyleElement){if(t.textContent!==e)t.textContent=e;return}sr(document);let n=document.createElement("style");n.id=mi,n.textContent=e,document.head.appendChild(n)},Te=(e,t)=>{let n=document.createElement(e);if(t)n.className=t;return n},Yt=(e)=>{let t=Te("button",e);return t.type="button",t},tt=(e,t)=>{let n=t??"";if(e.textContent!==n)e.textContent=n},pn=(e,t,n)=>{if(n===void 0||n===null||n==="")e.removeAttribute(t);else if(e.getAttribute(t)!==n)e.setAttribute(t,n)};var $a=()=>{let e=document.createElement("span");return e.className="oc-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},Ft=(e,t)=>{qe(ze);let n=t,o=Yt("oc-sdk oc-sdk-btn"),r=$a(),i=document.createElement("span");o.append(i),e.append(o);let s=()=>{if(o.dataset.variant=n.variant??"default",o.dataset.size=n.size??"default",o.disabled=Boolean(n.disabled)||Boolean(n.loading),o.dataset.loading=n.loading?"true":"false",o.setAttribute("aria-busy",n.loading?"true":"false"),n.loading&&r.parentNode!==o)o.prepend(r);else if(!n.loading&&r.parentNode===o)r.remove();tt(i,n.label)},d=()=>{if(n.disabled||n.loading)return;n.onClick()};return o.addEventListener("click",d),s(),{update:(u)=>{n={...n,...u},s()},dispose:()=>{o.removeEventListener("click",d),o.remove()}}};var Kr=(e,t)=>{qe(ze);let n=t,o=Te("label","oc-sdk oc-sdk-field"),r=Te("span","oc-sdk-field-label"),i=n.multiline?Te("textarea","oc-sdk-input"):Te("input","oc-sdk-input"),s=Te("span","oc-sdk-field-note");o.append(r,i,s),e.append(o);let d=()=>{if(tt(r,n.label),r.hidden=!n.label,i instanceof HTMLInputElement)i.type=n.password?"password":"text";else i.rows=n.rows??3;if(i.value!==n.value)i.value=n.value;i.disabled=Boolean(n.disabled),pn(i,"placeholder",n.placeholder),i.dataset.mono=n.mono?"true":"false";let p=Boolean(n.error);o.dataset.invalid=p?"true":"false",i.setAttribute("aria-invalid",p?"true":"false");let f=n.error??n.helper??"";tt(s,f),s.hidden=f===""},u=()=>{n.onChange(i.value)};return i.addEventListener("input",u),d(),{update:(p)=>{n={...n,...p},d()},dispose:()=>{i.removeEventListener("input",u),o.remove()}}};var jr=(e,t)=>{qe(ze);let n=t,o=Te("div","oc-sdk oc-sdk-empty"),r=Te("h2","oc-sdk-empty-title"),i=Te("p","oc-sdk-empty-body"),s=Te("div","oc-sdk-empty-action");o.append(r,i,s),e.append(o);let d=null,u=()=>{if(tt(r,n.title),tt(i,n.body),i.hidden=!n.body,s.hidden=!n.action,!n.action){d?.dispose(),d=null;return}let p={label:n.action.label,onClick:n.action.onClick};if(d)d.update(p);else d=Ft(s,{...p,variant:"outline",size:"sm"})};return u(),{update:(p)=>{n={...n,...p},u()},dispose:()=>{d?.dispose(),d=null,o.remove()}}};var zr=(e,t)=>{qe(ze);let n=t,o=Te("div","oc-sdk oc-sdk-banner"),r=Te("div","oc-sdk-banner-text"),i=Te("div","oc-sdk-banner-title"),s=Te("div","oc-sdk-banner-body"),d=Te("div","oc-sdk-banner-action");r.append(i,s),o.append(r,d),e.append(o);let u=null,p=()=>{if(o.dataset.tone=n.tone,o.setAttribute("role",n.tone==="error"||n.tone==="warning"?"alert":"status"),tt(i,n.title),tt(s,n.body),s.hidden=!n.body,d.hidden=!n.action,!n.action){u?.dispose(),u=null;return}let f={label:n.action.label,onClick:n.action.onClick};if(u)u.update(f);else u=Ft(d,{...f,variant:"outline",size:"xs"})};return p(),{update:(f)=>{n={...n,...f},p()},dispose:()=>{u?.dispose(),u=null,o.remove()}}};function we(e){let t=Number(e)||0;if(t>=1e9)return`${(t/1e9).toFixed(t>=10000000000?0:1)}B`;if(t>=1e6)return`${(t/1e6).toFixed(t>=1e8?0:1)}M`;if(t>=1e4){let n=Math.round(t/1000);return n>=1000?`${(t/1e6).toFixed(1)}M`:`${n}k`}if(t>=1000)return`${(t/1000).toFixed(1)}k`;return String(Math.round(t))}function Jt(e,t=0){let o=((Number(e)||0)*100).toFixed(t);if(t>0)o=o.replace(/\.?0+$/,"");return`${o}%`}function fn(e){let t=Number(e)||0;if(t<=0)return"—";if(t<1000)return`${Math.round(t)} ms`;return`${(t/1000).toFixed(t<1e4?1:0)} s`}function Ot(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`$${e.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}`;return`$${e.toFixed(Math.abs(e)>=10?2:4)}`}function Qt(e){let t=Number(e);if(!Number.isFinite(t)||t<1000)return"";let n=Math.floor(t/1000);if(n<60)return`${n}s`;let o=Math.floor(n/60);if(o<60)return`${o}m ${String(n%60).padStart(2,"0")}s`;return`${Math.floor(o/60)}h ${String(o%60).padStart(2,"0")}m`}function Rn(e){return Number.isFinite(e)&&e>0?Math.max(1,e):1}function yn(e,t){let n=Rn(t),o=Number.isFinite(e)?Math.min(n,Math.max(0,e)):0;if(n<=100)return o/n;return o<=100?0.35*o/100:0.35+0.65*Math.log10(o/100)/Math.log10(n/100)}function Wn(e){return e>=1000?`${Number((e/1000).toPrecision(3))}k`:String(e)}function _i(e,t,n=22){let o=Rn(e),r=new Set([0,10,20,25,50,75,100].filter((p)=>p<=o));for(let p=2;p<=Math.floor(Math.log10(o));p+=1)for(let f of[1,2,2.5,3,5]){let g=f*10**p;if(g>=250&&g<=o)r.add(g)}let i=[],s=1/0;for(let p of[...r].sort((f,g)=>f-g)){let f=yn(p,o),g=t-f*t,k=g<10?g+10:g-3;if(!i.length||s-k>=n)i.push({value:p,share:f,label:Wn(p)}),s=k}let d={value:o,share:1,label:Wn(Math.round(o))},u=(p)=>{let f=t-p*t;return f<10?f+10:f-3};while(i.length&&u(i[i.length-1].share)-u(1)<n)i.pop();return i.push(d),i}function Ei(e){let t=Rn(e),n=t>50?25:t>20?10:t>8?5:t>2?1:0.5,o=[];for(let r=0;r<t-n*0.4;r+=n)o.push({value:r,share:r/t,label:Wn(r)});return o.push({value:t,share:1,label:Wn(Math.round(t))}),o}function Xa(e,t,n,o=160,r=0.4){let i=1-Math.exp(-Math.max(0,n)/o),s=e+(t-e)*i;return Math.abs(t-s)<r?t:s}function No(){let e=new Map,t=null,n=null,o=null;return(r,i,s=!1)=>{if(!r.length)return e.clear(),t=n=o=null,[];let d=t===null?0:Math.min(200,Math.max(0,i-t)),u=new Map,p=o,f=r.map((g)=>{let k=Number.isFinite(g.v)?Math.min(1,Math.max(0,g.v)):0,T=e.get(g.t)??(n!==null&&g.t>n?p??k:k),_=s?k:Xa(T,k,d,160,0.0001);return u.set(g.t,_),p=_,{t:g.t,v:_}});return e=u,t=i,n=r.at(-1).t,o=f.at(-1).v,f}}function gi(e,t,n=100){let o=Math.max(1,...t);if(!Number.isFinite(e)||e<=0)return o;if(o>=e)return o;return e+(o-e)*(1-0.94**(Math.max(0,n)/100))}function kn(e,t="series"){let n=e[t];if(!n||!Array.isArray(n.v))return[];let o=t==="seriesWide"?1e4:t==="seriesLong"?1000:250,r=n.step>0?n.step:o,i=Array.isArray(n.d)&&n.d.length===n.v.length?n.d:null;return n.v.map((s,d)=>({t:n.t0+(i?i[d]:d*r),v:s}))}function qr(e){let t=Array.isArray(e)?e:[],n=t.length;if(n<2)return[];let o=[],r=[];for(let s=0;s<n-1;s+=1)o[s]=t[s+1].x-t[s].x,r[s]=(t[s+1].y-t[s].y)/o[s];let i=Array(n);i[0]=r[0],i[n-1]=r[n-2];for(let s=1;s<n-1;s+=1)i[s]=r[s-1]*r[s]<=0?0:(r[s-1]+r[s])/2;for(let s=0;s<n-1;s+=1)if(r[s]===0)i[s]=0,i[s+1]=0;else{let d=i[s]/r[s],u=i[s+1]/r[s],p=d*d+u*u;if(p>9){let f=3/Math.sqrt(p);i[s]=f*d*r[s],i[s+1]=f*u*r[s]}}return t.slice(0,-1).map((s,d)=>({c1x:s.x+o[d]/3,c1y:s.y+i[d]*o[d]/3,c2x:t[d+1].x-o[d]/3,c2y:t[d+1].y-i[d+1]*o[d]/3,x:t[d+1].x,y:t[d+1].y}))}function Si(e){let t=Array.isArray(e)?e:[],n=(r)=>r.toFixed(1);if(t.length===0)return"";if(t.length===1)return`M ${n(t[0].x)},${n(t[0].y)}`;let o=`M ${n(t[0].x)},${n(t[0].y)}`;for(let r of qr(t))o+=` C ${n(r.c1x)},${n(r.c1y)} ${n(r.c2x)},${n(r.c2y)} ${n(r.x)},${n(r.y)}`;return o}var y=(e,t,n)=>{let o=document.createElement(e);if(t)o.className=t;if(n!==void 0)o.textContent=n;return o};var Ti=`.totals-grid {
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
@container (max-width: 21rem) {
  .totals-grid .cell-value { font-size: 1rem; }
}
@container (max-width: 17rem) {
  .totals-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@container (min-width: 30rem) {
  .totals-grid .cell-share:not(:empty) { display: inline; margin-inline-start: .35rem; }
}
`;var bi=[{key:"input",label:"In",share:"prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included, and their share of the prompt"},{key:"output",label:"Out",share:"generated",hint:"tokens written in the answers, subagents included, and their share of the generated tokens"},{key:"reasoning",label:"Think",share:"generated",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}],Va={streaming:"streaming",tool:"tool","waiting-permission":"waiting","waiting-question":"waiting",failed:"error",idle:"idle"},Jr=(e)=>Va[e]??"idle";function Uo(e){let t=e.getRootNode();(t.head??t).append(y("style","",Ti));let n=new Map;e.textContent="";for(let o of bi){let r=y("div",["cell",o.top?"cell-top":""].filter(Boolean).join(" ")),i=y("span","cell-label",o.label),s=y("span","cell-value","0"),d=y("i","cell-share","");s.append(d),r.append(i,s),r.title=o.hint,e.append(r),n.set(o.key,{value:s,share:d})}return n}var Yr=new WeakMap;function Kn(e,t,n=!1){Wa(e,t);for(let{value:o}of e.values()){let r=o.textContent;if(n&&Yr.has(o)&&Yr.get(o)!==r)o.animate([{opacity:0.45,transform:"translateY(.3em)"},{opacity:1,transform:"none"}],{duration:520,easing:"cubic-bezier(.16, 1, .3, 1)"});Yr.set(o,r)}}function Wa(e,t){let n=t.totals??{},o=n.prompt||0,r=n.generated||0;for(let i of bi){let s=e.get(i.key);if(!s)continue;if(!t.totals){s.value.firstChild.textContent="—",s.share.textContent="";continue}let d=n[i.key]??0;if(i.key==="ttft"){s.value.firstChild.textContent=t.live?.ttftMs>0?fn(t.live.ttftMs):"—",s.share.textContent="";continue}if(i.key==="cacheHitRate"){s.value.firstChild.textContent=o>0?Jt(d,0):"—",s.share.textContent="";continue}if(s.value.firstChild.textContent=we(d),i.key==="cacheRead"){s.share.textContent=n.cacheWrite>0?`write ${we(n.cacheWrite)}`:"";continue}let u=i.share==="prompt"?o:i.share==="generated"?r:0;s.share.textContent=u>0?Jt(d/u,1):""}}var Lo="cubic-bezier(.16, 1, .3, 1)",Oi="cubic-bezier(.4, 0, 1, 1)",Qr="cubic-bezier(.2, .7, .2, 1)",Po=180,Ka=(e)=>e<=0.0031308?12.92*e:1.055*e**0.4166666666666667-0.055,ja=(e)=>e<=0.04045?e/12.92:((e+0.055)/1.055)**2.4;function Ai([e,t,n]){let[o,r,i]=[e,t,n].map((k)=>ja(k/255)),s=Math.cbrt(0.4122214708*o+0.5363325363*r+0.0514459929*i),d=Math.cbrt(0.2119034982*o+0.6806995451*r+0.1073969566*i),u=Math.cbrt(0.0883024619*o+0.2817188376*r+0.6299787005*i),p=0.2104542553*s+0.793617785*d-0.0040720468*u,f=1.9779984951*s-2.428592205*d+0.4505937099*u,g=0.0259040371*s+0.7827717662*d-0.808675766*u;return[p,Math.hypot(f,g),(Math.atan2(g,f)*180/Math.PI+360)%360]}function xi([e,t,n]){let o=n*Math.PI/180,r=t*Math.cos(o),i=t*Math.sin(o),s=(e+0.3963377774*r+0.2158037573*i)**3,d=(e-0.1055613458*r-0.0638541728*i)**3,u=(e-0.0894841775*r-1.291485548*i)**3,p=(f)=>255*Math.min(1,Math.max(0,Ka(f)));return[p(4.0767416621*s-3.3077115913*d+0.2309699292*u),p(-1.2684380046*s+2.6097574011*d-0.3413193965*u),p(-0.0041960863*s-0.7034186147*d+1.707614701*u)]}function $o(e,t,n){let[o,r,i]=Ai(e),[s,d,u]=Ai(t);if(r<0.0001&&d<0.0001)return xi([o+(s-o)*n,0,i]);let p=u-i;if(p>180)p-=360;else if(p<-180)p+=360;return xi([o+(s-o)*n,r+(d-r)*n,i+p*n])}function vi(e,t,{move:n=!0,direction:o=1,stagger:r=0,all:i=!1}={}){let s=e.textContent;if(s===t&&!i)return;let d=[...s],u=[...t],p=d.length-u.length,f=u.map((g,k)=>{let T=y("span","d");T.append(y("span","g",g));let _=d[k+p]??"";if(!n||_===g&&(!i||g==="."))return T;if(T.style.setProperty("--i",String(k)),T.style.setProperty("--dir",String(o)),T.style.setProperty("--stagger",`${r}ms`),_)T.dataset.was=_;T.classList.add("roll");let A=(U)=>{if(U.animationName!=="roll-in")return;T.removeEventListener("animationend",A),T.classList.remove("roll"),delete T.dataset.was};return T.addEventListener("animationend",A),T});e.replaceChildren(...f)}var hn=(e,{delay:t=0,distance:n=6,duration:o=460}={})=>e.animate([{opacity:0,transform:`translateY(${n}px)`},{opacity:1,transform:"none"}],{duration:o,delay:t,easing:Lo,fill:"backwards"});var Ri=`/* Gauge 3 "Instrument": one flat face for the Work Status strip and the rail
   hero. The dial draws progress where the old progress rule sat; only
   transform, opacity and canvas move, plus the fold's grid-template-rows. */
:host {
  color-scheme: light dark;
  --t: .2s;
  --e: cubic-bezier(.2, .7, .2, 1);
  --fold: 320ms cubic-bezier(.35, 0, .2, 1);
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
/* Each row owns its height. A warning can stay while its neighbours close,
   and a quick second tap reverses from the current position. The small
   trace trades places with Output history on the same timing. */
.slot {
  display: grid;
  grid-template-rows: 1fr;
  transition: grid-template-rows var(--fold), opacity 230ms ease, visibility 0s;
}
.slot[inert] {
  grid-template-rows: 0fr;
  visibility: hidden;
  opacity: 0;
  transition-delay: 0s, 0s, 320ms;
}
.slot > div { overflow: hidden; min-height: 0; }
.rows { font-size: .9286rem; }
.slot:not([inert]) > .row {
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
.det { display: grid; grid-template-rows: 0fr; transition: grid-template-rows var(--fold); }
.row.open .det { grid-template-rows: 1fr; }
.in { min-height: 0; overflow: hidden; visibility: hidden; transition: visibility 0s 320ms; }
.in::after { content: ""; display: block; height: .5rem; }
.row.open .in { visibility: visible; transition-delay: 0s; }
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
`;var Do=`/* Gauge 3 "Instrument" tokens: the phase colours of the dial, the trace and
   the receipt, shared by the Work Status strip and the rail hero. Dark or
   light comes from \`data-oc-theme\` on <html>; face.js mirrors that attribute
   onto the shadow host so a :host selector can see it from in here. The canvas
   code reads the resolved values once per theme change, never per frame.
   Error and warning stay the host's --oc-error / --oc-warning. */
:root, :host {
  --g-write: #0a84c6;
  --g-step: #076694;
  --g-step-sub: #6041a8;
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
  --g-step: var(--g-write);
  --g-step-sub: #b8a3ff;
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
`;var Ht={zh:{unit:"tok/s",now:"当前",toolRunning:"工具执行中",runningTool:"运行",compactingNow:"正在整理上下文",waitingPermission:"等授权",waitingQuestion:"等回答",connecting:"连接中",reconnecting:"重连中",noService:"需在 设置 → 扩展 里允许本地服务",noAccess:"需在 设置 → 扩展 里允许 Gauge 读取会话",unreachable:"连不上服务端事件流",measured:"实测",estimated:"估计",noReasoning:"无推理数据",lastReply:"上轮",tooShort:"时长不足，无法测速",ended:"已结束",failed:"上轮失败",sessionTotals:"会话用量",facts:"引擎与设备",took:"用时",mostly:"主要是",totalMemory:"总内存",askYou:"等你",read:"读取提示",wait:"等待",write:"生成",thinking:"思考中",tool:"工具",speed:"平均速度",avg:"平均",firstWord:"首字",reading:"读取提示",newTokens:"新 token",compacting:"正在整理上下文",noReplyYet:"尚无回复",render:"渲染",queued:"排队",left:"剩余",model:"模型",cost:"已计费",tokens:"tokens",listValue:"按表价计",noPrice:"无公开价格",unpricedSteps:"无公开价格",olderNotPriced:"更早的步骤未计价",cacheHit:"缓存命中",clock30:"30秒",clock5:"5分钟",clock60:"1小时",clockAria:"生成速度时间轴，点按切换窗口",step:"单步",total:"累计",tree:"子代理",subagent:"子代理",engineHolds:"引擎载有",thisModel:"当前模型",ago:"前",memory:"内存",swap:"交换",pressure:"压力",normal:"正常",warning:"警告",critical:"严重"},en:{unit:"tok/s",now:"now",toolRunning:"running tool",runningTool:"Running",compactingNow:"Compacting",waitingPermission:"waiting for permission",waitingQuestion:"waiting for answer",connecting:"connecting",reconnecting:"reconnecting",noService:"Allow the local service in Settings → Extensions",noAccess:"Allow Gauge to read your sessions in Settings → Extensions",unreachable:"cannot reach the server stream",measured:"measured",estimated:"estimated",noReasoning:"no reasoning data",lastReply:"Last reply",tooShort:"too short to rate",ended:"ended",failed:"last turn failed",sessionTotals:"Session totals",facts:"Engine & machine",took:"Took",mostly:"Mostly",totalMemory:"Total",askYou:"waiting on you",read:"reading",wait:"waiting",write:"writing",thinking:"thinking",tool:"tools",speed:"Average",avg:"avg",firstWord:"First word",reading:"reading prompt",newTokens:"new tokens",compacting:"compacting",noReplyYet:"no reply yet",render:"render",queued:"queued",left:"left",model:"Model",cost:"Billed",tokens:"tokens",listValue:"At list price",noPrice:"no published price",unpricedSteps:"with no published price",olderNotPriced:"older steps not priced",cacheHit:"Cache hit",clock30:"30s",clock5:"5m",clock60:"1h",clockAria:"Generation clock. Tap to change the window",step:"step",total:"total",tree:"Subagents",subagent:"subagent",engineHolds:"Engine holds",thisModel:"this model",ago:"ago",memory:"Memory",swap:"Swap",pressure:"Pressure",normal:"normal",warning:"warning",critical:"critical"}};function Go(e,t=Ht.en){if(!e||e.state==="open")return"";if(e.state==="retrying")return t.reconnecting;return e.state==="off"?t.unreachable:t.connecting}var be=window.matchMedia("(prefers-reduced-motion: reduce)"),Fo=window.matchMedia("(prefers-reduced-motion: reduce)"),jn=(e)=>Boolean(e?.turn?.active||e?.status==="streaming"||e?.status==="tool");function yi(e){let t=e?.status==="streaming"||e?.status==="tool"?250:500,n=t-Date.now()%t;return n<25?n+t:n}function It(e,t){return e?.state==="saved"&&e.endedAt>0&&t-e.endedAt>=60000?e.endedAt:null}function ki(e,t,n,o,r,i,s){let d=[];for(let[p,f]of t??[]){if(f<=n||p>=o)continue;let g=(k)=>(r+(k-n)*(i-r)/(o-n)).toFixed(1);d.push(`M${g(Math.max(n,p))},${s}H${g(Math.min(o,f))}`)}let u=d.join(" ");if(e.getAttribute("d")!==u)e.setAttribute("d",u)}var Mi=(e=0)=>({pos:e,vel:0,acc:0});function Zr(e,t,n){e.acc+=Math.min(0.05,Math.max(0,n));while(e.acc>=0.004166666666666667)e.vel+=((t-e.pos)*196-e.vel*15.4)*0.004166666666666667,e.pos+=e.vel*0.004166666666666667,e.acc-=0.004166666666666667}var es=(e,t)=>Math.abs(e.pos-t)<=0.001&&Math.abs(e.vel)<=0.001;function Xt(e,t){e.pos=t,e.vel=0,e.acc=0}var Ya={width:92,height:54,cx:41.5,cy:48,radius:40.5,ticks:25,stroke:2,inner:0.77,quarter:0.68,needle:0.71,tail:0.15,base:4,hub:4.8,orbit:0},Ja={width:270,height:150,cx:135,cy:138,radius:117,ticks:61,stroke:2,inner:0.86,quarter:0.79,needle:0.77,tail:0.13,base:7,hub:8,orbit:9};function zn(e){let t=e.ownerDocument.createElement("i");t.style.position="absolute",t.style.width="0",t.style.height="0",t.style.visibility="hidden",e.append(t);let n=(i,s)=>{t.style.color=`var(${i}, ${s})`,t.style.color=`color-mix(in srgb, var(${i}, ${s}), transparent 0%)`;let d=getComputedStyle(t).color,u=(d.match(/-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi)||[]).map(Number);if(u.length<3)return[128,128,128,1];let p=d.startsWith("color(srgb ")?255:1;return[u[0]*p,u[1]*p,u[2]*p,u[3]??1]},o=(i,s)=>{let d=parseFloat(getComputedStyle(t).getPropertyValue(i));return Number.isFinite(d)?d:s},r={write:n("--g-write","#62d0ff"),read:n("--g-read","#ffb547"),tool:n("--g-tool","#b48cff"),land:n("--g-land","#79e3a3"),render:n("--g-render","#ff8fc7"),tick:n("--g-tick","rgba(128,128,128,.12)"),peak:n("--g-peak","#f2f2f3"),bg:n("--oc-bg","#08090a"),muted:n("--oc-muted","#888"),warning:n("--oc-warning","#fb0"),error:n("--oc-error","#f66"),arc:{write:n("--g-arc-write","var(--g-write)"),read:n("--g-arc-read","var(--g-read)"),tool:n("--g-arc-tool","var(--g-tool)"),land:n("--g-arc-land","var(--g-land)"),render:n("--g-arc-render","var(--g-render)")},litFloor:o("--g-lit-floor",0.45),bandTint:o("--g-band-tint",0.28)};return t.remove(),r}var Ve=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,Ho=(e,t,n)=>[0,1,2].map((o)=>Math.round(e[o]+(t[o]-e[o])*n)),mt=(e)=>Math.max(0,Math.min(1,e)),Qa=(e)=>1-(1-e)**3,ts=(e)=>e<0.5?4*e**3:1-(-2*e+2)**3/2,ns=0.6,Za=0.8,Ci=1.0166666666666666;function Ii(e,t,n){let o=e.getContext("2d"),r=zn(t),i=n?Ja:Ya,{width:s,height:d,cx:u,cy:p,radius:f,ticks:g}=i,k=g-1,T=Array.from({length:g},(b,C)=>{let V=C/k,B=Math.PI+V*Math.PI,h=Math.cos(B),M=Math.sin(B),K=f*(C%(k/4)===0?i.quarter:i.inner);return{f:V,x1:u+h*K,y1:p+M*K,x2:u+h*f,y2:p+M*f}}),_="idle",A=0,U=0,ee=!1,F=0,E=0,z=0,ne=50,Z=50,I=Mi(),W=1/0,P=1/0,ie=1/0,q=1/0,R=0,v=0,Ae=[...r.arc.write],he=0,fe=0,xe=0,ce=new Float32Array(g),L=new Float32Array(g),w=0,Ne="";function de(){let b=Math.min(2,window.devicePixelRatio||1),C=Math.round(s*b),V=Math.round(d*b);if(e.width!==C||e.height!==V)e.width=C,e.height=V;o.setTransform(b,0,0,b,0,0)}function Se(){if(!Number.isFinite(W))return 0;return W<0.36?ts(W/0.36):W<1?1-ts((W-0.36)/0.64):0}let pe=(b)=>mt(b/Math.max(1,ne));function le(){if(_==="writing")return F/Math.max(1,ne);if(_==="reading")return U+(Re()?Me():0);if(_==="render")return U;if(_==="idle")return Number.isFinite(P)?v:0;return 0}let x=()=>_==="idle"&&!ue()&&E>0?1:0,N=()=>(_==="tool"||_==="chase-read")&&!be.matches,Y=1800,ke=250,Ue=150,_e=0.05,ve=0.35,Re=()=>_==="reading"&&ee&&!be.matches&&!ue(),Ee=null,Ye=(b)=>Math.max(0,b-(Ee??b))%(Y+ke),We=(b)=>{let C=Ye(b);if(C>=Y)return 1;let V=C/Y;return V<0.5?2*V*V:1-(-2*V+2)**2/2},Be=(b)=>{let C=Ye(b);if(C<Ue)return C/Ue;if(C<=Y)return 1;return 1-(C-Y)/ke},Oe=4,Me=()=>Math.min(Math.sin(Math.PI*mt(We(w)))*(Oe/180),0.027777777777777776),ye=250,D=null,ue=()=>Number.isFinite(ie),Pe=()=>_==="reading"||_==="chase-read"?r.arc.read:_==="tool"?r.arc.tool:_==="render"?r.arc.render:_==="waiting"?r.warning:_==="failed"?r.error:r.arc.write,l=()=>ue()||_==="writing"||_==="reading"||_==="render"?1:0;function a(){if(ue())return mt(I.pos);if(_==="reading"||_==="render")return U;return _==="writing"?mt(I.pos):0}function m(b){if(D&&b-D.ts>=ye)D=null;let C=a(),V=_==="waiting"||_==="failed",B=_==="tool"||_==="chase-read",h=Re(),M=h?We(b):0,K=h?Be(b):0,G=k/4,j=be.matches?G:b/1500%1*g,H=r.litFloor,ae=r.bandTint,me=(Ie)=>C>0?mt((C-Ie)*k+1)*(H+(1-H)*Math.min(1,Ie/Math.max(C,0.01))**2):0;for(let Ie=0;Ie<g;Ie++){let De=Ie/k,Ge=0;if(V)Ge=0.4;else if(B&&!ue()){let Ze=(j-Ie+g)%g;Ge=be.matches?Ze<=G?1:0:Ze<G?(1-Ze/G)**1.3:Ze>g-1?Ze-(g-1):0}else if(h){let Ze=(De-M)/_e;Ge=Math.max(ae,Math.exp(-Ze*Ze)*K)}else if(D){let Ze=mt((b-D.ts)/ye),ut=(De-D.at)/_e;Ge=Math.max(me(De),Math.max(ae,Math.exp(-ut*ut)*D.fade)*(1-Ze))}else if(C>0)Ge=me(De);else if(ee&&_==="reading")Ge=ae;L[Ie]=Ge}}let O=()=>{for(let C=0;C<g;C++)if(Math.abs(ce[C]-L[C])>0.004)return!0;let b=Pe();return Math.abs(a()-fe)>0.002||Math.abs(l()-he)>0.01||Math.abs(x()-xe)>0.01||Math.abs(b[0]-Ae[0])+Math.abs(b[1]-Ae[1])+Math.abs(b[2]-Ae[2])>2};function oe(b){let C=Pe(),V=Math.min(1,b*9);Ae=$o(Ae,C,V),he+=(l()-he)*Math.min(1,b*8),xe+=(x()-xe)*Math.min(1,b*9);let B=a();fe+=(B-fe)*Math.min(1,b*(B<fe?11:28));let h=Re()||D?8:2.8;for(let M=0;M<g;M++)ce[M]=L[M]>=ce[M]?ce[M]+(L[M]-ce[M])*Math.min(1,b*30):Math.max(L[M],ce[M]-b*h);if(!O())J()}function J(){Ae=[...Pe()],he=l(),xe=x(),fe=a(),ce.set(L)}let ge=()=>Ae.map(Math.round);function ht(){return Math.abs(I.vel)>0.001||Math.abs(le()-I.pos)>0.001||Math.abs(A-U)>0.001||Number.isFinite(W)||Number.isFinite(P)||ue()||Number.isFinite(q)||R>0||ne!==Z||N()||Re()||Boolean(D)||O()}function Ce(b,C,V,B,h,M){if(V-C<=0.001)return;o.strokeStyle=Ve(B,h),o.lineWidth=M,o.beginPath(),o.arc(u,p,b,Math.PI*(1+C),Math.PI*(1+V)),o.stroke()}function kt(b,C,V,B,h){let M=Math.PI*(1+C);o.fillStyle=Ve(V,B),o.beginPath(),o.arc(u+Math.cos(M)*b,p+Math.sin(M)*b,h,0,7),o.fill()}function Dn(b,C){o.strokeStyle=C,o.lineWidth=i.stroke,o.beginPath(),o.moveTo(b.x1,b.y1),o.lineTo(b.x2,b.y2),o.stroke()}function bt(b,C,V,B){let h=f*(1-i.inner),M=i.orbit?10:2;o.lineCap="butt",Ce(f-h/2,b,C,V,0.07*B,h+M),Ce(f-h/2,b,C,V,0.11*B,h+2),o.lineCap="round"}function sn(b,C,V){let B=Math.PI*(1+b),h=f*(1+i.inner)/2,M=u+h*Math.cos(B),K=p+h*Math.sin(B),G=-Math.sin(B)*h*0.28,j=Math.cos(B)*h*0.28,H=o.createLinearGradient(M-G,K-j,M+G,K+j);for(let ae of[0,0.25,0.5,0.75,1])H.addColorStop(ae,Ve(C,ve*V*Math.sin(Math.PI*ae)**2));o.lineCap="butt",o.lineWidth=f*(1-i.inner)+(i.orbit?8:2),o.strokeStyle=H,o.beginPath(),o.arc(u,p,h,Math.PI*(1+Math.max(0,b-0.1)),Math.PI*(1+Math.min(1,b+0.1))),o.stroke(),o.lineCap="round"}function tr(b,C,V){let B=Math.PI+Math.max(-0.04,Math.min(1.03,b))*Math.PI,h=Math.cos(B),M=Math.sin(B),K=(G,j)=>[u+h*G-M*j,p+M*G+h*j];o.fillStyle=Ve(C,V),o.beginPath(),o.moveTo(...K(-f*i.tail,i.base*0.28)),o.lineTo(...K(0,i.base/2)),o.lineTo(...K(f*i.needle,0.6)),o.lineTo(...K(f*i.needle,-0.6)),o.lineTo(...K(0,-i.base/2)),o.lineTo(...K(-f*i.tail,-i.base*0.28)),o.closePath(),o.fill()}function nr(b,C){let V=Math.max(-0.04,I.pos);tr(V,b,1),o.fillStyle=Ve(r.bg,1),o.strokeStyle=Ve(b,1),o.lineWidth=i.stroke,o.beginPath(),o.arc(u,p,i.hub,0,7),o.fill(),o.stroke(),o.fillStyle=Ve(C,1),o.beginPath(),o.arc(u,p,i.hub*0.36,0,7),o.fill()}function so(){if(!n)return;let b=_==="reading"&&!ee||_==="render"?"100%":_==="writing"||_==="idle"?String(Z):"";if(n.textContent!==b)n.textContent=b,n.parentElement.dataset.active=String(Boolean(b))}function Pt(b){de(),o.clearRect(0,0,s,d),o.lineCap="round",so();let C=ge(),V=(_==="tool"||_==="chase-read")&&!ue(),B=f+i.orbit;if(i.orbit)Ce(B,0,1,r.tick,r.tick[3],2);if(fe>0.004)bt(0,fe,C,1);if(Re())sn(We(b),C,Be(b));else if(D){let H=mt((b-D.ts)/ye);sn(D.at,C,D.fade*(1-H))}if(V&&!be.matches){let H=Math.min(1,b/1500%1*g/k);if(bt(Math.max(0,H-0.22),H,C,1),i.orbit)Ce(B,Math.max(0,H-0.22),H,C,0.9,2.5),kt(B,H,C,0.22,8),kt(B,H,C,1,3)}let h=a(),M=Ho(C,r.peak,0.45);for(let H=0;H<g;H++){let ae=T[H];if(Dn(ae,Ve(r.tick,r.tick[3])),ce[H]>0.004){let me=!V&&h>0&&ae.f<=h+1/k&&ae.f>h-1/k;Dn(ae,Ve(me?M:C,ce[H]))}}let K=Math.max(v,pe(E));if(R>0){let H=K*ts(Number.isFinite(P)?mt(P):1);bt(0,H,r.arc.land,1.5*R);for(let ae of T){if(ae.f>H+0.001)break;let me=Number.isFinite(P)&&H-ae.f<2.5/k;Dn(ae,Ve(me?Ho(r.arc.land,r.peak,0.65):r.arc.land,R))}if(i.orbit)Ce(B,0,H,r.arc.land,R,2.5)}let G=pe(E);if(xe>0.004&&_==="idle"&&!ue()&&E>0){if(!(z>0&&Math.abs(G-pe(z))*k<=2)){let ae=Math.PI*(1+G),me=Math.cos(ae),Ie=Math.sin(ae),De=i.orbit?B-5.5:f*i.inner-1,Ge=i.orbit?B+5.5:f+1;o.strokeStyle=Ve(r.arc.write,0.9*xe),o.lineWidth=i.stroke,o.beginPath(),o.moveTo(u+me*De,p+Ie*De),o.lineTo(u+me*Ge,p+Ie*Ge),o.stroke()}}if(i.orbit){if(fe>0.004&&h>0)Ce(B,0,fe,C,0.9,2.5),kt(B,fe,C,0.22,8),kt(B,fe,C,1,3);else if(fe>0.004)Ce(B,0,fe,C,0.9-0.5*(1-he),2.5);if(z>0&&(_==="writing"||_==="idle")&&!ue())kt(B,pe(z),r.bg,1,4.5),kt(B,pe(z),r.error,1,2.6)}else if(fe>0.004&&h>0)kt(f,fe,C,0.25,5);if(Number.isFinite(q)){let H=Math.PI*(1+K),ae=i.orbit?B:f,me=Qa(q);o.strokeStyle=Ve(r.arc.land,0.8*(1-me)*(_==="idle"?1:R)),o.lineWidth=1.5,o.beginPath(),o.arc(u+Math.cos(H)*ae,p+Math.sin(H)*ae,2+me*(i.orbit?16:6),0,7),o.stroke()}let j=Ho(r.peak,r.bg,0.38);nr(Ho(j,r.peak,he),he>0.5?C:_==="idle"&&E>0?r.arc.write:r.muted)}function io(b){let C=_;_=b.phase,ee=Boolean(b.indeterminate),A=Number.isFinite(b.share)?mt(b.share):0,F=Number.isFinite(b.speed)?Math.max(0,b.speed):0,E=Number.isFinite(b.lastSpeed)?Math.max(0,b.lastSpeed):0,z=Number.isFinite(b.peak)?Math.max(0,b.peak):0;let V=Math.max(50,z,E,_==="writing"?F:0);if(Z=Math.ceil(V/50)*50,_!=="reading"||ee||b.still||be.matches)D=null;else if(Ee!==null)D={at:We(w),fade:Be(w),ts:w};if(!Re())Ee=null;if(ee||_!==C&&(_==="reading"||_==="render"))U=0;if(b.still||be.matches){if(ne=Z,U=A,W=P=q=1/0,R=0,!ue())Xt(I,le())}else if(_!=="writing")W=1/0;if(m(w),(b.still||be.matches)&&!ue())J();e.classList.toggle("dim",_==="dropped");let B=[_,A.toFixed(3),E,z,Z,be.matches,e.width].join("|");if(B!==Ne||ht())Ne=B,Pt(w)}function an(){if(_!=="idle"||be.matches)return;P=0,q=1/0,R=1,v=mt(I.pos)}function Gn(){if(be.matches||_==="dropped")return;ie=0,Xt(I,0),fe=he=0,ce.fill(0),m(w),Pt(w)}function Fn(b,C){if(w=C,Re()&&Ee===null)Ee=C;let V=!1;if(ne!==Z){if(ne+=(Z-ne)*Math.min(1,b*2.5),Math.abs(Z-ne)<=0.5)ne=Z;V=!0}if(U!==A){if(U+=(A-U)*Math.min(1,b*7),be.matches||Math.abs(A-U)<=0.001)U=A;V=!0}let B=le();if(ue()){ie+=b;let h=ie<ns?1:B;if(Zr(I,h,b),I.pos>Ci){if(I.pos=Ci,I.vel>0)I.vel=0}if(ie>=ns+Za||ie>=ns&&es(I,h))ie=1/0,Xt(I,le());V=!0}else if(be.matches){if(I.pos!==B||I.vel!==0)Xt(I,B),V=!0}else if(Math.abs(I.vel)>0.001||Math.abs(B-I.pos)>0.001){if(Zr(I,B,b),es(I,B))Xt(I,B);V=!0}else if(I.pos!==B||I.vel!==0)Xt(I,B),V=!0;if(Number.isFinite(W)){if(W+=b,W>=1)W=1/0;V=!0}if(_!=="idle"&&R>0){if(R=Math.max(0,R-b/0.15),!R)P=q=1/0;V=!0}else if(Number.isFinite(P)){if(P+=b/0.55,P>=1)P=1/0,q=0;V=!0}else if(R>0)R=Math.max(0,R-b*1.1),V=!0;if(Number.isFinite(q)){if(q+=b/0.7,q>=1)q=1/0;V=!0}if(N())V=!0;if(Re()||D)V=!0;if(m(C),O())oe(b),V=!0;if(V)Pt(C);return V}function ao(){_="idle",ee=!1,A=U=F=E=z=0,D=null,Ee=null,Xt(I,0),W=P=ie=q=1/0,R=0,ne=Z=50,Ne="",e.classList.remove("dim"),m(w),J(),Pt(w)}function jt(){r=zn(t),Ne="",m(w),J(),Pt(w)}function or(){Ee=D=null,W=P=ie=q=1/0,R=0,ne=Z,U=A,Xt(I,le()),Ne="",m(w),J(),Pt(w)}return e.__gaugeDial=()=>({phase:_,pos:I.pos,vel:I.vel,target:le(),ceiling:ne,mark:xe,markAt:pe(E),landing:R,ig:Number.isFinite(W)?W:null,env:Se(),lit:_==="writing"?mt(I.pos):null,colour:ge(),bandAt:Re()?We(w):null,dissolve:D?mt((w-D.ts)/ye):null}),{set:io,frame:Fn,busy:ht,land:an,ignite:Gn,reset:ao,retheme:jt,still:or}}var at=30,el=3,Mn=2;function wi(e,t,n){let o=e.querySelector("canvas"),r=o.getContext("2d"),i=e.querySelector(".win"),s=zn(n),d=No(),u=[30,300,3600],p=u[0],f=null,g=[],k=1,T=0,_=0,A=null,U,ee="idle",F="",E=!1,z=null,ne=0,Z=!1,I=null,W=1,P=8,ie=()=>(z??R()).map(Math.round),q=(x)=>I===null?1:Math.min(1,Math.max(0,(x-I)/1000)),R=()=>ee==="reading"||ee==="chase-read"?s.read:ee==="tool"?s.tool:ee==="render"?s.render:s.write;function v(){W=Math.max(1,o.getBoundingClientRect().width),P=i.offsetWidth}function Ae(){let x=Math.min(2,window.devicePixelRatio||1),N=Math.round(W*x),Y=Math.round(at*x);if(o.width!==N||o.height!==Y)o.width=N,o.height=Y;return r.setTransform(x,0,0,x,0,0),W}function he(x){r.moveTo(x[0].x,x[0].y);for(let N of qr(x))r.bezierCurveTo(N.c1x,N.c1y,N.c2x,N.c2y,N.x,N.y)}function fe(x,N,Y,ke,Ue,_e,ve,Re,Ee){if(r.clearRect(0,0,o.width,o.height),r.save(),Ee<1)r.beginPath(),r.rect(0,0,x*(1-(1-Ee)**3)+6,at),r.clip();ce(x,N,Y,ke,Ue,_e,ve,Re),r.restore()}function xe(x){let N=r.createLinearGradient(0,0,x*0.35,0);N.addColorStop(0,"rgba(0,0,0,1)"),N.addColorStop(1,"rgba(0,0,0,0)"),r.globalCompositeOperation="destination-out",r.fillStyle=N,r.fillRect(0,0,x*0.35,at),r.globalCompositeOperation="source-over"}function ce(x,N,Y,ke,Ue,_e,ve,Re){for(let[D,ue]of _e??[]){if(ue<=N||D>=N+Y)continue;let Pe=(Math.max(N,D)-N)*x/Y,l=(Math.min(N+Y,ue)-N)*x/Y,a=Math.max(2,l-Pe);if(r.fillStyle=Ve(s.read,0.7),r.beginPath(),r.roundRect)r.roundRect(Pe,at-2,a,2,1);else r.rect(Pe,at-2,a,2);r.fill()}if(ve||ke.length<2){r.beginPath(),r.moveTo(0,at-Mn),r.lineTo(x,at-Mn),r.strokeStyle=ve?Ve(s.muted,0.8):Ve(ie(),0.45),r.lineWidth=1.4,r.lineCap="round",r.stroke(),xe(x);return}let Ee=Ue.map((D)=>({x:(D.t-N)*x/Y,y:at-Mn-Math.min(1,Math.max(0,D.v))*(at-el-Mn)}));if(ke[0].v===0&&Ee[0].x>0.5)Ee.unshift({x:0,y:at-Mn});if(ke.at(-1).v===0)Ee.at(-1).y=at-Mn;let Ye=r.createLinearGradient(0,0,0,at);Ye.addColorStop(0,Ve(s.write,0.3)),Ye.addColorStop(1,Ve(s.write,0)),r.beginPath(),he(Ee),r.lineTo(Ee.at(-1).x,at),r.lineTo(Ee[0].x,at),r.closePath(),r.fillStyle=Ye,r.fill();let We=r.createLinearGradient(0,0,x,0),Be=[];for(let[D,ue]of _e??[]){let Pe=Math.max(N,D),l=Math.min(N+Y,ue);if(l>Pe)Be.push([(Pe-N)*x/Y,"read"],[(l-N)*x/Y,"write"])}let Oe=f?.doing;if(Oe?.kind==="tool"||Oe?.kind==="compaction"){let D=Math.max(N,N+Y-Oe.ms);if(N+Y>D)Be.push([(D-N)*x/Y,Oe.kind==="tool"?"tool":"read"],[x,"write"])}Be.sort((D,ue)=>D[0]-ue[0]);let Me="write",ye=(D,ue)=>We.addColorStop(Math.max(0,Math.min(1,D/x)),Ve(s[ue],0.25+0.75*Math.min(1,D/x)));ye(0,Me);for(let[D,ue]of Be){if(ue===Me)continue;ye(D,Me),ye(D,ue),Me=ue}if(ye(x,Me),r.beginPath(),he(Ee),r.strokeStyle=ve?Ve(s.muted,0.8):We,r.lineWidth=1.4,r.lineJoin="round",r.lineCap="round",r.stroke(),Re&&!ve){let D=Ee.at(-1),ue=Math.min(D.x,x-4),Pe=Oe?.kind==="tool"?s.tool:f?.gauge?.prompt||f?.gauge?.reading?s.read:f?.gauge?.render&&f?.status==="idle"?s.render:s.write;for(let[l,a]of[[5.5,0.22],[2.2,1]])r.fillStyle=Ve(Pe,a),r.beginPath(),r.arc(ue,D.y,l,0,7),r.fill()}xe(x)}let L=()=>A===null&&!be.matches&&(f?.status==="streaming"||Boolean(f?.turn?.active));function w(x,N=!1){if(!f||e.disabled)return;let Y=L(),ke=f.status==="streaming"&&p===30?0:200,Ue=R();if(!z||be.matches)z=[...Ue];else{let m=Math.min(0.3,Math.min(1,Math.max(0,x-ne)/1000*9));z=$o(z,Ue,m)}if(ne=x,Z=Ue.some((m,O)=>Math.abs(m-z[O])>2),!Z)z=[...Ue];let _e=be.matches?1:q(x);if(_e>=1)I=null;let ve=Z||_e<1;if(Y&&!N&&!ve&&x-_<ke)return;let Re=!Y&&E;E=Y;let Ee=Y?Math.min(1500,Math.max(0,x-T)):0,Ye=p*1000,We=g.at(-1)?.t,Be=A!==null?A:Y?f.generatedAt+Ee:We&&f.generatedAt-We<Ye?We:f.generatedAt,Oe=Be-Ye,Me=Math.max(40,Ae()-P-8),ye=g.filter((m)=>m.t>=Oe&&m.t<=Be),D=Math.max(1,...ye.map((m)=>m.v));k=Y?gi(k,[D],Math.min(200,x-_)):D,_=x;let ue=d(ye.map((m)=>({t:m.t,v:m.v/k})),x,!Y),Pe=!ye.some((m)=>m.v>0),l=f.gauge?.bands,a=[p,A??"",Me,o.width,o.height,ee,Pe,ye.length,ye[0]?.t??0,ye.at(-1)?.t??0,ye.at(-1)?.v??0,Math.round(k*10),l?.length??0,l?.at(-1)?.[1]??0,f?.doing?.kind??"",Math.round((f?.doing?.ms??0)/1000)].join("|");if(!N&&!Y&&!Re&&!ve&&a===F)return;F=a,fe(Me,Oe,Ye,ye,ue,l,Pe,Y,_e)}function Ne(x,N,Y,ke=!1){let Ue=performance.now();if(Y)ee=Y;if(f!==x)T=Ue;f=x,U=N,A=x?It(x.recording,x.generatedAt):null;let _e=p===3600&&x?.seriesWide?.v?.length?"seriesWide":p>30?"seriesLong":"series";g=x?kn(x,x[_e]?.v?.length?_e:"series"):[];let ve=p===30?U.clock30:p===300?U.clock5:U.clock60;if(i.textContent=A===null?ve:`${ve} · ${U.ended}`,!e.disabled)v();e.setAttribute("aria-label",`${U.clockAria}: ${i.textContent}`),e.title=A===null?i.textContent:`${i.textContent} · ${new Date(A).toLocaleString()}`,w(Ue,ke)}function de(){p=u[0],k=1,f=null,ee="idle",F="",E=!1,z=null,Z=!1,I=null,d([],0),r.clearRect(0,0,o.width,o.height)}function Se(){s=zn(n),F="",z=null,w(performance.now(),!0)}e.addEventListener("click",()=>{p=u[(u.indexOf(p)+1)%u.length],k=1,d([],0),Ne(f,U,void 0,!0),t?.()});function pe(){if(be.matches||!f)return;I=performance.now(),w(I)}function le(){return L()||Z||I!==null}return{update:Ne,paint:w,reset:de,retheme:Se,reveal:pe,animating:le,get seconds(){return p}}}var Ni=24;function Li(e){let t=Number(e?.total)||0,n=Number(e?.cache)||0,o=Number(e?.processed)||0,r=Number(e?.timeMs)||0,i=t-n;if(!(i>0))return{share:1,leftMs:null};let s=Math.min(i,Math.max(0,o-n)),d=s/i,u=s>0&&r>0&&d<1?(i-s)*r/s:null;return{share:d,leftMs:u}}var Ui=(e,t)=>t?`${e} · ${t}`:e,tl=(e)=>e.length>Ni?`${e.slice(0,Ni-1)}…`:e;function qn(e,t){if(!e)return null;let n=Qt(e.ms);if(e.kind==="compaction")return Ui(t.compactingNow,n);if(e.kind==="tool"){let o=typeof e.name==="string"&&e.name?tl(e.name):"";return Ui(o?`${t.runningTool} ${o}`:t.toolRunning,n)}return null}var Pi=(e)=>{let t=e.trim();if(!t)return"";let o=(t.split(":")[0]??"").toLowerCase();return o.endsWith("-gguf")?o.slice(0,-5):o},$i=(e,t)=>{let n=Pi(e),o=Pi(t);if(!n||!o)return!1;if(n===o)return!0;return n.endsWith(`/${o}`)||o.endsWith(`/${n}`)};var Yn=["read","wait","write","tool"],Zt=(e,t)=>t==="read"?e.readMs:t==="wait"?e.waitMs:t==="write"?e.writeMs:e.toolMs,Di=(e)=>{let t=null;for(let n of Yn)if(Zt(e,n)>0&&(t===null||Zt(e,n)>Zt(e,t)))t=n;return t},Gi=(e)=>{let t=e;if(!t||typeof t!=="object")return null;if(![t.totalMs,t.readMs,t.waitMs,t.writeMs,t.toolMs].every((r)=>typeof r==="number"&&Number.isFinite(r)&&r>=0))return null;let o=t;if(o.totalMs<=0||Math.abs(o.readMs+o.waitMs+o.writeMs+o.toolMs-o.totalMs)>1)return null;return o};var lt="—",os=(e)=>Number.isFinite(e)?e===0?"0":e.toFixed(e>=100?0:1):lt,rs=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:lt,Xo=(e)=>`${100*Math.max(0,Math.min(1,e||0))}%`,Cn=(e)=>{if(!Number.isFinite(e))return lt;let t=Math.round(e/1000);if(t<60)return`${e<1e4?(e/1000).toFixed(1):t}s`;if(t<3600)return`${Math.floor(t/60)}m${t%60?` ${t%60}s`:""}`;return Qt(t*1000)},rt=(e,t)=>{if(e.textContent!==t)e.textContent=t};function Fi(e,{onWindow:t,totals:n=!1,expandedClock:o}={}){if(o)e.dataset.dial="large";let r=e.attachShadow({mode:"open"}),i=y("div");i.id="root",i.innerHTML=`
    <button type="button" class="hero" aria-expanded="false" aria-controls="facts">
      <span class="dial-face" aria-hidden="true">
        <canvas class="dial"></canvas>
        ${o?'<span class="dial-scale"><span>0</span><span class="dial-limit"></span></span>':""}
      </span>
      <span class="tx">
        <span class="nm"><span class="value">—</span><span class="unit" hidden></span></span>
        <span class="state"></span>
      </span>
      <svg class="chev" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4.5 2.5L8 6l-3.5 3.5"/></svg>
    </button>
    <div class="slot clock-slot" inert><div>
      <button type="button" class="sparkrow" disabled>
        <canvas class="trace" aria-hidden="true"></canvas>
        <span class="win" aria-hidden="true"></span>
      </button>
    </div></div>
    <div class="receipt" hidden><div class="receipt-in"></div></div>
    <div class="fold"><div class="rows" id="facts" role="group"></div></div>`,r.append(y("style","",`${Do}
${Ri}`),i);let s=(h)=>i.querySelector(h),d=s(".hero"),u=s(".value"),p=s(".unit"),f=s(".state"),g=s(".sparkrow"),k=s(".clock-slot"),T=s(".receipt"),_=s(".fold"),A=Ii(s(".dial"),i,s(".dial-limit")),U=wi(g,t,i),ee=s(".rows"),F=new Map,E=Ht.en,z=!1,ne=null,Z=!0,I=null,W="",P="",ie=null,q=null,R=null,v=null,Ae=0,he=null,fe=!1,xe=null,ce=500,L=null,w=0,Ne=0,de=!1,Se=()=>!Z&&!document.hidden&&!be.matches;function pe(h=!1){let M=document.documentElement?.dataset?.ocTheme??"";if(!h&&(e.dataset.ocTheme??"")===M)return;e.dataset.ocTheme=M,A.retheme(),U.retheme()}new MutationObserver(()=>pe()).observe(document.documentElement,{attributes:!0,attributeFilter:["data-oc-theme"]});function le(){let h=I?.gauge?.mac,M=h?.pressure==="warning"||h?.pressure==="critical",K=0;d.setAttribute("aria-expanded",String(z));for(let[G,j]of F){let H=z;if(G==="memory")H=I?.gauge?.macSupported!==!1&&(z||M);if(G==="tree")H=z&&I?.subagents?.running>0;if(!H&&ne===G)ne=null;let ae=H&&ne===G;if(j.slot.inert=!H,H)j.row.style.setProperty("--i",String(K++));j.row.classList.toggle("open",ae),j.button.setAttribute("aria-expanded",String(ae)),j.detail.inert=!ae}}d.addEventListener("click",()=>{if(z=!z,!z)ne=null;if(le(),I)kt(I,Boolean(It(I.recording,I.generatedAt)))});function x(h){let M=y("div","slot");M.inert=!0;let K=y("div","row");K.dataset.fact=h,K.innerHTML=`<button type="button" class="line" aria-expanded="false" aria-controls="detail-${h}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${h}"></div></div>`;let G=K.querySelector("button"),j={slot:M,row:K,button:G,label:K.querySelector(".k"),value:K.querySelector(".v"),detail:K.querySelector(".in")};return G.addEventListener("click",()=>{ne=ne===h?null:h,le()}),F.set(h,j),M.append(K),ee.append(M),j}function N(h){let M=y("div","item"),K=y("span","k"),G=y("span","v");return M.append(K,G),h.append(M),(j,H,ae=!1)=>{M.hidden=ae,rt(K,E[j]),rt(G,H)}}function Y(h,M){let K=y("div","meters"),G=Array.from({length:M},()=>{let j=y("div","meter"),H=y("i","fill");return j.append(H),K.append(j),H});return h.append(K),G}let ke=x("reply"),Ue=x("tree"),_e=x("model"),ve=x("memory"),Re=y("div","segs"),Ee=y("div","sub"),Ye=Yn.map((h)=>y("i",`seg ${h}`));Re.append(...Ye),ke.detail.append(Re,Ee);let We=N(ke.detail),Be=N(ke.detail),Oe=N(ke.detail),Me=N(_e.detail),ye=N(_e.detail),D=N(_e.detail),[ue,Pe]=Y(_e.detail,2),l=N(_e.detail),a=y("div","sub id");_e.detail.append(a);let m=n?y("div","totals-grid"):null;if(m)m.setAttribute("role","group"),_.after(m);let O=m&&Uo(m),[oe]=Y(ve.detail,1),J=N(ve.detail),ge=N(ve.detail),ht=N(ve.detail),Ce="";function kt(h,M){let K=h?.gauge,G=K?.lastTurn,j=Gi(G?.split),H=jn(h),ae=G?.askMs>=1000?G.askMs:0,me=j?Di(j):null,Ie=ae>0&&(!me||ae>Zt(j,me));rt(ke.label,E.took);let De=j?Cn(j.totalMs+(Ie?ae:0)):lt,Ge=Number.isSafeInteger(G?.tokens)&&G.tokens>0?G.tokens:null;rt(ke.value,z&&Ge!==null?`${De} · ${Ge.toLocaleString(e.lang==="zh"?"zh-CN":"en-US")} ${E.tokens}`:De);let Ze=Yn.filter((ot)=>j&&Zt(j,ot)>=50).map((ot)=>`${Cn(Zt(j,ot))} ${E[ot]}`);if(ae)Ze.push(`${Cn(ae)} ${E.askYou}`);rt(Ee,Ze.join(" · ")),Re.hidden=!j,Ye.forEach((ot,Xn)=>{ot.style.width=Xo(j?Zt(j,Yn[Xn])/j.totalMs:0)});let ut=!M&&!H&&G?.endedAt&&G.endedAt!==xe&&fe;if(ut)A.land();if(ut&&Se())R?.cancel(),R=Re.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});let Mt=j?[`${E.took} <b>${De}</b>`,Ge!==null?`<b>${Ge.toLocaleString(e.lang==="zh"?"zh-CN":"en-US")}</b> ${E.tokens}`:""].filter(Boolean).join(" · "):"";tr(H||z?"":Mt,Boolean(ut)),xe=G?.endedAt,fe=H,We("mostly",Ie?E.askYou:me?E[me]:lt);let lo=G?.tokensPerSecond;Be("speed",Number.isFinite(lo)?`${os(lo)} ${E.unit} · ${G.source==="estimate"?E.estimated:E.measured}`:lt),Oe("firstWord",Cn(H?h.live?.ttftMs:G?.ttftMs??h?.live?.ttftMs));let zt=K?.chatModel,At=K?.model,xt=h?.cost;rt(_e.label,E.model),rt(_e.value,zt?.name||lt),rt(a,zt?.id||"");let nt=[zt&&At&&$i(zt.id,At.id)?E.thisModel:At?.name,At?.quant].filter(Boolean).join(" · ");_e.button.title=[zt?.id,At&&`${E.engineHolds}: ${nt}`].filter(Boolean).join(" · "),l("engineHolds",nt||lt),Me("cost",Ot(xt?.billed?.total));let Ke=xt?.mode==="api"&&Number.isFinite(xt.total)&&(xt.coverage>0||!xt.lowerBound);ye("listValue",Ke?`${xt.lowerBound?"≥ ":""}${Ot(xt.total)}`:h?.totals?.steps?E.noPrice:lt);let je=h?.live?.lastStep,et=je&&je.total-je.tokens+je.cacheRead+je.cacheWrite,Ct=et>0?je.cacheRead/et:null,ln=h?.totals?.prompt>0?h.totals.cacheHitRate:null;if(D("cacheHit",ln===null?lt:`${Ct===null?lt:Jt(Ct,0)} ${E.step} · ${Jt(ln,0)} ${E.total}`),ue.style.width=Xo(Ct),Pe.style.width=Xo(ln),m){if(m.hidden=!h?.totals,!m.hidden)Kn(O,h,Se())}let st=K?.mac;rt(ve.label,E.memory);let qt=["warning","critical"].includes(st?.pressure);rt(ve.value,`${rs(st?.usedBytes)}${qt?` · ${E[st.pressure]}`:""}`),ve.row.classList.toggle("warning",st?.pressure==="warning"),ve.row.classList.toggle("critical",st?.pressure==="critical"),J("totalMemory",rs(st?.totalBytes)),ge("swap",rs(st?.swapUsedBytes)),ht("pressure",E[st?.pressure]??lt),oe.style.width=Xo(st?.totalBytes>0?st.usedBytes/st.totalBytes:0);let $t=h?.subagents?.active??[];rt(Ue.label,E.tree),rt(Ue.value,String(h?.subagents?.running??0));let Hn=$t.map((ot,Xn)=>[ot.title||`${E.subagent} ${Xn+1}`,`${os(ot.tps)} ${E.unit}`,Number.isFinite(ot.generated)&&`${we(ot.generated)} ${E.tokens}`].filter(Boolean).join(" · "));if(h?.subagents?.running>$t.length)Hn.push(`+${h.subagents.running-$t.length}`);let uo=JSON.stringify(Hn);if(uo!==Ce)Ce=uo,Ue.detail.replaceChildren(...Hn.map((ot)=>y("div","sub",ot)));return le(),Boolean(ut)}let Dn=T.querySelector(".receipt-in"),bt=0;function sn(){clearTimeout(bt),bt=0,v=null,T.hidden=!0,T.removeAttribute("data-open"),T.dataset.body=""}function tr(h,M){if(h){if(T.dataset.body!==h)T.dataset.body=h,Dn.innerHTML=h;let K=Boolean(v);if(!T.hidden&&!K)return;if(clearTimeout(bt),bt=0,v=null,T.hidden=!1,T.removeAttribute("data-open"),T.getBoundingClientRect(),Se()&&M)bt=setTimeout(()=>T.setAttribute("data-open",""),320);else T.setAttribute("data-open","")}else if(!T.hidden&&!v){if(!Se()){sn();return}T.removeAttribute("data-open"),v=!0,bt=setTimeout(sn,340)}}function nr(h,M){if(f.title=M||"",M)f.hidden=!1,f.removeAttribute("aria-hidden"),rt(f,M);if(P===h&&(M&&ie===f||!M&&!ie))return;let K=ie;if(P=h,q?.cancel(),q=null,!M){if(ie=null,K===f&&Se())f.setAttribute("aria-hidden","true"),q=f.animate([{opacity:1},{opacity:0}],{duration:200,easing:Oi}),q.onfinish=()=>{if(!ie)f.hidden=!0,rt(f,""),q=null};else f.hidden=!0,rt(f,"");return}if(ie=f,Se())q=hn(f)}function so(h){if(he=null,document.hidden)return;let M=Math.min(0.05,Math.max(0,(h-Ae)/1000)),K=A.frame(M,h);if(Ae=h,L!==null&&h-w>=ce)ao(L,!1),L=null;if(U.paint(h),Se()&&(K||L!==null||!g.disabled&&io()))he=requestAnimationFrame(so)}let Pt=0,io=()=>performance.now()<Pt,an=null,Gn=null;function Fn(){an?.remove(),Gn?.cancel(),an=Gn=null}function ao(h,M,K=p.textContent){Fn();let G=u.textContent,j=Number(h)<Number(G)?-1:1,H=Se(),ae=H&&G!==lt&&h!==lt&&(G.length!==h.length||G.indexOf(".")!==h.indexOf("."));if(ae){let me=y("span","previous");me.setAttribute("aria-hidden","true"),me.dataset.number=G,me.dataset.unit=p.textContent,me.style.color=getComputedStyle(u).color,u.parentNode.append(me),an=me;let Ie={duration:Po,easing:Qr,fill:"forwards"},De=me.animate([{opacity:1,transform:"none"},{opacity:0,transform:`translateY(${-j*100}%)`}],Ie);if(De.onfinish=()=>{if(me.remove(),an===me)an=null},Gn=u.animate([{opacity:0,transform:`translateY(${j*100}%)`},{opacity:1,transform:"none"}],{duration:Po,easing:Qr}),p.textContent===K)hn(p,{distance:4,duration:Po})}vi(u,h,{move:H&&!ae,direction:j,all:M,stagger:M?55:0}),w=performance.now()}function jt(h,M=""){if(h!==I)Ne=performance.now();I=h,W=M;let K=Boolean(It(h?.recording,h?.generatedAt)),G=h?.status,j=h?.gauge,H=h?.live?.lastStep,ae=G==="idle",me=G?.startsWith("waiting-"),Ie=!me&&j?.prompt?.total>0?j.prompt:null,De=ae&&!Ie?j?.render:null,Ge=h?.doing??null,Ze=!me&&Ge?.kind==="compaction",ut=Ie?Li(Ie):null,Mt=!me&&!Ie?h?.gauge?.reading??null:null,lo=(h?.generatedAt??Date.now())+Math.min(1500,performance.now()-Ne),zt=j?.engineTps??H?.tps,At=Go(h?.stream,E),xt=j?.lastTurn?.tokensPerSecond,co=!jn(h)&&!Ie&&!Mt&&!Ze&&!At&&Number.isFinite(xt),nt=G,Ke="",je=null;if(!h)nt="notice",Ke=M||E.connecting;else if(At&&!Ie&&!De)nt="connection",Ke=At;else if(me)Ke=G==="waiting-question"?E.waitingQuestion:E.waitingPermission;else if(Ze)nt="compaction",je=ut?ut.share:null,Ke=qn(je===null?{...Ge,ms:null}:Ge,E);else if(Ie){if(nt=Ie.kind,je=ut.share,Ke=nt==="compaction"?E.compacting:E.reading,ut.leftMs!==null)Ke+=` · ${Cn(ut.leftMs)} ${E.left}`}else if(Mt){if(nt="reading",je=Number.isFinite(Mt.share)?Mt.share:null,Ke=E.reading,Mt.newTokens>0)Ke+=` · ${we(Mt.newTokens)} ${E.newTokens}`}else if(Ge?.kind==="tool")nt="tool",Ke=qn({...Ge,ms:null},E);else if(G==="tool")Ke=E.toolRunning;else if(G==="failed")Ke=E.failed;else if(De){nt="render";let An=De.step;if(An?.max>0)je=An.value/An.max;Ke=[An?`${E.render} ${An.value} / ${An.max}`:E.render,De.state!=="queued"&&De.startedAt&&Cn(h.generatedAt-De.startedAt),De.queued>0&&`${De.queued} ${E.queued}`].filter(Boolean).join(" · ")}else if(ae&&co)Ke=H&&!Number.isFinite(zt)?E.tooShort:E.lastReply;else if(G==="streaming")Ke=h.live?.tps>0?E.write:E.thinking;else if(ae)if(H&&!Number.isFinite(zt))Ke=E.tooShort;else Ke=j?.lastTurn||h.totals?.steps?E.lastReply:E.noReplyYet;nr(nt,Ke);let et=!h?"idle":At?"dropped":me?"waiting":Ze?je!==null?"reading":"chase-read":Ie?"reading":nt==="reading"?"reading":nt==="tool"?"tool":G==="failed"?"failed":nt==="render"?"render":G==="streaming"?"writing":"idle",Ct=et==="writing",ln=!At&&Number.isFinite(h?.live?.tps)?Math.max(0,h.live.tps):null,st=co?xt:Ct||ln===null?ln:0,qt=os(st),$t=`${E.unit}${co?` ${E.avg}`:Ct?` ${E.now}`:""}`;p.hidden=st===null;let Hn=Ct||et==="reading"||et==="tool"||et==="compaction"||et==="chase-read"||et==="render";u.classList.toggle("stale",!Hn);let uo=i.dataset.phase==="writing";if(i.dataset.phase=et,(et==="reading"||et==="render")&&je!==null)qt=String(Math.round(je*100)),$t="%",p.hidden=!1,u.classList.remove("stale");let ot=nt==="compaction"&&je===null||et==="tool"?Ge?.ms:et==="reading"&&je===null&&Mt?lo-Mt.since:null;if(Number.isFinite(ot))qt=String(Math.max(0,Math.floor(ot/1000))),$t="s",p.hidden=!1;A.set({phase:et,share:je,indeterminate:et==="reading"&&je===null,speed:Ct?ln:0,peak:h?.rates?.peak,lastSpeed:xt,still:Z||K});let Xn=h&&(h.series?.v?.length||H||j?.lastTurn||Ct),Ts=Boolean(Xn)&&!o?.open;k.inert=!Ts,g.disabled=!Ts,U.update(h,E,et);let po=kt(h,K);if(Ct&&uo&&!po&&Se()&&qt!==u.textContent)L=qt;else if(L=null,qt!==u.textContent||po)ao(qt,po&&Se(),$t);if(p.textContent!==$t){if(p.textContent=$t,Se())hn(p,{distance:4,duration:360})}if(h&&Z)i.getBoundingClientRect(),i.removeAttribute("data-still"),Z=!1;if(h&&!de&&!document.hidden){if(de=!0,!K)or()}return Pt=h?.series?.v?.length&&U.animating()?performance.now()+1500:0,b(),po}function or(){if(be.matches)return;A.ignite(),U.reveal(),[...m?.children??[]].forEach((h,M)=>hn(h,{delay:180+M*45,duration:620}))}function b(){if(he!==null||!Se())return;if(!A.busy()&&L===null&&(g.disabled||!io()))return;Ae=performance.now(),he=requestAnimationFrame(so)}document.addEventListener("visibilitychange",()=>{if(!document.hidden)b()});function C(){if(he!==null)cancelAnimationFrame(he);he=null,Z=!0,i.setAttribute("data-still","");for(let h of[q,R])h?.cancel();q=R=null,ne=ie=xe=null,P="",z=fe=!1,Fn(),L=null,sn();for(let h of i.getAnimations({subtree:!0}))h.cancel();A.reset(),U.reset(),jt(null)}function V(h){E=h.locale?.toLowerCase().startsWith("zh")?Ht.zh:Ht.en,e.lang=E===Ht.zh?"zh":"en",e.dataset.pointer=h.device?.pointer??"",d.title=E.facts,ee.setAttribute("aria-label",E.facts),m?.setAttribute("aria-label",E.sessionTotals),pe(!0),jt(I,W)}Fo.addEventListener("change",(h)=>{if(h.matches){if(Fn(),he!==null)cancelAnimationFrame(he);he=null;for(let M of i.getAnimations({subtree:!0}))M.cancel();for(let M of u.querySelectorAll(".roll"))M.classList.remove("roll"),delete M.dataset.was;if(q=R=null,v)sn();else if(!T.hidden)clearTimeout(bt),T.setAttribute("data-open","");f.hidden=ie!==f,A.still()}jt(I,W)});let B=-1;return new ResizeObserver(()=>{if(e.clientWidth===B)return;B=e.clientWidth,requestAnimationFrame(()=>jt(I,W))}).observe(e),o?.addEventListener("toggle",()=>jt(I,W)),pe(),C(),{render:jt,reset:C,configure:V,get seconds(){return U.seconds}}}var Wt=Lr(),us=document.querySelector("#root");if(!us)throw Error("Missing #root");var Ut=null,Qi="",Wo=null,Ko=!1,ps=!1,Tn=null,qo=null,c=null,Q=null,Jn=new Map,Zi=0,fs=[],hs=-1,ro=!1,ft="",Sn=null,rn=60000,ss=3600000,Hi=1.18,nl=170,Qe=30,mn=()=>Number(window.__zoomResetMs)||60000,gt=rn,St=rn,Qn=!1,wn=0,jo=20,yt=0,Tt=0,Rt=0,Zn=!1,tn=0,_t=0,$e=null,wt=null,Un=null,eo="session",Yo="",Lt=!1,ms=0,gn="",Et=null,Bo=null,is=null,to="",as=0,ls=0,In=null,Xi=0,Vt=[],Nn=0,Bt=[],ct=null,_n=null,Bi=!1,Pn=[],Ln=null,no=0,ol=No();function ea(e){return It(e.recording,e.generatedAt)??(e.generatedAt||Date.now())+Math.min(1500,performance.now()-Zi)}var _s={streaming:"writing",idle:"idle",tool:"running a tool","waiting-permission":"waiting for permission","waiting-question":"waiting for answer",failed:"last turn failed"};function rl(){Tn=y("div","notice"),us.append(Tn);let e=y("div","meter");return e.innerHTML=`
    <div class="meter-layout">
    <header class="instrument-face">
      <div class="current-model"></div>
      <div class="gauge-face"></div>
    </header>
    <div class="chart-stack">
    <details class="rail-section live" data-default-open>
      <summary>Output history<span class="block-meta status-label"></span></summary>
      <div class="block">
        <div class="plot-head">
          <div class="plot-notes"><span class="tps-sub"></span><span class="speed-last last-line"><span class="last-rate"></span><span class="last-rest"></span></span></div>
          <button type="button" class="chip live-range" title="Change the output history window">1 min</button>
        </div>
        <div class="chart-wrap">
          <svg class="chart" data-chart="live" role="img" aria-label="Output speed over time"></svg>
          <input class="chart-cursor" type="range" min="0" aria-label="Inspect output speed over time" disabled>
        </div>
        <div class="axis"><span class="axis-from">60 s ago</span><span class="axis-peak"></span><span class="axis-to">now</span></div>
        <div class="live-refs" role="group" aria-label="Output reference rates" hidden>
          <span class="ref" data-ref="session"></span>
          <span class="ref main-ref" data-ref="main" hidden></span>
        </div>
      </div>
    </details>

    <details class="rail-section steps" data-default-open>
      <summary>Step history<span class="block-meta steps-count"></span></summary>
      <div class="block">
        <div class="plot-head"><span class="step-refs"><span class="steps-summary"></span></span><button type="button" class="chip step-range" title="Change how many steps are shown">All steps</button></div>
        <div class="chart-wrap">
          <svg class="chart" data-chart="steps" role="img" aria-label="Output speed per step, linear and logarithmic scale"></svg>
          <input class="chart-cursor" type="range" min="0" aria-label="Inspect step history" disabled>
        </div>
        <div class="steps-axis" hidden><span class="steps-start"></span><span class="steps-now"></span><span class="steps-hover" hidden></span></div>
        <div class="legend" hidden><span><i class="swatch main"></i>session</span><span><i class="swatch sub"></i>subagent</span></div>
      </div>
    </details>
    </div>

    <div class="ledger-stack">
    <details class="rail-section session-details" data-default-open>
      <summary>Session details<span class="block-meta session-count"></span></summary>
      <div class="block">
        <div class="totals-grid" role="group" aria-label="Session totals"></div>
        <div class="block-head" title="Every step since the session started, subagents included"><span class="block-meta totals-source"></span><button type="button" class="chip subs-toggle" hidden></button></div>
      </div>
      <div class="drawer" inert><div>
        <div class="block subagents" hidden>
          <div class="block-head" title="Each subagent still working, with its own rate; the headline adds them up"><span>Subagents</span><span class="block-meta subs-meta"></span></div>
          <div class="subs-list"></div>
        </div>
      </div></div>
      <div class="drawer" inert><div>
        <section class="block subs-detail" hidden>
          <div class="block-head" title="Every subagent session in this tree"><span>Subagent sessions</span><span class="block-meta subs-detail-meta"></span></div>
          <div class="subs-detail-list"></div>
        </section>
      </div></div>
    </details>

    <details class="rail-section cost">
      <summary>Cost<span class="block-meta cost-summary"></span></summary>
      <div class="block">
        <div class="block-head"><span class="block-meta">Session and subagents</span><button type="button" class="chip budget-chip" disabled>Set budget</button></div>
        <div class="drawer budget-drawer" inert><div><form class="budget-form" aria-label="Budget limits" hidden></form></div></div>
        <div class="grid cost-grid">
          <div class="cell"><span class="cell-label">At list price</span><span class="cell-value cost-total">—</span></div>
          <div class="cell"><span class="cell-label">Billed</span><span class="cell-value cost-billed">—</span></div>
          <div class="cell"><span class="cell-label">Last turn at list</span><span class="cell-value cost-turn">—</span></div>
          <div class="cell"><span class="cell-label">Model</span><span class="cell-value cost-model">—</span></div>
          <div class="cell"><span class="cell-label">Effective</span><span class="cell-value cost-rate">—</span></div>
        </div>
        <div class="price-note" hidden></div>
        <div class="cost-rates"></div>
        <div class="custom-rates" hidden></div>
      </div>
    </details>

    <details class="rail-section models" hidden>
      <summary>Models<span class="block-meta models-meta"></span></summary>
      <div class="block models-list"></div>
    </details>
    </div>

    <div class="foot">
      <span class="foot-text">reading OpenCode usage</span>
      <span class="foot-actions">
        <button type="button" class="chip foot-copy" title="this session's numbers as a markdown table">Copy stats</button>
        <button type="button" class="chip foot-ceiling" title="the chart's ceiling: the whole tree, or this turn">Tree peak</button>
      </span>
      <span class="foot-clock"></span>
    </div>
    </div>
  `,us.append(e),{app:e,model:e.querySelector(".current-model"),face:Fi(e.querySelector(".gauge-face"),{expandedClock:e.querySelector(".live")}),output:e.querySelector(".live"),history:e.querySelector(".steps"),sessionCount:e.querySelector(".session-count"),costSummary:e.querySelector(".cost-summary"),statusLabel:e.querySelector(".status-label"),tpsSub:e.querySelector(".tps-sub"),lastRate:e.querySelector(".last-rate"),lastRest:e.querySelector(".last-rest"),live:e.querySelector('[data-chart="live"]'),liveCursor:e.querySelector(".live .chart-cursor"),stepCursor:e.querySelector(".steps .chart-cursor"),liveRange:e.querySelector(".live-range"),liveRefs:e.querySelector(".live-refs"),refLabels:Object.fromEntries([...e.querySelectorAll("[data-ref]")].map((t)=>[t.dataset.ref,t])),peak:e.querySelector(".axis-peak"),axisFrom:e.querySelector(".axis-from"),axisTo:e.querySelector(".axis-to"),grid:e.querySelector(".totals-grid"),source:e.querySelector(".totals-source"),costTotal:e.querySelector(".cost-total"),costTurn:e.querySelector(".cost-turn"),costModel:e.querySelector(".cost-model"),costRate:e.querySelector(".cost-rate"),costRates:e.querySelector(".cost-rates"),priceNote:e.querySelector(".price-note"),customRates:e.querySelector(".custom-rates"),costBilled:e.querySelector(".cost-billed"),budgetChip:e.querySelector(".budget-chip"),budgetForm:e.querySelector(".budget-form"),footClock:e.querySelector(".foot-clock"),subsBlock:e.querySelector(".subagents"),subsMeta:e.querySelector(".subs-meta"),subsList:e.querySelector(".subs-list"),models:e.querySelector(".models"),modelsMeta:e.querySelector(".models-meta"),modelsList:e.querySelector(".models-list"),subsToggle:e.querySelector(".subs-toggle"),subsDetail:e.querySelector(".subs-detail"),subsDetailMeta:e.querySelector(".subs-detail-meta"),subsDetailList:e.querySelector(".subs-detail-list"),legend:e.querySelector(".legend"),stepsChart:e.querySelector('[data-chart="steps"]'),stepRange:e.querySelector(".step-range"),stepsCount:e.querySelector(".steps-count"),stepsSummary:e.querySelector(".steps-summary"),stepsAxis:e.querySelector(".steps-axis"),stepsStart:e.querySelector(".steps-start"),stepsNow:e.querySelector(".steps-now"),stepsHover:e.querySelector(".steps-hover"),foot:e.querySelector(".foot-text"),footCopy:e.querySelector(".foot-copy"),footCeiling:e.querySelector(".foot-ceiling")}}function $n(e){return`$${(Number(e)||0).toFixed(4)}`}function ta(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"";let n=new Date(t);return[n.getHours(),n.getMinutes(),n.getSeconds()].map((o)=>String(o).padStart(2,"0")).join(":")}var sl=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function zo(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"";let n=new Date(t);return`${n.getDate()} ${sl[n.getMonth()]} ${ta(t)}`}function na(){let e=new Date;return`${e.toLocaleDateString(void 0,{day:"numeric",month:"short",weekday:"short"})} · ${e.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit",second:"2-digit"})}`}function Vi(e){let t=Number(e)||0;if(!t)return"$0";if(t<0.01)return`$${t.toFixed(4)}`;return`$${t<1?t.toFixed(2):t.toFixed(1)}`}function Je(e){let t=Number(e)||0;if(!t)return"$0";if(t<0.001)return`$${t.toFixed(4)}`;if(t<0.01)return`$${t.toFixed(3)}`;return`$${t.toFixed(2)}`}function cs(e,t,n={}){let o=y("div","rate-row");if(n.tier)o.dataset.tier=n.tier,o.dataset.active=n.active?"true":"false";return o.append(y("span","rate-name",e),y("span","rate-num",Je(t.input)),y("span","rate-num",Je(t.output)),y("span","rate-num",Je(t.cacheRead)),y("span","rate-num",Je(t.cacheWrite))),o}function Wi(){let e=y("div","rate-row rate-head");return e.append(y("span","rate-name","rates / 1M"),y("span","rate-num","in"),y("span","rate-num","out"),y("span","rate-num","read"),y("span","rate-num","write")),e}function Ki(e,t){let n=y("div","rate-source"),o=[t??"published"];if(e.rates?.checkedAt)o.push(e.rates.checkedAt);let r=Array.isArray(e.models)?e.models:null;if(r&&r.length>1)o.push(`+${r.length-1} model${r.length===2?"":"s"}`);if(n.textContent=o.join(" · "),e.drift)n.append(y("span","rate-flag"," price drift"));return n}function oa(e){let t=Date.parse(`${e.rates?.checkedAt??""}T00:00:00Z`);if(!Number.isFinite(t))return"";let n=Math.floor((Date.now()-t)/86400000);return n>30?`, ${n} days old`:""}function il(e,t){let n=[];if(t)n.push(t);if(e.rates?.checkedAt)n.push(`snapshot ${e.rates.checkedAt}${oa(e)}`);if(e.rates?.match)n.push(`matched by ${e.rates.match}`);if(e.rates?.tier)n.push(`above ${we(e.rates.tier.minContext)} tokens the context tier applies`);if(e.drift)n.push(`API value $${e.total.toFixed(4)} against $${(e.billed?.total??0).toFixed(4)} recorded (${(e.drift.relative*100).toFixed(1)}%)`);let o=Array.isArray(e.models)?e.models:null;if(o&&o.length>1)n.push(`this total covers ${o.map((r)=>`${r.name??r.model} ${Ot(r.apiValue)}`).join(", ")}`);return n.join(" · ")}function ra(e){let t=e.cost??{},n=e.turn??{},o=t.mode==="api",r=typeof t.total==="number",i=t.lowerBound?"≥ ":"",s=t.models?.length?"published":t.rates?.source??null,d=o?Ot:$n;c.costBilled.textContent=typeof t.billed?.total==="number"?Ot(t.billed.total):"—";let u=t.unpriced?.map((E)=>E.model||E.provider||"unknown model")??[];c.priceNote.textContent=u.length?`no published price · ${u.join(", ")}`:"",c.priceNote.hidden=!u.length;let p=t.customRates;c.customRates.textContent=p?`Manual comparison / 1M · in ${Je(p.input)} · out ${Je(p.output)} · read ${Je(p.cacheRead)} · write ${Je(p.cacheWrite)}`:"",c.customRates.hidden=!p,c.costTotal.textContent=o&&r?`${i}${d(t.total)}`:"—",c.costTotal.title=o?r?[`API value at ${s??"published"} rates`,`billed ${Ot(t.billed?.total??0)}`,t.lowerBound?`${Math.round((t.coverage??0)*100)}% of these tokens have a published rate, so this is a lower bound${Array.isArray(t.unpriced)&&t.unpriced.length?` · no rate for ${t.unpriced.slice(0,3).map((E)=>E.model??E.provider??"an unknown model").join(", ")}${t.unpriced.length>3?` and ${t.unpriced.length-3} more`:""}`:""}`:"",t.drift?"the rate table disagrees with the recorded cost; open the rates line for both numbers":""].filter(Boolean).join(" · "):`no step has a published rate; billed ${Ot(t.billed?.total??0)}`:t.tariff?"OpenCode’s recorded cost; the active side of the rate table is what the provider charges":"this session and its subagents, as OpenCode recorded it",c.costTurn.textContent=typeof t.lastTurn==="number"?`${t.turnLowerBound?"≥ ":""}${d(t.lastTurn)}`:"—",c.costTurn.title=(e.subagents?.loading??0)>0||(e.subagents?.partial??0)>0||e.historyPartial?"history is partial; the last turn can grow":n.steps>0?`${n.steps} step${n.steps===1?"":"s"} · ${we(n.tokens)} generated tokens${o?" · API value, not the bill":""}`:"",c.costModel.textContent=t.rates?.name||ft||t.rates?.model||"—",c.costModel.title=t.rates?`${t.rates.provider}/${t.rates.model}${t.rates.source?` · ${t.rates.source}`:""}`:ft||"";let f=typeof t.perMillion==="number"?`${Vi(t.perMillion)} / 1M`:"—";c.costRate.textContent=t.lowerBound&&typeof t.perMillion==="number"?`~${f}`:f,c.costRate.title=o?`API value divided by ${t.lowerBound?"the tokens that have a published rate":"the tokens in the priced steps"} · billed ${Vi(t.billed?.perMillion??0)} / 1M${e.stepsKnown&&e.steps?.length&&e.stepsKnown>e.steps.length?` · the record holds ${we(e.stepsKnown)} steps, ${we(e.steps.length)} kept`:""}`:"effective: this session’s cost divided by every token it processed";let g=!t.rates||!ft||t.rates.model===ft,k=Boolean(o&&t.rates&&t.rates.match!=="recovered"),T=t.tariff&&(k||g)&&(!ft||t.tariff.model===ft)?t.tariff:null,_=t.rates&&(k||g)?t.rates:null,A=e.stepsKnown??e.totals?.steps??0,U=(e.totals?.consumed??0)>0;if(!o){al(t,_,T);return}if(A===0&&!U){let E=y("div","rate-source");E.textContent="waiting for the first step",c.costRates.replaceChildren(E),c.costRates.title="no step has finished yet; the first one brings this session’s rates";return}if(!_&&!T){let E=y("div","rate-source");E.textContent=u.length?"":"no published price",c.costRates.replaceChildren(E),c.costRates.title="this model has no published rate, and the meter does not guess one from a neighbour";return}if(t.priceNote==="free"&&_){let E=y("div","rate-source");E.textContent=`free · in ${Je(0)} · out ${Je(0)} · read ${Je(0)} · write ${Je(0)}`,c.costRates.replaceChildren(E),c.costRates.title=`${_.provider}/${_.model} is published at zero; these tokens would cost nothing at list price`;return}if(T?.tiers){let E=Boolean(T.peak),z=E?T.tiers.peak:T.tiers.offPeak,ne=E?T.tiers.offPeak:T.tiers.peak,Z=T.source==="recovered"?"billed rates":_?.source??"published card";c.costRates.replaceChildren(Wi(),cs(E?"peak now":"off-peak now",z,{active:!0,tier:E?"peak":"off-peak"}),cs(E?"off-peak":"peak",ne,{active:!1,tier:E?"off-peak":"peak"}),Ki({...t,rates:_??t.rates},Z)),c.costRates.title=`${Z} · ${T.provider==="opencode-go"?"OpenCode Go":T.provider} peak: ${T.window}; peak is ${T.multiplier}× off-peak. ${T.holidayYear?`Chinese public holidays are off-peak (${T.holidayYear} calendar${T.holidayStale?"; update it for the current year":""}). `:""}${T.source==="recovered"?"rates recovered from this session’s step costs":"rates from the published price card"}.${_?.checkedAt?` Snapshot ${_.checkedAt}${oa({rates:_})}.`:""}`;return}let ee=_.match==="recovered"?"billed":_.match==="override"?"manual":_.tier?`context >${we(_.tier.minContext)}`:"list",F=_.tier?.rates?{..._,..._.tier.rates}:_;c.costRates.replaceChildren(Wi(),cs(ee,F),Ki(t,_.source)),c.costRates.title=il(t,_.source)}function al(e,t,n){if(n?.tiers){let o=Boolean(n.peak),r=o?n.tiers.peak:n.tiers.offPeak,i=o?n.tiers.offPeak:n.tiers.peak,s=(u,p,f,g)=>{let k=y("div","rate-row");return k.dataset.tier=f,k.dataset.active=g?"true":"false",k.append(y("span","rate-name",u),y("span","rate-num",Je(p.input)),y("span","rate-num",Je(p.output)),y("span","rate-num",Je(p.cacheRead))),k},d=y("div","rate-row rate-head");d.append(y("span","rate-name","rates / 1M"),y("span","rate-num","in"),y("span","rate-num","out"),y("span","rate-num","cache")),c.costRates.replaceChildren(d,s(o?"peak now":"off-peak now",r,o?"peak":"off-peak",!0),s(o?"off-peak":"peak",i,o?"off-peak":"peak",!1)),c.costRates.title=`${n.provider==="opencode-go"?"OpenCode Go":n.provider} peak: ${n.window}; peak is ${n.multiplier}× off-peak. ${n.holidayYear?`Chinese public holidays are off-peak (${n.holidayYear} calendar${n.holidayStale?"; update it for the current year":""}). `:""}${n.source==="recovered"?"rates recovered from this session’s step costs":"rates from the published price card"}.`;return}c.costRates.replaceChildren(y("span","tier",t?`model rates / 1M · in ${Je(t.input)} · out ${Je(t.output)} · cache ${Je(t.cacheRead)}`:e.ratesNote==="nonLinear"?"model rates / 1M · multiple rates; no schedule":"model rates / 1M · —")),c.costRates.title=t?`recovered from this session's own step costs for ${t.model}`:e.rates?`the rates recovered so far are for ${e.rates.model}, not the session's current ${ft}`:e.tariff?`the tariff shown so far is for ${e.tariff.model}, not the session's current ${ft}`:e.ratesNote==="nonLinear"?"the step costs do not fit one linear price; this provider may charge tiers or a cache-write fee, and the meter has no published schedule for it":e.ratesNote==="noCache"?"no cache-read tokens yet; the fit cannot separate the cache rate":"not enough differently shaped steps to recover the model’s input, output and cache rates"}var Es="budget",Xe={session:null,turn:null},ji=new Set,oo=!0;function gs(e){return typeof e==="number"&&Number.isFinite(e)&&e>0?e:null}function ll(e){return{session:gs(e?.session),turn:gs(e?.turn)}}function zi(e){let t=String(e??"").trim().replace(/^\$/,"").trim();if(!t)return{value:null};let n=Number(t);return gs(n)===null?{error:"a dollar amount above 0, like 5 or 0.50"}:{value:n}}function Zo(e){let t=e?.cost??{},n=t.mode==="api"?Ot:$n,o=typeof t.total==="number"?t.total:null,r=typeof t.lastTurn==="number"?t.lastTurn:null,i=Xe.session!==null&&o!==null&&o>=Xe.session,s=Xe.turn!==null&&r!==null&&r>=Xe.turn;if(c.costTotal.dataset.over=i?"true":"false",c.costTurn.dataset.over=s?"true":"false",i)c.costTotal.title=`${c.costTotal.title} · at or over your ${n(Xe.session)} session budget`;if(s)c.costTurn.title=`${c.costTurn.title} · at or over your ${n(Xe.turn)} turn budget`;let d=[],u=[];if(Xe.session!==null){if(u.push(`session ${o===null?"—":n(o)} of ${n(Xe.session)}`),o!==null)d.push(o/Xe.session)}if(Xe.turn!==null){if(u.push(`turn ${r===null?"—":n(r)} of ${n(Xe.turn)}`),r!==null)d.push(r/Xe.turn)}let p=c.budgetChip;if(!p.disabled)p.textContent=u.length===0?"Set budget":d.length?`Budget ${Math.round(Math.max(...d)*100)}%`:"Budget set",p.title=u.length?`${u.join(" · ")} · click to change`:"warn when this session or one turn passes a dollar amount";if(p.dataset.over=i||s?"true":"false",!e||!Ut)return;let f=[];if(i)f.push([`${Ut}|session|${Xe.session}`,`this session reached your ${n(Xe.session)} budget (${n(o)})`]);if(s)f.push([`${Ut}|turn|${e.turn?.startedAt??""}|${Xe.turn}`,`this turn reached your ${n(Xe.turn)} budget (${n(r)})`]);for(let[g,k]of f){if(ji.has(g))continue;if(ji.add(g),oo)continue;Wt.toast({kind:"info",message:`Gauge: ${k}`}).catch((T)=>{console.warn("gauge: the budget toast was refused",T)})}oo=!1}function Kt(e,t,n,o){let r=e.closest(".drawer");if(!n&&e.contains(document.activeElement))t?.focus();if(t?.setAttribute("aria-expanded",String(n)),r.inert===!n)return;if(e.hidden=!1,r.inert=!n,n)return;Promise.allSettled(r.getAnimations().map((i)=>i.finished)).then(()=>{if(!r.inert)return;e.hidden=!0,o?.()})}function cl(){let e=c.budgetForm,t={session:Xe.session===null?"":String(Xe.session),turn:Xe.turn===null?"":String(Xe.turn)},n=y("div","budget-fields"),o=y("div","budget-actions");e.replaceChildren(n,o);function r(f,g){let k=Kr(n,{label:g,value:t[f],placeholder:"no limit",onChange:(F)=>{t[f]=F,ee()}}),T=n.lastElementChild,_=T.querySelector("input"),A=T.querySelector(".oc-sdk-field-note"),U=T.querySelector(".oc-sdk-field-label");_.name=f,_.inputMode="decimal",U.id=`budget-${f}-label`,A.id=`budget-${f}-error`,_.setAttribute("aria-labelledby",U.id);function ee(F){if(k.update({value:t[f],error:F}),F)_.setAttribute("aria-describedby",A.id);else _.removeAttribute("aria-describedby")}return ee}let i=r("session","Session, $"),s=r("turn","Turn, $"),d=(f)=>(f.session===null&&f.turn===null?Wt.storage.delete(Es):Wt.storage.set(Es,f)).then(()=>{if(Xe=f,oo=!0,sa(),Q)er(Q);else Zo(null)}),u=()=>n.querySelector('[aria-invalid="true"]')?.focus(),p=(f)=>{i(`not saved: ${f?.message??f}`),u()};e.onsubmit=(f)=>{f.preventDefault();let g=zi(t.session),k=zi(t.turn);if(i(g.error),s(k.error),g.error||k.error)return u();d({session:g.value,turn:k.value}).catch(p)},Ft(o,{label:"Save",size:"xs",onClick:()=>{}}),o.querySelector("button").type="submit",Ft(o,{label:"Clear",size:"xs",variant:"ghost",onClick:()=>d({session:null,turn:null}).catch(p)}),Kt(e,c.budgetChip,!0)}function sa(){Kt(c.budgetForm,c.budgetChip,!1)}var ds=null,qi="";function dl(e,t,n,o){let r=`${Math.round(t)}x${Math.round(n)}`;if(qi===r&&ds)return ds;qi=r;let i=[0.25,0.5,0.75].map((d)=>{let u=(Qe+(t-Qe)*d).toFixed(1);return`<line x1="${u}" y1="${o}" x2="${u}" y2="${n-o}" stroke="var(--g-tick)" stroke-dasharray="2 4" opacity="0.7" data-role="time-grid" />`}).join("");e.innerHTML=`<defs><linearGradient id="tm-live-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--g-write)" stop-opacity="0.30" /><stop offset="100%" stop-color="var(--g-write)" stop-opacity="0" /></linearGradient><linearGradient id="tm-live-seg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${t}" y2="0"></linearGradient></defs><g data-n="scale"></g>`+i+`<line data-n="baseline" x1="${Qe}" x2="${t}" y1="${n-o}" y2="${n-o}" stroke="var(--g-write)" stroke-width="1.6" opacity="0.45" /><path data-n="fill" fill="url(#tm-live-fill)" data-role="live-fill" /><path data-n="line" fill="none" stroke="url(#tm-live-seg)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" data-role="live-line" /><path data-n="prefill" fill="none" stroke="var(--g-read)" stroke-width="2" stroke-linecap="round" opacity="0.7"><title>Reading prompt</title></path><circle data-n="halo" r="7" fill="var(--g-write)" opacity="0.22" /><circle data-n="dot" r="2.6" fill="var(--g-write)" />`+["main-avg","main-peak","avg","peak"].map((d)=>{let u=d.startsWith("main");return`<line data-n="${d}" x1="${Qe}" x2="${t}" stroke="var(--g-ref, var(--oc-muted))" stroke-dasharray="${u?"1 4":"4 3"}" opacity="${u?0.4:0.55}" data-role="live-${d}" />`}).join("")+'<line data-n="cross" stroke="var(--oc-fg)" opacity="0.35" stroke-width="1" data-role="live-cross" /><circle data-n="cross-dot" r="3" fill="var(--oc-fg)" data-role="live-cross-dot" />';let s={};for(let d of e.querySelectorAll("[data-n]"))s[d.getAttribute("data-n")]=d;return s.seg=e.querySelector("#tm-live-seg"),ds=s,s}var dt=(e,t)=>{let n=t?"visible":"hidden";if(e.getAttribute("visibility")!==n)e.setAttribute("visibility",n)},Vo=(e)=>{e.setAttribute("visibility","hidden"),e.removeAttribute("d")},ul=(e,t)=>{let n=t.toFixed(1);if(e.getAttribute("y1")!==n)e.setAttribute("y1",n),e.setAttribute("y2",n)};function ia(e,t,n,o){return(e>100?_i(e,n-2*o):Ei(e)).map((i)=>{let s=n-o-i.share*(n-2*o);return`<line x1="${Qe}" x2="${t}" y1="${s.toFixed(1)}" y2="${s.toFixed(1)}" stroke="var(--g-tick)" stroke-dasharray="2 4" /><text x="${Qe-7}" y="${s.toFixed(1)}" dominant-baseline="central" text-anchor="end" fill="var(--oc-muted)" font-size="10" data-role="grid-label">${i.label}</text>`}).join("")}function pl(e){if(e.turn?.peakStep!==void 0)return e.turn.peakStep;let t=e.turn?.startedAt;if(!t)return null;let n=null;for(let o of Array.isArray(e.steps)?e.steps:[])if(!o.aborted&&o.at>=t&&o.tps>(n?.tps??0))n=o;return n}function fl(e,t,n,o,r){let i=Number.isFinite(n)?Qt(o-n):"",s=r?` · ${we(r.tokens)} tok in ${fn(r.ms)}${r.sub?" · subagent":""}`:"";return`${e} ${Math.round(t)} tok/s${s}${i?` · ${i} ago`:""}`}function Yi(e,t){if(!e.dataset.label)e.dataset.label=e.textContent;e.textContent=t,clearTimeout(e.flashTimer),e.flashTimer=setTimeout(()=>{if(e.dataset.label)e.textContent=e.dataset.label},1200)}function hl(e){let t=e.totals??{},n=e.cost??{},o=[`**Gauge — ${Yo||e.session||"session"}**`,"","| | |","|---|---|",`| Session | ${Yo||e.session||"—"} |`,`| In | ${we(t.input)} |`,`| Out | ${we(t.output)} |`,`| Think | ${we(t.reasoning)} |`,`| Total out | ${we((t.output??0)+(t.reasoning??0))} |`,`| Cache | ${we(t.cacheRead)} |`,`| Cache hit | ${Jt(t.cacheHitRate??0,0)} |`,`| TTFT | ${fn(e.live?.ttftMs??0)||"—"} |`,`| Consumed | ${we(t.consumed??0)} |`];if(n.rates?.name)o.push(`| Model | ${n.rates.name} |`);if(n.mode==="api"&&typeof n.total==="number")o.push(`| At list price | ${n.lowerBound?"≥ ":""}$${n.total.toFixed(4)} |`);if(n.unpriced?.length)o.push(`| No published price | ${n.unpriced.map((r)=>r.model||r.provider||"unknown model").join(", ")} |`);if(e.historyPartial||(e.subagents?.partial??0)>0)o.push("| Note | history is partial |");if(o.push(`| At | ${na()} |`),typeof n.billed?.total==="number")o.push(`| Billed | $${n.billed.total.toFixed(4)} |`);return o.join(`
`)}function aa(e,t){let n=Math.max(0,t-1);if(e.max!==String(n))e.max=String(n);if(e.disabled!==!t)e.disabled=!t;if(t&&document.activeElement===e)return e.valueAsNumber;if(e.valueAsNumber!==n)e.valueAsNumber=n;return null}function Nt(e){if(!c.output.open)return;let t=c.live,n=Math.max(140,t.clientWidth||300),o=Math.max(110,t.clientHeight||110),r=8,i=`0 0 ${n} ${o}`;if(t.getAttribute("viewBox")!==i)t.setAttribute("viewBox",i);let s=dl(t,n,o,r),d=gt>300500&&Array.isArray(e.pointsWide)?e.pointsWide:gt>rn+500&&Array.isArray(e.pointsLong)?e.pointsLong:e.points,u=Array.isArray(d)?d:[],p=ea(e),f=p-gt,g=Math.round(gt/1000),k=g>=3600?"1 h":g>=60?`${Math.round(g/60)} min`:`${g} s`;en(c.liveRange,k),en(c.axisFrom,g>=3600?"1 h ago":g>=120?`${Math.floor(g/60)} min ago`:`${g} s ago`);let T=It(e.recording,e.generatedAt);en(c.axisTo,T?"ended":"now");let _=T?ta(T):"";if(c.axisTo.title!==_)c.axisTo.title=_;let A=u.filter((a)=>a.t>=f&&a.t<=p),U=A.reduce((a,m)=>Math.max(a,m.v),0),ee=e.rates??{},F=Number(ee.avg)||0,E=e.rates?.main??null,z=Number(E?.avg)||0,ne=Number(E?.peak)||0,Z=eo==="turn"?pl(e):null,I=Z?.tps??(Number(ee.peak)||0),W=Z?.at??ee.peakAt,P=[];for(let a of A){let m=P[P.length-1],O=m===void 0?a.v:m+(a.v-m)*0.3;P.push(O)}let ie=A[A.length-1];if(ie&&ie.v===0&&P.length)P[P.length-1]=0;let q=0,R=null;for(let a=0;a<P.length;a+=1){if(P[a]<=q)continue;q=P[a],R=A[a].t}let v=Math.max(I,q),Ae=q>I,he=Ae?R:W,fe=Ae?"live peak":Z?"turn peak":"total peak",xe=Rn(Math.max(v,F,z)),ce=(a)=>yn(a,xe),L=(a)=>o-r-ce(a)*(o-r*2),w=xe!==Xi;Xi=xe;let Ne=ol(A.map((a,m)=>({t:a.t,v:ce(P[m])})),performance.now(),be.matches||Boolean(T)||w),de=(a)=>o-r-Ne[a].v*(o-r*2),Se=(a)=>Qe+(a.t-f)/gt*(n-Qe),pe=o-r;ki(s.prefill,e.gauge?.bands,f,p,Qe,n,pe);let le=[];for(let[a,m]of e.gauge?.bands??[]){let O=Math.max(f,a),oe=Math.min(p,m);if(oe>O)le.push([Se({t:O}),"read"],[Se({t:oe}),"write"])}let x=e.doing;if(x?.kind==="tool"||x?.kind==="compaction"){let a=Math.max(f,p-x.ms);if(p>a)le.push([Se({t:a}),x.kind==="tool"?"tool":"read"],[Se({t:p}),"write"])}le.sort((a,m)=>a[0]-m[0]);let N="write",Y='<stop offset="0%" stop-color="var(--g-write)" />';for(let[a,m]of le){if(m===N)continue;let O=Math.max(0,Math.min(100,a/n*100)).toFixed(2);Y+=`<stop offset="${O}%" stop-color="var(--g-${N})" /><stop offset="${O}%" stop-color="var(--g-${m})" />`,N=m}if(s.seg&&s.seg.dataset.stops!==Y)s.seg.dataset.stops=Y,s.seg.innerHTML=Y;let ke=x?.kind==="tool"||e.status==="tool"?"tool":e.gauge?.prompt||e.gauge?.reading?"read":e.gauge?.render&&e.status==="idle"?"render":"write";s.dot.style.fill=`var(--g-${ke})`,s.halo.style.fill=`var(--g-${ke})`;let Ue=v>0?`${xe}|${n}|${o}`:"";if(s.scale.dataset.key!==Ue)s.scale.dataset.key=Ue,s.scale.innerHTML=Ue?ia(xe,n,o,r):"";let _e=Boolean($e),ve=_e&&z>0&&z<=xe?L(z):null,Re=_e&&ne>0&&ne<=xe?L(ne):null,Ee=v>0?L(v):null,Ye=F>0&&F<=xe?L(F):null;for(let[a,m]of[[s.avg,Ye],[s.peak,Ee],[s["main-avg"],ve],[s["main-peak"],Re]])if(dt(a,m!==null),m!==null)ul(a,m);let We=eo==="turn"?"turn":"session",Be=[];if(v>0)Be.push(`${We} peak ${Math.round(v)}`);if(F>0)Be.push(`session avg ${Math.round(F)}`);en(c.refLabels.session,Be.join(" · ")),c.refLabels.session.hidden=Be.length===0;let Oe=[];if(ne>0)Oe.push(`main peak ${Math.round(ne)}`);if(z>0)Oe.push(`main avg ${Math.round(z)}`);en(c.refLabels.main,_e?Oe.join(" · "):""),c.refLabels.main.hidden=!_e||Oe.length===0,c.liveRefs.hidden=c.refLabels.session.hidden&&c.refLabels.main.hidden;let Me=null,ye=aa(c.liveCursor,A.length);if(ye!==null||Sn!==null&&P.length>1){let a=ye??0;for(let m=1;ye===null&&m<A.length;m+=1)if(Math.abs(Se(A[m])-Sn)<Math.abs(Se(A[a])-Sn))a=m;Me={x:Se(A[a]),y:de(a),value:A[a].v,at:A[a].t}}if(Me){let a=s.cross;a.setAttribute("x1",Me.x.toFixed(1)),a.setAttribute("x2",Me.x.toFixed(1)),a.setAttribute("y1",String(r)),a.setAttribute("y2",pe.toFixed(1)),s["cross-dot"].setAttribute("cx",Me.x.toFixed(1)),s["cross-dot"].setAttribute("cy",Me.y.toFixed(1)),dt(a,!0),dt(s["cross-dot"],!0)}else dt(s.cross,!1),dt(s["cross-dot"],!1);if(P.length>1){let a=Ne.map((ht,Ce)=>({x:Se(A[Ce]),y:de(Ce)})),m=Si(a),O=a[0],oe=a[a.length-1],J=oe.x<n?`${m} L ${n},${oe.y.toFixed(1)}`:m,ge=`${J} L ${n},${pe.toFixed(1)} L ${O.x.toFixed(1)},${pe.toFixed(1)} Z`;if(s.line.getAttribute("d")!==J)s.line.setAttribute("d",J);if(s.fill.getAttribute("d")!==ge)s.fill.setAttribute("d",ge);s.dot.setAttribute("cx",String(n)),s.dot.setAttribute("cy",oe.y.toFixed(1)),dt(s.line,!0),dt(s.fill,!0),dt(s.dot,!0),dt(s.baseline,!1)}else if(P.length===1)s.dot.setAttribute("cx",n.toFixed(1)),s.dot.setAttribute("cy",de(0).toFixed(1)),dt(s.dot,!0),Vo(s.line),Vo(s.fill),dt(s.baseline,!1);else dt(s.dot,!1),Vo(s.line),Vo(s.fill),dt(s.baseline,!0);let D=ro&&s.dot.getAttribute("visibility")==="visible";if(D)for(let a of["cx","cy"])s.halo.setAttribute(a,s.dot.getAttribute(a));dt(s.halo,D);let ue=(a)=>ye!==null||Un===null||a===null?1/0:Math.abs(Un-a),Pe=ue(Re),l=ue(Ee);if(Math.min(Pe,l)<6){let a=Pe<l,m=a?ne:v,O=a?E?.peakAt:he,oe=!a&&Ae?null:!a&&Z?Z:(e.steps??[]).find((J)=>!J.aborted&&(!a||!J.sub)&&Math.abs(J.tps-m)<0.05&&(O==null||J.at===O));en(c.peak,fl(a?"main peak":fe,m,O,p,oe))}else en(c.peak,Me?`${Math.round(Me.value)} tok/s · ${Math.max(0,Math.round((p-Me.at)/1000))} s ago`:U>0?`live peak ${we(U)} tok/s`:"");if(ye!==null&&c.liveCursor.getAttribute("aria-valuetext")!==c.peak.textContent)c.liveCursor.setAttribute("aria-valuetext",c.peak.textContent)}var en=(e,t)=>{if(e.textContent!==t)e.textContent=t};function ml(e){let t=`Step ${e.tps.toFixed(e.tps>=100?0:1)} tok/s${Number.isFinite(e.in)?` · in ${we(e.in)}`:""} · out ${we(e.tokens)} in ${fn(e.ms)}`,n=zo(e.at);if(n)t+=` · ${n}`;if(e.cost>0)t+=` · ${$n(e.cost)}`;if(e.sub)t+=" · subagent";return t}function bn(){for(let e of Pn)e.cancel();Pn=[]}function _l(e){if(!e)return;let t=Bt[Vt.indexOf(e)];if(!t)return;let n=[...t.querySelectorAll("[data-segment]")];n.forEach((r,i)=>{let s=80+i/Math.max(1,n.length-1)*620;Pn.push(r.animate([{opacity:0},{opacity:1}],{delay:s,duration:94,fill:"backwards"}))});let o=t.querySelector(".thin-bar");if(o)Pn.push(o.animate([{transform:"scaleY(0)"},{transform:"scaleY(1)"}],{delay:80,duration:714,easing:"ease-out",fill:"backwards"}))}function El(e,t,n,o,r,i){let s=e.sub?"var(--g-step-sub)":"var(--g-step)",d=`x="${t.toFixed(2)}" width="${n.toFixed(2)}"`;if(n<3)return`<rect class="thin-bar" ${d} y="${(o-i).toFixed(1)}" height="${i.toFixed(1)}" fill="${s}" />`;let u=12,p=2,f=(r-p*(u-1))/u,g=[];for(let k=0;k<u;k+=1){let T=o-k*(f+p),_=Math.min(f,i-(o-T));if(g.push(`<rect ${d} y="${(T-f).toFixed(2)}" height="${f.toFixed(2)}" rx="1.5" fill="var(--g-tick)" fill-opacity="0.35" />`),_>0){let A=k>=9?"var(--g-hot)":s;g.push(`<rect data-segment ${d} y="${(T-_).toFixed(2)}" height="${_.toFixed(2)}" rx="1.5" fill="${A}" fill-opacity="${(0.86+0.14*k/u).toFixed(2)}" />`)}}return g.join("")}var Ji=(e,t,n)=>(e===n?1:0.9+0.1*e/Math.max(1,t-1)).toFixed(2);function vt(e){let t=Array.isArray(e.steps)?e.steps:[],n=e.stepsKnown??t.length,o=$e?t.filter((L)=>L.sub===$e).length:n;if(c.stepsCount.textContent=`${o} step${o===1?"":"s"}${$e?" · subagent":""}`,!c.history.open)return;let r=c.stepsChart,i=Math.max(140,r.clientWidth||300),s=Math.max(84,r.clientHeight||84),d=6;r.setAttribute("viewBox",`0 0 ${i} ${s}`);let u=t.filter((L)=>L.tps&&L.tps>0&&!L.aborted).filter((L)=>!$e||L.sub===$e);if(yt>=u.length)yt=0;let p=Math.max(0,u.length-Rt);Tt=Tt===0?u.length:Math.min(u.length,Tt+p),Rt=u.length;let f=Math.min(u.length,Math.max(1,Math.round(Tt))),g=f>=u.length?0:f,k=Math.max(0,u.length-f);_t=Math.min(k,Math.max(0,_t));let T=u.length-Math.round(_t),_=Math.max(0,T-f),A=u.slice(_,T);c.stepRange.disabled=u.length<=jo,c.stepRange.hidden=c.stepRange.disabled,c.stepRange.textContent=g?`${g} shown`:"All steps";let U=`${$e??""}|${_}|${T}|${n}`;if($e)c.stepsCount.title="showing one subagent's steps";else c.stepsCount.title=(e.subagents?.loading??0)>0||(e.subagents?.partial??0)>0||e.historyPartial?"history is partial; the count is a lower bound":g?_t>0?`zoomed in: ${g} of ${t.length} steps drawn, ending ${Math.round(_t)} back`:`zoomed in: the last ${g} of ${t.length} steps are drawn`:n>t.length?`the last ${t.length} steps are drawn`:"every step the meter keeps";if(Et!==null&&Et>=A.length)Et=null;let ee=aa(c.stepCursor,A.length),F=ee??Et,E=g===is&&U===to&&i===as&&s===ls;if(A.length===0){if(c.stepsSummary.textContent="",c.stepsAxis.hidden=!0,c.stepsHover.hidden=!0,c.stepsHover.textContent="",Vt=[],Nn=0,Bt=[],ct=null,Et=null,E&&Bo===null)return;Bo=null,is=g,to=U,as=i,ls=s,In=null;let L=$e?"no rated steps for this subagent yet":t.length>0||n>0?"no rated steps yet":"no finished steps yet";r.innerHTML=`<text x="${(i/2).toFixed(1)}" y="${(s/2).toFixed(1)}" text-anchor="middle" fill="var(--oc-muted)" font-size="11">${L}</text>`;return}c.stepsAxis.hidden=!1;let z=A[0]?.at??e.stepsFrom;c.stepsStart.textContent=z?`start ${zo(z)}`:"",c.stepsStart.title="the first step on the chart";let ne=A.at(-1)?.at??null,Z=_t===0,I=It(e.recording,e.generatedAt);c.stepsNow.textContent=Z&&!I?`now ${zo(Date.now())}`:`last ${zo(ne)}`,c.stepsNow.title=Z&&!I?"the current time":"the newest step on the chart";let W=A.reduce((L,w)=>L+w.tokens,0),P=A.reduce((L,w)=>L+w.ms,0),ie=P>0?W/P*1000:0,q=A.reduce((L,w)=>Math.max(L,w.tps),0),R=Rn(q),v=(i-Qe)/A.length,Ae=A.length>40?1:4,he=Math.min(24,Math.max(Math.min(1,v),v-Ae)),fe=[];if(q>0)fe.push(`peak ${Math.round(q)}`);if(ie>0)fe.push(`avg ${Math.round(ie)}`);if(c.stepsSummary.textContent=fe.join(" · "),F===null)c.stepsHover.hidden=!0,c.stepsHover.textContent="",c.stepsStart.hidden=!1,c.stepsNow.hidden=!1;else{if(c.stepsHover.hidden=!1,en(c.stepsHover,ml(A[F])),ee!==null&&c.stepCursor.getAttribute("aria-valuetext")!==c.stepsHover.textContent)c.stepCursor.setAttribute("aria-valuetext",c.stepsHover.textContent);c.stepsStart.hidden=!0,c.stepsNow.hidden=!0}let xe=E&&ie===Bo&&A.length===Vt.length&&A.every((L,w)=>L.tps===Vt[w].tps&&L.sub===Vt[w].sub);if(Vt=A,Nn=v,xe&&F===In)return;if(xe&&Bt.length===A.length){let L=(w)=>{let Ne=Bt[w];if(!Ne)return;if(Ne.setAttribute("opacity",Ji(w,Bt.length,F)),w===F)Ne.setAttribute("data-role","step-hover");else Ne.removeAttribute("data-role")};if(In!==null)L(In);if(F===null)ct?.remove(),ct=null;else{if(L(F),!ct)ct=document.createElementNS("http://www.w3.org/2000/svg","rect"),ct.setAttribute("y","0"),ct.setAttribute("height",String(s)),ct.setAttribute("fill","var(--oc-fg)"),ct.setAttribute("opacity","0.08"),ct.setAttribute("data-role","step-hover-col"),r.insertBefore(ct,Bt[0]??null);ct.setAttribute("x",(Qe+F*v).toFixed(1)),ct.setAttribute("width",v.toFixed(1))}In=F;return}Bo=ie,is=g,to=U,as=i,ls=s,In=F;let ce=[ia(R,i,s,d)];if(F!==null)ce.push(`<rect x="${(Qe+F*v).toFixed(1)}" y="0" width="${v.toFixed(1)}" height="${s}" fill="var(--oc-fg)" opacity="0.08" data-role="step-hover-col" />`);if(A.forEach((L,w)=>{let Ne=s-2*d,de=Math.max(1.5,yn(L.tps,R)*Ne),Se=Qe+w*v+(v-he)/2,pe=w===F?' data-role="step-hover"':"";ce.push(`<g data-bar="step" opacity="${Ji(w,A.length,F)}"${pe}>${El(L,Se,he,s-d,Ne,de)}</g>`)}),ie>0){let L=s-d-yn(ie,R)*(s-d*2);ce.push(`<line data-role="step-avg" x1="${Qe}" y1="${L.toFixed(1)}" x2="${i}" y2="${L.toFixed(1)}" stroke="var(--g-ref, var(--oc-muted))" stroke-width="1" stroke-dasharray="4 3" opacity="0.6" />`)}if(q>0){let L=s-d-yn(q,R)*(s-d*2);ce.push(`<line data-role="step-peak" x1="${Qe}" y1="${L.toFixed(1)}" x2="${i}" y2="${L.toFixed(1)}" stroke="var(--g-ref, var(--oc-muted))" stroke-width="1" stroke-dasharray="4 3" opacity="0.6" />`)}r.innerHTML=ce.join(""),Bt=[...r.querySelectorAll('[data-bar="step"]')],ct=r.querySelector('rect[data-role="step-hover-col"]')}var gl={tool:"tool","waiting-permission":"permission","waiting-question":"question"};function Sl(e){if(e.status==="streaming")return e.tps>=1?`${Math.round(e.tps)} tok/s`:"thinking";return gl[e.status]??""}var En=new Map;function la(e){let t=Array.isArray(e?.models)?e.models:[];if(t.length<2){c.models.hidden=!0;return}c.models.hidden=!1,c.modelsMeta.textContent=`${t.length} models`;let n=[];for(let o of t){let r=y("div","model-row"),i=y("span","model-name",o.name||o.model||"model");i.title=`${o.provider}/${o.model}`;let s=y("span","model-value",`$${(o.apiValue??0).toFixed(2)}`),d=y("span","model-meta"),u=o.drift?` · drift ${(o.drift*100).toFixed(1)}%`:"";d.textContent=`${we(o.consumed??0)} tok · billed ${$n(o.billed??0)}${u}`,r.append(i,s,d),n.push(r)}c.modelsList.replaceChildren(...n)}function Ss(e,t=0){let n=Array.isArray(e)?e:[];if(!Lt||n.length===0){if(!Lt&&c.subsDetail.hidden)c.subsDetailList.replaceChildren(),c.subsDetailMeta.textContent="",gn="";return}c.subsDetail.hidden=!1,c.subsDetailMeta.textContent=`${Math.max(n.length,t)} in this tree`;let o=n.map((u)=>`${u.id}:${u.steps}:${u.lastAt}:${u.cost}:${u.status}:${u.consumed}`).join("|");if(o===gn)return;gn=o;let r=Date.now(),i=[],s=c.subsDetailList.contains(document.activeElement)?document.activeElement.dataset.member:null,d=null;for(let u of n){let p=y("div","sub-detail");if(p.dataset.member=u.id,$e===u.id)p.dataset.selected="true";if(p.setAttribute("role","button"),p.tabIndex=0,p.setAttribute("aria-pressed",$e===u.id?"true":"false"),s===u.id)d=p;let f=()=>{if($e=$e===u.id?null:u.id,$e)c.history.open=!0;if(c.subsToggle.dataset.filtered=String(Boolean($e)),gn="",Q)Ss(Q.subagents?.members??[]),vt(Q)};p.addEventListener("click",f),p.addEventListener("keydown",(F)=>{if(F.key!=="Enter"&&F.key!==" ")return;F.preventDefault(),f()});let g=y("div","sub-detail-head"),k=y("i","dot");k.dataset.state=Jr(u.status);let T=y("span","sub-detail-title",u.title||u.id||"subagent");T.title=u.title||u.id||"";let _=u.lastAt?Qt(r-u.lastAt):"",A=y("span","sub-detail-when",!u.lastAt?"never":_?`${_} ago`:"just now");g.append(k,T,A);let U=y("div","sub-detail-stats"),ee=u.steps>0?` · ${u.steps} step${u.steps===1?"":"s"}`:"";U.textContent=`${we(u.consumed??0)} tokens · ${u.cost>0?$n(u.cost):"$0"} billed · avg ${Math.round(u.avgTps??0)} tok/s · peak ${Math.round(u.peakTps??0)} tok/s${ee}`,p.append(g,U),i.push(p)}c.subsDetailList.replaceChildren(...i),d?.focus()}function ca(e,t,n){if(c.legend.hidden=n===0,e.length===0){Kt(c.subsBlock,null,!1,()=>{c.subsList.replaceChildren(),En.clear()});return}let o=c.subsBlock.hidden;Kt(c.subsBlock,null,!0),c.subsMeta.textContent=t<n?`${t} running · ${n} total`:`${t} running`;let r=e.slice(0,6),i=new Set(r.map((u)=>u.id));for(let[u,p]of En){if(i.has(u))continue;Kt(p.node,null,!1,()=>{if(p.slot.remove(),En.get(u)===p)En.delete(u)})}let s=null;for(let u of r){let p=En.get(u.id);if(!p){let g=y("div","drawer"),k=y("div"),T=y("div","sub-row");T.dataset.sub=u.id;let _=y("i","dot"),A=y("span","sub-title"),U=y("span","sub-rate");if(T.append(_,A,U),k.append(T),g.append(k),p={dot:_,node:T,rate:U,title:A,slot:g},En.set(u.id,p),o)g.classList.add("initial")}else Kt(p.node,null,!0);p.dot.dataset.state=Jr(u.status),p.title.textContent=u.title||"subagent",p.title.title=u.title||u.id||"",p.rate.textContent=Sl(u);let f=s?s.nextElementSibling:c.subsList.firstElementChild;while(f?.inert)f=f.nextElementSibling;if(f!==p.slot)c.subsList.insertBefore(p.slot,f);s=p.slot}let d=t>r.length?`+${t-r.length} more`:"";if(d){if(!c.subsMore)c.subsMore=y("div","sub-more");c.subsMore.textContent=d,c.subsList.append(c.subsMore)}else if(c.subsMore?.parentNode)c.subsMore.remove()}function da(){if(qo?.dispose(),qo=null,Tn)Tn.textContent=""}function Jo(e,t,n,o){if(qo)return;qo=e==="empty"?jr(Tn,{title:n,body:o}):zr(Tn,{tone:t,title:n,body:o})}function Tl(e){if(!Qn&&e>wn)St=rn;if(!Zn&&!wt&&e>tn){if(yt=0,_t>0)_t=0,to=""}if(Lt&&e>ms&&!c.subsDetail.matches(":hover")&&!c.subsDetail.contains(document.activeElement))Lt=!1,gn="",Kt(c.subsDetail,c.subsToggle,!1)}function nn(){if(Ln!==null||!Q||c.app.hidden||document.hidden)return;let e=c.output.open&&(gt!==St||ro&&!be.matches),t=c.history.open&&Math.abs(Tt-(yt||Rt))>0.5;if(!e&&!t){no=0;return}Ln=requestAnimationFrame(bl)}function bl(e){if(Ln=null,!Q||c.app.hidden||document.hidden)return;let t=no?Math.min(200,e-no):16;no=e;let n=be.matches?1:1-Math.exp(-t/nl);if(c.output.open&&gt!==St){if(gt+=(St-gt)*n,Math.abs(St-gt)<40)gt=St;Nt(Q)}else if(c.output.open&&ro&&!be.matches)Nt(Q);let o=yt||Rt;if(c.history.open&&Math.abs(Tt-o)>0.5){if(Tt+=(o-Tt)*n,Math.abs(Tt-o)<0.5)Tt=o;vt(Q)}nn()}function Al(){if(be.matches)return;if([...c.app.querySelectorAll(".rail-section:not([hidden]), .foot")].forEach((t,n)=>{hn(t,{delay:120+n*90,distance:12,duration:700})}),c.output.open)c.live.parentElement.animate([{clipPath:"inset(-8px 100% -8px 0)"},{clipPath:"inset(-8px -8px -8px 0)"}],{duration:1100,delay:220,easing:Lo,fill:"backwards"});let e=Math.min(34,520/Math.max(1,Bt.length));Bt.forEach((t,n)=>{Pn.push(t.animate([{transform:"scaleY(0)"},{transform:"scaleY(1)"}],{duration:620,delay:360+n*e,easing:Lo,fill:"backwards"}))})}function er(e){if(!c)return;if(e.ok===!1){c.app.hidden=!0,bn(),Jo("banner","warning","Gauge cannot read this session",e.error||"OpenCode access is not available.");return}da(),c.app.hidden=!1;let t=c.face.render(e);if(!ft&&e.cost?.rates?.model)ft=e.cost.rates.model;c.model.textContent=e.gauge?.chatModel?.name||ft;let n=(e.live?.charsPerSecond??0)<5,o=Go(e.stream),r=e.subagents??{count:0,running:0,loading:0,streaming:0,tool:0,active:[]},i=Array.isArray(r.active)?r.active:[],s=r.running??i.length,d=r.loading??0,u=r.partial??0,p=Boolean(e.historyPartial),f=e.gauge?.reading??null,g=e.doing??null,k=e.status==="streaming"&&!(e.live?.tps>0)?Ht.en.thinking:_s[e.status];if(c.statusLabel.textContent=o||(g?qn(g,Ht.en):null)||(f||e.gauge?.prompt&&n?"reading":k??_s.idle),!o&&!g&&e.turn?.active&&e.turn.startedAt){let W=Qt(ea(e)-e.turn.startedAt);if(W)c.statusLabel.textContent+=` · ${W}`}c.statusLabel.classList.toggle("long-status",c.statusLabel.textContent.length>23),ro=!o&&e.status==="streaming"&&!n,c.tpsSub.textContent=e.status==="streaming"?n?e.live?.subagent?"a subagent is thinking · nothing streamed in the last 3 s":"thinking · nothing streamed in the last 3 s":e.live?.subagent?`${r.streaming>1?`${r.streaming} subagents are`:"a subagent is"} writing`:"rate over the last 3 s":e.status==="tool"?e.live?.subagent?"a subagent is running a tool · the model is not streaming":"a tool is running · the model is not streaming":e.status==="waiting-permission"?"paused on a permission request":e.status==="waiting-question"?"paused on a question":e.loading?"reading this session’s history":"";let T=Array.isArray(r.members)?r.members:[];if($e&&!T.some((W)=>W.id===$e))$e=null;Tl(performance.now()),Nt(e),vt(e),nn(),ca(i,s,r.count??0),c.app.removeAttribute("data-still");let _=Math.max(T.length,r.count??0);if(c.subsToggle.hidden=_===0,!T.length&&Lt)Lt=!1,Kt(c.subsDetail,c.subsToggle,!1);c.subsToggle.textContent=`${_} subagent${_===1?"":"s"}`,c.subsToggle.dataset.filtered=$e?"true":"false",c.subsToggle.title=$e?"the step chart is filtered to one subagent; open the list to change it":"every subagent session in this tree",Ss(T,r.count??0);let A=e.live?.lastStep,U=e.gauge?.lastTurn,ee=U?.tokensPerSecond,F=e.status!=="idle"||Boolean(e.doing)||Boolean(e.gauge?.reading)||Boolean(e.turn?.active);if(Number.isFinite(ee)&&ee>0){let W=`${ee>=100?ee.toFixed(0):ee.toFixed(1)} tok/s avg`;c.lastRate.textContent=F?`Last reply ${W}`:W,c.lastRest.textContent=F?Number.isFinite(U.tokens)?` · ${we(U.tokens)} tok`:"":typeof e.cost?.lastTurn==="number"?` · ${e.cost.turnLowerBound?"≥ ":""}${$n(e.cost.lastTurn)} at list`:""}else c.lastRate.textContent="",c.lastRest.textContent=A?`last step ${fn(A.ms)}${Number.isFinite(A.tps)&&A.tps>0?"":" · too short to rate"}`:"no finished step yet";if(Kn(Jn,e,Boolean(_n)&&!be.matches&&!document.hidden),!Bi&&!document.hidden){if(Bi=!0,!It(e.recording,e.generatedAt))Al()}if(t&&_n&&!be.matches&&!document.hidden){if(bn(),c.history.open){let W=e.steps?.findLast((P)=>P.tps>0&&!P.aborted&&P.at>_n.stepAt&&P.at>=(e.turn?.startedAt??0)&&(!$e||P.sub===$e));_l(W)}if(c.grid.closest("details").open){let W=0;for(let[P,ie]of Jn){if(ie.value.firstChild.textContent===_n.values.get(P))continue;Pn.push(ie.value.animate([{color:"var(--g-land-ink)"},{color:"var(--oc-fg)"}],{delay:160+W++*40,duration:900,easing:"ease-out"}))}}}if(!jn(e)||!_n)_n={stepAt:e.steps?.at(-1)?.at??0,values:new Map([...Jn].map(([W,P])=>[W,P.value.firstChild.textContent]))};if(f)c.tpsSub.textContent="reading · no output yet";else if(e.gauge?.prompt&&n)c.tpsSub.textContent="reading · no output yet";else if(o)c.tpsSub.textContent="live rate unavailable";c.sessionCount.textContent=`${we(e.totals?.consumed)} tokens`,c.costSummary.textContent=Number.isFinite(e.cost?.billed?.total)?`${Ot(e.cost.billed.total)} billed`:"",ra(e),la(e.cost),Zo(e);let E=e.totals??{},ne=e.status==="streaming"||e.status==="tool"||e.status==="waiting-permission"||e.status==="waiting-question"?"live":E.source==="history"?"from history":"";c.source.textContent=ne;let Z=e.recording??null,I=!Array.isArray(e.points)||e.points.length===0;c.foot.textContent=e.error?`cannot read history: ${e.error}`:Z?.error?`unable to save graph: ${Z.error}`:d>0?`reading ${d} subagent histor${d===1?"y":"ies"}`:u>0?`${u} subagent histor${u===1?"y is":"ies are"} partial`:p?"history is partial":Z?.state==="unrecorded"&&e.status==="idle"&&I?"no live recording yet · the next turn records automatically":e.stream?.state==="open"?"live from OpenCode events":e.stream?.state==="retrying"?"events reconnecting":e.stream?.state==="off"?"totals update each turn · live rate unavailable":"connecting to OpenCode events"}function xl(e){c.app.hidden=!0,bn();let t=e instanceof X?e.code:"",n=e instanceof Error?e.message:String(e);if(t==="NO_SERVICE"||t==="NOT_GRANTED"||t==="SERVICE_FAILED"||t==="DISABLED"){Jo("banner","warning","The token service is not running",t==="SERVICE_FAILED"?`The local service stopped: ${n}`:"Open Settings → Extensions → Gauge and allow the local service, then reopen this panel.");return}Jo("banner","error","Gauge could not read the session",n)}var Qo=0,on=0;function ua(){if(on+=1,Ko=!1,Wo)clearTimeout(Wo);Wo=null}function Ol(){if(ua(),!Ut)return;let e=on,t=async()=>{if(e!==on||document.hidden)return;if(await pa(),e!==on||!Ut)return;let n=Qo>0?Math.min(5000,250*2**Math.min(4,Qo)):yi(Q);Wo=setTimeout(()=>void t(),n)};t()}async function pa(){if(!Ut||Ko||document.hidden)return;let e=Ut,t=on;Ko=!0;try{let n=await Wt.serviceRequest({method:"GET",path:"/state",query:{session:e,steps:String(hs),model:Qi}});if(t!==on)return;let o=JSON.parse(n.body);if(Array.isArray(o.steps))fs=o.steps,hs=o.stepsSeq;else o.steps=fs;o.points=kn(o),o.pointsWide=o.seriesWide?kn(o,"seriesWide"):null,o.pointsLong=o.seriesLong?kn(o,"seriesLong"):null,Q=o,Zi=performance.now(),Qo=0,er(o)}catch(n){if(t!==on)return;Qo+=1,xl(n)}finally{if(t===on)Ko=!1}}Wt.onReady((e)=>{if(Pr(e,document.documentElement),document.documentElement.dataset.pointer=e.device?.pointer??"",document.documentElement.dataset.device=e.device?.formFactor??"",!ps){ps=!0,document.head.append(y("style","",Do)),c=rl(),Jn=Uo(c.grid);for(let[i,s]of[[c.liveCursor,Nt],[c.stepCursor,vt]]){let d=()=>{if(Q)s(Q)};i.addEventListener("focus",d),i.addEventListener("input",d),i.addEventListener("blur",()=>{i.removeAttribute("aria-valuetext"),d()})}c.output.addEventListener("toggle",()=>{if(Q)Nt(Q);nn()}),c.history.addEventListener("toggle",()=>{if(Q)vt(Q);nn()});let t=new ResizeObserver(()=>{if(Q)Nt(Q),vt(Q)});t.observe(c.live),t.observe(c.stepsChart);let n=(i)=>{let s=c.live.getScreenCTM();if(!s)return;let d=new DOMPoint(i.clientX,i.clientY).matrixTransform(s.inverse());if(Sn=d.x>=Qe?d.x:null,Un=d.y,Q)Nt(Q)};c.live.addEventListener("pointermove",(i)=>{if(i.pointerType!=="touch")n(i)}),c.live.addEventListener("click",n),c.liveRange.addEventListener("click",()=>{St=St<300000?300000:St<ss?ss:rn,wn=1/0,Sn=Un=null,nn()}),c.stepRange.addEventListener("click",()=>{if(yt=yt?0:Math.min(jo,Rt),_t=0,Et=null,tn=1/0,Q)vt(Q);nn()}),c.live.addEventListener("wheel",(i)=>{if(!Q)return;i.preventDefault(),Qn=!0;let s=i.deltaY>0?Hi:1/Hi;St=Math.min(ss,Math.max(rn,St*s)),wn=performance.now()+mn(),nn()},{passive:!1}),c.live.addEventListener("pointerenter",(i)=>{if(i.pointerType!=="touch")Qn=!0}),c.live.addEventListener("pointerleave",(i)=>{if(i.pointerType==="touch")return;if(Qn=!1,wn!==1/0)wn=performance.now()+mn();if(Sn=Un=null,Q)Nt(Q)}),c.stepsChart.addEventListener("wheel",(i)=>{if(!Q)return;i.preventDefault(),Zn=!0;let s=Math.min(jo,Rt||jo),d=yt>0?yt:Rt||s,u=i.deltaY<0?Math.max(s,d*0.8):Math.min(Rt||s,d*1.25);yt=u>=(Rt||s)-0.5?0:u,tn=performance.now()+mn(),nn()},{passive:!1}),c.stepsChart.addEventListener("pointerenter",(i)=>{if(i.pointerType!=="touch")Zn=!0}),c.stepsChart.addEventListener("pointerleave",(i)=>{if(i.pointerType==="touch")return;if(Zn=!1,tn!==1/0)tn=performance.now()+mn()}),c.subsDetail.addEventListener("focusin",()=>{ms=performance.now()+mn()}),c.subsToggle.addEventListener("click",()=>{if(Lt=!Lt,gn="",ms=performance.now()+mn(),Q)Ss(Q.subagents?.members??[]);Kt(c.subsDetail,c.subsToggle,Lt)}),c.footCopy.addEventListener("click",async()=>{if(!Q)return;let i=hl(Q);try{if(typeof Wt.writeClipboard==="function")await Wt.writeClipboard(i);else await navigator.clipboard.writeText(i);Yi(c.footCopy,"Copied")}catch(s){c.footCopy.title=String(s?.message??s),Yi(c.footCopy,"Copy failed")}}),c.budgetChip.setAttribute("aria-expanded","false"),Wt.storage.get(Es).then((i)=>{if(Xe=ll(i),oo=!0,c.budgetChip.disabled=!1,Q)er(Q);else Zo(null)}).catch((i)=>{c.budgetChip.title=`budget unavailable: ${i?.message??i}`,console.warn("gauge: could not read the budget",i)}),c.budgetChip.addEventListener("click",()=>{if(c.budgetChip.getAttribute("aria-expanded")!=="true")cl();else sa()}),c.footCeiling.addEventListener("click",()=>{if(eo=eo==="session"?"turn":"session",c.footCeiling.textContent=eo==="turn"?"Turn peak":"Tree peak",Q)Nt(Q)});let o=(i)=>{if(Vt.length===0||!(Nn>0))return;let s=i.clientX-c.stepsChart.getBoundingClientRect().left,d=s<Qe?null:Math.min(Vt.length-1,Math.floor((s-Qe)/Nn));if(d===Et)return;if(Et=d,Q)vt(Q)};c.stepsChart.addEventListener("pointerleave",(i)=>{if(i.pointerType==="touch")return;if(Et===null)return;if(Et=null,Q)vt(Q)}),c.stepsChart.addEventListener("pointerdown",(i)=>{if(!Q||Vt.length===0||!(Nn>0))return;wt={pan:_t,x:i.clientX,slot:Nn},o(i),c.stepsChart.setPointerCapture?.(i.pointerId)}),c.stepsChart.addEventListener("pointermove",(i)=>{let s=wt?i.clientX-wt.x:0;if(!wt||Tt>=Rt||Math.abs(s)<5){if(i.pointerType!=="touch")o(i);return}let d=s/wt.slot;_t=Math.max(0,wt.pan+d),Et=null,vt(Q)});let r=()=>{if(!wt)return;if(wt=null,tn!==1/0)tn=performance.now()+mn()};if(c.stepsChart.addEventListener("pointerup",r),c.stepsChart.addEventListener("pointercancel",r),c.footClock){let i=Intl.DateTimeFormat().resolvedOptions().timeZone;c.footClock.title=i?`your time · ${i}`:"your time";let s=()=>{if(c&&!document.hidden)c.footClock.textContent=na()};s(),setInterval(s,1000)}}c.app.dataset.surface=e.surface,bn(),c.face.configure(e)});Wt.onSession((e)=>{if(!ps)return;let t=e?.model;Qi=typeof t==="string"?t:"",Yo=typeof e?.title==="string"?e.title:"",ft=typeof t==="string"?t.replace(/^.*\//,""):typeof t?.name==="string"?t.name:"";let n=e?.id??null;if(n===Ut&&(n||Tn.childNodes.length))return;c.face.reset(),bn();for(let o of c.app.getAnimations({subtree:!0}))o.cancel();_n=null,c.app.setAttribute("data-still","");for(let o of c.app.querySelectorAll(".rail-section"))o.open=Boolean(n)&&(o.hasAttribute("data-default-open")||c.app.dataset.surface==="page"&&o.matches(".cost"));if(c.model.textContent=ft,c.model.title=Yo,ro=!1,c.lastRate.textContent="",c.lastRest.textContent="no finished step yet",fs=[],hs=-1,gt=rn,St=rn,yt=0,Tt=0,Rt=0,_t=0,wt=null,$e=null,Lt=!1,gn="",c.subsDetail.hidden=!0,c.subsDetail.closest(".drawer").inert=!0,c.subsToggle.setAttribute("aria-expanded","false"),c.subsDetailList.replaceChildren(),c.subsDetailMeta.textContent="",c.subsToggle.hidden=!0,En.clear(),c.subsList.replaceChildren(),c.subsBlock.hidden=!0,c.subsBlock.closest(".drawer").inert=!0,to="",Et=null,Qn=Zn=!1,wn=tn=0,Sn=null,Un=null,Ut=n,Q=null,da(),Kn(Jn,{}),c.sessionCount.textContent="",c.costSummary.textContent="",ra({}),la({}),oo=!0,Zo(null),c.statusLabel.textContent=_s.idle,c.tpsSub.textContent="",ca([],0,0),vt({steps:[],stepsKnown:0}),Nt({points:[],rates:{avg:0,peak:0}}),c.source.textContent="",c.foot.textContent="",!Ut){c.app.style.display="none",ua(),Jo("empty","neutral","No session open","Open a chat and this panel follows it.");return}c.app.style.display="",Ol()});document.addEventListener("visibilitychange",()=>{if(document.hidden){if(Ln!==null)cancelAnimationFrame(Ln);Ln=null,no=0,bn()}else pa()});Fo.addEventListener("change",(e)=>{if(e.matches&&c){bn();for(let t of c.app.getAnimations({subtree:!0}))t.cancel()}if(Q)er(Q)});})();
