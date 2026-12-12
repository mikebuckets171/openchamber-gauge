(()=>{var re="openchamber.sdk",se=1;var ir=`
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
`;function ar(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(o)=>{let r=o.target===e?t:o.target;if(!(r instanceof Element))return;if(!r.hasAttribute("data-oc-scrolling"))r.setAttribute("data-oc-scrolling","");let i=n.get(r);if(i!==void 0)clearTimeout(i);n.set(r,setTimeout(()=>{n.delete(r),r.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var ma=`(${ar.toString()})(document);`;var lr=128,cr=65536;var Eo=128;var go=65536;var dr=8000,ur=192000,pr=120000;var xs=(e)=>{let t=[],n=0,o=0;return{push:(r)=>{t.push(r),o+=r.length;while(o-n>e&&t.length>1){let i=t.shift();o-=i?.length??0,n=0}},pull:(r)=>{let i=0;while(i<r.length&&t.length>0){let s=t[0],d=Math.min(r.length-i,s.length-n);if(r.set(s.subarray(n,n+d),i),i+=d,n+=d,n>=s.length)t.shift(),o-=s.length,n=0}r.fill(0,i)},clear:()=>{t.length=0,n=0,o=0},get size(){return o-n}}};var ys=/^[a-z][a-z0-9-]{0,39}$/;var Os=(e)=>Object(e)===e&&!Array.isArray(e),fr=(e,t)=>Object.keys(e).every((n)=>t.includes(n)),vs=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Rs=(e)=>String(e)===e&&e.length>=1&&e.length<=80,ks=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let n of e){if(!Os(n)||!ys.test(n.id)||!vs(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(t.has(n.id))return!1;if(t.add(n.id),n.kind==="button"){if(!fr(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!fr(n,["kind","id","label","value","options","disabled"]))return!1;if(!Rs(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let o=new Set;for(let r of n.options){if(!Os(r)||!fr(r,["value","label"])||!Rs(r.value)||!vs(r.label)||o.has(r.value))return!1;o.add(r.value)}if(!o.has(n.value))return!1}return!0};var Ms=["{id}","{segment}","{segments+}"];var Dl=new Set(Ms);var Cs=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var Bl=new Set(Cs);var So=20000000,To=256;var hr=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Is=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==t.bytes[n])return!1;return!0};var ws=/^[A-Za-z0-9_-]{1,80}$/;var Ns=["left","right","top","bottom"];var Us=(e,t=0,n={remaining:16000})=>{if(--n.remaining<0||t>=32)return!1;if(e===null)return!0;let o=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let r of o)if(!Us(r,t+1,n))return!1;return!0},mr=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(mr);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(mr)}return String(e)===e||Number.isFinite(e)},_r=(e)=>{try{if(String(e.id)!==e.id||!ws.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Ns.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Us(e.data)||!mr(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Ls=/^[0-9a-f]{7,64}$/i,Ps=(e)=>Ls.test(e),Er=255,$s=(e,t,n)=>({openSurface:(o,r)=>e({channel:re,v:se,type:"open-surface",id:t(),payload:r===void 0?{surfaceId:o}:{surfaceId:o,options:r}}),openCommit:(o)=>Ps(o)?e({channel:re,v:se,type:"open-commit",id:t(),payload:{sha:o}}):n("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:o})=>{let r=o.trim();if(!r||r.length>Er)return n(`Base must contain 1 to ${Er} characters.`);return e({channel:re,v:se,type:"open-walkthrough",id:t(),payload:{base:r}})}});var Sr=2000;var Gs=["file","directory","other","missing"],Tr=(e)=>Boolean(e&&"sessionId"in e),br=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var bo=500,Ao=32000,Fs=16000,Hs=128,Xs=200,xo=2000,Bs=16000,Vs=80,Ws=200,Ks=16000;var js=2000;var Ar=20000,Oo=1024,vo=2000000;var Ro=64000,yo=8000,xr=4000;var Or=960000;var zs=999,qs=1e4,Wn=500,Ys=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Js=["stopped","starting","ready","failed"],va=new Set(Ys),Qs=(e)=>va.has(e),Zs=(e)=>e&&Qs(e)?e:"HOST_REJECTED",Rn=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(Rn);if(Object(e)===e)return Object.values(e).every(Rn);return!1},ei=(e)=>Rn(e)&&JSON.stringify(e).length<=Ks,Ds=(e)=>e?.trim().slice(0,Ws)??"",ln=(e)=>{let t=e.id.trim().slice(0,Hs),n=e.title.trim().slice(0,Xs),o=e.url.trim().slice(0,xo),r=e.text?.trim().slice(0,Bs),i=e.author?.trim().slice(0,Vs),s=e.kind==="pull"?"pull":"issue",d={providerId:e.providerId.trim(),id:t,title:n||t,url:o,kind:s};if(r)d.text=r;if(i)d.author=i;if(s==="pull"){let u=Ds(e.branches?.head),p=Ds(e.branches?.base);if(u&&p)d.branches={head:u,base:p}}if(ei(e.data))d.data=e.data;return d},vr=(e)=>{let t=ln(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},Rr=(e)=>{let t={text:e.text.trim().slice(0,Fs)};if(e.send)t.send=!0;return t},yr=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(zs,Math.max(0,Math.round(e)))},kr=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(qs,Math.max(0,Math.ceil(e)))};var yn=(e)=>e.length>0&&e.length<=Oo&&!e.includes("\x00")&&!e.includes("\\");var Kn=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>js)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},Ra=new Set(Js),Mr=(e)=>Boolean(e&&"status"in e&&Ra.has(String(e.status))&&!("body"in e)),Cr=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Ir=(e)=>Boolean(e&&"written"in e&&e.written===!0),wr=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),ya=new Set(Gs),Nr=(e)=>Boolean(e&&"kind"in e&&"size"in e&&ya.has(String(e.kind))&&Number.isFinite(e.size)),Ur=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),ka=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),Ma=(e)=>Object(e)===e?e:null,gr=(e)=>String(e)===e&&e.length>0,Ca=(e)=>{if(!gr(e.id))return null;if(e.ok===!0){let t={channel:re,v:se,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&gr(e.error))return{channel:re,v:se,type:"result",id:e.id,ok:!1,error:e.error,code:Zs(gr(e.code)?e.code:void 0)};return null},Lr=(e)=>{let t=Ma(e);if(!t||t.channel!==re||t.v!==se)return null;if(t.type==="result")return Ca(t);if(!ka.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var ti=(e,t,n,o)=>{let r={channel:re,v:se},i=(d)=>d!==void 0&&(!d.trim()||d.length>1024),s=()=>n("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(d)=>{if(i(d.sessionId))return n("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(d.sessionId!==void 0&&!o())return s();return e({...r,type:"session-link",id:t(),payload:{...ln(d),sessionId:d.sessionId}})},sessionUnlink:({url:d,sessionId:u})=>{if(i(u))return n("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!o())return s();let p=d.trim().slice(0,xo);if(!p)return n("BAD_PATH","A link URL is required.");return e({...r,type:"session-unlink",id:t(),payload:{url:p,sessionId:u}})}}};var Pr=67108864,ni=300000,ko=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),oi=(e)=>Boolean(e&&"status"in e&&"bytes"in e&&Number.isInteger(e.status)&&e.bytes instanceof Uint8Array),ri=(e,t,n,o,r)=>{async function i(s){if(!Kn(s.path))return o();let d=s.responseType==="bytes",u=s.bytes!==void 0||d;if(u&&!r())return n("UNSUPPORTED","This OpenChamber cannot move bytes between a panel and its service.");if(s.bytes!==void 0){if(!(s.bytes instanceof Uint8Array)||s.body!==void 0||s.method==="GET")return n("HOST_REJECTED","Send bytes as a Uint8Array, without a body, on a method other than GET.");if(s.bytes.byteLength>Pr)return n("FILE_TOO_LARGE",`Bytes are over ${Pr}.`)}let p={channel:re,v:se,type:"service-request",id:t(),payload:s},f=await(u?e(p,ni):e(p));if(d){if(oi(f))return f}else if(ko(f))return f;return n("HOST_REJECTED","Host service request result was empty.")}return i};var si=(e)=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let n=String(t.mime),o=String(t.dataUrl),r=t.background===null?null:String(t.background);return n===t.mime&&n.length>0&&o===t.dataUrl&&o.startsWith("data:")&&(r===null||r===t.background)}if(t.kind==="symbol"){let n=String(t.symbol),o=t.color===null?null:String(t.color);return n===t.symbol&&n.length>0&&(o===null||o===t.color)}return!1};var ii=(e,t,n,o)=>{let r={channel:re,v:se},i=async(s)=>{if(s.kind!=="projects")n(s.projectId);let d=await e({...r,type:"workspace-read",id:t(),payload:s});if(!d||!("kind"in d)||!("state"in d)||d.kind!==s.kind)return o("Host did not return workspace data.");return d};return{listProjects:async()=>{let s=await i({kind:"projects"});if(s.kind!=="projects")return o("Expected projects.");return s},getProjectIcon:async(s)=>{n(s);let d=await e({...r,type:"project-icon",id:t(),payload:{projectId:s}});if(!si(d))return o("Host did not return a project icon.");return d},listWorktrees:async(s)=>{let d=await i({kind:"worktrees",projectId:s});if(d.kind!=="worktrees")return o("Expected worktrees.");return d},listSessions:async(s)=>{let d=await i({kind:"sessions",projectId:s});if(d.kind!=="sessions")return o("Expected sessions.");return d}}};var ai=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),Ia=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class H extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var li=()=>Promise.reject(new H("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Mo=()=>Promise.reject(new H("BAD_PATH",`File path must be 1 to ${Oo} characters without NUL or backslash.`)),Co=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new H("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},te=(e)=>(e.value+=1,`oc-${e.value}`),$r=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new H("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((l)=>l===t.parent),o=e.requestTimeoutMs??Ar,r=new Set,i=new Set,s=new Set,d=new Set,u=new Set,p=new Set,f=new Set,g=new Set,M=new Set,b=new Set,h=new Set,A=new Set,L=[],ee=null,F=null,E=new Set,j=new Set,oe=null,Z=null,I=!1,V=new Map,D=new Map,ie=new Map,z=!1,R={value:0},v=null,xe=null,me=!1,he=!1,Oe=null,de=null,P=(l)=>{if(!l)return null;return{sessionId:l.id,phase:l.busy?"started":"completed"}},N=(l)=>{t.parent.postMessage(l,"*")},Me=()=>{if(z||t.parent===t||A.size===0||v?.features?.lateGenerateResults!==!0)return;N({channel:re,v:se,type:"generate-late-listen"})},ae=(l,a)=>{for(let _ of l)try{_(a)}catch(O){console.error(O)}},We=(l)=>{if(!(l instanceof MessageEvent))return;if(!n(l.source))return;let a=Lr(l.data);if(!a)return;if(a.type==="workspace"){let O=D.get(a.payload.subscriptionId);if(O)ae([O],a.payload.snapshot);return}if(a.type==="shells"){let O=ie.get(a.payload.subscriptionId);if(O)ae([O],a.payload.snapshot);return}if(a.type==="microphone-audio"){de?.queue.push(a.payload.samples);return}if(a.type==="microphone-ended"){let O=de;if(!O)return;de=null,O.release(),ae(O.endedListeners,a.payload.reason);return}if(a.type==="ready"){if(v=a.payload,xe=P(a.payload.session),ae(r,a.payload),ae(i,a.payload.directory),ae(s,a.payload.session),xe)ae(d,xe);if(ae(u,a.payload.connection),ae(p,a.payload.settings),ae(f,a.payload.item),a.payload.block)ae(g,a.payload.block);Me();return}if(a.type==="service-event"){ae(M,a.payload);return}if(a.type==="generate-late"){if(A.size===0)L.push(a.payload);else ae(A,a.payload);return}if(a.type==="directory"){if(v)v={...v,directory:a.payload.directory};ae(i,a.payload.directory);return}if(a.type==="session"){if(v)v={...v,session:a.payload.session};if(!a.payload.session)xe=null;else if(xe?.sessionId!==a.payload.session.id)xe=P(a.payload.session);ae(s,a.payload.session);return}if(a.type==="session-lifecycle"){xe=a.payload,ae(d,a.payload);return}if(a.type==="connection"){if(v)v={...v,connection:a.payload.connection};ae(u,a.payload.connection);return}if(a.type==="settings"){if(v)v={...v,settings:a.payload.settings};ae(p,a.payload.settings);return}if(a.type==="item"){if(v)v={...v,item:a.payload.item};ae(f,a.payload.item);let O=l.ports[0];O?.postMessage(null),O?.close();return}if(a.type==="status-control-event"){ae(b,a.payload);return}if(a.type==="popover-closed"){ae(h,a.payload);return}if(a.type==="action"){let O=(J)=>{if(!z)N({channel:re,v:se,type:"action-result",id:a.id,payload:J})},K=F;if(!K){O({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>K(a.payload)).then(()=>O({ok:!0}),(J)=>{let ge=(J instanceof Error?J.message:String(J)).trim();O({ok:!1,error:(ge||"Action failed.").slice(0,Wn)})});return}if(a.type==="file-open"){let O=a.payload;if(Z&&Is(Z,O))return;Z=O,ae(E,a.payload);return}if(a.type==="file-saved"){ae(j,a.payload.version);return}if(a.type==="file-snapshot"){let O=(ge)=>{if(!z)N({channel:re,v:se,type:"file-snapshot-result",id:a.id,payload:ge})},K=(ge)=>O({error:(ge.trim()||"Could not read the edited file.").slice(0,Wn)}),J=oe;if(!J){K("This extension does not edit files.");return}Promise.resolve().then(()=>J(a.payload.purpose)).then((ge)=>{if(hr(ge)>So){K(`The file is over ${So} ${"bytes"in ge?"bytes":"characters"}.`);return}if(ge.version.length>To){K(`The snapshot version is over ${To} characters.`);return}O({snapshot:"bytes"in ge?{bytes:ge.bytes,version:ge.version}:{content:ge.content,version:ge.version}})},(ge)=>K(ge instanceof Error?ge.message:String(ge)));return}if(a.type==="resolve"){let O=(J)=>{N({channel:re,v:se,type:"resolve-result",id:a.id,payload:J})},K=ee;if(!K){O({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>K(a.payload)).then((J)=>O({item:J?ln(J):null}),(J)=>{let ge=(J instanceof Error?J.message:String(J)).trim();O({error:(ge||"Command failed.").slice(0,Wn)})});return}let _=V.get(a.id);if(!_)return;if(clearTimeout(_.timer),V.delete(a.id),a.ok){_.resolve(a.payload);return}_.reject(new H(a.code,a.error))};t.addEventListener("message",We),N({channel:re,v:se,type:"hello"});let fe=(l,a=o)=>{if(z||t.parent===t)return Promise.reject(new H("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((_,O)=>{let K=setTimeout(()=>{V.delete(l.id),O(new H("HOST_TIMEOUT","Host did not answer in time."))},a);V.set(l.id,{resolve:_,reject:O,timer:K}),N(l)})},Y=(l)=>fe(l).then(()=>{return}),x={channel:re,v:se},W=(l)=>{if(!z&&t.parent!==t)N(l)},q=()=>W({...x,type:"file-save"}),Se=()=>{if(!z&&t.parent!==t)N({...x,type:"microphone-close",id:te(R)})},Pe=async()=>{if(de)throw new H("HOST_REJECTED","The microphone is already open in this frame.");if(v?.features?.microphone!==!0)throw new H("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let l=globalThis.AudioContext;if(typeof l!=="function")throw new H("UNSUPPORTED","This frame has no Web Audio.");let a=new l;if(a.sampleRate<dr||a.sampleRate>ur)throw a.close().catch(()=>{return}),new H("UNSUPPORTED",`Audio at ${a.sampleRate} Hz is not supported.`);let _=a.state==="suspended"?a.resume().catch(()=>{return}):void 0,O=xs(Math.round(a.sampleRate/4)),K=a.createScriptProcessor(1024,1,1);K.onaudioprocess=(we)=>O.pull(we.outputBuffer.getChannelData(0));let J=a.createMediaStreamDestination();K.connect(J);let ge=new Set,ht={queue:O,endedListeners:ge,release:()=>{K.onaudioprocess=null,K.disconnect(),O.clear();for(let we of J.stream.getTracks())we.stop();a.close().catch(()=>{return})}};de=ht;try{let we=await fe({...x,type:"microphone-open",id:te(R),payload:{sampleRate:a.sampleRate}},pr);if(!we||!("opened"in we)||we.opened!==!0)throw new H("HOST_REJECTED","Host did not open the microphone.");if(await _,de!==ht)throw new H("DISCONNECTED","The microphone closed while it was opening.")}catch(we){if(de===ht)de=null;throw ht.release(),Se(),we}return{stream:J.stream,close:()=>{if(de!==ht)return;de=null,ht.release(),Se()},onEnded:(we)=>(ge.add(we),()=>{ge.delete(we)})}},ve=(l)=>{if(!ai(l)||!Ia(l))return;l.preventDefault(),q()},$e=(l)=>{if(!ai(l)||l.key!=="Escape"||v?.surface!=="popover"||!v.popover)return;l.preventDefault(),ue(v.popover.id,"escape").catch(()=>{return})},_e=()=>{let l=v?.surface==="popover"?v.popover:void 0;if(!l)return;let a=me||he;if(Oe===a)return;Oe=a,De(l.id,a).catch(()=>{return})},le=()=>{if(v?.surface!=="popover"||me)return;me=!0,_e()},Ke=(l)=>{if(v?.surface!=="popover"||l.relatedTarget!==null||!me)return;me=!1,_e()},je=()=>{if(v?.surface!=="popover"||he)return;he=!0,_e()},Fe=()=>{if(v?.surface!=="popover"||!he)return;he=!1,_e()},Re=(l,a=1024)=>{if(!l.trim()||l.length>a)throw new H("HOST_REJECTED",`Identity must contain 1 to ${a} characters.`)},Ce=async(l,a)=>{if(l.kind!=="projects")Re(l.projectId);let _=te(R);D.set(_,a);try{await Y({...x,type:"workspace-subscribe",id:te(R),payload:{subscriptionId:_,query:l}})}catch(O){if(D.delete(_),!z)N({...x,type:"workspace-unsubscribe",id:te(R),payload:{subscriptionId:_}});throw O}return()=>{if(!D.delete(_)||z)return;N({...x,type:"workspace-unsubscribe",id:te(R),payload:{subscriptionId:_}})}},ye=async(l,a)=>{if(l.kind==="session")Re(l.sessionId);if(l.kind==="project")Re(l.projectId);let _=te(R);ie.set(_,a);try{await Y({...x,type:"shells-subscribe",id:te(R),payload:{subscriptionId:_,scope:l}})}catch(O){if(ie.delete(_),!z)N({...x,type:"shells-unsubscribe",id:te(R),payload:{subscriptionId:_}});throw O}return()=>{if(!ie.delete(_)||z)return;N({...x,type:"shells-unsubscribe",id:te(R),payload:{subscriptionId:_}})}},G=async(l)=>{if("key"in l&&(l.key.length===0||l.key.length>lr))throw new H("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(l.op==="set"&&!Rn(l.value))throw new H("HOST_REJECTED","Storage values must be JSON.");if(l.op==="set"&&new TextEncoder().encode(JSON.stringify(l.value)).length>cr)throw new H("HOST_REJECTED","Storage value exceeds 64 KiB.");if(l.scope==="device"&&v?.features?.deviceStorage!==!0)throw new H("UNSUPPORTED","This host does not support device storage.");let a=await fe({...x,type:"storage",id:te(R),payload:l});if(!a||!("storage"in a)||a.op!==l.op)throw new H("HOST_REJECTED","Host did not return storage data.");return a},ue=(l,a)=>v?.features?.popovers!==!0&&!(v?.surface==="popover"&&v.popover?.id===l)?Promise.reject(new H("UNSUPPORTED","This host does not support popovers.")):Y({...x,type:"popover-close",id:te(R),payload:a?{id:l,reason:a}:{id:l}}),De=(l,a)=>v?.features?.popovers!==!0&&!(v?.surface==="popover"&&v.popover?.id===l)?Promise.reject(new H("UNSUPPORTED","This host does not support popovers.")):Y({...x,type:"popover-anchor",id:te(R),payload:{id:l,active:a}});return t.addEventListener("keydown",$e,!0),t.addEventListener("pointerover",le),t.addEventListener("pointermove",le),t.addEventListener("pointerout",Ke),t.addEventListener("focus",je),t.addEventListener("blur",Fe),{onAction:(l)=>(F=l,()=>{if(F===l)F=null}),...ii(fe,()=>te(R),Re,(l)=>Promise.reject(new H("HOST_REJECTED",l))),onProjects:(l)=>Ce({kind:"projects"},(a)=>{if(a.kind==="projects")l(a)}),onWorktrees:(l,a)=>Ce({kind:"worktrees",projectId:l},(_)=>{if(_.kind==="worktrees")a(_)}),onSessions:(l,a)=>Ce({kind:"sessions",projectId:l},(_)=>{if(_.kind==="sessions")a(_)}),onRunningShells:(l,a)=>ye(l,a),readShellOutput:async(l,a)=>{Re(l,Eo);let _=a?.cursor;if(_!==void 0&&(!Number.isInteger(_)||_<0))throw new H("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let O=a?.tailBytes;if(O!==void 0&&(!Number.isInteger(O)||O<1||O>go))throw new H("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${go}.`);let J=await fe({...x,type:"shell-output",id:te(R),payload:{shellId:l,cursor:_,tailBytes:O}});if(!J||typeof J.output!=="string"||!Number.isFinite(J.cursor))throw new H("HOST_REJECTED","Host did not return shell output.");return J},stopShell:async(l)=>{if(Re(l,Eo),(await fe({...x,type:"shell-stop",id:te(R),payload:{shellId:l}}))?.stopped!==!0)throw new H("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(l,a)=>{Re(l),await Y({...x,type:"open-session",id:te(R),payload:{sessionId:l,messageId:a?.messageId}})},storage:{get:async(l,a)=>{let _=Co(a),O={op:"get",key:l};if(_)O.scope=_;let K=await G(O);return K.op==="get"&&K.found?K.value:void 0},set:async(l,a,_)=>{let O=Co(_),K={op:"set",key:l,value:a};if(O)K.scope=O;await G(K)},delete:async(l,a)=>{let _=Co(a),O={op:"delete",key:l};if(_)O.scope=_;await G(O)},keys:async(l)=>{let a=Co(l),_={op:"keys"};if(a)_.scope=a;let O=await G(_);if(O.op!=="keys")throw new H("HOST_REJECTED","Expected storage keys.");return O.keys}},onReady:(l)=>{if(r.add(l),v)l(v);return()=>{r.delete(l)}},onDirectory:(l)=>{if(i.add(l),v)l(v.directory);return()=>{i.delete(l)}},onSession:(l)=>{if(s.add(l),v)l(v.session);return()=>{s.delete(l)}},onSessionLifecycle:(l)=>{if(d.add(l),xe)l(xe);return()=>{d.delete(l)}},onConnection:(l)=>{if(u.add(l),v)l(v.connection);return()=>{u.delete(l)}},onSettings:(l)=>{if(p.add(l),v)l(v.settings);return()=>{p.delete(l)}},onItem:(l)=>{if(f.add(l),v)l(v.item);return()=>{f.delete(l)}},onBlock:(l)=>{if(g.add(l),v?.block)l(v.block);return()=>{g.delete(l)}},onServiceEvent:(l)=>(M.add(l),()=>{M.delete(l)}),onStatusControl:(l)=>(b.add(l),()=>{b.delete(l)}),onPopoverClosed:(l)=>(h.add(l),()=>{h.delete(l)}),setStatusControls:(l)=>{if(v?.features?.statusControls!==!0)return Promise.reject(new H("UNSUPPORTED","This host does not support status controls."));if(!ks(l))return Promise.reject(new H("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return Y({...x,type:"status-controls",id:te(R),payload:{controls:l}})},openPopover:(l)=>{if(v?.features?.popovers!==!0)return Promise.reject(new H("UNSUPPORTED","This host does not support popovers."));if(!_r(l))return Promise.reject(new H("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return Y({...x,type:"popover-open",id:te(R),payload:l})},closePopover:ue,setPopoverAnchorActive:De,onResolve:(l)=>(ee=l,()=>{if(ee===l)ee=null}),toast:(l)=>{let a=l.message.trim();if(!a||a.length>bo)return Promise.reject(new H("HOST_REJECTED",`Toast message must contain 1 to ${bo} characters.`));if(l.copy&&l.copy!==!0&&(!l.copy.text.length||l.copy.text.length>Ao))return Promise.reject(new H("HOST_REJECTED",`Toast copy text must contain 1 to ${Ao} characters.`));return Y({channel:re,v:se,type:"toast",id:te(R),payload:{...l,message:a}})},openUrl:(l)=>Y({channel:re,v:se,type:"open-url",id:te(R),payload:{url:l}}),...$s(Y,()=>te(R),(l)=>Promise.reject(new H("HOST_REJECTED",l))),answerBlock:(l)=>Y({channel:re,v:se,type:"block-answer",id:te(R),payload:{text:l.trim().slice(0,Sr)}}),writeClipboard:(l)=>Y({channel:re,v:se,type:"clipboard-write",id:te(R),payload:{text:l}}),compose:(l)=>Y({channel:re,v:se,type:"compose",id:te(R),payload:l}),attach:(l)=>Y({channel:re,v:se,type:"attach",id:te(R),payload:ln(l)}),startSession:async(l)=>{if(l.projectId!==void 0)Re(l.projectId);let a=l.worktree;if(a&&a!==!0)if(a.kind==="existing")Re(a.directory);else{if(a.name!==void 0)Re(a.name,200);if(a.baseBranch!==void 0)Re(a.baseBranch,200)}let _=await fe({channel:re,v:se,type:"start-session",id:te(R),payload:vr(l)},e.requestTimeoutMs??180000);if(!Tr(_))throw new H("HOST_REJECTED","Host did not return a session.");return _},prompt:(l)=>fe({channel:re,v:se,type:"prompt",id:te(R),payload:Rr(l)}).then((a)=>{if(!br(a))throw new H("HOST_REJECTED","Host did not return a prompt result.");return a}),...ti(Y,()=>te(R),(l,a)=>Promise.reject(new H(l,a)),()=>v?.features?.sessionLinks===!0),close:()=>Y({channel:re,v:se,type:"close",id:te(R)}),oauthStart:()=>Y({channel:re,v:se,type:"oauth-start",id:te(R)}),oauthDisconnect:()=>Y({channel:re,v:se,type:"oauth-disconnect",id:te(R)}),request:(l)=>(Kn(l.path)?fe({channel:re,v:se,type:"request",id:te(R),payload:l}):li()).then((a)=>{if(!ko(a))throw new H("HOST_REJECTED","Host request result was empty.");return a}),serviceRequest:ri(fe,()=>te(R),(l,a)=>Promise.reject(new H(l,a)),li,()=>v?.features?.serviceBytes===!0),serviceStatus:()=>fe({channel:re,v:se,type:"service-status",id:te(R)}).then((l)=>{if(!Mr(l))throw new H("HOST_REJECTED","Host did not return service status.");return l}),readFile:(l)=>(yn(l)?fe({channel:re,v:se,type:"file-read",id:te(R),payload:{path:l}}):Mo()).then((a)=>{if(!Cr(a))throw new H("HOST_REJECTED","Host did not return file content.");return a}),writeFile:(l,a)=>{if(!yn(l))return Mo();if(a.length>vo)return Promise.reject(new H("FILE_TOO_LARGE",`Content is over ${vo} characters.`));return fe({channel:re,v:se,type:"file-write",id:te(R),payload:{path:l,content:a}}).then((_)=>{if(!Ir(_))throw new H("HOST_REJECTED","Host did not confirm the write.");return _})},listDir:(l)=>(yn(l)?fe({channel:re,v:se,type:"file-list",id:te(R),payload:{path:l}}):Mo()).then((a)=>{if(!wr(a))throw new H("HOST_REJECTED","Host did not return directory entries.");return a}),stat:(l)=>(yn(l)?fe({channel:re,v:se,type:"file-stat",id:te(R),payload:{path:l}}):Mo()).then((a)=>{if(!Nr(a))throw new H("HOST_REJECTED","Host did not return file status.");return a}),generate:(l)=>{let a=l.prompt.trim(),_=l.system?.trim();if(a.length===0||a.length>Ro)return Promise.reject(new H("HOST_REJECTED",`Prompt must be 1 to ${Ro} characters.`));if(_!==void 0&&(_.length===0||_.length>yo))return Promise.reject(new H("HOST_REJECTED",`System prompt must be 1 to ${yo} characters.`));let O=l.maxOutputTokens===void 0?void 0:Math.min(xr,Math.max(1,Math.floor(l.maxOutputTokens)));if(O!==void 0&&!Number.isFinite(O))return Promise.reject(new H("HOST_REJECTED","maxOutputTokens must be a number."));let K={prompt:a};if(_!==void 0)K.system=_;if(O!==void 0)K.maxOutputTokens=O;return fe({channel:re,v:se,type:"generate",id:te(R),payload:K},e.requestTimeoutMs??Or).then((J)=>{if(!Ur(J))throw new H("HOST_REJECTED","Host did not return generated text.");return J})},onLateGenerateResult:(l)=>{A.add(l);for(let a of L.splice(0))ae([l],a);return Me(),()=>{A.delete(l)}},openMicrophone:Pe,setBadge:(l)=>Y({channel:re,v:se,type:"badge",id:te(R),payload:{count:yr(l)}}),setHeight:(l)=>Y({channel:re,v:se,type:"resize",id:te(R),payload:{height:kr(l)}}),onFileOpen:(l)=>{if(E.add(l),!I)I=!0,t.addEventListener("keydown",ve,!0);if(Z)l(Z);return()=>{E.delete(l)}},onFileSnapshot:(l)=>(oe=l,()=>{if(oe===l)oe=null}),onFileSaved:(l)=>(j.add(l),()=>{j.delete(l)}),reportFileChange:(l)=>W({...x,type:"file-change",payload:{dirty:l.dirty,edited:l.edited}}),requestFileSave:q,reportFileUnsupported:()=>W({...x,type:"file-unsupported"}),dispose:()=>{for(let l of D.keys())N({...x,type:"workspace-unsubscribe",id:te(R),payload:{subscriptionId:l}});D.clear();for(let l of ie.keys())N({...x,type:"shells-unsubscribe",id:te(R),payload:{subscriptionId:l}});if(ie.clear(),de)Se(),de.release(),de=null;if(z=!0,ee=null,F=null,oe=null,E.clear(),j.clear(),I)t.removeEventListener("keydown",ve,!0);t.removeEventListener("message",We),t.removeEventListener("keydown",$e,!0),t.removeEventListener("pointerover",le),t.removeEventListener("pointermove",le),t.removeEventListener("pointerout",Ke),t.removeEventListener("focus",je),t.removeEventListener("blur",Fe);for(let l of V.values())clearTimeout(l.timer),l.reject(new H("HOST_UNAVAILABLE","Host client was disposed."));V.clear(),r.clear(),i.clear(),s.clear(),d.clear(),u.clear(),p.clear(),f.clear(),g.clear(),M.clear(),b.clear(),h.clear(),A.clear(),L.length=0}}};var ci=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Ac=new Set(ci);var di=["none","agent","user"];var Oc=new Set(di);var wa=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Na=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],ui=(e,t)=>{t.style.colorScheme=e.mode;for(let[n,o]of wa)t.style.setProperty(n,e.tokens[o]);for(let[n,o,r]of Na){let i=e.tokens[r]??"";t.style.setProperty(n,i),t.style.setProperty(o,i)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},Dr=(e,t)=>{if(ui(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var Ua={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},Le=(e,t)=>`var(--${e}, var(--oc-${Ua[e]}, ${t}))`,Gt=Le("surface-background","transparent"),wo=Le("surface-elevated","transparent"),kn=Le("surface-elevated-foreground","inherit"),pt=Le("surface-foreground","inherit"),He=Le("surface-muted-foreground","gray"),La=Le("surface-muted","transparent"),cn=Le("interactive-border","currentColor"),at=Le("interactive-hover","transparent"),dn=Le("interactive-active","transparent"),Gr=Le("interactive-selection","transparent"),Fr=Le("interactive-selection-foreground","inherit"),Dt=Le("primary","currentColor"),Hr=Le("primary-text","inherit"),Xr=Le("error-text","inherit"),Pa=Le("font-sans","inherit"),Br=Le("font-mono","monospace"),mi=Le("radius","9px"),Vr=`calc(${mi} - 2px)`,pi=`calc(${mi} - 4px)`,Xe=(e,t,n="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${n})`,fi=`background-image: linear-gradient(${at}, ${at});`,Wr=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,Kr="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",hi="box-shadow: var(--oc-sdk-lit);",jr=`inset 0 0.5px 0 0 ${Xe(pt,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,$a=`
:root {
  --oc-sdk-edge: ${Xe(pt,16)};
  --oc-sdk-field-bg: ${wo};
  --oc-sdk-raised-bg: ${Gt};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${Xe(pt,14)};
  --oc-sdk-field-bg: ${Xe(Gt,50,wo)};
  --oc-sdk-raised-bg: ${wo};
  --oc-sdk-field-lift: ${jr};
  --oc-sdk-raised-lift: ${jr};
  --oc-sdk-lit: ${jr};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Io=(e)=>{let t=Le(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${Le(`${e}-text`,"inherit")}; }`},T=(e)=>`calc(${e}rem / 14)`,Da=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${T(8)}; height: ${T(32)}; padding: 0 ${T(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${T(6)}; height: ${T(28)}; padding: 0 ${T(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${T(4)}; height: ${T(24)}; padding: 0 ${T(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${T(14)}; height: ${T(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${T(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${T(32)}; padding: 0 ${T(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${T(8)} ${T(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${T(34)}; padding-right: ${T(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${T(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${T(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${T(24)}; height: ${T(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${T(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${T(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${T(28)}; padding: 0 ${T(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${T(2)}; min-width: ${T(160)}; max-width: calc(100vw - ${T(16)}); max-height: min(${T(320)}, calc(100vh - ${T(16)})); overflow: auto; padding: ${T(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${T(2)} ${T(2)} ${T(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${T(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${T(8)}; width: 100%; padding: ${T(6)} ${T(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${T(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${T(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${T(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${T(14)}; height: ${T(14)}; margin-top: ${T(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${T(36)}; height: ${T(20)}; --oc-sdk-thumb-travel: ${T(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${T(2)}; left: ${T(2)}; width: ${T(16)}; height: ${T(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${T(2)}; padding: ${T(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${T(6)}; height: ${T(28)}; padding: 0 ${T(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${T(1)} ${T(6)}; font-size: ${T(11)}; font-weight: 500; line-height: ${T(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${T(8)}; width: 100%; padding: ${T(6)} ${T(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${T(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${T(16)} ${T(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${T(4)}; padding: ${T(40)} ${T(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${T(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${T(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${T(16)}; height: ${T(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${T(12)}; height: ${T(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${T(12)}; padding: ${T(8)} ${T(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${T(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${T(8)}; width: 100%; margin: ${T(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${T(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${T(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${T(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${T(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${T(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${T(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${T(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${T(36)}; height: ${T(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${T(44)}; }
  .oc-sdk-check { min-height: ${T(36)}; padding: ${T(8)} 0; }
}
`,_i=`${$a}
.oc-sdk { color: ${pt}; font-family: ${Pa}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${fi} }
.oc-sdk-mono { font-family: ${Br}; }
.oc-sdk-muted { color: ${He}; }
${Io("success")}${Io("warning")}${Io("error")}${Io("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${Dt}; --oc-sdk-tone-text: ${Hr}; }

.oc-sdk-btn { border-radius: ${Vr}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${pi}; }
.oc-sdk-btn[data-variant="default"] { color: ${Hr}; background: ${Xe(Dt,10,Gt)}; border-color: ${Xe(Dt,12)}; ${hi} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${Xe(Dt,16,Gt)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${Xe(Dt,22,Gt)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${La}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${at}, ${at}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${dn}, ${dn}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${kn}; ${Kr} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${at}, ${at}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${dn}, ${dn}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${at}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${dn}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${Le("status-error","red")}; color: ${Xr}; background: ${Xe("var(--oc-sdk-tone)",7,Gt)}; border-color: ${Xe("var(--oc-sdk-tone)",12)}; ${hi} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${Xe("var(--oc-sdk-tone)",9,Gt)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${Xe("var(--oc-sdk-tone)",11,Gt)}; box-shadow: none; }

.oc-sdk-field-note { color: ${He}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Xr}; }
.oc-sdk-input { border-radius: ${Vr}; background: var(--oc-sdk-field-bg); color: ${kn}; ${Wr("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${He}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${at}, ${at}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Wr(Xe(pt,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Wr(Le("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Br}; }

.oc-sdk-search-icon { color: ${He}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${Dt}; }
.oc-sdk-search-clear { border-radius: ${pi}; color: ${He}; }
.oc-sdk-search-clear:hover { background: ${at}; color: ${pt}; }

.oc-sdk-trigger { border-radius: ${Vr}; background: var(--oc-sdk-raised-bg); color: ${kn}; ${Kr} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${at}, ${at}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${dn}, ${dn}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${He}; }
.oc-sdk-trigger-chevron { color: ${He}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${kn}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${wo}; background-clip: padding-box; color: ${kn}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${at}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Gr}; color: ${Fr}; }
.oc-sdk-option-check { color: ${pt}; }
.oc-sdk-option[data-destructive="true"] { color: ${Xr}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${Xe(Le("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${He}; }
.oc-sdk-popup-empty { color: ${He}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${cn}; border-radius: 4px; color: ${pt}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${Xe(pt,60,cn)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${cn}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${Gt}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${Dt}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${fi} }
.oc-sdk-check-desc { color: ${He}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${Xe(pt,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${He}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${pt}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Fr}; background: ${Gr}; border-color: ${cn}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${kn}; background: var(--oc-sdk-raised-bg); ${Kr} }
.oc-sdk-tab-count { color: ${He}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${Xe(pt,6)}; color: ${He}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${Xe("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${at}; }
.oc-sdk-row[aria-selected="true"] { background: ${Gr}; color: ${Fr}; }
.oc-sdk-row-lead { font-family: ${Br}; color: ${He}; }
.oc-sdk-row-sub { color: ${He}; }
.oc-sdk-row-meta { color: ${He}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${He}; }

.oc-sdk-empty-body { color: ${He}; }

.oc-sdk-spinner { color: ${He}; }
.oc-sdk-spinner-ring { border-color: ${cn}; border-top-color: ${Dt}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${Xe("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${He}; }

.oc-sdk-separator { color: ${He}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${Xe(cn,40)}; }

.oc-sdk-progress-label { color: ${He}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${Xe(pt,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${Dt}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${Le("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${Le("success-text","inherit")}; }

.oc-sdk-text a { color: ${Hr}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${Xe(cn,60)}; }
`,Ye=`
${ir}
${Da}
${_i}`;var Ei="oc-sdk-ui-style";var Je=(e)=>{let t=document.getElementById(Ei);if(t instanceof HTMLStyleElement){if(t.textContent!==e)t.textContent=e;return}ar(document);let n=document.createElement("style");n.id=Ei,n.textContent=e,document.head.appendChild(n)},be=(e,t)=>{let n=document.createElement(e);if(t)n.className=t;return n},Jt=(e)=>{let t=be("button",e);return t.type="button",t},tt=(e,t)=>{let n=t??"";if(e.textContent!==n)e.textContent=n},un=(e,t,n)=>{if(n===void 0||n===null||n==="")e.removeAttribute(t);else if(e.getAttribute(t)!==n)e.setAttribute(t,n)};var Ga=()=>{let e=document.createElement("span");return e.className="oc-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},Ft=(e,t)=>{Je(Ye);let n=t,o=Jt("oc-sdk oc-sdk-btn"),r=Ga(),i=document.createElement("span");o.append(i),e.append(o);let s=()=>{if(o.dataset.variant=n.variant??"default",o.dataset.size=n.size??"default",o.disabled=Boolean(n.disabled)||Boolean(n.loading),o.dataset.loading=n.loading?"true":"false",o.setAttribute("aria-busy",n.loading?"true":"false"),n.loading&&r.parentNode!==o)o.prepend(r);else if(!n.loading&&r.parentNode===o)r.remove();tt(i,n.label)},d=()=>{if(n.disabled||n.loading)return;n.onClick()};return o.addEventListener("click",d),s(),{update:(u)=>{n={...n,...u},s()},dispose:()=>{o.removeEventListener("click",d),o.remove()}}};var zr=(e,t)=>{Je(Ye);let n=t,o=be("label","oc-sdk oc-sdk-field"),r=be("span","oc-sdk-field-label"),i=n.multiline?be("textarea","oc-sdk-input"):be("input","oc-sdk-input"),s=be("span","oc-sdk-field-note");o.append(r,i,s),e.append(o);let d=()=>{if(tt(r,n.label),r.hidden=!n.label,i instanceof HTMLInputElement)i.type=n.password?"password":"text";else i.rows=n.rows??3;if(i.value!==n.value)i.value=n.value;i.disabled=Boolean(n.disabled),un(i,"placeholder",n.placeholder),i.dataset.mono=n.mono?"true":"false";let p=Boolean(n.error);o.dataset.invalid=p?"true":"false",i.setAttribute("aria-invalid",p?"true":"false");let f=n.error??n.helper??"";tt(s,f),s.hidden=f===""},u=()=>{n.onChange(i.value)};return i.addEventListener("input",u),d(),{update:(p)=>{n={...n,...p},d()},dispose:()=>{i.removeEventListener("input",u),o.remove()}}};var qr=(e,t)=>{Je(Ye);let n=t,o=be("div","oc-sdk oc-sdk-empty"),r=be("h2","oc-sdk-empty-title"),i=be("p","oc-sdk-empty-body"),s=be("div","oc-sdk-empty-action");o.append(r,i,s),e.append(o);let d=null,u=()=>{if(tt(r,n.title),tt(i,n.body),i.hidden=!n.body,s.hidden=!n.action,!n.action){d?.dispose(),d=null;return}let p={label:n.action.label,onClick:n.action.onClick};if(d)d.update(p);else d=Ft(s,{...p,variant:"outline",size:"sm"})};return u(),{update:(p)=>{n={...n,...p},u()},dispose:()=>{d?.dispose(),d=null,o.remove()}}};var Yr=(e,t)=>{Je(Ye);let n=t,o=be("div","oc-sdk oc-sdk-banner"),r=be("div","oc-sdk-banner-text"),i=be("div","oc-sdk-banner-title"),s=be("div","oc-sdk-banner-body"),d=be("div","oc-sdk-banner-action");r.append(i,s),o.append(r,d),e.append(o);let u=null,p=()=>{if(o.dataset.tone=n.tone,o.setAttribute("role",n.tone==="error"||n.tone==="warning"?"alert":"status"),tt(i,n.title),tt(s,n.body),s.hidden=!n.body,d.hidden=!n.action,!n.action){u?.dispose(),u=null;return}let f={label:n.action.label,onClick:n.action.onClick};if(u)u.update(f);else u=Ft(d,{...f,variant:"outline",size:"xs"})};return p(),{update:(f)=>{n={...n,...f},p()},dispose:()=>{u?.dispose(),u=null,o.remove()}}};function Ie(e){let t=Number(e)||0;if(t>=1e9)return`${(t/1e9).toFixed(t>=10000000000?0:1)}B`;if(t>=1e6)return`${(t/1e6).toFixed(t>=1e8?0:1)}M`;if(t>=1e4){let n=Math.round(t/1000);return n>=1000?`${(t/1e6).toFixed(1)}M`:`${n}k`}if(t>=1000)return`${(t/1000).toFixed(1)}k`;return String(Math.round(t))}function Qt(e,t=0){let o=((Number(e)||0)*100).toFixed(t);if(t>0)o=o.replace(/\.?0+$/,"");return`${o}%`}function pn(e){let t=Number(e)||0;if(t<=0)return"—";if(t<1000)return`${Math.round(t)} ms`;return`${(t/1000).toFixed(t<1e4?1:0)} s`}function xt(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`$${e.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}`;return`$${e.toFixed(Math.abs(e)>=10?2:4)}`}function Zt(e){let t=Number(e);if(!Number.isFinite(t)||t<1000)return"";let n=Math.floor(t/1000);if(n<60)return`${n}s`;let o=Math.floor(n/60);if(o<60)return`${o}m ${String(n%60).padStart(2,"0")}s`;return`${Math.floor(o/60)}h ${String(o%60).padStart(2,"0")}m`}function Mn(e){return Number.isFinite(e)&&e>0?Math.max(1,e):1}function Cn(e,t){let n=Mn(t),o=Number.isFinite(e)?Math.min(n,Math.max(0,e)):0;if(n<=100)return o/n;return o<=100?0.35*o/100:0.35+0.65*Math.log10(o/100)/Math.log10(n/100)}function jn(e){return e>=1000?`${Number((e/1000).toPrecision(3))}k`:String(e)}function gi(e,t,n=22){let o=Mn(e),r=new Set([0,10,20,25,50,75,100].filter((p)=>p<=o));for(let p=2;p<=Math.floor(Math.log10(o));p+=1)for(let f of[1,2,2.5,3,5]){let g=f*10**p;if(g>=250&&g<=o)r.add(g)}let i=[],s=1/0;for(let p of[...r].sort((f,g)=>f-g)){let f=Cn(p,o),g=t-f*t,M=g<10?g+10:g-3;if(!i.length||s-M>=n)i.push({value:p,share:f,label:jn(p)}),s=M}let d={value:o,share:1,label:jn(Math.round(o))},u=(p)=>{let f=t-p*t;return f<10?f+10:f-3};while(i.length&&u(i[i.length-1].share)-u(1)<n)i.pop();return i.push(d),i}function Si(e){let t=Mn(e),n=t>50?25:t>20?10:t>8?5:t>2?1:0.5,o=[];for(let r=0;r<t-n*0.4;r+=n)o.push({value:r,share:r/t,label:jn(r)});return o.push({value:t,share:1,label:jn(Math.round(t))}),o}function Va(e,t,n,o=160,r=0.4){let i=1-Math.exp(-Math.max(0,n)/o),s=e+(t-e)*i;return Math.abs(t-s)<r?t:s}function $o(){let e=new Map,t=null,n=null,o=null;return(r,i,s=!1)=>{if(!r.length)return e.clear(),t=n=o=null,[];let d=t===null?0:Math.min(200,Math.max(0,i-t)),u=new Map,p=o,f=r.map((g)=>{let M=Number.isFinite(g.v)?Math.min(1,Math.max(0,g.v)):0,b=e.get(g.t)??(n!==null&&g.t>n?p??M:M),h=s?M:Va(b,M,d,160,0.0001);return u.set(g.t,h),p=h,{t:g.t,v:h}});return e=u,t=i,n=r.at(-1).t,o=f.at(-1).v,f}}function Ti(e,t,n=100){let o=Math.max(1,...t);if(!Number.isFinite(e)||e<=0)return o;if(o>=e)return o;return e+(o-e)*(1-0.94**(Math.max(0,n)/100))}function In(e,t="series"){let n=e[t];if(!n||!Array.isArray(n.v))return[];let o=t==="seriesWide"?1e4:t==="seriesLong"?1000:250,r=n.step>0?n.step:o,i=Array.isArray(n.d)&&n.d.length===n.v.length?n.d:null;return n.v.map((s,d)=>({t:n.t0+(i?i[d]:d*r),v:s}))}function Jr(e){let t=Array.isArray(e)?e:[],n=t.length;if(n<2)return[];let o=[],r=[];for(let s=0;s<n-1;s+=1)o[s]=t[s+1].x-t[s].x,r[s]=(t[s+1].y-t[s].y)/o[s];let i=Array(n);i[0]=r[0],i[n-1]=r[n-2];for(let s=1;s<n-1;s+=1)i[s]=r[s-1]*r[s]<=0?0:(r[s-1]+r[s])/2;for(let s=0;s<n-1;s+=1)if(r[s]===0)i[s]=0,i[s+1]=0;else{let d=i[s]/r[s],u=i[s+1]/r[s],p=d*d+u*u;if(p>9){let f=3/Math.sqrt(p);i[s]=f*d*r[s],i[s+1]=f*u*r[s]}}return t.slice(0,-1).map((s,d)=>({c1x:s.x+o[d]/3,c1y:s.y+i[d]*o[d]/3,c2x:t[d+1].x-o[d]/3,c2y:t[d+1].y-i[d+1]*o[d]/3,x:t[d+1].x,y:t[d+1].y}))}function bi(e){let t=Array.isArray(e)?e:[],n=(r)=>r.toFixed(1);if(t.length===0)return"";if(t.length===1)return`M ${n(t[0].x)},${n(t[0].y)}`;let o=`M ${n(t[0].x)},${n(t[0].y)}`;for(let r of Jr(t))o+=` C ${n(r.c1x)},${n(r.c1y)} ${n(r.c2x)},${n(r.c2y)} ${n(r.x)},${n(r.y)}`;return o}var y=(e,t,n)=>{let o=document.createElement(e);if(t)o.className=t;if(n!==void 0)o.textContent=n;return o};var Ai=`.totals-grid {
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
`;var xi=[{key:"input",label:"In",share:"prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included, and their share of the prompt"},{key:"output",label:"Out",share:"generated",hint:"tokens written in the answers, subagents included, and their share of the generated tokens"},{key:"reasoning",label:"Think",share:"generated",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}],Ka={streaming:"streaming",tool:"tool","waiting-permission":"waiting","waiting-question":"waiting",failed:"error",idle:"idle"},Zr=(e)=>Ka[e]??"idle";function Do(e){let t=e.getRootNode();(t.head??t).append(y("style","",Ai));let n=new Map;e.textContent="";for(let o of xi){let r=y("div",["cell",o.top?"cell-top":""].filter(Boolean).join(" ")),i=y("span","cell-label",o.label),s=y("span","cell-value","0"),d=y("i","cell-share","");s.append(d),r.append(i,s),r.title=o.hint,e.append(r),n.set(o.key,{value:s,share:d})}return n}var Qr=new WeakMap;function zn(e,t,n=!1){ja(e,t);for(let{value:o}of e.values()){let r=o.textContent;if(n&&Qr.has(o)&&Qr.get(o)!==r)o.animate([{opacity:0.45,transform:"translateY(.3em)"},{opacity:1,transform:"none"}],{duration:520,easing:"cubic-bezier(.16, 1, .3, 1)"});Qr.set(o,r)}}function ja(e,t){let n=t.totals??{},o=n.prompt||0,r=n.generated||0;for(let i of xi){let s=e.get(i.key);if(!s)continue;if(!t.totals){s.value.firstChild.textContent="—",s.share.textContent="";continue}let d=n[i.key]??0;if(i.key==="ttft"){s.value.firstChild.textContent=t.live?.ttftMs>0?pn(t.live.ttftMs):"—",s.share.textContent="";continue}if(i.key==="cacheHitRate"){s.value.firstChild.textContent=o>0?Qt(d,0):"—",s.share.textContent="";continue}if(s.value.firstChild.textContent=Ie(d),i.key==="cacheRead"){s.share.textContent=n.cacheWrite>0?`write ${Ie(n.cacheWrite)}`:"";continue}let u=i.share==="prompt"?o:i.share==="generated"?r:0;s.share.textContent=u>0?Qt(d/u,1):""}}var Go="cubic-bezier(.16, 1, .3, 1)",Ri="cubic-bezier(.4, 0, 1, 1)",es="cubic-bezier(.2, .7, .2, 1)",Fo=180,za=(e)=>e<=0.0031308?12.92*e:1.055*e**0.4166666666666667-0.055,qa=(e)=>e<=0.04045?e/12.92:((e+0.055)/1.055)**2.4;function Oi([e,t,n]){let[o,r,i]=[e,t,n].map((M)=>qa(M/255)),s=Math.cbrt(0.4122214708*o+0.5363325363*r+0.0514459929*i),d=Math.cbrt(0.2119034982*o+0.6806995451*r+0.1073969566*i),u=Math.cbrt(0.0883024619*o+0.2817188376*r+0.6299787005*i),p=0.2104542553*s+0.793617785*d-0.0040720468*u,f=1.9779984951*s-2.428592205*d+0.4505937099*u,g=0.0259040371*s+0.7827717662*d-0.808675766*u;return[p,Math.hypot(f,g),(Math.atan2(g,f)*180/Math.PI+360)%360]}function vi([e,t,n]){let o=n*Math.PI/180,r=t*Math.cos(o),i=t*Math.sin(o),s=(e+0.3963377774*r+0.2158037573*i)**3,d=(e-0.1055613458*r-0.0638541728*i)**3,u=(e-0.0894841775*r-1.291485548*i)**3,p=(f)=>255*Math.min(1,Math.max(0,za(f)));return[p(4.0767416621*s-3.3077115913*d+0.2309699292*u),p(-1.2684380046*s+2.6097574011*d-0.3413193965*u),p(-0.0041960863*s-0.7034186147*d+1.707614701*u)]}function Ho(e,t,n){let[o,r,i]=Oi(e),[s,d,u]=Oi(t);if(r<0.0001&&d<0.0001)return vi([o+(s-o)*n,0,i]);let p=u-i;if(p>180)p-=360;else if(p<-180)p+=360;return vi([o+(s-o)*n,r+(d-r)*n,i+p*n])}function yi(e,t,{move:n=!0,direction:o=1,stagger:r=0,all:i=!1}={}){let s=e.textContent;if(s===t&&!i)return;let d=[...s],u=[...t],p=d.length-u.length,f=u.map((g,M)=>{let b=y("span","d");b.append(y("span","g",g));let h=d[M+p]??"";if(!n||h===g&&(!i||g==="."))return b;if(b.style.setProperty("--i",String(M)),b.style.setProperty("--dir",String(o)),b.style.setProperty("--stagger",`${r}ms`),h)b.dataset.was=h;b.classList.add("roll");let A=(L)=>{if(L.animationName!=="roll-in")return;b.removeEventListener("animationend",A),b.classList.remove("roll"),delete b.dataset.was};return b.addEventListener("animationend",A),b});e.replaceChildren(...f)}var fn=(e,{delay:t=0,distance:n=6,duration:o=460}={})=>e.animate([{opacity:0,transform:`translateY(${n}px)`},{opacity:1,transform:"none"}],{duration:o,delay:t,easing:Go,fill:"backwards"});var ki=`/* Gauge 3 "Instrument": one flat face for the Work Status strip and the rail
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
`;var Xo=`/* Gauge 3 "Instrument" tokens: the phase colours of the dial, the trace and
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
`;var Ht={zh:{unit:"tok/s",now:"当前",toolRunning:"工具执行中",runningTool:"运行",compactingNow:"正在整理上下文",waitingPermission:"等授权",waitingQuestion:"等回答",connecting:"连接中",reconnecting:"重连中",noService:"需在 设置 → 扩展 里允许本地服务",noAccess:"需在 设置 → 扩展 里允许 Gauge 读取会话",unreachable:"连不上服务端事件流",measured:"实测",estimated:"估计",noReasoning:"无推理数据",lastReply:"上轮",tooShort:"时长不足，无法测速",ended:"已结束",failed:"上轮失败",sessionTotals:"会话用量",facts:"引擎与设备",took:"用时",mostly:"主要是",totalMemory:"总内存",askYou:"等你",read:"读取提示",wait:"等待",write:"生成",thinking:"思考中",tool:"工具",speed:"平均速度",avg:"平均",firstWord:"首字",reading:"读取提示",newTokens:"新 token",compacting:"正在整理上下文",noReplyYet:"尚无回复",render:"渲染",queued:"排队",left:"剩余",model:"模型",cost:"已计费",tokens:"tokens",listValue:"按表价计",noPrice:"无公开价格",unpricedSteps:"无公开价格",olderNotPriced:"更早的步骤未计价",cacheHit:"缓存命中",clock30:"30秒",clock5:"5分钟",clock60:"1小时",clockAria:"生成速度时间轴，点按切换窗口",step:"单步",total:"累计",tree:"子代理",subagent:"子代理",engineHolds:"引擎载有",thisModel:"当前模型",ago:"前",memory:"内存",swap:"交换",pressure:"压力",normal:"正常",warning:"警告",critical:"严重"},en:{unit:"tok/s",now:"now",toolRunning:"running tool",runningTool:"Running",compactingNow:"Compacting",waitingPermission:"waiting for permission",waitingQuestion:"waiting for answer",connecting:"connecting",reconnecting:"reconnecting",noService:"Allow the local service in Settings → Extensions",noAccess:"Allow Gauge to read your sessions in Settings → Extensions",unreachable:"cannot reach the server stream",measured:"measured",estimated:"estimated",noReasoning:"no reasoning data",lastReply:"Last reply",tooShort:"too short to rate",ended:"ended",failed:"last turn failed",sessionTotals:"Session totals",facts:"Engine & machine",took:"Took",mostly:"Mostly",totalMemory:"Total",askYou:"waiting on you",read:"reading",wait:"waiting",write:"writing",thinking:"thinking",tool:"tools",speed:"Average",avg:"avg",firstWord:"First word",reading:"reading prompt",newTokens:"new tokens",compacting:"compacting",noReplyYet:"no reply yet",render:"render",queued:"queued",left:"left",model:"Model",cost:"Billed",tokens:"tokens",listValue:"At list price",noPrice:"no published price",unpricedSteps:"with no published price",olderNotPriced:"older steps not priced",cacheHit:"Cache hit",clock30:"30s",clock5:"5m",clock60:"1h",clockAria:"Generation clock. Tap to change the window",step:"step",total:"total",tree:"Subagents",subagent:"subagent",engineHolds:"Engine holds",thisModel:"this model",ago:"ago",memory:"Memory",swap:"Swap",pressure:"Pressure",normal:"normal",warning:"warning",critical:"critical"}};function Bo(e,t=Ht.en){if(!e||e.state==="open")return"";if(e.state==="retrying")return t.reconnecting;return e.state==="off"?t.unreachable:t.connecting}var Ae=window.matchMedia("(prefers-reduced-motion: reduce)"),Vo=window.matchMedia("(prefers-reduced-motion: reduce)"),qn=(e)=>Boolean(e?.turn?.active||e?.status==="streaming"||e?.status==="tool");function Mi(e){let t=e?.status==="streaming"||e?.status==="tool"?250:500,n=t-Date.now()%t;return n<25?n+t:n}function Ct(e,t){return e?.state==="saved"&&e.endedAt>0&&t-e.endedAt>=60000?e.endedAt:null}function Ci(e,t,n,o,r,i,s){let d=[];for(let[p,f]of t??[]){if(f<=n||p>=o)continue;let g=(M)=>(r+(M-n)*(i-r)/(o-n)).toFixed(1);d.push(`M${g(Math.max(n,p))},${s}H${g(Math.min(o,f))}`)}let u=d.join(" ");if(e.getAttribute("d")!==u)e.setAttribute("d",u)}var Ii=(e=0)=>({pos:e,vel:0,acc:0});function ts(e,t,n){e.acc+=Math.min(0.05,Math.max(0,n));while(e.acc>=0.004166666666666667)e.vel+=((t-e.pos)*196-e.vel*15.4)*0.004166666666666667,e.pos+=e.vel*0.004166666666666667,e.acc-=0.004166666666666667}var ns=(e,t)=>Math.abs(e.pos-t)<=0.001&&Math.abs(e.vel)<=0.001;function Xt(e,t){e.pos=t,e.vel=0,e.acc=0}var Qa={width:92,height:54,cx:41.5,cy:48,radius:40.5,ticks:25,stroke:2,inner:0.77,quarter:0.68,needle:0.71,tail:0.15,base:4,hub:4.8,orbit:0},Za={width:270,height:150,cx:135,cy:138,radius:117,ticks:61,stroke:2,inner:0.86,quarter:0.79,needle:0.77,tail:0.13,base:7,hub:8,orbit:9};function Yn(e){let t=e.ownerDocument.createElement("i");t.style.position="absolute",t.style.width="0",t.style.height="0",t.style.visibility="hidden",e.append(t);let n=(i,s)=>{t.style.color=`var(${i}, ${s})`,t.style.color=`color-mix(in srgb, var(${i}, ${s}), transparent 0%)`;let d=getComputedStyle(t).color,u=(d.match(/-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi)||[]).map(Number);if(u.length<3)return[128,128,128,1];let p=d.startsWith("color(srgb ")?255:1;return[u[0]*p,u[1]*p,u[2]*p,u[3]??1]},o=(i,s)=>{let d=parseFloat(getComputedStyle(t).getPropertyValue(i));return Number.isFinite(d)?d:s},r={write:n("--g-write","#62d0ff"),read:n("--g-read","#ffb547"),tool:n("--g-tool","#b48cff"),land:n("--g-land","#79e3a3"),render:n("--g-render","#ff8fc7"),tick:n("--g-tick","rgba(128,128,128,.12)"),peak:n("--g-peak","#f2f2f3"),bg:n("--oc-bg","#08090a"),muted:n("--oc-muted","#888"),warning:n("--oc-warning","#fb0"),error:n("--oc-error","#f66"),arc:{write:n("--g-arc-write","var(--g-write)"),read:n("--g-arc-read","var(--g-read)"),tool:n("--g-arc-tool","var(--g-tool)"),land:n("--g-arc-land","var(--g-land)"),render:n("--g-arc-render","var(--g-render)")},litFloor:o("--g-lit-floor",0.45),bandTint:o("--g-band-tint",0.28)};return t.remove(),r}var Ve=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,Wo=(e,t,n)=>[0,1,2].map((o)=>Math.round(e[o]+(t[o]-e[o])*n)),mt=(e)=>Math.max(0,Math.min(1,e)),el=(e)=>1-(1-e)**3,os=(e)=>e<0.5?4*e**3:1-(-2*e+2)**3/2,rs=0.6,tl=0.8,wi=1.0166666666666666;function Ni(e,t,n){let o=e.getContext("2d"),r=Yn(t),i=n?Za:Qa,{width:s,height:d,cx:u,cy:p,radius:f,ticks:g}=i,M=g-1,b=Array.from({length:g},(S,C)=>{let X=C/M,B=Math.PI+X*Math.PI,pe=Math.cos(B),Ee=Math.sin(B),m=f*(C%(M/4)===0?i.quarter:i.inner);return{f:X,x1:u+pe*m,y1:p+Ee*m,x2:u+pe*f,y2:p+Ee*f}}),h="idle",A=0,L=0,ee=!1,F=0,E=0,j=0,oe=50,Z=50,I=Ii(),V=1/0,D=1/0,ie=1/0,z=1/0,R=0,v=0,xe=[...r.arc.write],me=0,he=0,Oe=0,de=new Float32Array(g),P=new Float32Array(g),N=0,Me="";function ae(){let S=Math.min(2,window.devicePixelRatio||1),C=Math.round(s*S),X=Math.round(d*S);if(e.width!==C||e.height!==X)e.width=C,e.height=X;o.setTransform(S,0,0,S,0,0)}function We(){if(!Number.isFinite(V))return 0;return V<0.36?os(V/0.36):V<1?1-os((V-0.36)/0.64):0}let fe=(S)=>mt(S/Math.max(1,oe));function Y(){if(h==="writing")return F/Math.max(1,oe);if(h==="reading")return L+(_e()?Ce():0);if(h==="render")return L;if(h==="idle")return Number.isFinite(D)?v:0;return 0}let x=()=>h==="idle"&&!ue()&&E>0?1:0,W=()=>(h==="tool"||h==="chase-read")&&!Ae.matches,q=1800,Se=250,Pe=150,ve=0.05,$e=0.35,_e=()=>h==="reading"&&ee&&!Ae.matches&&!ue(),le=null,Ke=(S)=>Math.max(0,S-(le??S))%(q+Se),je=(S)=>{let C=Ke(S);if(C>=q)return 1;let X=C/q;return X<0.5?2*X*X:1-(-2*X+2)**2/2},Fe=(S)=>{let C=Ke(S);if(C<Pe)return C/Pe;if(C<=q)return 1;return 1-(C-q)/Se},Re=4,Ce=()=>Math.min(Math.sin(Math.PI*mt(je(N)))*(Re/180),0.027777777777777776),ye=250,G=null,ue=()=>Number.isFinite(ie),De=()=>h==="reading"||h==="chase-read"?r.arc.read:h==="tool"?r.arc.tool:h==="render"?r.arc.render:h==="waiting"?r.warning:h==="failed"?r.error:r.arc.write,l=()=>ue()||h==="writing"||h==="reading"||h==="render"?1:0;function a(){if(ue())return mt(I.pos);if(h==="reading"||h==="render")return L;return h==="writing"?mt(I.pos):0}function _(S){if(G&&S-G.ts>=ye)G=null;let C=a(),X=h==="waiting"||h==="failed",B=h==="tool"||h==="chase-read",pe=_e(),Ee=pe?je(S):0,m=pe?Fe(S):0,U=M/4,ne=Ae.matches?U:S/1500%1*g,k=r.litFloor,w=r.bandTint,ce=(Te)=>C>0?mt((C-Te)*M+1)*(k+(1-k)*Math.min(1,Te/Math.max(C,0.01))**2):0;for(let Te=0;Te<g;Te++){let ke=Te/M,Ne=0;if(X)Ne=0.4;else if(B&&!ue()){let Ue=(ne-Te+g)%g;Ne=Ae.matches?Ue<=U?1:0:Ue<U?(1-Ue/U)**1.3:Ue>g-1?Ue-(g-1):0}else if(pe){let Ue=(ke-Ee)/ve;Ne=Math.max(w,Math.exp(-Ue*Ue)*m)}else if(G){let Ue=mt((S-G.ts)/ye),st=(ke-G.at)/ve;Ne=Math.max(ce(ke),Math.max(w,Math.exp(-st*st)*G.fade)*(1-Ue))}else if(C>0)Ne=ce(ke);else if(ee&&h==="reading")Ne=w;P[Te]=Ne}}let O=()=>{for(let C=0;C<g;C++)if(Math.abs(de[C]-P[C])>0.004)return!0;let S=De();return Math.abs(a()-he)>0.002||Math.abs(l()-me)>0.01||Math.abs(x()-Oe)>0.01||Math.abs(S[0]-xe[0])+Math.abs(S[1]-xe[1])+Math.abs(S[2]-xe[2])>2};function K(S){let C=De(),X=Math.min(1,S*9);xe=Ho(xe,C,X),me+=(l()-me)*Math.min(1,S*8),Oe+=(x()-Oe)*Math.min(1,S*9);let B=a();he+=(B-he)*Math.min(1,S*(B<he?11:28));let pe=_e()||G?8:2.8;for(let Ee=0;Ee<g;Ee++)de[Ee]=P[Ee]>=de[Ee]?de[Ee]+(P[Ee]-de[Ee])*Math.min(1,S*30):Math.max(P[Ee],de[Ee]-S*pe);if(!O())J()}function J(){xe=[...De()],me=l(),Oe=x(),he=a(),de.set(P)}let ge=()=>xe.map(Math.round);function ht(){return Math.abs(I.vel)>0.001||Math.abs(Y()-I.pos)>0.001||Math.abs(A-L)>0.001||Number.isFinite(V)||Number.isFinite(D)||ue()||Number.isFinite(z)||R>0||oe!==Z||W()||_e()||Boolean(G)||O()}function we(S,C,X,B,pe,Ee){if(X-C<=0.001)return;o.strokeStyle=Ve(B,pe),o.lineWidth=Ee,o.beginPath(),o.arc(u,p,S,Math.PI*(1+C),Math.PI*(1+X)),o.stroke()}function Lt(S,C,X,B,pe){let Ee=Math.PI*(1+C);o.fillStyle=Ve(X,B),o.beginPath(),o.arc(u+Math.cos(Ee)*S,p+Math.sin(Ee)*S,pe,0,7),o.fill()}function bn(S,C){o.strokeStyle=C,o.lineWidth=i.stroke,o.beginPath(),o.moveTo(S.x1,S.y1),o.lineTo(S.x2,S.y2),o.stroke()}function An(S,C,X,B){let pe=f*(1-i.inner),Ee=i.orbit?10:2;o.lineCap="butt",we(f-pe/2,S,C,X,0.07*B,pe+Ee),we(f-pe/2,S,C,X,0.11*B,pe+2),o.lineCap="round"}function ao(S,C,X){let B=Math.PI*(1+S),pe=f*(1+i.inner)/2,Ee=u+pe*Math.cos(B),m=p+pe*Math.sin(B),U=-Math.sin(B)*pe*0.28,ne=Math.cos(B)*pe*0.28,k=o.createLinearGradient(Ee-U,m-ne,Ee+U,m+ne);for(let w of[0,0.25,0.5,0.75,1])k.addColorStop(w,Ve(C,$e*X*Math.sin(Math.PI*w)**2));o.lineCap="butt",o.lineWidth=f*(1-i.inner)+(i.orbit?8:2),o.strokeStyle=k,o.beginPath(),o.arc(u,p,pe,Math.PI*(1+Math.max(0,S-0.1)),Math.PI*(1+Math.min(1,S+0.1))),o.stroke(),o.lineCap="round"}function Pt(S,C,X){let B=Math.PI+Math.max(-0.04,Math.min(1.03,S))*Math.PI,pe=Math.cos(B),Ee=Math.sin(B),m=(U,ne)=>[u+pe*U-Ee*ne,p+Ee*U+pe*ne];o.fillStyle=Ve(C,X),o.beginPath(),o.moveTo(...m(-f*i.tail,i.base*0.28)),o.lineTo(...m(0,i.base/2)),o.lineTo(...m(f*i.needle,0.6)),o.lineTo(...m(f*i.needle,-0.6)),o.lineTo(...m(0,-i.base/2)),o.lineTo(...m(-f*i.tail,-i.base*0.28)),o.closePath(),o.fill()}function xn(S,C){let X=Math.max(-0.04,I.pos);Pt(X,S,1),o.fillStyle=Ve(r.bg,1),o.strokeStyle=Ve(S,1),o.lineWidth=i.stroke,o.beginPath(),o.arc(u,p,i.hub,0,7),o.fill(),o.stroke(),o.fillStyle=Ve(C,1),o.beginPath(),o.arc(u,p,i.hub*0.36,0,7),o.fill()}function sr(){if(!n)return;let S=h==="reading"&&!ee||h==="render"?"100%":h==="writing"||h==="idle"?String(Z):"";if(n.textContent!==S)n.textContent=S,n.parentElement.dataset.active=String(Boolean(S))}function jt(S){ae(),o.clearRect(0,0,s,d),o.lineCap="round",sr();let C=ge(),X=(h==="tool"||h==="chase-read")&&!ue(),B=f+i.orbit;if(i.orbit)we(B,0,1,r.tick,r.tick[3],2);if(he>0.004)An(0,he,C,1);if(_e())ao(je(S),C,Fe(S));else if(G){let k=mt((S-G.ts)/ye);ao(G.at,C,G.fade*(1-k))}if(X&&!Ae.matches){let k=Math.min(1,S/1500%1*g/M);if(An(Math.max(0,k-0.22),k,C,1),i.orbit)we(B,Math.max(0,k-0.22),k,C,0.9,2.5),Lt(B,k,C,0.22,8),Lt(B,k,C,1,3)}let pe=a(),Ee=Wo(C,r.peak,0.45);for(let k=0;k<g;k++){let w=b[k];if(bn(w,Ve(r.tick,r.tick[3])),de[k]>0.004){let ce=!X&&pe>0&&w.f<=pe+1/M&&w.f>pe-1/M;bn(w,Ve(ce?Ee:C,de[k]))}}let m=Math.max(v,fe(E));if(R>0){let k=m*os(Number.isFinite(D)?mt(D):1);An(0,k,r.arc.land,1.5*R);for(let w of b){if(w.f>k+0.001)break;let ce=Number.isFinite(D)&&k-w.f<2.5/M;bn(w,Ve(ce?Wo(r.arc.land,r.peak,0.65):r.arc.land,R))}if(i.orbit)we(B,0,k,r.arc.land,R,2.5)}let U=fe(E);if(Oe>0.004&&h==="idle"&&!ue()&&E>0){if(!(j>0&&Math.abs(U-fe(j))*M<=2)){let w=Math.PI*(1+U),ce=Math.cos(w),Te=Math.sin(w),ke=i.orbit?B-5.5:f*i.inner-1,Ne=i.orbit?B+5.5:f+1;o.strokeStyle=Ve(r.arc.write,0.9*Oe),o.lineWidth=i.stroke,o.beginPath(),o.moveTo(u+ce*ke,p+Te*ke),o.lineTo(u+ce*Ne,p+Te*Ne),o.stroke()}}if(i.orbit){if(he>0.004&&pe>0)we(B,0,he,C,0.9,2.5),Lt(B,he,C,0.22,8),Lt(B,he,C,1,3);else if(he>0.004)we(B,0,he,C,0.9-0.5*(1-me),2.5);if(j>0&&(h==="writing"||h==="idle")&&!ue())Lt(B,fe(j),r.bg,1,4.5),Lt(B,fe(j),r.error,1,2.6)}else if(he>0.004&&pe>0)Lt(f,he,C,0.25,5);if(Number.isFinite(z)){let k=Math.PI*(1+m),w=i.orbit?B:f,ce=el(z);o.strokeStyle=Ve(r.arc.land,0.8*(1-ce)*(h==="idle"?1:R)),o.lineWidth=1.5,o.beginPath(),o.arc(u+Math.cos(k)*w,p+Math.sin(k)*w,2+ce*(i.orbit?16:6),0,7),o.stroke()}let ne=Wo(r.peak,r.bg,0.38);xn(Wo(ne,r.peak,me),me>0.5?C:h==="idle"&&E>0?r.arc.write:r.muted)}function lo(S){let C=h;h=S.phase,ee=Boolean(S.indeterminate),A=Number.isFinite(S.share)?mt(S.share):0,F=Number.isFinite(S.speed)?Math.max(0,S.speed):0,E=Number.isFinite(S.lastSpeed)?Math.max(0,S.lastSpeed):0,j=Number.isFinite(S.peak)?Math.max(0,S.peak):0;let X=Math.max(50,j,E,h==="writing"?F:0);if(Z=Math.ceil(X/50)*50,h!=="reading"||ee||S.still||Ae.matches)G=null;else if(le!==null)G={at:je(N),fade:Fe(N),ts:N};if(!_e())le=null;if(ee||h!==C&&(h==="reading"||h==="render"))L=0;if(S.still||Ae.matches){if(oe=Z,L=A,V=D=z=1/0,R=0,!ue())Xt(I,Y())}else if(h!=="writing")V=1/0;if(_(N),(S.still||Ae.matches)&&!ue())J();e.classList.toggle("dim",h==="dropped");let B=[h,A.toFixed(3),E,j,Z,Ae.matches,e.width].join("|");if(B!==Me||ht())Me=B,jt(N)}function co(){if(h!=="idle"||Ae.matches)return;D=0,z=1/0,R=1,v=mt(I.pos)}function uo(){if(Ae.matches||h==="dropped")return;ie=0,Xt(I,0),he=me=0,de.fill(0),_(N),jt(N)}function zt(S,C){if(N=C,_e()&&le===null)le=C;let X=!1;if(oe!==Z){if(oe+=(Z-oe)*Math.min(1,S*2.5),Math.abs(Z-oe)<=0.5)oe=Z;X=!0}if(L!==A){if(L+=(A-L)*Math.min(1,S*7),Ae.matches||Math.abs(A-L)<=0.001)L=A;X=!0}let B=Y();if(ue()){ie+=S;let pe=ie<rs?1:B;if(ts(I,pe,S),I.pos>wi){if(I.pos=wi,I.vel>0)I.vel=0}if(ie>=rs+tl||ie>=rs&&ns(I,pe))ie=1/0,Xt(I,Y());X=!0}else if(Ae.matches){if(I.pos!==B||I.vel!==0)Xt(I,B),X=!0}else if(Math.abs(I.vel)>0.001||Math.abs(B-I.pos)>0.001){if(ts(I,B,S),ns(I,B))Xt(I,B);X=!0}else if(I.pos!==B||I.vel!==0)Xt(I,B),X=!0;if(Number.isFinite(V)){if(V+=S,V>=1)V=1/0;X=!0}if(h!=="idle"&&R>0){if(R=Math.max(0,R-S/0.15),!R)D=z=1/0;X=!0}else if(Number.isFinite(D)){if(D+=S/0.55,D>=1)D=1/0,z=0;X=!0}else if(R>0)R=Math.max(0,R-S*1.1),X=!0;if(Number.isFinite(z)){if(z+=S/0.7,z>=1)z=1/0;X=!0}if(W())X=!0;if(_e()||G)X=!0;if(_(C),O())K(S),X=!0;if(X)jt(C);return X}function Hn(){h="idle",ee=!1,A=L=F=E=j=0,G=null,le=null,Xt(I,0),V=D=ie=z=1/0,R=0,oe=Z=50,Me="",e.classList.remove("dim"),_(N),J(),jt(N)}function Xn(){r=Yn(t),Me="",_(N),J(),jt(N)}function po(){le=G=null,V=D=ie=z=1/0,R=0,oe=Z,L=A,Xt(I,Y()),Me="",_(N),J(),jt(N)}return e.__gaugeDial=()=>({phase:h,pos:I.pos,vel:I.vel,target:Y(),ceiling:oe,mark:Oe,markAt:fe(E),landing:R,ig:Number.isFinite(V)?V:null,env:We(),lit:h==="writing"?mt(I.pos):null,colour:ge(),bandAt:_e()?je(N):null,dissolve:G?mt((N-G.ts)/ye):null}),{set:lo,frame:zt,busy:ht,land:co,ignite:uo,reset:Hn,retheme:Xn,still:po}}var lt=30,nl=3,wn=2;function Ui(e,t,n){let o=e.querySelector("canvas"),r=o.getContext("2d"),i=e.querySelector(".win"),s=Yn(n),d=$o(),u=[30,300,3600],p=u[0],f=null,g=[],M=1,b=0,h=0,A=null,L,ee="idle",F="",E=!1,j=null,oe=0,Z=!1,I=null,V=1,D=8,ie=()=>(j??R()).map(Math.round),z=(x)=>I===null?1:Math.min(1,Math.max(0,(x-I)/1000)),R=()=>ee==="reading"||ee==="chase-read"?s.read:ee==="tool"?s.tool:ee==="render"?s.render:s.write;function v(){V=Math.max(1,o.getBoundingClientRect().width),D=i.offsetWidth}function xe(){let x=Math.min(2,window.devicePixelRatio||1),W=Math.round(V*x),q=Math.round(lt*x);if(o.width!==W||o.height!==q)o.width=W,o.height=q;return r.setTransform(x,0,0,x,0,0),V}function me(x){r.moveTo(x[0].x,x[0].y);for(let W of Jr(x))r.bezierCurveTo(W.c1x,W.c1y,W.c2x,W.c2y,W.x,W.y)}function he(x,W,q,Se,Pe,ve,$e,_e,le){if(r.clearRect(0,0,o.width,o.height),r.save(),le<1)r.beginPath(),r.rect(0,0,x*(1-(1-le)**3)+6,lt),r.clip();de(x,W,q,Se,Pe,ve,$e,_e),r.restore()}function Oe(x){let W=r.createLinearGradient(0,0,x*0.35,0);W.addColorStop(0,"rgba(0,0,0,1)"),W.addColorStop(1,"rgba(0,0,0,0)"),r.globalCompositeOperation="destination-out",r.fillStyle=W,r.fillRect(0,0,x*0.35,lt),r.globalCompositeOperation="source-over"}function de(x,W,q,Se,Pe,ve,$e,_e){for(let[G,ue]of ve??[]){if(ue<=W||G>=W+q)continue;let De=(Math.max(W,G)-W)*x/q,l=(Math.min(W+q,ue)-W)*x/q,a=Math.max(2,l-De);if(r.fillStyle=Ve(s.read,0.7),r.beginPath(),r.roundRect)r.roundRect(De,lt-2,a,2,1);else r.rect(De,lt-2,a,2);r.fill()}if($e||Se.length<2){r.beginPath(),r.moveTo(0,lt-wn),r.lineTo(x,lt-wn),r.strokeStyle=$e?Ve(s.muted,0.8):Ve(ie(),0.45),r.lineWidth=1.4,r.lineCap="round",r.stroke(),Oe(x);return}let le=Pe.map((G)=>({x:(G.t-W)*x/q,y:lt-wn-Math.min(1,Math.max(0,G.v))*(lt-nl-wn)}));if(Se[0].v===0&&le[0].x>0.5)le.unshift({x:0,y:lt-wn});if(Se.at(-1).v===0)le.at(-1).y=lt-wn;let Ke=r.createLinearGradient(0,0,0,lt);Ke.addColorStop(0,Ve(s.write,0.3)),Ke.addColorStop(1,Ve(s.write,0)),r.beginPath(),me(le),r.lineTo(le.at(-1).x,lt),r.lineTo(le[0].x,lt),r.closePath(),r.fillStyle=Ke,r.fill();let je=r.createLinearGradient(0,0,x,0),Fe=[];for(let[G,ue]of ve??[]){let De=Math.max(W,G),l=Math.min(W+q,ue);if(l>De)Fe.push([(De-W)*x/q,"read"],[(l-W)*x/q,"write"])}let Re=f?.doing;if(Re?.kind==="tool"||Re?.kind==="compaction"){let G=Math.max(W,W+q-Re.ms);if(W+q>G)Fe.push([(G-W)*x/q,Re.kind==="tool"?"tool":"read"],[x,"write"])}Fe.sort((G,ue)=>G[0]-ue[0]);let Ce="write",ye=(G,ue)=>je.addColorStop(Math.max(0,Math.min(1,G/x)),Ve(s[ue],0.25+0.75*Math.min(1,G/x)));ye(0,Ce);for(let[G,ue]of Fe){if(ue===Ce)continue;ye(G,Ce),ye(G,ue),Ce=ue}if(ye(x,Ce),r.beginPath(),me(le),r.strokeStyle=$e?Ve(s.muted,0.8):je,r.lineWidth=1.4,r.lineJoin="round",r.lineCap="round",r.stroke(),_e&&!$e){let G=le.at(-1),ue=Math.min(G.x,x-4),De=Re?.kind==="tool"?s.tool:f?.gauge?.prompt||f?.gauge?.reading?s.read:f?.gauge?.render&&f?.status==="idle"?s.render:s.write;for(let[l,a]of[[5.5,0.22],[2.2,1]])r.fillStyle=Ve(De,a),r.beginPath(),r.arc(ue,G.y,l,0,7),r.fill()}Oe(x)}let P=()=>A===null&&!Ae.matches&&(f?.status==="streaming"||Boolean(f?.turn?.active));function N(x,W=!1){if(!f||e.disabled)return;let q=P(),Se=f.status==="streaming"&&p===30?0:200,Pe=R();if(!j||Ae.matches)j=[...Pe];else{let _=Math.min(0.3,Math.min(1,Math.max(0,x-oe)/1000*9));j=Ho(j,Pe,_)}if(oe=x,Z=Pe.some((_,O)=>Math.abs(_-j[O])>2),!Z)j=[...Pe];let ve=Ae.matches?1:z(x);if(ve>=1)I=null;let $e=Z||ve<1;if(q&&!W&&!$e&&x-h<Se)return;let _e=!q&&E;E=q;let le=q?Math.min(1500,Math.max(0,x-b)):0,Ke=p*1000,je=g.at(-1)?.t,Fe=A!==null?A:q?f.generatedAt+le:je&&f.generatedAt-je<Ke?je:f.generatedAt,Re=Fe-Ke,Ce=Math.max(40,xe()-D-8),ye=g.filter((_)=>_.t>=Re&&_.t<=Fe),G=Math.max(1,...ye.map((_)=>_.v));M=q?Ti(M,[G],Math.min(200,x-h)):G,h=x;let ue=d(ye.map((_)=>({t:_.t,v:_.v/M})),x,!q),De=!ye.some((_)=>_.v>0),l=f.gauge?.bands,a=[p,A??"",Ce,o.width,o.height,ee,De,ye.length,ye[0]?.t??0,ye.at(-1)?.t??0,ye.at(-1)?.v??0,Math.round(M*10),l?.length??0,l?.at(-1)?.[1]??0,f?.doing?.kind??"",Math.round((f?.doing?.ms??0)/1000)].join("|");if(!W&&!q&&!_e&&!$e&&a===F)return;F=a,he(Ce,Re,Ke,ye,ue,l,De,q,ve)}function Me(x,W,q,Se=!1){let Pe=performance.now();if(q)ee=q;if(f!==x)b=Pe;f=x,L=W,A=x?Ct(x.recording,x.generatedAt):null;let ve=p===3600&&x?.seriesWide?.v?.length?"seriesWide":p>30?"seriesLong":"series";g=x?In(x,x[ve]?.v?.length?ve:"series"):[];let $e=p===30?L.clock30:p===300?L.clock5:L.clock60;if(i.textContent=A===null?$e:`${$e} · ${L.ended}`,!e.disabled)v();e.setAttribute("aria-label",`${L.clockAria}: ${i.textContent}`),e.title=A===null?i.textContent:`${i.textContent} · ${new Date(A).toLocaleString()}`,N(Pe,Se)}function ae(){p=u[0],M=1,f=null,ee="idle",F="",E=!1,j=null,Z=!1,I=null,d([],0),r.clearRect(0,0,o.width,o.height)}function We(){s=Yn(n),F="",j=null,N(performance.now(),!0)}e.addEventListener("click",()=>{p=u[(u.indexOf(p)+1)%u.length],M=1,d([],0),Me(f,L,void 0,!0),t?.()});function fe(){if(Ae.matches||!f)return;I=performance.now(),N(I)}function Y(){return P()||Z||I!==null}return{update:Me,paint:N,reset:ae,retheme:We,reveal:fe,animating:Y,get seconds(){return p}}}var Li=24;function $i(e){let t=Number(e?.total)||0,n=Number(e?.cache)||0,o=Number(e?.processed)||0,r=Number(e?.timeMs)||0,i=t-n;if(!(i>0))return{share:1,leftMs:null};let s=Math.min(i,Math.max(0,o-n)),d=s/i,u=s>0&&r>0&&d<1?(i-s)*r/s:null;return{share:d,leftMs:u}}var Pi=(e,t)=>t?`${e} · ${t}`:e,ol=(e)=>e.length>Li?`${e.slice(0,Li-1)}…`:e;function Jn(e,t){if(!e)return null;let n=Zt(e.ms);if(e.kind==="compaction")return Pi(t.compactingNow,n);if(e.kind==="tool"){let o=typeof e.name==="string"&&e.name?ol(e.name):"";return Pi(o?`${t.runningTool} ${o}`:t.toolRunning,n)}return null}var Di=(e)=>{let t=e.trim();if(!t)return"";let o=(t.split(":")[0]??"").toLowerCase();return o.endsWith("-gguf")?o.slice(0,-5):o},Gi=(e,t)=>{let n=Di(e),o=Di(t);if(!n||!o)return!1;if(n===o)return!0;return n.endsWith(`/${o}`)||o.endsWith(`/${n}`)};var Qn=["read","wait","write","tool"],en=(e,t)=>t==="read"?e.readMs:t==="wait"?e.waitMs:t==="write"?e.writeMs:e.toolMs,Fi=(e)=>{let t=null;for(let n of Qn)if(en(e,n)>0&&(t===null||en(e,n)>en(e,t)))t=n;return t},Hi=(e)=>{let t=e;if(!t||typeof t!=="object")return null;if(![t.totalMs,t.readMs,t.waitMs,t.writeMs,t.toolMs].every((r)=>typeof r==="number"&&Number.isFinite(r)&&r>=0))return null;let o=t;if(o.totalMs<=0||Math.abs(o.readMs+o.waitMs+o.writeMs+o.toolMs-o.totalMs)>1)return null;return o};var ct="—",ss=(e)=>Number.isFinite(e)?e===0?"0":e.toFixed(e>=100?0:1):ct,is=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:ct,Ko=(e)=>`${100*Math.max(0,Math.min(1,e||0))}%`,Nn=(e)=>{if(!Number.isFinite(e))return ct;let t=Math.round(e/1000);if(t<60)return`${e<1e4?(e/1000).toFixed(1):t}s`;if(t<3600)return`${Math.floor(t/60)}m${t%60?` ${t%60}s`:""}`;return Zt(t*1000)},rt=(e,t)=>{if(e.textContent!==t)e.textContent=t};function Xi(e,{onWindow:t,totals:n=!1,expandedClock:o}={}){if(o)e.dataset.dial="large";let r=e.attachShadow({mode:"open"}),i=y("div");i.id="root",i.innerHTML=`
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
    <div class="fold"><div class="rows" id="facts" role="group"></div></div>`,r.append(y("style","",`${Xo}
${ki}`),i);let s=(m)=>i.querySelector(m),d=s(".hero"),u=s(".value"),p=s(".unit"),f=s(".state"),g=s(".sparkrow"),M=s(".clock-slot"),b=s(".receipt"),h=s(".fold"),A=Ni(s(".dial"),i,s(".dial-limit")),L=Ui(g,t,i),ee=s(".rows"),F=new Map,E=Ht.en,j=!1,oe=null,Z=!0,I=null,V="",D="",ie=null,z=null,R=null,v=null,xe=0,me=null,he=!1,Oe=null,de=500,P=null,N=0,Me=0,ae=0,We=0,fe=!1,Y=()=>!Z&&!document.hidden&&!Ae.matches;function x(m=!1){let U=document.documentElement?.dataset?.ocTheme??"";if(!m&&(e.dataset.ocTheme??"")===U)return;e.dataset.ocTheme=U,A.retheme(),L.retheme()}new MutationObserver(()=>x()).observe(document.documentElement,{attributes:!0,attributeFilter:["data-oc-theme"]});function W(){let m=I?.gauge?.mac,U=m?.pressure==="warning"||m?.pressure==="critical",ne=0;d.setAttribute("aria-expanded",String(j));for(let[k,w]of F){let ce=j;if(k==="memory")ce=I?.gauge?.macSupported!==!1&&(j||U);if(k==="tree")ce=j&&I?.subagents?.running>0;if(!ce&&oe===k)oe=null;let Te=ce&&oe===k;if(w.slot.inert=!ce,ce)w.row.style.setProperty("--i",String(ne++));w.row.classList.toggle("open",Te),w.button.setAttribute("aria-expanded",String(Te)),w.detail.inert=!Te}}d.addEventListener("click",()=>{if(j=!j,!j)oe=null;if(W(),I)An(I,Boolean(Ct(I.recording,I.generatedAt)))});function q(m){let U=y("div","slot");U.inert=!0;let ne=y("div","row");ne.dataset.fact=m,ne.innerHTML=`<button type="button" class="line" aria-expanded="false" aria-controls="detail-${m}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${m}"></div></div>`;let k=ne.querySelector("button"),w={slot:U,row:ne,button:k,label:ne.querySelector(".k"),value:ne.querySelector(".v"),detail:ne.querySelector(".in")};return k.addEventListener("click",()=>{oe=oe===m?null:m,W()}),F.set(m,w),U.append(ne),ee.append(U),w}function Se(m){let U=y("div","item"),ne=y("span","k"),k=y("span","v");return U.append(ne,k),m.append(U),(w,ce,Te=!1)=>{U.hidden=Te,rt(ne,E[w]),rt(k,ce)}}function Pe(m,U){let ne=y("div","meters"),k=Array.from({length:U},()=>{let w=y("div","meter"),ce=y("i","fill");return w.append(ce),ne.append(w),ce});return m.append(ne),k}let ve=q("reply"),$e=q("tree"),_e=q("model"),le=q("memory"),Ke=y("div","segs"),je=y("div","sub"),Fe=Qn.map((m)=>y("i",`seg ${m}`));Ke.append(...Fe),ve.detail.append(Ke,je);let Re=Se(ve.detail),Ce=Se(ve.detail),ye=Se(ve.detail),G=Se(_e.detail),ue=Se(_e.detail),De=Se(_e.detail),[l,a]=Pe(_e.detail,2),_=Se(_e.detail),O=y("div","sub id");_e.detail.append(O);let K=n?y("div","totals-grid"):null;if(K)K.setAttribute("role","group"),h.after(K);let J=K&&Do(K),[ge]=Pe(le.detail,1),ht=Se(le.detail),we=Se(le.detail),Lt=Se(le.detail),bn="";function An(m,U){let ne=m?.gauge,k=ne?.lastTurn,w=Hi(k?.split),ce=qn(m),Te=k?.askMs>=1000?k.askMs:0,ke=w?Fi(w):null,Ne=Te>0&&(!ke||Te>en(w,ke));rt(ve.label,E.took);let Ue=w?Nn(w.totalMs+(Ne?Te:0)):ct,st=Number.isSafeInteger(k?.tokens)&&k.tokens>0?k.tokens:null;rt(ve.value,j&&st!==null?`${Ue} · ${st.toLocaleString(e.lang==="zh"?"zh-CN":"en-US")} ${E.tokens}`:Ue);let On=Qn.filter((ot)=>w&&en(w,ot)>=50).map((ot)=>`${Nn(en(w,ot))} ${E[ot]}`);if(Te)On.push(`${Nn(Te)} ${E.askYou}`);rt(je,On.join(" · ")),Ke.hidden=!w,Fe.forEach((ot,Vn)=>{ot.style.width=Ko(w?en(w,Qn[Vn])/w.totalMs:0)});let yt=!U&&!ce&&k?.endedAt&&k.endedAt!==Oe&&he;if(yt)A.land();if(yt&&Y())R?.cancel(),R=Ke.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});let kt=w?[`${E.took} <b>${Ue}</b>`,st!==null?`<b>${st.toLocaleString(e.lang==="zh"?"zh-CN":"en-US")}</b> ${E.tokens}`:""].filter(Boolean).join(" · "):"";sr(ce||j?"":kt,Boolean(yt)),Oe=k?.endedAt,he=ce,Re("mostly",Ne?E.askYou:ke?E[ke]:ct);let fo=k?.tokensPerSecond;Ce("speed",Number.isFinite(fo)?`${ss(fo)} ${E.unit} · ${k.source==="estimate"?E.estimated:E.measured}`:ct),ye("firstWord",Nn(ce?m.live?.ttftMs:k?.ttftMs??m?.live?.ttftMs));let qt=ne?.chatModel,bt=ne?.model,At=m?.cost;rt(_e.label,E.model),rt(_e.value,qt?.name||ct),rt(O,qt?.id||"");let nt=[qt&&bt&&Gi(qt.id,bt.id)?E.thisModel:bt?.name,bt?.quant].filter(Boolean).join(" · ");_e.button.title=[qt?.id,bt&&`${E.engineHolds}: ${nt}`].filter(Boolean).join(" · "),_("engineHolds",nt||ct),G("cost",xt(At?.billed?.total));let ze=At?.mode==="api"&&Number.isFinite(At.total)&&(At.coverage>0||!At.lowerBound);ue("listValue",ze?`${At.lowerBound?"≥ ":""}${xt(At.total)}`:m?.totals?.steps?E.noPrice:ct);let qe=m?.live?.lastStep,et=qe&&qe.total-qe.tokens+qe.cacheRead+qe.cacheWrite,Mt=et>0?qe.cacheRead/et:null,an=m?.totals?.prompt>0?m.totals.cacheHitRate:null;if(De("cacheHit",an===null?ct:`${Mt===null?ct:Qt(Mt,0)} ${E.step} · ${Qt(an,0)} ${E.total}`),l.style.width=Ko(Mt),a.style.width=Ko(an),K){if(K.hidden=!m?.totals,!K.hidden)zn(J,m,Y())}let it=ne?.mac;rt(le.label,E.memory);let Yt=["warning","critical"].includes(it?.pressure);rt(le.value,`${is(it?.usedBytes)}${Yt?` · ${E[it.pressure]}`:""}`),le.row.classList.toggle("warning",it?.pressure==="warning"),le.row.classList.toggle("critical",it?.pressure==="critical"),ht("totalMemory",is(it?.totalBytes)),we("swap",is(it?.swapUsedBytes)),Lt("pressure",E[it?.pressure]??ct),ge.style.width=Ko(it?.totalBytes>0?it.usedBytes/it.totalBytes:0);let $t=m?.subagents?.active??[];rt($e.label,E.tree),rt($e.value,String(m?.subagents?.running??0));let Bn=$t.map((ot,Vn)=>[ot.title||`${E.subagent} ${Vn+1}`,`${ss(ot.tps)} ${E.unit}`,Number.isFinite(ot.generated)&&`${Ie(ot.generated)} ${E.tokens}`].filter(Boolean).join(" · "));if(m?.subagents?.running>$t.length)Bn.push(`+${m.subagents.running-$t.length}`);let mo=JSON.stringify(Bn);if(mo!==bn)bn=mo,$e.detail.replaceChildren(...Bn.map((ot)=>y("div","sub",ot)));return W(),Boolean(yt)}let ao=b.querySelector(".receipt-in"),Pt=0;function xn(){clearTimeout(Pt),Pt=0,v=null,b.hidden=!0,b.removeAttribute("data-open"),b.dataset.body=""}function sr(m,U){if(m){if(b.dataset.body!==m)b.dataset.body=m,ao.innerHTML=m;let ne=Boolean(v);if(!b.hidden&&!ne)return;if(clearTimeout(Pt),Pt=0,v=null,b.hidden=!1,b.removeAttribute("data-open"),b.getBoundingClientRect(),Y()&&U)Pt=setTimeout(()=>b.setAttribute("data-open",""),320);else b.setAttribute("data-open","")}else if(!b.hidden&&!v){if(!Y()){xn();return}b.removeAttribute("data-open"),v=!0,Pt=setTimeout(xn,340)}}function jt(m,U){if(f.title=U||"",U)f.hidden=!1,f.removeAttribute("aria-hidden"),rt(f,U);if(D===m&&(U&&ie===f||!U&&!ie))return;let ne=ie;if(D=m,z?.cancel(),z=null,!U){if(ie=null,ne===f&&Y())f.setAttribute("aria-hidden","true"),z=f.animate([{opacity:1},{opacity:0}],{duration:200,easing:Ri}),z.onfinish=()=>{if(!ie)f.hidden=!0,rt(f,""),z=null};else f.hidden=!0,rt(f,"");return}if(ie=f,Y())z=fn(f)}function lo(m){if(me=null,document.hidden)return;let U=Math.min(0.05,Math.max(0,(m-xe)/1000)),ne=A.frame(U,m);if(xe=m,i.dataset.phase==="writing"){if(Me++,zt||u.querySelector(".roll"))ae++}let k=m-N;if(P!==null&&k>=de&&(ae<=Me*0.4||k>=1000))po(P,!1),P=null;if(L.paint(m),Y()&&(ne||P!==null||!g.disabled&&uo()))me=requestAnimationFrame(lo)}let co=0,uo=()=>performance.now()<co,zt=null,Hn=null;function Xn(){zt?.remove(),Hn?.cancel(),zt=Hn=null}function po(m,U,ne=p.textContent){Xn();let k=u.textContent,w=Number(m)<Number(k)?-1:1,ce=Y(),Te=ce&&k!==ct&&m!==ct&&(k.length!==m.length||k.indexOf(".")!==m.indexOf("."));if(Te){let ke=y("span","previous");ke.setAttribute("aria-hidden","true"),ke.dataset.number=k,ke.dataset.unit=p.textContent,ke.style.color=getComputedStyle(u).color,u.parentNode.append(ke),zt=ke;let Ne={duration:Fo,easing:es,fill:"forwards"},Ue=ke.animate([{opacity:1,transform:"none"},{opacity:0,transform:`translateY(${-w*100}%)`}],Ne);if(Ue.onfinish=()=>{if(ke.remove(),zt===ke)zt=null},Hn=u.animate([{opacity:0,transform:`translateY(${w*100}%)`},{opacity:1,transform:"none"}],{duration:Fo,easing:es}),p.textContent===ne)fn(p,{distance:4,duration:Fo})}yi(u,m,{move:ce&&!Te,direction:w,all:U,stagger:U?55:0}),N=performance.now(),Me=0,ae=ce?1:0}function S(m,U=""){if(m!==I)We=performance.now();I=m,V=U;let ne=Boolean(Ct(m?.recording,m?.generatedAt)),k=m?.status,w=m?.gauge,ce=m?.live?.lastStep,Te=k==="idle",ke=k?.startsWith("waiting-"),Ne=!ke&&w?.prompt?.total>0?w.prompt:null,Ue=Te&&!Ne?w?.render:null,st=m?.doing??null,On=!ke&&st?.kind==="compaction",yt=Ne?$i(Ne):null,kt=!ke&&!Ne?m?.gauge?.reading??null:null,fo=(m?.generatedAt??Date.now())+Math.min(1500,performance.now()-We),qt=w?.engineTps??ce?.tps,bt=Bo(m?.stream,E),At=w?.lastTurn?.tokensPerSecond,ho=!qn(m)&&!Ne&&!kt&&!On&&!bt&&Number.isFinite(At),nt=k,ze="",qe=null;if(!m)nt="notice",ze=U||E.connecting;else if(bt&&!Ne&&!Ue)nt="connection",ze=bt;else if(ke)ze=k==="waiting-question"?E.waitingQuestion:E.waitingPermission;else if(On)nt="compaction",qe=yt?yt.share:null,ze=Jn(qe===null?{...st,ms:null}:st,E);else if(Ne){if(nt=Ne.kind,qe=yt.share,ze=nt==="compaction"?E.compacting:E.reading,yt.leftMs!==null)ze+=` · ${Nn(yt.leftMs)} ${E.left}`}else if(kt){if(nt="reading",qe=Number.isFinite(kt.share)?kt.share:null,ze=E.reading,kt.newTokens>0)ze+=` · ${Ie(kt.newTokens)} ${E.newTokens}`}else if(st?.kind==="tool")nt="tool",ze=Jn({...st,ms:null},E);else if(k==="tool")ze=E.toolRunning;else if(k==="failed")ze=E.failed;else if(Ue){nt="render";let vn=Ue.step;if(vn?.max>0)qe=vn.value/vn.max;ze=[vn?`${E.render} ${vn.value} / ${vn.max}`:E.render,Ue.state!=="queued"&&Ue.startedAt&&Nn(m.generatedAt-Ue.startedAt),Ue.queued>0&&`${Ue.queued} ${E.queued}`].filter(Boolean).join(" · ")}else if(Te&&ho)ze=ce&&!Number.isFinite(qt)?E.tooShort:E.lastReply;else if(k==="streaming")ze=m.live?.tps>0?E.write:E.thinking;else if(Te)if(ce&&!Number.isFinite(qt))ze=E.tooShort;else ze=w?.lastTurn||m.totals?.steps?E.lastReply:E.noReplyYet;jt(nt,ze);let et=!m?"idle":bt?"dropped":ke?"waiting":On?qe!==null?"reading":"chase-read":Ne?"reading":nt==="reading"?"reading":nt==="tool"?"tool":k==="failed"?"failed":nt==="render"?"render":k==="streaming"?"writing":"idle",Mt=et==="writing",an=!bt&&Number.isFinite(m?.live?.tps)?Math.max(0,m.live.tps):null,it=ho?At:Mt||an===null?an:0,Yt=ss(it),$t=`${E.unit}${ho?` ${E.avg}`:Mt?` ${E.now}`:""}`;p.hidden=it===null;let Bn=Mt||et==="reading"||et==="tool"||et==="compaction"||et==="chase-read"||et==="render";u.classList.toggle("stale",!Bn);let mo=i.dataset.phase==="writing";if(i.dataset.phase=et,(et==="reading"||et==="render")&&qe!==null)Yt=String(Math.round(qe*100)),$t="%",p.hidden=!1,u.classList.remove("stale");let ot=nt==="compaction"&&qe===null||et==="tool"?st?.ms:et==="reading"&&qe===null&&kt?fo-kt.since:null;if(Number.isFinite(ot))Yt=String(Math.max(0,Math.floor(ot/1000))),$t="s",p.hidden=!1;A.set({phase:et,share:qe,indeterminate:et==="reading"&&qe===null,speed:Mt?an:0,peak:m?.rates?.peak,lastSpeed:At,still:Z||ne});let Vn=m&&(m.series?.v?.length||ce||w?.lastTurn||Mt),As=Boolean(Vn)&&!o?.open;M.inert=!As,g.disabled=!As,L.update(m,E,et);let _o=An(m,ne);if(Mt&&mo&&!_o&&Y()&&Yt!==u.textContent)P=Yt;else if(P=null,Yt!==u.textContent||_o)po(Yt,_o&&Y(),$t);if(p.textContent!==$t){if(p.textContent=$t,Y())fn(p,{distance:4,duration:360})}if(m&&Z)i.getBoundingClientRect(),i.removeAttribute("data-still"),Z=!1;if(m&&!fe&&!document.hidden){if(fe=!0,!ne)C()}return co=m?.series?.v?.length&&L.animating()?performance.now()+1500:0,X(),_o}function C(){if(Ae.matches)return;A.ignite(),L.reveal(),[...K?.children??[]].forEach((m,U)=>fn(m,{delay:180+U*45,duration:620}))}function X(){if(me!==null||!Y())return;if(!A.busy()&&P===null&&(g.disabled||!uo()))return;xe=performance.now(),me=requestAnimationFrame(lo)}document.addEventListener("visibilitychange",()=>{if(!document.hidden)X()});function B(){if(me!==null)cancelAnimationFrame(me);me=null,Z=!0,i.setAttribute("data-still","");for(let m of[z,R])m?.cancel();z=R=null,oe=ie=Oe=null,D="",j=he=!1,Xn(),P=null,xn();for(let m of i.getAnimations({subtree:!0}))m.cancel();A.reset(),L.reset(),S(null)}function pe(m){E=m.locale?.toLowerCase().startsWith("zh")?Ht.zh:Ht.en,e.lang=E===Ht.zh?"zh":"en",e.dataset.pointer=m.device?.pointer??"",d.title=E.facts,ee.setAttribute("aria-label",E.facts),K?.setAttribute("aria-label",E.sessionTotals),x(!0),S(I,V)}Vo.addEventListener("change",(m)=>{if(m.matches){if(Xn(),me!==null)cancelAnimationFrame(me);me=null;for(let U of i.getAnimations({subtree:!0}))U.cancel();for(let U of u.querySelectorAll(".roll"))U.classList.remove("roll"),delete U.dataset.was;if(z=R=null,v)xn();else if(!b.hidden)clearTimeout(Pt),b.setAttribute("data-open","");f.hidden=ie!==f,A.still()}S(I,V)});let Ee=-1;return new ResizeObserver(([m])=>{let{width:U}=m.contentRect;if(U===Ee)return;if(Ee=U,!U)return;requestAnimationFrame(()=>S(I,V))}).observe(e),o?.addEventListener("toggle",()=>S(I,V)),x(),B(),{render:S,reset:B,configure:pe,get seconds(){return L.seconds}}}var Wt=$r(),fs=document.querySelector("#root");if(!fs)throw Error("Missing #root");var Nt=null,ea="",qo=null,Yo=!1,hs=!1,Sn=null,Zo=null,c=null,Q=null,Zn=new Map,ta=0,ms=[],_s=-1,io=!1,ft="",gn=null,sn=60000,as=3600000,Bi=1.18,rl=170,Ze=30,hn=()=>Number(window.__zoomResetMs)||60000,gt=sn,St=sn,eo=!1,Ln=0,Jo=20,Rt=0,Tt=0,vt=0,to=!1,nn=0,_t=0,Ge=null,It=null,$n=null,no="session",er="",Ut=!1,Es=0,En="",Et=null,jo=null,ls=null,oo="",cs=0,ds=0,Un=null,Vi=0,Vt=[],Pn=0,Bt=[],dt=null,mn=null,Wi=!1,Gn=[],Dn=null,ro=0,sl=$o();function na(e){return Ct(e.recording,e.generatedAt)??(e.generatedAt||Date.now())+Math.min(1500,performance.now()-ta)}var gs={streaming:"writing",idle:"idle",tool:"running a tool","waiting-permission":"waiting for permission","waiting-question":"waiting for answer",failed:"last turn failed"};function il(){Sn=y("div","notice"),fs.append(Sn);let e=y("div","meter");return e.innerHTML=`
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
  `,fs.append(e),{app:e,model:e.querySelector(".current-model"),face:Xi(e.querySelector(".gauge-face"),{expandedClock:e.querySelector(".live")}),output:e.querySelector(".live"),history:e.querySelector(".steps"),sessionCount:e.querySelector(".session-count"),costSummary:e.querySelector(".cost-summary"),statusLabel:e.querySelector(".status-label"),tpsSub:e.querySelector(".tps-sub"),lastRate:e.querySelector(".last-rate"),lastRest:e.querySelector(".last-rest"),live:e.querySelector('[data-chart="live"]'),liveCursor:e.querySelector(".live .chart-cursor"),stepCursor:e.querySelector(".steps .chart-cursor"),liveRange:e.querySelector(".live-range"),liveRefs:e.querySelector(".live-refs"),refLabels:Object.fromEntries([...e.querySelectorAll("[data-ref]")].map((t)=>[t.dataset.ref,t])),peak:e.querySelector(".axis-peak"),axisFrom:e.querySelector(".axis-from"),axisTo:e.querySelector(".axis-to"),grid:e.querySelector(".totals-grid"),source:e.querySelector(".totals-source"),costTotal:e.querySelector(".cost-total"),costTurn:e.querySelector(".cost-turn"),costModel:e.querySelector(".cost-model"),costRate:e.querySelector(".cost-rate"),costRates:e.querySelector(".cost-rates"),priceNote:e.querySelector(".price-note"),customRates:e.querySelector(".custom-rates"),costBilled:e.querySelector(".cost-billed"),budgetChip:e.querySelector(".budget-chip"),budgetForm:e.querySelector(".budget-form"),footClock:e.querySelector(".foot-clock"),subsBlock:e.querySelector(".subagents"),subsMeta:e.querySelector(".subs-meta"),subsList:e.querySelector(".subs-list"),models:e.querySelector(".models"),modelsMeta:e.querySelector(".models-meta"),modelsList:e.querySelector(".models-list"),subsToggle:e.querySelector(".subs-toggle"),subsDetail:e.querySelector(".subs-detail"),subsDetailMeta:e.querySelector(".subs-detail-meta"),subsDetailList:e.querySelector(".subs-detail-list"),legend:e.querySelector(".legend"),stepsChart:e.querySelector('[data-chart="steps"]'),stepRange:e.querySelector(".step-range"),stepsCount:e.querySelector(".steps-count"),stepsSummary:e.querySelector(".steps-summary"),stepsAxis:e.querySelector(".steps-axis"),stepsStart:e.querySelector(".steps-start"),stepsNow:e.querySelector(".steps-now"),stepsHover:e.querySelector(".steps-hover"),foot:e.querySelector(".foot-text"),footCopy:e.querySelector(".foot-copy"),footCeiling:e.querySelector(".foot-ceiling")}}function Fn(e){return`$${(Number(e)||0).toFixed(4)}`}function oa(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"";let n=new Date(t);return[n.getHours(),n.getMinutes(),n.getSeconds()].map((o)=>String(o).padStart(2,"0")).join(":")}var al=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function Qo(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"";let n=new Date(t);return`${n.getDate()} ${al[n.getMonth()]} ${oa(t)}`}function ra(){let e=new Date;return`${e.toLocaleDateString(void 0,{day:"numeric",month:"short",weekday:"short"})} · ${e.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit",second:"2-digit"})}`}function Ki(e){let t=Number(e)||0;if(!t)return"$0";if(t<0.01)return`$${t.toFixed(4)}`;return`$${t<1?t.toFixed(2):t.toFixed(1)}`}function Qe(e){let t=Number(e)||0;if(!t)return"$0";if(t<0.001)return`$${t.toFixed(4)}`;if(t<0.01)return`$${t.toFixed(3)}`;return`$${t.toFixed(2)}`}function us(e,t,n={}){let o=y("div","rate-row");if(n.tier)o.dataset.tier=n.tier,o.dataset.active=n.active?"true":"false";return o.append(y("span","rate-name",e),y("span","rate-num",Qe(t.input)),y("span","rate-num",Qe(t.output)),y("span","rate-num",Qe(t.cacheRead)),y("span","rate-num",Qe(t.cacheWrite))),o}function ji(){let e=y("div","rate-row rate-head");return e.append(y("span","rate-name","rates / 1M"),y("span","rate-num","in"),y("span","rate-num","out"),y("span","rate-num","read"),y("span","rate-num","write")),e}function zi(e,t){let n=y("div","rate-source"),o=[t??"published"];if(e.rates?.checkedAt)o.push(e.rates.checkedAt);let r=Array.isArray(e.models)?e.models:null;if(r&&r.length>1)o.push(`+${r.length-1} model${r.length===2?"":"s"}`);if(n.textContent=o.join(" · "),e.drift)n.append(y("span","rate-flag"," price drift"));return n}function sa(e){let t=Date.parse(`${e.rates?.checkedAt??""}T00:00:00Z`);if(!Number.isFinite(t))return"";let n=Math.floor((Date.now()-t)/86400000);return n>30?`, ${n} days old`:""}function ll(e,t){let n=[];if(t)n.push(t);if(e.rates?.checkedAt)n.push(`snapshot ${e.rates.checkedAt}${sa(e)}`);if(e.rates?.match)n.push(`matched by ${e.rates.match}`);if(e.rates?.tier)n.push(`above ${Ie(e.rates.tier.minContext)} tokens the context tier applies`);if(e.drift)n.push(`API value $${e.total.toFixed(4)} against $${(e.billed?.total??0).toFixed(4)} recorded (${(e.drift.relative*100).toFixed(1)}%)`);let o=Array.isArray(e.models)?e.models:null;if(o&&o.length>1)n.push(`this total covers ${o.map((r)=>`${r.name??r.model} ${xt(r.apiValue)}`).join(", ")}`);return n.join(" · ")}function ia(e){let t=e.cost??{},n=e.turn??{},o=t.mode==="api",r=typeof t.total==="number",i=t.lowerBound?"≥ ":"",s=t.models?.length?"published":t.rates?.source??null,d=o?xt:Fn;c.costBilled.textContent=typeof t.billed?.total==="number"?xt(t.billed.total):"—";let u=t.unpriced?.map((E)=>E.model||E.provider||"unknown model")??[];c.priceNote.textContent=u.length?`no published price · ${u.join(", ")}`:"",c.priceNote.hidden=!u.length;let p=t.customRates;c.customRates.textContent=p?`Manual comparison / 1M · in ${Qe(p.input)} · out ${Qe(p.output)} · read ${Qe(p.cacheRead)} · write ${Qe(p.cacheWrite)}`:"",c.customRates.hidden=!p,c.costTotal.textContent=o&&r?`${i}${d(t.total)}`:"—",c.costTotal.title=o?r?[`API value at ${s??"published"} rates`,`billed ${xt(t.billed?.total??0)}`,t.lowerBound?`${Math.round((t.coverage??0)*100)}% of these tokens have a published rate, so this is a lower bound${Array.isArray(t.unpriced)&&t.unpriced.length?` · no rate for ${t.unpriced.slice(0,3).map((E)=>E.model??E.provider??"an unknown model").join(", ")}${t.unpriced.length>3?` and ${t.unpriced.length-3} more`:""}`:""}`:"",t.drift?"the rate table disagrees with the recorded cost; open the rates line for both numbers":""].filter(Boolean).join(" · "):`no step has a published rate; billed ${xt(t.billed?.total??0)}`:t.tariff?"OpenCode’s recorded cost; the active side of the rate table is what the provider charges":"this session and its subagents, as OpenCode recorded it",c.costTurn.textContent=typeof t.lastTurn==="number"?`${t.turnLowerBound?"≥ ":""}${d(t.lastTurn)}`:"—",c.costTurn.title=(e.subagents?.loading??0)>0||(e.subagents?.partial??0)>0||e.historyPartial?"history is partial; the last turn can grow":n.steps>0?`${n.steps} step${n.steps===1?"":"s"} · ${Ie(n.tokens)} generated tokens${o?" · API value, not the bill":""}`:"",c.costModel.textContent=t.rates?.name||ft||t.rates?.model||"—",c.costModel.title=t.rates?`${t.rates.provider}/${t.rates.model}${t.rates.source?` · ${t.rates.source}`:""}`:ft||"";let f=typeof t.perMillion==="number"?`${Ki(t.perMillion)} / 1M`:"—";c.costRate.textContent=t.lowerBound&&typeof t.perMillion==="number"?`~${f}`:f,c.costRate.title=o?`API value divided by ${t.lowerBound?"the tokens that have a published rate":"the tokens in the priced steps"} · billed ${Ki(t.billed?.perMillion??0)} / 1M${e.stepsKnown&&e.steps?.length&&e.stepsKnown>e.steps.length?` · the record holds ${Ie(e.stepsKnown)} steps, ${Ie(e.steps.length)} kept`:""}`:"effective: this session’s cost divided by every token it processed";let g=!t.rates||!ft||t.rates.model===ft,M=Boolean(o&&t.rates&&t.rates.match!=="recovered"),b=t.tariff&&(M||g)&&(!ft||t.tariff.model===ft)?t.tariff:null,h=t.rates&&(M||g)?t.rates:null,A=e.stepsKnown??e.totals?.steps??0,L=(e.totals?.consumed??0)>0;if(!o){cl(t,h,b);return}if(A===0&&!L){let E=y("div","rate-source");E.textContent="waiting for the first step",c.costRates.replaceChildren(E),c.costRates.title="no step has finished yet; the first one brings this session’s rates";return}if(!h&&!b){let E=y("div","rate-source");E.textContent=u.length?"":"no published price",c.costRates.replaceChildren(E),c.costRates.title="this model has no published rate, and the meter does not guess one from a neighbour";return}if(t.priceNote==="free"&&h){let E=y("div","rate-source");E.textContent=`free · in ${Qe(0)} · out ${Qe(0)} · read ${Qe(0)} · write ${Qe(0)}`,c.costRates.replaceChildren(E),c.costRates.title=`${h.provider}/${h.model} is published at zero; these tokens would cost nothing at list price`;return}if(b?.tiers){let E=Boolean(b.peak),j=E?b.tiers.peak:b.tiers.offPeak,oe=E?b.tiers.offPeak:b.tiers.peak,Z=b.source==="recovered"?"billed rates":h?.source??"published card";c.costRates.replaceChildren(ji(),us(E?"peak now":"off-peak now",j,{active:!0,tier:E?"peak":"off-peak"}),us(E?"off-peak":"peak",oe,{active:!1,tier:E?"off-peak":"peak"}),zi({...t,rates:h??t.rates},Z)),c.costRates.title=`${Z} · ${b.provider==="opencode-go"?"OpenCode Go":b.provider} peak: ${b.window}; peak is ${b.multiplier}× off-peak. ${b.holidayYear?`Chinese public holidays are off-peak (${b.holidayYear} calendar${b.holidayStale?"; update it for the current year":""}). `:""}${b.source==="recovered"?"rates recovered from this session’s step costs":"rates from the published price card"}.${h?.checkedAt?` Snapshot ${h.checkedAt}${sa({rates:h})}.`:""}`;return}let ee=h.match==="recovered"?"billed":h.match==="override"?"manual":h.tier?`context >${Ie(h.tier.minContext)}`:"list",F=h.tier?.rates?{...h,...h.tier.rates}:h;c.costRates.replaceChildren(ji(),us(ee,F),zi(t,h.source)),c.costRates.title=ll(t,h.source)}function cl(e,t,n){if(n?.tiers){let o=Boolean(n.peak),r=o?n.tiers.peak:n.tiers.offPeak,i=o?n.tiers.offPeak:n.tiers.peak,s=(u,p,f,g)=>{let M=y("div","rate-row");return M.dataset.tier=f,M.dataset.active=g?"true":"false",M.append(y("span","rate-name",u),y("span","rate-num",Qe(p.input)),y("span","rate-num",Qe(p.output)),y("span","rate-num",Qe(p.cacheRead))),M},d=y("div","rate-row rate-head");d.append(y("span","rate-name","rates / 1M"),y("span","rate-num","in"),y("span","rate-num","out"),y("span","rate-num","cache")),c.costRates.replaceChildren(d,s(o?"peak now":"off-peak now",r,o?"peak":"off-peak",!0),s(o?"off-peak":"peak",i,o?"off-peak":"peak",!1)),c.costRates.title=`${n.provider==="opencode-go"?"OpenCode Go":n.provider} peak: ${n.window}; peak is ${n.multiplier}× off-peak. ${n.holidayYear?`Chinese public holidays are off-peak (${n.holidayYear} calendar${n.holidayStale?"; update it for the current year":""}). `:""}${n.source==="recovered"?"rates recovered from this session’s step costs":"rates from the published price card"}.`;return}c.costRates.replaceChildren(y("span","tier",t?`model rates / 1M · in ${Qe(t.input)} · out ${Qe(t.output)} · cache ${Qe(t.cacheRead)}`:e.ratesNote==="nonLinear"?"model rates / 1M · multiple rates; no schedule":"model rates / 1M · —")),c.costRates.title=t?`recovered from this session's own step costs for ${t.model}`:e.rates?`the rates recovered so far are for ${e.rates.model}, not the session's current ${ft}`:e.tariff?`the tariff shown so far is for ${e.tariff.model}, not the session's current ${ft}`:e.ratesNote==="nonLinear"?"the step costs do not fit one linear price; this provider may charge tiers or a cache-write fee, and the meter has no published schedule for it":e.ratesNote==="noCache"?"no cache-read tokens yet; the fit cannot separate the cache rate":"not enough differently shaped steps to recover the model’s input, output and cache rates"}var Ss="budget",Be={session:null,turn:null},qi=new Set,so=!0;function Ts(e){return typeof e==="number"&&Number.isFinite(e)&&e>0?e:null}function dl(e){return{session:Ts(e?.session),turn:Ts(e?.turn)}}function Yi(e){let t=String(e??"").trim().replace(/^\$/,"").trim();if(!t)return{value:null};let n=Number(t);return Ts(n)===null?{error:"a dollar amount above 0, like 5 or 0.50"}:{value:n}}function or(e){let t=e?.cost??{},n=t.mode==="api"?xt:Fn,o=typeof t.total==="number"?t.total:null,r=typeof t.lastTurn==="number"?t.lastTurn:null,i=Be.session!==null&&o!==null&&o>=Be.session,s=Be.turn!==null&&r!==null&&r>=Be.turn;if(c.costTotal.dataset.over=i?"true":"false",c.costTurn.dataset.over=s?"true":"false",i)c.costTotal.title=`${c.costTotal.title} · at or over your ${n(Be.session)} session budget`;if(s)c.costTurn.title=`${c.costTurn.title} · at or over your ${n(Be.turn)} turn budget`;let d=[],u=[];if(Be.session!==null){if(u.push(`session ${o===null?"—":n(o)} of ${n(Be.session)}`),o!==null)d.push(o/Be.session)}if(Be.turn!==null){if(u.push(`turn ${r===null?"—":n(r)} of ${n(Be.turn)}`),r!==null)d.push(r/Be.turn)}let p=c.budgetChip;if(!p.disabled)p.textContent=u.length===0?"Set budget":d.length?`Budget ${Math.round(Math.max(...d)*100)}%`:"Budget set",p.title=u.length?`${u.join(" · ")} · click to change`:"warn when this session or one turn passes a dollar amount";if(p.dataset.over=i||s?"true":"false",!e||!Nt)return;let f=[];if(i)f.push([`${Nt}|session|${Be.session}`,`this session reached your ${n(Be.session)} budget (${n(o)})`]);if(s)f.push([`${Nt}|turn|${e.turn?.startedAt??""}|${Be.turn}`,`this turn reached your ${n(Be.turn)} budget (${n(r)})`]);for(let[g,M]of f){if(qi.has(g))continue;if(qi.add(g),so)continue;Wt.toast({kind:"info",message:`Gauge: ${M}`}).catch((b)=>{console.warn("gauge: the budget toast was refused",b)})}so=!1}function Kt(e,t,n,o){let r=e.closest(".drawer");if(!n&&e.contains(document.activeElement))t?.focus();if(t?.setAttribute("aria-expanded",String(n)),r.inert===!n)return;if(e.hidden=!1,r.inert=!n,n)return;Promise.allSettled(r.getAnimations().map((i)=>i.finished)).then(()=>{if(!r.inert)return;e.hidden=!0,o?.()})}function ul(){let e=c.budgetForm,t={session:Be.session===null?"":String(Be.session),turn:Be.turn===null?"":String(Be.turn)},n=y("div","budget-fields"),o=y("div","budget-actions");e.replaceChildren(n,o);function r(f,g){let M=zr(n,{label:g,value:t[f],placeholder:"no limit",onChange:(F)=>{t[f]=F,ee()}}),b=n.lastElementChild,h=b.querySelector("input"),A=b.querySelector(".oc-sdk-field-note"),L=b.querySelector(".oc-sdk-field-label");h.name=f,h.inputMode="decimal",L.id=`budget-${f}-label`,A.id=`budget-${f}-error`,h.setAttribute("aria-labelledby",L.id);function ee(F){if(M.update({value:t[f],error:F}),F)h.setAttribute("aria-describedby",A.id);else h.removeAttribute("aria-describedby")}return ee}let i=r("session","Session, $"),s=r("turn","Turn, $"),d=(f)=>(f.session===null&&f.turn===null?Wt.storage.delete(Ss):Wt.storage.set(Ss,f)).then(()=>{if(Be=f,so=!0,aa(),Q)rr(Q);else or(null)}),u=()=>n.querySelector('[aria-invalid="true"]')?.focus(),p=(f)=>{i(`not saved: ${f?.message??f}`),u()};e.onsubmit=(f)=>{f.preventDefault();let g=Yi(t.session),M=Yi(t.turn);if(i(g.error),s(M.error),g.error||M.error)return u();d({session:g.value,turn:M.value}).catch(p)},Ft(o,{label:"Save",size:"xs",onClick:()=>{}}),o.querySelector("button").type="submit",Ft(o,{label:"Clear",size:"xs",variant:"ghost",onClick:()=>d({session:null,turn:null}).catch(p)}),Kt(e,c.budgetChip,!0)}function aa(){Kt(c.budgetForm,c.budgetChip,!1)}var ps=null,Ji="";function pl(e,t,n,o){let r=`${Math.round(t)}x${Math.round(n)}`;if(Ji===r&&ps)return ps;Ji=r;let i=[0.25,0.5,0.75].map((d)=>{let u=(Ze+(t-Ze)*d).toFixed(1);return`<line x1="${u}" y1="${o}" x2="${u}" y2="${n-o}" stroke="var(--g-tick)" stroke-dasharray="2 4" opacity="0.7" data-role="time-grid" />`}).join("");e.innerHTML=`<defs><linearGradient id="tm-live-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--g-write)" stop-opacity="0.30" /><stop offset="100%" stop-color="var(--g-write)" stop-opacity="0" /></linearGradient><linearGradient id="tm-live-seg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${t}" y2="0"></linearGradient></defs><g data-n="scale"></g>`+i+`<line data-n="baseline" x1="${Ze}" x2="${t}" y1="${n-o}" y2="${n-o}" stroke="var(--g-write)" stroke-width="1.6" opacity="0.45" /><path data-n="fill" fill="url(#tm-live-fill)" data-role="live-fill" /><path data-n="line" fill="none" stroke="url(#tm-live-seg)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" data-role="live-line" /><path data-n="prefill" fill="none" stroke="var(--g-read)" stroke-width="2" stroke-linecap="round" opacity="0.7"><title>Reading prompt</title></path><circle data-n="halo" r="7" fill="var(--g-write)" opacity="0.22" /><circle data-n="dot" r="2.6" fill="var(--g-write)" />`+["main-avg","main-peak","avg","peak"].map((d)=>{let u=d.startsWith("main");return`<line data-n="${d}" x1="${Ze}" x2="${t}" stroke="var(--g-ref, var(--oc-muted))" stroke-dasharray="${u?"1 4":"4 3"}" opacity="${u?0.4:0.55}" data-role="live-${d}" />`}).join("")+'<line data-n="cross" stroke="var(--oc-fg)" opacity="0.35" stroke-width="1" data-role="live-cross" /><circle data-n="cross-dot" r="3" fill="var(--oc-fg)" data-role="live-cross-dot" />';let s={};for(let d of e.querySelectorAll("[data-n]"))s[d.getAttribute("data-n")]=d;return s.seg=e.querySelector("#tm-live-seg"),ps=s,s}var ut=(e,t)=>{let n=t?"visible":"hidden";if(e.getAttribute("visibility")!==n)e.setAttribute("visibility",n)},zo=(e)=>{e.setAttribute("visibility","hidden"),e.removeAttribute("d")},fl=(e,t)=>{let n=t.toFixed(1);if(e.getAttribute("y1")!==n)e.setAttribute("y1",n),e.setAttribute("y2",n)};function la(e,t,n,o){return(e>100?gi(e,n-2*o):Si(e)).map((i)=>{let s=n-o-i.share*(n-2*o);return`<line x1="${Ze}" x2="${t}" y1="${s.toFixed(1)}" y2="${s.toFixed(1)}" stroke="var(--g-tick)" stroke-dasharray="2 4" /><text x="${Ze-7}" y="${s.toFixed(1)}" dominant-baseline="central" text-anchor="end" fill="var(--oc-muted)" font-size="10" data-role="grid-label">${i.label}</text>`}).join("")}function hl(e){if(e.turn?.peakStep!==void 0)return e.turn.peakStep;let t=e.turn?.startedAt;if(!t)return null;let n=null;for(let o of Array.isArray(e.steps)?e.steps:[])if(!o.aborted&&o.at>=t&&o.tps>(n?.tps??0))n=o;return n}function ml(e,t,n,o,r){let i=Number.isFinite(n)?Zt(o-n):"",s=r?` · ${Ie(r.tokens)} tok in ${pn(r.ms)}${r.sub?" · subagent":""}`:"";return`${e} ${Math.round(t)} tok/s${s}${i?` · ${i} ago`:""}`}function Qi(e,t){if(!e.dataset.label)e.dataset.label=e.textContent;e.textContent=t,clearTimeout(e.flashTimer),e.flashTimer=setTimeout(()=>{if(e.dataset.label)e.textContent=e.dataset.label},1200)}function _l(e){let t=e.totals??{},n=e.cost??{},o=[`**Gauge — ${er||e.session||"session"}**`,"","| | |","|---|---|",`| Session | ${er||e.session||"—"} |`,`| In | ${Ie(t.input)} |`,`| Out | ${Ie(t.output)} |`,`| Think | ${Ie(t.reasoning)} |`,`| Total out | ${Ie((t.output??0)+(t.reasoning??0))} |`,`| Cache | ${Ie(t.cacheRead)} |`,`| Cache hit | ${Qt(t.cacheHitRate??0,0)} |`,`| TTFT | ${pn(e.live?.ttftMs??0)||"—"} |`,`| Consumed | ${Ie(t.consumed??0)} |`];if(n.rates?.name)o.push(`| Model | ${n.rates.name} |`);if(n.mode==="api"&&typeof n.total==="number")o.push(`| At list price | ${n.lowerBound?"≥ ":""}$${n.total.toFixed(4)} |`);if(n.unpriced?.length)o.push(`| No published price | ${n.unpriced.map((r)=>r.model||r.provider||"unknown model").join(", ")} |`);if(e.historyPartial||(e.subagents?.partial??0)>0)o.push("| Note | history is partial |");if(o.push(`| At | ${ra()} |`),typeof n.billed?.total==="number")o.push(`| Billed | $${n.billed.total.toFixed(4)} |`);return o.join(`
`)}function ca(e,t){let n=Math.max(0,t-1);if(e.max!==String(n))e.max=String(n);if(e.disabled!==!t)e.disabled=!t;if(t&&document.activeElement===e)return e.valueAsNumber;if(e.valueAsNumber!==n)e.valueAsNumber=n;return null}function wt(e){if(!c.output.open)return;let t=c.live,n=Math.max(140,t.clientWidth||300),o=Math.max(110,t.clientHeight||110),r=8,i=`0 0 ${n} ${o}`;if(t.getAttribute("viewBox")!==i)t.setAttribute("viewBox",i);let s=pl(t,n,o,r),d=gt>300500&&Array.isArray(e.pointsWide)?e.pointsWide:gt>sn+500&&Array.isArray(e.pointsLong)?e.pointsLong:e.points,u=Array.isArray(d)?d:[],p=na(e),f=p-gt,g=Math.round(gt/1000),M=g>=3600?"1 h":g>=60?`${Math.round(g/60)} min`:`${g} s`;tn(c.liveRange,M),tn(c.axisFrom,g>=3600?"1 h ago":g>=120?`${Math.floor(g/60)} min ago`:`${g} s ago`);let b=Ct(e.recording,e.generatedAt);tn(c.axisTo,b?"ended":"now");let h=b?oa(b):"";if(c.axisTo.title!==h)c.axisTo.title=h;let A=u.filter((a)=>a.t>=f&&a.t<=p),L=A.reduce((a,_)=>Math.max(a,_.v),0),ee=e.rates??{},F=Number(ee.avg)||0,E=e.rates?.main??null,j=Number(E?.avg)||0,oe=Number(E?.peak)||0,Z=no==="turn"?hl(e):null,I=Z?.tps??(Number(ee.peak)||0),V=Z?.at??ee.peakAt,D=[];for(let a of A){let _=D[D.length-1],O=_===void 0?a.v:_+(a.v-_)*0.3;D.push(O)}let ie=A[A.length-1];if(ie&&ie.v===0&&D.length)D[D.length-1]=0;let z=0,R=null;for(let a=0;a<D.length;a+=1){if(D[a]<=z)continue;z=D[a],R=A[a].t}let v=Math.max(I,z),xe=z>I,me=xe?R:V,he=xe?"live peak":Z?"turn peak":"total peak",Oe=Mn(Math.max(v,F,j)),de=(a)=>Cn(a,Oe),P=(a)=>o-r-de(a)*(o-r*2),N=Oe!==Vi;Vi=Oe;let Me=sl(A.map((a,_)=>({t:a.t,v:de(D[_])})),performance.now(),Ae.matches||Boolean(b)||N),ae=(a)=>o-r-Me[a].v*(o-r*2),We=(a)=>Ze+(a.t-f)/gt*(n-Ze),fe=o-r;Ci(s.prefill,e.gauge?.bands,f,p,Ze,n,fe);let Y=[];for(let[a,_]of e.gauge?.bands??[]){let O=Math.max(f,a),K=Math.min(p,_);if(K>O)Y.push([We({t:O}),"read"],[We({t:K}),"write"])}let x=e.doing;if(x?.kind==="tool"||x?.kind==="compaction"){let a=Math.max(f,p-x.ms);if(p>a)Y.push([We({t:a}),x.kind==="tool"?"tool":"read"],[We({t:p}),"write"])}Y.sort((a,_)=>a[0]-_[0]);let W="write",q='<stop offset="0%" stop-color="var(--g-write)" />';for(let[a,_]of Y){if(_===W)continue;let O=Math.max(0,Math.min(100,a/n*100)).toFixed(2);q+=`<stop offset="${O}%" stop-color="var(--g-${W})" /><stop offset="${O}%" stop-color="var(--g-${_})" />`,W=_}if(s.seg&&s.seg.dataset.stops!==q)s.seg.dataset.stops=q,s.seg.innerHTML=q;let Se=x?.kind==="tool"||e.status==="tool"?"tool":e.gauge?.prompt||e.gauge?.reading?"read":e.gauge?.render&&e.status==="idle"?"render":"write";s.dot.style.fill=`var(--g-${Se})`,s.halo.style.fill=`var(--g-${Se})`;let Pe=v>0?`${Oe}|${n}|${o}`:"";if(s.scale.dataset.key!==Pe)s.scale.dataset.key=Pe,s.scale.innerHTML=Pe?la(Oe,n,o,r):"";let ve=Boolean(Ge),$e=ve&&j>0&&j<=Oe?P(j):null,_e=ve&&oe>0&&oe<=Oe?P(oe):null,le=v>0?P(v):null,Ke=F>0&&F<=Oe?P(F):null;for(let[a,_]of[[s.avg,Ke],[s.peak,le],[s["main-avg"],$e],[s["main-peak"],_e]])if(ut(a,_!==null),_!==null)fl(a,_);let je=no==="turn"?"turn":"session",Fe=[];if(v>0)Fe.push(`${je} peak ${Math.round(v)}`);if(F>0)Fe.push(`session avg ${Math.round(F)}`);tn(c.refLabels.session,Fe.join(" · ")),c.refLabels.session.hidden=Fe.length===0;let Re=[];if(oe>0)Re.push(`main peak ${Math.round(oe)}`);if(j>0)Re.push(`main avg ${Math.round(j)}`);tn(c.refLabels.main,ve?Re.join(" · "):""),c.refLabels.main.hidden=!ve||Re.length===0,c.liveRefs.hidden=c.refLabels.session.hidden&&c.refLabels.main.hidden;let Ce=null,ye=ca(c.liveCursor,A.length);if(ye!==null||gn!==null&&D.length>1){let a=ye??0;for(let _=1;ye===null&&_<A.length;_+=1)if(Math.abs(We(A[_])-gn)<Math.abs(We(A[a])-gn))a=_;Ce={x:We(A[a]),y:ae(a),value:A[a].v,at:A[a].t}}if(Ce){let a=s.cross;a.setAttribute("x1",Ce.x.toFixed(1)),a.setAttribute("x2",Ce.x.toFixed(1)),a.setAttribute("y1",String(r)),a.setAttribute("y2",fe.toFixed(1)),s["cross-dot"].setAttribute("cx",Ce.x.toFixed(1)),s["cross-dot"].setAttribute("cy",Ce.y.toFixed(1)),ut(a,!0),ut(s["cross-dot"],!0)}else ut(s.cross,!1),ut(s["cross-dot"],!1);if(D.length>1){let a=Me.map((ht,we)=>({x:We(A[we]),y:ae(we)})),_=bi(a),O=a[0],K=a[a.length-1],J=K.x<n?`${_} L ${n},${K.y.toFixed(1)}`:_,ge=`${J} L ${n},${fe.toFixed(1)} L ${O.x.toFixed(1)},${fe.toFixed(1)} Z`;if(s.line.getAttribute("d")!==J)s.line.setAttribute("d",J);if(s.fill.getAttribute("d")!==ge)s.fill.setAttribute("d",ge);s.dot.setAttribute("cx",String(n)),s.dot.setAttribute("cy",K.y.toFixed(1)),ut(s.line,!0),ut(s.fill,!0),ut(s.dot,!0),ut(s.baseline,!1)}else if(D.length===1)s.dot.setAttribute("cx",n.toFixed(1)),s.dot.setAttribute("cy",ae(0).toFixed(1)),ut(s.dot,!0),zo(s.line),zo(s.fill),ut(s.baseline,!1);else ut(s.dot,!1),zo(s.line),zo(s.fill),ut(s.baseline,!0);let G=io&&s.dot.getAttribute("visibility")==="visible";if(G)for(let a of["cx","cy"])s.halo.setAttribute(a,s.dot.getAttribute(a));ut(s.halo,G);let ue=(a)=>ye!==null||$n===null||a===null?1/0:Math.abs($n-a),De=ue(_e),l=ue(le);if(Math.min(De,l)<6){let a=De<l,_=a?oe:v,O=a?E?.peakAt:me,K=!a&&xe?null:!a&&Z?Z:(e.steps??[]).find((J)=>!J.aborted&&(!a||!J.sub)&&Math.abs(J.tps-_)<0.05&&(O==null||J.at===O));tn(c.peak,ml(a?"main peak":he,_,O,p,K))}else tn(c.peak,Ce?`${Math.round(Ce.value)} tok/s · ${Math.max(0,Math.round((p-Ce.at)/1000))} s ago`:L>0?`live peak ${Ie(L)} tok/s`:"");if(ye!==null&&c.liveCursor.getAttribute("aria-valuetext")!==c.peak.textContent)c.liveCursor.setAttribute("aria-valuetext",c.peak.textContent)}var tn=(e,t)=>{if(e.textContent!==t)e.textContent=t};function El(e){let t=`Step ${e.tps.toFixed(e.tps>=100?0:1)} tok/s${Number.isFinite(e.in)?` · in ${Ie(e.in)}`:""} · out ${Ie(e.tokens)} in ${pn(e.ms)}`,n=Qo(e.at);if(n)t+=` · ${n}`;if(e.cost>0)t+=` · ${Fn(e.cost)}`;if(e.sub)t+=" · subagent";return t}function Tn(){for(let e of Gn)e.cancel();Gn=[]}function gl(e){if(!e)return;let t=Bt[Vt.indexOf(e)];if(!t)return;let n=[...t.querySelectorAll("[data-segment]")];n.forEach((r,i)=>{let s=80+i/Math.max(1,n.length-1)*620;Gn.push(r.animate([{opacity:0},{opacity:1}],{delay:s,duration:94,fill:"backwards"}))});let o=t.querySelector(".thin-bar");if(o)Gn.push(o.animate([{transform:"scaleY(0)"},{transform:"scaleY(1)"}],{delay:80,duration:714,easing:"ease-out",fill:"backwards"}))}function Sl(e,t,n,o,r,i){let s=e.sub?"var(--g-step-sub)":"var(--g-step)",d=`x="${t.toFixed(2)}" width="${n.toFixed(2)}"`;if(n<3)return`<rect class="thin-bar" ${d} y="${(o-i).toFixed(1)}" height="${i.toFixed(1)}" fill="${s}" />`;let u=12,p=2,f=(r-p*(u-1))/u,g=[];for(let M=0;M<u;M+=1){let b=o-M*(f+p),h=Math.min(f,i-(o-b));if(g.push(`<rect ${d} y="${(b-f).toFixed(2)}" height="${f.toFixed(2)}" rx="1.5" fill="var(--g-tick)" fill-opacity="0.35" />`),h>0){let A=M>=9?"var(--g-hot)":s;g.push(`<rect data-segment ${d} y="${(b-h).toFixed(2)}" height="${h.toFixed(2)}" rx="1.5" fill="${A}" fill-opacity="${(0.86+0.14*M/u).toFixed(2)}" />`)}}return g.join("")}var Zi=(e,t,n)=>(e===n?1:0.9+0.1*e/Math.max(1,t-1)).toFixed(2);function Ot(e){let t=Array.isArray(e.steps)?e.steps:[],n=e.stepsKnown??t.length,o=Ge?t.filter((P)=>P.sub===Ge).length:n;if(c.stepsCount.textContent=`${o} step${o===1?"":"s"}${Ge?" · subagent":""}`,!c.history.open)return;let r=c.stepsChart,i=Math.max(140,r.clientWidth||300),s=Math.max(84,r.clientHeight||84),d=6;r.setAttribute("viewBox",`0 0 ${i} ${s}`);let u=t.filter((P)=>P.tps&&P.tps>0&&!P.aborted).filter((P)=>!Ge||P.sub===Ge);if(Rt>=u.length)Rt=0;let p=Math.max(0,u.length-vt);Tt=Tt===0?u.length:Math.min(u.length,Tt+p),vt=u.length;let f=Math.min(u.length,Math.max(1,Math.round(Tt))),g=f>=u.length?0:f,M=Math.max(0,u.length-f);_t=Math.min(M,Math.max(0,_t));let b=u.length-Math.round(_t),h=Math.max(0,b-f),A=u.slice(h,b);c.stepRange.disabled=u.length<=Jo,c.stepRange.hidden=c.stepRange.disabled,c.stepRange.textContent=g?`${g} shown`:"All steps";let L=`${Ge??""}|${h}|${b}|${n}`;if(Ge)c.stepsCount.title="showing one subagent's steps";else c.stepsCount.title=(e.subagents?.loading??0)>0||(e.subagents?.partial??0)>0||e.historyPartial?"history is partial; the count is a lower bound":g?_t>0?`zoomed in: ${g} of ${t.length} steps drawn, ending ${Math.round(_t)} back`:`zoomed in: the last ${g} of ${t.length} steps are drawn`:n>t.length?`the last ${t.length} steps are drawn`:"every step the meter keeps";if(Et!==null&&Et>=A.length)Et=null;let ee=ca(c.stepCursor,A.length),F=ee??Et,E=g===ls&&L===oo&&i===cs&&s===ds;if(A.length===0){if(c.stepsSummary.textContent="",c.stepsAxis.hidden=!0,c.stepsHover.hidden=!0,c.stepsHover.textContent="",Vt=[],Pn=0,Bt=[],dt=null,Et=null,E&&jo===null)return;jo=null,ls=g,oo=L,cs=i,ds=s,Un=null;let P=Ge?"no rated steps for this subagent yet":t.length>0||n>0?"no rated steps yet":"no finished steps yet";r.innerHTML=`<text x="${(i/2).toFixed(1)}" y="${(s/2).toFixed(1)}" text-anchor="middle" fill="var(--oc-muted)" font-size="11">${P}</text>`;return}c.stepsAxis.hidden=!1;let j=A[0]?.at??e.stepsFrom;c.stepsStart.textContent=j?`start ${Qo(j)}`:"",c.stepsStart.title="the first step on the chart";let oe=A.at(-1)?.at??null,Z=_t===0,I=Ct(e.recording,e.generatedAt);c.stepsNow.textContent=Z&&!I?`now ${Qo(Date.now())}`:`last ${Qo(oe)}`,c.stepsNow.title=Z&&!I?"the current time":"the newest step on the chart";let V=A.reduce((P,N)=>P+N.tokens,0),D=A.reduce((P,N)=>P+N.ms,0),ie=D>0?V/D*1000:0,z=A.reduce((P,N)=>Math.max(P,N.tps),0),R=Mn(z),v=(i-Ze)/A.length,xe=A.length>40?1:4,me=Math.min(24,Math.max(Math.min(1,v),v-xe)),he=[];if(z>0)he.push(`peak ${Math.round(z)}`);if(ie>0)he.push(`avg ${Math.round(ie)}`);if(c.stepsSummary.textContent=he.join(" · "),F===null)c.stepsHover.hidden=!0,c.stepsHover.textContent="",c.stepsStart.hidden=!1,c.stepsNow.hidden=!1;else{if(c.stepsHover.hidden=!1,tn(c.stepsHover,El(A[F])),ee!==null&&c.stepCursor.getAttribute("aria-valuetext")!==c.stepsHover.textContent)c.stepCursor.setAttribute("aria-valuetext",c.stepsHover.textContent);c.stepsStart.hidden=!0,c.stepsNow.hidden=!0}let Oe=E&&ie===jo&&A.length===Vt.length&&A.every((P,N)=>P.tps===Vt[N].tps&&P.sub===Vt[N].sub);if(Vt=A,Pn=v,Oe&&F===Un)return;if(Oe&&Bt.length===A.length){let P=(N)=>{let Me=Bt[N];if(!Me)return;if(Me.setAttribute("opacity",Zi(N,Bt.length,F)),N===F)Me.setAttribute("data-role","step-hover");else Me.removeAttribute("data-role")};if(Un!==null)P(Un);if(F===null)dt?.remove(),dt=null;else{if(P(F),!dt)dt=document.createElementNS("http://www.w3.org/2000/svg","rect"),dt.setAttribute("y","0"),dt.setAttribute("height",String(s)),dt.setAttribute("fill","var(--oc-fg)"),dt.setAttribute("opacity","0.08"),dt.setAttribute("data-role","step-hover-col"),r.insertBefore(dt,Bt[0]??null);dt.setAttribute("x",(Ze+F*v).toFixed(1)),dt.setAttribute("width",v.toFixed(1))}Un=F;return}jo=ie,ls=g,oo=L,cs=i,ds=s,Un=F;let de=[la(R,i,s,d)];if(F!==null)de.push(`<rect x="${(Ze+F*v).toFixed(1)}" y="0" width="${v.toFixed(1)}" height="${s}" fill="var(--oc-fg)" opacity="0.08" data-role="step-hover-col" />`);if(A.forEach((P,N)=>{let Me=s-2*d,ae=Math.max(1.5,Cn(P.tps,R)*Me),We=Ze+N*v+(v-me)/2,fe=N===F?' data-role="step-hover"':"";de.push(`<g data-bar="step" opacity="${Zi(N,A.length,F)}"${fe}>${Sl(P,We,me,s-d,Me,ae)}</g>`)}),ie>0){let P=s-d-Cn(ie,R)*(s-d*2);de.push(`<line data-role="step-avg" x1="${Ze}" y1="${P.toFixed(1)}" x2="${i}" y2="${P.toFixed(1)}" stroke="var(--g-ref, var(--oc-muted))" stroke-width="1" stroke-dasharray="4 3" opacity="0.6" />`)}if(z>0){let P=s-d-Cn(z,R)*(s-d*2);de.push(`<line data-role="step-peak" x1="${Ze}" y1="${P.toFixed(1)}" x2="${i}" y2="${P.toFixed(1)}" stroke="var(--g-ref, var(--oc-muted))" stroke-width="1" stroke-dasharray="4 3" opacity="0.6" />`)}r.innerHTML=de.join(""),Bt=[...r.querySelectorAll('[data-bar="step"]')],dt=r.querySelector('rect[data-role="step-hover-col"]')}var Tl={tool:"tool","waiting-permission":"permission","waiting-question":"question"};function bl(e){if(e.status==="streaming")return e.tps>=1?`${Math.round(e.tps)} tok/s`:"thinking";return Tl[e.status]??""}var _n=new Map;function da(e){let t=Array.isArray(e?.models)?e.models:[];if(t.length<2){c.models.hidden=!0;return}c.models.hidden=!1,c.modelsMeta.textContent=`${t.length} models`;let n=[];for(let o of t){let r=y("div","model-row"),i=y("span","model-name",o.name||o.model||"model");i.title=`${o.provider}/${o.model}`;let s=y("span","model-value",`$${(o.apiValue??0).toFixed(2)}`),d=y("span","model-meta"),u=o.drift?` · drift ${(o.drift*100).toFixed(1)}%`:"";d.textContent=`${Ie(o.consumed??0)} tok · billed ${Fn(o.billed??0)}${u}`,r.append(i,s,d),n.push(r)}c.modelsList.replaceChildren(...n)}function bs(e,t=0){let n=Array.isArray(e)?e:[];if(!Ut||n.length===0){if(!Ut&&c.subsDetail.hidden)c.subsDetailList.replaceChildren(),c.subsDetailMeta.textContent="",En="";return}c.subsDetail.hidden=!1,c.subsDetailMeta.textContent=`${Math.max(n.length,t)} in this tree`;let o=n.map((u)=>`${u.id}:${u.steps}:${u.lastAt}:${u.cost}:${u.status}:${u.consumed}`).join("|");if(o===En)return;En=o;let r=Date.now(),i=[],s=c.subsDetailList.contains(document.activeElement)?document.activeElement.dataset.member:null,d=null;for(let u of n){let p=y("div","sub-detail");if(p.dataset.member=u.id,Ge===u.id)p.dataset.selected="true";if(p.setAttribute("role","button"),p.tabIndex=0,p.setAttribute("aria-pressed",Ge===u.id?"true":"false"),s===u.id)d=p;let f=()=>{if(Ge=Ge===u.id?null:u.id,Ge)c.history.open=!0;if(c.subsToggle.dataset.filtered=String(Boolean(Ge)),En="",Q)bs(Q.subagents?.members??[]),Ot(Q)};p.addEventListener("click",f),p.addEventListener("keydown",(F)=>{if(F.key!=="Enter"&&F.key!==" ")return;F.preventDefault(),f()});let g=y("div","sub-detail-head"),M=y("i","dot");M.dataset.state=Zr(u.status);let b=y("span","sub-detail-title",u.title||u.id||"subagent");b.title=u.title||u.id||"";let h=u.lastAt?Zt(r-u.lastAt):"",A=y("span","sub-detail-when",!u.lastAt?"never":h?`${h} ago`:"just now");g.append(M,b,A);let L=y("div","sub-detail-stats"),ee=u.steps>0?` · ${u.steps} step${u.steps===1?"":"s"}`:"";L.textContent=`${Ie(u.consumed??0)} tokens · ${u.cost>0?Fn(u.cost):"$0"} billed · avg ${Math.round(u.avgTps??0)} tok/s · peak ${Math.round(u.peakTps??0)} tok/s${ee}`,p.append(g,L),i.push(p)}c.subsDetailList.replaceChildren(...i),d?.focus()}function ua(e,t,n){if(c.legend.hidden=n===0,e.length===0){Kt(c.subsBlock,null,!1,()=>{c.subsList.replaceChildren(),_n.clear()});return}let o=c.subsBlock.hidden;Kt(c.subsBlock,null,!0),c.subsMeta.textContent=t<n?`${t} running · ${n} total`:`${t} running`;let r=e.slice(0,6),i=new Set(r.map((u)=>u.id));for(let[u,p]of _n){if(i.has(u))continue;Kt(p.node,null,!1,()=>{if(p.slot.remove(),_n.get(u)===p)_n.delete(u)})}let s=null;for(let u of r){let p=_n.get(u.id);if(!p){let g=y("div","drawer"),M=y("div"),b=y("div","sub-row");b.dataset.sub=u.id;let h=y("i","dot"),A=y("span","sub-title"),L=y("span","sub-rate");if(b.append(h,A,L),M.append(b),g.append(M),p={dot:h,node:b,rate:L,title:A,slot:g},_n.set(u.id,p),o)g.classList.add("initial")}else Kt(p.node,null,!0);p.dot.dataset.state=Zr(u.status),p.title.textContent=u.title||"subagent",p.title.title=u.title||u.id||"",p.rate.textContent=bl(u);let f=s?s.nextElementSibling:c.subsList.firstElementChild;while(f?.inert)f=f.nextElementSibling;if(f!==p.slot)c.subsList.insertBefore(p.slot,f);s=p.slot}let d=t>r.length?`+${t-r.length} more`:"";if(d){if(!c.subsMore)c.subsMore=y("div","sub-more");c.subsMore.textContent=d,c.subsList.append(c.subsMore)}else if(c.subsMore?.parentNode)c.subsMore.remove()}function pa(){if(Zo?.dispose(),Zo=null,Sn)Sn.textContent=""}function tr(e,t,n,o){if(Zo)return;Zo=e==="empty"?qr(Sn,{title:n,body:o}):Yr(Sn,{tone:t,title:n,body:o})}function Al(e){if(!eo&&e>Ln)St=sn;if(!to&&!It&&e>nn){if(Rt=0,_t>0)_t=0,oo=""}if(Ut&&e>Es&&!c.subsDetail.matches(":hover")&&!c.subsDetail.contains(document.activeElement))Ut=!1,En="",Kt(c.subsDetail,c.subsToggle,!1)}function on(){if(Dn!==null||!Q||c.app.hidden||document.hidden)return;let e=c.output.open&&(gt!==St||io&&!Ae.matches),t=c.history.open&&Math.abs(Tt-(Rt||vt))>0.5;if(!e&&!t){ro=0;return}Dn=requestAnimationFrame(xl)}function xl(e){if(Dn=null,!Q||c.app.hidden||document.hidden)return;let t=ro?Math.min(200,e-ro):16;ro=e;let n=Ae.matches?1:1-Math.exp(-t/rl);if(c.output.open&&gt!==St){if(gt+=(St-gt)*n,Math.abs(St-gt)<40)gt=St;wt(Q)}else if(c.output.open&&io&&!Ae.matches)wt(Q);let o=Rt||vt;if(c.history.open&&Math.abs(Tt-o)>0.5){if(Tt+=(o-Tt)*n,Math.abs(Tt-o)<0.5)Tt=o;Ot(Q)}on()}function Ol(){if(Ae.matches)return;if([...c.app.querySelectorAll(".rail-section:not([hidden]), .foot")].forEach((t,n)=>{fn(t,{delay:120+n*90,distance:12,duration:700})}),c.output.open)c.live.parentElement.animate([{clipPath:"inset(-8px 100% -8px 0)"},{clipPath:"inset(-8px -8px -8px 0)"}],{duration:1100,delay:220,easing:Go,fill:"backwards"});let e=Math.min(34,520/Math.max(1,Bt.length));Bt.forEach((t,n)=>{Gn.push(t.animate([{transform:"scaleY(0)"},{transform:"scaleY(1)"}],{duration:620,delay:360+n*e,easing:Go,fill:"backwards"}))})}function rr(e){if(!c)return;if(e.ok===!1){c.app.hidden=!0,Tn(),tr("banner","warning","Gauge cannot read this session",e.error||"OpenCode access is not available.");return}pa(),c.app.hidden=!1;let t=c.face.render(e);if(!ft&&e.cost?.rates?.model)ft=e.cost.rates.model;c.model.textContent=e.gauge?.chatModel?.name||ft;let n=(e.live?.charsPerSecond??0)<5,o=Bo(e.stream),r=e.subagents??{count:0,running:0,loading:0,streaming:0,tool:0,active:[]},i=Array.isArray(r.active)?r.active:[],s=r.running??i.length,d=r.loading??0,u=r.partial??0,p=Boolean(e.historyPartial),f=e.gauge?.reading??null,g=e.doing??null,M=e.status==="streaming"&&!(e.live?.tps>0)?Ht.en.thinking:gs[e.status];if(c.statusLabel.textContent=o||(g?Jn(g,Ht.en):null)||(f||e.gauge?.prompt&&n?"reading":M??gs.idle),!o&&!g&&e.turn?.active&&e.turn.startedAt){let V=Zt(na(e)-e.turn.startedAt);if(V)c.statusLabel.textContent+=` · ${V}`}c.statusLabel.classList.toggle("long-status",c.statusLabel.textContent.length>23),io=!o&&e.status==="streaming"&&!n,c.tpsSub.textContent=e.status==="streaming"?n?e.live?.subagent?"a subagent is thinking · nothing streamed in the last 3 s":"thinking · nothing streamed in the last 3 s":e.live?.subagent?`${r.streaming>1?`${r.streaming} subagents are`:"a subagent is"} writing`:"rate over the last 3 s":e.status==="tool"?e.live?.subagent?"a subagent is running a tool · the model is not streaming":"a tool is running · the model is not streaming":e.status==="waiting-permission"?"paused on a permission request":e.status==="waiting-question"?"paused on a question":e.loading?"reading this session’s history":"";let b=Array.isArray(r.members)?r.members:[];if(Ge&&!b.some((V)=>V.id===Ge))Ge=null;Al(performance.now()),wt(e),Ot(e),on(),ua(i,s,r.count??0),c.app.removeAttribute("data-still");let h=Math.max(b.length,r.count??0);if(c.subsToggle.hidden=h===0,!b.length&&Ut)Ut=!1,Kt(c.subsDetail,c.subsToggle,!1);c.subsToggle.textContent=`${h} subagent${h===1?"":"s"}`,c.subsToggle.dataset.filtered=Ge?"true":"false",c.subsToggle.title=Ge?"the step chart is filtered to one subagent; open the list to change it":"every subagent session in this tree",bs(b,r.count??0);let A=e.live?.lastStep,L=e.gauge?.lastTurn,ee=L?.tokensPerSecond,F=e.status!=="idle"||Boolean(e.doing)||Boolean(e.gauge?.reading)||Boolean(e.turn?.active);if(Number.isFinite(ee)&&ee>0){let V=`${ee>=100?ee.toFixed(0):ee.toFixed(1)} tok/s avg`;c.lastRate.textContent=F?`Last reply ${V}`:V,c.lastRest.textContent=F?Number.isFinite(L.tokens)?` · ${Ie(L.tokens)} tok`:"":typeof e.cost?.lastTurn==="number"?` · ${e.cost.turnLowerBound?"≥ ":""}${Fn(e.cost.lastTurn)} at list`:""}else c.lastRate.textContent="",c.lastRest.textContent=A?`last step ${pn(A.ms)}${Number.isFinite(A.tps)&&A.tps>0?"":" · too short to rate"}`:"no finished step yet";if(zn(Zn,e,Boolean(mn)&&!Ae.matches&&!document.hidden),!Wi&&!document.hidden){if(Wi=!0,!Ct(e.recording,e.generatedAt))Ol()}if(t&&mn&&!Ae.matches&&!document.hidden){if(Tn(),c.history.open){let V=e.steps?.findLast((D)=>D.tps>0&&!D.aborted&&D.at>mn.stepAt&&D.at>=(e.turn?.startedAt??0)&&(!Ge||D.sub===Ge));gl(V)}if(c.grid.closest("details").open){let V=0;for(let[D,ie]of Zn){if(ie.value.firstChild.textContent===mn.values.get(D))continue;Gn.push(ie.value.animate([{color:"var(--g-land-ink)"},{color:"var(--oc-fg)"}],{delay:160+V++*40,duration:900,easing:"ease-out"}))}}}if(!qn(e)||!mn)mn={stepAt:e.steps?.at(-1)?.at??0,values:new Map([...Zn].map(([V,D])=>[V,D.value.firstChild.textContent]))};if(f)c.tpsSub.textContent="reading · no output yet";else if(e.gauge?.prompt&&n)c.tpsSub.textContent="reading · no output yet";else if(o)c.tpsSub.textContent="live rate unavailable";c.sessionCount.textContent=`${Ie(e.totals?.consumed)} tokens`,c.costSummary.textContent=Number.isFinite(e.cost?.billed?.total)?`${xt(e.cost.billed.total)} billed`:"",ia(e),da(e.cost),or(e);let E=e.totals??{},oe=e.status==="streaming"||e.status==="tool"||e.status==="waiting-permission"||e.status==="waiting-question"?"live":E.source==="history"?"from history":"";c.source.textContent=oe;let Z=e.recording??null,I=!Array.isArray(e.points)||e.points.length===0;c.foot.textContent=e.error?`cannot read history: ${e.error}`:Z?.error?`unable to save graph: ${Z.error}`:d>0?`reading ${d} subagent histor${d===1?"y":"ies"}`:u>0?`${u} subagent histor${u===1?"y is":"ies are"} partial`:p?"history is partial":Z?.state==="unrecorded"&&e.status==="idle"&&I?"no live recording yet · the next turn records automatically":e.stream?.state==="open"?"live from OpenCode events":e.stream?.state==="retrying"?"events reconnecting":e.stream?.state==="off"?"totals update each turn · live rate unavailable":"connecting to OpenCode events"}function vl(e){c.app.hidden=!0,Tn();let t=e instanceof H?e.code:"",n=e instanceof Error?e.message:String(e);if(t==="NO_SERVICE"||t==="NOT_GRANTED"||t==="SERVICE_FAILED"||t==="DISABLED"){tr("banner","warning","The token service is not running",t==="SERVICE_FAILED"?`The local service stopped: ${n}`:"Open Settings → Extensions → Gauge and allow the local service, then reopen this panel.");return}tr("banner","error","Gauge could not read the session",n)}var nr=0,rn=0;function fa(){if(rn+=1,Yo=!1,qo)clearTimeout(qo);qo=null}function Rl(){if(fa(),!Nt)return;let e=rn,t=async()=>{if(e!==rn||document.hidden)return;if(await ha(),e!==rn||!Nt)return;let n=nr>0?Math.min(5000,250*2**Math.min(4,nr)):Mi(Q);qo=setTimeout(()=>void t(),n)};t()}async function ha(){if(!Nt||Yo||document.hidden)return;let e=Nt,t=rn;Yo=!0;try{let n=await Wt.serviceRequest({method:"GET",path:"/state",query:{session:e,steps:String(_s),model:ea}});if(t!==rn)return;let o=JSON.parse(n.body);if(Array.isArray(o.steps))ms=o.steps,_s=o.stepsSeq;else o.steps=ms;o.points=In(o),o.pointsWide=o.seriesWide?In(o,"seriesWide"):null,o.pointsLong=o.seriesLong?In(o,"seriesLong"):null,Q=o,ta=performance.now(),nr=0,rr(o)}catch(n){if(t!==rn)return;nr+=1,vl(n)}finally{if(t===rn)Yo=!1}}Wt.onReady((e)=>{if(Dr(e,document.documentElement),document.documentElement.dataset.pointer=e.device?.pointer??"",document.documentElement.dataset.device=e.device?.formFactor??"",!hs){hs=!0,document.head.append(y("style","",Xo)),c=il(),Zn=Do(c.grid);for(let[i,s]of[[c.liveCursor,wt],[c.stepCursor,Ot]]){let d=()=>{if(Q)s(Q)};i.addEventListener("focus",d),i.addEventListener("input",d),i.addEventListener("blur",()=>{i.removeAttribute("aria-valuetext"),d()})}c.output.addEventListener("toggle",()=>{if(Q)wt(Q);on()}),c.history.addEventListener("toggle",()=>{if(Q)Ot(Q);on()});let t=new ResizeObserver(()=>{if(Q)wt(Q),Ot(Q)});t.observe(c.live),t.observe(c.stepsChart);let n=(i)=>{let s=c.live.getScreenCTM();if(!s)return;let d=new DOMPoint(i.clientX,i.clientY).matrixTransform(s.inverse());if(gn=d.x>=Ze?d.x:null,$n=d.y,Q)wt(Q)};c.live.addEventListener("pointermove",(i)=>{if(i.pointerType!=="touch")n(i)}),c.live.addEventListener("click",n),c.liveRange.addEventListener("click",()=>{St=St<300000?300000:St<as?as:sn,Ln=1/0,gn=$n=null,on()}),c.stepRange.addEventListener("click",()=>{if(Rt=Rt?0:Math.min(Jo,vt),_t=0,Et=null,nn=1/0,Q)Ot(Q);on()}),c.live.addEventListener("wheel",(i)=>{if(!Q)return;i.preventDefault(),eo=!0;let s=i.deltaY>0?Bi:1/Bi;St=Math.min(as,Math.max(sn,St*s)),Ln=performance.now()+hn(),on()},{passive:!1}),c.live.addEventListener("pointerenter",(i)=>{if(i.pointerType!=="touch")eo=!0}),c.live.addEventListener("pointerleave",(i)=>{if(i.pointerType==="touch")return;if(eo=!1,Ln!==1/0)Ln=performance.now()+hn();if(gn=$n=null,Q)wt(Q)}),c.stepsChart.addEventListener("wheel",(i)=>{if(!Q)return;i.preventDefault(),to=!0;let s=Math.min(Jo,vt||Jo),d=Rt>0?Rt:vt||s,u=i.deltaY<0?Math.max(s,d*0.8):Math.min(vt||s,d*1.25);Rt=u>=(vt||s)-0.5?0:u,nn=performance.now()+hn(),on()},{passive:!1}),c.stepsChart.addEventListener("pointerenter",(i)=>{if(i.pointerType!=="touch")to=!0}),c.stepsChart.addEventListener("pointerleave",(i)=>{if(i.pointerType==="touch")return;if(to=!1,nn!==1/0)nn=performance.now()+hn()}),c.subsDetail.addEventListener("focusin",()=>{Es=performance.now()+hn()}),c.subsToggle.addEventListener("click",()=>{if(Ut=!Ut,En="",Es=performance.now()+hn(),Q)bs(Q.subagents?.members??[]);Kt(c.subsDetail,c.subsToggle,Ut)}),c.footCopy.addEventListener("click",async()=>{if(!Q)return;let i=_l(Q);try{if(typeof Wt.writeClipboard==="function")await Wt.writeClipboard(i);else await navigator.clipboard.writeText(i);Qi(c.footCopy,"Copied")}catch(s){c.footCopy.title=String(s?.message??s),Qi(c.footCopy,"Copy failed")}}),c.budgetChip.setAttribute("aria-expanded","false"),Wt.storage.get(Ss).then((i)=>{if(Be=dl(i),so=!0,c.budgetChip.disabled=!1,Q)rr(Q);else or(null)}).catch((i)=>{c.budgetChip.title=`budget unavailable: ${i?.message??i}`,console.warn("gauge: could not read the budget",i)}),c.budgetChip.addEventListener("click",()=>{if(c.budgetChip.getAttribute("aria-expanded")!=="true")ul();else aa()}),c.footCeiling.addEventListener("click",()=>{if(no=no==="session"?"turn":"session",c.footCeiling.textContent=no==="turn"?"Turn peak":"Tree peak",Q)wt(Q)});let o=(i)=>{if(Vt.length===0||!(Pn>0))return;let s=i.clientX-c.stepsChart.getBoundingClientRect().left,d=s<Ze?null:Math.min(Vt.length-1,Math.floor((s-Ze)/Pn));if(d===Et)return;if(Et=d,Q)Ot(Q)};c.stepsChart.addEventListener("pointerleave",(i)=>{if(i.pointerType==="touch")return;if(Et===null)return;if(Et=null,Q)Ot(Q)}),c.stepsChart.addEventListener("pointerdown",(i)=>{if(!Q||Vt.length===0||!(Pn>0))return;It={pan:_t,x:i.clientX,slot:Pn},o(i),c.stepsChart.setPointerCapture?.(i.pointerId)}),c.stepsChart.addEventListener("pointermove",(i)=>{let s=It?i.clientX-It.x:0;if(!It||Tt>=vt||Math.abs(s)<5){if(i.pointerType!=="touch")o(i);return}let d=s/It.slot;_t=Math.max(0,It.pan+d),Et=null,Ot(Q)});let r=()=>{if(!It)return;if(It=null,nn!==1/0)nn=performance.now()+hn()};if(c.stepsChart.addEventListener("pointerup",r),c.stepsChart.addEventListener("pointercancel",r),c.footClock){let i=Intl.DateTimeFormat().resolvedOptions().timeZone;c.footClock.title=i?`your time · ${i}`:"your time";let s=()=>{if(c&&!document.hidden)c.footClock.textContent=ra()};s(),setInterval(s,1000)}}c.app.dataset.surface=e.surface,Tn(),c.face.configure(e)});Wt.onSession((e)=>{if(!hs)return;let t=e?.model;ea=typeof t==="string"?t:"",er=typeof e?.title==="string"?e.title:"",ft=typeof t==="string"?t.replace(/^.*\//,""):typeof t?.name==="string"?t.name:"";let n=e?.id??null;if(n===Nt&&(n||Sn.childNodes.length))return;c.face.reset(),Tn();for(let o of c.app.getAnimations({subtree:!0}))o.cancel();mn=null,c.app.setAttribute("data-still","");for(let o of c.app.querySelectorAll(".rail-section"))o.open=Boolean(n)&&(o.hasAttribute("data-default-open")||c.app.dataset.surface==="page"&&o.matches(".cost"));if(c.model.textContent=ft,c.model.title=er,io=!1,c.lastRate.textContent="",c.lastRest.textContent="no finished step yet",ms=[],_s=-1,gt=sn,St=sn,Rt=0,Tt=0,vt=0,_t=0,It=null,Ge=null,Ut=!1,En="",c.subsDetail.hidden=!0,c.subsDetail.closest(".drawer").inert=!0,c.subsToggle.setAttribute("aria-expanded","false"),c.subsDetailList.replaceChildren(),c.subsDetailMeta.textContent="",c.subsToggle.hidden=!0,_n.clear(),c.subsList.replaceChildren(),c.subsBlock.hidden=!0,c.subsBlock.closest(".drawer").inert=!0,oo="",Et=null,eo=to=!1,Ln=nn=0,gn=null,$n=null,Nt=n,Q=null,pa(),zn(Zn,{}),c.sessionCount.textContent="",c.costSummary.textContent="",ia({}),da({}),so=!0,or(null),c.statusLabel.textContent=gs.idle,c.tpsSub.textContent="",ua([],0,0),Ot({steps:[],stepsKnown:0}),wt({points:[],rates:{avg:0,peak:0}}),c.source.textContent="",c.foot.textContent="",!Nt){c.app.style.display="none",fa(),tr("empty","neutral","No session open","Open a chat and this panel follows it.");return}c.app.style.display="",Rl()});document.addEventListener("visibilitychange",()=>{if(document.hidden){if(Dn!==null)cancelAnimationFrame(Dn);Dn=null,ro=0,Tn()}else ha()});Vo.addEventListener("change",(e)=>{if(e.matches&&c){Tn();for(let t of c.app.getAnimations({subtree:!0}))t.cancel()}if(Q)rr(Q)});})();
