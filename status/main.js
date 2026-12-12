(()=>{var D="openchamber.sdk",H=1;var $o=`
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
`;function Vn(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let r=new WeakMap;e.addEventListener("scroll",(n)=>{let i=n.target===e?t:n.target;if(!(i instanceof Element))return;if(!i.hasAttribute("data-oc-scrolling"))i.setAttribute("data-oc-scrolling","");let c=r.get(i);if(c!==void 0)clearTimeout(c);r.set(i,setTimeout(()=>{r.delete(i),i.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Ss=`(${Vn.toString()})(document);`;var Ho=128,Xo=65536;var so=128;var io=65536;var Vo=8000,Fo=192000,Bo=120000;var Fn=(e)=>{let t=[],r=0,n=0;return{push:(i)=>{t.push(i),n+=i.length;while(n-r>e&&t.length>1){let c=t.shift();n-=c?.length??0,r=0}},pull:(i)=>{let c=0;while(c<i.length&&t.length>0){let a=t[0],d=Math.min(i.length-c,a.length-r);if(i.set(a.subarray(r,r+d),c),c+=d,r+=d,r>=a.length)t.shift(),n-=a.length,r=0}i.fill(0,c)},clear:()=>{t.length=0,r=0,n=0},get size(){return n-r}}};var zn=/^[a-z][a-z0-9-]{0,39}$/;var Bn=(e)=>Object(e)===e&&!Array.isArray(e),Wo=(e,t)=>Object.keys(e).every((r)=>t.includes(r)),Wn=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Kn=(e)=>String(e)===e&&e.length>=1&&e.length<=80,jn=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let r of e){if(!Bn(r)||!zn.test(r.id)||!Wn(r.label))return!1;if(r.disabled!==void 0&&r.disabled!==!0&&r.disabled!==!1)return!1;if(t.has(r.id))return!1;if(t.add(r.id),r.kind==="button"){if(!Wo(r,["kind","id","label","disabled"]))return!1;continue}if(r.kind!=="select"||!Wo(r,["kind","id","label","value","options","disabled"]))return!1;if(!Kn(r.value)||!Array.isArray(r.options)||r.options.length<1||r.options.length>16)return!1;let n=new Set;for(let i of r.options){if(!Bn(i)||!Wo(i,["value","label"])||!Kn(i.value)||!Wn(i.label)||n.has(i.value))return!1;n.add(i.value)}if(!n.has(r.value))return!1}return!0};var Yn=["{id}","{segment}","{segments+}"];var hi=new Set(Yn);var Jn=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var Ai=new Set(Jn);var ao=20000000,co=256;var Ko=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Qn=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let r=0;r<e.bytes.byteLength;r+=1)if(e.bytes[r]!==t.bytes[r])return!1;return!0};var qn=/^[A-Za-z0-9_-]{1,80}$/;var Zn=["left","right","top","bottom"];var er=(e,t=0,r={remaining:16000})=>{if(--r.remaining<0||t>=32)return!1;if(e===null)return!0;let n=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let i of n)if(!er(i,t+1,r))return!1;return!0},zo=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(zo);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(zo)}return String(e)===e||Number.isFinite(e)},jo=(e)=>{try{if(String(e.id)!==e.id||!qn.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Zn.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!er(e.data)||!zo(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var tr=/^[0-9a-f]{7,64}$/i,or=(e)=>tr.test(e),Yo=255,nr=(e,t,r)=>({openSurface:(n,i)=>e({channel:D,v:H,type:"open-surface",id:t(),payload:i===void 0?{surfaceId:n}:{surfaceId:n,options:i}}),openCommit:(n)=>or(n)?e({channel:D,v:H,type:"open-commit",id:t(),payload:{sha:n}}):r("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:n})=>{let i=n.trim();if(!i||i.length>Yo)return r(`Base must contain 1 to ${Yo} characters.`);return e({channel:D,v:H,type:"open-walkthrough",id:t(),payload:{base:i}})}});var Qo=2000;var sr=["file","directory","other","missing"],qo=(e)=>Boolean(e&&"sessionId"in e),Zo=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var lo=500,uo=32000,ir=16000,ar=128,cr=200,po=2000,lr=16000,dr=80,ur=200,pr=16000;var _r=2000;var en=20000,_o=1024,Eo=2000000;var fo=64000,ho=8000,tn=4000;var on=960000;var Er=999,fr=1e4,Ft=500,hr=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Sr=["stopped","starting","ready","failed"],ks=new Set(hr),Tr=(e)=>ks.has(e),mr=(e)=>e&&Tr(e)?e:"HOST_REJECTED",It=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(It);if(Object(e)===e)return Object.values(e).every(It);return!1},gr=(e)=>It(e)&&JSON.stringify(e).length<=pr,rr=(e)=>e?.trim().slice(0,ur)??"",bt=(e)=>{let t=e.id.trim().slice(0,ar),r=e.title.trim().slice(0,cr),n=e.url.trim().slice(0,po),i=e.text?.trim().slice(0,lr),c=e.author?.trim().slice(0,dr),a=e.kind==="pull"?"pull":"issue",d={providerId:e.providerId.trim(),id:t,title:r||t,url:n,kind:a};if(i)d.text=i;if(c)d.author=c;if(a==="pull"){let S=rr(e.branches?.head),T=rr(e.branches?.base);if(S&&T)d.branches={head:S,base:T}}if(gr(e.data))d.data=e.data;return d},nn=(e)=>{let t=bt(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},rn=(e)=>{let t={text:e.text.trim().slice(0,ir)};if(e.send)t.send=!0;return t},sn=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(Er,Math.max(0,Math.round(e)))},an=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(fr,Math.max(0,Math.ceil(e)))};var yt=(e)=>e.length>0&&e.length<=_o&&!e.includes("\x00")&&!e.includes("\\");var Bt=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>_r)return!1;return!e.split("/").some((r)=>r==="."||r==="..")},Is=new Set(Sr),cn=(e)=>Boolean(e&&"status"in e&&Is.has(String(e.status))&&!("body"in e)),ln=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),dn=(e)=>Boolean(e&&"written"in e&&e.written===!0),un=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),ys=new Set(sr),pn=(e)=>Boolean(e&&"kind"in e&&"size"in e&&ys.has(String(e.kind))&&Number.isFinite(e.size)),_n=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Cs=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),vs=(e)=>Object(e)===e?e:null,Jo=(e)=>String(e)===e&&e.length>0,ws=(e)=>{if(!Jo(e.id))return null;if(e.ok===!0){let t={channel:D,v:H,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&Jo(e.error))return{channel:D,v:H,type:"result",id:e.id,ok:!1,error:e.error,code:mr(Jo(e.code)?e.code:void 0)};return null},En=(e)=>{let t=vs(e);if(!t||t.channel!==D||t.v!==H)return null;if(t.type==="result")return ws(t);if(!Cs.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var Ar=(e,t,r,n)=>{let i={channel:D,v:H},c=(d)=>d!==void 0&&(!d.trim()||d.length>1024),a=()=>r("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(d)=>{if(c(d.sessionId))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(d.sessionId!==void 0&&!n())return a();return e({...i,type:"session-link",id:t(),payload:{...bt(d),sessionId:d.sessionId}})},sessionUnlink:({url:d,sessionId:S})=>{if(c(S))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!n())return a();let T=d.trim().slice(0,po);if(!T)return r("BAD_PATH","A link URL is required.");return e({...i,type:"session-unlink",id:t(),payload:{url:T,sessionId:S}})}}};var fn=67108864,Or=300000,So=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Rr=(e)=>Boolean(e&&"status"in e&&"bytes"in e&&Number.isInteger(e.status)&&e.bytes instanceof Uint8Array),br=(e,t,r,n,i)=>{async function c(a){if(!Bt(a.path))return n();let d=a.responseType==="bytes",S=a.bytes!==void 0||d;if(S&&!i())return r("UNSUPPORTED","This OpenChamber cannot move bytes between a panel and its service.");if(a.bytes!==void 0){if(!(a.bytes instanceof Uint8Array)||a.body!==void 0||a.method==="GET")return r("HOST_REJECTED","Send bytes as a Uint8Array, without a body, on a method other than GET.");if(a.bytes.byteLength>fn)return r("FILE_TOO_LARGE",`Bytes are over ${fn}.`)}let T={channel:D,v:H,type:"service-request",id:t(),payload:a},f=await(S?e(T,Or):e(T));if(d){if(Rr(f))return f}else if(So(f))return f;return r("HOST_REJECTED","Host service request result was empty.")}return c};var xr=(e)=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let r=String(t.mime),n=String(t.dataUrl),i=t.background===null?null:String(t.background);return r===t.mime&&r.length>0&&n===t.dataUrl&&n.startsWith("data:")&&(i===null||i===t.background)}if(t.kind==="symbol"){let r=String(t.symbol),n=t.color===null?null:String(t.color);return r===t.symbol&&r.length>0&&(n===null||n===t.color)}return!1};var Mr=(e,t,r,n)=>{let i={channel:D,v:H},c=async(a)=>{if(a.kind!=="projects")r(a.projectId);let d=await e({...i,type:"workspace-read",id:t(),payload:a});if(!d||!("kind"in d)||!("state"in d)||d.kind!==a.kind)return n("Host did not return workspace data.");return d};return{listProjects:async()=>{let a=await c({kind:"projects"});if(a.kind!=="projects")return n("Expected projects.");return a},getProjectIcon:async(a)=>{r(a);let d=await e({...i,type:"project-icon",id:t(),payload:{projectId:a}});if(!xr(d))return n("Host did not return a project icon.");return d},listWorktrees:async(a)=>{let d=await c({kind:"worktrees",projectId:a});if(d.kind!=="worktrees")return n("Expected worktrees.");return d},listSessions:async(a)=>{let d=await c({kind:"sessions",projectId:a});if(d.kind!=="sessions")return n("Expected sessions.");return d}}};var kr=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),Us=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class y extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var Ir=()=>Promise.reject(new y("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),To=()=>Promise.reject(new y("BAD_PATH",`File path must be 1 to ${_o} characters without NUL or backslash.`)),mo=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new y("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},L=(e)=>(e.value+=1,`oc-${e.value}`),hn=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new y("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let r=e.acceptSource??((o)=>o===t.parent),n=e.requestTimeoutMs??en,i=new Set,c=new Set,a=new Set,d=new Set,S=new Set,T=new Set,f=new Set,P=new Set,Y=new Set,G=new Set,A=new Set,B=new Set,z=[],Se=null,Pe=null,h=new Set,j=new Set,oe=null,ne=null,x=!1,Q=new Map,ae=new Map,ue=new Map,W=!1,m={value:0},b=null,ge=null,ce=!1,le=!1,Ge=null,de=null,ye=(o)=>{if(!o)return null;return{sessionId:o.id,phase:o.busy?"started":"completed"}},V=(o)=>{t.parent.postMessage(o,"*")},je=()=>{if(W||t.parent===t||B.size===0||b?.features?.lateGenerateResults!==!0)return;V({channel:D,v:H,type:"generate-late-listen"})},te=(o,s)=>{for(let _ of o)try{_(s)}catch(O){console.error(O)}},Ue=(o)=>{if(!(o instanceof MessageEvent))return;if(!r(o.source))return;let s=En(o.data);if(!s)return;if(s.type==="workspace"){let O=ae.get(s.payload.subscriptionId);if(O)te([O],s.payload.snapshot);return}if(s.type==="shells"){let O=ue.get(s.payload.subscriptionId);if(O)te([O],s.payload.snapshot);return}if(s.type==="microphone-audio"){de?.queue.push(s.payload.samples);return}if(s.type==="microphone-ended"){let O=de;if(!O)return;de=null,O.release(),te(O.endedListeners,s.payload.reason);return}if(s.type==="ready"){if(b=s.payload,ge=ye(s.payload.session),te(i,s.payload),te(c,s.payload.directory),te(a,s.payload.session),ge)te(d,ge);if(te(S,s.payload.connection),te(T,s.payload.settings),te(f,s.payload.item),s.payload.block)te(P,s.payload.block);je();return}if(s.type==="service-event"){te(Y,s.payload);return}if(s.type==="generate-late"){if(B.size===0)z.push(s.payload);else te(B,s.payload);return}if(s.type==="directory"){if(b)b={...b,directory:s.payload.directory};te(c,s.payload.directory);return}if(s.type==="session"){if(b)b={...b,session:s.payload.session};if(!s.payload.session)ge=null;else if(ge?.sessionId!==s.payload.session.id)ge=ye(s.payload.session);te(a,s.payload.session);return}if(s.type==="session-lifecycle"){ge=s.payload,te(d,s.payload);return}if(s.type==="connection"){if(b)b={...b,connection:s.payload.connection};te(S,s.payload.connection);return}if(s.type==="settings"){if(b)b={...b,settings:s.payload.settings};te(T,s.payload.settings);return}if(s.type==="item"){if(b)b={...b,item:s.payload.item};te(f,s.payload.item);let O=o.ports[0];O?.postMessage(null),O?.close();return}if(s.type==="status-control-event"){te(G,s.payload);return}if(s.type==="popover-closed"){te(A,s.payload);return}if(s.type==="action"){let O=(K)=>{if(!W)V({channel:D,v:H,type:"action-result",id:s.id,payload:K})},Z=Pe;if(!Z){O({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>Z(s.payload)).then(()=>O({ok:!0}),(K)=>{let ie=(K instanceof Error?K.message:String(K)).trim();O({ok:!1,error:(ie||"Action failed.").slice(0,Ft)})});return}if(s.type==="file-open"){let O=s.payload;if(ne&&Qn(ne,O))return;ne=O,te(h,s.payload);return}if(s.type==="file-saved"){te(j,s.payload.version);return}if(s.type==="file-snapshot"){let O=(ie)=>{if(!W)V({channel:D,v:H,type:"file-snapshot-result",id:s.id,payload:ie})},Z=(ie)=>O({error:(ie.trim()||"Could not read the edited file.").slice(0,Ft)}),K=oe;if(!K){Z("This extension does not edit files.");return}Promise.resolve().then(()=>K(s.payload.purpose)).then((ie)=>{if(Ko(ie)>ao){Z(`The file is over ${ao} ${"bytes"in ie?"bytes":"characters"}.`);return}if(ie.version.length>co){Z(`The snapshot version is over ${co} characters.`);return}O({snapshot:"bytes"in ie?{bytes:ie.bytes,version:ie.version}:{content:ie.content,version:ie.version}})},(ie)=>Z(ie instanceof Error?ie.message:String(ie)));return}if(s.type==="resolve"){let O=(K)=>{V({channel:D,v:H,type:"resolve-result",id:s.id,payload:K})},Z=Se;if(!Z){O({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>Z(s.payload)).then((K)=>O({item:K?bt(K):null}),(K)=>{let ie=(K instanceof Error?K.message:String(K)).trim();O({error:(ie||"Command failed.").slice(0,Ft)})});return}let _=Q.get(s.id);if(!_)return;if(clearTimeout(_.timer),Q.delete(s.id),s.ok){_.resolve(s.payload);return}_.reject(new y(s.code,s.error))};t.addEventListener("message",Ue),V({channel:D,v:H,type:"hello"});let re=(o,s=n)=>{if(W||t.parent===t)return Promise.reject(new y("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((_,O)=>{let Z=setTimeout(()=>{Q.delete(o.id),O(new y("HOST_TIMEOUT","Host did not answer in time."))},s);Q.set(o.id,{resolve:_,reject:O,timer:Z}),V(o)})},q=(o)=>re(o).then(()=>{return}),E={channel:D,v:H},k=(o)=>{if(!W&&t.parent!==t)V(o)},X=()=>k({...E,type:"file-save"}),Ae=()=>{if(!W&&t.parent!==t)V({...E,type:"microphone-close",id:L(m)})},ve=async()=>{if(de)throw new y("HOST_REJECTED","The microphone is already open in this frame.");if(b?.features?.microphone!==!0)throw new y("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let o=globalThis.AudioContext;if(typeof o!=="function")throw new y("UNSUPPORTED","This frame has no Web Audio.");let s=new o;if(s.sampleRate<Vo||s.sampleRate>Fo)throw s.close().catch(()=>{return}),new y("UNSUPPORTED",`Audio at ${s.sampleRate} Hz is not supported.`);let _=s.state==="suspended"?s.resume().catch(()=>{return}):void 0,O=Fn(Math.round(s.sampleRate/4)),Z=s.createScriptProcessor(1024,1,1);Z.onaudioprocess=(Oe)=>O.pull(Oe.outputBuffer.getChannelData(0));let K=s.createMediaStreamDestination();Z.connect(K);let ie=new Set,rt={queue:O,endedListeners:ie,release:()=>{Z.onaudioprocess=null,Z.disconnect(),O.clear();for(let Oe of K.stream.getTracks())Oe.stop();s.close().catch(()=>{return})}};de=rt;try{let Oe=await re({...E,type:"microphone-open",id:L(m),payload:{sampleRate:s.sampleRate}},Bo);if(!Oe||!("opened"in Oe)||Oe.opened!==!0)throw new y("HOST_REJECTED","Host did not open the microphone.");if(await _,de!==rt)throw new y("DISCONNECTED","The microphone closed while it was opening.")}catch(Oe){if(de===rt)de=null;throw rt.release(),Ae(),Oe}return{stream:K.stream,close:()=>{if(de!==rt)return;de=null,rt.release(),Ae()},onEnded:(Oe)=>(ie.add(Oe),()=>{ie.delete(Oe)})}},pe=(o)=>{if(!kr(o)||!Us(o))return;o.preventDefault(),X()},Ee=(o)=>{if(!kr(o)||o.key!=="Escape"||b?.surface!=="popover"||!b.popover)return;o.preventDefault(),J(b.popover.id,"escape").catch(()=>{return})},he=()=>{let o=b?.surface==="popover"?b.popover:void 0;if(!o)return;let s=ce||le;if(Ge===s)return;Ge=s,we(o.id,s).catch(()=>{return})},se=()=>{if(b?.surface!=="popover"||ce)return;ce=!0,he()},Xe=(o)=>{if(b?.surface!=="popover"||o.relatedTarget!==null||!ce)return;ce=!1,he()},De=()=>{if(b?.surface!=="popover"||le)return;le=!0,he()},Ve=()=>{if(b?.surface!=="popover"||!le)return;le=!1,he()},Te=(o,s=1024)=>{if(!o.trim()||o.length>s)throw new y("HOST_REJECTED",`Identity must contain 1 to ${s} characters.`)},Fe=async(o,s)=>{if(o.kind!=="projects")Te(o.projectId);let _=L(m);ae.set(_,s);try{await q({...E,type:"workspace-subscribe",id:L(m),payload:{subscriptionId:_,query:o}})}catch(O){if(ae.delete(_),!W)V({...E,type:"workspace-unsubscribe",id:L(m),payload:{subscriptionId:_}});throw O}return()=>{if(!ae.delete(_)||W)return;V({...E,type:"workspace-unsubscribe",id:L(m),payload:{subscriptionId:_}})}},Re=async(o,s)=>{if(o.kind==="session")Te(o.sessionId);if(o.kind==="project")Te(o.projectId);let _=L(m);ue.set(_,s);try{await q({...E,type:"shells-subscribe",id:L(m),payload:{subscriptionId:_,scope:o}})}catch(O){if(ue.delete(_),!W)V({...E,type:"shells-unsubscribe",id:L(m),payload:{subscriptionId:_}});throw O}return()=>{if(!ue.delete(_)||W)return;V({...E,type:"shells-unsubscribe",id:L(m),payload:{subscriptionId:_}})}},v=async(o)=>{if("key"in o&&(o.key.length===0||o.key.length>Ho))throw new y("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(o.op==="set"&&!It(o.value))throw new y("HOST_REJECTED","Storage values must be JSON.");if(o.op==="set"&&new TextEncoder().encode(JSON.stringify(o.value)).length>Xo)throw new y("HOST_REJECTED","Storage value exceeds 64 KiB.");if(o.scope==="device"&&b?.features?.deviceStorage!==!0)throw new y("UNSUPPORTED","This host does not support device storage.");let s=await re({...E,type:"storage",id:L(m),payload:o});if(!s||!("storage"in s)||s.op!==o.op)throw new y("HOST_REJECTED","Host did not return storage data.");return s},J=(o,s)=>b?.features?.popovers!==!0&&!(b?.surface==="popover"&&b.popover?.id===o)?Promise.reject(new y("UNSUPPORTED","This host does not support popovers.")):q({...E,type:"popover-close",id:L(m),payload:s?{id:o,reason:s}:{id:o}}),we=(o,s)=>b?.features?.popovers!==!0&&!(b?.surface==="popover"&&b.popover?.id===o)?Promise.reject(new y("UNSUPPORTED","This host does not support popovers.")):q({...E,type:"popover-anchor",id:L(m),payload:{id:o,active:s}});return t.addEventListener("keydown",Ee,!0),t.addEventListener("pointerover",se),t.addEventListener("pointermove",se),t.addEventListener("pointerout",Xe),t.addEventListener("focus",De),t.addEventListener("blur",Ve),{onAction:(o)=>(Pe=o,()=>{if(Pe===o)Pe=null}),...Mr(re,()=>L(m),Te,(o)=>Promise.reject(new y("HOST_REJECTED",o))),onProjects:(o)=>Fe({kind:"projects"},(s)=>{if(s.kind==="projects")o(s)}),onWorktrees:(o,s)=>Fe({kind:"worktrees",projectId:o},(_)=>{if(_.kind==="worktrees")s(_)}),onSessions:(o,s)=>Fe({kind:"sessions",projectId:o},(_)=>{if(_.kind==="sessions")s(_)}),onRunningShells:(o,s)=>Re(o,s),readShellOutput:async(o,s)=>{Te(o,so);let _=s?.cursor;if(_!==void 0&&(!Number.isInteger(_)||_<0))throw new y("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let O=s?.tailBytes;if(O!==void 0&&(!Number.isInteger(O)||O<1||O>io))throw new y("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${io}.`);let K=await re({...E,type:"shell-output",id:L(m),payload:{shellId:o,cursor:_,tailBytes:O}});if(!K||typeof K.output!=="string"||!Number.isFinite(K.cursor))throw new y("HOST_REJECTED","Host did not return shell output.");return K},stopShell:async(o)=>{if(Te(o,so),(await re({...E,type:"shell-stop",id:L(m),payload:{shellId:o}}))?.stopped!==!0)throw new y("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(o,s)=>{Te(o),await q({...E,type:"open-session",id:L(m),payload:{sessionId:o,messageId:s?.messageId}})},storage:{get:async(o,s)=>{let _=mo(s),O={op:"get",key:o};if(_)O.scope=_;let Z=await v(O);return Z.op==="get"&&Z.found?Z.value:void 0},set:async(o,s,_)=>{let O=mo(_),Z={op:"set",key:o,value:s};if(O)Z.scope=O;await v(Z)},delete:async(o,s)=>{let _=mo(s),O={op:"delete",key:o};if(_)O.scope=_;await v(O)},keys:async(o)=>{let s=mo(o),_={op:"keys"};if(s)_.scope=s;let O=await v(_);if(O.op!=="keys")throw new y("HOST_REJECTED","Expected storage keys.");return O.keys}},onReady:(o)=>{if(i.add(o),b)o(b);return()=>{i.delete(o)}},onDirectory:(o)=>{if(c.add(o),b)o(b.directory);return()=>{c.delete(o)}},onSession:(o)=>{if(a.add(o),b)o(b.session);return()=>{a.delete(o)}},onSessionLifecycle:(o)=>{if(d.add(o),ge)o(ge);return()=>{d.delete(o)}},onConnection:(o)=>{if(S.add(o),b)o(b.connection);return()=>{S.delete(o)}},onSettings:(o)=>{if(T.add(o),b)o(b.settings);return()=>{T.delete(o)}},onItem:(o)=>{if(f.add(o),b)o(b.item);return()=>{f.delete(o)}},onBlock:(o)=>{if(P.add(o),b?.block)o(b.block);return()=>{P.delete(o)}},onServiceEvent:(o)=>(Y.add(o),()=>{Y.delete(o)}),onStatusControl:(o)=>(G.add(o),()=>{G.delete(o)}),onPopoverClosed:(o)=>(A.add(o),()=>{A.delete(o)}),setStatusControls:(o)=>{if(b?.features?.statusControls!==!0)return Promise.reject(new y("UNSUPPORTED","This host does not support status controls."));if(!jn(o))return Promise.reject(new y("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return q({...E,type:"status-controls",id:L(m),payload:{controls:o}})},openPopover:(o)=>{if(b?.features?.popovers!==!0)return Promise.reject(new y("UNSUPPORTED","This host does not support popovers."));if(!jo(o))return Promise.reject(new y("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return q({...E,type:"popover-open",id:L(m),payload:o})},closePopover:J,setPopoverAnchorActive:we,onResolve:(o)=>(Se=o,()=>{if(Se===o)Se=null}),toast:(o)=>{let s=o.message.trim();if(!s||s.length>lo)return Promise.reject(new y("HOST_REJECTED",`Toast message must contain 1 to ${lo} characters.`));if(o.copy&&o.copy!==!0&&(!o.copy.text.length||o.copy.text.length>uo))return Promise.reject(new y("HOST_REJECTED",`Toast copy text must contain 1 to ${uo} characters.`));return q({channel:D,v:H,type:"toast",id:L(m),payload:{...o,message:s}})},openUrl:(o)=>q({channel:D,v:H,type:"open-url",id:L(m),payload:{url:o}}),...nr(q,()=>L(m),(o)=>Promise.reject(new y("HOST_REJECTED",o))),answerBlock:(o)=>q({channel:D,v:H,type:"block-answer",id:L(m),payload:{text:o.trim().slice(0,Qo)}}),writeClipboard:(o)=>q({channel:D,v:H,type:"clipboard-write",id:L(m),payload:{text:o}}),compose:(o)=>q({channel:D,v:H,type:"compose",id:L(m),payload:o}),attach:(o)=>q({channel:D,v:H,type:"attach",id:L(m),payload:bt(o)}),startSession:async(o)=>{if(o.projectId!==void 0)Te(o.projectId);let s=o.worktree;if(s&&s!==!0)if(s.kind==="existing")Te(s.directory);else{if(s.name!==void 0)Te(s.name,200);if(s.baseBranch!==void 0)Te(s.baseBranch,200)}let _=await re({channel:D,v:H,type:"start-session",id:L(m),payload:nn(o)},e.requestTimeoutMs??180000);if(!qo(_))throw new y("HOST_REJECTED","Host did not return a session.");return _},prompt:(o)=>re({channel:D,v:H,type:"prompt",id:L(m),payload:rn(o)}).then((s)=>{if(!Zo(s))throw new y("HOST_REJECTED","Host did not return a prompt result.");return s}),...Ar(q,()=>L(m),(o,s)=>Promise.reject(new y(o,s)),()=>b?.features?.sessionLinks===!0),close:()=>q({channel:D,v:H,type:"close",id:L(m)}),oauthStart:()=>q({channel:D,v:H,type:"oauth-start",id:L(m)}),oauthDisconnect:()=>q({channel:D,v:H,type:"oauth-disconnect",id:L(m)}),request:(o)=>(Bt(o.path)?re({channel:D,v:H,type:"request",id:L(m),payload:o}):Ir()).then((s)=>{if(!So(s))throw new y("HOST_REJECTED","Host request result was empty.");return s}),serviceRequest:br(re,()=>L(m),(o,s)=>Promise.reject(new y(o,s)),Ir,()=>b?.features?.serviceBytes===!0),serviceStatus:()=>re({channel:D,v:H,type:"service-status",id:L(m)}).then((o)=>{if(!cn(o))throw new y("HOST_REJECTED","Host did not return service status.");return o}),readFile:(o)=>(yt(o)?re({channel:D,v:H,type:"file-read",id:L(m),payload:{path:o}}):To()).then((s)=>{if(!ln(s))throw new y("HOST_REJECTED","Host did not return file content.");return s}),writeFile:(o,s)=>{if(!yt(o))return To();if(s.length>Eo)return Promise.reject(new y("FILE_TOO_LARGE",`Content is over ${Eo} characters.`));return re({channel:D,v:H,type:"file-write",id:L(m),payload:{path:o,content:s}}).then((_)=>{if(!dn(_))throw new y("HOST_REJECTED","Host did not confirm the write.");return _})},listDir:(o)=>(yt(o)?re({channel:D,v:H,type:"file-list",id:L(m),payload:{path:o}}):To()).then((s)=>{if(!un(s))throw new y("HOST_REJECTED","Host did not return directory entries.");return s}),stat:(o)=>(yt(o)?re({channel:D,v:H,type:"file-stat",id:L(m),payload:{path:o}}):To()).then((s)=>{if(!pn(s))throw new y("HOST_REJECTED","Host did not return file status.");return s}),generate:(o)=>{let s=o.prompt.trim(),_=o.system?.trim();if(s.length===0||s.length>fo)return Promise.reject(new y("HOST_REJECTED",`Prompt must be 1 to ${fo} characters.`));if(_!==void 0&&(_.length===0||_.length>ho))return Promise.reject(new y("HOST_REJECTED",`System prompt must be 1 to ${ho} characters.`));let O=o.maxOutputTokens===void 0?void 0:Math.min(tn,Math.max(1,Math.floor(o.maxOutputTokens)));if(O!==void 0&&!Number.isFinite(O))return Promise.reject(new y("HOST_REJECTED","maxOutputTokens must be a number."));let Z={prompt:s};if(_!==void 0)Z.system=_;if(O!==void 0)Z.maxOutputTokens=O;return re({channel:D,v:H,type:"generate",id:L(m),payload:Z},e.requestTimeoutMs??on).then((K)=>{if(!_n(K))throw new y("HOST_REJECTED","Host did not return generated text.");return K})},onLateGenerateResult:(o)=>{B.add(o);for(let s of z.splice(0))te([o],s);return je(),()=>{B.delete(o)}},openMicrophone:ve,setBadge:(o)=>q({channel:D,v:H,type:"badge",id:L(m),payload:{count:sn(o)}}),setHeight:(o)=>q({channel:D,v:H,type:"resize",id:L(m),payload:{height:an(o)}}),onFileOpen:(o)=>{if(h.add(o),!x)x=!0,t.addEventListener("keydown",pe,!0);if(ne)o(ne);return()=>{h.delete(o)}},onFileSnapshot:(o)=>(oe=o,()=>{if(oe===o)oe=null}),onFileSaved:(o)=>(j.add(o),()=>{j.delete(o)}),reportFileChange:(o)=>k({...E,type:"file-change",payload:{dirty:o.dirty,edited:o.edited}}),requestFileSave:X,reportFileUnsupported:()=>k({...E,type:"file-unsupported"}),dispose:()=>{for(let o of ae.keys())V({...E,type:"workspace-unsubscribe",id:L(m),payload:{subscriptionId:o}});ae.clear();for(let o of ue.keys())V({...E,type:"shells-unsubscribe",id:L(m),payload:{subscriptionId:o}});if(ue.clear(),de)Ae(),de.release(),de=null;if(W=!0,Se=null,Pe=null,oe=null,h.clear(),j.clear(),x)t.removeEventListener("keydown",pe,!0);t.removeEventListener("message",Ue),t.removeEventListener("keydown",Ee,!0),t.removeEventListener("pointerover",se),t.removeEventListener("pointermove",se),t.removeEventListener("pointerout",Xe),t.removeEventListener("focus",De),t.removeEventListener("blur",Ve);for(let o of Q.values())clearTimeout(o.timer),o.reject(new y("HOST_UNAVAILABLE","Host client was disposed."));Q.clear(),i.clear(),c.clear(),a.clear(),d.clear(),S.clear(),T.clear(),f.clear(),P.clear(),Y.clear(),G.clear(),A.clear(),B.clear(),z.length=0}}};var yr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var ea=new Set(yr);var Cr=["none","agent","user"];var oa=new Set(Cr);var Ns=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Ls=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],vr=(e,t)=>{t.style.colorScheme=e.mode;for(let[r,n]of Ns)t.style.setProperty(r,e.tokens[n]);for(let[r,n,i]of Ls){let c=e.tokens[i]??"";t.style.setProperty(r,c),t.style.setProperty(n,c)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},Sn=(e,t)=>{if(vr(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var Ps={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},me=(e,t)=>`var(--${e}, var(--oc-${Ps[e]}, ${t}))`,Et=me("surface-background","transparent"),Ao=me("surface-elevated","transparent"),Ct=me("surface-elevated-foreground","inherit"),ot=me("surface-foreground","inherit"),Me=me("surface-muted-foreground","gray"),Gs=me("surface-muted","transparent"),xt=me("interactive-border","currentColor"),Je=me("interactive-hover","transparent"),Mt=me("interactive-active","transparent"),Tn=me("interactive-selection","transparent"),mn=me("interactive-selection-foreground","inherit"),_t=me("primary","currentColor"),gn=me("primary-text","inherit"),An=me("error-text","inherit"),Ds=me("font-sans","inherit"),On=me("font-mono","monospace"),Lr=me("radius","9px"),Rn=`calc(${Lr} - 2px)`,wr=`calc(${Lr} - 4px)`,ke=(e,t,r="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${r})`,Ur=`background-image: linear-gradient(${Je}, ${Je});`,bn=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,xn="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Nr="box-shadow: var(--oc-sdk-lit);",Mn=`inset 0 0.5px 0 0 ${ke(ot,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,$s=`
:root {
  --oc-sdk-edge: ${ke(ot,16)};
  --oc-sdk-field-bg: ${Ao};
  --oc-sdk-raised-bg: ${Et};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${ke(ot,14)};
  --oc-sdk-field-bg: ${ke(Et,50,Ao)};
  --oc-sdk-raised-bg: ${Ao};
  --oc-sdk-field-lift: ${Mn};
  --oc-sdk-raised-lift: ${Mn};
  --oc-sdk-lit: ${Mn};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,go=(e)=>{let t=me(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${me(`${e}-text`,"inherit")}; }`},u=(e)=>`calc(${e}rem / 14)`,Hs=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${u(8)}; height: ${u(32)}; padding: 0 ${u(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${u(6)}; height: ${u(28)}; padding: 0 ${u(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${u(4)}; height: ${u(24)}; padding: 0 ${u(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${u(14)}; height: ${u(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${u(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${u(32)}; padding: 0 ${u(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${u(8)} ${u(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${u(34)}; padding-right: ${u(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${u(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${u(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${u(24)}; height: ${u(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${u(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${u(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${u(28)}; padding: 0 ${u(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${u(2)}; min-width: ${u(160)}; max-width: calc(100vw - ${u(16)}); max-height: min(${u(320)}, calc(100vh - ${u(16)})); overflow: auto; padding: ${u(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${u(2)} ${u(2)} ${u(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${u(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${u(8)}; width: 100%; padding: ${u(6)} ${u(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${u(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${u(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${u(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${u(14)}; height: ${u(14)}; margin-top: ${u(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${u(36)}; height: ${u(20)}; --oc-sdk-thumb-travel: ${u(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${u(2)}; left: ${u(2)}; width: ${u(16)}; height: ${u(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${u(2)}; padding: ${u(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${u(6)}; height: ${u(28)}; padding: 0 ${u(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${u(1)} ${u(6)}; font-size: ${u(11)}; font-weight: 500; line-height: ${u(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${u(8)}; width: 100%; padding: ${u(6)} ${u(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${u(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${u(16)} ${u(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${u(4)}; padding: ${u(40)} ${u(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${u(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${u(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${u(16)}; height: ${u(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${u(12)}; height: ${u(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${u(12)}; padding: ${u(8)} ${u(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${u(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${u(8)}; width: 100%; margin: ${u(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${u(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${u(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${u(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${u(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${u(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${u(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${u(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${u(36)}; height: ${u(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${u(44)}; }
  .oc-sdk-check { min-height: ${u(36)}; padding: ${u(8)} 0; }
}
`,Pr=`${$s}
.oc-sdk { color: ${ot}; font-family: ${Ds}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Ur} }
.oc-sdk-mono { font-family: ${On}; }
.oc-sdk-muted { color: ${Me}; }
${go("success")}${go("warning")}${go("error")}${go("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${_t}; --oc-sdk-tone-text: ${gn}; }

.oc-sdk-btn { border-radius: ${Rn}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${wr}; }
.oc-sdk-btn[data-variant="default"] { color: ${gn}; background: ${ke(_t,10,Et)}; border-color: ${ke(_t,12)}; ${Nr} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${ke(_t,16,Et)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${ke(_t,22,Et)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Gs}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${Je}, ${Je}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${Mt}, ${Mt}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Ct}; ${xn} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${Je}, ${Je}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${Mt}, ${Mt}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${Je}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${Mt}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${me("status-error","red")}; color: ${An}; background: ${ke("var(--oc-sdk-tone)",7,Et)}; border-color: ${ke("var(--oc-sdk-tone)",12)}; ${Nr} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${ke("var(--oc-sdk-tone)",9,Et)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${ke("var(--oc-sdk-tone)",11,Et)}; box-shadow: none; }

.oc-sdk-field-note { color: ${Me}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${An}; }
.oc-sdk-input { border-radius: ${Rn}; background: var(--oc-sdk-field-bg); color: ${Ct}; ${bn("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${Me}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${Je}, ${Je}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${bn(ke(ot,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${bn(me("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${On}; }

.oc-sdk-search-icon { color: ${Me}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${_t}; }
.oc-sdk-search-clear { border-radius: ${wr}; color: ${Me}; }
.oc-sdk-search-clear:hover { background: ${Je}; color: ${ot}; }

.oc-sdk-trigger { border-radius: ${Rn}; background: var(--oc-sdk-raised-bg); color: ${Ct}; ${xn} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${Je}, ${Je}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${Mt}, ${Mt}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${Me}; }
.oc-sdk-trigger-chevron { color: ${Me}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${Ct}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Ao}; background-clip: padding-box; color: ${Ct}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${Je}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Tn}; color: ${mn}; }
.oc-sdk-option-check { color: ${ot}; }
.oc-sdk-option[data-destructive="true"] { color: ${An}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${ke(me("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${Me}; }
.oc-sdk-popup-empty { color: ${Me}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${xt}; border-radius: 4px; color: ${ot}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${ke(ot,60,xt)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${xt}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${Et}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${_t}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Ur} }
.oc-sdk-check-desc { color: ${Me}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${ke(ot,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${Me}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${ot}; }
.oc-sdk-tab[aria-selected="true"] { color: ${mn}; background: ${Tn}; border-color: ${xt}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Ct}; background: var(--oc-sdk-raised-bg); ${xn} }
.oc-sdk-tab-count { color: ${Me}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${ke(ot,6)}; color: ${Me}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${ke("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${Je}; }
.oc-sdk-row[aria-selected="true"] { background: ${Tn}; color: ${mn}; }
.oc-sdk-row-lead { font-family: ${On}; color: ${Me}; }
.oc-sdk-row-sub { color: ${Me}; }
.oc-sdk-row-meta { color: ${Me}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${Me}; }

.oc-sdk-empty-body { color: ${Me}; }

.oc-sdk-spinner { color: ${Me}; }
.oc-sdk-spinner-ring { border-color: ${xt}; border-top-color: ${_t}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${ke("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${Me}; }

.oc-sdk-separator { color: ${Me}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${ke(xt,40)}; }

.oc-sdk-progress-label { color: ${Me}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${ke(ot,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${_t}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${me("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${me("success-text","inherit")}; }

.oc-sdk-text a { color: ${gn}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${ke(xt,60)}; }
`,Ke=`
${$o}
${Hs}
${Pr}`;var Gr=`/* Gauge 3 "Instrument": one flat face for the Work Status strip and the rail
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
`;var Dr=`/* Gauge 3 "Instrument" tokens: the phase colours of the dial, the trace and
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
`;var wt={zh:{unit:"tok/s",now:"当前",toolRunning:"工具执行中",runningTool:"运行",compactingNow:"正在整理上下文",waitingPermission:"等授权",waitingQuestion:"等回答",connecting:"连接中",reconnecting:"重连中",noService:"需在 设置 → 扩展 里允许本地服务",noAccess:"需在 设置 → 扩展 里允许 Gauge 读取会话",unreachable:"连不上服务端事件流",measured:"实测",estimated:"估计",noReasoning:"无推理数据",lastReply:"上轮",tooShort:"时长不足，无法测速",ended:"已结束",failed:"上轮失败",sessionTotals:"会话用量",facts:"引擎与设备",took:"用时",mostly:"主要是",totalMemory:"总内存",askYou:"等你",read:"读取提示",wait:"等待",write:"生成",thinking:"思考中",tool:"工具",speed:"平均速度",avg:"平均",firstWord:"首字",reading:"读取提示",newTokens:"新 token",compacting:"正在整理上下文",noReplyYet:"尚无回复",render:"渲染",queued:"排队",left:"剩余",model:"模型",cost:"已计费",tokens:"tokens",listValue:"按表价计",noPrice:"无公开价格",unpricedSteps:"无公开价格",olderNotPriced:"更早的步骤未计价",cacheHit:"缓存命中",clock30:"30秒",clock5:"5分钟",clock60:"1小时",clockAria:"生成速度时间轴，点按切换窗口",step:"单步",total:"累计",tree:"子代理",subagent:"子代理",engineHolds:"引擎载有",thisModel:"当前模型",ago:"前",memory:"内存",swap:"交换",pressure:"压力",normal:"正常",warning:"警告",critical:"严重"},en:{unit:"tok/s",now:"now",toolRunning:"running tool",runningTool:"Running",compactingNow:"Compacting",waitingPermission:"waiting for permission",waitingQuestion:"waiting for answer",connecting:"connecting",reconnecting:"reconnecting",noService:"Allow the local service in Settings → Extensions",noAccess:"Allow Gauge to read your sessions in Settings → Extensions",unreachable:"cannot reach the server stream",measured:"measured",estimated:"estimated",noReasoning:"no reasoning data",lastReply:"Last reply",tooShort:"too short to rate",ended:"ended",failed:"last turn failed",sessionTotals:"Session totals",facts:"Engine & machine",took:"Took",mostly:"Mostly",totalMemory:"Total",askYou:"waiting on you",read:"reading",wait:"waiting",write:"writing",thinking:"thinking",tool:"tools",speed:"Average",avg:"avg",firstWord:"First word",reading:"reading prompt",newTokens:"new tokens",compacting:"compacting",noReplyYet:"no reply yet",render:"render",queued:"queued",left:"left",model:"Model",cost:"Billed",tokens:"tokens",listValue:"At list price",noPrice:"no published price",unpricedSteps:"with no published price",olderNotPriced:"older steps not priced",cacheHit:"Cache hit",clock30:"30s",clock5:"5m",clock60:"1h",clockAria:"Generation clock. Tap to change the window",step:"step",total:"total",tree:"Subagents",subagent:"subagent",engineHolds:"Engine holds",thisModel:"this model",ago:"ago",memory:"Memory",swap:"Swap",pressure:"Pressure",normal:"normal",warning:"warning",critical:"critical"}};function $r(e,t=wt.en){if(!e||e.state==="open")return"";if(e.state==="retrying")return t.reconnecting;return e.state==="off"?t.unreachable:t.connecting}function zs(e,t,r,n=160,i=0.4){let c=1-Math.exp(-Math.max(0,r)/n),a=e+(t-e)*c;return Math.abs(t-a)<i?t:a}function Hr(){let e=new Map,t=null,r=null,n=null;return(i,c,a=!1)=>{if(!i.length)return e.clear(),t=r=n=null,[];let d=t===null?0:Math.min(200,Math.max(0,c-t)),S=new Map,T=n,f=i.map((P)=>{let Y=Number.isFinite(P.v)?Math.min(1,Math.max(0,P.v)):0,G=e.get(P.t)??(r!==null&&P.t>r?T??Y:Y),A=a?Y:zs(G,Y,d,160,0.0001);return S.set(P.t,A),T=A,{t:P.t,v:A}});return e=S,t=c,r=i.at(-1).t,n=f.at(-1).v,f}}function Xr(e,t,r=100){let n=Math.max(1,...t);if(!Number.isFinite(e)||e<=0)return n;if(n>=e)return n;return e+(n-e)*(1-0.94**(Math.max(0,r)/100))}function Vr(e,t="series"){let r=e[t];if(!r||!Array.isArray(r.v))return[];let n=t==="seriesWide"?1e4:t==="seriesLong"?1000:250,i=r.step>0?r.step:n,c=Array.isArray(r.d)&&r.d.length===r.v.length?r.d:null;return r.v.map((a,d)=>({t:r.t0+(c?c[d]:d*i),v:a}))}function Fr(e){let t=Array.isArray(e)?e:[],r=t.length;if(r<2)return[];let n=[],i=[];for(let a=0;a<r-1;a+=1)n[a]=t[a+1].x-t[a].x,i[a]=(t[a+1].y-t[a].y)/n[a];let c=Array(r);c[0]=i[0],c[r-1]=i[r-2];for(let a=1;a<r-1;a+=1)c[a]=i[a-1]*i[a]<=0?0:(i[a-1]+i[a])/2;for(let a=0;a<r-1;a+=1)if(i[a]===0)c[a]=0,c[a+1]=0;else{let d=c[a]/i[a],S=c[a+1]/i[a],T=d*d+S*S;if(T>9){let f=3/Math.sqrt(T);c[a]=f*d*i[a],c[a+1]=f*S*i[a]}}return t.slice(0,-1).map((a,d)=>({c1x:a.x+n[d]/3,c1y:a.y+c[d]*n[d]/3,c2x:t[d+1].x-n[d]/3,c2y:t[d+1].y-c[d+1]*n[d]/3,x:t[d+1].x,y:t[d+1].y}))}var Ie=window.matchMedia("(prefers-reduced-motion: reduce)"),Br=window.matchMedia("(prefers-reduced-motion: reduce)"),In=(e)=>Boolean(e?.turn?.active||e?.status==="streaming"||e?.status==="tool");function Wr(e){let t=e?.status==="streaming"||e?.status==="tool"?250:500,r=t-Date.now()%t;return r<25?r+t:r}function Kt(e,t){return e?.state==="saved"&&e.endedAt>0&&t-e.endedAt>=60000?e.endedAt:null}var _e=(e,t,r)=>{let n=document.createElement(e);if(t)n.className=t;if(r!==void 0)n.textContent=r;return n};var js="cubic-bezier(.16, 1, .3, 1)",jr="cubic-bezier(.4, 0, 1, 1)",yn="cubic-bezier(.2, .7, .2, 1)",Mo=180,Ys=(e)=>e<=0.0031308?12.92*e:1.055*e**0.4166666666666667-0.055,Js=(e)=>e<=0.04045?e/12.92:((e+0.055)/1.055)**2.4;function Kr([e,t,r]){let[n,i,c]=[e,t,r].map((Y)=>Js(Y/255)),a=Math.cbrt(0.4122214708*n+0.5363325363*i+0.0514459929*c),d=Math.cbrt(0.2119034982*n+0.6806995451*i+0.1073969566*c),S=Math.cbrt(0.0883024619*n+0.2817188376*i+0.6299787005*c),T=0.2104542553*a+0.793617785*d-0.0040720468*S,f=1.9779984951*a-2.428592205*d+0.4505937099*S,P=0.0259040371*a+0.7827717662*d-0.808675766*S;return[T,Math.hypot(f,P),(Math.atan2(P,f)*180/Math.PI+360)%360]}function zr([e,t,r]){let n=r*Math.PI/180,i=t*Math.cos(n),c=t*Math.sin(n),a=(e+0.3963377774*i+0.2158037573*c)**3,d=(e-0.1055613458*i-0.0638541728*c)**3,S=(e-0.0894841775*i-1.291485548*c)**3,T=(f)=>255*Math.min(1,Math.max(0,Ys(f)));return[T(4.0767416621*a-3.3077115913*d+0.2309699292*S),T(-1.2684380046*a+2.6097574011*d-0.3413193965*S),T(-0.0041960863*a-0.7034186147*d+1.707614701*S)]}function ko(e,t,r){let[n,i,c]=Kr(e),[a,d,S]=Kr(t);if(i<0.0001&&d<0.0001)return zr([n+(a-n)*r,0,c]);let T=S-c;if(T>180)T-=360;else if(T<-180)T+=360;return zr([n+(a-n)*r,i+(d-i)*r,c+T*r])}function Yr(e,t,{move:r=!0,direction:n=1,stagger:i=0,all:c=!1}={}){let a=e.textContent;if(a===t&&!c)return;let d=[...a],S=[...t],T=d.length-S.length,f=S.map((P,Y)=>{let G=_e("span","d");G.append(_e("span","g",P));let A=d[Y+T]??"";if(!r||A===P&&(!c||P==="."))return G;if(G.style.setProperty("--i",String(Y)),G.style.setProperty("--dir",String(n)),G.style.setProperty("--stagger",`${i}ms`),A)G.dataset.was=A;G.classList.add("roll");let B=(z)=>{if(z.animationName!=="roll-in")return;G.removeEventListener("animationend",B),G.classList.remove("roll"),delete G.dataset.was};return G.addEventListener("animationend",B),G});e.replaceChildren(...f)}var zt=(e,{delay:t=0,distance:r=6,duration:n=460}={})=>e.animate([{opacity:0,transform:`translateY(${r}px)`},{opacity:1,transform:"none"}],{duration:n,delay:t,easing:js,fill:"backwards"});var Jr=(e=0)=>({pos:e,vel:0,acc:0});function Cn(e,t,r){e.acc+=Math.min(0.05,Math.max(0,r));while(e.acc>=0.004166666666666667)e.vel+=((t-e.pos)*196-e.vel*15.4)*0.004166666666666667,e.pos+=e.vel*0.004166666666666667,e.acc-=0.004166666666666667}var vn=(e,t)=>Math.abs(e.pos-t)<=0.001&&Math.abs(e.vel)<=0.001;function ht(e,t){e.pos=t,e.vel=0,e.acc=0}var Qs={width:92,height:54,cx:41.5,cy:48,radius:40.5,ticks:25,stroke:2,inner:0.77,quarter:0.68,needle:0.71,tail:0.15,base:4,hub:4.8,orbit:0},qs={width:270,height:150,cx:135,cy:138,radius:117,ticks:61,stroke:2,inner:0.86,quarter:0.79,needle:0.77,tail:0.13,base:7,hub:8,orbit:9};function jt(e){let t=e.ownerDocument.createElement("i");t.style.position="absolute",t.style.width="0",t.style.height="0",t.style.visibility="hidden",e.append(t);let r=(c,a)=>{t.style.color=`var(${c}, ${a})`,t.style.color=`color-mix(in srgb, var(${c}, ${a}), transparent 0%)`;let d=getComputedStyle(t).color,S=(d.match(/-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi)||[]).map(Number);if(S.length<3)return[128,128,128,1];let T=d.startsWith("color(srgb ")?255:1;return[S[0]*T,S[1]*T,S[2]*T,S[3]??1]},n=(c,a)=>{let d=parseFloat(getComputedStyle(t).getPropertyValue(c));return Number.isFinite(d)?d:a},i={write:r("--g-write","#62d0ff"),read:r("--g-read","#ffb547"),tool:r("--g-tool","#b48cff"),land:r("--g-land","#79e3a3"),render:r("--g-render","#ff8fc7"),tick:r("--g-tick","rgba(128,128,128,.12)"),peak:r("--g-peak","#f2f2f3"),bg:r("--oc-bg","#08090a"),muted:r("--oc-muted","#888"),warning:r("--oc-warning","#fb0"),error:r("--oc-error","#f66"),arc:{write:r("--g-arc-write","var(--g-write)"),read:r("--g-arc-read","var(--g-read)"),tool:r("--g-arc-tool","var(--g-tool)"),land:r("--g-arc-land","var(--g-land)"),render:r("--g-arc-render","var(--g-render)")},litFloor:n("--g-lit-floor",0.45),bandTint:n("--g-band-tint",0.28)};return t.remove(),i}var Ce=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,Io=(e,t,r)=>[0,1,2].map((n)=>Math.round(e[n]+(t[n]-e[n])*r)),nt=(e)=>Math.max(0,Math.min(1,e)),Zs=(e)=>1-(1-e)**3,wn=(e)=>e<0.5?4*e**3:1-(-2*e+2)**3/2,Un=0.6,ei=0.8,Qr=1.0166666666666666;function qr(e,t,r){let n=e.getContext("2d"),i=jt(t),c=r?qs:Qs,{width:a,height:d,cx:S,cy:T,radius:f,ticks:P}=c,Y=P-1,G=Array.from({length:P},(p,R)=>{let w=R/Y,C=Math.PI+w*Math.PI,l=Math.cos(C),g=Math.sin(C),U=f*(R%(Y/4)===0?c.quarter:c.inner);return{f:w,x1:S+l*U,y1:T+g*U,x2:S+l*f,y2:T+g*f}}),A="idle",B=0,z=0,Se=!1,Pe=0,h=0,j=0,oe=50,ne=50,x=Jr(),Q=1/0,ae=1/0,ue=1/0,W=1/0,m=0,b=0,ge=[...i.arc.write],ce=0,le=0,Ge=0,de=new Float32Array(P),ye=new Float32Array(P),V=0,je="";function te(){let p=Math.min(2,window.devicePixelRatio||1),R=Math.round(a*p),w=Math.round(d*p);if(e.width!==R||e.height!==w)e.width=R,e.height=w;n.setTransform(p,0,0,p,0,0)}function Ue(){if(!Number.isFinite(Q))return 0;return Q<0.36?wn(Q/0.36):Q<1?1-wn((Q-0.36)/0.64):0}let re=(p)=>nt(p/Math.max(1,oe));function q(){if(A==="writing")return Pe/Math.max(1,oe);if(A==="reading")return z+(he()?Fe():0);if(A==="render")return z;if(A==="idle")return Number.isFinite(ae)?b:0;return 0}let E=()=>A==="idle"&&!J()&&h>0?1:0,k=()=>(A==="tool"||A==="chase-read")&&!Ie.matches,X=1800,Ae=250,ve=150,pe=0.05,Ee=0.35,he=()=>A==="reading"&&Se&&!Ie.matches&&!J(),se=null,Xe=(p)=>Math.max(0,p-(se??p))%(X+Ae),De=(p)=>{let R=Xe(p);if(R>=X)return 1;let w=R/X;return w<0.5?2*w*w:1-(-2*w+2)**2/2},Ve=(p)=>{let R=Xe(p);if(R<ve)return R/ve;if(R<=X)return 1;return 1-(R-X)/Ae},Te=4,Fe=()=>Math.min(Math.sin(Math.PI*nt(De(V)))*(Te/180),0.027777777777777776),Re=250,v=null,J=()=>Number.isFinite(ue),we=()=>A==="reading"||A==="chase-read"?i.arc.read:A==="tool"?i.arc.tool:A==="render"?i.arc.render:A==="waiting"?i.warning:A==="failed"?i.error:i.arc.write,o=()=>J()||A==="writing"||A==="reading"||A==="render"?1:0;function s(){if(J())return nt(x.pos);if(A==="reading"||A==="render")return z;return A==="writing"?nt(x.pos):0}function _(p){if(v&&p-v.ts>=Re)v=null;let R=s(),w=A==="waiting"||A==="failed",C=A==="tool"||A==="chase-read",l=he(),g=l?De(p):0,U=l?Ve(p):0,M=Y/4,N=Ie.matches?M:p/1500%1*P,I=i.litFloor,F=i.bandTint,ee=(fe)=>R>0?nt((R-fe)*Y+1)*(I+(1-I)*Math.min(1,fe/Math.max(R,0.01))**2):0;for(let fe=0;fe<P;fe++){let be=fe/Y,xe=0;if(w)xe=0.4;else if(C&&!J()){let $e=(N-fe+P)%P;xe=Ie.matches?$e<=M?1:0:$e<M?(1-$e/M)**1.3:$e>P-1?$e-(P-1):0}else if(l){let $e=(be-g)/pe;xe=Math.max(F,Math.exp(-$e*$e)*U)}else if(v){let $e=nt((p-v.ts)/Re),tt=(be-v.at)/pe;xe=Math.max(ee(be),Math.max(F,Math.exp(-tt*tt)*v.fade)*(1-$e))}else if(R>0)xe=ee(be);else if(Se&&A==="reading")xe=F;ye[fe]=xe}}let O=()=>{for(let R=0;R<P;R++)if(Math.abs(de[R]-ye[R])>0.004)return!0;let p=we();return Math.abs(s()-le)>0.002||Math.abs(o()-ce)>0.01||Math.abs(E()-Ge)>0.01||Math.abs(p[0]-ge[0])+Math.abs(p[1]-ge[1])+Math.abs(p[2]-ge[2])>2};function Z(p){let R=we(),w=Math.min(1,p*9);ge=ko(ge,R,w),ce+=(o()-ce)*Math.min(1,p*8),Ge+=(E()-Ge)*Math.min(1,p*9);let C=s();le+=(C-le)*Math.min(1,p*(C<le?11:28));let l=he()||v?8:2.8;for(let g=0;g<P;g++)de[g]=ye[g]>=de[g]?de[g]+(ye[g]-de[g])*Math.min(1,p*30):Math.max(ye[g],de[g]-p*l);if(!O())K()}function K(){ge=[...we()],ce=o(),Ge=E(),le=s(),de.set(ye)}let ie=()=>ge.map(Math.round);function rt(){return Math.abs(x.vel)>0.001||Math.abs(q()-x.pos)>0.001||Math.abs(B-z)>0.001||Number.isFinite(Q)||Number.isFinite(ae)||J()||Number.isFinite(W)||m>0||oe!==ne||k()||he()||Boolean(v)||O()}function Oe(p,R,w,C,l,g){if(w-R<=0.001)return;n.strokeStyle=Ce(C,l),n.lineWidth=g,n.beginPath(),n.arc(S,T,p,Math.PI*(1+R),Math.PI*(1+w)),n.stroke()}function ct(p,R,w,C,l){let g=Math.PI*(1+R);n.fillStyle=Ce(w,C),n.beginPath(),n.arc(S+Math.cos(g)*p,T+Math.sin(g)*p,l,0,7),n.fill()}function Dt(p,R){n.strokeStyle=R,n.lineWidth=c.stroke,n.beginPath(),n.moveTo(p.x1,p.y1),n.lineTo(p.x2,p.y2),n.stroke()}function st(p,R,w,C){let l=f*(1-c.inner),g=c.orbit?10:2;n.lineCap="butt",Oe(f-l/2,p,R,w,0.07*C,l+g),Oe(f-l/2,p,R,w,0.11*C,l+2),n.lineCap="round"}function At(p,R,w){let C=Math.PI*(1+p),l=f*(1+c.inner)/2,g=S+l*Math.cos(C),U=T+l*Math.sin(C),M=-Math.sin(C)*l*0.28,N=Math.cos(C)*l*0.28,I=n.createLinearGradient(g-M,U-N,g+M,U+N);for(let F of[0,0.25,0.5,0.75,1])I.addColorStop(F,Ce(R,Ee*w*Math.sin(Math.PI*F)**2));n.lineCap="butt",n.lineWidth=f*(1-c.inner)+(c.orbit?8:2),n.strokeStyle=I,n.beginPath(),n.arc(S,T,l,Math.PI*(1+Math.max(0,p-0.1)),Math.PI*(1+Math.min(1,p+0.1))),n.stroke(),n.lineCap="round"}function Po(p,R,w){let C=Math.PI+Math.max(-0.04,Math.min(1.03,p))*Math.PI,l=Math.cos(C),g=Math.sin(C),U=(M,N)=>[S+l*M-g*N,T+g*M+l*N];n.fillStyle=Ce(R,w),n.beginPath(),n.moveTo(...U(-f*c.tail,c.base*0.28)),n.lineTo(...U(0,c.base/2)),n.lineTo(...U(f*c.needle,0.6)),n.lineTo(...U(f*c.needle,-0.6)),n.lineTo(...U(0,-c.base/2)),n.lineTo(...U(-f*c.tail,-c.base*0.28)),n.closePath(),n.fill()}function Go(p,R){let w=Math.max(-0.04,x.pos);Po(w,p,1),n.fillStyle=Ce(i.bg,1),n.strokeStyle=Ce(p,1),n.lineWidth=c.stroke,n.beginPath(),n.arc(S,T,c.hub,0,7),n.fill(),n.stroke(),n.fillStyle=Ce(R,1),n.beginPath(),n.arc(S,T,c.hub*0.36,0,7),n.fill()}function qt(){if(!r)return;let p=A==="reading"&&!Se||A==="render"?"100%":A==="writing"||A==="idle"?String(ne):"";if(r.textContent!==p)r.textContent=p,r.parentElement.dataset.active=String(Boolean(p))}function ut(p){te(),n.clearRect(0,0,a,d),n.lineCap="round",qt();let R=ie(),w=(A==="tool"||A==="chase-read")&&!J(),C=f+c.orbit;if(c.orbit)Oe(C,0,1,i.tick,i.tick[3],2);if(le>0.004)st(0,le,R,1);if(he())At(De(p),R,Ve(p));else if(v){let I=nt((p-v.ts)/Re);At(v.at,R,v.fade*(1-I))}if(w&&!Ie.matches){let I=Math.min(1,p/1500%1*P/Y);if(st(Math.max(0,I-0.22),I,R,1),c.orbit)Oe(C,Math.max(0,I-0.22),I,R,0.9,2.5),ct(C,I,R,0.22,8),ct(C,I,R,1,3)}let l=s(),g=Io(R,i.peak,0.45);for(let I=0;I<P;I++){let F=G[I];if(Dt(F,Ce(i.tick,i.tick[3])),de[I]>0.004){let ee=!w&&l>0&&F.f<=l+1/Y&&F.f>l-1/Y;Dt(F,Ce(ee?g:R,de[I]))}}let U=Math.max(b,re(h));if(m>0){let I=U*wn(Number.isFinite(ae)?nt(ae):1);st(0,I,i.arc.land,1.5*m);for(let F of G){if(F.f>I+0.001)break;let ee=Number.isFinite(ae)&&I-F.f<2.5/Y;Dt(F,Ce(ee?Io(i.arc.land,i.peak,0.65):i.arc.land,m))}if(c.orbit)Oe(C,0,I,i.arc.land,m,2.5)}let M=re(h);if(Ge>0.004&&A==="idle"&&!J()&&h>0){if(!(j>0&&Math.abs(M-re(j))*Y<=2)){let F=Math.PI*(1+M),ee=Math.cos(F),fe=Math.sin(F),be=c.orbit?C-5.5:f*c.inner-1,xe=c.orbit?C+5.5:f+1;n.strokeStyle=Ce(i.arc.write,0.9*Ge),n.lineWidth=c.stroke,n.beginPath(),n.moveTo(S+ee*be,T+fe*be),n.lineTo(S+ee*xe,T+fe*xe),n.stroke()}}if(c.orbit){if(le>0.004&&l>0)Oe(C,0,le,R,0.9,2.5),ct(C,le,R,0.22,8),ct(C,le,R,1,3);else if(le>0.004)Oe(C,0,le,R,0.9-0.5*(1-ce),2.5);if(j>0&&(A==="writing"||A==="idle")&&!J())ct(C,re(j),i.bg,1,4.5),ct(C,re(j),i.error,1,2.6)}else if(le>0.004&&l>0)ct(f,le,R,0.25,5);if(Number.isFinite(W)){let I=Math.PI*(1+U),F=c.orbit?C:f,ee=Zs(W);n.strokeStyle=Ce(i.arc.land,0.8*(1-ee)*(A==="idle"?1:m)),n.lineWidth=1.5,n.beginPath(),n.arc(S+Math.cos(I)*F,T+Math.sin(I)*F,2+ee*(c.orbit?16:6),0,7),n.stroke()}let N=Io(i.peak,i.bg,0.38);Go(Io(N,i.peak,ce),ce>0.5?R:A==="idle"&&h>0?i.arc.write:i.muted)}function Zt(p){let R=A;A=p.phase,Se=Boolean(p.indeterminate),B=Number.isFinite(p.share)?nt(p.share):0,Pe=Number.isFinite(p.speed)?Math.max(0,p.speed):0,h=Number.isFinite(p.lastSpeed)?Math.max(0,p.lastSpeed):0,j=Number.isFinite(p.peak)?Math.max(0,p.peak):0;let w=Math.max(50,j,h,A==="writing"?Pe:0);if(ne=Math.ceil(w/50)*50,A!=="reading"||Se||p.still||Ie.matches)v=null;else if(se!==null)v={at:De(V),fade:Ve(V),ts:V};if(!he())se=null;if(Se||A!==R&&(A==="reading"||A==="render"))z=0;if(p.still||Ie.matches){if(oe=ne,z=B,Q=ae=W=1/0,m=0,!J())ht(x,q())}else if(A!=="writing")Q=1/0;if(_(V),(p.still||Ie.matches)&&!J())K();e.classList.toggle("dim",A==="dropped");let C=[A,B.toFixed(3),h,j,ne,Ie.matches,e.width].join("|");if(C!==je||rt())je=C,ut(V)}function Ot(){if(A!=="idle"||Ie.matches)return;ae=0,W=1/0,m=1,b=nt(x.pos)}function $t(){if(Ie.matches||A==="dropped")return;ue=0,ht(x,0),le=ce=0,de.fill(0),_(V),ut(V)}function Ht(p,R){if(V=R,he()&&se===null)se=R;let w=!1;if(oe!==ne){if(oe+=(ne-oe)*Math.min(1,p*2.5),Math.abs(ne-oe)<=0.5)oe=ne;w=!0}if(z!==B){if(z+=(B-z)*Math.min(1,p*7),Ie.matches||Math.abs(B-z)<=0.001)z=B;w=!0}let C=q();if(J()){ue+=p;let l=ue<Un?1:C;if(Cn(x,l,p),x.pos>Qr){if(x.pos=Qr,x.vel>0)x.vel=0}if(ue>=Un+ei||ue>=Un&&vn(x,l))ue=1/0,ht(x,q());w=!0}else if(Ie.matches){if(x.pos!==C||x.vel!==0)ht(x,C),w=!0}else if(Math.abs(x.vel)>0.001||Math.abs(C-x.pos)>0.001){if(Cn(x,C,p),vn(x,C))ht(x,C);w=!0}else if(x.pos!==C||x.vel!==0)ht(x,C),w=!0;if(Number.isFinite(Q)){if(Q+=p,Q>=1)Q=1/0;w=!0}if(A!=="idle"&&m>0){if(m=Math.max(0,m-p/0.15),!m)ae=W=1/0;w=!0}else if(Number.isFinite(ae)){if(ae+=p/0.55,ae>=1)ae=1/0,W=0;w=!0}else if(m>0)m=Math.max(0,m-p*1.1),w=!0;if(Number.isFinite(W)){if(W+=p/0.7,W>=1)W=1/0;w=!0}if(k())w=!0;if(he()||v)w=!0;if(_(R),O())Z(p),w=!0;if(w)ut(R);return w}function eo(){A="idle",Se=!1,B=z=Pe=h=j=0,v=null,se=null,ht(x,0),Q=ae=ue=W=1/0,m=0,oe=ne=50,je="",e.classList.remove("dim"),_(V),K(),ut(V)}function St(){i=jt(t),je="",_(V),K(),ut(V)}function Do(){se=v=null,Q=ae=ue=W=1/0,m=0,oe=ne,z=B,ht(x,q()),je="",_(V),K(),ut(V)}return e.__gaugeDial=()=>({phase:A,pos:x.pos,vel:x.vel,target:q(),ceiling:oe,mark:Ge,markAt:re(h),landing:m,ig:Number.isFinite(Q)?Q:null,env:Ue(),lit:A==="writing"?nt(x.pos):null,colour:ie(),bandAt:he()?De(V):null,dissolve:v?nt((V-v.ts)/Re):null}),{set:Zt,frame:Ht,busy:rt,land:Ot,ignite:$t,reset:eo,retheme:St,still:Do}}var Ze=30,ti=3,Ut=2;function Zr(e,t,r){let n=e.querySelector("canvas"),i=n.getContext("2d"),c=e.querySelector(".win"),a=jt(r),d=Hr(),S=[30,300,3600],T=S[0],f=null,P=[],Y=1,G=0,A=0,B=null,z,Se="idle",Pe="",h=!1,j=null,oe=0,ne=!1,x=null,Q=1,ae=8,ue=()=>(j??m()).map(Math.round),W=(E)=>x===null?1:Math.min(1,Math.max(0,(E-x)/1000)),m=()=>Se==="reading"||Se==="chase-read"?a.read:Se==="tool"?a.tool:Se==="render"?a.render:a.write;function b(){Q=Math.max(1,n.getBoundingClientRect().width),ae=c.offsetWidth}function ge(){let E=Math.min(2,window.devicePixelRatio||1),k=Math.round(Q*E),X=Math.round(Ze*E);if(n.width!==k||n.height!==X)n.width=k,n.height=X;return i.setTransform(E,0,0,E,0,0),Q}function ce(E){i.moveTo(E[0].x,E[0].y);for(let k of Fr(E))i.bezierCurveTo(k.c1x,k.c1y,k.c2x,k.c2y,k.x,k.y)}function le(E,k,X,Ae,ve,pe,Ee,he,se){if(i.clearRect(0,0,n.width,n.height),i.save(),se<1)i.beginPath(),i.rect(0,0,E*(1-(1-se)**3)+6,Ze),i.clip();de(E,k,X,Ae,ve,pe,Ee,he),i.restore()}function Ge(E){let k=i.createLinearGradient(0,0,E*0.35,0);k.addColorStop(0,"rgba(0,0,0,1)"),k.addColorStop(1,"rgba(0,0,0,0)"),i.globalCompositeOperation="destination-out",i.fillStyle=k,i.fillRect(0,0,E*0.35,Ze),i.globalCompositeOperation="source-over"}function de(E,k,X,Ae,ve,pe,Ee,he){for(let[v,J]of pe??[]){if(J<=k||v>=k+X)continue;let we=(Math.max(k,v)-k)*E/X,o=(Math.min(k+X,J)-k)*E/X,s=Math.max(2,o-we);if(i.fillStyle=Ce(a.read,0.7),i.beginPath(),i.roundRect)i.roundRect(we,Ze-2,s,2,1);else i.rect(we,Ze-2,s,2);i.fill()}if(Ee||Ae.length<2){i.beginPath(),i.moveTo(0,Ze-Ut),i.lineTo(E,Ze-Ut),i.strokeStyle=Ee?Ce(a.muted,0.8):Ce(ue(),0.45),i.lineWidth=1.4,i.lineCap="round",i.stroke(),Ge(E);return}let se=ve.map((v)=>({x:(v.t-k)*E/X,y:Ze-Ut-Math.min(1,Math.max(0,v.v))*(Ze-ti-Ut)}));if(Ae[0].v===0&&se[0].x>0.5)se.unshift({x:0,y:Ze-Ut});if(Ae.at(-1).v===0)se.at(-1).y=Ze-Ut;let Xe=i.createLinearGradient(0,0,0,Ze);Xe.addColorStop(0,Ce(a.write,0.3)),Xe.addColorStop(1,Ce(a.write,0)),i.beginPath(),ce(se),i.lineTo(se.at(-1).x,Ze),i.lineTo(se[0].x,Ze),i.closePath(),i.fillStyle=Xe,i.fill();let De=i.createLinearGradient(0,0,E,0),Ve=[];for(let[v,J]of pe??[]){let we=Math.max(k,v),o=Math.min(k+X,J);if(o>we)Ve.push([(we-k)*E/X,"read"],[(o-k)*E/X,"write"])}let Te=f?.doing;if(Te?.kind==="tool"||Te?.kind==="compaction"){let v=Math.max(k,k+X-Te.ms);if(k+X>v)Ve.push([(v-k)*E/X,Te.kind==="tool"?"tool":"read"],[E,"write"])}Ve.sort((v,J)=>v[0]-J[0]);let Fe="write",Re=(v,J)=>De.addColorStop(Math.max(0,Math.min(1,v/E)),Ce(a[J],0.25+0.75*Math.min(1,v/E)));Re(0,Fe);for(let[v,J]of Ve){if(J===Fe)continue;Re(v,Fe),Re(v,J),Fe=J}if(Re(E,Fe),i.beginPath(),ce(se),i.strokeStyle=Ee?Ce(a.muted,0.8):De,i.lineWidth=1.4,i.lineJoin="round",i.lineCap="round",i.stroke(),he&&!Ee){let v=se.at(-1),J=Math.min(v.x,E-4),we=Te?.kind==="tool"?a.tool:f?.gauge?.prompt||f?.gauge?.reading?a.read:f?.gauge?.render&&f?.status==="idle"?a.render:a.write;for(let[o,s]of[[5.5,0.22],[2.2,1]])i.fillStyle=Ce(we,s),i.beginPath(),i.arc(J,v.y,o,0,7),i.fill()}Ge(E)}let ye=()=>B===null&&!Ie.matches&&(f?.status==="streaming"||Boolean(f?.turn?.active));function V(E,k=!1){if(!f||e.disabled)return;let X=ye(),Ae=f.status==="streaming"&&T===30?0:200,ve=m();if(!j||Ie.matches)j=[...ve];else{let _=Math.min(0.3,Math.min(1,Math.max(0,E-oe)/1000*9));j=ko(j,ve,_)}if(oe=E,ne=ve.some((_,O)=>Math.abs(_-j[O])>2),!ne)j=[...ve];let pe=Ie.matches?1:W(E);if(pe>=1)x=null;let Ee=ne||pe<1;if(X&&!k&&!Ee&&E-A<Ae)return;let he=!X&&h;h=X;let se=X?Math.min(1500,Math.max(0,E-G)):0,Xe=T*1000,De=P.at(-1)?.t,Ve=B!==null?B:X?f.generatedAt+se:De&&f.generatedAt-De<Xe?De:f.generatedAt,Te=Ve-Xe,Fe=Math.max(40,ge()-ae-8),Re=P.filter((_)=>_.t>=Te&&_.t<=Ve),v=Math.max(1,...Re.map((_)=>_.v));Y=X?Xr(Y,[v],Math.min(200,E-A)):v,A=E;let J=d(Re.map((_)=>({t:_.t,v:_.v/Y})),E,!X),we=!Re.some((_)=>_.v>0),o=f.gauge?.bands,s=[T,B??"",Fe,n.width,n.height,Se,we,Re.length,Re[0]?.t??0,Re.at(-1)?.t??0,Re.at(-1)?.v??0,Math.round(Y*10),o?.length??0,o?.at(-1)?.[1]??0,f?.doing?.kind??"",Math.round((f?.doing?.ms??0)/1000)].join("|");if(!k&&!X&&!he&&!Ee&&s===Pe)return;Pe=s,le(Fe,Te,Xe,Re,J,o,we,X,pe)}function je(E,k,X,Ae=!1){let ve=performance.now();if(X)Se=X;if(f!==E)G=ve;f=E,z=k,B=E?Kt(E.recording,E.generatedAt):null;let pe=T===3600&&E?.seriesWide?.v?.length?"seriesWide":T>30?"seriesLong":"series";P=E?Vr(E,E[pe]?.v?.length?pe:"series"):[];let Ee=T===30?z.clock30:T===300?z.clock5:z.clock60;if(c.textContent=B===null?Ee:`${Ee} · ${z.ended}`,!e.disabled)b();e.setAttribute("aria-label",`${z.clockAria}: ${c.textContent}`),e.title=B===null?c.textContent:`${c.textContent} · ${new Date(B).toLocaleString()}`,V(ve,Ae)}function te(){T=S[0],Y=1,f=null,Se="idle",Pe="",h=!1,j=null,ne=!1,x=null,d([],0),i.clearRect(0,0,n.width,n.height)}function Ue(){a=jt(r),Pe="",j=null,V(performance.now(),!0)}e.addEventListener("click",()=>{T=S[(S.indexOf(T)+1)%S.length],Y=1,d([],0),je(f,z,void 0,!0),t?.()});function re(){if(Ie.matches||!f)return;x=performance.now(),V(x)}function q(){return ye()||ne||x!==null}return{update:je,paint:V,reset:te,retheme:Ue,reveal:re,animating:q,get seconds(){return T}}}function Nt(e){let t=Number(e)||0;if(t>=1e9)return`${(t/1e9).toFixed(t>=10000000000?0:1)}B`;if(t>=1e6)return`${(t/1e6).toFixed(t>=1e8?0:1)}M`;if(t>=1e4){let r=Math.round(t/1000);return r>=1000?`${(t/1e6).toFixed(1)}M`:`${r}k`}if(t>=1000)return`${(t/1000).toFixed(1)}k`;return String(Math.round(t))}function Lt(e,t=0){let n=((Number(e)||0)*100).toFixed(t);if(t>0)n=n.replace(/\.?0+$/,"");return`${n}%`}function es(e){let t=Number(e)||0;if(t<=0)return"—";if(t<1000)return`${Math.round(t)} ms`;return`${(t/1000).toFixed(t<1e4?1:0)} s`}function Nn(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`$${e.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}`;return`$${e.toFixed(Math.abs(e)>=10?2:4)}`}function yo(e){let t=Number(e);if(!Number.isFinite(t)||t<1000)return"";let r=Math.floor(t/1000);if(r<60)return`${r}s`;let n=Math.floor(r/60);if(n<60)return`${n}m ${String(r%60).padStart(2,"0")}s`;return`${Math.floor(n/60)}h ${String(n%60).padStart(2,"0")}m`}var ts=`.totals-grid {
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
`;var os=[{key:"input",label:"In",share:"prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included, and their share of the prompt"},{key:"output",label:"Out",share:"generated",hint:"tokens written in the answers, subagents included, and their share of the generated tokens"},{key:"reasoning",label:"Think",share:"generated",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}];function ns(e){let t=e.getRootNode();(t.head??t).append(_e("style","",ts));let r=new Map;e.textContent="";for(let n of os){let i=_e("div",["cell",n.top?"cell-top":""].filter(Boolean).join(" ")),c=_e("span","cell-label",n.label),a=_e("span","cell-value","0"),d=_e("i","cell-share","");a.append(d),i.append(c,a),i.title=n.hint,e.append(i),r.set(n.key,{value:a,share:d})}return r}var Ln=new WeakMap;function rs(e,t,r=!1){ni(e,t);for(let{value:n}of e.values()){let i=n.textContent;if(r&&Ln.has(n)&&Ln.get(n)!==i)n.animate([{opacity:0.45,transform:"translateY(.3em)"},{opacity:1,transform:"none"}],{duration:520,easing:"cubic-bezier(.16, 1, .3, 1)"});Ln.set(n,i)}}function ni(e,t){let r=t.totals??{},n=r.prompt||0,i=r.generated||0;for(let c of os){let a=e.get(c.key);if(!a)continue;if(!t.totals){a.value.firstChild.textContent="—",a.share.textContent="";continue}let d=r[c.key]??0;if(c.key==="ttft"){a.value.firstChild.textContent=t.live?.ttftMs>0?es(t.live.ttftMs):"—",a.share.textContent="";continue}if(c.key==="cacheHitRate"){a.value.firstChild.textContent=n>0?Lt(d,0):"—",a.share.textContent="";continue}if(a.value.firstChild.textContent=Nt(d),c.key==="cacheRead"){a.share.textContent=r.cacheWrite>0?`write ${Nt(r.cacheWrite)}`:"";continue}let S=c.share==="prompt"?n:c.share==="generated"?i:0;a.share.textContent=S>0?Lt(d/S,1):""}}var ss=24;function as(e){let t=Number(e?.total)||0,r=Number(e?.cache)||0,n=Number(e?.processed)||0,i=Number(e?.timeMs)||0,c=t-r;if(!(c>0))return{share:1,leftMs:null};let a=Math.min(c,Math.max(0,n-r)),d=a/c,S=a>0&&i>0&&d<1?(c-a)*i/a:null;return{share:d,leftMs:S}}var is=(e,t)=>t?`${e} · ${t}`:e,ri=(e)=>e.length>ss?`${e.slice(0,ss-1)}…`:e;function Pn(e,t){if(!e)return null;let r=yo(e.ms);if(e.kind==="compaction")return is(t.compactingNow,r);if(e.kind==="tool"){let n=typeof e.name==="string"&&e.name?ri(e.name):"";return is(n?`${t.runningTool} ${n}`:t.toolRunning,r)}return null}var cs=(e)=>{let t=e.trim();if(!t)return"";let n=(t.split(":")[0]??"").toLowerCase();return n.endsWith("-gguf")?n.slice(0,-5):n},ls=(e,t)=>{let r=cs(e),n=cs(t);if(!r||!n)return!1;if(r===n)return!0;return r.endsWith(`/${n}`)||n.endsWith(`/${r}`)};var Yt=["read","wait","write","tool"],gt=(e,t)=>t==="read"?e.readMs:t==="wait"?e.waitMs:t==="write"?e.writeMs:e.toolMs,ds=(e)=>{let t=null;for(let r of Yt)if(gt(e,r)>0&&(t===null||gt(e,r)>gt(e,t)))t=r;return t},us=(e)=>{let t=e;if(!t||typeof t!=="object")return null;if(![t.totalMs,t.readMs,t.waitMs,t.writeMs,t.toolMs].every((i)=>typeof i==="number"&&Number.isFinite(i)&&i>=0))return null;let n=t;if(n.totalMs<=0||Math.abs(n.readMs+n.waitMs+n.writeMs+n.toolMs-n.totalMs)>1)return null;return n};var et="—",Gn=(e)=>Number.isFinite(e)?e===0?"0":e.toFixed(e>=100?0:1):et,Dn=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:et,Co=(e)=>`${100*Math.max(0,Math.min(1,e||0))}%`,Pt=(e)=>{if(!Number.isFinite(e))return et;let t=Math.round(e/1000);if(t<60)return`${e<1e4?(e/1000).toFixed(1):t}s`;if(t<3600)return`${Math.floor(t/60)}m${t%60?` ${t%60}s`:""}`;return yo(t*1000)},ze=(e,t)=>{if(e.textContent!==t)e.textContent=t};function ps(e,{onWindow:t,totals:r=!1,expandedClock:n}={}){if(n)e.dataset.dial="large";let i=e.attachShadow({mode:"open"}),c=_e("div");c.id="root",c.innerHTML=`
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
    <div class="slot clock-slot" inert><div>
      <button type="button" class="sparkrow" disabled>
        <canvas class="trace" aria-hidden="true"></canvas>
        <span class="win" aria-hidden="true"></span>
      </button>
    </div></div>
    <div class="receipt" hidden><div class="receipt-in"></div></div>
    <div class="fold"><div class="rows" id="facts" role="group"></div></div>`,i.append(_e("style","",`${Dr}
${Gr}`),c);let a=(l)=>c.querySelector(l),d=a(".hero"),S=a(".value"),T=a(".unit"),f=a(".state"),P=a(".sparkrow"),Y=a(".clock-slot"),G=a(".receipt"),A=a(".fold"),B=qr(a(".dial"),c,a(".dial-limit")),z=Zr(P,t,c),Se=a(".rows"),Pe=new Map,h=wt.en,j=!1,oe=null,ne=!0,x=null,Q="",ae="",ue=null,W=null,m=null,b=null,ge=0,ce=null,le=!1,Ge=null,de=500,ye=null,V=0,je=0,te=!1,Ue=()=>!ne&&!document.hidden&&!Ie.matches;function re(l=!1){let g=document.documentElement?.dataset?.ocTheme??"";if(!l&&(e.dataset.ocTheme??"")===g)return;e.dataset.ocTheme=g,B.retheme(),z.retheme()}new MutationObserver(()=>re()).observe(document.documentElement,{attributes:!0,attributeFilter:["data-oc-theme"]});function q(){let l=x?.gauge?.mac,g=l?.pressure==="warning"||l?.pressure==="critical",U=0;d.setAttribute("aria-expanded",String(j));for(let[M,N]of Pe){let I=j;if(M==="memory")I=x?.gauge?.macSupported!==!1&&(j||g);if(M==="tree")I=j&&x?.subagents?.running>0;if(!I&&oe===M)oe=null;let F=I&&oe===M;if(N.slot.inert=!I,I)N.row.style.setProperty("--i",String(U++));N.row.classList.toggle("open",F),N.button.setAttribute("aria-expanded",String(F)),N.detail.inert=!F}}d.addEventListener("click",()=>{if(j=!j,!j)oe=null;if(q(),x)ct(x,Boolean(Kt(x.recording,x.generatedAt)))});function E(l){let g=_e("div","slot");g.inert=!0;let U=_e("div","row");U.dataset.fact=l,U.innerHTML=`<button type="button" class="line" aria-expanded="false" aria-controls="detail-${l}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${l}"></div></div>`;let M=U.querySelector("button"),N={slot:g,row:U,button:M,label:U.querySelector(".k"),value:U.querySelector(".v"),detail:U.querySelector(".in")};return M.addEventListener("click",()=>{oe=oe===l?null:l,q()}),Pe.set(l,N),g.append(U),Se.append(g),N}function k(l){let g=_e("div","item"),U=_e("span","k"),M=_e("span","v");return g.append(U,M),l.append(g),(N,I,F=!1)=>{g.hidden=F,ze(U,h[N]),ze(M,I)}}function X(l,g){let U=_e("div","meters"),M=Array.from({length:g},()=>{let N=_e("div","meter"),I=_e("i","fill");return N.append(I),U.append(N),I});return l.append(U),M}let Ae=E("reply"),ve=E("tree"),pe=E("model"),Ee=E("memory"),he=_e("div","segs"),se=_e("div","sub"),Xe=Yt.map((l)=>_e("i",`seg ${l}`));he.append(...Xe),Ae.detail.append(he,se);let De=k(Ae.detail),Ve=k(Ae.detail),Te=k(Ae.detail),Fe=k(pe.detail),Re=k(pe.detail),v=k(pe.detail),[J,we]=X(pe.detail,2),o=k(pe.detail),s=_e("div","sub id");pe.detail.append(s);let _=r?_e("div","totals-grid"):null;if(_)_.setAttribute("role","group"),A.after(_);let O=_&&ns(_),[Z]=X(Ee.detail,1),K=k(Ee.detail),ie=k(Ee.detail),rt=k(Ee.detail),Oe="";function ct(l,g){let U=l?.gauge,M=U?.lastTurn,N=us(M?.split),I=In(l),F=M?.askMs>=1000?M.askMs:0,ee=N?ds(N):null,fe=F>0&&(!ee||F>gt(N,ee));ze(Ae.label,h.took);let be=N?Pt(N.totalMs+(fe?F:0)):et,xe=Number.isSafeInteger(M?.tokens)&&M.tokens>0?M.tokens:null;ze(Ae.value,j&&xe!==null?`${be} · ${xe.toLocaleString(e.lang==="zh"?"zh-CN":"en-US")} ${h.tokens}`:be);let $e=Yt.filter((We)=>N&&gt(N,We)>=50).map((We)=>`${Pt(gt(N,We))} ${h[We]}`);if(F)$e.push(`${Pt(F)} ${h.askYou}`);ze(se,$e.join(" · ")),he.hidden=!N,Xe.forEach((We,Vt)=>{We.style.width=Co(N?gt(N,Yt[Vt])/N.totalMs:0)});let tt=!g&&!I&&M?.endedAt&&M.endedAt!==Ge&&le;if(tt)B.land();if(tt&&Ue())m?.cancel(),m=he.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});let lt=N?[`${h.took} <b>${be}</b>`,xe!==null?`<b>${xe.toLocaleString(e.lang==="zh"?"zh-CN":"en-US")}</b> ${h.tokens}`:""].filter(Boolean).join(" · "):"";Po(I||j?"":lt,Boolean(tt)),Ge=M?.endedAt,le=I,De("mostly",fe?h.askYou:ee?h[ee]:et);let to=M?.tokensPerSecond;Ve("speed",Number.isFinite(to)?`${Gn(to)} ${h.unit} · ${M.source==="estimate"?h.estimated:h.measured}`:et),Te("firstWord",Pt(I?l.live?.ttftMs:M?.ttftMs??l?.live?.ttftMs));let Tt=U?.chatModel,it=U?.model,at=l?.cost;ze(pe.label,h.model),ze(pe.value,Tt?.name||et),ze(s,Tt?.id||"");let Be=[Tt&&it&&ls(Tt.id,it.id)?h.thisModel:it?.name,it?.quant].filter(Boolean).join(" · ");pe.button.title=[Tt?.id,it&&`${h.engineHolds}: ${Be}`].filter(Boolean).join(" · "),o("engineHolds",Be||et),Fe("cost",Nn(at?.billed?.total));let Ne=at?.mode==="api"&&Number.isFinite(at.total)&&(at.coverage>0||!at.lowerBound);Re("listValue",Ne?`${at.lowerBound?"≥ ":""}${Nn(at.total)}`:l?.totals?.steps?h.noPrice:et);let Le=l?.live?.lastStep,He=Le&&Le.total-Le.tokens+Le.cacheRead+Le.cacheWrite,dt=He>0?Le.cacheRead/He:null,Rt=l?.totals?.prompt>0?l.totals.cacheHitRate:null;if(v("cacheHit",Rt===null?et:`${dt===null?et:Lt(dt,0)} ${h.step} · ${Lt(Rt,0)} ${h.total}`),J.style.width=Co(dt),we.style.width=Co(Rt),_){if(_.hidden=!l?.totals,!_.hidden)rs(O,l,Ue())}let Ye=U?.mac;ze(Ee.label,h.memory);let mt=["warning","critical"].includes(Ye?.pressure);ze(Ee.value,`${Dn(Ye?.usedBytes)}${mt?` · ${h[Ye.pressure]}`:""}`),Ee.row.classList.toggle("warning",Ye?.pressure==="warning"),Ee.row.classList.toggle("critical",Ye?.pressure==="critical"),K("totalMemory",Dn(Ye?.totalBytes)),ie("swap",Dn(Ye?.swapUsedBytes)),rt("pressure",h[Ye?.pressure]??et),Z.style.width=Co(Ye?.totalBytes>0?Ye.usedBytes/Ye.totalBytes:0);let pt=l?.subagents?.active??[];ze(ve.label,h.tree),ze(ve.value,String(l?.subagents?.running??0));let Xt=pt.map((We,Vt)=>[We.title||`${h.subagent} ${Vt+1}`,`${Gn(We.tps)} ${h.unit}`,Number.isFinite(We.generated)&&`${Nt(We.generated)} ${h.tokens}`].filter(Boolean).join(" · "));if(l?.subagents?.running>pt.length)Xt.push(`+${l.subagents.running-pt.length}`);let no=JSON.stringify(Xt);if(no!==Oe)Oe=no,ve.detail.replaceChildren(...Xt.map((We)=>_e("div","sub",We)));return q(),Boolean(tt)}let Dt=G.querySelector(".receipt-in"),st=0;function At(){clearTimeout(st),st=0,b=null,G.hidden=!0,G.removeAttribute("data-open"),G.dataset.body=""}function Po(l,g){if(l){if(G.dataset.body!==l)G.dataset.body=l,Dt.innerHTML=l;let U=Boolean(b);if(!G.hidden&&!U)return;if(clearTimeout(st),st=0,b=null,G.hidden=!1,G.removeAttribute("data-open"),G.getBoundingClientRect(),Ue()&&g)st=setTimeout(()=>G.setAttribute("data-open",""),320);else G.setAttribute("data-open","")}else if(!G.hidden&&!b){if(!Ue()){At();return}G.removeAttribute("data-open"),b=!0,st=setTimeout(At,340)}}function Go(l,g){if(f.title=g||"",g)f.hidden=!1,f.removeAttribute("aria-hidden"),ze(f,g);if(ae===l&&(g&&ue===f||!g&&!ue))return;let U=ue;if(ae=l,W?.cancel(),W=null,!g){if(ue=null,U===f&&Ue())f.setAttribute("aria-hidden","true"),W=f.animate([{opacity:1},{opacity:0}],{duration:200,easing:jr}),W.onfinish=()=>{if(!ue)f.hidden=!0,ze(f,""),W=null};else f.hidden=!0,ze(f,"");return}if(ue=f,Ue())W=zt(f)}function qt(l){if(ce=null,document.hidden)return;let g=Math.min(0.05,Math.max(0,(l-ge)/1000)),U=B.frame(g,l);if(ge=l,ye!==null&&l-V>=de)eo(ye,!1),ye=null;if(z.paint(l),Ue()&&(U||ye!==null||!P.disabled&&Zt()))ce=requestAnimationFrame(qt)}let ut=0,Zt=()=>performance.now()<ut,Ot=null,$t=null;function Ht(){Ot?.remove(),$t?.cancel(),Ot=$t=null}function eo(l,g,U=T.textContent){Ht();let M=S.textContent,N=Number(l)<Number(M)?-1:1,I=Ue(),F=I&&M!==et&&l!==et&&(M.length!==l.length||M.indexOf(".")!==l.indexOf("."));if(F){let ee=_e("span","previous");ee.setAttribute("aria-hidden","true"),ee.dataset.number=M,ee.dataset.unit=T.textContent,ee.style.color=getComputedStyle(S).color,S.parentNode.append(ee),Ot=ee;let fe={duration:Mo,easing:yn,fill:"forwards"},be=ee.animate([{opacity:1,transform:"none"},{opacity:0,transform:`translateY(${-N*100}%)`}],fe);if(be.onfinish=()=>{if(ee.remove(),Ot===ee)Ot=null},$t=S.animate([{opacity:0,transform:`translateY(${N*100}%)`},{opacity:1,transform:"none"}],{duration:Mo,easing:yn}),T.textContent===U)zt(T,{distance:4,duration:Mo})}Yr(S,l,{move:I&&!F,direction:N,all:g,stagger:g?55:0}),V=performance.now()}function St(l,g=""){if(l!==x)je=performance.now();x=l,Q=g;let U=Boolean(Kt(l?.recording,l?.generatedAt)),M=l?.status,N=l?.gauge,I=l?.live?.lastStep,F=M==="idle",ee=M?.startsWith("waiting-"),fe=!ee&&N?.prompt?.total>0?N.prompt:null,be=F&&!fe?N?.render:null,xe=l?.doing??null,$e=!ee&&xe?.kind==="compaction",tt=fe?as(fe):null,lt=!ee&&!fe?l?.gauge?.reading??null:null,to=(l?.generatedAt??Date.now())+Math.min(1500,performance.now()-je),Tt=N?.engineTps??I?.tps,it=$r(l?.stream,h),at=N?.lastTurn?.tokensPerSecond,oo=!In(l)&&!fe&&!lt&&!$e&&!it&&Number.isFinite(at),Be=M,Ne="",Le=null;if(!l)Be="notice",Ne=g||h.connecting;else if(it&&!fe&&!be)Be="connection",Ne=it;else if(ee)Ne=M==="waiting-question"?h.waitingQuestion:h.waitingPermission;else if($e)Be="compaction",Le=tt?tt.share:null,Ne=Pn(Le===null?{...xe,ms:null}:xe,h);else if(fe){if(Be=fe.kind,Le=tt.share,Ne=Be==="compaction"?h.compacting:h.reading,tt.leftMs!==null)Ne+=` · ${Pt(tt.leftMs)} ${h.left}`}else if(lt){if(Be="reading",Le=Number.isFinite(lt.share)?lt.share:null,Ne=h.reading,lt.newTokens>0)Ne+=` · ${Nt(lt.newTokens)} ${h.newTokens}`}else if(xe?.kind==="tool")Be="tool",Ne=Pn({...xe,ms:null},h);else if(M==="tool")Ne=h.toolRunning;else if(M==="failed")Ne=h.failed;else if(be){Be="render";let kt=be.step;if(kt?.max>0)Le=kt.value/kt.max;Ne=[kt?`${h.render} ${kt.value} / ${kt.max}`:h.render,be.state!=="queued"&&be.startedAt&&Pt(l.generatedAt-be.startedAt),be.queued>0&&`${be.queued} ${h.queued}`].filter(Boolean).join(" · ")}else if(F&&oo)Ne=I&&!Number.isFinite(Tt)?h.tooShort:h.lastReply;else if(M==="streaming")Ne=l.live?.tps>0?h.write:h.thinking;else if(F)if(I&&!Number.isFinite(Tt))Ne=h.tooShort;else Ne=N?.lastTurn||l.totals?.steps?h.lastReply:h.noReplyYet;Go(Be,Ne);let He=!l?"idle":it?"dropped":ee?"waiting":$e?Le!==null?"reading":"chase-read":fe?"reading":Be==="reading"?"reading":Be==="tool"?"tool":M==="failed"?"failed":Be==="render"?"render":M==="streaming"?"writing":"idle",dt=He==="writing",Rt=!it&&Number.isFinite(l?.live?.tps)?Math.max(0,l.live.tps):null,Ye=oo?at:dt||Rt===null?Rt:0,mt=Gn(Ye),pt=`${h.unit}${oo?` ${h.avg}`:dt?` ${h.now}`:""}`;T.hidden=Ye===null;let Xt=dt||He==="reading"||He==="tool"||He==="compaction"||He==="chase-read"||He==="render";S.classList.toggle("stale",!Xt);let no=c.dataset.phase==="writing";if(c.dataset.phase=He,(He==="reading"||He==="render")&&Le!==null)mt=String(Math.round(Le*100)),pt="%",T.hidden=!1,S.classList.remove("stale");let We=Be==="compaction"&&Le===null||He==="tool"?xe?.ms:He==="reading"&&Le===null&&lt?to-lt.since:null;if(Number.isFinite(We))mt=String(Math.max(0,Math.floor(We/1000))),pt="s",T.hidden=!1;B.set({phase:He,share:Le,indeterminate:He==="reading"&&Le===null,speed:dt?Rt:0,peak:l?.rates?.peak,lastSpeed:at,still:ne||U});let Vt=l&&(l.series?.v?.length||I||N?.lastTurn||dt),Xn=Boolean(Vt)&&!n?.open;Y.inert=!Xn,P.disabled=!Xn,z.update(l,h,He);let ro=ct(l,U);if(dt&&no&&!ro&&Ue()&&mt!==S.textContent)ye=mt;else if(ye=null,mt!==S.textContent||ro)eo(mt,ro&&Ue(),pt);if(T.textContent!==pt){if(T.textContent=pt,Ue())zt(T,{distance:4,duration:360})}if(l&&ne)c.getBoundingClientRect(),c.removeAttribute("data-still"),ne=!1;if(l&&!te&&!document.hidden){if(te=!0,!U)Do()}return ut=l?.series?.v?.length&&z.animating()?performance.now()+1500:0,p(),ro}function Do(){if(Ie.matches)return;B.ignite(),z.reveal(),[..._?.children??[]].forEach((l,g)=>zt(l,{delay:180+g*45,duration:620}))}function p(){if(ce!==null||!Ue())return;if(!B.busy()&&ye===null&&(P.disabled||!Zt()))return;ge=performance.now(),ce=requestAnimationFrame(qt)}document.addEventListener("visibilitychange",()=>{if(!document.hidden)p()});function R(){if(ce!==null)cancelAnimationFrame(ce);ce=null,ne=!0,c.setAttribute("data-still","");for(let l of[W,m])l?.cancel();W=m=null,oe=ue=Ge=null,ae="",j=le=!1,Ht(),ye=null,At();for(let l of c.getAnimations({subtree:!0}))l.cancel();B.reset(),z.reset(),St(null)}function w(l){h=l.locale?.toLowerCase().startsWith("zh")?wt.zh:wt.en,e.lang=h===wt.zh?"zh":"en",e.dataset.pointer=l.device?.pointer??"",d.title=h.facts,Se.setAttribute("aria-label",h.facts),_?.setAttribute("aria-label",h.sessionTotals),re(!0),St(x,Q)}Br.addEventListener("change",(l)=>{if(l.matches){if(Ht(),ce!==null)cancelAnimationFrame(ce);ce=null;for(let g of c.getAnimations({subtree:!0}))g.cancel();for(let g of S.querySelectorAll(".roll"))g.classList.remove("roll"),delete g.dataset.was;if(W=m=null,b)At();else if(!G.hidden)clearTimeout(st),G.setAttribute("data-open","");f.hidden=ue!==f,B.still()}St(x,Q)});let C=-1;return new ResizeObserver(()=>{if(e.clientWidth===C)return;C=e.clientWidth,requestAnimationFrame(()=>St(x,Q))}).observe(e),n?.addEventListener("toggle",()=>St(x,Q)),re(),R(),{render:St,reset:R,configure:w,get seconds(){return z.seconds}}}var Lo=hn(),No=document.querySelector("#root"),Gt=ps(No,{totals:!0,onWindow:Hn}),Qt=null,$n="",Jt=0,_s,wo=0,vo=0,Uo=!1,Es="Open a chat to read its usage.";new ResizeObserver(()=>{let e=Math.max(24,Math.ceil(No.getBoundingClientRect().height)+2);if(!Uo||e===vo)return;vo=e,Lo.setHeight(e).catch(()=>{if(e===vo)vo=0})}).observe(No);async function fs(e){if(e!==Jt||!Qt||document.hidden)return;let t;try{let r=await Lo.serviceRequest({method:"GET",path:"/state",query:{session:Qt,model:$n,surface:"status",window:String(Gt.seconds)}});if(e!==Jt)return;let n=JSON.parse(r.body);if(!n.ok)throw Error(n.error||"Gauge cannot read this session.");Gt.render(n),wo=0,t=Wr(n)}catch(r){if(e!==Jt)return;wo++,t=Math.min(5000,500*2**wo);let n=r instanceof y&&["NO_SERVICE","NOT_GRANTED","DISABLED"].includes(r.code);Gt.render(null,n?"Allow the local service in Settings → Extensions.":r.message||"Gauge could not read this session.")}if(e===Jt)_s=setTimeout(()=>void fs(e),t)}function Hn(){clearTimeout(_s),fs(++Jt)}function hs(e){let t=e?.id??null,r=typeof e?.model==="string"?e.model:"";if(Qt===t&&r===$n&&Uo)return;if(!Uo||Qt!==t)Gt.reset(),wo=0;if(Uo=!0,Qt=t,$n=r,!t)Gt.render(null,Es);Hn()}Lo.onReady((e)=>{Sn(e,document.documentElement),Gt.configure(e),Es=No.lang==="zh"?"打开会话以查看用量。":"Open a chat to read its usage.",hs(e.session)});Lo.onSession(hs);document.addEventListener("visibilitychange",Hn);})();
