(()=>{var X="openchamber.sdk",V=1;var Ho=`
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
`;function Bn(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let r=new WeakMap;e.addEventListener("scroll",(n)=>{let i=n.target===e?t:n.target;if(!(i instanceof Element))return;if(!i.hasAttribute("data-oc-scrolling"))i.setAttribute("data-oc-scrolling","");let c=r.get(i);if(c!==void 0)clearTimeout(c);r.set(i,setTimeout(()=>{r.delete(i),i.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var ms=`(${Bn.toString()})(document);`;var Xo=128,Vo=65536;var lo=128;var uo=65536;var Fo=8000,Bo=192000,Wo=120000;var Wn=(e)=>{let t=[],r=0,n=0;return{push:(i)=>{t.push(i),n+=i.length;while(n-r>e&&t.length>1){let c=t.shift();n-=c?.length??0,r=0}},pull:(i)=>{let c=0;while(c<i.length&&t.length>0){let a=t[0],d=Math.min(i.length-c,a.length-r);if(i.set(a.subarray(r,r+d),c),c+=d,r+=d,r>=a.length)t.shift(),n-=a.length,r=0}i.fill(0,c)},clear:()=>{t.length=0,r=0,n=0},get size(){return n-r}}};var Yn=/^[a-z][a-z0-9-]{0,39}$/;var Kn=(e)=>Object(e)===e&&!Array.isArray(e),Ko=(e,t)=>Object.keys(e).every((r)=>t.includes(r)),zn=(e)=>String(e)===e&&e.length>=1&&e.length<=60,jn=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Jn=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let r of e){if(!Kn(r)||!Yn.test(r.id)||!zn(r.label))return!1;if(r.disabled!==void 0&&r.disabled!==!0&&r.disabled!==!1)return!1;if(t.has(r.id))return!1;if(t.add(r.id),r.kind==="button"){if(!Ko(r,["kind","id","label","disabled"]))return!1;continue}if(r.kind!=="select"||!Ko(r,["kind","id","label","value","options","disabled"]))return!1;if(!jn(r.value)||!Array.isArray(r.options)||r.options.length<1||r.options.length>16)return!1;let n=new Set;for(let i of r.options){if(!Kn(i)||!Ko(i,["value","label"])||!jn(i.value)||!zn(i.label)||n.has(i.value))return!1;n.add(i.value)}if(!n.has(r.value))return!1}return!0};var Qn=["{id}","{segment}","{segments+}"];var Ti=new Set(Qn);var qn=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var Ri=new Set(qn);var po=20000000,_o=256;var zo=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Zn=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let r=0;r<e.bytes.byteLength;r+=1)if(e.bytes[r]!==t.bytes[r])return!1;return!0};var er=/^[A-Za-z0-9_-]{1,80}$/;var tr=["left","right","top","bottom"];var or=(e,t=0,r={remaining:16000})=>{if(--r.remaining<0||t>=32)return!1;if(e===null)return!0;let n=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let i of n)if(!or(i,t+1,r))return!1;return!0},jo=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(jo);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(jo)}return String(e)===e||Number.isFinite(e)},Yo=(e)=>{try{if(String(e.id)!==e.id||!er.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!tr.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!or(e.data)||!jo(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var nr=/^[0-9a-f]{7,64}$/i,rr=(e)=>nr.test(e),Jo=255,sr=(e,t,r)=>({openSurface:(n,i)=>e({channel:X,v:V,type:"open-surface",id:t(),payload:i===void 0?{surfaceId:n}:{surfaceId:n,options:i}}),openCommit:(n)=>rr(n)?e({channel:X,v:V,type:"open-commit",id:t(),payload:{sha:n}}):r("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:n})=>{let i=n.trim();if(!i||i.length>Jo)return r(`Base must contain 1 to ${Jo} characters.`);return e({channel:X,v:V,type:"open-walkthrough",id:t(),payload:{base:i}})}});var qo=2000;var ar=["file","directory","other","missing"],Zo=(e)=>Boolean(e&&"sessionId"in e),en=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Eo=500,fo=32000,cr=16000,lr=128,dr=200,ho=2000,ur=16000,pr=80,_r=200,Er=16000;var fr=2000;var tn=20000,So=1024,To=2000000;var mo=64000,go=8000,on=4000;var nn=960000;var hr=999,Sr=1e4,Wt=500,Tr=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],mr=["stopped","starting","ready","failed"],ys=new Set(Tr),gr=(e)=>ys.has(e),Ar=(e)=>e&&gr(e)?e:"HOST_REJECTED",vt=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(vt);if(Object(e)===e)return Object.values(e).every(vt);return!1},Or=(e)=>vt(e)&&JSON.stringify(e).length<=Er,ir=(e)=>e?.trim().slice(0,_r)??"",Rt=(e)=>{let t=e.id.trim().slice(0,lr),r=e.title.trim().slice(0,dr),n=e.url.trim().slice(0,ho),i=e.text?.trim().slice(0,ur),c=e.author?.trim().slice(0,pr),a=e.kind==="pull"?"pull":"issue",d={providerId:e.providerId.trim(),id:t,title:r||t,url:n,kind:a};if(i)d.text=i;if(c)d.author=c;if(a==="pull"){let S=ir(e.branches?.head),T=ir(e.branches?.base);if(S&&T)d.branches={head:S,base:T}}if(Or(e.data))d.data=e.data;return d},rn=(e)=>{let t=Rt(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},sn=(e)=>{let t={text:e.text.trim().slice(0,cr)};if(e.send)t.send=!0;return t},an=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(hr,Math.max(0,Math.round(e)))},cn=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Sr,Math.max(0,Math.ceil(e)))};var wt=(e)=>e.length>0&&e.length<=So&&!e.includes("\x00")&&!e.includes("\\");var Kt=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>fr)return!1;return!e.split("/").some((r)=>r==="."||r==="..")},Cs=new Set(mr),ln=(e)=>Boolean(e&&"status"in e&&Cs.has(String(e.status))&&!("body"in e)),dn=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),un=(e)=>Boolean(e&&"written"in e&&e.written===!0),pn=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),vs=new Set(ar),_n=(e)=>Boolean(e&&"kind"in e&&"size"in e&&vs.has(String(e.kind))&&Number.isFinite(e.size)),En=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),ws=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),Us=(e)=>Object(e)===e?e:null,Qo=(e)=>String(e)===e&&e.length>0,Ns=(e)=>{if(!Qo(e.id))return null;if(e.ok===!0){let t={channel:X,v:V,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&Qo(e.error))return{channel:X,v:V,type:"result",id:e.id,ok:!1,error:e.error,code:Ar(Qo(e.code)?e.code:void 0)};return null},fn=(e)=>{let t=Us(e);if(!t||t.channel!==X||t.v!==V)return null;if(t.type==="result")return Ns(t);if(!ws.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var Rr=(e,t,r,n)=>{let i={channel:X,v:V},c=(d)=>d!==void 0&&(!d.trim()||d.length>1024),a=()=>r("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(d)=>{if(c(d.sessionId))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(d.sessionId!==void 0&&!n())return a();return e({...i,type:"session-link",id:t(),payload:{...Rt(d),sessionId:d.sessionId}})},sessionUnlink:({url:d,sessionId:S})=>{if(c(S))return r("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!n())return a();let T=d.trim().slice(0,ho);if(!T)return r("BAD_PATH","A link URL is required.");return e({...i,type:"session-unlink",id:t(),payload:{url:T,sessionId:S}})}}};var hn=67108864,br=300000,Ao=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),xr=(e)=>Boolean(e&&"status"in e&&"bytes"in e&&Number.isInteger(e.status)&&e.bytes instanceof Uint8Array),Mr=(e,t,r,n,i)=>{async function c(a){if(!Kt(a.path))return n();let d=a.responseType==="bytes",S=a.bytes!==void 0||d;if(S&&!i())return r("UNSUPPORTED","This OpenChamber cannot move bytes between a panel and its service.");if(a.bytes!==void 0){if(!(a.bytes instanceof Uint8Array)||a.body!==void 0||a.method==="GET")return r("HOST_REJECTED","Send bytes as a Uint8Array, without a body, on a method other than GET.");if(a.bytes.byteLength>hn)return r("FILE_TOO_LARGE",`Bytes are over ${hn}.`)}let T={channel:X,v:V,type:"service-request",id:t(),payload:a},f=await(S?e(T,br):e(T));if(d){if(xr(f))return f}else if(Ao(f))return f;return r("HOST_REJECTED","Host service request result was empty.")}return c};var kr=(e)=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let r=String(t.mime),n=String(t.dataUrl),i=t.background===null?null:String(t.background);return r===t.mime&&r.length>0&&n===t.dataUrl&&n.startsWith("data:")&&(i===null||i===t.background)}if(t.kind==="symbol"){let r=String(t.symbol),n=t.color===null?null:String(t.color);return r===t.symbol&&r.length>0&&(n===null||n===t.color)}return!1};var Ir=(e,t,r,n)=>{let i={channel:X,v:V},c=async(a)=>{if(a.kind!=="projects")r(a.projectId);let d=await e({...i,type:"workspace-read",id:t(),payload:a});if(!d||!("kind"in d)||!("state"in d)||d.kind!==a.kind)return n("Host did not return workspace data.");return d};return{listProjects:async()=>{let a=await c({kind:"projects"});if(a.kind!=="projects")return n("Expected projects.");return a},getProjectIcon:async(a)=>{r(a);let d=await e({...i,type:"project-icon",id:t(),payload:{projectId:a}});if(!kr(d))return n("Host did not return a project icon.");return d},listWorktrees:async(a)=>{let d=await c({kind:"worktrees",projectId:a});if(d.kind!=="worktrees")return n("Expected worktrees.");return d},listSessions:async(a)=>{let d=await c({kind:"sessions",projectId:a});if(d.kind!=="sessions")return n("Expected sessions.");return d}}};var yr=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),Ls=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class I extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var Cr=()=>Promise.reject(new I("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Oo=()=>Promise.reject(new I("BAD_PATH",`File path must be 1 to ${So} characters without NUL or backslash.`)),Ro=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new I("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},U=(e)=>(e.value+=1,`oc-${e.value}`),Sn=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new I("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let r=e.acceptSource??((o)=>o===t.parent),n=e.requestTimeoutMs??tn,i=new Set,c=new Set,a=new Set,d=new Set,S=new Set,T=new Set,f=new Set,P=new Set,q=new Set,G=new Set,A=new Set,B=new Set,Y=[],me=null,Pe=null,h=new Set,J=new Set,se=null,ie=null,k=!1,ee=new Map,ce=new Map,Ee=new Map,K=!1,g={value:0},b=null,Re=null,le=!1,de=!1,$e=null,ue=null,ye=(o)=>{if(!o)return null;return{sessionId:o.id,phase:o.busy?"started":"completed"}},F=(o)=>{t.parent.postMessage(o,"*")},We=()=>{if(K||t.parent===t||B.size===0||b?.features?.lateGenerateResults!==!0)return;F({channel:X,v:V,type:"generate-late-listen"})},oe=(o,s)=>{for(let E of o)try{E(s)}catch(O){console.error(O)}},lt=(o)=>{if(!(o instanceof MessageEvent))return;if(!r(o.source))return;let s=fn(o.data);if(!s)return;if(s.type==="workspace"){let O=ce.get(s.payload.subscriptionId);if(O)oe([O],s.payload.snapshot);return}if(s.type==="shells"){let O=Ee.get(s.payload.subscriptionId);if(O)oe([O],s.payload.snapshot);return}if(s.type==="microphone-audio"){ue?.queue.push(s.payload.samples);return}if(s.type==="microphone-ended"){let O=ue;if(!O)return;ue=null,O.release(),oe(O.endedListeners,s.payload.reason);return}if(s.type==="ready"){if(b=s.payload,Re=ye(s.payload.session),oe(i,s.payload),oe(c,s.payload.directory),oe(a,s.payload.session),Re)oe(d,Re);if(oe(S,s.payload.connection),oe(T,s.payload.settings),oe(f,s.payload.item),s.payload.block)oe(P,s.payload.block);We();return}if(s.type==="service-event"){oe(q,s.payload);return}if(s.type==="generate-late"){if(B.size===0)Y.push(s.payload);else oe(B,s.payload);return}if(s.type==="directory"){if(b)b={...b,directory:s.payload.directory};oe(c,s.payload.directory);return}if(s.type==="session"){if(b)b={...b,session:s.payload.session};if(!s.payload.session)Re=null;else if(Re?.sessionId!==s.payload.session.id)Re=ye(s.payload.session);oe(a,s.payload.session);return}if(s.type==="session-lifecycle"){Re=s.payload,oe(d,s.payload);return}if(s.type==="connection"){if(b)b={...b,connection:s.payload.connection};oe(S,s.payload.connection);return}if(s.type==="settings"){if(b)b={...b,settings:s.payload.settings};oe(T,s.payload.settings);return}if(s.type==="item"){if(b)b={...b,item:s.payload.item};oe(f,s.payload.item);let O=o.ports[0];O?.postMessage(null),O?.close();return}if(s.type==="status-control-event"){oe(G,s.payload);return}if(s.type==="popover-closed"){oe(A,s.payload);return}if(s.type==="action"){let O=(z)=>{if(!K)F({channel:X,v:V,type:"action-result",id:s.id,payload:z})},H=Pe;if(!H){O({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>H(s.payload)).then(()=>O({ok:!0}),(z)=>{let ae=(z instanceof Error?z.message:String(z)).trim();O({ok:!1,error:(ae||"Action failed.").slice(0,Wt)})});return}if(s.type==="file-open"){let O=s.payload;if(ie&&Zn(ie,O))return;ie=O,oe(h,s.payload);return}if(s.type==="file-saved"){oe(J,s.payload.version);return}if(s.type==="file-snapshot"){let O=(ae)=>{if(!K)F({channel:X,v:V,type:"file-snapshot-result",id:s.id,payload:ae})},H=(ae)=>O({error:(ae.trim()||"Could not read the edited file.").slice(0,Wt)}),z=se;if(!z){H("This extension does not edit files.");return}Promise.resolve().then(()=>z(s.payload.purpose)).then((ae)=>{if(zo(ae)>po){H(`The file is over ${po} ${"bytes"in ae?"bytes":"characters"}.`);return}if(ae.version.length>_o){H(`The snapshot version is over ${_o} characters.`);return}O({snapshot:"bytes"in ae?{bytes:ae.bytes,version:ae.version}:{content:ae.content,version:ae.version}})},(ae)=>H(ae instanceof Error?ae.message:String(ae)));return}if(s.type==="resolve"){let O=(z)=>{F({channel:X,v:V,type:"resolve-result",id:s.id,payload:z})},H=me;if(!H){O({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>H(s.payload)).then((z)=>O({item:z?Rt(z):null}),(z)=>{let ae=(z instanceof Error?z.message:String(z)).trim();O({error:(ae||"Command failed.").slice(0,Wt)})});return}let E=ee.get(s.id);if(!E)return;if(clearTimeout(E.timer),ee.delete(s.id),s.ok){E.resolve(s.payload);return}E.reject(new I(s.code,s.error))};t.addEventListener("message",lt),F({channel:X,v:V,type:"hello"});let pe=(o,s=n)=>{if(K||t.parent===t)return Promise.reject(new I("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((E,O)=>{let H=setTimeout(()=>{ee.delete(o.id),O(new I("HOST_TIMEOUT","Host did not answer in time."))},s);ee.set(o.id,{resolve:E,reject:O,timer:H}),F(o)})},D=(o)=>pe(o).then(()=>{return}),_={channel:X,v:V},w=(o)=>{if(!K&&t.parent!==t)F(o)},N=()=>w({..._,type:"file-save"}),fe=()=>{if(!K&&t.parent!==t)F({..._,type:"microphone-close",id:U(g)})},Ue=async()=>{if(ue)throw new I("HOST_REJECTED","The microphone is already open in this frame.");if(b?.features?.microphone!==!0)throw new I("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let o=globalThis.AudioContext;if(typeof o!=="function")throw new I("UNSUPPORTED","This frame has no Web Audio.");let s=new o;if(s.sampleRate<Fo||s.sampleRate>Bo)throw s.close().catch(()=>{return}),new I("UNSUPPORTED",`Audio at ${s.sampleRate} Hz is not supported.`);let E=s.state==="suspended"?s.resume().catch(()=>{return}):void 0,O=Wn(Math.round(s.sampleRate/4)),H=s.createScriptProcessor(1024,1,1);H.onaudioprocess=(xe)=>O.pull(xe.outputBuffer.getChannelData(0));let z=s.createMediaStreamDestination();H.connect(z);let ae=new Set,nt={queue:O,endedListeners:ae,release:()=>{H.onaudioprocess=null,H.disconnect(),O.clear();for(let xe of z.stream.getTracks())xe.stop();s.close().catch(()=>{return})}};ue=nt;try{let xe=await pe({..._,type:"microphone-open",id:U(g),payload:{sampleRate:s.sampleRate}},Wo);if(!xe||!("opened"in xe)||xe.opened!==!0)throw new I("HOST_REJECTED","Host did not open the microphone.");if(await E,ue!==nt)throw new I("DISCONNECTED","The microphone closed while it was opening.")}catch(xe){if(ue===nt)ue=null;throw nt.release(),fe(),xe}return{stream:z.stream,close:()=>{if(ue!==nt)return;ue=null,nt.release(),fe()},onEnded:(xe)=>(ae.add(xe),()=>{ae.delete(xe)})}},ge=(o)=>{if(!yr(o)||!Ls(o))return;o.preventDefault(),N()},Ce=(o)=>{if(!yr(o)||o.key!=="Escape"||b?.surface!=="popover"||!b.popover)return;o.preventDefault(),Z(b.popover.id,"escape").catch(()=>{return})},ne=()=>{let o=b?.surface==="popover"?b.popover:void 0;if(!o)return;let s=le||de;if($e===s)return;$e=s,we(o.id,s).catch(()=>{return})},Q=()=>{if(b?.surface!=="popover"||le)return;le=!0,ne()},Ge=(o)=>{if(b?.surface!=="popover"||o.relatedTarget!==null||!le)return;le=!1,ne()},De=()=>{if(b?.surface!=="popover"||de)return;de=!0,ne()},He=()=>{if(b?.surface!=="popover"||!de)return;de=!1,ne()},Ae=(o,s=1024)=>{if(!o.trim()||o.length>s)throw new I("HOST_REJECTED",`Identity must contain 1 to ${s} characters.`)},Ve=async(o,s)=>{if(o.kind!=="projects")Ae(o.projectId);let E=U(g);ce.set(E,s);try{await D({..._,type:"workspace-subscribe",id:U(g),payload:{subscriptionId:E,query:o}})}catch(O){if(ce.delete(E),!K)F({..._,type:"workspace-unsubscribe",id:U(g),payload:{subscriptionId:E}});throw O}return()=>{if(!ce.delete(E)||K)return;F({..._,type:"workspace-unsubscribe",id:U(g),payload:{subscriptionId:E}})}},be=async(o,s)=>{if(o.kind==="session")Ae(o.sessionId);if(o.kind==="project")Ae(o.projectId);let E=U(g);Ee.set(E,s);try{await D({..._,type:"shells-subscribe",id:U(g),payload:{subscriptionId:E,scope:o}})}catch(O){if(Ee.delete(E),!K)F({..._,type:"shells-unsubscribe",id:U(g),payload:{subscriptionId:E}});throw O}return()=>{if(!Ee.delete(E)||K)return;F({..._,type:"shells-unsubscribe",id:U(g),payload:{subscriptionId:E}})}},v=async(o)=>{if("key"in o&&(o.key.length===0||o.key.length>Xo))throw new I("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(o.op==="set"&&!vt(o.value))throw new I("HOST_REJECTED","Storage values must be JSON.");if(o.op==="set"&&new TextEncoder().encode(JSON.stringify(o.value)).length>Vo)throw new I("HOST_REJECTED","Storage value exceeds 64 KiB.");if(o.scope==="device"&&b?.features?.deviceStorage!==!0)throw new I("UNSUPPORTED","This host does not support device storage.");let s=await pe({..._,type:"storage",id:U(g),payload:o});if(!s||!("storage"in s)||s.op!==o.op)throw new I("HOST_REJECTED","Host did not return storage data.");return s},Z=(o,s)=>b?.features?.popovers!==!0&&!(b?.surface==="popover"&&b.popover?.id===o)?Promise.reject(new I("UNSUPPORTED","This host does not support popovers.")):D({..._,type:"popover-close",id:U(g),payload:s?{id:o,reason:s}:{id:o}}),we=(o,s)=>b?.features?.popovers!==!0&&!(b?.surface==="popover"&&b.popover?.id===o)?Promise.reject(new I("UNSUPPORTED","This host does not support popovers.")):D({..._,type:"popover-anchor",id:U(g),payload:{id:o,active:s}});return t.addEventListener("keydown",Ce,!0),t.addEventListener("pointerover",Q),t.addEventListener("pointermove",Q),t.addEventListener("pointerout",Ge),t.addEventListener("focus",De),t.addEventListener("blur",He),{onAction:(o)=>(Pe=o,()=>{if(Pe===o)Pe=null}),...Ir(pe,()=>U(g),Ae,(o)=>Promise.reject(new I("HOST_REJECTED",o))),onProjects:(o)=>Ve({kind:"projects"},(s)=>{if(s.kind==="projects")o(s)}),onWorktrees:(o,s)=>Ve({kind:"worktrees",projectId:o},(E)=>{if(E.kind==="worktrees")s(E)}),onSessions:(o,s)=>Ve({kind:"sessions",projectId:o},(E)=>{if(E.kind==="sessions")s(E)}),onRunningShells:(o,s)=>be(o,s),readShellOutput:async(o,s)=>{Ae(o,lo);let E=s?.cursor;if(E!==void 0&&(!Number.isInteger(E)||E<0))throw new I("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let O=s?.tailBytes;if(O!==void 0&&(!Number.isInteger(O)||O<1||O>uo))throw new I("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${uo}.`);let z=await pe({..._,type:"shell-output",id:U(g),payload:{shellId:o,cursor:E,tailBytes:O}});if(!z||typeof z.output!=="string"||!Number.isFinite(z.cursor))throw new I("HOST_REJECTED","Host did not return shell output.");return z},stopShell:async(o)=>{if(Ae(o,lo),(await pe({..._,type:"shell-stop",id:U(g),payload:{shellId:o}}))?.stopped!==!0)throw new I("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(o,s)=>{Ae(o),await D({..._,type:"open-session",id:U(g),payload:{sessionId:o,messageId:s?.messageId}})},storage:{get:async(o,s)=>{let E=Ro(s),O={op:"get",key:o};if(E)O.scope=E;let H=await v(O);return H.op==="get"&&H.found?H.value:void 0},set:async(o,s,E)=>{let O=Ro(E),H={op:"set",key:o,value:s};if(O)H.scope=O;await v(H)},delete:async(o,s)=>{let E=Ro(s),O={op:"delete",key:o};if(E)O.scope=E;await v(O)},keys:async(o)=>{let s=Ro(o),E={op:"keys"};if(s)E.scope=s;let O=await v(E);if(O.op!=="keys")throw new I("HOST_REJECTED","Expected storage keys.");return O.keys}},onReady:(o)=>{if(i.add(o),b)o(b);return()=>{i.delete(o)}},onDirectory:(o)=>{if(c.add(o),b)o(b.directory);return()=>{c.delete(o)}},onSession:(o)=>{if(a.add(o),b)o(b.session);return()=>{a.delete(o)}},onSessionLifecycle:(o)=>{if(d.add(o),Re)o(Re);return()=>{d.delete(o)}},onConnection:(o)=>{if(S.add(o),b)o(b.connection);return()=>{S.delete(o)}},onSettings:(o)=>{if(T.add(o),b)o(b.settings);return()=>{T.delete(o)}},onItem:(o)=>{if(f.add(o),b)o(b.item);return()=>{f.delete(o)}},onBlock:(o)=>{if(P.add(o),b?.block)o(b.block);return()=>{P.delete(o)}},onServiceEvent:(o)=>(q.add(o),()=>{q.delete(o)}),onStatusControl:(o)=>(G.add(o),()=>{G.delete(o)}),onPopoverClosed:(o)=>(A.add(o),()=>{A.delete(o)}),setStatusControls:(o)=>{if(b?.features?.statusControls!==!0)return Promise.reject(new I("UNSUPPORTED","This host does not support status controls."));if(!Jn(o))return Promise.reject(new I("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return D({..._,type:"status-controls",id:U(g),payload:{controls:o}})},openPopover:(o)=>{if(b?.features?.popovers!==!0)return Promise.reject(new I("UNSUPPORTED","This host does not support popovers."));if(!Yo(o))return Promise.reject(new I("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return D({..._,type:"popover-open",id:U(g),payload:o})},closePopover:Z,setPopoverAnchorActive:we,onResolve:(o)=>(me=o,()=>{if(me===o)me=null}),toast:(o)=>{let s=o.message.trim();if(!s||s.length>Eo)return Promise.reject(new I("HOST_REJECTED",`Toast message must contain 1 to ${Eo} characters.`));if(o.copy&&o.copy!==!0&&(!o.copy.text.length||o.copy.text.length>fo))return Promise.reject(new I("HOST_REJECTED",`Toast copy text must contain 1 to ${fo} characters.`));return D({channel:X,v:V,type:"toast",id:U(g),payload:{...o,message:s}})},openUrl:(o)=>D({channel:X,v:V,type:"open-url",id:U(g),payload:{url:o}}),...sr(D,()=>U(g),(o)=>Promise.reject(new I("HOST_REJECTED",o))),answerBlock:(o)=>D({channel:X,v:V,type:"block-answer",id:U(g),payload:{text:o.trim().slice(0,qo)}}),writeClipboard:(o)=>D({channel:X,v:V,type:"clipboard-write",id:U(g),payload:{text:o}}),compose:(o)=>D({channel:X,v:V,type:"compose",id:U(g),payload:o}),attach:(o)=>D({channel:X,v:V,type:"attach",id:U(g),payload:Rt(o)}),startSession:async(o)=>{if(o.projectId!==void 0)Ae(o.projectId);let s=o.worktree;if(s&&s!==!0)if(s.kind==="existing")Ae(s.directory);else{if(s.name!==void 0)Ae(s.name,200);if(s.baseBranch!==void 0)Ae(s.baseBranch,200)}let E=await pe({channel:X,v:V,type:"start-session",id:U(g),payload:rn(o)},e.requestTimeoutMs??180000);if(!Zo(E))throw new I("HOST_REJECTED","Host did not return a session.");return E},prompt:(o)=>pe({channel:X,v:V,type:"prompt",id:U(g),payload:sn(o)}).then((s)=>{if(!en(s))throw new I("HOST_REJECTED","Host did not return a prompt result.");return s}),...Rr(D,()=>U(g),(o,s)=>Promise.reject(new I(o,s)),()=>b?.features?.sessionLinks===!0),close:()=>D({channel:X,v:V,type:"close",id:U(g)}),oauthStart:()=>D({channel:X,v:V,type:"oauth-start",id:U(g)}),oauthDisconnect:()=>D({channel:X,v:V,type:"oauth-disconnect",id:U(g)}),request:(o)=>(Kt(o.path)?pe({channel:X,v:V,type:"request",id:U(g),payload:o}):Cr()).then((s)=>{if(!Ao(s))throw new I("HOST_REJECTED","Host request result was empty.");return s}),serviceRequest:Mr(pe,()=>U(g),(o,s)=>Promise.reject(new I(o,s)),Cr,()=>b?.features?.serviceBytes===!0),serviceStatus:()=>pe({channel:X,v:V,type:"service-status",id:U(g)}).then((o)=>{if(!ln(o))throw new I("HOST_REJECTED","Host did not return service status.");return o}),readFile:(o)=>(wt(o)?pe({channel:X,v:V,type:"file-read",id:U(g),payload:{path:o}}):Oo()).then((s)=>{if(!dn(s))throw new I("HOST_REJECTED","Host did not return file content.");return s}),writeFile:(o,s)=>{if(!wt(o))return Oo();if(s.length>To)return Promise.reject(new I("FILE_TOO_LARGE",`Content is over ${To} characters.`));return pe({channel:X,v:V,type:"file-write",id:U(g),payload:{path:o,content:s}}).then((E)=>{if(!un(E))throw new I("HOST_REJECTED","Host did not confirm the write.");return E})},listDir:(o)=>(wt(o)?pe({channel:X,v:V,type:"file-list",id:U(g),payload:{path:o}}):Oo()).then((s)=>{if(!pn(s))throw new I("HOST_REJECTED","Host did not return directory entries.");return s}),stat:(o)=>(wt(o)?pe({channel:X,v:V,type:"file-stat",id:U(g),payload:{path:o}}):Oo()).then((s)=>{if(!_n(s))throw new I("HOST_REJECTED","Host did not return file status.");return s}),generate:(o)=>{let s=o.prompt.trim(),E=o.system?.trim();if(s.length===0||s.length>mo)return Promise.reject(new I("HOST_REJECTED",`Prompt must be 1 to ${mo} characters.`));if(E!==void 0&&(E.length===0||E.length>go))return Promise.reject(new I("HOST_REJECTED",`System prompt must be 1 to ${go} characters.`));let O=o.maxOutputTokens===void 0?void 0:Math.min(on,Math.max(1,Math.floor(o.maxOutputTokens)));if(O!==void 0&&!Number.isFinite(O))return Promise.reject(new I("HOST_REJECTED","maxOutputTokens must be a number."));let H={prompt:s};if(E!==void 0)H.system=E;if(O!==void 0)H.maxOutputTokens=O;return pe({channel:X,v:V,type:"generate",id:U(g),payload:H},e.requestTimeoutMs??nn).then((z)=>{if(!En(z))throw new I("HOST_REJECTED","Host did not return generated text.");return z})},onLateGenerateResult:(o)=>{B.add(o);for(let s of Y.splice(0))oe([o],s);return We(),()=>{B.delete(o)}},openMicrophone:Ue,setBadge:(o)=>D({channel:X,v:V,type:"badge",id:U(g),payload:{count:an(o)}}),setHeight:(o)=>D({channel:X,v:V,type:"resize",id:U(g),payload:{height:cn(o)}}),onFileOpen:(o)=>{if(h.add(o),!k)k=!0,t.addEventListener("keydown",ge,!0);if(ie)o(ie);return()=>{h.delete(o)}},onFileSnapshot:(o)=>(se=o,()=>{if(se===o)se=null}),onFileSaved:(o)=>(J.add(o),()=>{J.delete(o)}),reportFileChange:(o)=>w({..._,type:"file-change",payload:{dirty:o.dirty,edited:o.edited}}),requestFileSave:N,reportFileUnsupported:()=>w({..._,type:"file-unsupported"}),dispose:()=>{for(let o of ce.keys())F({..._,type:"workspace-unsubscribe",id:U(g),payload:{subscriptionId:o}});ce.clear();for(let o of Ee.keys())F({..._,type:"shells-unsubscribe",id:U(g),payload:{subscriptionId:o}});if(Ee.clear(),ue)fe(),ue.release(),ue=null;if(K=!0,me=null,Pe=null,se=null,h.clear(),J.clear(),k)t.removeEventListener("keydown",ge,!0);t.removeEventListener("message",lt),t.removeEventListener("keydown",Ce,!0),t.removeEventListener("pointerover",Q),t.removeEventListener("pointermove",Q),t.removeEventListener("pointerout",Ge),t.removeEventListener("focus",De),t.removeEventListener("blur",He);for(let o of ee.values())clearTimeout(o.timer),o.reject(new I("HOST_UNAVAILABLE","Host client was disposed."));ee.clear(),i.clear(),c.clear(),a.clear(),d.clear(),S.clear(),T.clear(),f.clear(),P.clear(),q.clear(),G.clear(),A.clear(),B.clear(),Y.length=0}}};var vr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var oa=new Set(vr);var wr=["none","agent","user"];var ra=new Set(wr);var Ps=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Gs=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Ur=(e,t)=>{t.style.colorScheme=e.mode;for(let[r,n]of Ps)t.style.setProperty(r,e.tokens[n]);for(let[r,n,i]of Gs){let c=e.tokens[i]??"";t.style.setProperty(r,c),t.style.setProperty(n,c)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},Tn=(e,t)=>{if(Ur(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var Ds={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},Oe=(e,t)=>`var(--${e}, var(--oc-${Ds[e]}, ${t}))`,Et=Oe("surface-background","transparent"),xo=Oe("surface-elevated","transparent"),Ut=Oe("surface-elevated-foreground","inherit"),tt=Oe("surface-foreground","inherit"),Me=Oe("surface-muted-foreground","gray"),$s=Oe("surface-muted","transparent"),bt=Oe("interactive-border","currentColor"),Je=Oe("interactive-hover","transparent"),xt=Oe("interactive-active","transparent"),mn=Oe("interactive-selection","transparent"),gn=Oe("interactive-selection-foreground","inherit"),_t=Oe("primary","currentColor"),An=Oe("primary-text","inherit"),On=Oe("error-text","inherit"),Hs=Oe("font-sans","inherit"),Rn=Oe("font-mono","monospace"),Gr=Oe("radius","9px"),bn=`calc(${Gr} - 2px)`,Nr=`calc(${Gr} - 4px)`,ke=(e,t,r="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${r})`,Lr=`background-image: linear-gradient(${Je}, ${Je});`,xn=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,Mn="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Pr="box-shadow: var(--oc-sdk-lit);",kn=`inset 0 0.5px 0 0 ${ke(tt,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Xs=`
:root {
  --oc-sdk-edge: ${ke(tt,16)};
  --oc-sdk-field-bg: ${xo};
  --oc-sdk-raised-bg: ${Et};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${ke(tt,14)};
  --oc-sdk-field-bg: ${ke(Et,50,xo)};
  --oc-sdk-raised-bg: ${xo};
  --oc-sdk-field-lift: ${kn};
  --oc-sdk-raised-lift: ${kn};
  --oc-sdk-lit: ${kn};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,bo=(e)=>{let t=Oe(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${Oe(`${e}-text`,"inherit")}; }`},p=(e)=>`calc(${e}rem / 14)`,Vs=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${p(8)}; height: ${p(32)}; padding: 0 ${p(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${p(6)}; height: ${p(28)}; padding: 0 ${p(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${p(4)}; height: ${p(24)}; padding: 0 ${p(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${p(14)}; height: ${p(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${p(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${p(32)}; padding: 0 ${p(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${p(8)} ${p(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${p(34)}; padding-right: ${p(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${p(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${p(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${p(24)}; height: ${p(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${p(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${p(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${p(28)}; padding: 0 ${p(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${p(2)}; min-width: ${p(160)}; max-width: calc(100vw - ${p(16)}); max-height: min(${p(320)}, calc(100vh - ${p(16)})); overflow: auto; padding: ${p(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${p(2)} ${p(2)} ${p(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${p(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${p(8)}; width: 100%; padding: ${p(6)} ${p(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${p(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${p(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${p(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${p(14)}; height: ${p(14)}; margin-top: ${p(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${p(36)}; height: ${p(20)}; --oc-sdk-thumb-travel: ${p(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${p(2)}; left: ${p(2)}; width: ${p(16)}; height: ${p(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${p(2)}; padding: ${p(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${p(6)}; height: ${p(28)}; padding: 0 ${p(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${p(1)} ${p(6)}; font-size: ${p(11)}; font-weight: 500; line-height: ${p(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${p(8)}; width: 100%; padding: ${p(6)} ${p(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${p(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${p(16)} ${p(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${p(4)}; padding: ${p(40)} ${p(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${p(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${p(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${p(16)}; height: ${p(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${p(12)}; height: ${p(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${p(12)}; padding: ${p(8)} ${p(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${p(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${p(8)}; width: 100%; margin: ${p(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${p(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${p(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${p(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${p(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${p(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${p(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${p(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${p(36)}; height: ${p(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${p(44)}; }
  .oc-sdk-check { min-height: ${p(36)}; padding: ${p(8)} 0; }
}
`,Dr=`${Xs}
.oc-sdk { color: ${tt}; font-family: ${Hs}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Lr} }
.oc-sdk-mono { font-family: ${Rn}; }
.oc-sdk-muted { color: ${Me}; }
${bo("success")}${bo("warning")}${bo("error")}${bo("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${_t}; --oc-sdk-tone-text: ${An}; }

.oc-sdk-btn { border-radius: ${bn}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Nr}; }
.oc-sdk-btn[data-variant="default"] { color: ${An}; background: ${ke(_t,10,Et)}; border-color: ${ke(_t,12)}; ${Pr} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${ke(_t,16,Et)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${ke(_t,22,Et)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${$s}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${Je}, ${Je}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${xt}, ${xt}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Ut}; ${Mn} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${Je}, ${Je}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${xt}, ${xt}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${Je}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${xt}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${Oe("status-error","red")}; color: ${On}; background: ${ke("var(--oc-sdk-tone)",7,Et)}; border-color: ${ke("var(--oc-sdk-tone)",12)}; ${Pr} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${ke("var(--oc-sdk-tone)",9,Et)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${ke("var(--oc-sdk-tone)",11,Et)}; box-shadow: none; }

.oc-sdk-field-note { color: ${Me}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${On}; }
.oc-sdk-input { border-radius: ${bn}; background: var(--oc-sdk-field-bg); color: ${Ut}; ${xn("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${Me}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${Je}, ${Je}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${xn(ke(tt,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${xn(Oe("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Rn}; }

.oc-sdk-search-icon { color: ${Me}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${_t}; }
.oc-sdk-search-clear { border-radius: ${Nr}; color: ${Me}; }
.oc-sdk-search-clear:hover { background: ${Je}; color: ${tt}; }

.oc-sdk-trigger { border-radius: ${bn}; background: var(--oc-sdk-raised-bg); color: ${Ut}; ${Mn} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${Je}, ${Je}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${xt}, ${xt}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${Me}; }
.oc-sdk-trigger-chevron { color: ${Me}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${Ut}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${xo}; background-clip: padding-box; color: ${Ut}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${Je}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${mn}; color: ${gn}; }
.oc-sdk-option-check { color: ${tt}; }
.oc-sdk-option[data-destructive="true"] { color: ${On}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${ke(Oe("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${Me}; }
.oc-sdk-popup-empty { color: ${Me}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${bt}; border-radius: 4px; color: ${tt}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${ke(tt,60,bt)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${bt}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${Et}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${_t}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Lr} }
.oc-sdk-check-desc { color: ${Me}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${ke(tt,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${Me}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${tt}; }
.oc-sdk-tab[aria-selected="true"] { color: ${gn}; background: ${mn}; border-color: ${bt}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Ut}; background: var(--oc-sdk-raised-bg); ${Mn} }
.oc-sdk-tab-count { color: ${Me}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${ke(tt,6)}; color: ${Me}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${ke("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${Je}; }
.oc-sdk-row[aria-selected="true"] { background: ${mn}; color: ${gn}; }
.oc-sdk-row-lead { font-family: ${Rn}; color: ${Me}; }
.oc-sdk-row-sub { color: ${Me}; }
.oc-sdk-row-meta { color: ${Me}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${Me}; }

.oc-sdk-empty-body { color: ${Me}; }

.oc-sdk-spinner { color: ${Me}; }
.oc-sdk-spinner-ring { border-color: ${bt}; border-top-color: ${_t}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${ke("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${Me}; }

.oc-sdk-separator { color: ${Me}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${ke(bt,40)}; }

.oc-sdk-progress-label { color: ${Me}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${ke(tt,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${_t}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${Oe("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${Oe("success-text","inherit")}; }

.oc-sdk-text a { color: ${An}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${ke(bt,60)}; }
`,Ke=`
${Ho}
${Vs}
${Dr}`;var $r=`/* Gauge 3 "Instrument": one flat face for the Work Status strip and the rail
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
`;var Hr=`/* Gauge 3 "Instrument" tokens: the phase colours of the dial, the trace and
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
`;var Lt={zh:{unit:"tok/s",now:"当前",toolRunning:"工具执行中",runningTool:"运行",compactingNow:"正在整理上下文",waitingPermission:"等授权",waitingQuestion:"等回答",connecting:"连接中",reconnecting:"重连中",noService:"需在 设置 → 扩展 里允许本地服务",noAccess:"需在 设置 → 扩展 里允许 Gauge 读取会话",unreachable:"连不上服务端事件流",measured:"实测",estimated:"估计",noReasoning:"无推理数据",lastReply:"上轮",tooShort:"时长不足，无法测速",ended:"已结束",failed:"上轮失败",sessionTotals:"会话用量",facts:"引擎与设备",took:"用时",mostly:"主要是",totalMemory:"总内存",askYou:"等你",read:"读取提示",wait:"等待",write:"生成",thinking:"思考中",tool:"工具",speed:"平均速度",avg:"平均",firstWord:"首字",reading:"读取提示",newTokens:"新 token",compacting:"正在整理上下文",noReplyYet:"尚无回复",render:"渲染",queued:"排队",left:"剩余",model:"模型",cost:"已计费",tokens:"tokens",listValue:"按表价计",noPrice:"无公开价格",unpricedSteps:"无公开价格",olderNotPriced:"更早的步骤未计价",cacheHit:"缓存命中",clock30:"30秒",clock5:"5分钟",clock60:"1小时",clockAria:"生成速度时间轴，点按切换窗口",step:"单步",total:"累计",tree:"子代理",subagent:"子代理",engineHolds:"引擎载有",thisModel:"当前模型",ago:"前",memory:"内存",swap:"交换",pressure:"压力",normal:"正常",warning:"警告",critical:"严重"},en:{unit:"tok/s",now:"now",toolRunning:"running tool",runningTool:"Running",compactingNow:"Compacting",waitingPermission:"waiting for permission",waitingQuestion:"waiting for answer",connecting:"connecting",reconnecting:"reconnecting",noService:"Allow the local service in Settings → Extensions",noAccess:"Allow Gauge to read your sessions in Settings → Extensions",unreachable:"cannot reach the server stream",measured:"measured",estimated:"estimated",noReasoning:"no reasoning data",lastReply:"Last reply",tooShort:"too short to rate",ended:"ended",failed:"last turn failed",sessionTotals:"Session totals",facts:"Engine & machine",took:"Took",mostly:"Mostly",totalMemory:"Total",askYou:"waiting on you",read:"reading",wait:"waiting",write:"writing",thinking:"thinking",tool:"tools",speed:"Average",avg:"avg",firstWord:"First word",reading:"reading prompt",newTokens:"new tokens",compacting:"compacting",noReplyYet:"no reply yet",render:"render",queued:"queued",left:"left",model:"Model",cost:"Billed",tokens:"tokens",listValue:"At list price",noPrice:"no published price",unpricedSteps:"with no published price",olderNotPriced:"older steps not priced",cacheHit:"Cache hit",clock30:"30s",clock5:"5m",clock60:"1h",clockAria:"Generation clock. Tap to change the window",step:"step",total:"total",tree:"Subagents",subagent:"subagent",engineHolds:"Engine holds",thisModel:"this model",ago:"ago",memory:"Memory",swap:"Swap",pressure:"Pressure",normal:"normal",warning:"warning",critical:"critical"}};function Xr(e,t=Lt.en){if(!e||e.state==="open")return"";if(e.state==="retrying")return t.reconnecting;return e.state==="off"?t.unreachable:t.connecting}function Ys(e,t,r,n=160,i=0.4){let c=1-Math.exp(-Math.max(0,r)/n),a=e+(t-e)*c;return Math.abs(t-a)<i?t:a}function Vr(){let e=new Map,t=null,r=null,n=null;return(i,c,a=!1)=>{if(!i.length)return e.clear(),t=r=n=null,[];let d=t===null?0:Math.min(200,Math.max(0,c-t)),S=new Map,T=n,f=i.map((P)=>{let q=Number.isFinite(P.v)?Math.min(1,Math.max(0,P.v)):0,G=e.get(P.t)??(r!==null&&P.t>r?T??q:q),A=a?q:Ys(G,q,d,160,0.0001);return S.set(P.t,A),T=A,{t:P.t,v:A}});return e=S,t=c,r=i.at(-1).t,n=f.at(-1).v,f}}function Fr(e,t,r=100){let n=Math.max(1,...t);if(!Number.isFinite(e)||e<=0)return n;if(n>=e)return n;return e+(n-e)*(1-0.94**(Math.max(0,r)/100))}function Br(e,t="series"){let r=e[t];if(!r||!Array.isArray(r.v))return[];let n=t==="seriesWide"?1e4:t==="seriesLong"?1000:250,i=r.step>0?r.step:n,c=Array.isArray(r.d)&&r.d.length===r.v.length?r.d:null;return r.v.map((a,d)=>({t:r.t0+(c?c[d]:d*i),v:a}))}function Wr(e){let t=Array.isArray(e)?e:[],r=t.length;if(r<2)return[];let n=[],i=[];for(let a=0;a<r-1;a+=1)n[a]=t[a+1].x-t[a].x,i[a]=(t[a+1].y-t[a].y)/n[a];let c=Array(r);c[0]=i[0],c[r-1]=i[r-2];for(let a=1;a<r-1;a+=1)c[a]=i[a-1]*i[a]<=0?0:(i[a-1]+i[a])/2;for(let a=0;a<r-1;a+=1)if(i[a]===0)c[a]=0,c[a+1]=0;else{let d=c[a]/i[a],S=c[a+1]/i[a],T=d*d+S*S;if(T>9){let f=3/Math.sqrt(T);c[a]=f*d*i[a],c[a+1]=f*S*i[a]}}return t.slice(0,-1).map((a,d)=>({c1x:a.x+n[d]/3,c1y:a.y+c[d]*n[d]/3,c2x:t[d+1].x-n[d]/3,c2y:t[d+1].y-c[d+1]*n[d]/3,x:t[d+1].x,y:t[d+1].y}))}var Ie=window.matchMedia("(prefers-reduced-motion: reduce)"),Kr=window.matchMedia("(prefers-reduced-motion: reduce)"),yn=(e)=>Boolean(e?.turn?.active||e?.status==="streaming"||e?.status==="tool");function zr(e){let t=e?.status==="streaming"||e?.status==="tool"?250:500,r=t-Date.now()%t;return r<25?r+t:r}function jt(e,t){return e?.state==="saved"&&e.endedAt>0&&t-e.endedAt>=60000?e.endedAt:null}var he=(e,t,r)=>{let n=document.createElement(e);if(t)n.className=t;if(r!==void 0)n.textContent=r;return n};var Js="cubic-bezier(.16, 1, .3, 1)",Jr="cubic-bezier(.4, 0, 1, 1)",Cn="cubic-bezier(.2, .7, .2, 1)",Co=180,Qs=(e)=>e<=0.0031308?12.92*e:1.055*e**0.4166666666666667-0.055,qs=(e)=>e<=0.04045?e/12.92:((e+0.055)/1.055)**2.4;function jr([e,t,r]){let[n,i,c]=[e,t,r].map((q)=>qs(q/255)),a=Math.cbrt(0.4122214708*n+0.5363325363*i+0.0514459929*c),d=Math.cbrt(0.2119034982*n+0.6806995451*i+0.1073969566*c),S=Math.cbrt(0.0883024619*n+0.2817188376*i+0.6299787005*c),T=0.2104542553*a+0.793617785*d-0.0040720468*S,f=1.9779984951*a-2.428592205*d+0.4505937099*S,P=0.0259040371*a+0.7827717662*d-0.808675766*S;return[T,Math.hypot(f,P),(Math.atan2(P,f)*180/Math.PI+360)%360]}function Yr([e,t,r]){let n=r*Math.PI/180,i=t*Math.cos(n),c=t*Math.sin(n),a=(e+0.3963377774*i+0.2158037573*c)**3,d=(e-0.1055613458*i-0.0638541728*c)**3,S=(e-0.0894841775*i-1.291485548*c)**3,T=(f)=>255*Math.min(1,Math.max(0,Qs(f)));return[T(4.0767416621*a-3.3077115913*d+0.2309699292*S),T(-1.2684380046*a+2.6097574011*d-0.3413193965*S),T(-0.0041960863*a-0.7034186147*d+1.707614701*S)]}function vo(e,t,r){let[n,i,c]=jr(e),[a,d,S]=jr(t);if(i<0.0001&&d<0.0001)return Yr([n+(a-n)*r,0,c]);let T=S-c;if(T>180)T-=360;else if(T<-180)T+=360;return Yr([n+(a-n)*r,i+(d-i)*r,c+T*r])}function Qr(e,t,{move:r=!0,direction:n=1,stagger:i=0,all:c=!1}={}){let a=e.textContent;if(a===t&&!c)return;let d=[...a],S=[...t],T=d.length-S.length,f=S.map((P,q)=>{let G=he("span","d");G.append(he("span","g",P));let A=d[q+T]??"";if(!r||A===P&&(!c||P==="."))return G;if(G.style.setProperty("--i",String(q)),G.style.setProperty("--dir",String(n)),G.style.setProperty("--stagger",`${i}ms`),A)G.dataset.was=A;G.classList.add("roll");let B=(Y)=>{if(Y.animationName!=="roll-in")return;G.removeEventListener("animationend",B),G.classList.remove("roll"),delete G.dataset.was};return G.addEventListener("animationend",B),G});e.replaceChildren(...f)}var Yt=(e,{delay:t=0,distance:r=6,duration:n=460}={})=>e.animate([{opacity:0,transform:`translateY(${r}px)`},{opacity:1,transform:"none"}],{duration:n,delay:t,easing:Js,fill:"backwards"});var qr=(e=0)=>({pos:e,vel:0,acc:0});function vn(e,t,r){e.acc+=Math.min(0.05,Math.max(0,r));while(e.acc>=0.004166666666666667)e.vel+=((t-e.pos)*196-e.vel*15.4)*0.004166666666666667,e.pos+=e.vel*0.004166666666666667,e.acc-=0.004166666666666667}var wn=(e,t)=>Math.abs(e.pos-t)<=0.001&&Math.abs(e.vel)<=0.001;function ht(e,t){e.pos=t,e.vel=0,e.acc=0}var Zs={width:92,height:54,cx:41.5,cy:48,radius:40.5,ticks:25,stroke:2,inner:0.77,quarter:0.68,needle:0.71,tail:0.15,base:4,hub:4.8,orbit:0},ei={width:270,height:150,cx:135,cy:138,radius:117,ticks:61,stroke:2,inner:0.86,quarter:0.79,needle:0.77,tail:0.13,base:7,hub:8,orbit:9};function Jt(e){let t=e.ownerDocument.createElement("i");t.style.position="absolute",t.style.width="0",t.style.height="0",t.style.visibility="hidden",e.append(t);let r=(c,a)=>{t.style.color=`var(${c}, ${a})`,t.style.color=`color-mix(in srgb, var(${c}, ${a}), transparent 0%)`;let d=getComputedStyle(t).color,S=(d.match(/-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi)||[]).map(Number);if(S.length<3)return[128,128,128,1];let T=d.startsWith("color(srgb ")?255:1;return[S[0]*T,S[1]*T,S[2]*T,S[3]??1]},n=(c,a)=>{let d=parseFloat(getComputedStyle(t).getPropertyValue(c));return Number.isFinite(d)?d:a},i={write:r("--g-write","#62d0ff"),read:r("--g-read","#ffb547"),tool:r("--g-tool","#b48cff"),land:r("--g-land","#79e3a3"),render:r("--g-render","#ff8fc7"),tick:r("--g-tick","rgba(128,128,128,.12)"),peak:r("--g-peak","#f2f2f3"),bg:r("--oc-bg","#08090a"),muted:r("--oc-muted","#888"),warning:r("--oc-warning","#fb0"),error:r("--oc-error","#f66"),arc:{write:r("--g-arc-write","var(--g-write)"),read:r("--g-arc-read","var(--g-read)"),tool:r("--g-arc-tool","var(--g-tool)"),land:r("--g-arc-land","var(--g-land)"),render:r("--g-arc-render","var(--g-render)")},litFloor:n("--g-lit-floor",0.45),bandTint:n("--g-band-tint",0.28)};return t.remove(),i}var ve=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,wo=(e,t,r)=>[0,1,2].map((n)=>Math.round(e[n]+(t[n]-e[n])*r)),ot=(e)=>Math.max(0,Math.min(1,e)),ti=(e)=>1-(1-e)**3,Un=(e)=>e<0.5?4*e**3:1-(-2*e+2)**3/2,Nn=0.6,oi=0.8,Zr=1.0166666666666666;function es(e,t,r){let n=e.getContext("2d"),i=Jt(t),c=r?ei:Zs,{width:a,height:d,cx:S,cy:T,radius:f,ticks:P}=c,q=P-1,G=Array.from({length:P},(u,R)=>{let y=R/q,C=Math.PI+y*Math.PI,j=Math.cos(C),te=Math.sin(C),l=f*(R%(q/4)===0?c.quarter:c.inner);return{f:y,x1:S+j*l,y1:T+te*l,x2:S+j*f,y2:T+te*f}}),A="idle",B=0,Y=0,me=!1,Pe=0,h=0,J=0,se=50,ie=50,k=qr(),ee=1/0,ce=1/0,Ee=1/0,K=1/0,g=0,b=0,Re=[...i.arc.write],le=0,de=0,$e=0,ue=new Float32Array(P),ye=new Float32Array(P),F=0,We="";function oe(){let u=Math.min(2,window.devicePixelRatio||1),R=Math.round(a*u),y=Math.round(d*u);if(e.width!==R||e.height!==y)e.width=R,e.height=y;n.setTransform(u,0,0,u,0,0)}function lt(){if(!Number.isFinite(ee))return 0;return ee<0.36?Un(ee/0.36):ee<1?1-Un((ee-0.36)/0.64):0}let pe=(u)=>ot(u/Math.max(1,se));function D(){if(A==="writing")return Pe/Math.max(1,se);if(A==="reading")return Y+(ne()?Ve():0);if(A==="render")return Y;if(A==="idle")return Number.isFinite(ce)?b:0;return 0}let _=()=>A==="idle"&&!Z()&&h>0?1:0,w=()=>(A==="tool"||A==="chase-read")&&!Ie.matches,N=1800,fe=250,Ue=150,ge=0.05,Ce=0.35,ne=()=>A==="reading"&&me&&!Ie.matches&&!Z(),Q=null,Ge=(u)=>Math.max(0,u-(Q??u))%(N+fe),De=(u)=>{let R=Ge(u);if(R>=N)return 1;let y=R/N;return y<0.5?2*y*y:1-(-2*y+2)**2/2},He=(u)=>{let R=Ge(u);if(R<Ue)return R/Ue;if(R<=N)return 1;return 1-(R-N)/fe},Ae=4,Ve=()=>Math.min(Math.sin(Math.PI*ot(De(F)))*(Ae/180),0.027777777777777776),be=250,v=null,Z=()=>Number.isFinite(Ee),we=()=>A==="reading"||A==="chase-read"?i.arc.read:A==="tool"?i.arc.tool:A==="render"?i.arc.render:A==="waiting"?i.warning:A==="failed"?i.error:i.arc.write,o=()=>Z()||A==="writing"||A==="reading"||A==="render"?1:0;function s(){if(Z())return ot(k.pos);if(A==="reading"||A==="render")return Y;return A==="writing"?ot(k.pos):0}function E(u){if(v&&u-v.ts>=be)v=null;let R=s(),y=A==="waiting"||A==="failed",C=A==="tool"||A==="chase-read",j=ne(),te=j?De(u):0,l=j?He(u):0,M=q/4,L=Ie.matches?M:u/1500%1*P,m=i.litFloor,x=i.bandTint,W=(re)=>R>0?ot((R-re)*q+1)*(m+(1-m)*Math.min(1,re/Math.max(R,0.01))**2):0;for(let re=0;re<P;re++){let _e=re/q,Se=0;if(y)Se=0.4;else if(C&&!Z()){let Te=(L-re+P)%P;Se=Ie.matches?Te<=M?1:0:Te<M?(1-Te/M)**1.3:Te>P-1?Te-(P-1):0}else if(j){let Te=(_e-te)/ge;Se=Math.max(x,Math.exp(-Te*Te)*l)}else if(v){let Te=ot((u-v.ts)/be),je=(_e-v.at)/ge;Se=Math.max(W(_e),Math.max(x,Math.exp(-je*je)*v.fade)*(1-Te))}else if(R>0)Se=W(_e);else if(me&&A==="reading")Se=x;ye[re]=Se}}let O=()=>{for(let R=0;R<P;R++)if(Math.abs(ue[R]-ye[R])>0.004)return!0;let u=we();return Math.abs(s()-de)>0.002||Math.abs(o()-le)>0.01||Math.abs(_()-$e)>0.01||Math.abs(u[0]-Re[0])+Math.abs(u[1]-Re[1])+Math.abs(u[2]-Re[2])>2};function H(u){let R=we(),y=Math.min(1,u*9);Re=vo(Re,R,y),le+=(o()-le)*Math.min(1,u*8),$e+=(_()-$e)*Math.min(1,u*9);let C=s();de+=(C-de)*Math.min(1,u*(C<de?11:28));let j=ne()||v?8:2.8;for(let te=0;te<P;te++)ue[te]=ye[te]>=ue[te]?ue[te]+(ye[te]-ue[te])*Math.min(1,u*30):Math.max(ye[te],ue[te]-u*j);if(!O())z()}function z(){Re=[...we()],le=o(),$e=_(),de=s(),ue.set(ye)}let ae=()=>Re.map(Math.round);function nt(){return Math.abs(k.vel)>0.001||Math.abs(D()-k.pos)>0.001||Math.abs(B-Y)>0.001||Number.isFinite(ee)||Number.isFinite(ce)||Z()||Number.isFinite(K)||g>0||se!==ie||w()||ne()||Boolean(v)||O()}function xe(u,R,y,C,j,te){if(y-R<=0.001)return;n.strokeStyle=ve(C,j),n.lineWidth=te,n.beginPath(),n.arc(S,T,u,Math.PI*(1+R),Math.PI*(1+y)),n.stroke()}function dt(u,R,y,C,j){let te=Math.PI*(1+R);n.fillStyle=ve(y,C),n.beginPath(),n.arc(S+Math.cos(te)*u,T+Math.sin(te)*u,j,0,7),n.fill()}function Mt(u,R){n.strokeStyle=R,n.lineWidth=c.stroke,n.beginPath(),n.moveTo(u.x1,u.y1),n.lineTo(u.x2,u.y2),n.stroke()}function kt(u,R,y,C){let j=f*(1-c.inner),te=c.orbit?10:2;n.lineCap="butt",xe(f-j/2,u,R,y,0.07*C,j+te),xe(f-j/2,u,R,y,0.11*C,j+2),n.lineCap="round"}function eo(u,R,y){let C=Math.PI*(1+u),j=f*(1+c.inner)/2,te=S+j*Math.cos(C),l=T+j*Math.sin(C),M=-Math.sin(C)*j*0.28,L=Math.cos(C)*j*0.28,m=n.createLinearGradient(te-M,l-L,te+M,l+L);for(let x of[0,0.25,0.5,0.75,1])m.addColorStop(x,ve(R,Ce*y*Math.sin(Math.PI*x)**2));n.lineCap="butt",n.lineWidth=f*(1-c.inner)+(c.orbit?8:2),n.strokeStyle=m,n.beginPath(),n.arc(S,T,j,Math.PI*(1+Math.max(0,u-0.1)),Math.PI*(1+Math.min(1,u+0.1))),n.stroke(),n.lineCap="round"}function ut(u,R,y){let C=Math.PI+Math.max(-0.04,Math.min(1.03,u))*Math.PI,j=Math.cos(C),te=Math.sin(C),l=(M,L)=>[S+j*M-te*L,T+te*M+j*L];n.fillStyle=ve(R,y),n.beginPath(),n.moveTo(...l(-f*c.tail,c.base*0.28)),n.lineTo(...l(0,c.base/2)),n.lineTo(...l(f*c.needle,0.6)),n.lineTo(...l(f*c.needle,-0.6)),n.lineTo(...l(0,-c.base/2)),n.lineTo(...l(-f*c.tail,-c.base*0.28)),n.closePath(),n.fill()}function It(u,R){let y=Math.max(-0.04,k.pos);ut(y,u,1),n.fillStyle=ve(i.bg,1),n.strokeStyle=ve(u,1),n.lineWidth=c.stroke,n.beginPath(),n.arc(S,T,c.hub,0,7),n.fill(),n.stroke(),n.fillStyle=ve(R,1),n.beginPath(),n.arc(S,T,c.hub*0.36,0,7),n.fill()}function $o(){if(!r)return;let u=A==="reading"&&!me||A==="render"?"100%":A==="writing"||A==="idle"?String(ie):"";if(r.textContent!==u)r.textContent=u,r.parentElement.dataset.active=String(Boolean(u))}function St(u){oe(),n.clearRect(0,0,a,d),n.lineCap="round",$o();let R=ae(),y=(A==="tool"||A==="chase-read")&&!Z(),C=f+c.orbit;if(c.orbit)xe(C,0,1,i.tick,i.tick[3],2);if(de>0.004)kt(0,de,R,1);if(ne())eo(De(u),R,He(u));else if(v){let m=ot((u-v.ts)/be);eo(v.at,R,v.fade*(1-m))}if(y&&!Ie.matches){let m=Math.min(1,u/1500%1*P/q);if(kt(Math.max(0,m-0.22),m,R,1),c.orbit)xe(C,Math.max(0,m-0.22),m,R,0.9,2.5),dt(C,m,R,0.22,8),dt(C,m,R,1,3)}let j=s(),te=wo(R,i.peak,0.45);for(let m=0;m<P;m++){let x=G[m];if(Mt(x,ve(i.tick,i.tick[3])),ue[m]>0.004){let W=!y&&j>0&&x.f<=j+1/q&&x.f>j-1/q;Mt(x,ve(W?te:R,ue[m]))}}let l=Math.max(b,pe(h));if(g>0){let m=l*Un(Number.isFinite(ce)?ot(ce):1);kt(0,m,i.arc.land,1.5*g);for(let x of G){if(x.f>m+0.001)break;let W=Number.isFinite(ce)&&m-x.f<2.5/q;Mt(x,ve(W?wo(i.arc.land,i.peak,0.65):i.arc.land,g))}if(c.orbit)xe(C,0,m,i.arc.land,g,2.5)}let M=pe(h);if($e>0.004&&A==="idle"&&!Z()&&h>0){if(!(J>0&&Math.abs(M-pe(J))*q<=2)){let x=Math.PI*(1+M),W=Math.cos(x),re=Math.sin(x),_e=c.orbit?C-5.5:f*c.inner-1,Se=c.orbit?C+5.5:f+1;n.strokeStyle=ve(i.arc.write,0.9*$e),n.lineWidth=c.stroke,n.beginPath(),n.moveTo(S+W*_e,T+re*_e),n.lineTo(S+W*Se,T+re*Se),n.stroke()}}if(c.orbit){if(de>0.004&&j>0)xe(C,0,de,R,0.9,2.5),dt(C,de,R,0.22,8),dt(C,de,R,1,3);else if(de>0.004)xe(C,0,de,R,0.9-0.5*(1-le),2.5);if(J>0&&(A==="writing"||A==="idle")&&!Z())dt(C,pe(J),i.bg,1,4.5),dt(C,pe(J),i.error,1,2.6)}else if(de>0.004&&j>0)dt(f,de,R,0.25,5);if(Number.isFinite(K)){let m=Math.PI*(1+l),x=c.orbit?C:f,W=ti(K);n.strokeStyle=ve(i.arc.land,0.8*(1-W)*(A==="idle"?1:g)),n.lineWidth=1.5,n.beginPath(),n.arc(S+Math.cos(m)*x,T+Math.sin(m)*x,2+W*(c.orbit?16:6),0,7),n.stroke()}let L=wo(i.peak,i.bg,0.38);It(wo(L,i.peak,le),le>0.5?R:A==="idle"&&h>0?i.arc.write:i.muted)}function to(u){let R=A;A=u.phase,me=Boolean(u.indeterminate),B=Number.isFinite(u.share)?ot(u.share):0,Pe=Number.isFinite(u.speed)?Math.max(0,u.speed):0,h=Number.isFinite(u.lastSpeed)?Math.max(0,u.lastSpeed):0,J=Number.isFinite(u.peak)?Math.max(0,u.peak):0;let y=Math.max(50,J,h,A==="writing"?Pe:0);if(ie=Math.ceil(y/50)*50,A!=="reading"||me||u.still||Ie.matches)v=null;else if(Q!==null)v={at:De(F),fade:He(F),ts:F};if(!ne())Q=null;if(me||A!==R&&(A==="reading"||A==="render"))Y=0;if(u.still||Ie.matches){if(se=ie,Y=B,ee=ce=K=1/0,g=0,!Z())ht(k,D())}else if(A!=="writing")ee=1/0;if(E(F),(u.still||Ie.matches)&&!Z())z();e.classList.toggle("dim",A==="dropped");let C=[A,B.toFixed(3),h,J,ie,Ie.matches,e.width].join("|");if(C!==We||nt())We=C,St(F)}function oo(){if(A!=="idle"||Ie.matches)return;ce=0,K=1/0,g=1,b=ot(k.pos)}function no(){if(Ie.matches||A==="dropped")return;Ee=0,ht(k,0),de=le=0,ue.fill(0),E(F),St(F)}function Tt(u,R){if(F=R,ne()&&Q===null)Q=R;let y=!1;if(se!==ie){if(se+=(ie-se)*Math.min(1,u*2.5),Math.abs(ie-se)<=0.5)se=ie;y=!0}if(Y!==B){if(Y+=(B-Y)*Math.min(1,u*7),Ie.matches||Math.abs(B-Y)<=0.001)Y=B;y=!0}let C=D();if(Z()){Ee+=u;let j=Ee<Nn?1:C;if(vn(k,j,u),k.pos>Zr){if(k.pos=Zr,k.vel>0)k.vel=0}if(Ee>=Nn+oi||Ee>=Nn&&wn(k,j))Ee=1/0,ht(k,D());y=!0}else if(Ie.matches){if(k.pos!==C||k.vel!==0)ht(k,C),y=!0}else if(Math.abs(k.vel)>0.001||Math.abs(C-k.pos)>0.001){if(vn(k,C,u),wn(k,C))ht(k,C);y=!0}else if(k.pos!==C||k.vel!==0)ht(k,C),y=!0;if(Number.isFinite(ee)){if(ee+=u,ee>=1)ee=1/0;y=!0}if(A!=="idle"&&g>0){if(g=Math.max(0,g-u/0.15),!g)ce=K=1/0;y=!0}else if(Number.isFinite(ce)){if(ce+=u/0.55,ce>=1)ce=1/0,K=0;y=!0}else if(g>0)g=Math.max(0,g-u*1.1),y=!0;if(Number.isFinite(K)){if(K+=u/0.7,K>=1)K=1/0;y=!0}if(w())y=!0;if(ne()||v)y=!0;if(E(R),O())H(u),y=!0;if(y)St(R);return y}function Xt(){A="idle",me=!1,B=Y=Pe=h=J=0,v=null,Q=null,ht(k,0),ee=ce=Ee=K=1/0,g=0,se=ie=50,We="",e.classList.remove("dim"),E(F),z(),St(F)}function Vt(){i=Jt(t),We="",E(F),z(),St(F)}function ro(){Q=v=null,ee=ce=Ee=K=1/0,g=0,se=ie,Y=B,ht(k,D()),We="",E(F),z(),St(F)}return e.__gaugeDial=()=>({phase:A,pos:k.pos,vel:k.vel,target:D(),ceiling:se,mark:$e,markAt:pe(h),landing:g,ig:Number.isFinite(ee)?ee:null,env:lt(),lit:A==="writing"?ot(k.pos):null,colour:ae(),bandAt:ne()?De(F):null,dissolve:v?ot((F-v.ts)/be):null}),{set:to,frame:Tt,busy:nt,land:oo,ignite:no,reset:Xt,retheme:Vt,still:ro}}var Ze=30,ni=3,Pt=2;function ts(e,t,r){let n=e.querySelector("canvas"),i=n.getContext("2d"),c=e.querySelector(".win"),a=Jt(r),d=Vr(),S=[30,300,3600],T=S[0],f=null,P=[],q=1,G=0,A=0,B=null,Y,me="idle",Pe="",h=!1,J=null,se=0,ie=!1,k=null,ee=1,ce=8,Ee=()=>(J??g()).map(Math.round),K=(_)=>k===null?1:Math.min(1,Math.max(0,(_-k)/1000)),g=()=>me==="reading"||me==="chase-read"?a.read:me==="tool"?a.tool:me==="render"?a.render:a.write;function b(){ee=Math.max(1,n.getBoundingClientRect().width),ce=c.offsetWidth}function Re(){let _=Math.min(2,window.devicePixelRatio||1),w=Math.round(ee*_),N=Math.round(Ze*_);if(n.width!==w||n.height!==N)n.width=w,n.height=N;return i.setTransform(_,0,0,_,0,0),ee}function le(_){i.moveTo(_[0].x,_[0].y);for(let w of Wr(_))i.bezierCurveTo(w.c1x,w.c1y,w.c2x,w.c2y,w.x,w.y)}function de(_,w,N,fe,Ue,ge,Ce,ne,Q){if(i.clearRect(0,0,n.width,n.height),i.save(),Q<1)i.beginPath(),i.rect(0,0,_*(1-(1-Q)**3)+6,Ze),i.clip();ue(_,w,N,fe,Ue,ge,Ce,ne),i.restore()}function $e(_){let w=i.createLinearGradient(0,0,_*0.35,0);w.addColorStop(0,"rgba(0,0,0,1)"),w.addColorStop(1,"rgba(0,0,0,0)"),i.globalCompositeOperation="destination-out",i.fillStyle=w,i.fillRect(0,0,_*0.35,Ze),i.globalCompositeOperation="source-over"}function ue(_,w,N,fe,Ue,ge,Ce,ne){for(let[v,Z]of ge??[]){if(Z<=w||v>=w+N)continue;let we=(Math.max(w,v)-w)*_/N,o=(Math.min(w+N,Z)-w)*_/N,s=Math.max(2,o-we);if(i.fillStyle=ve(a.read,0.7),i.beginPath(),i.roundRect)i.roundRect(we,Ze-2,s,2,1);else i.rect(we,Ze-2,s,2);i.fill()}if(Ce||fe.length<2){i.beginPath(),i.moveTo(0,Ze-Pt),i.lineTo(_,Ze-Pt),i.strokeStyle=Ce?ve(a.muted,0.8):ve(Ee(),0.45),i.lineWidth=1.4,i.lineCap="round",i.stroke(),$e(_);return}let Q=Ue.map((v)=>({x:(v.t-w)*_/N,y:Ze-Pt-Math.min(1,Math.max(0,v.v))*(Ze-ni-Pt)}));if(fe[0].v===0&&Q[0].x>0.5)Q.unshift({x:0,y:Ze-Pt});if(fe.at(-1).v===0)Q.at(-1).y=Ze-Pt;let Ge=i.createLinearGradient(0,0,0,Ze);Ge.addColorStop(0,ve(a.write,0.3)),Ge.addColorStop(1,ve(a.write,0)),i.beginPath(),le(Q),i.lineTo(Q.at(-1).x,Ze),i.lineTo(Q[0].x,Ze),i.closePath(),i.fillStyle=Ge,i.fill();let De=i.createLinearGradient(0,0,_,0),He=[];for(let[v,Z]of ge??[]){let we=Math.max(w,v),o=Math.min(w+N,Z);if(o>we)He.push([(we-w)*_/N,"read"],[(o-w)*_/N,"write"])}let Ae=f?.doing;if(Ae?.kind==="tool"||Ae?.kind==="compaction"){let v=Math.max(w,w+N-Ae.ms);if(w+N>v)He.push([(v-w)*_/N,Ae.kind==="tool"?"tool":"read"],[_,"write"])}He.sort((v,Z)=>v[0]-Z[0]);let Ve="write",be=(v,Z)=>De.addColorStop(Math.max(0,Math.min(1,v/_)),ve(a[Z],0.25+0.75*Math.min(1,v/_)));be(0,Ve);for(let[v,Z]of He){if(Z===Ve)continue;be(v,Ve),be(v,Z),Ve=Z}if(be(_,Ve),i.beginPath(),le(Q),i.strokeStyle=Ce?ve(a.muted,0.8):De,i.lineWidth=1.4,i.lineJoin="round",i.lineCap="round",i.stroke(),ne&&!Ce){let v=Q.at(-1),Z=Math.min(v.x,_-4),we=Ae?.kind==="tool"?a.tool:f?.gauge?.prompt||f?.gauge?.reading?a.read:f?.gauge?.render&&f?.status==="idle"?a.render:a.write;for(let[o,s]of[[5.5,0.22],[2.2,1]])i.fillStyle=ve(we,s),i.beginPath(),i.arc(Z,v.y,o,0,7),i.fill()}$e(_)}let ye=()=>B===null&&!Ie.matches&&(f?.status==="streaming"||Boolean(f?.turn?.active));function F(_,w=!1){if(!f||e.disabled)return;let N=ye(),fe=f.status==="streaming"&&T===30?0:200,Ue=g();if(!J||Ie.matches)J=[...Ue];else{let E=Math.min(0.3,Math.min(1,Math.max(0,_-se)/1000*9));J=vo(J,Ue,E)}if(se=_,ie=Ue.some((E,O)=>Math.abs(E-J[O])>2),!ie)J=[...Ue];let ge=Ie.matches?1:K(_);if(ge>=1)k=null;let Ce=ie||ge<1;if(N&&!w&&!Ce&&_-A<fe)return;let ne=!N&&h;h=N;let Q=N?Math.min(1500,Math.max(0,_-G)):0,Ge=T*1000,De=P.at(-1)?.t,He=B!==null?B:N?f.generatedAt+Q:De&&f.generatedAt-De<Ge?De:f.generatedAt,Ae=He-Ge,Ve=Math.max(40,Re()-ce-8),be=P.filter((E)=>E.t>=Ae&&E.t<=He),v=Math.max(1,...be.map((E)=>E.v));q=N?Fr(q,[v],Math.min(200,_-A)):v,A=_;let Z=d(be.map((E)=>({t:E.t,v:E.v/q})),_,!N),we=!be.some((E)=>E.v>0),o=f.gauge?.bands,s=[T,B??"",Ve,n.width,n.height,me,we,be.length,be[0]?.t??0,be.at(-1)?.t??0,be.at(-1)?.v??0,Math.round(q*10),o?.length??0,o?.at(-1)?.[1]??0,f?.doing?.kind??"",Math.round((f?.doing?.ms??0)/1000)].join("|");if(!w&&!N&&!ne&&!Ce&&s===Pe)return;Pe=s,de(Ve,Ae,Ge,be,Z,o,we,N,ge)}function We(_,w,N,fe=!1){let Ue=performance.now();if(N)me=N;if(f!==_)G=Ue;f=_,Y=w,B=_?jt(_.recording,_.generatedAt):null;let ge=T===3600&&_?.seriesWide?.v?.length?"seriesWide":T>30?"seriesLong":"series";P=_?Br(_,_[ge]?.v?.length?ge:"series"):[];let Ce=T===30?Y.clock30:T===300?Y.clock5:Y.clock60;if(c.textContent=B===null?Ce:`${Ce} · ${Y.ended}`,!e.disabled)b();e.setAttribute("aria-label",`${Y.clockAria}: ${c.textContent}`),e.title=B===null?c.textContent:`${c.textContent} · ${new Date(B).toLocaleString()}`,F(Ue,fe)}function oe(){T=S[0],q=1,f=null,me="idle",Pe="",h=!1,J=null,ie=!1,k=null,d([],0),i.clearRect(0,0,n.width,n.height)}function lt(){a=Jt(r),Pe="",J=null,F(performance.now(),!0)}e.addEventListener("click",()=>{T=S[(S.indexOf(T)+1)%S.length],q=1,d([],0),We(f,Y,void 0,!0),t?.()});function pe(){if(Ie.matches||!f)return;k=performance.now(),F(k)}function D(){return ye()||ie||k!==null}return{update:We,paint:F,reset:oe,retheme:lt,reveal:pe,animating:D,get seconds(){return T}}}function Gt(e){let t=Number(e)||0;if(t>=1e9)return`${(t/1e9).toFixed(t>=10000000000?0:1)}B`;if(t>=1e6)return`${(t/1e6).toFixed(t>=1e8?0:1)}M`;if(t>=1e4){let r=Math.round(t/1000);return r>=1000?`${(t/1e6).toFixed(1)}M`:`${r}k`}if(t>=1000)return`${(t/1000).toFixed(1)}k`;return String(Math.round(t))}function Dt(e,t=0){let n=((Number(e)||0)*100).toFixed(t);if(t>0)n=n.replace(/\.?0+$/,"");return`${n}%`}function os(e){let t=Number(e)||0;if(t<=0)return"—";if(t<1000)return`${Math.round(t)} ms`;return`${(t/1000).toFixed(t<1e4?1:0)} s`}function Ln(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`$${e.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}`;return`$${e.toFixed(Math.abs(e)>=10?2:4)}`}function Uo(e){let t=Number(e);if(!Number.isFinite(t)||t<1000)return"";let r=Math.floor(t/1000);if(r<60)return`${r}s`;let n=Math.floor(r/60);if(n<60)return`${n}m ${String(r%60).padStart(2,"0")}s`;return`${Math.floor(n/60)}h ${String(n%60).padStart(2,"0")}m`}var ns=`.totals-grid {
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
`;var rs=[{key:"input",label:"In",share:"prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included, and their share of the prompt"},{key:"output",label:"Out",share:"generated",hint:"tokens written in the answers, subagents included, and their share of the generated tokens"},{key:"reasoning",label:"Think",share:"generated",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}];function ss(e){let t=e.getRootNode();(t.head??t).append(he("style","",ns));let r=new Map;e.textContent="";for(let n of rs){let i=he("div",["cell",n.top?"cell-top":""].filter(Boolean).join(" ")),c=he("span","cell-label",n.label),a=he("span","cell-value","0"),d=he("i","cell-share","");a.append(d),i.append(c,a),i.title=n.hint,e.append(i),r.set(n.key,{value:a,share:d})}return r}var Pn=new WeakMap;function is(e,t,r=!1){si(e,t);for(let{value:n}of e.values()){let i=n.textContent;if(r&&Pn.has(n)&&Pn.get(n)!==i)n.animate([{opacity:0.45,transform:"translateY(.3em)"},{opacity:1,transform:"none"}],{duration:520,easing:"cubic-bezier(.16, 1, .3, 1)"});Pn.set(n,i)}}function si(e,t){let r=t.totals??{},n=r.prompt||0,i=r.generated||0;for(let c of rs){let a=e.get(c.key);if(!a)continue;if(!t.totals){a.value.firstChild.textContent="—",a.share.textContent="";continue}let d=r[c.key]??0;if(c.key==="ttft"){a.value.firstChild.textContent=t.live?.ttftMs>0?os(t.live.ttftMs):"—",a.share.textContent="";continue}if(c.key==="cacheHitRate"){a.value.firstChild.textContent=n>0?Dt(d,0):"—",a.share.textContent="";continue}if(a.value.firstChild.textContent=Gt(d),c.key==="cacheRead"){a.share.textContent=r.cacheWrite>0?`write ${Gt(r.cacheWrite)}`:"";continue}let S=c.share==="prompt"?n:c.share==="generated"?i:0;a.share.textContent=S>0?Dt(d/S,1):""}}var as=24;function ls(e){let t=Number(e?.total)||0,r=Number(e?.cache)||0,n=Number(e?.processed)||0,i=Number(e?.timeMs)||0,c=t-r;if(!(c>0))return{share:1,leftMs:null};let a=Math.min(c,Math.max(0,n-r)),d=a/c,S=a>0&&i>0&&d<1?(c-a)*i/a:null;return{share:d,leftMs:S}}var cs=(e,t)=>t?`${e} · ${t}`:e,ii=(e)=>e.length>as?`${e.slice(0,as-1)}…`:e;function Gn(e,t){if(!e)return null;let r=Uo(e.ms);if(e.kind==="compaction")return cs(t.compactingNow,r);if(e.kind==="tool"){let n=typeof e.name==="string"&&e.name?ii(e.name):"";return cs(n?`${t.runningTool} ${n}`:t.toolRunning,r)}return null}var ds=(e)=>{let t=e.trim();if(!t)return"";let n=(t.split(":")[0]??"").toLowerCase();return n.endsWith("-gguf")?n.slice(0,-5):n},us=(e,t)=>{let r=ds(e),n=ds(t);if(!r||!n)return!1;if(r===n)return!0;return r.endsWith(`/${n}`)||n.endsWith(`/${r}`)};var Qt=["read","wait","write","tool"],At=(e,t)=>t==="read"?e.readMs:t==="wait"?e.waitMs:t==="write"?e.writeMs:e.toolMs,ps=(e)=>{let t=null;for(let r of Qt)if(At(e,r)>0&&(t===null||At(e,r)>At(e,t)))t=r;return t},_s=(e)=>{let t=e;if(!t||typeof t!=="object")return null;if(![t.totalMs,t.readMs,t.waitMs,t.writeMs,t.toolMs].every((i)=>typeof i==="number"&&Number.isFinite(i)&&i>=0))return null;let n=t;if(n.totalMs<=0||Math.abs(n.readMs+n.waitMs+n.writeMs+n.toolMs-n.totalMs)>1)return null;return n};var et="—",Dn=(e)=>Number.isFinite(e)?e===0?"0":e.toFixed(e>=100?0:1):et,$n=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:et,No=(e)=>`${100*Math.max(0,Math.min(1,e||0))}%`,$t=(e)=>{if(!Number.isFinite(e))return et;let t=Math.round(e/1000);if(t<60)return`${e<1e4?(e/1000).toFixed(1):t}s`;if(t<3600)return`${Math.floor(t/60)}m${t%60?` ${t%60}s`:""}`;return Uo(t*1000)},ze=(e,t)=>{if(e.textContent!==t)e.textContent=t};function Es(e,{onWindow:t,totals:r=!1,expandedClock:n}={}){if(n)e.dataset.dial="large";let i=e.attachShadow({mode:"open"}),c=he("div");c.id="root",c.innerHTML=`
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
    <div class="fold"><div class="rows" id="facts" role="group"></div></div>`,i.append(he("style","",`${Hr}
${$r}`),c);let a=(l)=>c.querySelector(l),d=a(".hero"),S=a(".value"),T=a(".unit"),f=a(".state"),P=a(".sparkrow"),q=a(".clock-slot"),G=a(".receipt"),A=a(".fold"),B=es(a(".dial"),c,a(".dial-limit")),Y=ts(P,t,c),me=a(".rows"),Pe=new Map,h=Lt.en,J=!1,se=null,ie=!0,k=null,ee="",ce="",Ee=null,K=null,g=null,b=null,Re=0,le=null,de=!1,$e=null,ue=500,ye=null,F=0,We=0,oe=0,lt=0,pe=!1,D=()=>!ie&&!document.hidden&&!Ie.matches;function _(l=!1){let M=document.documentElement?.dataset?.ocTheme??"";if(!l&&(e.dataset.ocTheme??"")===M)return;e.dataset.ocTheme=M,B.retheme(),Y.retheme()}new MutationObserver(()=>_()).observe(document.documentElement,{attributes:!0,attributeFilter:["data-oc-theme"]});function w(){let l=k?.gauge?.mac,M=l?.pressure==="warning"||l?.pressure==="critical",L=0;d.setAttribute("aria-expanded",String(J));for(let[m,x]of Pe){let W=J;if(m==="memory")W=k?.gauge?.macSupported!==!1&&(J||M);if(m==="tree")W=J&&k?.subagents?.running>0;if(!W&&se===m)se=null;let re=W&&se===m;if(x.slot.inert=!W,W)x.row.style.setProperty("--i",String(L++));x.row.classList.toggle("open",re),x.button.setAttribute("aria-expanded",String(re)),x.detail.inert=!re}}d.addEventListener("click",()=>{if(J=!J,!J)se=null;if(w(),k)kt(k,Boolean(jt(k.recording,k.generatedAt)))});function N(l){let M=he("div","slot");M.inert=!0;let L=he("div","row");L.dataset.fact=l,L.innerHTML=`<button type="button" class="line" aria-expanded="false" aria-controls="detail-${l}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${l}"></div></div>`;let m=L.querySelector("button"),x={slot:M,row:L,button:m,label:L.querySelector(".k"),value:L.querySelector(".v"),detail:L.querySelector(".in")};return m.addEventListener("click",()=>{se=se===l?null:l,w()}),Pe.set(l,x),M.append(L),me.append(M),x}function fe(l){let M=he("div","item"),L=he("span","k"),m=he("span","v");return M.append(L,m),l.append(M),(x,W,re=!1)=>{M.hidden=re,ze(L,h[x]),ze(m,W)}}function Ue(l,M){let L=he("div","meters"),m=Array.from({length:M},()=>{let x=he("div","meter"),W=he("i","fill");return x.append(W),L.append(x),W});return l.append(L),m}let ge=N("reply"),Ce=N("tree"),ne=N("model"),Q=N("memory"),Ge=he("div","segs"),De=he("div","sub"),He=Qt.map((l)=>he("i",`seg ${l}`));Ge.append(...He),ge.detail.append(Ge,De);let Ae=fe(ge.detail),Ve=fe(ge.detail),be=fe(ge.detail),v=fe(ne.detail),Z=fe(ne.detail),we=fe(ne.detail),[o,s]=Ue(ne.detail,2),E=fe(ne.detail),O=he("div","sub id");ne.detail.append(O);let H=r?he("div","totals-grid"):null;if(H)H.setAttribute("role","group"),A.after(H);let z=H&&ss(H),[ae]=Ue(Q.detail,1),nt=fe(Q.detail),xe=fe(Q.detail),dt=fe(Q.detail),Mt="";function kt(l,M){let L=l?.gauge,m=L?.lastTurn,x=_s(m?.split),W=yn(l),re=m?.askMs>=1000?m.askMs:0,_e=x?ps(x):null,Se=re>0&&(!_e||re>At(x,_e));ze(ge.label,h.took);let Te=x?$t(x.totalMs+(Se?re:0)):et,je=Number.isSafeInteger(m?.tokens)&&m.tokens>0?m.tokens:null;ze(ge.value,J&&je!==null?`${Te} · ${je.toLocaleString(e.lang==="zh"?"zh-CN":"en-US")} ${h.tokens}`:Te);let yt=Qt.filter((Be)=>x&&At(x,Be)>=50).map((Be)=>`${$t(At(x,Be))} ${h[Be]}`);if(re)yt.push(`${$t(re)} ${h.askYou}`);ze(De,yt.join(" · ")),Ge.hidden=!x,He.forEach((Be,Bt)=>{Be.style.width=No(x?At(x,Qt[Bt])/x.totalMs:0)});let it=!M&&!W&&m?.endedAt&&m.endedAt!==$e&&de;if(it)B.land();if(it&&D())g?.cancel(),g=Ge.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});let at=x?[`${h.took} <b>${Te}</b>`,je!==null?`<b>${je.toLocaleString(e.lang==="zh"?"zh-CN":"en-US")}</b> ${h.tokens}`:""].filter(Boolean).join(" · "):"";$o(W||J?"":at,Boolean(it)),$e=m?.endedAt,de=W,Ae("mostly",Se?h.askYou:_e?h[_e]:et);let so=m?.tokensPerSecond;Ve("speed",Number.isFinite(so)?`${Dn(so)} ${h.unit} · ${m.source==="estimate"?h.estimated:h.measured}`:et),be("firstWord",$t(W?l.live?.ttftMs:m?.ttftMs??l?.live?.ttftMs));let mt=L?.chatModel,rt=L?.model,st=l?.cost;ze(ne.label,h.model),ze(ne.value,mt?.name||et),ze(O,mt?.id||"");let Fe=[mt&&rt&&us(mt.id,rt.id)?h.thisModel:rt?.name,rt?.quant].filter(Boolean).join(" · ");ne.button.title=[mt?.id,rt&&`${h.engineHolds}: ${Fe}`].filter(Boolean).join(" · "),E("engineHolds",Fe||et),v("cost",Ln(st?.billed?.total));let Ne=st?.mode==="api"&&Number.isFinite(st.total)&&(st.coverage>0||!st.lowerBound);Z("listValue",Ne?`${st.lowerBound?"≥ ":""}${Ln(st.total)}`:l?.totals?.steps?h.noPrice:et);let Le=l?.live?.lastStep,Xe=Le&&Le.total-Le.tokens+Le.cacheRead+Le.cacheWrite,ct=Xe>0?Le.cacheRead/Xe:null,Ot=l?.totals?.prompt>0?l.totals.cacheHitRate:null;if(we("cacheHit",Ot===null?et:`${ct===null?et:Dt(ct,0)} ${h.step} · ${Dt(Ot,0)} ${h.total}`),o.style.width=No(ct),s.style.width=No(Ot),H){if(H.hidden=!l?.totals,!H.hidden)is(z,l,D())}let Ye=L?.mac;ze(Q.label,h.memory);let gt=["warning","critical"].includes(Ye?.pressure);ze(Q.value,`${$n(Ye?.usedBytes)}${gt?` · ${h[Ye.pressure]}`:""}`),Q.row.classList.toggle("warning",Ye?.pressure==="warning"),Q.row.classList.toggle("critical",Ye?.pressure==="critical"),nt("totalMemory",$n(Ye?.totalBytes)),xe("swap",$n(Ye?.swapUsedBytes)),dt("pressure",h[Ye?.pressure]??et),ae.style.width=No(Ye?.totalBytes>0?Ye.usedBytes/Ye.totalBytes:0);let pt=l?.subagents?.active??[];ze(Ce.label,h.tree),ze(Ce.value,String(l?.subagents?.running??0));let Ft=pt.map((Be,Bt)=>[Be.title||`${h.subagent} ${Bt+1}`,`${Dn(Be.tps)} ${h.unit}`,Number.isFinite(Be.generated)&&`${Gt(Be.generated)} ${h.tokens}`].filter(Boolean).join(" · "));if(l?.subagents?.running>pt.length)Ft.push(`+${l.subagents.running-pt.length}`);let ao=JSON.stringify(Ft);if(ao!==Mt)Mt=ao,Ce.detail.replaceChildren(...Ft.map((Be)=>he("div","sub",Be)));return w(),Boolean(it)}let eo=G.querySelector(".receipt-in"),ut=0;function It(){clearTimeout(ut),ut=0,b=null,G.hidden=!0,G.removeAttribute("data-open"),G.dataset.body=""}function $o(l,M){if(l){if(G.dataset.body!==l)G.dataset.body=l,eo.innerHTML=l;let L=Boolean(b);if(!G.hidden&&!L)return;if(clearTimeout(ut),ut=0,b=null,G.hidden=!1,G.removeAttribute("data-open"),G.getBoundingClientRect(),D()&&M)ut=setTimeout(()=>G.setAttribute("data-open",""),320);else G.setAttribute("data-open","")}else if(!G.hidden&&!b){if(!D()){It();return}G.removeAttribute("data-open"),b=!0,ut=setTimeout(It,340)}}function St(l,M){if(f.title=M||"",M)f.hidden=!1,f.removeAttribute("aria-hidden"),ze(f,M);if(ce===l&&(M&&Ee===f||!M&&!Ee))return;let L=Ee;if(ce=l,K?.cancel(),K=null,!M){if(Ee=null,L===f&&D())f.setAttribute("aria-hidden","true"),K=f.animate([{opacity:1},{opacity:0}],{duration:200,easing:Jr}),K.onfinish=()=>{if(!Ee)f.hidden=!0,ze(f,""),K=null};else f.hidden=!0,ze(f,"");return}if(Ee=f,D())K=Yt(f)}function to(l){if(le=null,document.hidden)return;let M=Math.min(0.05,Math.max(0,(l-Re)/1000)),L=B.frame(M,l);if(Re=l,c.dataset.phase==="writing"){if(We++,Tt||S.querySelector(".roll"))oe++}let m=l-F;if(ye!==null&&m>=ue&&(oe<=We*0.4||m>=1000))ro(ye,!1),ye=null;if(Y.paint(l),D()&&(L||ye!==null||!P.disabled&&no()))le=requestAnimationFrame(to)}let oo=0,no=()=>performance.now()<oo,Tt=null,Xt=null;function Vt(){Tt?.remove(),Xt?.cancel(),Tt=Xt=null}function ro(l,M,L=T.textContent){Vt();let m=S.textContent,x=Number(l)<Number(m)?-1:1,W=D(),re=W&&m!==et&&l!==et&&(m.length!==l.length||m.indexOf(".")!==l.indexOf("."));if(re){let _e=he("span","previous");_e.setAttribute("aria-hidden","true"),_e.dataset.number=m,_e.dataset.unit=T.textContent,_e.style.color=getComputedStyle(S).color,S.parentNode.append(_e),Tt=_e;let Se={duration:Co,easing:Cn,fill:"forwards"},Te=_e.animate([{opacity:1,transform:"none"},{opacity:0,transform:`translateY(${-x*100}%)`}],Se);if(Te.onfinish=()=>{if(_e.remove(),Tt===_e)Tt=null},Xt=S.animate([{opacity:0,transform:`translateY(${x*100}%)`},{opacity:1,transform:"none"}],{duration:Co,easing:Cn}),T.textContent===L)Yt(T,{distance:4,duration:Co})}Qr(S,l,{move:W&&!re,direction:x,all:M,stagger:M?55:0}),F=performance.now(),We=0,oe=W?1:0}function u(l,M=""){if(l!==k)lt=performance.now();k=l,ee=M;let L=Boolean(jt(l?.recording,l?.generatedAt)),m=l?.status,x=l?.gauge,W=l?.live?.lastStep,re=m==="idle",_e=m?.startsWith("waiting-"),Se=!_e&&x?.prompt?.total>0?x.prompt:null,Te=re&&!Se?x?.render:null,je=l?.doing??null,yt=!_e&&je?.kind==="compaction",it=Se?ls(Se):null,at=!_e&&!Se?l?.gauge?.reading??null:null,so=(l?.generatedAt??Date.now())+Math.min(1500,performance.now()-lt),mt=x?.engineTps??W?.tps,rt=Xr(l?.stream,h),st=x?.lastTurn?.tokensPerSecond,io=!yn(l)&&!Se&&!at&&!yt&&!rt&&Number.isFinite(st),Fe=m,Ne="",Le=null;if(!l)Fe="notice",Ne=M||h.connecting;else if(rt&&!Se&&!Te)Fe="connection",Ne=rt;else if(_e)Ne=m==="waiting-question"?h.waitingQuestion:h.waitingPermission;else if(yt)Fe="compaction",Le=it?it.share:null,Ne=Gn(Le===null?{...je,ms:null}:je,h);else if(Se){if(Fe=Se.kind,Le=it.share,Ne=Fe==="compaction"?h.compacting:h.reading,it.leftMs!==null)Ne+=` · ${$t(it.leftMs)} ${h.left}`}else if(at){if(Fe="reading",Le=Number.isFinite(at.share)?at.share:null,Ne=h.reading,at.newTokens>0)Ne+=` · ${Gt(at.newTokens)} ${h.newTokens}`}else if(je?.kind==="tool")Fe="tool",Ne=Gn({...je,ms:null},h);else if(m==="tool")Ne=h.toolRunning;else if(m==="failed")Ne=h.failed;else if(Te){Fe="render";let Ct=Te.step;if(Ct?.max>0)Le=Ct.value/Ct.max;Ne=[Ct?`${h.render} ${Ct.value} / ${Ct.max}`:h.render,Te.state!=="queued"&&Te.startedAt&&$t(l.generatedAt-Te.startedAt),Te.queued>0&&`${Te.queued} ${h.queued}`].filter(Boolean).join(" · ")}else if(re&&io)Ne=W&&!Number.isFinite(mt)?h.tooShort:h.lastReply;else if(m==="streaming")Ne=l.live?.tps>0?h.write:h.thinking;else if(re)if(W&&!Number.isFinite(mt))Ne=h.tooShort;else Ne=x?.lastTurn||l.totals?.steps?h.lastReply:h.noReplyYet;St(Fe,Ne);let Xe=!l?"idle":rt?"dropped":_e?"waiting":yt?Le!==null?"reading":"chase-read":Se?"reading":Fe==="reading"?"reading":Fe==="tool"?"tool":m==="failed"?"failed":Fe==="render"?"render":m==="streaming"?"writing":"idle",ct=Xe==="writing",Ot=!rt&&Number.isFinite(l?.live?.tps)?Math.max(0,l.live.tps):null,Ye=io?st:ct||Ot===null?Ot:0,gt=Dn(Ye),pt=`${h.unit}${io?` ${h.avg}`:ct?` ${h.now}`:""}`;T.hidden=Ye===null;let Ft=ct||Xe==="reading"||Xe==="tool"||Xe==="compaction"||Xe==="chase-read"||Xe==="render";S.classList.toggle("stale",!Ft);let ao=c.dataset.phase==="writing";if(c.dataset.phase=Xe,(Xe==="reading"||Xe==="render")&&Le!==null)gt=String(Math.round(Le*100)),pt="%",T.hidden=!1,S.classList.remove("stale");let Be=Fe==="compaction"&&Le===null||Xe==="tool"?je?.ms:Xe==="reading"&&Le===null&&at?so-at.since:null;if(Number.isFinite(Be))gt=String(Math.max(0,Math.floor(Be/1000))),pt="s",T.hidden=!1;B.set({phase:Xe,share:Le,indeterminate:Xe==="reading"&&Le===null,speed:ct?Ot:0,peak:l?.rates?.peak,lastSpeed:st,still:ie||L});let Bt=l&&(l.series?.v?.length||W||x?.lastTurn||ct),Fn=Boolean(Bt)&&!n?.open;q.inert=!Fn,P.disabled=!Fn,Y.update(l,h,Xe);let co=kt(l,L);if(ct&&ao&&!co&&D()&&gt!==S.textContent)ye=gt;else if(ye=null,gt!==S.textContent||co)ro(gt,co&&D(),pt);if(T.textContent!==pt){if(T.textContent=pt,D())Yt(T,{distance:4,duration:360})}if(l&&ie)c.getBoundingClientRect(),c.removeAttribute("data-still"),ie=!1;if(l&&!pe&&!document.hidden){if(pe=!0,!L)R()}return oo=l?.series?.v?.length&&Y.animating()?performance.now()+1500:0,y(),co}function R(){if(Ie.matches)return;B.ignite(),Y.reveal(),[...H?.children??[]].forEach((l,M)=>Yt(l,{delay:180+M*45,duration:620}))}function y(){if(le!==null||!D())return;if(!B.busy()&&ye===null&&(P.disabled||!no()))return;Re=performance.now(),le=requestAnimationFrame(to)}document.addEventListener("visibilitychange",()=>{if(!document.hidden)y()});function C(){if(le!==null)cancelAnimationFrame(le);le=null,ie=!0,c.setAttribute("data-still","");for(let l of[K,g])l?.cancel();K=g=null,se=Ee=$e=null,ce="",J=de=!1,Vt(),ye=null,It();for(let l of c.getAnimations({subtree:!0}))l.cancel();B.reset(),Y.reset(),u(null)}function j(l){h=l.locale?.toLowerCase().startsWith("zh")?Lt.zh:Lt.en,e.lang=h===Lt.zh?"zh":"en",e.dataset.pointer=l.device?.pointer??"",d.title=h.facts,me.setAttribute("aria-label",h.facts),H?.setAttribute("aria-label",h.sessionTotals),_(!0),u(k,ee)}Kr.addEventListener("change",(l)=>{if(l.matches){if(Vt(),le!==null)cancelAnimationFrame(le);le=null;for(let M of c.getAnimations({subtree:!0}))M.cancel();for(let M of S.querySelectorAll(".roll"))M.classList.remove("roll"),delete M.dataset.was;if(K=g=null,b)It();else if(!G.hidden)clearTimeout(ut),G.setAttribute("data-open","");f.hidden=Ee!==f,B.still()}u(k,ee)});let te=-1;return new ResizeObserver(([l])=>{let{width:M}=l.contentRect;if(M===te)return;if(te=M,!M)return;requestAnimationFrame(()=>u(k,ee))}).observe(e),n?.addEventListener("toggle",()=>u(k,ee)),_(),C(),{render:u,reset:C,configure:j,get seconds(){return Y.seconds}}}var Do=Sn(),Xn=document.querySelector("#root"),Ht=Es(Xn,{totals:!0,onWindow:Vn}),Zt=null,Hn="",qt=0,fs,Po=0,Lo=0,Go=!1,hs="Open a chat to read its usage.";new ResizeObserver(([e])=>{if(!e.contentRect.width)return;let t=Math.max(24,Math.ceil(e.contentRect.height)+2);if(!Go||t===Lo)return;Lo=t,Do.setHeight(t).catch(()=>{if(t===Lo)Lo=0})}).observe(Xn);async function Ss(e){if(e!==qt||!Zt||document.hidden)return;let t;try{let r=await Do.serviceRequest({method:"GET",path:"/state",query:{session:Zt,model:Hn,surface:"status",window:String(Ht.seconds)}});if(e!==qt)return;let n=JSON.parse(r.body);if(!n.ok)throw Error(n.error||"Gauge cannot read this session.");Ht.render(n),Po=0,t=zr(n)}catch(r){if(e!==qt)return;Po++,t=Math.min(5000,500*2**Po);let n=r instanceof I&&["NO_SERVICE","NOT_GRANTED","DISABLED"].includes(r.code);Ht.render(null,n?"Allow the local service in Settings → Extensions.":r.message||"Gauge could not read this session.")}if(e===qt)fs=setTimeout(()=>void Ss(e),t)}function Vn(){clearTimeout(fs),Ss(++qt)}function Ts(e){let t=e?.id??null,r=typeof e?.model==="string"?e.model:"";if(Zt===t&&r===Hn&&Go)return;if(!Go||Zt!==t)Ht.reset(),Po=0;if(Go=!0,Zt=t,Hn=r,!t)Ht.render(null,hs);Vn()}Do.onReady((e)=>{Tn(e,document.documentElement),Ht.configure(e),hs=Xn.lang==="zh"?"打开会话以查看用量。":"Open a chat to read its usage.",Ts(e.session)});Do.onSession(Ts);document.addEventListener("visibilitychange",Vn);})();
