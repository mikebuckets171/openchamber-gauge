(()=>{var L="openchamber.sdk",P=1;var dn=`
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
`;function un(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let o=new WeakMap;e.addEventListener("scroll",(n)=>{let l=n.target===e?t:n.target;if(!(l instanceof Element))return;if(!l.hasAttribute("data-oc-scrolling"))l.setAttribute("data-oc-scrolling","");let r=o.get(l);if(r!==void 0)clearTimeout(r);o.set(l,setTimeout(()=>{o.delete(l),l.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var di=`(${un.toString()})(document);`;var pn=128,_n=65536;var Eo=128;var ho=65536;var fn=8000,En=192000,hn=120000;var ks=(e)=>{let t=[],o=0,n=0;return{push:(l)=>{t.push(l),n+=l.length;while(n-o>e&&t.length>1){let r=t.shift();n-=r?.length??0,o=0}},pull:(l)=>{let r=0;while(r<l.length&&t.length>0){let d=t[0],u=Math.min(l.length-r,d.length-o);if(l.set(d.subarray(o,o+u),r),r+=u,o+=u,o>=d.length)t.shift(),n-=d.length,o=0}l.fill(0,r)},clear:()=>{t.length=0,o=0,n=0},get size(){return n-o}}};var ws=/^[a-z][a-z0-9-]{0,39}$/;var Ms=(e)=>Object(e)===e&&!Array.isArray(e),mn=(e,t)=>Object.keys(e).every((o)=>t.includes(o)),Cs=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Is=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Us=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let o of e){if(!Ms(o)||!ws.test(o.id)||!Cs(o.label))return!1;if(o.disabled!==void 0&&o.disabled!==!0&&o.disabled!==!1)return!1;if(t.has(o.id))return!1;if(t.add(o.id),o.kind==="button"){if(!mn(o,["kind","id","label","disabled"]))return!1;continue}if(o.kind!=="select"||!mn(o,["kind","id","label","value","options","disabled"]))return!1;if(!Is(o.value)||!Array.isArray(o.options)||o.options.length<1||o.options.length>16)return!1;let n=new Set;for(let l of o.options){if(!Ms(l)||!mn(l,["value","label"])||!Is(l.value)||!Cs(l.label)||n.has(l.value))return!1;n.add(l.value)}if(!n.has(o.value))return!1}return!0};var Ns=["{id}","{segment}","{segments+}"];var la=new Set(Ns);var Ls=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var _a=new Set(Ls);var mo=20000000,So=256;var Sn=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,$s=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let o=0;o<e.bytes.byteLength;o+=1)if(e.bytes[o]!==t.bytes[o])return!1;return!0};var Ps=/^[A-Za-z0-9_-]{1,80}$/;var Ds=["left","right","top","bottom"];var Gs=(e,t=0,o={remaining:16000})=>{if(--o.remaining<0||t>=32)return!1;if(e===null)return!0;let n=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let l of n)if(!Gs(l,t+1,o))return!1;return!0},Tn=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(Tn);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(Tn)}return String(e)===e||Number.isFinite(e)},gn=(e)=>{try{if(String(e.id)!==e.id||!Ps.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Ds.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Gs(e.data)||!Tn(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Hs=/^[0-9a-f]{7,64}$/i,Fs=(e)=>Hs.test(e),An=255,Xs=(e,t,o)=>({openCommit:(n)=>Fs(n)?e({channel:L,v:P,type:"open-commit",id:t(),payload:{sha:n}}):o("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:n})=>{let l=n.trim();if(!l||l.length>An)return o(`Base must contain 1 to ${An} characters.`);return e({channel:L,v:P,type:"open-walkthrough",id:t(),payload:{base:l}})}});var On=2000;var Bs=["file","directory","other","missing"],xn=(e)=>Boolean(e&&"sessionId"in e),Rn=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var To=500,go=32000,Ws=16000,Ks=128,zs=200,js=2000,qs=16000,Ys=80,Js=200,Qs=16000;var Zs=2000;var vn=20000,Ao=1024,bo=2000000;var Oo=64000,xo=8000,yn=4000;var kn=960000;var er=999,tr=1e4,Zt=500,or=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],nr=["stopped","starting","ready","failed"],_i=new Set(or),sr=(e)=>_i.has(e),rr=(e)=>e&&sr(e)?e:"HOST_REJECTED",Dt=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(Dt);if(Object(e)===e)return Object.values(e).every(Dt);return!1},ir=(e)=>Dt(e)&&JSON.stringify(e).length<=Qs,Vs=(e)=>e?.trim().slice(0,Js)??"",Gt=(e)=>{let t=e.id.trim().slice(0,Ks),o=e.title.trim().slice(0,zs),n=e.url.trim().slice(0,js),l=e.text?.trim().slice(0,qs),r=e.author?.trim().slice(0,Ys),d=e.kind==="pull"?"pull":"issue",u={providerId:e.providerId.trim(),id:t,title:o||t,url:n,kind:d};if(l)u.text=l;if(r)u.author=r;if(d==="pull"){let i=Vs(e.branches?.head),p=Vs(e.branches?.base);if(i&&p)u.branches={head:i,base:p}}if(ir(e.data))u.data=e.data;return u},Mn=(e)=>{let t=Gt(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},Cn=(e)=>{let t={text:e.text.trim().slice(0,Ws)};if(e.send)t.send=!0;return t},In=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(er,Math.max(0,Math.round(e)))},wn=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(tr,Math.max(0,Math.ceil(e)))};var Ht=(e)=>e.length>0&&e.length<=Ao&&!e.includes("\x00")&&!e.includes("\\");var Ro=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>Zs)return!1;return!e.split("/").some((o)=>o==="."||o==="..")},fi=new Set(nr),Un=(e)=>Boolean(e&&"status"in e&&fi.has(String(e.status))&&!("body"in e)),vo=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Nn=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Ln=(e)=>Boolean(e&&"written"in e&&e.written===!0),$n=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Ei=new Set(Bs),Pn=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Ei.has(String(e.kind))&&Number.isFinite(e.size)),Dn=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),hi=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),mi=(e)=>Object(e)===e?e:null,bn=(e)=>String(e)===e&&e.length>0,Si=(e)=>{if(!bn(e.id))return null;if(e.ok===!0){let t={channel:L,v:P,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&bn(e.error))return{channel:L,v:P,type:"result",id:e.id,ok:!1,error:e.error,code:rr(bn(e.code)?e.code:void 0)};return null},Gn=(e)=>{let t=mi(e);if(!t||t.channel!==L||t.v!==P)return null;if(t.type==="result")return Si(t);if(!hi.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var ar=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),Ti=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class v extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var cr=()=>Promise.reject(new v("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),yo=()=>Promise.reject(new v("BAD_PATH",`File path must be 1 to ${Ao} characters without NUL or backslash.`)),ko=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new v("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},C=(e)=>(e.value+=1,`oc-${e.value}`),Hn=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new v("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let o=e.acceptSource??((s)=>s===t.parent),n=e.requestTimeoutMs??vn,l=new Set,r=new Set,d=new Set,u=new Set,i=new Set,p=new Set,f=new Set,b=new Set,h=new Set,y=new Set,S=new Set,D=new Set,w=[],ae=null,W=null,I=new Set,X=new Set,le=null,m=null,ne=!1,j=new Map,te=new Map,Z=new Map,se=!1,x={value:0},E=null,k=null,re=!1,ee=!1,he=null,F=null,ye=(s)=>{if(!s)return null;return{sessionId:s.id,phase:s.busy?"started":"completed"}},V=(s)=>{t.parent.postMessage(s,"*")},we=()=>{if(se||t.parent===t||D.size===0||E?.features?.lateGenerateResults!==!0)return;V({channel:L,v:P,type:"generate-late-listen"})},M=(s,a)=>{for(let R of s)try{R(a)}catch(O){console.error(O)}},be=(s)=>{if(!(s instanceof MessageEvent))return;if(!o(s.source))return;let a=Gn(s.data);if(!a)return;if(a.type==="workspace"){let O=te.get(a.payload.subscriptionId);if(O)M([O],a.payload.snapshot);return}if(a.type==="shells"){let O=Z.get(a.payload.subscriptionId);if(O)M([O],a.payload.snapshot);return}if(a.type==="microphone-audio"){F?.queue.push(a.payload.samples);return}if(a.type==="microphone-ended"){let O=F;if(!O)return;F=null,O.release(),M(O.endedListeners,a.payload.reason);return}if(a.type==="ready"){if(E=a.payload,k=ye(a.payload.session),M(l,a.payload),M(r,a.payload.directory),M(d,a.payload.session),k)M(u,k);if(M(i,a.payload.connection),M(p,a.payload.settings),M(f,a.payload.item),a.payload.block)M(b,a.payload.block);we();return}if(a.type==="service-event"){M(h,a.payload);return}if(a.type==="generate-late"){if(D.size===0)w.push(a.payload);else M(D,a.payload);return}if(a.type==="directory"){if(E)E={...E,directory:a.payload.directory};M(r,a.payload.directory);return}if(a.type==="session"){if(E)E={...E,session:a.payload.session};if(!a.payload.session)k=null;else if(k?.sessionId!==a.payload.session.id)k=ye(a.payload.session);M(d,a.payload.session);return}if(a.type==="session-lifecycle"){k=a.payload,M(u,a.payload);return}if(a.type==="connection"){if(E)E={...E,connection:a.payload.connection};M(i,a.payload.connection);return}if(a.type==="settings"){if(E)E={...E,settings:a.payload.settings};M(p,a.payload.settings);return}if(a.type==="item"){if(E)E={...E,item:a.payload.item};M(f,a.payload.item);return}if(a.type==="status-control-event"){M(y,a.payload);return}if(a.type==="popover-closed"){M(S,a.payload);return}if(a.type==="action"){let O=(z)=>{if(!se)V({channel:L,v:P,type:"action-result",id:a.id,payload:z})},K=W;if(!K){O({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>K(a.payload)).then(()=>O({ok:!0}),(z)=>{let ie=(z instanceof Error?z.message:String(z)).trim();O({ok:!1,error:(ie||"Action failed.").slice(0,Zt)})});return}if(a.type==="file-open"){let O=a.payload;if(m&&$s(m,O))return;m=O,M(I,a.payload);return}if(a.type==="file-saved"){M(X,a.payload.version);return}if(a.type==="file-snapshot"){let O=(ie)=>{if(!se)V({channel:L,v:P,type:"file-snapshot-result",id:a.id,payload:ie})},K=(ie)=>O({error:(ie.trim()||"Could not read the edited file.").slice(0,Zt)}),z=le;if(!z){K("This extension does not edit files.");return}Promise.resolve().then(()=>z(a.payload.purpose)).then((ie)=>{if(Sn(ie)>mo){K(`The file is over ${mo} ${"bytes"in ie?"bytes":"characters"}.`);return}if(ie.version.length>So){K(`The snapshot version is over ${So} characters.`);return}O({snapshot:"bytes"in ie?{bytes:ie.bytes,version:ie.version}:{content:ie.content,version:ie.version}})},(ie)=>K(ie instanceof Error?ie.message:String(ie)));return}if(a.type==="resolve"){let O=(z)=>{V({channel:L,v:P,type:"resolve-result",id:a.id,payload:z})},K=ae;if(!K){O({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>K(a.payload)).then((z)=>O({item:z?Gt(z):null}),(z)=>{let ie=(z instanceof Error?z.message:String(z)).trim();O({error:(ie||"Command failed.").slice(0,Zt)})});return}let R=j.get(a.id);if(!R)return;if(clearTimeout(R.timer),j.delete(a.id),a.ok){R.resolve(a.payload);return}R.reject(new v(a.code,a.error))};t.addEventListener("message",be),V({channel:L,v:P,type:"hello"});let de=(s,a=n)=>{if(se||t.parent===t)return Promise.reject(new v("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((R,O)=>{let K=setTimeout(()=>{j.delete(s.id),O(new v("HOST_TIMEOUT","Host did not answer in time."))},a);j.set(s.id,{resolve:R,reject:O,timer:K}),V(s)})},J=(s)=>de(s).then(()=>{return}),G={channel:L,v:P},Oe=(s)=>{if(!se&&t.parent!==t)V(s)},Pe=()=>Oe({...G,type:"file-save"}),Qe=()=>{if(!se&&t.parent!==t)V({...G,type:"microphone-close",id:C(x)})},ke=async()=>{if(F)throw new v("HOST_REJECTED","The microphone is already open in this frame.");if(E?.features?.microphone!==!0)throw new v("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let s=globalThis.AudioContext;if(typeof s!=="function")throw new v("UNSUPPORTED","This frame has no Web Audio.");let a=new s;if(a.sampleRate<fn||a.sampleRate>En)throw a.close().catch(()=>{return}),new v("UNSUPPORTED",`Audio at ${a.sampleRate} Hz is not supported.`);let R=a.state==="suspended"?a.resume().catch(()=>{return}):void 0,O=ks(Math.round(a.sampleRate/4)),K=a.createScriptProcessor(1024,1,1);K.onaudioprocess=(Ce)=>O.pull(Ce.outputBuffer.getChannelData(0));let z=a.createMediaStreamDestination();K.connect(z);let ie=new Set,mt={queue:O,endedListeners:ie,release:()=>{K.onaudioprocess=null,K.disconnect(),O.clear();for(let Ce of z.stream.getTracks())Ce.stop();a.close().catch(()=>{return})}};F=mt;try{let Ce=await de({...G,type:"microphone-open",id:C(x),payload:{sampleRate:a.sampleRate}},hn);if(!Ce||!("opened"in Ce)||Ce.opened!==!0)throw new v("HOST_REJECTED","Host did not open the microphone.");if(await R,F!==mt)throw new v("DISCONNECTED","The microphone closed while it was opening.")}catch(Ce){if(F===mt)F=null;throw mt.release(),Qe(),Ce}return{stream:z.stream,close:()=>{if(F!==mt)return;F=null,mt.release(),Qe()},onEnded:(Ce)=>(ie.add(Ce),()=>{ie.delete(Ce)})}},A=(s)=>{if(!ar(s)||!Ti(s))return;s.preventDefault(),Pe()},Q=(s)=>{if(!ar(s)||s.key!=="Escape"||E?.surface!=="popover"||!E.popover)return;s.preventDefault(),_o(E.popover.id,"escape").catch(()=>{return})},Me=()=>{let s=E?.surface==="popover"?E.popover:void 0;if(!s)return;let a=re||ee;if(he===a)return;he=a,fo(s.id,a).catch(()=>{return})},xe=()=>{if(E?.surface!=="popover"||re)return;re=!0,Me()},Be=(s)=>{if(E?.surface!=="popover"||s.relatedTarget!==null||!re)return;re=!1,Me()},Et=()=>{if(E?.surface!=="popover"||ee)return;ee=!0,Me()},yt=()=>{if(E?.surface!=="popover"||!ee)return;ee=!1,Me()},Ue=(s,a=1024)=>{if(!s.trim()||s.length>a)throw new v("HOST_REJECTED",`Identity must contain 1 to ${a} characters.`)},ht=async(s)=>{if(s.kind!=="projects")Ue(s.projectId);let a=await de({...G,type:"workspace-read",id:C(x),payload:s});if(!a||!("kind"in a)||!("state"in a)||a.kind!==s.kind)throw new v("HOST_REJECTED","Host did not return workspace data.");return a},Yt=async(s,a)=>{if(s.kind!=="projects")Ue(s.projectId);let R=C(x);te.set(R,a);try{await J({...G,type:"workspace-subscribe",id:C(x),payload:{subscriptionId:R,query:s}})}catch(O){if(te.delete(R),!se)V({...G,type:"workspace-unsubscribe",id:C(x),payload:{subscriptionId:R}});throw O}return()=>{if(!te.delete(R)||se)return;V({...G,type:"workspace-unsubscribe",id:C(x),payload:{subscriptionId:R}})}},nn=async(s,a)=>{if(s.kind==="session")Ue(s.sessionId);if(s.kind==="project")Ue(s.projectId);let R=C(x);Z.set(R,a);try{await J({...G,type:"shells-subscribe",id:C(x),payload:{subscriptionId:R,scope:s}})}catch(O){if(Z.delete(R),!se)V({...G,type:"shells-unsubscribe",id:C(x),payload:{subscriptionId:R}});throw O}return()=>{if(!Z.delete(R)||se)return;V({...G,type:"shells-unsubscribe",id:C(x),payload:{subscriptionId:R}})}},Lt=async(s)=>{if("key"in s&&(s.key.length===0||s.key.length>pn))throw new v("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(s.op==="set"&&!Dt(s.value))throw new v("HOST_REJECTED","Storage values must be JSON.");if(s.op==="set"&&new TextEncoder().encode(JSON.stringify(s.value)).length>_n)throw new v("HOST_REJECTED","Storage value exceeds 64 KiB.");if(s.scope==="device"&&E?.features?.deviceStorage!==!0)throw new v("UNSUPPORTED","This host does not support device storage.");let a=await de({...G,type:"storage",id:C(x),payload:s});if(!a||!("storage"in a)||a.op!==s.op)throw new v("HOST_REJECTED","Host did not return storage data.");return a},_o=(s,a)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===s)?Promise.reject(new v("UNSUPPORTED","This host does not support popovers.")):J({...G,type:"popover-close",id:C(x),payload:a?{id:s,reason:a}:{id:s}}),fo=(s,a)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===s)?Promise.reject(new v("UNSUPPORTED","This host does not support popovers.")):J({...G,type:"popover-anchor",id:C(x),payload:{id:s,active:a}});return t.addEventListener("keydown",Q,!0),t.addEventListener("pointerover",xe),t.addEventListener("pointermove",xe),t.addEventListener("pointerout",Be),t.addEventListener("focus",Et),t.addEventListener("blur",yt),{onAction:(s)=>(W=s,()=>{if(W===s)W=null}),listProjects:async()=>{let s=await ht({kind:"projects"});if(s.kind!=="projects")throw new v("HOST_REJECTED","Expected projects.");return s},listWorktrees:async(s)=>{let a=await ht({kind:"worktrees",projectId:s});if(a.kind!=="worktrees")throw new v("HOST_REJECTED","Expected worktrees.");return a},listSessions:async(s)=>{let a=await ht({kind:"sessions",projectId:s});if(a.kind!=="sessions")throw new v("HOST_REJECTED","Expected sessions.");return a},onProjects:(s)=>Yt({kind:"projects"},(a)=>{if(a.kind==="projects")s(a)}),onWorktrees:(s,a)=>Yt({kind:"worktrees",projectId:s},(R)=>{if(R.kind==="worktrees")a(R)}),onSessions:(s,a)=>Yt({kind:"sessions",projectId:s},(R)=>{if(R.kind==="sessions")a(R)}),onRunningShells:(s,a)=>nn(s,a),readShellOutput:async(s,a)=>{Ue(s,Eo);let R=a?.cursor;if(R!==void 0&&(!Number.isInteger(R)||R<0))throw new v("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let O=a?.tailBytes;if(O!==void 0&&(!Number.isInteger(O)||O<1||O>ho))throw new v("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${ho}.`);let z=await de({...G,type:"shell-output",id:C(x),payload:{shellId:s,cursor:R,tailBytes:O}});if(!z||typeof z.output!=="string"||!Number.isFinite(z.cursor))throw new v("HOST_REJECTED","Host did not return shell output.");return z},stopShell:async(s)=>{if(Ue(s,Eo),(await de({...G,type:"shell-stop",id:C(x),payload:{shellId:s}}))?.stopped!==!0)throw new v("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(s)=>{Ue(s),await J({...G,type:"open-session",id:C(x),payload:{sessionId:s}})},storage:{get:async(s,a)=>{let R=ko(a),O={op:"get",key:s};if(R)O.scope=R;let K=await Lt(O);return K.op==="get"&&K.found?K.value:void 0},set:async(s,a,R)=>{let O=ko(R),K={op:"set",key:s,value:a};if(O)K.scope=O;await Lt(K)},delete:async(s,a)=>{let R=ko(a),O={op:"delete",key:s};if(R)O.scope=R;await Lt(O)},keys:async(s)=>{let a=ko(s),R={op:"keys"};if(a)R.scope=a;let O=await Lt(R);if(O.op!=="keys")throw new v("HOST_REJECTED","Expected storage keys.");return O.keys}},onReady:(s)=>{if(l.add(s),E)s(E);return()=>{l.delete(s)}},onDirectory:(s)=>{if(r.add(s),E)s(E.directory);return()=>{r.delete(s)}},onSession:(s)=>{if(d.add(s),E)s(E.session);return()=>{d.delete(s)}},onSessionLifecycle:(s)=>{if(u.add(s),k)s(k);return()=>{u.delete(s)}},onConnection:(s)=>{if(i.add(s),E)s(E.connection);return()=>{i.delete(s)}},onSettings:(s)=>{if(p.add(s),E)s(E.settings);return()=>{p.delete(s)}},onItem:(s)=>{if(f.add(s),E)s(E.item);return()=>{f.delete(s)}},onBlock:(s)=>{if(b.add(s),E?.block)s(E.block);return()=>{b.delete(s)}},onServiceEvent:(s)=>(h.add(s),()=>{h.delete(s)}),onStatusControl:(s)=>(y.add(s),()=>{y.delete(s)}),onPopoverClosed:(s)=>(S.add(s),()=>{S.delete(s)}),setStatusControls:(s)=>{if(E?.features?.statusControls!==!0)return Promise.reject(new v("UNSUPPORTED","This host does not support status controls."));if(!Us(s))return Promise.reject(new v("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return J({...G,type:"status-controls",id:C(x),payload:{controls:s}})},openPopover:(s)=>{if(E?.features?.popovers!==!0)return Promise.reject(new v("UNSUPPORTED","This host does not support popovers."));if(!gn(s))return Promise.reject(new v("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return J({...G,type:"popover-open",id:C(x),payload:s})},closePopover:_o,setPopoverAnchorActive:fo,onResolve:(s)=>(ae=s,()=>{if(ae===s)ae=null}),toast:(s)=>{let a=s.message.trim();if(!a||a.length>To)return Promise.reject(new v("HOST_REJECTED",`Toast message must contain 1 to ${To} characters.`));if(s.copy&&s.copy!==!0&&(!s.copy.text.length||s.copy.text.length>go))return Promise.reject(new v("HOST_REJECTED",`Toast copy text must contain 1 to ${go} characters.`));return J({channel:L,v:P,type:"toast",id:C(x),payload:{...s,message:a}})},openUrl:(s)=>J({channel:L,v:P,type:"open-url",id:C(x),payload:{url:s}}),...Xs(J,()=>C(x),(s)=>Promise.reject(new v("HOST_REJECTED",s))),answerBlock:(s)=>J({channel:L,v:P,type:"block-answer",id:C(x),payload:{text:s.trim().slice(0,On)}}),openSurface:(s)=>J({channel:L,v:P,type:"open-surface",id:C(x),payload:{surfaceId:s}}),writeClipboard:(s)=>J({channel:L,v:P,type:"clipboard-write",id:C(x),payload:{text:s}}),compose:(s)=>J({channel:L,v:P,type:"compose",id:C(x),payload:s}),attach:(s)=>J({channel:L,v:P,type:"attach",id:C(x),payload:Gt(s)}),startSession:async(s)=>{if(s.projectId!==void 0)Ue(s.projectId);let a=s.worktree;if(a&&a!==!0)if(a.kind==="existing")Ue(a.directory);else{if(a.name!==void 0)Ue(a.name,200);if(a.baseBranch!==void 0)Ue(a.baseBranch,200)}let R=await de({channel:L,v:P,type:"start-session",id:C(x),payload:Mn(s)},e.requestTimeoutMs??180000);if(!xn(R))throw new v("HOST_REJECTED","Host did not return a session.");return R},prompt:(s)=>de({channel:L,v:P,type:"prompt",id:C(x),payload:Cn(s)}).then((a)=>{if(!Rn(a))throw new v("HOST_REJECTED","Host did not return a prompt result.");return a}),sessionLink:(s)=>J({channel:L,v:P,type:"session-link",id:C(x),payload:Gt(s)}),close:()=>J({channel:L,v:P,type:"close",id:C(x)}),oauthStart:()=>J({channel:L,v:P,type:"oauth-start",id:C(x)}),oauthDisconnect:()=>J({channel:L,v:P,type:"oauth-disconnect",id:C(x)}),request:(s)=>(Ro(s.path)?de({channel:L,v:P,type:"request",id:C(x),payload:s}):cr()).then((a)=>{if(!vo(a))throw new v("HOST_REJECTED","Host request result was empty.");return a}),serviceRequest:(s)=>(Ro(s.path)?de({channel:L,v:P,type:"service-request",id:C(x),payload:s}):cr()).then((a)=>{if(!vo(a))throw new v("HOST_REJECTED","Host service request result was empty.");return a}),serviceStatus:()=>de({channel:L,v:P,type:"service-status",id:C(x)}).then((s)=>{if(!Un(s))throw new v("HOST_REJECTED","Host did not return service status.");return s}),readFile:(s)=>(Ht(s)?de({channel:L,v:P,type:"file-read",id:C(x),payload:{path:s}}):yo()).then((a)=>{if(!Nn(a))throw new v("HOST_REJECTED","Host did not return file content.");return a}),writeFile:(s,a)=>{if(!Ht(s))return yo();if(a.length>bo)return Promise.reject(new v("FILE_TOO_LARGE",`Content is over ${bo} characters.`));return de({channel:L,v:P,type:"file-write",id:C(x),payload:{path:s,content:a}}).then((R)=>{if(!Ln(R))throw new v("HOST_REJECTED","Host did not confirm the write.");return R})},listDir:(s)=>(Ht(s)?de({channel:L,v:P,type:"file-list",id:C(x),payload:{path:s}}):yo()).then((a)=>{if(!$n(a))throw new v("HOST_REJECTED","Host did not return directory entries.");return a}),stat:(s)=>(Ht(s)?de({channel:L,v:P,type:"file-stat",id:C(x),payload:{path:s}}):yo()).then((a)=>{if(!Pn(a))throw new v("HOST_REJECTED","Host did not return file status.");return a}),generate:(s)=>{let a=s.prompt.trim(),R=s.system?.trim();if(a.length===0||a.length>Oo)return Promise.reject(new v("HOST_REJECTED",`Prompt must be 1 to ${Oo} characters.`));if(R!==void 0&&(R.length===0||R.length>xo))return Promise.reject(new v("HOST_REJECTED",`System prompt must be 1 to ${xo} characters.`));let O=s.maxOutputTokens===void 0?void 0:Math.min(yn,Math.max(1,Math.floor(s.maxOutputTokens)));if(O!==void 0&&!Number.isFinite(O))return Promise.reject(new v("HOST_REJECTED","maxOutputTokens must be a number."));let K={prompt:a};if(R!==void 0)K.system=R;if(O!==void 0)K.maxOutputTokens=O;return de({channel:L,v:P,type:"generate",id:C(x),payload:K},e.requestTimeoutMs??kn).then((z)=>{if(!Dn(z))throw new v("HOST_REJECTED","Host did not return generated text.");return z})},onLateGenerateResult:(s)=>{D.add(s);for(let a of w.splice(0))M([s],a);return we(),()=>{D.delete(s)}},openMicrophone:ke,setBadge:(s)=>J({channel:L,v:P,type:"badge",id:C(x),payload:{count:In(s)}}),setHeight:(s)=>J({channel:L,v:P,type:"resize",id:C(x),payload:{height:wn(s)}}),onFileOpen:(s)=>{if(I.add(s),!ne)ne=!0,t.addEventListener("keydown",A,!0);if(m)s(m);return()=>{I.delete(s)}},onFileSnapshot:(s)=>(le=s,()=>{if(le===s)le=null}),onFileSaved:(s)=>(X.add(s),()=>{X.delete(s)}),reportFileChange:(s)=>Oe({...G,type:"file-change",payload:{dirty:s.dirty,edited:s.edited}}),requestFileSave:Pe,reportFileUnsupported:()=>Oe({...G,type:"file-unsupported"}),dispose:()=>{for(let s of te.keys())V({...G,type:"workspace-unsubscribe",id:C(x),payload:{subscriptionId:s}});te.clear();for(let s of Z.keys())V({...G,type:"shells-unsubscribe",id:C(x),payload:{subscriptionId:s}});if(Z.clear(),F)Qe(),F.release(),F=null;if(se=!0,ae=null,W=null,le=null,I.clear(),X.clear(),ne)t.removeEventListener("keydown",A,!0);t.removeEventListener("message",be),t.removeEventListener("keydown",Q,!0),t.removeEventListener("pointerover",xe),t.removeEventListener("pointermove",xe),t.removeEventListener("pointerout",Be),t.removeEventListener("focus",Et),t.removeEventListener("blur",yt);for(let s of j.values())clearTimeout(s.timer),s.reject(new v("HOST_UNAVAILABLE","Host client was disposed."));j.clear(),l.clear(),r.clear(),d.clear(),u.clear(),i.clear(),p.clear(),f.clear(),b.clear(),h.clear(),y.clear(),S.clear(),D.clear(),w.length=0}}};var lr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Ua=new Set(lr);var dr=["none","agent","user"];var La=new Set(dr);var gi=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Ai=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],ur=(e,t)=>{t.style.colorScheme=e.mode;for(let[o,n]of gi)t.style.setProperty(o,e.tokens[n]);for(let[o,n,l]of Ai){let r=e.tokens[l]??"";t.style.setProperty(o,r),t.style.setProperty(n,r)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},Fn=(e,t)=>{if(ur(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var bi={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},ce=(e,t)=>`var(--${e}, var(--oc-${bi[e]}, ${t}))`,at=ce("surface-background","transparent"),Co=ce("surface-elevated","transparent"),Ft=ce("surface-elevated-foreground","inherit"),He=ce("surface-foreground","inherit"),pe=ce("surface-muted-foreground","gray"),Oi=ce("surface-muted","transparent"),Mt=ce("interactive-border","currentColor"),Ne=ce("interactive-hover","transparent"),Ct=ce("interactive-active","transparent"),Xn=ce("interactive-selection","transparent"),Vn=ce("interactive-selection-foreground","inherit"),it=ce("primary","currentColor"),Bn=ce("primary-text","inherit"),Wn=ce("error-text","inherit"),xi=ce("font-sans","inherit"),Kn=ce("font-mono","monospace"),Er=ce("radius","9px"),zn=`calc(${Er} - 2px)`,pr=`calc(${Er} - 4px)`,_e=(e,t,o="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${o})`,_r=`background-image: linear-gradient(${Ne}, ${Ne});`,jn=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,qn="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",fr="box-shadow: var(--oc-sdk-lit);",Yn=`inset 0 0.5px 0 0 ${_e(He,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Ri=`
:root {
  --oc-sdk-edge: ${_e(He,16)};
  --oc-sdk-field-bg: ${Co};
  --oc-sdk-raised-bg: ${at};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${_e(He,14)};
  --oc-sdk-field-bg: ${_e(at,50,Co)};
  --oc-sdk-raised-bg: ${Co};
  --oc-sdk-field-lift: ${Yn};
  --oc-sdk-raised-lift: ${Yn};
  --oc-sdk-lit: ${Yn};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Mo=(e)=>{let t=ce(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${ce(`${e}-text`,"inherit")}; }`},_=(e)=>`calc(${e}rem / 14)`,vi=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${_(8)}; height: ${_(32)}; padding: 0 ${_(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${_(6)}; height: ${_(28)}; padding: 0 ${_(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${_(4)}; height: ${_(24)}; padding: 0 ${_(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${_(14)}; height: ${_(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${_(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${_(32)}; padding: 0 ${_(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${_(8)} ${_(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${_(34)}; padding-right: ${_(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${_(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${_(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${_(24)}; height: ${_(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${_(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${_(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${_(28)}; padding: 0 ${_(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${_(2)}; min-width: ${_(160)}; max-width: calc(100vw - ${_(16)}); max-height: min(${_(320)}, calc(100vh - ${_(16)})); overflow: auto; padding: ${_(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${_(2)} ${_(2)} ${_(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${_(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${_(8)}; width: 100%; padding: ${_(6)} ${_(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${_(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${_(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${_(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${_(14)}; height: ${_(14)}; margin-top: ${_(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${_(36)}; height: ${_(20)}; --oc-sdk-thumb-travel: ${_(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${_(2)}; left: ${_(2)}; width: ${_(16)}; height: ${_(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${_(2)}; padding: ${_(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${_(6)}; height: ${_(28)}; padding: 0 ${_(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${_(1)} ${_(6)}; font-size: ${_(11)}; font-weight: 500; line-height: ${_(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${_(8)}; width: 100%; padding: ${_(6)} ${_(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${_(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${_(16)} ${_(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${_(4)}; padding: ${_(40)} ${_(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${_(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${_(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${_(16)}; height: ${_(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${_(12)}; height: ${_(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${_(12)}; padding: ${_(8)} ${_(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${_(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${_(8)}; width: 100%; margin: ${_(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${_(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${_(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${_(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${_(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${_(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${_(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${_(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${_(36)}; height: ${_(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${_(44)}; }
  .oc-sdk-check { min-height: ${_(36)}; padding: ${_(8)} 0; }
}
`,hr=`${Ri}
.oc-sdk { color: ${He}; font-family: ${xi}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${_r} }
.oc-sdk-mono { font-family: ${Kn}; }
.oc-sdk-muted { color: ${pe}; }
${Mo("success")}${Mo("warning")}${Mo("error")}${Mo("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${it}; --oc-sdk-tone-text: ${Bn}; }

.oc-sdk-btn { border-radius: ${zn}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${pr}; }
.oc-sdk-btn[data-variant="default"] { color: ${Bn}; background: ${_e(it,10,at)}; border-color: ${_e(it,12)}; ${fr} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${_e(it,16,at)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${_e(it,22,at)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Oi}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${Ne}, ${Ne}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${Ct}, ${Ct}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Ft}; ${qn} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${Ne}, ${Ne}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${Ct}, ${Ct}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${Ne}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${Ct}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${ce("status-error","red")}; color: ${Wn}; background: ${_e("var(--oc-sdk-tone)",7,at)}; border-color: ${_e("var(--oc-sdk-tone)",12)}; ${fr} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${_e("var(--oc-sdk-tone)",9,at)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${_e("var(--oc-sdk-tone)",11,at)}; box-shadow: none; }

.oc-sdk-field-note { color: ${pe}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Wn}; }
.oc-sdk-input { border-radius: ${zn}; background: var(--oc-sdk-field-bg); color: ${Ft}; ${jn("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${pe}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${Ne}, ${Ne}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${jn(_e(He,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${jn(ce("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Kn}; }

.oc-sdk-search-icon { color: ${pe}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${it}; }
.oc-sdk-search-clear { border-radius: ${pr}; color: ${pe}; }
.oc-sdk-search-clear:hover { background: ${Ne}; color: ${He}; }

.oc-sdk-trigger { border-radius: ${zn}; background: var(--oc-sdk-raised-bg); color: ${Ft}; ${qn} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${Ne}, ${Ne}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${Ct}, ${Ct}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${pe}; }
.oc-sdk-trigger-chevron { color: ${pe}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${Ft}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Co}; background-clip: padding-box; color: ${Ft}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${Ne}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Xn}; color: ${Vn}; }
.oc-sdk-option-check { color: ${He}; }
.oc-sdk-option[data-destructive="true"] { color: ${Wn}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${_e(ce("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${pe}; }
.oc-sdk-popup-empty { color: ${pe}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Mt}; border-radius: 4px; color: ${He}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${_e(He,60,Mt)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Mt}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${at}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${it}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${_r} }
.oc-sdk-check-desc { color: ${pe}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${_e(He,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${pe}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${He}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Vn}; background: ${Xn}; border-color: ${Mt}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Ft}; background: var(--oc-sdk-raised-bg); ${qn} }
.oc-sdk-tab-count { color: ${pe}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${_e(He,6)}; color: ${pe}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${_e("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${Ne}; }
.oc-sdk-row[aria-selected="true"] { background: ${Xn}; color: ${Vn}; }
.oc-sdk-row-lead { font-family: ${Kn}; color: ${pe}; }
.oc-sdk-row-sub { color: ${pe}; }
.oc-sdk-row-meta { color: ${pe}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${pe}; }

.oc-sdk-empty-body { color: ${pe}; }

.oc-sdk-spinner { color: ${pe}; }
.oc-sdk-spinner-ring { border-color: ${Mt}; border-top-color: ${it}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${_e("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${pe}; }

.oc-sdk-separator { color: ${pe}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${_e(Mt,40)}; }

.oc-sdk-progress-label { color: ${pe}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${_e(He,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${it}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${ce("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${ce("success-text","inherit")}; }

.oc-sdk-text a { color: ${Bn}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${_e(Mt,60)}; }
`,me=`
${dn}
${vi}
${hr}`;var mr="oc-sdk-ui-style";var Se=(e)=>{let t=document.getElementById(mr);if(t instanceof HTMLStyleElement){if(t.textContent!==e)t.textContent=e;return}un(document);let o=document.createElement("style");o.id=mr,o.textContent=e,document.head.appendChild(o)},Y=(e,t)=>{let o=document.createElement(e);if(t)o.className=t;return o},St=(e)=>{let t=Y("button",e);return t.type="button",t},Ae=(e,t)=>{let o=t??"";if(e.textContent!==o)e.textContent=o},It=(e,t,o)=>{if(o===void 0||o===null||o==="")e.removeAttribute(t);else if(e.getAttribute(t)!==o)e.setAttribute(t,o)};var yi=()=>{let e=document.createElement("span");return e.className="oc-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},ct=(e,t)=>{Se(me);let o=t,n=St("oc-sdk oc-sdk-btn"),l=yi(),r=document.createElement("span");n.append(r),e.append(n);let d=()=>{if(n.dataset.variant=o.variant??"default",n.dataset.size=o.size??"default",n.disabled=Boolean(o.disabled)||Boolean(o.loading),n.dataset.loading=o.loading?"true":"false",n.setAttribute("aria-busy",o.loading?"true":"false"),o.loading&&l.parentNode!==n)n.prepend(l);else if(!o.loading&&l.parentNode===n)l.remove();Ae(r,o.label)},u=()=>{if(o.disabled||o.loading)return;o.onClick()};return n.addEventListener("click",u),d(),{update:(i)=>{o={...o,...i},d()},dispose:()=>{n.removeEventListener("click",u),n.remove()}}};var Io=(e,t)=>{Se(me);let o=t,n=Y("label","oc-sdk oc-sdk-field"),l=Y("span","oc-sdk-field-label"),r=o.multiline?Y("textarea","oc-sdk-input"):Y("input","oc-sdk-input"),d=Y("span","oc-sdk-field-note");n.append(l,r,d),e.append(n);let u=()=>{if(Ae(l,o.label),l.hidden=!o.label,r instanceof HTMLInputElement)r.type=o.password?"password":"text";else r.rows=o.rows??3;if(r.value!==o.value)r.value=o.value;r.disabled=Boolean(o.disabled),It(r,"placeholder",o.placeholder),r.dataset.mono=o.mono?"true":"false";let p=Boolean(o.error);n.dataset.invalid=p?"true":"false",r.setAttribute("aria-invalid",p?"true":"false");let f=o.error??o.helper??"";Ae(d,f),d.hidden=f===""},i=()=>{o.onChange(r.value)};return r.addEventListener("input",i),u(),{update:(p)=>{o={...o,...p},u()},dispose:()=>{r.removeEventListener("input",i),n.remove()}}};var Jn=(e,t)=>{Se(me);let o=t,n=Y("div","oc-sdk oc-sdk-empty"),l=Y("h2","oc-sdk-empty-title"),r=Y("p","oc-sdk-empty-body"),d=Y("div","oc-sdk-empty-action");n.append(l,r,d),e.append(n);let u=null,i=()=>{if(Ae(l,o.title),Ae(r,o.body),r.hidden=!o.body,d.hidden=!o.action,!o.action){u?.dispose(),u=null;return}let p={label:o.action.label,onClick:o.action.onClick};if(u)u.update(p);else u=ct(d,{...p,variant:"outline",size:"sm"})};return i(),{update:(p)=>{o={...o,...p},i()},dispose:()=>{u?.dispose(),u=null,n.remove()}}};var Qn=(e,t)=>{Se(me);let o=t,n=Y("div","oc-sdk oc-sdk-banner"),l=Y("div","oc-sdk-banner-text"),r=Y("div","oc-sdk-banner-title"),d=Y("div","oc-sdk-banner-body"),u=Y("div","oc-sdk-banner-action");l.append(r,d),n.append(l,u),e.append(n);let i=null,p=()=>{if(n.dataset.tone=o.tone,n.setAttribute("role",o.tone==="error"||o.tone==="warning"?"alert":"status"),Ae(r,o.title),Ae(d,o.body),d.hidden=!o.body,u.hidden=!o.action,!o.action){i?.dispose(),i=null;return}let f={label:o.action.label,onClick:o.action.onClick};if(i)i.update(f);else i=ct(u,{...f,variant:"outline",size:"xs"})};return p(),{update:(f)=>{o={...o,...f},p()},dispose:()=>{i?.dispose(),i=null,n.remove()}}};function oe(e){let t=Number(e)||0;if(t>=1e9)return`${(t/1e9).toFixed(t>=10000000000?0:1)}B`;if(t>=1e6)return`${(t/1e6).toFixed(t>=1e8?0:1)}M`;if(t>=1e4){let o=Math.round(t/1000);return o>=1000?`${(t/1e6).toFixed(1)}M`:`${o}k`}if(t>=1000)return`${(t/1000).toFixed(1)}k`;return String(Math.round(t))}function lt(e,t=0){let n=((Number(e)||0)*100).toFixed(t);if(t>0)n=n.replace(/\.?0+$/,"");return`${n}%`}function Tt(e){let t=Number(e)||0;if(t<=0)return"—";if(t<1000)return`${Math.round(t)} ms`;return`${(t/1000).toFixed(t<1e4?1:0)} s`}function ze(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`$${e.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}`;return`$${e.toFixed(Math.abs(e)>=10?2:4)}`}function $o(e){let t=Number(e);if(!Number.isFinite(t)||t<1000)return"";let o=Math.floor(t/1000);if(o<60)return`${o}s`;let n=Math.floor(o/60);if(n<60)return`${n}m ${String(o%60).padStart(2,"0")}s`;return`${Math.floor(n/60)}h ${String(n%60).padStart(2,"0")}m`}function eo(e){return Number.isFinite(e)&&e>0?Math.max(1,e):1}function Xt(e,t){let o=eo(t),n=Number.isFinite(e)?Math.min(o,Math.max(0,e)):0;if(o<=100)return n/o;return n<=100?0.35*n/100:0.35+0.65*Math.log10(n/100)/Math.log10(o/100)}function Sr(e){return e>=1000?`${Number((e/1000).toPrecision(3))}k`:String(e)}function Tr(e,t,o=22){let n=eo(e),l=new Set([0,10,20,25,50,75,100].filter((p)=>p<=n));for(let p=2;p<=Math.floor(Math.log10(n));p+=1)for(let f of[1,2,2.5,3,5]){let b=f*10**p;if(b>=250&&b<=n)l.add(b)}let r=[],d=1/0;for(let p of[...l].sort((f,b)=>f-b)){let f=Xt(p,n),b=t-f*t,h=b<10?b+10:b-3;if(!r.length||d-h>=o)r.push({value:p,share:f,label:Sr(p)}),d=h}let u={value:n,share:1,label:Sr(Math.round(n))},i=(p)=>{let f=t-p*t;return f<10?f+10:f-3};while(r.length&&i(r[r.length-1].share)-i(1)<o)r.pop();return r.push(u),r}function Zn(e,t,o,n=160,l=0.4){let r=1-Math.exp(-Math.max(0,o)/n),d=e+(t-e)*r;return Math.abs(t-d)<l?t:d}function Po(){let e=new Map,t=null,o=null,n=null;return(l,r,d=!1)=>{if(!l.length)return e.clear(),t=o=n=null,[];let u=t===null?0:Math.min(200,Math.max(0,r-t)),i=new Map,p=n,f=l.map((b)=>{let h=Number.isFinite(b.v)?Math.min(1,Math.max(0,b.v)):0,y=e.get(b.t)??(o!==null&&b.t>o?p??h:h),S=d?h:Zn(y,h,u,160,0.0001);return i.set(b.t,S),p=S,{t:b.t,v:S}});return e=i,t=r,o=l.at(-1).t,n=f.at(-1).v,f}}function gr(e,t,o=100){let n=Math.max(1,...t);if(!Number.isFinite(e)||e<=0)return n;if(n>=e)return n;return e+(n-e)*(1-0.94**(Math.max(0,o)/100))}function Vt(e,t="series"){let o=e[t];if(!o||!Array.isArray(o.v))return[];let n=t==="seriesWide"?1e4:t==="seriesLong"?1000:250,l=o.step>0?o.step:n,r=Array.isArray(o.d)&&o.d.length===o.v.length?o.d:null;return o.v.map((d,u)=>({t:o.t0+(r?r[u]:u*l),v:d}))}function Do(e){let t=Array.isArray(e)?e:[],o=(i)=>i.toFixed(1);if(t.length===0)return"";if(t.length===1)return`M ${o(t[0].x)},${o(t[0].y)}`;let n=t.length,l=[],r=[];for(let i=0;i<n-1;i+=1)l[i]=t[i+1].x-t[i].x,r[i]=(t[i+1].y-t[i].y)/l[i];let d=Array(n);d[0]=r[0],d[n-1]=r[n-2];for(let i=1;i<n-1;i+=1)d[i]=r[i-1]*r[i]<=0?0:(r[i-1]+r[i])/2;for(let i=0;i<n-1;i+=1)if(r[i]===0)d[i]=0,d[i+1]=0;else{let p=d[i]/r[i],f=d[i+1]/r[i],b=p*p+f*f;if(b>9){let h=3/Math.sqrt(b);d[i]=h*p*r[i],d[i+1]=h*f*r[i]}}let u=`M ${o(t[0].x)},${o(t[0].y)}`;for(let i=0;i<n-1;i+=1){let p=t[i].x,f=t[i].y,b=t[i+1].x,h=t[i+1].y,y=p+l[i]/3,S=f+d[i]*l[i]/3,D=b-l[i]/3,w=h-d[i+1]*l[i]/3;u+=` C ${o(y)},${o(S)} ${o(D)},${o(w)} ${o(b)},${o(h)}`}return u}function Ar(e,t,o,n){return e||o-t>=n}var T=(e,t,o)=>{let n=document.createElement(e);if(t)n.className=t;if(o!==void 0)n.textContent=o;return n};var br=[{key:"input",label:"In",share:"prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included, and their share of the prompt"},{key:"output",label:"Out",share:"generated",hint:"tokens written in the answers, subagents included, and their share of the generated tokens"},{key:"reasoning",label:"Think",share:"generated",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}],wi={streaming:"streaming",tool:"tool","waiting-permission":"waiting","waiting-question":"waiting",failed:"error",idle:"idle"},es=(e)=>wi[e]??"idle";function Go(e){let t=new Map;e.textContent="";for(let o of br){let n=T("div",["cell",o.top?"cell-top":""].filter(Boolean).join(" ")),l=T("span","cell-label",o.label),r=T("span","cell-value","0"),d=T("i","cell-share","");r.append(d),n.append(l,r),n.title=o.hint,e.append(n),t.set(o.key,{value:r,share:d})}return t}function to(e,t){let o=t.totals??{},n=o.prompt||0,l=o.generated||0;for(let r of br){let d=e.get(r.key);if(!d)continue;let u=o[r.key]??0;if(r.key==="ttft"){d.value.firstChild.textContent=t.live?.ttftMs>0?Tt(t.live.ttftMs):"—",d.share.textContent="";continue}if(r.key==="cacheHitRate"){d.value.firstChild.textContent=n>0?lt(u,2):"—",d.share.textContent="";continue}if(d.value.firstChild.textContent=oe(u),r.key==="cacheRead"){d.share.textContent=o.cacheWrite>0?`write ${oe(o.cacheWrite)}`:"";continue}let i=r.share==="prompt"?n:r.share==="generated"?l:0;d.share.textContent=i>0?lt(u/i,1):""}}var Or=`/* One motion rule: whatever appears, leaves or changes eases at this speed. */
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
#root { padding: .125rem 0 .375rem; }

/* The headline: the speed, its unit, and the state on the far right. It is
   also the one line a folded section shows, and a tap on it opens the rest. */
.hero {
  position: relative;
  display: flex;
  align-items: center;
  gap: .375rem;
  width: 100%;
  height: 2rem;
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
  font-size: 1.4286rem;
  font-weight: 600;
  letter-spacing: -.02em;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  transition: color var(--t) ease;
}
.value.stale { color: var(--oc-muted, #888); }
.unit { color: var(--oc-muted, #888); font-size: .8571rem; }
/* Says so when the number is the last reply's, not a live rate. */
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
.usage { margin-top: .375rem; }
.usage .cell { display: flex; justify-content: space-between; gap: .5rem; }
.usage .cell-label { color: var(--oc-muted, #888); }
.usage .cell-value { font-variant-numeric: tabular-nums; }
.usage .cell-share:not(:empty) { margin-inline-start: .375rem; font-size: .8em; font-style: normal; color: var(--oc-muted, #888); }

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
`;var oo={zh:{unit:"tok/s",toolRunning:"工具执行中",waitingPermission:"等授权",waitingQuestion:"等回答",connecting:"连接中",reconnecting:"重连中",noService:"需在 设置 → 扩展 里允许本地服务",noAccess:"需在 设置 → 扩展 里允许 Gauge 读取会话",unreachable:"连不上服务端事件流",measured:"实测",estimated:"估计",noReasoning:"无推理数据",lastReply:"上轮",lastStep:"上一步",engineSpeed:"引擎速度",tooShort:"时长不足，无法测速",ended:"已结束",failed:"上轮失败",sessionTotals:"会话用量",facts:"引擎与设备",took:"用时",mostly:"主要是",totalMemory:"总内存",askYou:"等你",read:"读取提示",wait:"等待",write:"生成",tool:"工具",speed:"平均速度",firstWord:"首字",reading:"读取提示",compacting:"正在整理上下文",noReplyYet:"尚无回复",render:"渲染",queued:"排队",left:"剩余",model:"模型",cost:"已计费",tokens:"tokens",listValue:"按表价计",noPrice:"无公开价格",unpricedSteps:"无公开价格",olderNotPriced:"更早的步骤未计价",cacheHit:"缓存命中",clock30:"30秒",clock5:"5分钟",clock60:"1小时",clockAria:"生成速度时间轴，点按切换窗口",step:"单步",total:"累计",tree:"子代理",subagent:"子代理",engineHolds:"引擎载有",thisModel:"当前模型",ago:"前",memory:"内存",swap:"交换",pressure:"压力",normal:"正常",warning:"警告",critical:"严重"},en:{unit:"tok/s",toolRunning:"running tool",waitingPermission:"waiting for permission",waitingQuestion:"waiting for answer",connecting:"connecting",reconnecting:"reconnecting",noService:"Allow the local service in Settings → Extensions",noAccess:"Allow Gauge to read your sessions in Settings → Extensions",unreachable:"cannot reach the server stream",measured:"measured",estimated:"estimated",noReasoning:"no reasoning data",lastReply:"Last reply",lastStep:"Last step",engineSpeed:"Engine speed",tooShort:"too short to rate",ended:"ended",failed:"last turn failed",sessionTotals:"Session totals",facts:"Engine & machine",took:"Took",mostly:"Mostly",totalMemory:"Total",askYou:"waiting on you",read:"reading",wait:"waiting",write:"writing",tool:"tools",speed:"Average",firstWord:"First word",reading:"reading prompt",compacting:"compacting",noReplyYet:"no reply yet",render:"render",queued:"queued",left:"left",model:"Model",cost:"Billed",tokens:"tokens",listValue:"At list price",noPrice:"no published price",unpricedSteps:"with no published price",olderNotPriced:"older steps not priced",cacheHit:"Cache hit",clock30:"30s",clock5:"5m",clock60:"1h",clockAria:"Generation clock. Tap to change the window",step:"step",total:"total",tree:"Subagents",subagent:"subagent",engineHolds:"Engine holds",thisModel:"this model",ago:"ago",memory:"Memory",swap:"Swap",pressure:"Pressure",normal:"normal",warning:"warning",critical:"critical"}};var Fe=window.matchMedia("(prefers-reduced-motion: reduce)");function no(e,t){return e?.state==="saved"&&e.endedAt>0&&t-e.endedAt>=60000?e.endedAt:null}function Ho(e,t,o,n,l){let r=[];for(let[u,i]of t??[]){if(i<=o||u>=n)continue;let p=(f)=>((f-o)*l/(n-o)).toFixed(1);r.push(`M${p(Math.max(o,u))},2H${p(Math.min(n,i))}`)}let d=r.join(" ");if(e.getAttribute("d")!==d)e.setAttribute("d",d)}function xr(e,t){let o=e.querySelector("svg"),n=o.querySelector(".spark-line"),l=o.querySelector(".spark-area"),r=o.querySelector(".prompt-marks"),d=e.querySelector(".win"),u=Po(),i=[30,300,3600],p=i[0],f=null,b=[],h=1,y=0,S=0,D=null,w;function ae(X,le=!1){if(!f||e.disabled)return;let m=!Fe.matches&&D===null,ne=f.status==="streaming"&&p===30?30:200;if(!le&&(!m||X-S<ne))return;let j=m?Math.min(1500,Math.max(0,X-y)):0,te=p*1000,Z=b.at(-1)?.t,se=Fe.matches&&Z&&f.generatedAt-Z<te?Z:f.generatedAt,x=D??se+j,E=x-te,k=Math.max(1,o.clientWidth),re=18;o.setAttribute("viewBox",`0 0 ${k} ${re}`),Ho(r,f.gauge?.bands,E,x,k);let ee=b.filter((M)=>M.t>=E&&M.t<=x),he=Math.max(1,...ee.map((M)=>M.v));h=m?gr(h,[he],Math.min(200,X-S)):he,S=X;let F=u(ee.map((M)=>({t:M.t,v:M.v/h})),X,!m),ye=!ee.some((M)=>M.v>0);e.toggleAttribute("data-resting",ye);let V=`M0,17 H${k}`,we="";if(!ye){let M=F.map((be)=>({x:(be.t-E)*k/te,y:17-16*be.v}));if(ee.at(-1).v===0)M.at(-1).y=17;V=Do(M),we=`${V} L${M.at(-1).x.toFixed(1)},18 L${M[0].x.toFixed(1)},18 Z`}if(n.getAttribute("d")!==V)n.setAttribute("d",V);if(l.getAttribute("d")!==we)l.setAttribute("d",we)}function W(X,le){let m=performance.now();if(f!==X)y=m;f=X,w=le,D=X?no(X.recording,X.generatedAt):null;let ne=p===3600&&X?.seriesWide?.v?.length?"seriesWide":p>30?"seriesLong":"series";b=X?Vt(X,X[ne]?.v?.length?ne:"series"):[];let j=p===30?w.clock30:p===300?w.clock5:w.clock60;d.textContent=D===null?j:`${j} · ${w.ended}`,e.setAttribute("aria-label",`${w.clockAria}: ${d.textContent}`),e.title=D===null?d.textContent:`${d.textContent} · ${new Date(D).toLocaleString()}`,ae(m,!0)}function I(){p=i[0],h=1,f=null,u([],0);for(let X of[n,l,r])X.removeAttribute("d")}return e.addEventListener("click",()=>{p=i[(i.indexOf(p)+1)%i.length],h=1,u([],0),W(f,w),t?.()}),{update:W,paint:ae,reset:I,get seconds(){return p}}}var Rr=(e)=>{let t=e.trim();if(!t)return"";let n=(t.split(":")[0]??"").toLowerCase();return n.endsWith("-gguf")?n.slice(0,-5):n},vr=(e,t)=>{let o=Rr(e),n=Rr(t);if(!o||!n)return!1;if(o===n)return!0;return o.endsWith(`/${n}`)||n.endsWith(`/${o}`)};var so=["read","wait","write","tool"],gt=(e,t)=>t==="read"?e.readMs:t==="wait"?e.waitMs:t==="write"?e.writeMs:e.toolMs,yr=(e)=>{let t=null;for(let o of so)if(gt(e,o)>0&&(t===null||gt(e,o)>gt(e,t)))t=o;return t},kr=(e)=>{let t=e;if(!t||typeof t!=="object")return null;if(![t.totalMs,t.readMs,t.waitMs,t.writeMs,t.toolMs].every((l)=>typeof l==="number"&&Number.isFinite(l)&&l>=0))return null;let n=t;if(n.totalMs<=0||Math.abs(n.readMs+n.waitMs+n.writeMs+n.toolMs-n.totalMs)>1)return null;return n};var Ve="—",ro=(e)=>Number.isFinite(e)?e===0?"0":e.toFixed(e>=100?0:1):Ve,ts=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:Ve,io=(e)=>`${100*Math.max(0,Math.min(1,e||0))}%`,Bt=(e)=>{if(!Number.isFinite(e))return Ve;let t=Math.round(e/1000);if(t<60)return`${e<1e4?(e/1000).toFixed(1):t}s`;if(t<3600)return`${Math.floor(t/60)}m${t%60?` ${t%60}s`:""}`;return`${Math.floor(t/3600)}h ${Math.floor(t%3600/60)}m`},fe=(e,t)=>{if(e.textContent!==t)e.textContent=t};function Mr(e,{onWindow:t,totals:o=!1,expandedClock:n}={}){let l=e.attachShadow({mode:"open"}),r=T("div");r.id="root",r.innerHTML=`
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
    <div class="rows" id="facts" role="group"></div>`,l.append(T("style","",Or),r);let d=(g)=>r.querySelector(g),u=d(".hero"),i=d(".dot"),p=d(".value"),f=d(".unit"),b=d(".cap"),h=d(".state"),y=d(".notice"),S=d(".notice-slot"),D=d(".band"),w=d(".rule"),ae=d(".rule .fill"),W=d(".sparkrow"),I=xr(W,t),X=d(".rows"),le=new Map,m=oo.en,ne=!1,j=null,te=!0,Z=null,se="",x="",E=null,k=null,re=null,ee=null,he=null,F=null,ye=0,V=null,we=!1,M=null,be=()=>!te&&!document.hidden&&!Fe.matches;function de(){let g=Z?.gauge?.mac,B=g?.pressure==="warning"||g?.pressure==="critical",N=0;u.setAttribute("aria-expanded",String(ne));for(let[H,q]of le){let ue=ne;if(H==="memory")ue=Z?.gauge?.macSupported!==!1&&(ne||B);if(H==="tree")ue=ne&&Z?.subagents?.running>0;if(!ue&&j===H)j=null;let Ie=ue&&j===H;if(q.row.hidden=!ue,q.row.inert=!ue,ue)q.row.style.setProperty("--row-delay",`${Math.min(N++,3)*40}ms`);q.row.classList.toggle("open",Ie),q.button.setAttribute("aria-expanded",String(Ie)),q.detail.inert=!Ie}}u.addEventListener("click",()=>{if(ne=!ne,!ne)j=null;de()});function J(g){let B=T("div","row");B.dataset.fact=g,B.innerHTML=`<button type="button" class="line" aria-expanded="false" aria-controls="detail-${g}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${g}"></div></div>`;let N=B.querySelector("button"),H={row:B,button:N,label:B.querySelector(".k"),value:B.querySelector(".v"),detail:B.querySelector(".in")};return N.addEventListener("click",()=>{j=j===g?null:g,de()}),le.set(g,H),X.append(B),H}function G(g){let B=T("div","item"),N=T("span","k"),H=T("span","v");return B.append(N,H),g.append(B),(q,ue,Ie=!1)=>{B.hidden=Ie,fe(N,m[q]),fe(H,ue)}}function Oe(g,B){let N=T("div","meters"),H=Array.from({length:B},()=>{let q=T("div","meter"),ue=T("i","fill");return q.append(ue),N.append(q),ue});return g.append(N),H}let Pe=J("reply"),Qe=J("tree"),ke=J("model"),A=J("memory"),Q=T("div","segs"),Me=T("div","sub"),xe=so.map((g)=>T("i",`seg ${g}`));Q.append(...xe),Pe.detail.append(Q,Me);let Be=G(Pe.detail),Et=G(Pe.detail),yt=G(Pe.detail),Ue=G(Pe.detail),ht=G(ke.detail),Yt=G(ke.detail),nn=G(ke.detail),[Lt,_o]=Oe(ke.detail,2),fo=G(ke.detail),s=T("div","sub id");ke.detail.append(s);let a=T("div","usage"),R=T("div","sub"),O;if(o)ke.detail.append(R,a),O=Go(a);let[K]=Oe(A.detail,1),z=G(A.detail),ie=G(A.detail),mt=G(A.detail),Ce="";function ii(g){let B=g?.gauge,N=B?.lastTurn,H=kr(N?.split),q=Boolean(g?.turn?.active||g?.status==="streaming"||g?.status==="tool"),ue=N?.askMs>=1000?N.askMs:0,Ie=H?yr(H):null,kt=ue>0&&(!Ie||ue>gt(H,Ie));fe(Pe.label,m.took),fe(Pe.value,H?Bt(H.totalMs+(kt?ue:0)):Ve);let ge=so.filter((Ge)=>H&&gt(H,Ge)>=50).map((Ge)=>`${Bt(gt(H,Ge))} ${m[Ge]}`);if(ue)ge.push(`${Bt(ue)} ${m.askYou}`);if(fe(Me,ge.join(" · ")),Q.hidden=!H,xe.forEach((Ge,ln)=>{Ge.style.width=io(H?gt(H,so[ln])/H.totalMs:0)}),!q&&N?.endedAt&&N.endedAt!==M&&we&&be())ee?.cancel(),ee=Q.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});M=N?.endedAt,we=q,Be("mostly",kt?m.askYou:Ie?m[Ie]:Ve);let Xe=N?.tokensPerSecond;Et("speed",Number.isFinite(Xe)?`${ro(Xe)} ${m.unit} · ${N.source==="estimate"?m.estimated:m.measured}`:Ve),yt("firstWord",Bt(q?g.live?.ttftMs:N?.ttftMs??g?.live?.ttftMs));let Jt=B?.engineTps;Ue("engineSpeed",`${ro(Jt)} ${m.unit}`,!(Jt>0));let nt=B?.chatModel,Ze=B?.model,De=g?.cost;fe(ke.label,m.model),fe(ke.value,nt?.name||Ve),fe(s,nt?.id||"");let st=[nt&&Ze&&vr(nt.id,Ze.id)?m.thisModel:Ze?.name,Ze?.quant].filter(Boolean).join(" · ");ke.button.title=[nt?.id,Ze&&`${m.engineHolds}: ${st}`].filter(Boolean).join(" · "),fo("engineHolds",st||Ve),ht("cost",ze(De?.billed?.total));let rn=De?.mode==="api"&&Number.isFinite(De.total)&&(De.coverage>0||!De.lowerBound);Yt("listValue",rn?`${De.lowerBound?"≥ ":""}${ze(De.total)}`:g?.totals?.steps?m.noPrice:Ve);let rt=g?.live?.lastStep,Qt=rt&&rt.total-rt.tokens+rt.cacheRead+rt.cacheWrite,Pt=Qt>0?rt.cacheRead/Qt:null,et=g?.totals?.prompt>0?g.totals.cacheHitRate:null;if(nn("cacheHit",et===null?Ve:`${Pt===null?Ve:lt(Pt,1)} ${m.step} · ${lt(et,1)} ${m.total}`),Lt.style.width=io(Pt),_o.style.width=io(et),O)fe(R,m.sessionTotals),to(O,g??{});let Ke=B?.mac;fe(A.label,m.memory);let li=["warning","critical"].includes(Ke?.pressure);fe(A.value,`${ts(Ke?.usedBytes)}${li?` · ${m[Ke.pressure]}`:""}`),A.row.classList.toggle("warning",Ke?.pressure==="warning"),A.row.classList.toggle("critical",Ke?.pressure==="critical"),z("totalMemory",ts(Ke?.totalBytes)),ie("swap",ts(Ke?.swapUsedBytes)),mt("pressure",m[Ke?.pressure]??Ve),K.style.width=io(Ke?.totalBytes>0?Ke.usedBytes/Ke.totalBytes:0);let an=g?.subagents?.active??[];fe(Qe.label,m.tree),fe(Qe.value,String(g?.subagents?.running??0));let cn=an.map((Ge,ln)=>[Ge.title||`${m.subagent} ${ln+1}`,`${ro(Ge.tps)} ${m.unit}`,Number.isFinite(Ge.generated)&&`${oe(Ge.generated)} ${m.tokens}`].filter(Boolean).join(" · "));if(g?.subagents?.running>an.length)cn.push(`+${g.subagents.running-an.length}`);let ys=JSON.stringify(cn);if(ys!==Ce)Ce=ys,Qe.detail.replaceChildren(...cn.map((Ge)=>T("div","sub",Ge)));de()}function sn(g,B,N){return be()?g.animate([{opacity:B},{opacity:N}],{duration:200,easing:"ease-out"}):null}function ai(g,B,N=!1){let H=E;if(!B&&!H&&k)return;if(B&&!N)h.hidden=!1,fe(h,B),N=h.scrollWidth>h.clientWidth+1;let q=B?N?y:h:null;if(q===y)h.hidden=!0,fe(h,"");if(y.hidden=q!==y,fe(y,N?B:""),S.style.height=`${N?y.offsetHeight:0}px`,x===g&&H===q)return;if(x=g,E=q,k?.cancel(),k=null,!q&&H===h&&be())h.setAttribute("aria-hidden","true"),k=sn(h,1,0),k.onfinish=()=>{if(!E)h.hidden=!0,fe(h,""),k=null};else{if(h.hidden=q!==h,h.removeAttribute("aria-hidden"),q!==h)fe(h,"");if(q)k=sn(q,0,1)}}function bs(g){if(V=null,document.hidden)return;if(he!==F)he=be()?Zn(he,F,Math.min(250,g-ye),140,0.05):F,fe(p,ro(he));if(ye=g,I.paint(g),be()&&(he!==F||!W.disabled&&xs()))V=requestAnimationFrame(bs)}let Os=0,xs=()=>performance.now()<Os;function $t(g,B=""){Z=g,se=B;let N=g?.status,H=g?.gauge,q=g?.live?.lastStep,ue=N==="streaming",Ie=N==="idle",kt=N?.startsWith("waiting-"),ge=!kt&&H?.prompt?.total>0?H.prompt:null,Xe=Ie&&!ge?H?.render:null,Jt=H?.engineTps??q?.tps,nt=Ie&&!ge&&Number.isFinite(Jt);if(ue)F=Math.max(0,g.live?.tps??0);else if(nt)F=Jt;else F=g&&(!Ie||Xe||ge)?0:null;if(!be()||he===null||F===null)he=F;fe(p,ro(he)),fe(f,m.unit),f.hidden=F===null,p.classList.toggle("stale",!ue||F===0);let Ze=nt?q?.sub||Xe?m.lastStep:m.lastReply:"";if(b.textContent!==Ze)fe(b,Ze),b.hidden=!Ze,re?.cancel(),re=Ze?sn(b,0,1):null;i.className=`dot ${kt||N==="failed"?"wait":ue||N==="tool"?"live":"idle"}`;let De=N,We="",st=null;if(!g)De="notice",We=B||m.connecting;else if(kt)We=N==="waiting-question"?m.waitingQuestion:m.waitingPermission;else if(ge){if(De=ge.kind,st=Math.min(1,Math.max(0,ge.processed/ge.total)),We=`${De==="compaction"?m.compacting:m.reading} ${lt(st)}`,ge.processed>0&&ge.timeMs>0&&st<1)We+=` · ${Bt((ge.total-ge.processed)*ge.timeMs/ge.processed)} ${m.left}`}else if(N==="tool")We=m.toolRunning;else if(N==="failed")We=m.failed;else if(Xe){De="render";let et=Xe.step;if(et?.max>0)st=et.value/et.max;We=[et?`${m.render} ${et.value} / ${et.max}`:m.render,Xe.state!=="queued"&&Xe.startedAt&&Bt(g.generatedAt-Xe.startedAt),Xe.queued>0&&`${Xe.queued} ${m.queued}`].filter(Boolean).join(" · ")}else if(Ie&&!nt)if(q)We=m.tooShort;else We=H?.lastTurn||g.totals?.steps?m.lastReply:m.noReplyYet;ai(De,We,Boolean(B));let rn=g&&(g.series?.v?.length||q||H?.lastTurn||ue),rt=st!==null&&!(ge&&F>0),Qt=rt?"progress":rn&&!kt&&!n?.open?"curve":"none";if(D.dataset.view=Qt,W.disabled=Qt!=="curve",W.classList.toggle("tight",W.disabled),w.hidden=!rt,ae.style.width=io(st),I.update(g,m),ii(g),g&&te)r.getBoundingClientRect(),r.removeAttribute("data-still"),te=!1;let Pt=g?.recording;if(Os=g?.series?.v?.length&&!(Pt?.state==="saved"&&g.generatedAt-Pt.endedAt>=60000)?performance.now()+1500:0,V===null&&be()&&(F!==he||!W.disabled&&xs()))ye=performance.now(),V=requestAnimationFrame(bs)}function Rs(){if(V!==null)cancelAnimationFrame(V);V=null,te=!0,r.setAttribute("data-still","");for(let g of[k,re,ee])g?.cancel();k=re=ee=null,j=E=M=F=he=null,x="",ne=we=!1,I.reset(),$t(null)}function ci(g){m=g.locale?.toLowerCase().startsWith("zh")?oo.zh:oo.en,e.lang=m===oo.zh?"zh":"en",e.dataset.pointer=g.device?.pointer??"",X.setAttribute("aria-label",m.facts),$t(Z,se)}Fe.addEventListener("change",()=>{if(Fe.matches){for(let g of[k,re,ee])g?.cancel();k=null,h.hidden=E!==h}$t(Z,se)});let vs=-1;return new ResizeObserver(()=>{if(e.clientWidth===vs)return;vs=e.clientWidth,requestAnimationFrame(()=>$t(Z,se))}).observe(e),n?.addEventListener("toggle",()=>$t(Z,se)),Rs(),{render:$t,reset:Rs,configure:ci,get seconds(){return I.seconds}}}var ft=Hn(),is=document.querySelector("#root");if(!is)throw Error("Missing #root");var Cr=250,Je=null,Wr="",qo=null,Yo=!1,as=!1,Nt=null,Zo=null,c=null,U=null,ms=new Map,Kr=0,cs=[],ls=-1,Ss=!1,je="",xt=null,vt=60000,Ni=3600000,Ir=1.18,wr=170,zr=200,ds=2,us=0,wt=()=>Number(window.__zoomResetMs)||60000,$e=vt,ut=vt,Fo=!1,os=0,Ur=20,At=0,tt=0,pt=0,Xo=!1,Vo=0,qe=0,ve=null,bt=null,jt=null,co="session",ps="",ot=!1,ns=0,Ut="",Ye=null,ao=null,Bo=null,Wo="",Ko=0,zo=0,Wt=null,Nr=0,lo=[],zt=0,Kt=[],Le=null,Jo=null,Lr=-1/0,jr=0,_s=0,Li=Po();function Ts(e){return no(e.recording,e.generatedAt)??(e.generatedAt||Date.now())+Math.min(1500,performance.now()-Kr)}var fs={streaming:"generating",idle:"idle",tool:"running a tool","waiting-permission":"waiting for permission","waiting-question":"waiting for answer",failed:"last turn failed"};function $i(){Nt=T("div","notice"),is.append(Nt);let e=T("div","meter");return e.innerHTML=`
    <div class="gauge-face"></div>
    <details class="rail-section live">
      <summary>Output history<span class="block-meta status-label"></span></summary>
      <div class="block">
        <span class="tps-sub"></span>
        <span class="speed-last last-line"><span class="last-rate"></span><span class="last-rest"></span></span>
        <div class="chart-wrap"><svg class="chart" data-chart="live" aria-hidden="true"></svg></div>
        <div class="axis"><span class="axis-from">60 s ago</span><span class="axis-peak"></span><span class="axis-to">now</span></div>
      </div>
    </details>

    <details class="rail-section session-details">
      <summary>Session details<span class="block-meta session-count"></span></summary>
      <div class="block subagents" hidden>
        <div class="block-head" title="Each subagent still working, with its own rate; the headline adds them up"><span>Subagents</span><span class="block-meta subs-meta"></span></div>
        <div class="subs-list"></div>
      </div>

      <div class="block">
        <section class="block subs-detail" hidden>
          <div class="block-head" title="Every subagent session in this tree"><span>Subagent sessions</span><span class="block-meta subs-detail-meta"></span></div>
          <div class="subs-detail-list"></div>
        </section>
        <div class="block-head" title="Every step since the session started, not one turn"><span class="block-meta totals-source"></span><button type="button" class="chip subs-toggle" hidden></button></div>
        <div class="grid totals-grid"></div>
      </div>
    </details>

    <details class="rail-section cost">
      <summary>Cost<span class="block-meta cost-summary"></span></summary>
      <div class="block">
        <div class="block-head"><span class="block-meta">Session and subagents</span><button type="button" class="chip budget-chip" disabled>set budget</button></div>
        <div class="budget-form" hidden></div>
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

    <details class="rail-section steps">
      <summary>Step history<span class="block-meta steps-count"></span></summary>
      <div class="block">
        <div class="block-head"><span class="block-meta">Per step · linear/log</span><span class="block-meta"><span class="steps-avg"></span> <span class="steps-peak"></span></span></div>
        <div class="chart-wrap"><svg class="chart" data-chart="steps" aria-hidden="true"></svg></div>
        <div class="steps-axis" hidden><span class="steps-start"></span><span class="steps-now"></span><span class="steps-hover" hidden></span></div>
        <div class="legend" hidden><span><i class="swatch main"></i>session</span><span><i class="swatch sub"></i>subagent</span></div>
      </div>
    </details>

    <div class="foot">
      <span class="foot-text">reading OpenCode usage</span>
      <span class="foot-actions">
        <button type="button" class="chip foot-copy" title="this session's numbers as a markdown table">copy stats</button>
        <button type="button" class="chip foot-ceiling" title="the chart's ceiling: the whole tree, or this turn">tree peak</button>
      </span>
      <span class="foot-clock"></span>
    </div>
  `,is.append(e),{app:e,face:Mr(e.querySelector(".gauge-face"),{expandedClock:e.querySelector(".live")}),output:e.querySelector(".live"),history:e.querySelector(".steps"),sessionCount:e.querySelector(".session-count"),costSummary:e.querySelector(".cost-summary"),statusLabel:e.querySelector(".status-label"),tpsSub:e.querySelector(".tps-sub"),lastRate:e.querySelector(".last-rate"),lastRest:e.querySelector(".last-rest"),live:e.querySelector('[data-chart="live"]'),peak:e.querySelector(".axis-peak"),axisFrom:e.querySelector(".axis-from"),axisTo:e.querySelector(".axis-to"),grid:e.querySelector(".grid"),source:e.querySelector(".totals-source"),costTotal:e.querySelector(".cost-total"),costTurn:e.querySelector(".cost-turn"),costModel:e.querySelector(".cost-model"),costRate:e.querySelector(".cost-rate"),costRates:e.querySelector(".cost-rates"),priceNote:e.querySelector(".price-note"),customRates:e.querySelector(".custom-rates"),costBilled:e.querySelector(".cost-billed"),budgetChip:e.querySelector(".budget-chip"),budgetForm:e.querySelector(".budget-form"),footClock:e.querySelector(".foot-clock"),subsBlock:e.querySelector(".subagents"),subsMeta:e.querySelector(".subs-meta"),subsList:e.querySelector(".subs-list"),models:e.querySelector(".models"),modelsMeta:e.querySelector(".models-meta"),modelsList:e.querySelector(".models-list"),subsToggle:e.querySelector(".subs-toggle"),subsDetail:e.querySelector(".subs-detail"),subsDetailMeta:e.querySelector(".subs-detail-meta"),subsDetailList:e.querySelector(".subs-detail-list"),legend:e.querySelector(".legend"),stepsChart:e.querySelector('[data-chart="steps"]'),stepsCount:e.querySelector(".steps-count"),stepsAvg:e.querySelector(".steps-avg"),stepsPeak:e.querySelector(".steps-peak"),stepsAxis:e.querySelector(".steps-axis"),stepsStart:e.querySelector(".steps-start"),stepsNow:e.querySelector(".steps-now"),stepsHover:e.querySelector(".steps-hover"),foot:e.querySelector(".foot-text"),footCopy:e.querySelector(".foot-copy"),footCeiling:e.querySelector(".foot-ceiling")}}function qt(e){return`$${(Number(e)||0).toFixed(4)}`}function qr(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"";let o=new Date(t);return[o.getHours(),o.getMinutes(),o.getSeconds()].map((n)=>String(n).padStart(2,"0")).join(":")}var Pi=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function Qo(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"";let o=new Date(t);return`${o.getDate()} ${Pi[o.getMonth()]} ${qr(t)}`}function Yr(){let e=new Date;return`${e.toLocaleDateString(void 0,{day:"numeric",month:"short",weekday:"short"})} · ${e.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit",second:"2-digit"})}`}function $r(e){let t=Number(e)||0;if(!t)return"$0";if(t<0.01)return`$${t.toFixed(4)}`;return`$${t<1?t.toFixed(2):t.toFixed(1)}`}function Te(e){let t=Number(e)||0;if(!t)return"$0";if(t<0.001)return`$${t.toFixed(4)}`;if(t<0.01)return`$${t.toFixed(3)}`;return`$${t.toFixed(2)}`}function ss(e,t,o={}){let n=T("div","rate-row");if(o.tier)n.dataset.tier=o.tier,n.dataset.active=o.active?"true":"false";return n.append(T("span","rate-name",e),T("span","rate-num",Te(t.input)),T("span","rate-num",Te(t.output)),T("span","rate-num",Te(t.cacheRead)),T("span","rate-num",Te(t.cacheWrite))),n}function Pr(){let e=T("div","rate-row rate-head");return e.append(T("span","rate-name","rates / 1M"),T("span","rate-num","in"),T("span","rate-num","out"),T("span","rate-num","read"),T("span","rate-num","write")),e}function Dr(e,t){let o=T("div","rate-source"),n=[t??"published"];if(e.rates?.checkedAt)n.push(e.rates.checkedAt);let l=Array.isArray(e.models)?e.models:null;if(l&&l.length>1)n.push(`+${l.length-1} model${l.length===2?"":"s"}`);if(o.textContent=n.join(" · "),e.drift)o.append(T("span","rate-flag"," price drift"));return o}function Jr(e){let t=Date.parse(`${e.rates?.checkedAt??""}T00:00:00Z`);if(!Number.isFinite(t))return"";let o=Math.floor((Date.now()-t)/86400000);return o>30?`, ${o} days old`:""}function Di(e,t){let o=[];if(t)o.push(t);if(e.rates?.checkedAt)o.push(`snapshot ${e.rates.checkedAt}${Jr(e)}`);if(e.rates?.match)o.push(`matched by ${e.rates.match}`);if(e.rates?.tier)o.push(`above ${oe(e.rates.tier.minContext)} tokens the context tier applies`);if(e.drift)o.push(`API value $${e.total.toFixed(4)} against $${(e.billed?.total??0).toFixed(4)} recorded (${(e.drift.relative*100).toFixed(1)}%)`);let n=Array.isArray(e.models)?e.models:null;if(n&&n.length>1)o.push(`this total covers ${n.map((l)=>`${l.name??l.model} ${ze(l.apiValue)}`).join(", ")}`);return o.join(" · ")}function Qr(e){let t=e.cost??{},o=e.turn??{},n=t.mode==="api",l=typeof t.total==="number",r=t.lowerBound?"≥ ":"",d=t.models?.length?"published":t.rates?.source??null,u=n?ze:qt;c.costBilled.textContent=typeof t.billed?.total==="number"?ze(t.billed.total):"—";let i=t.unpriced?.map((I)=>I.model||I.provider||"unknown model")??[];c.priceNote.textContent=i.length?`no published price · ${i.join(", ")}`:"",c.priceNote.hidden=!i.length;let p=t.customRates;c.customRates.textContent=p?`Manual comparison / 1M · in ${Te(p.input)} · out ${Te(p.output)} · read ${Te(p.cacheRead)} · write ${Te(p.cacheWrite)}`:"",c.customRates.hidden=!p,c.costTotal.textContent=n&&l?`${r}${u(t.total)}`:"—",c.costTotal.title=n?l?[`API value at ${d??"published"} rates`,`billed ${ze(t.billed?.total??0)}`,t.lowerBound?`${Math.round((t.coverage??0)*100)}% of these tokens have a published rate, so this is a lower bound${Array.isArray(t.unpriced)&&t.unpriced.length?` · no rate for ${t.unpriced.slice(0,3).map((I)=>I.model??I.provider??"an unknown model").join(", ")}${t.unpriced.length>3?` and ${t.unpriced.length-3} more`:""}`:""}`:"",t.drift?"the rate table disagrees with the recorded cost; open the rates line for both numbers":""].filter(Boolean).join(" · "):`no step has a published rate; billed ${ze(t.billed?.total??0)}`:t.tariff?"OpenCode’s recorded cost; the active side of the rate table is what the provider charges":"this session and its subagents, as OpenCode recorded it",c.costTurn.textContent=typeof t.lastTurn==="number"?`${t.turnLowerBound?"≥ ":""}${u(t.lastTurn)}`:"—",c.costTurn.title=(e.subagents?.loading??0)>0||(e.subagents?.partial??0)>0||e.historyPartial?"history is partial; the last turn can grow":o.steps>0?`${o.steps} step${o.steps===1?"":"s"} · ${oe(o.tokens)} generated tokens${n?" · API value, not the bill":""}`:"",c.costModel.textContent=t.rates?.name||je||t.rates?.model||"—",c.costModel.title=t.rates?`${t.rates.provider}/${t.rates.model}${t.rates.source?` · ${t.rates.source}`:""}`:je||"";let f=typeof t.perMillion==="number"?`${$r(t.perMillion)} / 1M`:"—";c.costRate.textContent=t.lowerBound&&typeof t.perMillion==="number"?`~${f}`:f,c.costRate.title=n?`API value divided by ${t.lowerBound?"the tokens that have a published rate":"the tokens in the priced steps"} · billed ${$r(t.billed?.perMillion??0)} / 1M${e.stepsKnown&&e.steps?.length&&e.stepsKnown>e.steps.length?` · the record holds ${oe(e.stepsKnown)} steps, ${oe(e.steps.length)} kept`:""}`:"effective: this session’s cost divided by every token it processed";let b=!t.rates||!je||t.rates.model===je,h=Boolean(n&&t.rates&&t.rates.match!=="recovered"),y=t.tariff&&(h||b)&&(!je||t.tariff.model===je)?t.tariff:null,S=t.rates&&(h||b)?t.rates:null,D=e.stepsKnown??e.totals?.steps??0,w=(e.totals?.consumed??0)>0;if(!n){Gi(t,S,y);return}if(D===0&&!w){let I=T("div","rate-source");I.textContent="waiting for the first step",c.costRates.replaceChildren(I),c.costRates.title="no step has finished yet; the first one brings this session’s rates";return}if(!S&&!y){let I=T("div","rate-source");I.textContent=i.length?"":"no published price",c.costRates.replaceChildren(I),c.costRates.title="this model has no published rate, and the meter does not guess one from a neighbour";return}if(t.priceNote==="free"&&S){let I=T("div","rate-source");I.textContent=`free · in ${Te(0)} · out ${Te(0)} · read ${Te(0)} · write ${Te(0)}`,c.costRates.replaceChildren(I),c.costRates.title=`${S.provider}/${S.model} is published at zero; these tokens would cost nothing at list price`;return}if(y?.tiers){let I=Boolean(y.peak),X=I?y.tiers.peak:y.tiers.offPeak,le=I?y.tiers.offPeak:y.tiers.peak,m=y.source==="recovered"?"billed rates":S?.source??"published card";c.costRates.replaceChildren(Pr(),ss(I?"peak now":"off-peak now",X,{active:!0,tier:I?"peak":"off-peak"}),ss(I?"off-peak":"peak",le,{active:!1,tier:I?"off-peak":"peak"}),Dr({...t,rates:S??t.rates},m)),c.costRates.title=`${m} · ${y.provider==="opencode-go"?"OpenCode Go":y.provider} peak: ${y.window}; peak is ${y.multiplier}× off-peak. ${y.holidayYear?`Chinese public holidays are off-peak (${y.holidayYear} calendar${y.holidayStale?"; update it for the current year":""}). `:""}${y.source==="recovered"?"rates recovered from this session’s step costs":"rates from the published price card"}.${S?.checkedAt?` Snapshot ${S.checkedAt}${Jr({rates:S})}.`:""}`;return}let ae=S.match==="recovered"?"billed":S.match==="override"?"manual":S.tier?`context >${oe(S.tier.minContext)}`:"list",W=S.tier?.rates?{...S,...S.tier.rates}:S;c.costRates.replaceChildren(Pr(),ss(ae,W),Dr(t,S.source)),c.costRates.title=Di(t,S.source)}function Gi(e,t,o){if(o?.tiers){let n=Boolean(o.peak),l=n?o.tiers.peak:o.tiers.offPeak,r=n?o.tiers.offPeak:o.tiers.peak,d=(i,p,f,b)=>{let h=T("div","rate-row");return h.dataset.tier=f,h.dataset.active=b?"true":"false",h.append(T("span","rate-name",i),T("span","rate-num",Te(p.input)),T("span","rate-num",Te(p.output)),T("span","rate-num",Te(p.cacheRead))),h},u=T("div","rate-row rate-head");u.append(T("span","rate-name","rates / 1M"),T("span","rate-num","in"),T("span","rate-num","out"),T("span","rate-num","cache")),c.costRates.replaceChildren(u,d(n?"peak now":"off-peak now",l,n?"peak":"off-peak",!0),d(n?"off-peak":"peak",r,n?"off-peak":"peak",!1)),c.costRates.title=`${o.provider==="opencode-go"?"OpenCode Go":o.provider} peak: ${o.window}; peak is ${o.multiplier}× off-peak. ${o.holidayYear?`Chinese public holidays are off-peak (${o.holidayYear} calendar${o.holidayStale?"; update it for the current year":""}). `:""}${o.source==="recovered"?"rates recovered from this session’s step costs":"rates from the published price card"}.`;return}c.costRates.replaceChildren(T("span","tier",t?`model rates / 1M · in ${Te(t.input)} · out ${Te(t.output)} · cache ${Te(t.cacheRead)}`:e.ratesNote==="nonLinear"?"model rates / 1M · multiple rates; no schedule":"model rates / 1M · —")),c.costRates.title=t?`recovered from this session's own step costs for ${t.model}`:e.rates?`the rates recovered so far are for ${e.rates.model}, not the session's current ${je}`:e.tariff?`the tariff shown so far is for ${e.tariff.model}, not the session's current ${je}`:e.ratesNote==="nonLinear"?"the step costs do not fit one linear price; this provider may charge tiers or a cache-write fee, and the meter has no published schedule for it":e.ratesNote==="noCache"?"no cache-read tokens yet; the fit cannot separate the cache rate":"not enough differently shaped steps to recover the model’s input, output and cache rates"}var Es="budget",Ee={session:null,turn:null},Gr=new Set,po=!0;function hs(e){return typeof e==="number"&&Number.isFinite(e)&&e>0?e:null}function Hi(e){return{session:hs(e?.session),turn:hs(e?.turn)}}function Hr(e){let t=String(e??"").trim().replace(/^\$/,"").trim();if(!t)return{value:null};let o=Number(t);return hs(o)===null?{error:"a dollar amount above 0, like 5 or 0.50"}:{value:o}}function on(e){let t=e?.cost??{},o=t.mode==="api"?ze:qt,n=typeof t.total==="number"?t.total:null,l=typeof t.lastTurn==="number"?t.lastTurn:null,r=Ee.session!==null&&n!==null&&n>=Ee.session,d=Ee.turn!==null&&l!==null&&l>=Ee.turn;if(c.costTotal.dataset.over=r?"true":"false",c.costTurn.dataset.over=d?"true":"false",r)c.costTotal.title=`${c.costTotal.title} · at or over your ${o(Ee.session)} session budget`;if(d)c.costTurn.title=`${c.costTurn.title} · at or over your ${o(Ee.turn)} turn budget`;let u=[],i=[];if(Ee.session!==null){if(i.push(`session ${n===null?"—":o(n)} of ${o(Ee.session)}`),n!==null)u.push(n/Ee.session)}if(Ee.turn!==null){if(i.push(`turn ${l===null?"—":o(l)} of ${o(Ee.turn)}`),l!==null)u.push(l/Ee.turn)}let p=c.budgetChip;if(!p.disabled)p.textContent=i.length===0?"set budget":u.length?`budget ${Math.round(Math.max(...u)*100)}%`:"budget set",p.title=i.length?`${i.join(" · ")} · click to change`:"warn when this session or one turn passes a dollar amount";if(p.dataset.over=r||d?"true":"false",!e||!Je)return;let f=[];if(r)f.push([`${Je}|session|${Ee.session}`,`this session reached your ${o(Ee.session)} budget (${o(n)})`]);if(d)f.push([`${Je}|turn|${e.turn?.startedAt??""}|${Ee.turn}`,`this turn reached your ${o(Ee.turn)} budget (${o(l)})`]);for(let[b,h]of f){if(Gr.has(b))continue;if(Gr.add(b),po)continue;ft.toast({kind:"info",message:`Gauge: ${h}`}).catch((y)=>{console.warn("gauge: the budget toast was refused",y)})}po=!1}function Fi(){let e=c.budgetForm,t={session:Ee.session===null?"":String(Ee.session),turn:Ee.turn===null?"":String(Ee.turn)},o=T("div","budget-fields"),n=T("div","budget-actions");e.replaceChildren(o,n);let l=Io(o,{label:"Session, $",value:t.session,placeholder:"no limit",onChange:(i)=>{t.session=i,l.update({error:void 0})}}),r=Io(o,{label:"Turn, $",value:t.turn,placeholder:"no limit",onChange:(i)=>{t.turn=i,r.update({error:void 0})}}),d=(i)=>(i.session===null&&i.turn===null?ft.storage.delete(Es):ft.storage.set(Es,i)).then(()=>{if(Ee=i,po=!0,Zr(),U)As(U);else on(null)}),u=(i)=>l.update({error:`not saved: ${i?.message??i}`});ct(n,{label:"Save",size:"xs",onClick:()=>{let i=Hr(t.session),p=Hr(t.turn);if(l.update({error:i.error}),r.update({error:p.error}),i.error||p.error)return;d({session:i.value,turn:p.value}).catch(u)}}),ct(n,{label:"Clear",size:"xs",variant:"ghost",onClick:()=>d({session:null,turn:null}).catch(u)}),e.hidden=!1,c.budgetChip.setAttribute("aria-expanded","true")}function Zr(){c.budgetForm.hidden=!0,c.budgetForm.replaceChildren(),c.budgetChip.setAttribute("aria-expanded","false")}var uo=null,Fr="";function Xi(e,t,o,n){let l=`${Math.round(t)}x${Math.round(o)}`;if(Fr===l&&uo)return uo;Fr=l;let r=[0.25,0.5,0.75].map((u)=>`<line data-n="time-${u}" x1="${(t*u).toFixed(1)}" y1="${n}" x2="${(t*u).toFixed(1)}" y2="${(o-n).toFixed(1)}" stroke="var(--oc-border)" stroke-width="1" opacity="0.5" data-role="time-grid" />`).join("");e.innerHTML=`<defs><linearGradient id="tm-live-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--oc-primary)" stop-opacity="0.38" /><stop offset="55%" stop-color="var(--oc-primary)" stop-opacity="0.12" /><stop offset="100%" stop-color="var(--oc-primary)" stop-opacity="0" /></linearGradient><clipPath id="tm-live-clip"><rect x="0" y="0" width="${t}" height="${o}" /></clipPath></defs><g data-n="scale"></g><path data-n="prefill" fill="none" stroke="var(--oc-muted)" stroke-width="3" opacity="0.55"><title>Reading prompt</title></path>`+r+`<line data-n="baseline" x1="0" x2="${t}" stroke="var(--oc-primary)" stroke-width="1.6" opacity="0.45" /><g data-n="scroll" clip-path="url(#tm-live-clip)"><path data-n="fill" fill="url(#tm-live-fill)" data-role="live-fill" /><path data-n="line" fill="none" stroke="var(--oc-primary)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" data-role="live-line" /></g><circle data-n="dot" r="2.6" fill="var(--oc-primary)" /><line data-n="main-avg" x1="0" x2="${t}" stroke="var(--oc-success)" stroke-width="1" stroke-dasharray="1 4" opacity="0.5" data-role="live-main-avg" /><text data-n="main-avg-label" x="${t-2}" text-anchor="end" fill="var(--oc-success)" font-size="9.5" opacity="0.8"></text><line data-n="main-peak" x1="0" x2="${t}" stroke="var(--oc-error)" stroke-width="1" stroke-dasharray="1 4" opacity="0.45" data-role="live-main-peak" /><text data-n="main-peak-label" x="${t-2}" text-anchor="end" fill="var(--oc-error)" font-size="9.5" opacity="0.8"></text><line data-n="avg" x1="0" x2="${t}" stroke="var(--oc-success)" stroke-width="1" stroke-dasharray="3 3" opacity="0.7" data-role="live-avg" /><text data-n="avg-label" x="${t-2}" text-anchor="end" fill="var(--oc-success)" font-size="9.5" opacity="0.85"></text><line data-n="peak" x1="0" x2="${t}" stroke="var(--oc-error)" stroke-width="1" stroke-dasharray="2 3" opacity="0.65" data-role="live-peak" /><text data-n="peak-label" x="${t-2}" text-anchor="end" fill="var(--oc-error)" font-size="9.5" opacity="0.95"></text><line data-n="cross" stroke="var(--oc-fg)" opacity="0.35" stroke-width="1" data-role="live-cross" /><circle data-n="cross-dot" r="3" fill="var(--oc-fg)" data-role="live-cross-dot" />`;let d={};for(let u of e.querySelectorAll("[data-n]"))d[u.getAttribute("data-n")]=u;return uo=d,d}var Re=(e,t)=>e.setAttribute("visibility",t?"visible":"hidden"),jo=(e)=>{e.setAttribute("visibility","hidden"),e.removeAttribute("d")},Vi=(e,t,o)=>{e.setAttribute("y1",t.toFixed(1)),e.setAttribute("y2",t.toFixed(1)),e.setAttribute("x2",o)};function Bi(e,t,o,n){let l=[];for(let u of e){if(u.y===null){if(Re(u.line,!1),Re(u.label,!1),u.label.textContent!=="")u.label.textContent="";continue}if(Vi(u.line,u.y,t),u.label.textContent!==u.text)u.label.textContent=u.text;l.push(u)}l.sort((u,i)=>u.y-i.y);let r=-1/0;for(let u of l){let i=u.y<n+10?u.y+11:u.y-4;if(i<r+11)i=r+11;u.labelY=i,r=i}let d=r-(o-2);if(d>0)for(let u of l)u.labelY-=d;for(let u of l)u.label.setAttribute("y",u.labelY.toFixed(1)),Re(u.label,!0),Re(u.line,!0)}function ei(e,t,o,n){return Tr(e,o-2*n).map((l)=>{let r=o-n-l.share*(o-2*n);return`<line x1="0" x2="${t}" y1="${r.toFixed(1)}" y2="${r.toFixed(1)}" stroke="var(--oc-border)" stroke-dasharray="2 4" opacity="0.6" /><text x="2" y="${(r<n+10?r+10:r-3).toFixed(1)}" fill="var(--oc-muted)" font-size="8.5" data-role="grid-label">${l.label}</text>`}).join("")}function Wi(e){if(e.turn?.peakStep!==void 0)return e.turn.peakStep;let t=e.turn?.startedAt;if(!t)return null;let o=null;for(let n of Array.isArray(e.steps)?e.steps:[])if(!n.aborted&&n.at>=t&&n.tps>(o?.tps??0))o=n;return o}function rs(e,t,o,n,l){let r=Number.isFinite(o)?$o(n-o):"",d=l?` · ${oe(l.tokens)} tok in ${Tt(l.ms)}${l.sub?" · subagent":""}`:"";return`${e} ${Math.round(t)} t/s${d}${r?` · ${r} ago`:""}`}function Xr(e,t){if(!e.dataset.label)e.dataset.label=e.textContent;e.textContent=t,clearTimeout(e.flashTimer),e.flashTimer=setTimeout(()=>{if(e.dataset.label)e.textContent=e.dataset.label},1200)}function Ki(e){let t=e.totals??{},o=e.cost??{},n=[`**Gauge — ${ps||e.session||"session"}**`,"","| | |","|---|---|",`| Session | ${ps||e.session||"—"} |`,`| In | ${oe(t.input)} |`,`| Out | ${oe(t.output)} |`,`| Think | ${oe(t.reasoning)} |`,`| Total out | ${oe((t.output??0)+(t.reasoning??0))} |`,`| Cache | ${oe(t.cacheRead)} |`,`| Cache hit | ${lt(t.cacheHitRate??0,2)} |`,`| TTFT | ${Tt(e.live?.ttftMs??0)||"—"} |`,`| Consumed | ${oe(t.consumed??0)} |`];if(o.rates?.name)n.push(`| Model | ${o.rates.name} |`);if(o.mode==="api"&&typeof o.total==="number")n.push(`| At list price | ${o.lowerBound?"≥ ":""}$${o.total.toFixed(4)} |`);if(o.unpriced?.length)n.push(`| No published price | ${o.unpriced.map((l)=>l.model||l.provider||"unknown model").join(", ")} |`);if(e.historyPartial||(e.subagents?.partial??0)>0)n.push("| Note | history is partial |");if(n.push(`| At | ${Yr()} |`),typeof o.billed?.total==="number")n.push(`| Billed | $${o.billed.total.toFixed(4)} |`);return n.join(`
`)}function Ot(e){if(!c.output.open)return;let t=c.live,o=Math.max(140,t.clientWidth||300),n=Math.max(110,t.clientHeight||112),l=8;t.setAttribute("viewBox",`0 0 ${o} ${n}`);let r=Xi(t,o,n,l),d=$e>300500&&Array.isArray(e.pointsWide)?e.pointsWide:$e>vt+500&&Array.isArray(e.pointsLong)?e.pointsLong:e.points,u=Array.isArray(d)?d:[],i=Ts(e),p=i-$e,f=Math.round($e/1000);c.axisFrom.textContent=f>=3600?"1 h ago":f>=120?`${Math.floor(f/60)} min ago`:`${f} s ago`;let b=no(e.recording,e.generatedAt);c.axisTo.textContent=b?"ended":"now",c.axisTo.title=b?qr(b):"",Ho(r.prefill,e.gauge?.bands,p,i,o);let h=u.filter((A)=>A.t>=p&&A.t<=i),y=h.reduce((A,Q)=>Math.max(A,Q.v),0),S=e.rates??{};S.avg=Number(S.avg)||0,S.peak=Number(S.peak)||0;let D=e.rates?.main??null,w=Number(D?.avg)||0,ae=Number(D?.peak)||0,W=co==="turn"?Wi(e):null,I=W?.tps??S.peak,X=W?.at??S.peakAt;if(h.length>0&&h.every((A)=>A.v===0)&&xt===null&&jt===null){let Q=`${e.session??Je??""}|${o}|${n}|${$e}|${co}|${Boolean(W)}|${I}|${X??""}|${S.avg}|${w}|${ae}|${D?.peakAt??""}|${Math.floor(i/1000)}`;if(Q===Jo)return;Jo=Q}else Jo=null;jr=i,_s=o,ds=Math.max(1,Math.ceil(zr/$e*o));let m=[];for(let A of h){let Q=m[m.length-1],Me=Q===void 0?A.v:Q+(A.v-Q)*0.3;m.push(Me)}let ne=h[h.length-1];if(ne&&ne.v===0&&m.length)m[m.length-1]=0;let j=0,te=null;for(let A=0;A<m.length;A+=1){if(m[A]<=j)continue;j=m[A],te=h[A].t}let Z=Math.max(I,j),se=j>I,x=se?te:X,E=se?"live peak":W?"turn peak":"total peak",k=eo(Math.max(Z,S.avg,w)),re=(A)=>Xt(A,k),ee=(A)=>n-l-re(A)*(n-l*2),he=k!==Nr;Nr=k;let F=Li(h.map((A,Q)=>({t:A.t,v:re(m[Q])})),performance.now(),Fe.matches||he),ye=(A)=>n-l-F[A].v*(n-l*2),V=(A)=>(A.t-p)/$e*o,we=n-l,M=j>0?`${k}|${o}|${n}`:"";if(r.scale.dataset.key!==M)r.scale.dataset.key=M,r.scale.innerHTML=M?ei(k,o,n,l):"";let be=o>=220,de=ae>0&&ae<=k?ee(ae):null,J=Z>0?ee(Z):null,G=[{line:r["main-avg"],label:r["main-avg-label"],y:w>0?ee(w):null,text:`main avg ${Math.round(w)} t/s`},{line:r["main-peak"],label:r["main-peak-label"],y:de,text:rs("main peak",ae,be?D?.peakAt:null,i)},{line:r.avg,label:r["avg-label"],y:S.avg>0&&S.avg<=k?ee(S.avg):null,text:`total avg ${Math.round(S.avg)} t/s`},{line:r.peak,label:r["peak-label"],y:J,text:rs(E,Z,be?x:null,i)}];Bi(G,o,n,l);let Oe=null;if(xt!==null&&m.length>1){let A=0;for(let Q=1;Q<h.length;Q+=1)if(Math.abs(V(h[Q])-xt)<Math.abs(V(h[A])-xt))A=Q;Oe={x:V(h[A]),y:ye(A),value:h[A].v,at:h[A].t}}if(Oe){let A=r.cross;A.setAttribute("x1",Oe.x.toFixed(1)),A.setAttribute("x2",Oe.x.toFixed(1)),A.setAttribute("y1",String(l)),A.setAttribute("y2",we.toFixed(1)),r["cross-dot"].setAttribute("cx",Oe.x.toFixed(1)),r["cross-dot"].setAttribute("cy",Oe.y.toFixed(1)),Re(A,!0),Re(r["cross-dot"],!0)}else Re(r.cross,!1),Re(r["cross-dot"],!1);if(m.length>1){let A=F.map((Ue,ht)=>({x:V(h[ht]),y:ye(ht)})),Q=Do(A),Me=A[0],xe=A[A.length-1],Be=xe.x<o?o:xe.x,Et=Math.max(xe.x,o+ds),yt=Et>xe.x?`${Q} L ${Et.toFixed(1)},${xe.y.toFixed(1)}`:Q;r.line.setAttribute("d",yt),r.fill.setAttribute("d",`${yt} L ${Et.toFixed(1)},${we.toFixed(1)} L ${Me.x.toFixed(1)},${we.toFixed(1)} Z`),r.dot.setAttribute("cx",Be.toFixed(1)),r.dot.setAttribute("cy",xe.y.toFixed(1)),Re(r.line,!0),Re(r.fill,!0),Re(r.dot,!0),Re(r.baseline,!1)}else if(m.length===1)r.dot.setAttribute("cx",o.toFixed(1)),r.dot.setAttribute("cy",ye(0).toFixed(1)),Re(r.dot,!0),jo(r.line),jo(r.fill),Re(r.baseline,!1);else Re(r.dot,!1),jo(r.line),jo(r.fill),Re(r.baseline,!0);let Pe=(A)=>jt===null||A===null?1/0:Math.abs(jt-A),Qe=Pe(de),ke=Pe(J);if(Math.min(Qe,ke)<6){let A=Qe<ke,Q=A?ae:Z,Me=A?D?.peakAt:x,xe=!A&&se?null:!A&&W?W:(e.steps??[]).find((Be)=>!Be.aborted&&(!A||!Be.sub)&&Math.abs(Be.tps-Q)<0.05&&(Me==null||Be.at===Me));c.peak.textContent=rs(A?"main peak":E,Q,Me,i,xe)}else c.peak.textContent=Oe?`${Math.round(Oe.value)} t/s · ${Math.max(0,Math.round((i-Oe.at)/1000))} s ago`:y>0?`live peak ${oe(y)} t/s`:"";if(r.scroll)r.scroll.setAttribute("transform","translate(0 0)"),us=0}function zi(e){let t=`${Math.round(e.tps)} t/s${Number.isFinite(e.in)?` · in ${oe(e.in)}`:""} · out ${oe(e.tokens)} in ${Tt(e.ms)}`,o=Qo(e.at);if(o)t+=` · ${o}`;if(e.cost>0)t+=` · ${qt(e.cost)}`;if(e.sub)t+=" · subagent";return t}function _t(e){let t=Array.isArray(e.steps)?e.steps:[],o=e.stepsKnown??t.length;if(c.stepsCount.textContent=`${o} step${o===1?"":"s"}`,!c.history.open)return;let n=c.stepsChart,l=Math.max(140,n.clientWidth||300),r=Math.max(86,n.clientHeight||86),d=6;n.setAttribute("viewBox",`0 0 ${l} ${r}`);let u=t.filter((E)=>E.tps&&E.tps>0&&!E.aborted).filter((E)=>!ve||E.sub===ve),i=Math.max(0,u.length-pt);tt=tt===0?u.length:Math.min(u.length,tt+i),pt=u.length;let p=Math.min(u.length,Math.max(1,Math.round(tt))),f=p>=u.length?0:p,b=Math.max(0,u.length-p);qe=Math.min(b,Math.max(0,qe));let h=u.length-Math.round(qe),y=Math.max(0,h-p),S=u.slice(y,h),D=`${ve??""}|${y}|${h}`;if(ve)c.stepsCount.title="showing one subagent's steps";else c.stepsCount.title=(e.subagents?.loading??0)>0||(e.subagents?.partial??0)>0||e.historyPartial?"history is partial; the count is a lower bound":f?qe>0?`zoomed in: ${f} of ${t.length} steps drawn, ending ${Math.round(qe)} back`:`zoomed in: the last ${f} of ${t.length} steps are drawn`:o>t.length?`the last ${t.length} steps are drawn`:"every step the meter keeps";if(Ye!==null&&Ye>=S.length)Ye=null;let w=Ye;if(S.length===0){if(c.stepsAvg.textContent="",c.stepsPeak.textContent="",c.stepsAxis.hidden=!0,c.stepsHover.hidden=!0,c.stepsHover.textContent="",lo=[],zt=0,Kt=[],Le=null,Ye=null,e.steps===ao&&f===Bo&&D===Wo&&l===Ko&&r===zo)return;ao=e.steps,Bo=f,Wo=D,Ko=l,zo=r,Wt=null;let E=ve?"no rated steps for this subagent yet":t.length>0||o>0?"no rated steps yet":"no finished steps yet";n.innerHTML=`<text x="${(l/2).toFixed(1)}" y="${(r/2).toFixed(1)}" text-anchor="middle" fill="var(--oc-muted)" font-size="11">${E}</text>`;return}c.stepsAxis.hidden=!1;let ae=S[0]?.at??e.stepsFrom;c.stepsStart.textContent=ae?`start ${Qo(ae)}`:"",c.stepsStart.title="the first step on the chart";let W=S.at(-1)?.at??null,I=qe===0;c.stepsNow.textContent=I?`now ${Qo(Date.now())}`:`last ${Qo(W)}`,c.stepsNow.title=I?"the current time":"the newest step on the chart";let X=S.reduce((E,k)=>E+k.tokens,0),le=S.reduce((E,k)=>E+k.ms,0),m=le>0?X/le*1000:0,ne=S.reduce((E,k)=>Math.max(E,k.tps),0),j=eo(ne),te=l/S.length,Z=Math.max(1,Math.min(14,te-1));if(c.stepsAvg.textContent=m>0?`steps avg ${Math.round(m)} t/s`:"",c.stepsPeak.textContent=ne>0?`steps peak ${Math.round(ne)} t/s`:"",w===null)c.stepsHover.hidden=!0,c.stepsHover.textContent="",c.stepsStart.hidden=!1,c.stepsNow.hidden=!1;else c.stepsHover.hidden=!1,c.stepsHover.textContent=zi(S[w]),c.stepsStart.hidden=!0,c.stepsNow.hidden=!0;lo=S,zt=te;let se=e.steps===ao&&f===Bo&&D===Wo&&l===Ko&&r===zo;if(se&&w===Wt)return;if(se&&Kt.length===S.length){let E=(re)=>re===w?1:0.4+0.6*(re/Math.max(1,Kt.length-1)),k=(re)=>{let ee=Kt[re];if(!ee)return;if(ee.setAttribute("opacity",E(re).toFixed(2)),re===w)ee.setAttribute("data-role","step-hover");else ee.removeAttribute("data-role")};if(Wt!==null)k(Wt);if(w===null)Le?.remove(),Le=null;else{if(k(w),!Le)Le=document.createElementNS("http://www.w3.org/2000/svg","rect"),Le.setAttribute("y","0"),Le.setAttribute("height",String(r)),Le.setAttribute("fill","var(--oc-fg)"),Le.setAttribute("opacity","0.08"),Le.setAttribute("data-role","step-hover-col"),n.insertBefore(Le,Kt[0]??null);Le.setAttribute("x",(w*te).toFixed(1)),Le.setAttribute("width",te.toFixed(1))}Wt=w;return}ao=e.steps,Bo=f,Wo=D,Ko=l,zo=r,Wt=w;let x=[ei(j,l,r,d)];if(w!==null)x.push(`<rect x="${(w*te).toFixed(1)}" y="0" width="${te.toFixed(1)}" height="${r}" fill="var(--oc-fg)" opacity="0.08" data-role="step-hover-col" />`);if(S.forEach((E,k)=>{let re=Math.max(1.5,Xt(E.tps,j)*(r-d*2)),ee=k*te+(te-Z)/2,he=r-d-re,F=E.sub?"var(--oc-info)":"var(--oc-primary)",ye=k===w?1:0.4+0.6*(k/Math.max(1,S.length-1)),V=k===w?' data-role="step-hover"':"";x.push(`<rect data-bar="step" x="${ee.toFixed(1)}" y="${he.toFixed(1)}" width="${Z.toFixed(1)}" height="${re.toFixed(1)}" rx="1.5" fill="${F}" opacity="${ye.toFixed(2)}"${V} />`)}),m>0){let E=r-d-Xt(m,j)*(r-d*2);x.push(`<line data-role="step-avg" x1="0" y1="${E.toFixed(1)}" x2="${l}" y2="${E.toFixed(1)}" stroke="var(--oc-success)" stroke-width="1" stroke-dasharray="3 3" opacity="0.75" />`)}if(ne>0){let E=r-d-Xt(ne,j)*(r-d*2);x.push(`<line data-role="step-peak" x1="0" y1="${E.toFixed(1)}" x2="${l}" y2="${E.toFixed(1)}" stroke="var(--oc-error)" stroke-width="1" stroke-dasharray="2 3" opacity="0.7" />`)}n.innerHTML=x.join(""),Kt=[...n.querySelectorAll('rect[data-bar="step"]')],Le=n.querySelector('rect[data-role="step-hover-col"]')}var ji={tool:"tool","waiting-permission":"permission","waiting-question":"question"};function qi(e){if(e.status==="streaming")return e.tps>=1?`${Math.round(e.tps)} t/s`:"thinking";return ji[e.status]??""}var dt=new Map;function Yi(){let e=c.subsDetail;e.hidden=!1,e.style.maxHeight="0px",e.style.opacity="0",requestAnimationFrame(()=>{e.style.maxHeight=`${e.scrollHeight}px`,e.style.opacity="1"}),setTimeout(()=>{if(!ot)return;e.style.maxHeight="none"},240)}function Vr(){let e=c.subsDetail;if(e.hidden)return;e.style.maxHeight=`${e.scrollHeight}px`,e.style.opacity="1",requestAnimationFrame(()=>{e.style.maxHeight="0px",e.style.opacity="0"}),setTimeout(()=>{if(ot)return;e.hidden=!0,e.style.maxHeight="",e.style.opacity=""},220)}function ti(e){let t=Array.isArray(e?.models)?e.models:[];if(t.length<2){c.models.hidden=!0;return}c.models.hidden=!1,c.modelsMeta.textContent=`${t.length} models`;let o=[];for(let n of t){let l=T("div","model-row"),r=T("span","model-name",n.name||n.model||"model");r.title=`${n.provider}/${n.model}`;let d=T("span","model-value",`$${(n.apiValue??0).toFixed(2)}`),u=T("span","model-meta"),i=n.drift?` · drift ${(n.drift*100).toFixed(1)}%`:"";u.textContent=`${oe(n.consumed??0)} tok · billed ${qt(n.billed??0)}${i}`,l.append(r,d,u),o.push(l)}c.modelsList.replaceChildren(...o)}function gs(e,t=0){let o=Array.isArray(e)?e:[];if(!ot||o.length===0){if(!ot&&c.subsDetail.hidden)c.subsDetailList.replaceChildren(),c.subsDetailMeta.textContent="",Ut="";return}c.subsDetail.hidden=!1,c.subsDetailMeta.textContent=`${Math.max(o.length,t)} in this tree`;let n=o.map((i)=>`${i.id}:${i.steps}:${i.lastAt}:${i.cost}:${i.status}:${i.consumed}`).join("|");if(n===Ut)return;Ut=n;let l=Date.now(),r=[],d=c.subsDetailList.contains(document.activeElement)?document.activeElement.dataset.member:null,u=null;for(let i of o){let p=T("div","sub-detail");if(p.dataset.member=i.id,ve===i.id)p.dataset.selected="true";if(p.setAttribute("role","button"),p.tabIndex=0,p.setAttribute("aria-pressed",ve===i.id?"true":"false"),d===i.id)u=p;let f=()=>{if(ve=ve===i.id?null:i.id,ve)c.history.open=!0;if(Ut="",U)gs(U.subagents?.members??[]),_t(U)};p.addEventListener("click",f),p.addEventListener("keydown",(W)=>{if(W.key!=="Enter"&&W.key!==" ")return;W.preventDefault(),f()});let b=T("div","sub-detail-head"),h=T("i","dot");h.dataset.state=es(i.status);let y=T("span","sub-detail-title",i.title||i.id||"subagent");y.title=i.title||i.id||"";let S=i.lastAt?$o(l-i.lastAt):"",D=T("span","sub-detail-when",!i.lastAt?"never":S?`${S} ago`:"just now");b.append(h,y,D);let w=T("div","sub-detail-stats"),ae=i.steps>0?` · ${i.steps} step${i.steps===1?"":"s"}`:"";w.textContent=`${oe(i.consumed??0)} tokens · ${i.cost>0?qt(i.cost):"$0"} billed · avg ${Math.round(i.avgTps??0)} t/s · peak ${Math.round(i.peakTps??0)} t/s${ae}`,p.append(b,w),r.push(p)}c.subsDetailList.replaceChildren(...r),u?.focus()}function oi(e,t,o){if(c.legend.hidden=o===0,e.length===0){let d=dt.size;for(let[u,i]of dt)Br(u,i.node),dt.delete(u);if(c.subsMore?.parentNode)c.subsMore.remove();if(!d)c.subsBlock.hidden=!0;else setTimeout(()=>{if(dt.size===0)c.subsBlock.hidden=!0},160);return}c.subsBlock.hidden=!1,c.subsMeta.textContent=t<o?`${t} running · ${o} total`:`${t} running`;let n=e.slice(0,6),l=new Set(n.map((d)=>d.id));for(let[d,u]of dt){if(l.has(d))continue;Br(d,u.node),dt.delete(d)}for(let d of n){let u=c.subsList.querySelector(`[data-sub="${d.id}"]`),i=dt.get(d.id);if(i&&i.node!==u)i=void 0,dt.delete(d.id);if(u&&!i)u.remove();if(!i){let p=T("div","sub-row");p.dataset.sub=d.id;let f=T("i","dot"),b=T("span","sub-title"),h=T("span","sub-rate");p.append(f,b,h),i={dot:f,node:p,rate:h,title:b},dt.set(d.id,i),p.classList.add("sub-in"),p.addEventListener("animationend",()=>p.classList.remove("sub-in"),{once:!0}),setTimeout(()=>p.classList.remove("sub-in"),220)}i.dot.dataset.state=es(d.status),i.title.textContent=d.title||"subagent",i.title.title=d.title||d.id||"",i.rate.textContent=qi(d),c.subsList.append(i.node)}let r=t>n.length?`+${t-n.length} more`:"";if(r){if(!c.subsMore)c.subsMore=T("div","sub-more");c.subsMore.textContent=r,c.subsList.append(c.subsMore)}else if(c.subsMore?.parentNode)c.subsMore.remove()}function Br(e,t){if(t.dataset.leaving===e)return;t.dataset.leaving=e,t.classList.add("sub-out");let o=()=>t.remove();t.addEventListener("animationend",o,{once:!0}),setTimeout(o,200)}function ni(){if(Zo?.dispose(),Zo=null,Nt)Nt.textContent=""}function en(e,t,o,n){if(Zo)return;Zo=e==="empty"?Jn(Nt,{title:o,body:n}):Qn(Nt,{tone:t,title:o,body:n})}function As(e){if(!c)return;if(e.ok===!1){c.app.hidden=!0,en("banner","warning","Gauge cannot read this session",e.error||"OpenCode access is not available.");return}if(ni(),c.app.hidden=!1,c.face.render(e),!je&&e.cost?.rates?.model)je=e.cost.rates.model;let t=(e.live?.charsPerSecond??0)<5,o=e.subagents??{count:0,running:0,loading:0,streaming:0,tool:0,active:[]},n=Array.isArray(o.active)?o.active:[],l=o.running??n.length,r=o.loading??0,d=o.partial??0,u=Boolean(e.historyPartial);if(c.statusLabel.textContent=e.gauge?.prompt&&t?"working":fs[e.status]??fs.idle,e.turn?.active&&e.turn.startedAt){let le=$o(Ts(e)-e.turn.startedAt);if(le)c.statusLabel.textContent+=` · ${le}`}Ss=e.status==="streaming"&&!t,c.tpsSub.textContent=e.status==="streaming"?t?e.live?.subagent?"a subagent is thinking · nothing streamed in the last 3 s":"thinking · nothing streamed in the last 3 s":e.live?.subagent?`${o.streaming>1?`${o.streaming} subagents are`:"a subagent is"} generating · ~${oe(e.live?.charsPerSecond??0)} chars/s`:`last 3 s · ~${oe(e.live?.charsPerSecond??0)} chars/s`:e.status==="tool"?e.live?.subagent?"a subagent is running a tool · the model is not streaming":"a tool is running · the model is not streaming":e.status==="waiting-permission"?"paused on a permission request":e.status==="waiting-question"?"paused on a question":e.loading?"reading this session’s history":"no generation right now";let i=Array.isArray(o.members)?o.members:[];if(ve&&!i.some((le)=>le.id===ve))ve=null;Ot(e),_t(e),oi(n,l,o.count??0);let p=Math.max(i.length,o.count??0);c.subsToggle.hidden=p===0,c.subsToggle.textContent=`${p} subagent${p===1?"":"s"}`,c.subsToggle.dataset.filtered=ve?"true":"false",c.subsToggle.title=ve?"the step chart is filtered to one subagent; open the list to change it":"every subagent session in this tree",gs(i,o.count??0);let f=e.live?.lastStep,b=Number.isFinite(e.turn?.consumed)?e.turn.consumed:null,h=b===null?"":` · ${oe(b)} tok`,y=f?.sub?" · subagent":(e.subagents?.count??0)>0?" · main":"",S=typeof e.cost?.lastTurn==="number"?` · ${e.cost.turnLowerBound?"≥ ":""}${qt(e.cost.lastTurn)} at list`:"",D=e.gauge?.engineTps;if(D>0||Number.isFinite(f?.tps))c.lastRate.textContent=D>0?`engine ${D.toFixed(1)} t/s`:`last ${Math.round(f.tps)} t/s`,c.lastRest.textContent=` · ${Tt(f?.ms)}${h}${y}${S}`;else c.lastRate.textContent="",c.lastRest.textContent=f?`last step ${Tt(f.ms)}${h} · too short to rate${y}${S}`:"no finished step yet";if(to(ms,e),e.gauge?.prompt&&t)c.tpsSub.textContent="reading the prompt · no output streaming";c.sessionCount.textContent=`${oe(e.totals?.consumed)} tokens`,c.costSummary.textContent=Number.isFinite(e.cost?.billed?.total)?`${ze(e.cost.billed.total)} billed`:"",Qr(e),ti(e.cost),on(e);let w=e.totals??{},W=e.status==="streaming"||e.status==="tool"||e.status==="waiting-permission"||e.status==="waiting-question"?"live":w.source==="history"?"from history":"";c.source.textContent=W;let I=e.recording??null,X=!Array.isArray(e.points)||e.points.length===0;c.foot.textContent=e.error?`cannot read history: ${e.error}`:I?.error?`unable to save graph: ${I.error}`:r>0?`reading ${r} subagent histor${r===1?"y":"ies"}`:d>0?`${d} subagent histor${d===1?"y is":"ies are"} partial`:u?"history is partial":I?.state==="unrecorded"&&e.status==="idle"&&X?"no live recording yet · the next turn records automatically":e.stream?.state==="open"?"live from OpenCode events":e.stream?.state==="retrying"?"events reconnecting":e.stream?.state==="off"?"totals update each turn · live rate unavailable":"connecting to OpenCode events"}function Ji(e){c.app.hidden=!0;let t=e instanceof v?e.code:"",o=e instanceof Error?e.message:String(e);if(t==="NO_SERVICE"||t==="NOT_GRANTED"||t==="SERVICE_FAILED"||t==="DISABLED"){en("banner","warning","The token service is not running",t==="SERVICE_FAILED"?`The local service stopped: ${o}`:"Open Settings → Extensions → Gauge and allow the local service, then reopen this panel.");return}en("banner","error","Gauge could not read the session",o)}var tn=0,Rt=0;function si(){if(Rt+=1,Yo=!1,qo)clearTimeout(qo);qo=null}function Qi(){if(si(),!Je)return;let e=Rt,t=async()=>{if(e!==Rt)return;if(await ri(),e!==Rt||!Je)return;let n=U&&(U.status==="streaming"||U.status==="tool")?Cr:1000,l=tn>0?Math.min(5000,Cr*2**Math.min(4,tn)):n;qo=setTimeout(()=>void t(),l)};t()}async function ri(){if(!Je||Yo||document.hidden)return;let e=Je,t=Rt;Yo=!0;try{let o=await ft.serviceRequest({method:"GET",path:"/state",query:{session:e,steps:String(ls),model:Wr}});if(t!==Rt)return;let n=JSON.parse(o.body);if(Array.isArray(n.steps))cs=n.steps,ls=n.stepsSeq;else n.steps=cs;n.points=Vt(n),n.pointsWide=n.seriesWide?Vt(n,"seriesWide"):null,n.pointsLong=n.seriesLong?Vt(n,"seriesLong"):null,U=n,Kr=performance.now(),tn=0,As(n)}catch(o){if(t!==Rt)return;tn+=1,Ji(o)}finally{if(t===Rt)Yo=!1}}ft.onReady((e)=>{if(Fn(e,document.documentElement),document.documentElement.dataset.pointer=e.device?.pointer??"",!as){as=!0,c=$i(),ms=Go(c.grid),c.output.addEventListener("toggle",()=>{if(U)Ot(U)}),c.history.addEventListener("toggle",()=>{if(U)_t(U)});let t=new ResizeObserver(()=>{if(U)Ot(U),_t(U)});t.observe(c.live),t.observe(c.stepsChart),c.live.addEventListener("pointermove",(r)=>{let d=c.live.getScreenCTM();if(!d)return;let u=new DOMPoint(r.clientX,r.clientY).matrixTransform(d.inverse());if(xt=u.x,jt=u.y,U)Ot(U)}),c.live.addEventListener("pointerleave",()=>{if(xt=null,jt=null,U)Ot(U)}),c.live.addEventListener("wheel",(r)=>{if(!U)return;r.preventDefault(),Fo=!0;let d=r.deltaY>0?Ir:1/Ir;ut=Math.min(Ni,Math.max(vt,ut*d)),os=performance.now()+wt()},{passive:!1}),c.live.addEventListener("pointerenter",()=>{Fo=!0}),c.live.addEventListener("pointerleave",()=>{Fo=!1,os=performance.now()+wt()}),c.stepsChart.addEventListener("wheel",(r)=>{if(!U)return;r.preventDefault(),Xo=!0;let d=Math.min(Ur,pt||Ur),u=At>0?At:pt||d,i=r.deltaY<0?Math.max(d,u*0.8):Math.min(pt||d,u*1.25);At=i>=(pt||d)-0.5?0:i,Vo=performance.now()+wt()},{passive:!1}),c.stepsChart.addEventListener("pointerenter",()=>{Xo=!0}),c.stepsChart.addEventListener("pointerleave",()=>{Xo=!1,Vo=performance.now()+wt()}),c.subsDetail.addEventListener("focusin",()=>{ns=performance.now()+wt()}),c.subsToggle.addEventListener("click",()=>{if(ot=!ot,Ut="",ns=performance.now()+wt(),U)gs(U.subagents?.members??[]);if(ot)Yi();else Vr()}),c.footCopy.addEventListener("click",async()=>{if(!U)return;let r=Ki(U);try{if(typeof ft.writeClipboard==="function")await ft.writeClipboard(r);else await navigator.clipboard.writeText(r);Xr(c.footCopy,"copied")}catch(d){c.footCopy.title=String(d?.message??d),Xr(c.footCopy,"copy failed")}}),c.budgetChip.setAttribute("aria-expanded","false"),ft.storage.get(Es).then((r)=>{if(Ee=Hi(r),po=!0,c.budgetChip.disabled=!1,U)As(U);else on(null)}).catch((r)=>{c.budgetChip.title=`budget unavailable: ${r?.message??r}`,console.warn("gauge: could not read the budget",r)}),c.budgetChip.addEventListener("click",()=>{if(c.budgetForm.hidden)Fi();else Zr()}),c.footCeiling.addEventListener("click",()=>{if(co=co==="session"?"turn":"session",c.footCeiling.textContent=co==="turn"?"turn peak":"tree peak",U)Ot(U)}),c.stepsChart.addEventListener("pointermove",(r)=>{if(lo.length===0||!(zt>0))return;let d=r.clientX-c.stepsChart.getBoundingClientRect().left,u=Math.min(lo.length-1,Math.max(0,Math.floor(d/zt)));if(u===Ye)return;if(Ye=u,U)_t(U)}),c.stepsChart.addEventListener("pointerleave",()=>{if(Ye===null)return;if(Ye=null,U)_t(U)}),c.stepsChart.addEventListener("pointerdown",(r)=>{if(!U||lo.length===0||!(zt>0))return;bt={pan:qe,x:r.clientX,slot:zt},c.stepsChart.setPointerCapture?.(r.pointerId)}),c.stepsChart.addEventListener("pointermove",(r)=>{if(!bt)return;r.preventDefault();let d=(r.clientX-bt.x)/bt.slot;qe=Math.max(0,bt.pan+d),Ye=null,_t(U)});let o=()=>{if(!bt)return;bt=null,Vo=performance.now()+wt()};c.stepsChart.addEventListener("pointerup",o),c.stepsChart.addEventListener("pointercancel",o);let n=0,l=(r)=>{requestAnimationFrame(l);let d=n?Math.min(200,r-n):16;if(n=r,c&&!document.hidden){let u=performance.now();if(!Fo&&ut!==vt&&u>os)ut=vt;let i=$e!==ut;if(i){let b=Fe.matches?1:1-Math.exp(-d/wr);if($e+=(ut-$e)*b,Math.abs(ut-$e)<40)$e=ut}let p=Ss||i||xt!==null;if(U&&c.output.open&&(!Fe.matches||i)&&Ar(p,Lr,u,zr))Lr=u,Ot(U);if(!Fe.matches&&U&&c.output.open&&uo?.scroll){let b=Ts(U)-jr,h=_s>0?b/$e*_s:0,y=Math.round(Math.max(0,Math.min(ds,h))*100)/100;if(y!==us)us=y,uo.scroll.setAttribute("transform",`translate(${(-y).toFixed(2)} 0)`)}if(ot&&!c.subsDetail.matches(":hover")&&!c.subsDetail.contains(document.activeElement)&&u>ns)ot=!1,Ut="",Vr();if(!Xo&&(At!==0||qe>0)&&u>Vo)At=0,qe=0;let f=At>0?At:pt;if(pt>0&&Math.abs(tt-f)>0.5){let b=Fe.matches?1:1-Math.exp(-d/wr);if(tt+=(f-tt)*b,Math.abs(tt-f)<0.5)tt=f;if(U)_t(U)}}};if(requestAnimationFrame(l),c.footClock){let r=Intl.DateTimeFormat().resolvedOptions().timeZone;c.footClock.title=r?`your time · ${r}`:"your time";let d=()=>{if(c&&!document.hidden)c.footClock.textContent=Yr()};d(),setInterval(d,1000)}}c.face.configure(e)});ft.onSession((e)=>{if(!as)return;let t=e?.model;Wr=typeof t==="string"?t:"",ps=typeof e?.title==="string"?e.title:"",je=typeof t==="string"?t.replace(/^.*\//,""):typeof t?.name==="string"?t.name:"";let o=e?.id??null;if(o===Je&&(o||Nt.childNodes.length))return;c.face.reset();for(let n of c.app.querySelectorAll("details[open]"))n.open=!1;if(Ss=!1,c.lastRate.textContent="",c.lastRest.textContent="no finished step yet",cs=[],ls=-1,$e=vt,ut=vt,At=0,tt=0,pt=0,qe=0,bt=null,ve=null,ot=!1,Ut="",c.subsDetail.hidden=!0,c.subsDetail.style.maxHeight="",c.subsDetail.style.opacity="",c.subsDetailList.replaceChildren(),c.subsDetailMeta.textContent="",c.subsToggle.hidden=!0,ao=null,Jo=null,Ye=null,xt=null,jt=null,Je=o,U=null,ni(),to(ms,{}),c.sessionCount.textContent="",c.costSummary.textContent="",Qr({}),ti({}),po=!0,on(null),c.statusLabel.textContent=fs.idle,c.tpsSub.textContent="no generation right now",oi([],0,0),_t({steps:[],stepsKnown:0}),Ot({points:[],rates:{avg:0,peak:0}}),c.source.textContent="",c.foot.textContent="",!Je){c.app.style.display="none",si(),en("empty","neutral","No session open","Open a chat and this panel follows it.");return}c.app.style.display="",Qi()});document.addEventListener("visibilitychange",()=>{if(!document.hidden)ri()});})();
