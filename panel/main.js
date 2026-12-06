(()=>{var N="openchamber.sdk",L=1;var fn=`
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
`;function _n(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let o=new WeakMap;e.addEventListener("scroll",(n)=>{let c=n.target===e?t:n.target;if(!(c instanceof Element))return;if(!c.hasAttribute("data-oc-scrolling"))c.setAttribute("data-oc-scrolling","");let s=o.get(c);if(s!==void 0)clearTimeout(s);o.set(c,setTimeout(()=>{o.delete(c),c.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Si=`(${_n.toString()})(document);`;var En=128,hn=65536;var So=128;var To=65536;var mn=8000,Sn=192000,Tn=120000;var Is=(e)=>{let t=[],o=0,n=0;return{push:(c)=>{t.push(c),n+=c.length;while(n-o>e&&t.length>1){let s=t.shift();n-=s?.length??0,o=0}},pull:(c)=>{let s=0;while(s<c.length&&t.length>0){let a=t[0],d=Math.min(c.length-s,a.length-o);if(c.set(a.subarray(o,o+d),s),s+=d,o+=d,o>=a.length)t.shift(),n-=a.length,o=0}c.fill(0,s)},clear:()=>{t.length=0,o=0,n=0},get size(){return n-o}}};var Ls=/^[a-z][a-z0-9-]{0,39}$/;var ws=(e)=>Object(e)===e&&!Array.isArray(e),gn=(e,t)=>Object.keys(e).every((o)=>t.includes(o)),Us=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Ns=(e)=>String(e)===e&&e.length>=1&&e.length<=80,$s=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let o of e){if(!ws(o)||!Ls.test(o.id)||!Us(o.label))return!1;if(o.disabled!==void 0&&o.disabled!==!0&&o.disabled!==!1)return!1;if(t.has(o.id))return!1;if(t.add(o.id),o.kind==="button"){if(!gn(o,["kind","id","label","disabled"]))return!1;continue}if(o.kind!=="select"||!gn(o,["kind","id","label","value","options","disabled"]))return!1;if(!Ns(o.value)||!Array.isArray(o.options)||o.options.length<1||o.options.length>16)return!1;let n=new Set;for(let c of o.options){if(!ws(c)||!gn(c,["value","label"])||!Ns(c.value)||!Us(c.label)||n.has(c.value))return!1;n.add(c.value)}if(!n.has(o.value))return!1}return!0};var Ps=["{id}","{segment}","{segments+}"];var ya=new Set(Ps);var Ds=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var wa=new Set(Ds);var go=20000000,Ao=256;var An=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Gs=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let o=0;o<e.bytes.byteLength;o+=1)if(e.bytes[o]!==t.bytes[o])return!1;return!0};var Hs=/^[A-Za-z0-9_-]{1,80}$/;var Xs=["left","right","top","bottom"];var Fs=(e,t=0,o={remaining:16000})=>{if(--o.remaining<0||t>=32)return!1;if(e===null)return!0;let n=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let c of n)if(!Fs(c,t+1,o))return!1;return!0},bn=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(bn);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(bn)}return String(e)===e||Number.isFinite(e)},On=(e)=>{try{if(String(e.id)!==e.id||!Hs.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Xs.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Fs(e.data)||!bn(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Vs=/^[0-9a-f]{7,64}$/i,Bs=(e)=>Vs.test(e),xn=255,Ws=(e,t,o)=>({openSurface:(n,c)=>e({channel:N,v:L,type:"open-surface",id:t(),payload:c===void 0?{surfaceId:n}:{surfaceId:n,options:c}}),openCommit:(n)=>Bs(n)?e({channel:N,v:L,type:"open-commit",id:t(),payload:{sha:n}}):o("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:n})=>{let c=n.trim();if(!c||c.length>xn)return o(`Base must contain 1 to ${xn} characters.`);return e({channel:N,v:L,type:"open-walkthrough",id:t(),payload:{base:c}})}});var vn=2000;var js=["file","directory","other","missing"],yn=(e)=>Boolean(e&&"sessionId"in e),kn=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var bo=500,Oo=32000,zs=16000,qs=128,Ys=200,xo=2000,Js=16000,Qs=80,Zs=200,er=16000;var tr=2000;var Mn=20000,Ro=1024,vo=2000000;var yo=64000,ko=8000,Cn=4000;var In=960000;var or=999,nr=1e4,no=500,sr=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],rr=["stopped","starting","ready","failed"],ki=new Set(sr),ir=(e)=>ki.has(e),ar=(e)=>e&&ir(e)?e:"HOST_REJECTED",Xt=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(Xt);if(Object(e)===e)return Object.values(e).every(Xt);return!1},lr=(e)=>Xt(e)&&JSON.stringify(e).length<=er,Ks=(e)=>e?.trim().slice(0,Zs)??"",It=(e)=>{let t=e.id.trim().slice(0,qs),o=e.title.trim().slice(0,Ys),n=e.url.trim().slice(0,xo),c=e.text?.trim().slice(0,Js),s=e.author?.trim().slice(0,Qs),a=e.kind==="pull"?"pull":"issue",d={providerId:e.providerId.trim(),id:t,title:o||t,url:n,kind:a};if(c)d.text=c;if(s)d.author=s;if(a==="pull"){let i=Ks(e.branches?.head),p=Ks(e.branches?.base);if(i&&p)d.branches={head:i,base:p}}if(lr(e.data))d.data=e.data;return d},wn=(e)=>{let t=It(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},Un=(e)=>{let t={text:e.text.trim().slice(0,zs)};if(e.send)t.send=!0;return t},Nn=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(or,Math.max(0,Math.round(e)))},Ln=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(nr,Math.max(0,Math.ceil(e)))};var Ft=(e)=>e.length>0&&e.length<=Ro&&!e.includes("\x00")&&!e.includes("\\");var Mo=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>tr)return!1;return!e.split("/").some((o)=>o==="."||o==="..")},Mi=new Set(rr),$n=(e)=>Boolean(e&&"status"in e&&Mi.has(String(e.status))&&!("body"in e)),Co=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Pn=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Dn=(e)=>Boolean(e&&"written"in e&&e.written===!0),Gn=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Ci=new Set(js),Hn=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Ci.has(String(e.kind))&&Number.isFinite(e.size)),Xn=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Ii=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),wi=(e)=>Object(e)===e?e:null,Rn=(e)=>String(e)===e&&e.length>0,Ui=(e)=>{if(!Rn(e.id))return null;if(e.ok===!0){let t={channel:N,v:L,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&Rn(e.error))return{channel:N,v:L,type:"result",id:e.id,ok:!1,error:e.error,code:ar(Rn(e.code)?e.code:void 0)};return null},Fn=(e)=>{let t=wi(e);if(!t||t.channel!==N||t.v!==L)return null;if(t.type==="result")return Ui(t);if(!Ii.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var cr=(e,t,o,n)=>{let c={channel:N,v:L},s=(d)=>d!==void 0&&(!d.trim()||d.length>1024),a=()=>o("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:(d)=>{if(s(d.sessionId))return o("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(d.sessionId!==void 0&&!n())return a();return e({...c,type:"session-link",id:t(),payload:{...It(d),sessionId:d.sessionId}})},sessionUnlink:({url:d,sessionId:i})=>{if(s(i))return o("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!n())return a();let p=d.trim().slice(0,xo);if(!p)return o("BAD_PATH","A link URL is required.");return e({...c,type:"session-unlink",id:t(),payload:{url:p,sessionId:i}})}}};var dr=(e)=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let o=String(t.mime),n=String(t.dataUrl),c=t.background===null?null:String(t.background);return o===t.mime&&o.length>0&&n===t.dataUrl&&n.startsWith("data:")&&(c===null||c===t.background)}if(t.kind==="symbol"){let o=String(t.symbol),n=t.color===null?null:String(t.color);return o===t.symbol&&o.length>0&&(n===null||n===t.color)}return!1};var ur=(e,t,o,n)=>{let c={channel:N,v:L},s=async(a)=>{if(a.kind!=="projects")o(a.projectId);let d=await e({...c,type:"workspace-read",id:t(),payload:a});if(!d||!("kind"in d)||!("state"in d)||d.kind!==a.kind)return n("Host did not return workspace data.");return d};return{listProjects:async()=>{let a=await s({kind:"projects"});if(a.kind!=="projects")return n("Expected projects.");return a},getProjectIcon:async(a)=>{o(a);let d=await e({...c,type:"project-icon",id:t(),payload:{projectId:a}});if(!dr(d))return n("Host did not return a project icon.");return d},listWorktrees:async(a)=>{let d=await s({kind:"worktrees",projectId:a});if(d.kind!=="worktrees")return n("Expected worktrees.");return d},listSessions:async(a)=>{let d=await s({kind:"sessions",projectId:a});if(d.kind!=="sessions")return n("Expected sessions.");return d}}};var pr=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),Ni=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class y extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var fr=()=>Promise.reject(new y("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Io=()=>Promise.reject(new y("BAD_PATH",`File path must be 1 to ${Ro} characters without NUL or backslash.`)),wo=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new y("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},I=(e)=>(e.value+=1,`oc-${e.value}`),Vn=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new y("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let o=e.acceptSource??((r)=>r===t.parent),n=e.requestTimeoutMs??Mn,c=new Set,s=new Set,a=new Set,d=new Set,i=new Set,p=new Set,h=new Set,A=new Set,m=new Set,v=new Set,T=new Set,X=new Set,C=[],ne=null,W=null,U=new Set,D=new Set,he=null,_=null,se=!1,z=new Map,te=new Map,Q=new Map,re=!1,R={value:0},E=null,k=null,ie=!1,Z=!1,me=null,G=null,ye=(r)=>{if(!r)return null;return{sessionId:r.id,phase:r.busy?"started":"completed"}},V=(r)=>{t.parent.postMessage(r,"*")},Ce=()=>{if(re||t.parent===t||X.size===0||E?.features?.lateGenerateResults!==!0)return;V({channel:N,v:L,type:"generate-late-listen"})},M=(r,u)=>{for(let b of r)try{b(u)}catch(x){console.error(x)}},be=(r)=>{if(!(r instanceof MessageEvent))return;if(!o(r.source))return;let u=Fn(r.data);if(!u)return;if(u.type==="workspace"){let x=te.get(u.payload.subscriptionId);if(x)M([x],u.payload.snapshot);return}if(u.type==="shells"){let x=Q.get(u.payload.subscriptionId);if(x)M([x],u.payload.snapshot);return}if(u.type==="microphone-audio"){G?.queue.push(u.payload.samples);return}if(u.type==="microphone-ended"){let x=G;if(!x)return;G=null,x.release(),M(x.endedListeners,u.payload.reason);return}if(u.type==="ready"){if(E=u.payload,k=ye(u.payload.session),M(c,u.payload),M(s,u.payload.directory),M(a,u.payload.session),k)M(d,k);if(M(i,u.payload.connection),M(p,u.payload.settings),M(h,u.payload.item),u.payload.block)M(A,u.payload.block);Ce();return}if(u.type==="service-event"){M(m,u.payload);return}if(u.type==="generate-late"){if(X.size===0)C.push(u.payload);else M(X,u.payload);return}if(u.type==="directory"){if(E)E={...E,directory:u.payload.directory};M(s,u.payload.directory);return}if(u.type==="session"){if(E)E={...E,session:u.payload.session};if(!u.payload.session)k=null;else if(k?.sessionId!==u.payload.session.id)k=ye(u.payload.session);M(a,u.payload.session);return}if(u.type==="session-lifecycle"){k=u.payload,M(d,u.payload);return}if(u.type==="connection"){if(E)E={...E,connection:u.payload.connection};M(i,u.payload.connection);return}if(u.type==="settings"){if(E)E={...E,settings:u.payload.settings};M(p,u.payload.settings);return}if(u.type==="item"){if(E)E={...E,item:u.payload.item};M(h,u.payload.item);let x=r.ports[0];x?.postMessage(null),x?.close();return}if(u.type==="status-control-event"){M(v,u.payload);return}if(u.type==="popover-closed"){M(T,u.payload);return}if(u.type==="action"){let x=(j)=>{if(!re)V({channel:N,v:L,type:"action-result",id:u.id,payload:j})},K=W;if(!K){x({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>K(u.payload)).then(()=>x({ok:!0}),(j)=>{let ae=(j instanceof Error?j.message:String(j)).trim();x({ok:!1,error:(ae||"Action failed.").slice(0,no)})});return}if(u.type==="file-open"){let x=u.payload;if(_&&Gs(_,x))return;_=x,M(U,u.payload);return}if(u.type==="file-saved"){M(D,u.payload.version);return}if(u.type==="file-snapshot"){let x=(ae)=>{if(!re)V({channel:N,v:L,type:"file-snapshot-result",id:u.id,payload:ae})},K=(ae)=>x({error:(ae.trim()||"Could not read the edited file.").slice(0,no)}),j=he;if(!j){K("This extension does not edit files.");return}Promise.resolve().then(()=>j(u.payload.purpose)).then((ae)=>{if(An(ae)>go){K(`The file is over ${go} ${"bytes"in ae?"bytes":"characters"}.`);return}if(ae.version.length>Ao){K(`The snapshot version is over ${Ao} characters.`);return}x({snapshot:"bytes"in ae?{bytes:ae.bytes,version:ae.version}:{content:ae.content,version:ae.version}})},(ae)=>K(ae instanceof Error?ae.message:String(ae)));return}if(u.type==="resolve"){let x=(j)=>{V({channel:N,v:L,type:"resolve-result",id:u.id,payload:j})},K=ne;if(!K){x({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>K(u.payload)).then((j)=>x({item:j?It(j):null}),(j)=>{let ae=(j instanceof Error?j.message:String(j)).trim();x({error:(ae||"Command failed.").slice(0,no)})});return}let b=z.get(u.id);if(!b)return;if(clearTimeout(b.timer),z.delete(u.id),u.ok){b.resolve(u.payload);return}b.reject(new y(u.code,u.error))};t.addEventListener("message",be),V({channel:N,v:L,type:"hello"});let ce=(r,u=n)=>{if(re||t.parent===t)return Promise.reject(new y("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((b,x)=>{let K=setTimeout(()=>{z.delete(r.id),x(new y("HOST_TIMEOUT","Host did not answer in time."))},u);z.set(r.id,{resolve:b,reject:x,timer:K}),V(r)})},ee=(r)=>ce(r).then(()=>{return}),F={channel:N,v:L},Oe=(r)=>{if(!re&&t.parent!==t)V(r)},Pe=()=>Oe({...F,type:"file-save"}),Qe=()=>{if(!re&&t.parent!==t)V({...F,type:"microphone-close",id:I(R)})},Ie=async()=>{if(G)throw new y("HOST_REJECTED","The microphone is already open in this frame.");if(E?.features?.microphone!==!0)throw new y("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let r=globalThis.AudioContext;if(typeof r!=="function")throw new y("UNSUPPORTED","This frame has no Web Audio.");let u=new r;if(u.sampleRate<mn||u.sampleRate>Sn)throw u.close().catch(()=>{return}),new y("UNSUPPORTED",`Audio at ${u.sampleRate} Hz is not supported.`);let b=u.state==="suspended"?u.resume().catch(()=>{return}):void 0,x=Is(Math.round(u.sampleRate/4)),K=u.createScriptProcessor(1024,1,1);K.onaudioprocess=(Me)=>x.pull(Me.outputBuffer.getChannelData(0));let j=u.createMediaStreamDestination();K.connect(j);let ae=new Set,ht={queue:x,endedListeners:ae,release:()=>{K.onaudioprocess=null,K.disconnect(),x.clear();for(let Me of j.stream.getTracks())Me.stop();u.close().catch(()=>{return})}};G=ht;try{let Me=await ce({...F,type:"microphone-open",id:I(R),payload:{sampleRate:u.sampleRate}},Tn);if(!Me||!("opened"in Me)||Me.opened!==!0)throw new y("HOST_REJECTED","Host did not open the microphone.");if(await b,G!==ht)throw new y("DISCONNECTED","The microphone closed while it was opening.")}catch(Me){if(G===ht)G=null;throw ht.release(),Qe(),Me}return{stream:j.stream,close:()=>{if(G!==ht)return;G=null,ht.release(),Qe()},onEnded:(Me)=>(ae.add(Me),()=>{ae.delete(Me)})}},O=(r)=>{if(!pr(r)||!Ni(r))return;r.preventDefault(),Pe()},Y=(r)=>{if(!pr(r)||r.key!=="Escape"||E?.surface!=="popover"||!E.popover)return;r.preventDefault(),Eo(E.popover.id,"escape").catch(()=>{return})},ke=()=>{let r=E?.surface==="popover"?E.popover:void 0;if(!r)return;let u=ie||Z;if(me===u)return;me=u,ho(r.id,u).catch(()=>{return})},xe=()=>{if(E?.surface!=="popover"||ie)return;ie=!0,ke()},Be=(r)=>{if(E?.surface!=="popover"||r.relatedTarget!==null||!ie)return;ie=!1,ke()},_t=()=>{if(E?.surface!=="popover"||Z)return;Z=!0,ke()},Mt=()=>{if(E?.surface!=="popover"||!Z)return;Z=!1,ke()},we=(r,u=1024)=>{if(!r.trim()||r.length>u)throw new y("HOST_REJECTED",`Identity must contain 1 to ${u} characters.`)},Et=async(r,u)=>{if(r.kind!=="projects")we(r.projectId);let b=I(R);te.set(b,u);try{await ee({...F,type:"workspace-subscribe",id:I(R),payload:{subscriptionId:b,query:r}})}catch(x){if(te.delete(b),!re)V({...F,type:"workspace-unsubscribe",id:I(R),payload:{subscriptionId:b}});throw x}return()=>{if(!te.delete(b)||re)return;V({...F,type:"workspace-unsubscribe",id:I(R),payload:{subscriptionId:b}})}},cn=async(r,u)=>{if(r.kind==="session")we(r.sessionId);if(r.kind==="project")we(r.projectId);let b=I(R);Q.set(b,u);try{await ee({...F,type:"shells-subscribe",id:I(R),payload:{subscriptionId:b,scope:r}})}catch(x){if(Q.delete(b),!re)V({...F,type:"shells-unsubscribe",id:I(R),payload:{subscriptionId:b}});throw x}return()=>{if(!Q.delete(b)||re)return;V({...F,type:"shells-unsubscribe",id:I(R),payload:{subscriptionId:b}})}},Dt=async(r)=>{if("key"in r&&(r.key.length===0||r.key.length>En))throw new y("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(r.op==="set"&&!Xt(r.value))throw new y("HOST_REJECTED","Storage values must be JSON.");if(r.op==="set"&&new TextEncoder().encode(JSON.stringify(r.value)).length>hn)throw new y("HOST_REJECTED","Storage value exceeds 64 KiB.");if(r.scope==="device"&&E?.features?.deviceStorage!==!0)throw new y("UNSUPPORTED","This host does not support device storage.");let u=await ce({...F,type:"storage",id:I(R),payload:r});if(!u||!("storage"in u)||u.op!==r.op)throw new y("HOST_REJECTED","Host did not return storage data.");return u},Eo=(r,u)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===r)?Promise.reject(new y("UNSUPPORTED","This host does not support popovers.")):ee({...F,type:"popover-close",id:I(R),payload:u?{id:r,reason:u}:{id:r}}),ho=(r,u)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===r)?Promise.reject(new y("UNSUPPORTED","This host does not support popovers.")):ee({...F,type:"popover-anchor",id:I(R),payload:{id:r,active:u}});return t.addEventListener("keydown",Y,!0),t.addEventListener("pointerover",xe),t.addEventListener("pointermove",xe),t.addEventListener("pointerout",Be),t.addEventListener("focus",_t),t.addEventListener("blur",Mt),{onAction:(r)=>(W=r,()=>{if(W===r)W=null}),...ur(ce,()=>I(R),we,(r)=>Promise.reject(new y("HOST_REJECTED",r))),onProjects:(r)=>Et({kind:"projects"},(u)=>{if(u.kind==="projects")r(u)}),onWorktrees:(r,u)=>Et({kind:"worktrees",projectId:r},(b)=>{if(b.kind==="worktrees")u(b)}),onSessions:(r,u)=>Et({kind:"sessions",projectId:r},(b)=>{if(b.kind==="sessions")u(b)}),onRunningShells:(r,u)=>cn(r,u),readShellOutput:async(r,u)=>{we(r,So);let b=u?.cursor;if(b!==void 0&&(!Number.isInteger(b)||b<0))throw new y("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let x=u?.tailBytes;if(x!==void 0&&(!Number.isInteger(x)||x<1||x>To))throw new y("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${To}.`);let j=await ce({...F,type:"shell-output",id:I(R),payload:{shellId:r,cursor:b,tailBytes:x}});if(!j||typeof j.output!=="string"||!Number.isFinite(j.cursor))throw new y("HOST_REJECTED","Host did not return shell output.");return j},stopShell:async(r)=>{if(we(r,So),(await ce({...F,type:"shell-stop",id:I(R),payload:{shellId:r}}))?.stopped!==!0)throw new y("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(r,u)=>{we(r),await ee({...F,type:"open-session",id:I(R),payload:{sessionId:r,messageId:u?.messageId}})},storage:{get:async(r,u)=>{let b=wo(u),x={op:"get",key:r};if(b)x.scope=b;let K=await Dt(x);return K.op==="get"&&K.found?K.value:void 0},set:async(r,u,b)=>{let x=wo(b),K={op:"set",key:r,value:u};if(x)K.scope=x;await Dt(K)},delete:async(r,u)=>{let b=wo(u),x={op:"delete",key:r};if(b)x.scope=b;await Dt(x)},keys:async(r)=>{let u=wo(r),b={op:"keys"};if(u)b.scope=u;let x=await Dt(b);if(x.op!=="keys")throw new y("HOST_REJECTED","Expected storage keys.");return x.keys}},onReady:(r)=>{if(c.add(r),E)r(E);return()=>{c.delete(r)}},onDirectory:(r)=>{if(s.add(r),E)r(E.directory);return()=>{s.delete(r)}},onSession:(r)=>{if(a.add(r),E)r(E.session);return()=>{a.delete(r)}},onSessionLifecycle:(r)=>{if(d.add(r),k)r(k);return()=>{d.delete(r)}},onConnection:(r)=>{if(i.add(r),E)r(E.connection);return()=>{i.delete(r)}},onSettings:(r)=>{if(p.add(r),E)r(E.settings);return()=>{p.delete(r)}},onItem:(r)=>{if(h.add(r),E)r(E.item);return()=>{h.delete(r)}},onBlock:(r)=>{if(A.add(r),E?.block)r(E.block);return()=>{A.delete(r)}},onServiceEvent:(r)=>(m.add(r),()=>{m.delete(r)}),onStatusControl:(r)=>(v.add(r),()=>{v.delete(r)}),onPopoverClosed:(r)=>(T.add(r),()=>{T.delete(r)}),setStatusControls:(r)=>{if(E?.features?.statusControls!==!0)return Promise.reject(new y("UNSUPPORTED","This host does not support status controls."));if(!$s(r))return Promise.reject(new y("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return ee({...F,type:"status-controls",id:I(R),payload:{controls:r}})},openPopover:(r)=>{if(E?.features?.popovers!==!0)return Promise.reject(new y("UNSUPPORTED","This host does not support popovers."));if(!On(r))return Promise.reject(new y("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return ee({...F,type:"popover-open",id:I(R),payload:r})},closePopover:Eo,setPopoverAnchorActive:ho,onResolve:(r)=>(ne=r,()=>{if(ne===r)ne=null}),toast:(r)=>{let u=r.message.trim();if(!u||u.length>bo)return Promise.reject(new y("HOST_REJECTED",`Toast message must contain 1 to ${bo} characters.`));if(r.copy&&r.copy!==!0&&(!r.copy.text.length||r.copy.text.length>Oo))return Promise.reject(new y("HOST_REJECTED",`Toast copy text must contain 1 to ${Oo} characters.`));return ee({channel:N,v:L,type:"toast",id:I(R),payload:{...r,message:u}})},openUrl:(r)=>ee({channel:N,v:L,type:"open-url",id:I(R),payload:{url:r}}),...Ws(ee,()=>I(R),(r)=>Promise.reject(new y("HOST_REJECTED",r))),answerBlock:(r)=>ee({channel:N,v:L,type:"block-answer",id:I(R),payload:{text:r.trim().slice(0,vn)}}),writeClipboard:(r)=>ee({channel:N,v:L,type:"clipboard-write",id:I(R),payload:{text:r}}),compose:(r)=>ee({channel:N,v:L,type:"compose",id:I(R),payload:r}),attach:(r)=>ee({channel:N,v:L,type:"attach",id:I(R),payload:It(r)}),startSession:async(r)=>{if(r.projectId!==void 0)we(r.projectId);let u=r.worktree;if(u&&u!==!0)if(u.kind==="existing")we(u.directory);else{if(u.name!==void 0)we(u.name,200);if(u.baseBranch!==void 0)we(u.baseBranch,200)}let b=await ce({channel:N,v:L,type:"start-session",id:I(R),payload:wn(r)},e.requestTimeoutMs??180000);if(!yn(b))throw new y("HOST_REJECTED","Host did not return a session.");return b},prompt:(r)=>ce({channel:N,v:L,type:"prompt",id:I(R),payload:Un(r)}).then((u)=>{if(!kn(u))throw new y("HOST_REJECTED","Host did not return a prompt result.");return u}),...cr(ee,()=>I(R),(r,u)=>Promise.reject(new y(r,u)),()=>E?.features?.sessionLinks===!0),close:()=>ee({channel:N,v:L,type:"close",id:I(R)}),oauthStart:()=>ee({channel:N,v:L,type:"oauth-start",id:I(R)}),oauthDisconnect:()=>ee({channel:N,v:L,type:"oauth-disconnect",id:I(R)}),request:(r)=>(Mo(r.path)?ce({channel:N,v:L,type:"request",id:I(R),payload:r}):fr()).then((u)=>{if(!Co(u))throw new y("HOST_REJECTED","Host request result was empty.");return u}),serviceRequest:(r)=>(Mo(r.path)?ce({channel:N,v:L,type:"service-request",id:I(R),payload:r}):fr()).then((u)=>{if(!Co(u))throw new y("HOST_REJECTED","Host service request result was empty.");return u}),serviceStatus:()=>ce({channel:N,v:L,type:"service-status",id:I(R)}).then((r)=>{if(!$n(r))throw new y("HOST_REJECTED","Host did not return service status.");return r}),readFile:(r)=>(Ft(r)?ce({channel:N,v:L,type:"file-read",id:I(R),payload:{path:r}}):Io()).then((u)=>{if(!Pn(u))throw new y("HOST_REJECTED","Host did not return file content.");return u}),writeFile:(r,u)=>{if(!Ft(r))return Io();if(u.length>vo)return Promise.reject(new y("FILE_TOO_LARGE",`Content is over ${vo} characters.`));return ce({channel:N,v:L,type:"file-write",id:I(R),payload:{path:r,content:u}}).then((b)=>{if(!Dn(b))throw new y("HOST_REJECTED","Host did not confirm the write.");return b})},listDir:(r)=>(Ft(r)?ce({channel:N,v:L,type:"file-list",id:I(R),payload:{path:r}}):Io()).then((u)=>{if(!Gn(u))throw new y("HOST_REJECTED","Host did not return directory entries.");return u}),stat:(r)=>(Ft(r)?ce({channel:N,v:L,type:"file-stat",id:I(R),payload:{path:r}}):Io()).then((u)=>{if(!Hn(u))throw new y("HOST_REJECTED","Host did not return file status.");return u}),generate:(r)=>{let u=r.prompt.trim(),b=r.system?.trim();if(u.length===0||u.length>yo)return Promise.reject(new y("HOST_REJECTED",`Prompt must be 1 to ${yo} characters.`));if(b!==void 0&&(b.length===0||b.length>ko))return Promise.reject(new y("HOST_REJECTED",`System prompt must be 1 to ${ko} characters.`));let x=r.maxOutputTokens===void 0?void 0:Math.min(Cn,Math.max(1,Math.floor(r.maxOutputTokens)));if(x!==void 0&&!Number.isFinite(x))return Promise.reject(new y("HOST_REJECTED","maxOutputTokens must be a number."));let K={prompt:u};if(b!==void 0)K.system=b;if(x!==void 0)K.maxOutputTokens=x;return ce({channel:N,v:L,type:"generate",id:I(R),payload:K},e.requestTimeoutMs??In).then((j)=>{if(!Xn(j))throw new y("HOST_REJECTED","Host did not return generated text.");return j})},onLateGenerateResult:(r)=>{X.add(r);for(let u of C.splice(0))M([r],u);return Ce(),()=>{X.delete(r)}},openMicrophone:Ie,setBadge:(r)=>ee({channel:N,v:L,type:"badge",id:I(R),payload:{count:Nn(r)}}),setHeight:(r)=>ee({channel:N,v:L,type:"resize",id:I(R),payload:{height:Ln(r)}}),onFileOpen:(r)=>{if(U.add(r),!se)se=!0,t.addEventListener("keydown",O,!0);if(_)r(_);return()=>{U.delete(r)}},onFileSnapshot:(r)=>(he=r,()=>{if(he===r)he=null}),onFileSaved:(r)=>(D.add(r),()=>{D.delete(r)}),reportFileChange:(r)=>Oe({...F,type:"file-change",payload:{dirty:r.dirty,edited:r.edited}}),requestFileSave:Pe,reportFileUnsupported:()=>Oe({...F,type:"file-unsupported"}),dispose:()=>{for(let r of te.keys())V({...F,type:"workspace-unsubscribe",id:I(R),payload:{subscriptionId:r}});te.clear();for(let r of Q.keys())V({...F,type:"shells-unsubscribe",id:I(R),payload:{subscriptionId:r}});if(Q.clear(),G)Qe(),G.release(),G=null;if(re=!0,ne=null,W=null,he=null,U.clear(),D.clear(),se)t.removeEventListener("keydown",O,!0);t.removeEventListener("message",be),t.removeEventListener("keydown",Y,!0),t.removeEventListener("pointerover",xe),t.removeEventListener("pointermove",xe),t.removeEventListener("pointerout",Be),t.removeEventListener("focus",_t),t.removeEventListener("blur",Mt);for(let r of z.values())clearTimeout(r.timer),r.reject(new y("HOST_UNAVAILABLE","Host client was disposed."));z.clear(),c.clear(),s.clear(),a.clear(),d.clear(),i.clear(),p.clear(),h.clear(),A.clear(),m.clear(),v.clear(),T.clear(),X.clear(),C.length=0}}};var _r=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var al=new Set(_r);var Er=["none","agent","user"];var cl=new Set(Er);var Li=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],$i=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],hr=(e,t)=>{t.style.colorScheme=e.mode;for(let[o,n]of Li)t.style.setProperty(o,e.tokens[n]);for(let[o,n,c]of $i){let s=e.tokens[c]??"";t.style.setProperty(o,s),t.style.setProperty(n,s)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},Bn=(e,t)=>{if(hr(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var Pi={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},le=(e,t)=>`var(--${e}, var(--oc-${Pi[e]}, ${t}))`,it=le("surface-background","transparent"),No=le("surface-elevated","transparent"),Vt=le("surface-elevated-foreground","inherit"),He=le("surface-foreground","inherit"),ue=le("surface-muted-foreground","gray"),Di=le("surface-muted","transparent"),wt=le("interactive-border","currentColor"),Ne=le("interactive-hover","transparent"),Ut=le("interactive-active","transparent"),Wn=le("interactive-selection","transparent"),Kn=le("interactive-selection-foreground","inherit"),rt=le("primary","currentColor"),jn=le("primary-text","inherit"),zn=le("error-text","inherit"),Gi=le("font-sans","inherit"),qn=le("font-mono","monospace"),gr=le("radius","9px"),Yn=`calc(${gr} - 2px)`,mr=`calc(${gr} - 4px)`,pe=(e,t,o="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${o})`,Sr=`background-image: linear-gradient(${Ne}, ${Ne});`,Jn=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,Qn="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Tr="box-shadow: var(--oc-sdk-lit);",Zn=`inset 0 0.5px 0 0 ${pe(He,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Hi=`
:root {
  --oc-sdk-edge: ${pe(He,16)};
  --oc-sdk-field-bg: ${No};
  --oc-sdk-raised-bg: ${it};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${pe(He,14)};
  --oc-sdk-field-bg: ${pe(it,50,No)};
  --oc-sdk-raised-bg: ${No};
  --oc-sdk-field-lift: ${Zn};
  --oc-sdk-raised-lift: ${Zn};
  --oc-sdk-lit: ${Zn};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Uo=(e)=>{let t=le(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${le(`${e}-text`,"inherit")}; }`},f=(e)=>`calc(${e}rem / 14)`,Xi=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${f(8)}; height: ${f(32)}; padding: 0 ${f(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${f(6)}; height: ${f(28)}; padding: 0 ${f(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${f(4)}; height: ${f(24)}; padding: 0 ${f(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${f(14)}; height: ${f(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${f(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${f(32)}; padding: 0 ${f(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${f(8)} ${f(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${f(34)}; padding-right: ${f(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${f(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${f(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${f(24)}; height: ${f(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${f(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${f(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${f(28)}; padding: 0 ${f(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${f(2)}; min-width: ${f(160)}; max-width: calc(100vw - ${f(16)}); max-height: min(${f(320)}, calc(100vh - ${f(16)})); overflow: auto; padding: ${f(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${f(2)} ${f(2)} ${f(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${f(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${f(8)}; width: 100%; padding: ${f(6)} ${f(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${f(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${f(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${f(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${f(14)}; height: ${f(14)}; margin-top: ${f(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${f(36)}; height: ${f(20)}; --oc-sdk-thumb-travel: ${f(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${f(2)}; left: ${f(2)}; width: ${f(16)}; height: ${f(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${f(2)}; padding: ${f(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${f(6)}; height: ${f(28)}; padding: 0 ${f(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${f(1)} ${f(6)}; font-size: ${f(11)}; font-weight: 500; line-height: ${f(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${f(8)}; width: 100%; padding: ${f(6)} ${f(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${f(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${f(16)} ${f(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${f(4)}; padding: ${f(40)} ${f(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${f(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${f(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${f(16)}; height: ${f(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${f(12)}; height: ${f(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${f(12)}; padding: ${f(8)} ${f(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${f(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${f(8)}; width: 100%; margin: ${f(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${f(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${f(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${f(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${f(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${f(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${f(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${f(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${f(36)}; height: ${f(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${f(44)}; }
  .oc-sdk-check { min-height: ${f(36)}; padding: ${f(8)} 0; }
}
`,Ar=`${Hi}
.oc-sdk { color: ${He}; font-family: ${Gi}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Sr} }
.oc-sdk-mono { font-family: ${qn}; }
.oc-sdk-muted { color: ${ue}; }
${Uo("success")}${Uo("warning")}${Uo("error")}${Uo("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${rt}; --oc-sdk-tone-text: ${jn}; }

.oc-sdk-btn { border-radius: ${Yn}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${mr}; }
.oc-sdk-btn[data-variant="default"] { color: ${jn}; background: ${pe(rt,10,it)}; border-color: ${pe(rt,12)}; ${Tr} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${pe(rt,16,it)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${pe(rt,22,it)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Di}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${Ne}, ${Ne}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${Ut}, ${Ut}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Vt}; ${Qn} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${Ne}, ${Ne}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${Ut}, ${Ut}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${Ne}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${Ut}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${le("status-error","red")}; color: ${zn}; background: ${pe("var(--oc-sdk-tone)",7,it)}; border-color: ${pe("var(--oc-sdk-tone)",12)}; ${Tr} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${pe("var(--oc-sdk-tone)",9,it)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${pe("var(--oc-sdk-tone)",11,it)}; box-shadow: none; }

.oc-sdk-field-note { color: ${ue}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${zn}; }
.oc-sdk-input { border-radius: ${Yn}; background: var(--oc-sdk-field-bg); color: ${Vt}; ${Jn("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${ue}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${Ne}, ${Ne}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Jn(pe(He,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Jn(le("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${qn}; }

.oc-sdk-search-icon { color: ${ue}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${rt}; }
.oc-sdk-search-clear { border-radius: ${mr}; color: ${ue}; }
.oc-sdk-search-clear:hover { background: ${Ne}; color: ${He}; }

.oc-sdk-trigger { border-radius: ${Yn}; background: var(--oc-sdk-raised-bg); color: ${Vt}; ${Qn} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${Ne}, ${Ne}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${Ut}, ${Ut}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${ue}; }
.oc-sdk-trigger-chevron { color: ${ue}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${Vt}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${No}; background-clip: padding-box; color: ${Vt}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${Ne}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Wn}; color: ${Kn}; }
.oc-sdk-option-check { color: ${He}; }
.oc-sdk-option[data-destructive="true"] { color: ${zn}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${pe(le("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${ue}; }
.oc-sdk-popup-empty { color: ${ue}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${wt}; border-radius: 4px; color: ${He}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${pe(He,60,wt)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${wt}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${it}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${rt}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Sr} }
.oc-sdk-check-desc { color: ${ue}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${pe(He,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${ue}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${He}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Kn}; background: ${Wn}; border-color: ${wt}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Vt}; background: var(--oc-sdk-raised-bg); ${Qn} }
.oc-sdk-tab-count { color: ${ue}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${pe(He,6)}; color: ${ue}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${pe("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${Ne}; }
.oc-sdk-row[aria-selected="true"] { background: ${Wn}; color: ${Kn}; }
.oc-sdk-row-lead { font-family: ${qn}; color: ${ue}; }
.oc-sdk-row-sub { color: ${ue}; }
.oc-sdk-row-meta { color: ${ue}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${ue}; }

.oc-sdk-empty-body { color: ${ue}; }

.oc-sdk-spinner { color: ${ue}; }
.oc-sdk-spinner-ring { border-color: ${wt}; border-top-color: ${rt}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${pe("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${ue}; }

.oc-sdk-separator { color: ${ue}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${pe(wt,40)}; }

.oc-sdk-progress-label { color: ${ue}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${pe(He,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${rt}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${le("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${le("success-text","inherit")}; }

.oc-sdk-text a { color: ${jn}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${pe(wt,60)}; }
`,Se=`
${fn}
${Xi}
${Ar}`;var br="oc-sdk-ui-style";var Te=(e)=>{let t=document.getElementById(br);if(t instanceof HTMLStyleElement){if(t.textContent!==e)t.textContent=e;return}_n(document);let o=document.createElement("style");o.id=br,o.textContent=e,document.head.appendChild(o)},q=(e,t)=>{let o=document.createElement(e);if(t)o.className=t;return o},gt=(e)=>{let t=q("button",e);return t.type="button",t},Ae=(e,t)=>{let o=t??"";if(e.textContent!==o)e.textContent=o},Nt=(e,t,o)=>{if(o===void 0||o===null||o==="")e.removeAttribute(t);else if(e.getAttribute(t)!==o)e.setAttribute(t,o)};var Fi=()=>{let e=document.createElement("span");return e.className="oc-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},at=(e,t)=>{Te(Se);let o=t,n=gt("oc-sdk oc-sdk-btn"),c=Fi(),s=document.createElement("span");n.append(s),e.append(n);let a=()=>{if(n.dataset.variant=o.variant??"default",n.dataset.size=o.size??"default",n.disabled=Boolean(o.disabled)||Boolean(o.loading),n.dataset.loading=o.loading?"true":"false",n.setAttribute("aria-busy",o.loading?"true":"false"),o.loading&&c.parentNode!==n)n.prepend(c);else if(!o.loading&&c.parentNode===n)c.remove();Ae(s,o.label)},d=()=>{if(o.disabled||o.loading)return;o.onClick()};return n.addEventListener("click",d),a(),{update:(i)=>{o={...o,...i},a()},dispose:()=>{n.removeEventListener("click",d),n.remove()}}};var Lo=(e,t)=>{Te(Se);let o=t,n=q("label","oc-sdk oc-sdk-field"),c=q("span","oc-sdk-field-label"),s=o.multiline?q("textarea","oc-sdk-input"):q("input","oc-sdk-input"),a=q("span","oc-sdk-field-note");n.append(c,s,a),e.append(n);let d=()=>{if(Ae(c,o.label),c.hidden=!o.label,s instanceof HTMLInputElement)s.type=o.password?"password":"text";else s.rows=o.rows??3;if(s.value!==o.value)s.value=o.value;s.disabled=Boolean(o.disabled),Nt(s,"placeholder",o.placeholder),s.dataset.mono=o.mono?"true":"false";let p=Boolean(o.error);n.dataset.invalid=p?"true":"false",s.setAttribute("aria-invalid",p?"true":"false");let h=o.error??o.helper??"";Ae(a,h),a.hidden=h===""},i=()=>{o.onChange(s.value)};return s.addEventListener("input",i),d(),{update:(p)=>{o={...o,...p},d()},dispose:()=>{s.removeEventListener("input",i),n.remove()}}};var es=(e,t)=>{Te(Se);let o=t,n=q("div","oc-sdk oc-sdk-empty"),c=q("h2","oc-sdk-empty-title"),s=q("p","oc-sdk-empty-body"),a=q("div","oc-sdk-empty-action");n.append(c,s,a),e.append(n);let d=null,i=()=>{if(Ae(c,o.title),Ae(s,o.body),s.hidden=!o.body,a.hidden=!o.action,!o.action){d?.dispose(),d=null;return}let p={label:o.action.label,onClick:o.action.onClick};if(d)d.update(p);else d=at(a,{...p,variant:"outline",size:"sm"})};return i(),{update:(p)=>{o={...o,...p},i()},dispose:()=>{d?.dispose(),d=null,n.remove()}}};var ts=(e,t)=>{Te(Se);let o=t,n=q("div","oc-sdk oc-sdk-banner"),c=q("div","oc-sdk-banner-text"),s=q("div","oc-sdk-banner-title"),a=q("div","oc-sdk-banner-body"),d=q("div","oc-sdk-banner-action");c.append(s,a),n.append(c,d),e.append(n);let i=null,p=()=>{if(n.dataset.tone=o.tone,n.setAttribute("role",o.tone==="error"||o.tone==="warning"?"alert":"status"),Ae(s,o.title),Ae(a,o.body),a.hidden=!o.body,d.hidden=!o.action,!o.action){i?.dispose(),i=null;return}let h={label:o.action.label,onClick:o.action.onClick};if(i)i.update(h);else i=at(d,{...h,variant:"outline",size:"xs"})};return p(),{update:(h)=>{o={...o,...h},p()},dispose:()=>{i?.dispose(),i=null,n.remove()}}};function oe(e){let t=Number(e)||0;if(t>=1e9)return`${(t/1e9).toFixed(t>=10000000000?0:1)}B`;if(t>=1e6)return`${(t/1e6).toFixed(t>=1e8?0:1)}M`;if(t>=1e4){let o=Math.round(t/1000);return o>=1000?`${(t/1e6).toFixed(1)}M`:`${o}k`}if(t>=1000)return`${(t/1000).toFixed(1)}k`;return String(Math.round(t))}function lt(e,t=0){let n=((Number(e)||0)*100).toFixed(t);if(t>0)n=n.replace(/\.?0+$/,"");return`${n}%`}function At(e){let t=Number(e)||0;if(t<=0)return"—";if(t<1000)return`${Math.round(t)} ms`;return`${(t/1000).toFixed(t<1e4?1:0)} s`}function ze(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`$${e.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}`;return`$${e.toFixed(Math.abs(e)>=10?2:4)}`}function Bt(e){let t=Number(e);if(!Number.isFinite(t)||t<1000)return"";let o=Math.floor(t/1000);if(o<60)return`${o}s`;let n=Math.floor(o/60);if(n<60)return`${n}m ${String(o%60).padStart(2,"0")}s`;return`${Math.floor(n/60)}h ${String(n%60).padStart(2,"0")}m`}function so(e){return Number.isFinite(e)&&e>0?Math.max(1,e):1}function Wt(e,t){let o=so(t),n=Number.isFinite(e)?Math.min(o,Math.max(0,e)):0;if(o<=100)return n/o;return n<=100?0.35*n/100:0.35+0.65*Math.log10(n/100)/Math.log10(o/100)}function Or(e){return e>=1000?`${Number((e/1000).toPrecision(3))}k`:String(e)}function xr(e,t,o=22){let n=so(e),c=new Set([0,10,20,25,50,75,100].filter((p)=>p<=n));for(let p=2;p<=Math.floor(Math.log10(n));p+=1)for(let h of[1,2,2.5,3,5]){let A=h*10**p;if(A>=250&&A<=n)c.add(A)}let s=[],a=1/0;for(let p of[...c].sort((h,A)=>h-A)){let h=Wt(p,n),A=t-h*t,m=A<10?A+10:A-3;if(!s.length||a-m>=o)s.push({value:p,share:h,label:Or(p)}),a=m}let d={value:n,share:1,label:Or(Math.round(n))},i=(p)=>{let h=t-p*t;return h<10?h+10:h-3};while(s.length&&i(s[s.length-1].share)-i(1)<o)s.pop();return s.push(d),s}function os(e,t,o,n=160,c=0.4){let s=1-Math.exp(-Math.max(0,o)/n),a=e+(t-e)*s;return Math.abs(t-a)<c?t:a}function Ho(){let e=new Map,t=null,o=null,n=null;return(c,s,a=!1)=>{if(!c.length)return e.clear(),t=o=n=null,[];let d=t===null?0:Math.min(200,Math.max(0,s-t)),i=new Map,p=n,h=c.map((A)=>{let m=Number.isFinite(A.v)?Math.min(1,Math.max(0,A.v)):0,v=e.get(A.t)??(o!==null&&A.t>o?p??m:m),T=a?m:os(v,m,d,160,0.0001);return i.set(A.t,T),p=T,{t:A.t,v:T}});return e=i,t=s,o=c.at(-1).t,n=h.at(-1).v,h}}function Rr(e,t,o=100){let n=Math.max(1,...t);if(!Number.isFinite(e)||e<=0)return n;if(n>=e)return n;return e+(n-e)*(1-0.94**(Math.max(0,o)/100))}function Kt(e,t="series"){let o=e[t];if(!o||!Array.isArray(o.v))return[];let n=t==="seriesWide"?1e4:t==="seriesLong"?1000:250,c=o.step>0?o.step:n,s=Array.isArray(o.d)&&o.d.length===o.v.length?o.d:null;return o.v.map((a,d)=>({t:o.t0+(s?s[d]:d*c),v:a}))}function Xo(e){let t=Array.isArray(e)?e:[],o=(i)=>i.toFixed(1);if(t.length===0)return"";if(t.length===1)return`M ${o(t[0].x)},${o(t[0].y)}`;let n=t.length,c=[],s=[];for(let i=0;i<n-1;i+=1)c[i]=t[i+1].x-t[i].x,s[i]=(t[i+1].y-t[i].y)/c[i];let a=Array(n);a[0]=s[0],a[n-1]=s[n-2];for(let i=1;i<n-1;i+=1)a[i]=s[i-1]*s[i]<=0?0:(s[i-1]+s[i])/2;for(let i=0;i<n-1;i+=1)if(s[i]===0)a[i]=0,a[i+1]=0;else{let p=a[i]/s[i],h=a[i+1]/s[i],A=p*p+h*h;if(A>9){let m=3/Math.sqrt(A);a[i]=m*p*s[i],a[i+1]=m*h*s[i]}}let d=`M ${o(t[0].x)},${o(t[0].y)}`;for(let i=0;i<n-1;i+=1){let p=t[i].x,h=t[i].y,A=t[i+1].x,m=t[i+1].y,v=p+c[i]/3,T=h+a[i]*c[i]/3,X=A-c[i]/3,C=m-a[i+1]*c[i]/3;d+=` C ${o(v)},${o(T)} ${o(X)},${o(C)} ${o(A)},${o(m)}`}return d}function vr(e,t,o,n){return e||o-t>=n}var g=(e,t,o)=>{let n=document.createElement(e);if(t)n.className=t;if(o!==void 0)n.textContent=o;return n};var yr=`.totals-grid {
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
`;var kr=[{key:"input",label:"In",share:"prompt",hint:"prompt tokens OpenCode had to send fresh, subagents included, and their share of the prompt"},{key:"output",label:"Out",share:"generated",hint:"tokens written in the answers, subagents included, and their share of the generated tokens"},{key:"reasoning",label:"Think",share:"generated",hint:"reasoning tokens, billed as output"},{key:"generated",label:"Total out",hint:"output + thinking: every token the models generated, subagents included"},{key:"cacheRead",label:"Cache",hint:"prompt tokens served from the cache instead of being sent again"},{key:"cacheHitRate",label:"Cache hit",hint:"share of the prompt that came from the cache"},{key:"ttft",label:"TTFT",hint:"time from a step starting to its first streamed token",top:!0},{key:"consumed",label:"Consumed",hint:"every token the models processed in this session and its subagents: prompt (fresh + cached) plus generated",top:!0}],zi={streaming:"streaming",tool:"tool","waiting-permission":"waiting","waiting-question":"waiting",failed:"error",idle:"idle"},ns=(e)=>zi[e]??"idle";function Fo(e){let t=e.getRootNode();(t.head??t).append(g("style","",yr));let o=new Map;e.textContent="";for(let n of kr){let c=g("div",["cell",n.top?"cell-top":""].filter(Boolean).join(" ")),s=g("span","cell-label",n.label),a=g("span","cell-value","0"),d=g("i","cell-share","");a.append(d),c.append(s,a),c.title=n.hint,e.append(c),o.set(n.key,{value:a,share:d})}return o}function ro(e,t){let o=t.totals??{},n=o.prompt||0,c=o.generated||0;for(let s of kr){let a=e.get(s.key);if(!a)continue;if(!t.totals){a.value.firstChild.textContent="—",a.share.textContent="";continue}let d=o[s.key]??0;if(s.key==="ttft"){a.value.firstChild.textContent=t.live?.ttftMs>0?At(t.live.ttftMs):"—",a.share.textContent="";continue}if(s.key==="cacheHitRate"){a.value.firstChild.textContent=n>0?lt(d,2):"—",a.share.textContent="";continue}if(a.value.firstChild.textContent=oe(d),s.key==="cacheRead"){a.share.textContent=o.cacheWrite>0?`write ${oe(o.cacheWrite)}`:"";continue}let i=s.share==="prompt"?n:s.share==="generated"?c:0;a.share.textContent=i>0?lt(d/i,1):""}}var Mr=`/* One motion rule: whatever appears, leaves or changes eases at this speed. */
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
`;var jt={zh:{unit:"tok/s",now:"当前",toolRunning:"工具执行中",runningTool:"运行",compactingNow:"正在整理上下文",waitingPermission:"等授权",waitingQuestion:"等回答",connecting:"连接中",reconnecting:"重连中",noService:"需在 设置 → 扩展 里允许本地服务",noAccess:"需在 设置 → 扩展 里允许 Gauge 读取会话",unreachable:"连不上服务端事件流",measured:"实测",estimated:"估计",noReasoning:"无推理数据",lastReply:"上轮",lastStep:"上一步",engineSpeed:"引擎速度",tooShort:"时长不足，无法测速",ended:"已结束",failed:"上轮失败",sessionTotals:"会话用量",facts:"引擎与设备",took:"用时",mostly:"主要是",totalMemory:"总内存",askYou:"等你",read:"读取提示",wait:"等待",write:"生成",tool:"工具",speed:"平均速度",firstWord:"首字",reading:"读取提示",compacting:"正在整理上下文",noReplyYet:"尚无回复",render:"渲染",queued:"排队",left:"剩余",model:"模型",cost:"已计费",tokens:"tokens",listValue:"按表价计",noPrice:"无公开价格",unpricedSteps:"无公开价格",olderNotPriced:"更早的步骤未计价",cacheHit:"缓存命中",clock30:"30秒",clock5:"5分钟",clock60:"1小时",clockAria:"生成速度时间轴，点按切换窗口",step:"单步",total:"累计",tree:"子代理",subagent:"子代理",engineHolds:"引擎载有",thisModel:"当前模型",ago:"前",memory:"内存",swap:"交换",pressure:"压力",normal:"正常",warning:"警告",critical:"严重"},en:{unit:"tok/s",now:"now",toolRunning:"running tool",runningTool:"Running",compactingNow:"Compacting",waitingPermission:"waiting for permission",waitingQuestion:"waiting for answer",connecting:"connecting",reconnecting:"reconnecting",noService:"Allow the local service in Settings → Extensions",noAccess:"Allow Gauge to read your sessions in Settings → Extensions",unreachable:"cannot reach the server stream",measured:"measured",estimated:"estimated",noReasoning:"no reasoning data",lastReply:"Last reply",lastStep:"Last step",engineSpeed:"Engine speed",tooShort:"too short to rate",ended:"ended",failed:"last turn failed",sessionTotals:"Session totals",facts:"Engine & machine",took:"Took",mostly:"Mostly",totalMemory:"Total",askYou:"waiting on you",read:"reading",wait:"waiting",write:"writing",tool:"tools",speed:"Average",firstWord:"First word",reading:"reading prompt",compacting:"compacting",noReplyYet:"no reply yet",render:"render",queued:"queued",left:"left",model:"Model",cost:"Billed",tokens:"tokens",listValue:"At list price",noPrice:"no published price",unpricedSteps:"with no published price",olderNotPriced:"older steps not priced",cacheHit:"Cache hit",clock30:"30s",clock5:"5m",clock60:"1h",clockAria:"Generation clock. Tap to change the window",step:"step",total:"total",tree:"Subagents",subagent:"subagent",engineHolds:"Engine holds",thisModel:"this model",ago:"ago",memory:"Memory",swap:"Swap",pressure:"Pressure",normal:"normal",warning:"warning",critical:"critical"}};function Vo(e,t=jt.en){if(!e||e.state==="open")return"";if(e.state==="retrying")return t.reconnecting;return e.state==="off"?t.unreachable:t.connecting}var Xe=window.matchMedia("(prefers-reduced-motion: reduce)");function io(e,t){return e?.state==="saved"&&e.endedAt>0&&t-e.endedAt>=60000?e.endedAt:null}function Bo(e,t,o,n,c){let s=[];for(let[d,i]of t??[]){if(i<=o||d>=n)continue;let p=(h)=>((h-o)*c/(n-o)).toFixed(1);s.push(`M${p(Math.max(o,d))},2H${p(Math.min(n,i))}`)}let a=s.join(" ");if(e.getAttribute("d")!==a)e.setAttribute("d",a)}function Cr(e,t){let o=e.querySelector("svg"),n=o.querySelector(".spark-line"),c=o.querySelector(".spark-area"),s=o.querySelector(".prompt-marks"),a=e.querySelector(".win"),d=Ho(),i=[30,300,3600],p=i[0],h=null,A=[],m=1,v=0,T=0,X=null,C;function ne(D,he=!1){if(!h||e.disabled)return;let _=!Xe.matches&&X===null,se=h.status==="streaming"&&p===30?30:200;if(!he&&(!_||D-T<se))return;let z=_?Math.min(1500,Math.max(0,D-v)):0,te=p*1000,Q=A.at(-1)?.t,re=Xe.matches&&Q&&h.generatedAt-Q<te?Q:h.generatedAt,R=X??re+z,E=R-te,k=Math.max(1,o.clientWidth),ie=18;o.setAttribute("viewBox",`0 0 ${k} ${ie}`),Bo(s,h.gauge?.bands,E,R,k);let Z=A.filter((M)=>M.t>=E&&M.t<=R),me=Math.max(1,...Z.map((M)=>M.v));m=_?Rr(m,[me],Math.min(200,D-T)):me,T=D;let G=d(Z.map((M)=>({t:M.t,v:M.v/m})),D,!_),ye=!Z.some((M)=>M.v>0);e.toggleAttribute("data-resting",ye);let V=`M0,17 H${k}`,Ce="";if(!ye){let M=G.map((be)=>({x:(be.t-E)*k/te,y:17-16*be.v}));if(Z.at(-1).v===0)M.at(-1).y=17;V=Xo(M),Ce=`${V} L${M.at(-1).x.toFixed(1)},18 L${M[0].x.toFixed(1)},18 Z`}if(n.getAttribute("d")!==V)n.setAttribute("d",V);if(c.getAttribute("d")!==Ce)c.setAttribute("d",Ce)}function W(D,he){let _=performance.now();if(h!==D)v=_;h=D,C=he,X=D?io(D.recording,D.generatedAt):null;let se=p===3600&&D?.seriesWide?.v?.length?"seriesWide":p>30?"seriesLong":"series";A=D?Kt(D,D[se]?.v?.length?se:"series"):[];let z=p===30?C.clock30:p===300?C.clock5:C.clock60;a.textContent=X===null?z:`${z} · ${C.ended}`,e.setAttribute("aria-label",`${C.clockAria}: ${a.textContent}`),e.title=X===null?a.textContent:`${a.textContent} · ${new Date(X).toLocaleString()}`,ne(_,!0)}function U(){p=i[0],m=1,h=null,d([],0);for(let D of[n,c,s])D.removeAttribute("d")}return e.addEventListener("click",()=>{p=i[(i.indexOf(p)+1)%i.length],m=1,d([],0),W(h,C),t?.()}),{update:W,paint:ne,reset:U,get seconds(){return p}}}var Ir=24;function Ur(e){let t=Number(e?.total)||0,o=Number(e?.cache)||0,n=Number(e?.processed)||0,c=Number(e?.timeMs)||0,s=t-o;if(!(s>0))return{share:1,leftMs:null};let a=Math.min(s,Math.max(0,n-o)),d=a/s,i=a>0&&c>0&&d<1?(s-a)*c/a:null;return{share:d,leftMs:i}}var wr=(e,t)=>t?`${e} · ${t}`:e,Yi=(e)=>e.length>Ir?`${e.slice(0,Ir-1)}…`:e;function ss(e,t){if(!e)return null;let o=Bt(e.ms);if(e.kind==="compaction")return wr(t.compactingNow,o);if(e.kind==="tool"){let n=typeof e.name==="string"&&e.name?Yi(e.name):"";return wr(n?`${t.runningTool} ${n}`:t.toolRunning,o)}return null}var Nr=(e)=>{let t=e.trim();if(!t)return"";let n=(t.split(":")[0]??"").toLowerCase();return n.endsWith("-gguf")?n.slice(0,-5):n},Lr=(e,t)=>{let o=Nr(e),n=Nr(t);if(!o||!n)return!1;if(o===n)return!0;return o.endsWith(`/${n}`)||n.endsWith(`/${o}`)};var ao=["read","wait","write","tool"],bt=(e,t)=>t==="read"?e.readMs:t==="wait"?e.waitMs:t==="write"?e.writeMs:e.toolMs,$r=(e)=>{let t=null;for(let o of ao)if(bt(e,o)>0&&(t===null||bt(e,o)>bt(e,t)))t=o;return t},Pr=(e)=>{let t=e;if(!t||typeof t!=="object")return null;if(![t.totalMs,t.readMs,t.waitMs,t.writeMs,t.toolMs].every((c)=>typeof c==="number"&&Number.isFinite(c)&&c>=0))return null;let n=t;if(n.totalMs<=0||Math.abs(n.readMs+n.waitMs+n.writeMs+n.toolMs-n.totalMs)>1)return null;return n};var Ve="—",zt=(e)=>Number.isFinite(e)?e===0?"0":e.toFixed(e>=100?0:1):Ve,rs=(e)=>Number.isFinite(e)?`${(e/1073741824).toFixed(1)} GiB`:Ve,lo=(e)=>`${100*Math.max(0,Math.min(1,e||0))}%`,qt=(e)=>{if(!Number.isFinite(e))return Ve;let t=Math.round(e/1000);if(t<60)return`${e<1e4?(e/1000).toFixed(1):t}s`;if(t<3600)return`${Math.floor(t/60)}m${t%60?` ${t%60}s`:""}`;return`${Math.floor(t/3600)}h ${Math.floor(t%3600/60)}m`},Ee=(e,t)=>{if(e.textContent!==t)e.textContent=t};function Dr(e,{onWindow:t,totals:o=!1,expandedClock:n}={}){let c=e.attachShadow({mode:"open"}),s=g("div");s.id="root",s.innerHTML=`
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
    <div class="rows" id="facts" role="group"></div>`,c.append(g("style","",Mr),s);let a=(S)=>s.querySelector(S),d=a(".hero"),i=a(".dot"),p=a(".value"),h=a(".unit"),A=a(".cap"),m=a(".state"),v=a(".notice"),T=a(".notice-slot"),X=a(".band"),C=a(".rule"),ne=a(".rule .fill"),W=a(".sparkrow"),U=Cr(W,t),D=a(".rows"),he=new Map,_=jt.en,se=!1,z=null,te=!0,Q=null,re="",R="",E=null,k=null,ie=null,Z=null,me=null,G=null,ye=0,V=null,Ce=!1,M=null,be=()=>!te&&!document.hidden&&!Xe.matches;function ce(){let S=Q?.gauge?.mac,B=S?.pressure==="warning"||S?.pressure==="critical",P=0;d.setAttribute("aria-expanded",String(se));for(let[H,J]of he){let de=se;if(H==="memory")de=Q?.gauge?.macSupported!==!1&&(se||B);if(H==="tree")de=se&&Q?.subagents?.running>0;if(!de&&z===H)z=null;let De=de&&z===H;if(J.row.hidden=!de,J.row.inert=!de,de)J.row.style.setProperty("--row-delay",`${Math.min(P++,3)*40}ms`);J.row.classList.toggle("open",De),J.button.setAttribute("aria-expanded",String(De)),J.detail.inert=!De}}d.addEventListener("click",()=>{if(se=!se,!se)z=null;ce()});function ee(S){let B=g("div","row");B.dataset.fact=S,B.innerHTML=`<button type="button" class="line" aria-expanded="false" aria-controls="detail-${S}">
      <span class="k"></span><span class="v"></span></button><div class="det"><div class="in" id="detail-${S}"></div></div>`;let P=B.querySelector("button"),H={row:B,button:P,label:B.querySelector(".k"),value:B.querySelector(".v"),detail:B.querySelector(".in")};return P.addEventListener("click",()=>{z=z===S?null:S,ce()}),he.set(S,H),D.append(B),H}function F(S){let B=g("div","item"),P=g("span","k"),H=g("span","v");return B.append(P,H),S.append(B),(J,de,De=!1)=>{B.hidden=De,Ee(P,_[J]),Ee(H,de)}}function Oe(S,B){let P=g("div","meters"),H=Array.from({length:B},()=>{let J=g("div","meter"),de=g("i","fill");return J.append(de),P.append(J),de});return S.append(P),H}let Pe=ee("reply"),Qe=ee("tree"),Ie=ee("model"),O=ee("memory"),Y=g("div","segs"),ke=g("div","sub"),xe=ao.map((S)=>g("i",`seg ${S}`));Y.append(...xe),Pe.detail.append(Y,ke);let Be=F(Pe.detail),_t=F(Pe.detail),Mt=F(Pe.detail),we=F(Pe.detail),Et=F(Ie.detail),cn=F(Ie.detail),Dt=F(Ie.detail),[Eo,ho]=Oe(Ie.detail,2),r=F(Ie.detail),u=g("div","sub id");Ie.detail.append(u);let b=o?g("div","totals-grid"):null;if(b)b.setAttribute("role","group"),D.after(b);let x=b&&Fo(b),[K]=Oe(O.detail,1),j=F(O.detail),ae=F(O.detail),ht=F(O.detail),Me="";function Ei(S){let B=S?.gauge,P=B?.lastTurn,H=Pr(P?.split),J=Boolean(S?.turn?.active||S?.status==="streaming"||S?.status==="tool"),de=P?.askMs>=1000?P.askMs:0,De=H?$r(H):null,mt=de>0&&(!De||de>bt(H,De));Ee(Pe.label,_.took),Ee(Pe.value,H?qt(H.totalMs+(mt?de:0)):Ve);let We=ao.filter((Ge)=>H&&bt(H,Ge)>=50).map((Ge)=>`${qt(bt(H,Ge))} ${_[Ge]}`);if(de)We.push(`${qt(de)} ${_.askYou}`);if(Ee(ke,We.join(" · ")),Y.hidden=!H,xe.forEach((Ge,pn)=>{Ge.style.width=lo(H?bt(H,ao[pn])/H.totalMs:0)}),!J&&P?.endedAt&&P.endedAt!==M&&Ce&&be())Z?.cancel(),Z=Y.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});M=P?.endedAt,Ce=J,Be("mostly",mt?_.askYou:De?_[De]:Ve);let Ke=P?.tokensPerSecond;_t("speed",Number.isFinite(Ke)?`${zt(Ke)} ${_.unit} · ${P.source==="estimate"?_.estimated:_.measured}`:Ve),Mt("firstWord",qt(J?S.live?.ttftMs:P?.ttftMs??S?.live?.ttftMs));let St=B?.engineTps;we("engineSpeed",`${zt(St)} ${_.unit}`,!(St>0));let Tt=B?.chatModel,je=B?.model,Ze=S?.cost;Ee(Ie.label,_.model),Ee(Ie.value,Tt?.name||Ve),Ee(u,Tt?.id||"");let Ct=[Tt&&je&&Lr(Tt.id,je.id)?_.thisModel:je?.name,je?.quant].filter(Boolean).join(" · ");Ie.button.title=[Tt?.id,je&&`${_.engineHolds}: ${Ct}`].filter(Boolean).join(" · "),r("engineHolds",Ct||Ve),Et("cost",ze(Ze?.billed?.total));let et=Ze?.mode==="api"&&Number.isFinite(Ze.total)&&(Ze.coverage>0||!Ze.lowerBound);cn("listValue",et?`${Ze.lowerBound?"≥ ":""}${ze(Ze.total)}`:S?.totals?.steps?_.noPrice:Ve);let _e=S?.live?.lastStep,st=_e&&_e.total-_e.tokens+_e.cacheRead+_e.cacheWrite,oo=st>0?_e.cacheRead/st:null,Ht=S?.totals?.prompt>0?S.totals.cacheHitRate:null;if(Dt("cacheHit",Ht===null?Ve:`${oo===null?Ve:lt(oo,1)} ${_.step} · ${lt(Ht,1)} ${_.total}`),Eo.style.width=lo(oo),ho.style.width=lo(Ht),b){if(b.hidden=!S?.totals,!b.hidden)ro(x,S)}let Ue=B?.mac;Ee(O.label,_.memory);let mo=["warning","critical"].includes(Ue?.pressure);Ee(O.value,`${rs(Ue?.usedBytes)}${mo?` · ${_[Ue.pressure]}`:""}`),O.row.classList.toggle("warning",Ue?.pressure==="warning"),O.row.classList.toggle("critical",Ue?.pressure==="critical"),j("totalMemory",rs(Ue?.totalBytes)),ae("swap",rs(Ue?.swapUsedBytes)),ht("pressure",_[Ue?.pressure]??Ve),K.style.width=lo(Ue?.totalBytes>0?Ue.usedBytes/Ue.totalBytes:0);let tt=S?.subagents?.active??[];Ee(Qe.label,_.tree),Ee(Qe.value,String(S?.subagents?.running??0));let un=tt.map((Ge,pn)=>[Ge.title||`${_.subagent} ${pn+1}`,`${zt(Ge.tps)} ${_.unit}`,Number.isFinite(Ge.generated)&&`${oe(Ge.generated)} ${_.tokens}`].filter(Boolean).join(" · "));if(S?.subagents?.running>tt.length)un.push(`+${S.subagents.running-tt.length}`);let Cs=JSON.stringify(un);if(Cs!==Me)Me=Cs,Qe.detail.replaceChildren(...un.map((Ge)=>g("div","sub",Ge)));ce()}function dn(S,B,P){return be()?S.animate([{opacity:B},{opacity:P}],{duration:200,easing:"ease-out"}):null}function hi(S,B,P=!1){let H=E;if(!B&&!H&&k)return;if(B&&!P)m.hidden=!1,Ee(m,B),P=m.scrollWidth>m.clientWidth+1;let J=B?P?v:m:null;if(J===v)m.hidden=!0,Ee(m,"");if(v.hidden=J!==v,Ee(v,P?B:""),T.style.height=`${P?v.offsetHeight:0}px`,R===S&&H===J)return;if(R=S,E=J,k?.cancel(),k=null,!J&&H===m&&be())m.setAttribute("aria-hidden","true"),k=dn(m,1,0),k.onfinish=()=>{if(!E)m.hidden=!0,Ee(m,""),k=null};else{if(m.hidden=J!==m,m.removeAttribute("aria-hidden"),J!==m)Ee(m,"");if(J)k=dn(J,0,1)}}function Rs(S){if(V=null,document.hidden)return;if(me!==G)me=be()?os(me,G,Math.min(250,S-ye),140,0.05):G,Ee(p,zt(me));if(ye=S,U.paint(S),be()&&(me!==G||!W.disabled&&ys()))V=requestAnimationFrame(Rs)}let vs=0,ys=()=>performance.now()<vs;function Gt(S,B=""){Q=S,re=B;let P=S?.status,H=S?.gauge,J=S?.live?.lastStep,de=P==="streaming",De=P==="idle",mt=P?.startsWith("waiting-"),We=!mt&&H?.prompt?.total>0?H.prompt:null,Ke=De&&!We?H?.render:null,St=S?.doing??null,Tt=!mt&&St?.kind==="compaction",je=We?Ur(We):null,Ze=H?.engineTps??J?.tps,to=Vo(S?.stream,_);if(G=null,!to&&Number.isFinite(S?.live?.tps))G=de?Math.max(0,S.live.tps):0;if(!be()||me===null||G===null||We&&G===0)me=G;Ee(p,zt(me)),Ee(h,_.unit),h.hidden=G===null,p.classList.toggle("stale",!de||!(G>0));let Ct=G===null?"":_.now;if(A.textContent!==Ct)Ee(A,Ct),A.hidden=!Ct,ie?.cancel(),ie=Ct?dn(A,0,1):null;i.className=`dot ${to||mt||P==="failed"?"wait":de||P==="tool"||Tt||St?.kind==="tool"?"live":"idle"}`;let et=P,_e="",st=null;if(!S)et="notice",_e=B||_.connecting;else if(to&&!We&&!Ke)et="connection",_e=to;else if(mt)_e=P==="waiting-question"?_.waitingQuestion:_.waitingPermission;else if(Tt)et="compaction",_e=ss(St,_),st=je?je.share:null;else if(We){if(et=We.kind,st=je.share,_e=`${et==="compaction"?_.compacting:_.reading} ${lt(st)}`,je.leftMs!==null)_e+=` · ${qt(je.leftMs)} ${_.left}`}else if(St?.kind==="tool")et="tool",_e=ss(St,_);else if(P==="tool")_e=_.toolRunning;else if(P==="failed")_e=_.failed;else if(Ke){et="render";let tt=Ke.step;if(tt?.max>0)st=tt.value/tt.max;_e=[tt?`${_.render} ${tt.value} / ${tt.max}`:_.render,Ke.state!=="queued"&&Ke.startedAt&&qt(S.generatedAt-Ke.startedAt),Ke.queued>0&&`${Ke.queued} ${_.queued}`].filter(Boolean).join(" · ")}else if(Number.isFinite(Ze)){if(!n?.open)_e=`${_.lastStep} ${zt(Ze)} ${_.unit}`}else if(De)if(J)_e=_.tooShort;else _e=H?.lastTurn||S.totals?.steps?_.lastReply:_.noReplyYet;hi(et,_e,Boolean(B));let oo=S&&(S.series?.v?.length||J||H?.lastTurn||de),Ht=st!==null&&!(We&&G>0),Ue=Ht?"progress":oo&&!mt&&!n?.open?"curve":"none";if(X.dataset.view=Ue,W.disabled=Ue!=="curve",W.classList.toggle("tight",W.disabled),C.hidden=!Ht,ne.style.width=lo(st),U.update(S,_),Ei(S),S&&te)s.getBoundingClientRect(),s.removeAttribute("data-still"),te=!1;let mo=S?.recording;if(vs=S?.series?.v?.length&&!(mo?.state==="saved"&&S.generatedAt-mo.endedAt>=60000)?performance.now()+1500:0,V===null&&be()&&(G!==me||!W.disabled&&ys()))ye=performance.now(),V=requestAnimationFrame(Rs)}function ks(){if(V!==null)cancelAnimationFrame(V);V=null,te=!0,s.setAttribute("data-still","");for(let S of[k,ie,Z])S?.cancel();k=ie=Z=null,z=E=M=G=me=null,R="",se=Ce=!1,U.reset(),Gt(null)}function mi(S){_=S.locale?.toLowerCase().startsWith("zh")?jt.zh:jt.en,e.lang=_===jt.zh?"zh":"en",e.dataset.pointer=S.device?.pointer??"",d.title=_.facts,D.setAttribute("aria-label",_.facts),b?.setAttribute("aria-label",_.sessionTotals),Gt(Q,re)}Xe.addEventListener("change",()=>{if(Xe.matches){for(let S of[k,ie,Z])S?.cancel();k=null,m.hidden=E!==m}Gt(Q,re)});let Ms=-1;return new ResizeObserver(()=>{if(e.clientWidth===Ms)return;Ms=e.clientWidth,requestAnimationFrame(()=>Gt(Q,re))}).observe(e),n?.addEventListener("toggle",()=>Gt(Q,re)),ks(),{render:Gt,reset:ks,configure:mi,get seconds(){return U.seconds}}}var ft=Vn(),ds=document.querySelector("#root");if(!ds)throw Error("Missing #root");var Gr=250,Je=null,ei="",Zo=null,en=!1,us=!1,Pt=null,nn=null,l=null,w=null,gs=new Map,ti=0,ps=[],fs=-1,As=!1,Fe="",vt=null,kt=60000,Ji=3600000,Hr=1.18,Xr=170,oi=200,_s=2,Es=0,Lt=()=>Number(window.__zoomResetMs)||60000,$e=kt,dt=kt,Wo=!1,is=0,Fr=20,Ot=0,ot=0,ut=0,Ko=!1,jo=0,qe=0,ve=null,xt=null,Zt=null,uo="session",sn="",nt=!1,as=0,$t="",Ye=null,co=null,zo=null,qo="",Yo=0,Jo=0,Yt=null,Vr=0,po=[],Qt=0,Jt=[],Le=null,tn=null,Br=-1/0,ni=0,hs=0,Qi=Ho();function bs(e){return io(e.recording,e.generatedAt)??(e.generatedAt||Date.now())+Math.min(1500,performance.now()-ti)}var ms={streaming:"generating",idle:"idle",tool:"running a tool","waiting-permission":"waiting for permission","waiting-question":"waiting for answer",failed:"last turn failed"};function Zi(){Pt=g("div","notice"),ds.append(Pt);let e=g("div","meter");return e.innerHTML=`
    <div class="current-model"></div>
    <div class="gauge-face"></div>
    <details class="rail-section live" data-default-open>
      <summary>Output history<span class="block-meta status-label"></span></summary>
      <div class="block">
        <span class="tps-sub"></span>
        <span class="speed-last last-line"><span class="last-rate"></span><span class="last-rest"></span></span>
        <div class="chart-wrap"><svg class="chart" data-chart="live" aria-hidden="true"></svg></div>
        <div class="axis"><span class="axis-from">60 s ago</span><span class="axis-peak"></span><span class="axis-to">now</span></div>
      </div>
    </details>

    <details class="rail-section session-details" data-default-open>
      <summary>Session details<span class="block-meta session-count"></span></summary>
      <div class="block">
        <div class="totals-grid" role="group" aria-label="Session totals"></div>
        <div class="block-head" title="Every step since the session started, subagents included"><span class="block-meta totals-source"></span><button type="button" class="chip subs-toggle" hidden></button></div>
      </div>
      <div class="block subagents" hidden>
        <div class="block-head" title="Each subagent still working, with its own rate; the headline adds them up"><span>Subagents</span><span class="block-meta subs-meta"></span></div>
        <div class="subs-list"></div>
      </div>
      <section class="block subs-detail" hidden>
        <div class="block-head" title="Every subagent session in this tree"><span>Subagent sessions</span><span class="block-meta subs-detail-meta"></span></div>
        <div class="subs-detail-list"></div>
      </section>
    </details>

    <details class="rail-section steps" data-default-open>
      <summary>Step history<span class="block-meta steps-count"></span></summary>
      <div class="block">
        <div class="block-head"><span class="block-meta">Per step · linear/log</span><span class="block-meta"><span class="steps-avg"></span> <span class="steps-peak"></span></span></div>
        <div class="chart-wrap"><svg class="chart" data-chart="steps" aria-hidden="true"></svg></div>
        <div class="steps-axis" hidden><span class="steps-start"></span><span class="steps-now"></span><span class="steps-hover" hidden></span></div>
        <div class="legend" hidden><span><i class="swatch main"></i>session</span><span><i class="swatch sub"></i>subagent</span></div>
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

    <div class="foot">
      <span class="foot-text">reading OpenCode usage</span>
      <span class="foot-actions">
        <button type="button" class="chip foot-copy" title="this session's numbers as a markdown table">copy stats</button>
        <button type="button" class="chip foot-ceiling" title="the chart's ceiling: the whole tree, or this turn">tree peak</button>
      </span>
      <span class="foot-clock"></span>
    </div>
  `,ds.append(e),{app:e,model:e.querySelector(".current-model"),face:Dr(e.querySelector(".gauge-face"),{expandedClock:e.querySelector(".live")}),output:e.querySelector(".live"),history:e.querySelector(".steps"),sessionCount:e.querySelector(".session-count"),costSummary:e.querySelector(".cost-summary"),statusLabel:e.querySelector(".status-label"),tpsSub:e.querySelector(".tps-sub"),lastRate:e.querySelector(".last-rate"),lastRest:e.querySelector(".last-rest"),live:e.querySelector('[data-chart="live"]'),peak:e.querySelector(".axis-peak"),axisFrom:e.querySelector(".axis-from"),axisTo:e.querySelector(".axis-to"),grid:e.querySelector(".totals-grid"),source:e.querySelector(".totals-source"),costTotal:e.querySelector(".cost-total"),costTurn:e.querySelector(".cost-turn"),costModel:e.querySelector(".cost-model"),costRate:e.querySelector(".cost-rate"),costRates:e.querySelector(".cost-rates"),priceNote:e.querySelector(".price-note"),customRates:e.querySelector(".custom-rates"),costBilled:e.querySelector(".cost-billed"),budgetChip:e.querySelector(".budget-chip"),budgetForm:e.querySelector(".budget-form"),footClock:e.querySelector(".foot-clock"),subsBlock:e.querySelector(".subagents"),subsMeta:e.querySelector(".subs-meta"),subsList:e.querySelector(".subs-list"),models:e.querySelector(".models"),modelsMeta:e.querySelector(".models-meta"),modelsList:e.querySelector(".models-list"),subsToggle:e.querySelector(".subs-toggle"),subsDetail:e.querySelector(".subs-detail"),subsDetailMeta:e.querySelector(".subs-detail-meta"),subsDetailList:e.querySelector(".subs-detail-list"),legend:e.querySelector(".legend"),stepsChart:e.querySelector('[data-chart="steps"]'),stepsCount:e.querySelector(".steps-count"),stepsAvg:e.querySelector(".steps-avg"),stepsPeak:e.querySelector(".steps-peak"),stepsAxis:e.querySelector(".steps-axis"),stepsStart:e.querySelector(".steps-start"),stepsNow:e.querySelector(".steps-now"),stepsHover:e.querySelector(".steps-hover"),foot:e.querySelector(".foot-text"),footCopy:e.querySelector(".foot-copy"),footCeiling:e.querySelector(".foot-ceiling")}}function eo(e){return`$${(Number(e)||0).toFixed(4)}`}function si(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"";let o=new Date(t);return[o.getHours(),o.getMinutes(),o.getSeconds()].map((n)=>String(n).padStart(2,"0")).join(":")}var ea=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function on(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"";let o=new Date(t);return`${o.getDate()} ${ea[o.getMonth()]} ${si(t)}`}function ri(){let e=new Date;return`${e.toLocaleDateString(void 0,{day:"numeric",month:"short",weekday:"short"})} · ${e.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit",second:"2-digit"})}`}function Wr(e){let t=Number(e)||0;if(!t)return"$0";if(t<0.01)return`$${t.toFixed(4)}`;return`$${t<1?t.toFixed(2):t.toFixed(1)}`}function ge(e){let t=Number(e)||0;if(!t)return"$0";if(t<0.001)return`$${t.toFixed(4)}`;if(t<0.01)return`$${t.toFixed(3)}`;return`$${t.toFixed(2)}`}function ls(e,t,o={}){let n=g("div","rate-row");if(o.tier)n.dataset.tier=o.tier,n.dataset.active=o.active?"true":"false";return n.append(g("span","rate-name",e),g("span","rate-num",ge(t.input)),g("span","rate-num",ge(t.output)),g("span","rate-num",ge(t.cacheRead)),g("span","rate-num",ge(t.cacheWrite))),n}function Kr(){let e=g("div","rate-row rate-head");return e.append(g("span","rate-name","rates / 1M"),g("span","rate-num","in"),g("span","rate-num","out"),g("span","rate-num","read"),g("span","rate-num","write")),e}function jr(e,t){let o=g("div","rate-source"),n=[t??"published"];if(e.rates?.checkedAt)n.push(e.rates.checkedAt);let c=Array.isArray(e.models)?e.models:null;if(c&&c.length>1)n.push(`+${c.length-1} model${c.length===2?"":"s"}`);if(o.textContent=n.join(" · "),e.drift)o.append(g("span","rate-flag"," price drift"));return o}function ii(e){let t=Date.parse(`${e.rates?.checkedAt??""}T00:00:00Z`);if(!Number.isFinite(t))return"";let o=Math.floor((Date.now()-t)/86400000);return o>30?`, ${o} days old`:""}function ta(e,t){let o=[];if(t)o.push(t);if(e.rates?.checkedAt)o.push(`snapshot ${e.rates.checkedAt}${ii(e)}`);if(e.rates?.match)o.push(`matched by ${e.rates.match}`);if(e.rates?.tier)o.push(`above ${oe(e.rates.tier.minContext)} tokens the context tier applies`);if(e.drift)o.push(`API value $${e.total.toFixed(4)} against $${(e.billed?.total??0).toFixed(4)} recorded (${(e.drift.relative*100).toFixed(1)}%)`);let n=Array.isArray(e.models)?e.models:null;if(n&&n.length>1)o.push(`this total covers ${n.map((c)=>`${c.name??c.model} ${ze(c.apiValue)}`).join(", ")}`);return o.join(" · ")}function ai(e){let t=e.cost??{},o=e.turn??{},n=t.mode==="api",c=typeof t.total==="number",s=t.lowerBound?"≥ ":"",a=t.models?.length?"published":t.rates?.source??null,d=n?ze:eo;l.costBilled.textContent=typeof t.billed?.total==="number"?ze(t.billed.total):"—";let i=t.unpriced?.map((U)=>U.model||U.provider||"unknown model")??[];l.priceNote.textContent=i.length?`no published price · ${i.join(", ")}`:"",l.priceNote.hidden=!i.length;let p=t.customRates;l.customRates.textContent=p?`Manual comparison / 1M · in ${ge(p.input)} · out ${ge(p.output)} · read ${ge(p.cacheRead)} · write ${ge(p.cacheWrite)}`:"",l.customRates.hidden=!p,l.costTotal.textContent=n&&c?`${s}${d(t.total)}`:"—",l.costTotal.title=n?c?[`API value at ${a??"published"} rates`,`billed ${ze(t.billed?.total??0)}`,t.lowerBound?`${Math.round((t.coverage??0)*100)}% of these tokens have a published rate, so this is a lower bound${Array.isArray(t.unpriced)&&t.unpriced.length?` · no rate for ${t.unpriced.slice(0,3).map((U)=>U.model??U.provider??"an unknown model").join(", ")}${t.unpriced.length>3?` and ${t.unpriced.length-3} more`:""}`:""}`:"",t.drift?"the rate table disagrees with the recorded cost; open the rates line for both numbers":""].filter(Boolean).join(" · "):`no step has a published rate; billed ${ze(t.billed?.total??0)}`:t.tariff?"OpenCode’s recorded cost; the active side of the rate table is what the provider charges":"this session and its subagents, as OpenCode recorded it",l.costTurn.textContent=typeof t.lastTurn==="number"?`${t.turnLowerBound?"≥ ":""}${d(t.lastTurn)}`:"—",l.costTurn.title=(e.subagents?.loading??0)>0||(e.subagents?.partial??0)>0||e.historyPartial?"history is partial; the last turn can grow":o.steps>0?`${o.steps} step${o.steps===1?"":"s"} · ${oe(o.tokens)} generated tokens${n?" · API value, not the bill":""}`:"",l.costModel.textContent=t.rates?.name||Fe||t.rates?.model||"—",l.costModel.title=t.rates?`${t.rates.provider}/${t.rates.model}${t.rates.source?` · ${t.rates.source}`:""}`:Fe||"";let h=typeof t.perMillion==="number"?`${Wr(t.perMillion)} / 1M`:"—";l.costRate.textContent=t.lowerBound&&typeof t.perMillion==="number"?`~${h}`:h,l.costRate.title=n?`API value divided by ${t.lowerBound?"the tokens that have a published rate":"the tokens in the priced steps"} · billed ${Wr(t.billed?.perMillion??0)} / 1M${e.stepsKnown&&e.steps?.length&&e.stepsKnown>e.steps.length?` · the record holds ${oe(e.stepsKnown)} steps, ${oe(e.steps.length)} kept`:""}`:"effective: this session’s cost divided by every token it processed";let A=!t.rates||!Fe||t.rates.model===Fe,m=Boolean(n&&t.rates&&t.rates.match!=="recovered"),v=t.tariff&&(m||A)&&(!Fe||t.tariff.model===Fe)?t.tariff:null,T=t.rates&&(m||A)?t.rates:null,X=e.stepsKnown??e.totals?.steps??0,C=(e.totals?.consumed??0)>0;if(!n){oa(t,T,v);return}if(X===0&&!C){let U=g("div","rate-source");U.textContent="waiting for the first step",l.costRates.replaceChildren(U),l.costRates.title="no step has finished yet; the first one brings this session’s rates";return}if(!T&&!v){let U=g("div","rate-source");U.textContent=i.length?"":"no published price",l.costRates.replaceChildren(U),l.costRates.title="this model has no published rate, and the meter does not guess one from a neighbour";return}if(t.priceNote==="free"&&T){let U=g("div","rate-source");U.textContent=`free · in ${ge(0)} · out ${ge(0)} · read ${ge(0)} · write ${ge(0)}`,l.costRates.replaceChildren(U),l.costRates.title=`${T.provider}/${T.model} is published at zero; these tokens would cost nothing at list price`;return}if(v?.tiers){let U=Boolean(v.peak),D=U?v.tiers.peak:v.tiers.offPeak,he=U?v.tiers.offPeak:v.tiers.peak,_=v.source==="recovered"?"billed rates":T?.source??"published card";l.costRates.replaceChildren(Kr(),ls(U?"peak now":"off-peak now",D,{active:!0,tier:U?"peak":"off-peak"}),ls(U?"off-peak":"peak",he,{active:!1,tier:U?"off-peak":"peak"}),jr({...t,rates:T??t.rates},_)),l.costRates.title=`${_} · ${v.provider==="opencode-go"?"OpenCode Go":v.provider} peak: ${v.window}; peak is ${v.multiplier}× off-peak. ${v.holidayYear?`Chinese public holidays are off-peak (${v.holidayYear} calendar${v.holidayStale?"; update it for the current year":""}). `:""}${v.source==="recovered"?"rates recovered from this session’s step costs":"rates from the published price card"}.${T?.checkedAt?` Snapshot ${T.checkedAt}${ii({rates:T})}.`:""}`;return}let ne=T.match==="recovered"?"billed":T.match==="override"?"manual":T.tier?`context >${oe(T.tier.minContext)}`:"list",W=T.tier?.rates?{...T,...T.tier.rates}:T;l.costRates.replaceChildren(Kr(),ls(ne,W),jr(t,T.source)),l.costRates.title=ta(t,T.source)}function oa(e,t,o){if(o?.tiers){let n=Boolean(o.peak),c=n?o.tiers.peak:o.tiers.offPeak,s=n?o.tiers.offPeak:o.tiers.peak,a=(i,p,h,A)=>{let m=g("div","rate-row");return m.dataset.tier=h,m.dataset.active=A?"true":"false",m.append(g("span","rate-name",i),g("span","rate-num",ge(p.input)),g("span","rate-num",ge(p.output)),g("span","rate-num",ge(p.cacheRead))),m},d=g("div","rate-row rate-head");d.append(g("span","rate-name","rates / 1M"),g("span","rate-num","in"),g("span","rate-num","out"),g("span","rate-num","cache")),l.costRates.replaceChildren(d,a(n?"peak now":"off-peak now",c,n?"peak":"off-peak",!0),a(n?"off-peak":"peak",s,n?"off-peak":"peak",!1)),l.costRates.title=`${o.provider==="opencode-go"?"OpenCode Go":o.provider} peak: ${o.window}; peak is ${o.multiplier}× off-peak. ${o.holidayYear?`Chinese public holidays are off-peak (${o.holidayYear} calendar${o.holidayStale?"; update it for the current year":""}). `:""}${o.source==="recovered"?"rates recovered from this session’s step costs":"rates from the published price card"}.`;return}l.costRates.replaceChildren(g("span","tier",t?`model rates / 1M · in ${ge(t.input)} · out ${ge(t.output)} · cache ${ge(t.cacheRead)}`:e.ratesNote==="nonLinear"?"model rates / 1M · multiple rates; no schedule":"model rates / 1M · —")),l.costRates.title=t?`recovered from this session's own step costs for ${t.model}`:e.rates?`the rates recovered so far are for ${e.rates.model}, not the session's current ${Fe}`:e.tariff?`the tariff shown so far is for ${e.tariff.model}, not the session's current ${Fe}`:e.ratesNote==="nonLinear"?"the step costs do not fit one linear price; this provider may charge tiers or a cache-write fee, and the meter has no published schedule for it":e.ratesNote==="noCache"?"no cache-read tokens yet; the fit cannot separate the cache rate":"not enough differently shaped steps to recover the model’s input, output and cache rates"}var Ss="budget",fe={session:null,turn:null},zr=new Set,_o=!0;function Ts(e){return typeof e==="number"&&Number.isFinite(e)&&e>0?e:null}function na(e){return{session:Ts(e?.session),turn:Ts(e?.turn)}}function qr(e){let t=String(e??"").trim().replace(/^\$/,"").trim();if(!t)return{value:null};let o=Number(t);return Ts(o)===null?{error:"a dollar amount above 0, like 5 or 0.50"}:{value:o}}function ln(e){let t=e?.cost??{},o=t.mode==="api"?ze:eo,n=typeof t.total==="number"?t.total:null,c=typeof t.lastTurn==="number"?t.lastTurn:null,s=fe.session!==null&&n!==null&&n>=fe.session,a=fe.turn!==null&&c!==null&&c>=fe.turn;if(l.costTotal.dataset.over=s?"true":"false",l.costTurn.dataset.over=a?"true":"false",s)l.costTotal.title=`${l.costTotal.title} · at or over your ${o(fe.session)} session budget`;if(a)l.costTurn.title=`${l.costTurn.title} · at or over your ${o(fe.turn)} turn budget`;let d=[],i=[];if(fe.session!==null){if(i.push(`session ${n===null?"—":o(n)} of ${o(fe.session)}`),n!==null)d.push(n/fe.session)}if(fe.turn!==null){if(i.push(`turn ${c===null?"—":o(c)} of ${o(fe.turn)}`),c!==null)d.push(c/fe.turn)}let p=l.budgetChip;if(!p.disabled)p.textContent=i.length===0?"set budget":d.length?`budget ${Math.round(Math.max(...d)*100)}%`:"budget set",p.title=i.length?`${i.join(" · ")} · click to change`:"warn when this session or one turn passes a dollar amount";if(p.dataset.over=s||a?"true":"false",!e||!Je)return;let h=[];if(s)h.push([`${Je}|session|${fe.session}`,`this session reached your ${o(fe.session)} budget (${o(n)})`]);if(a)h.push([`${Je}|turn|${e.turn?.startedAt??""}|${fe.turn}`,`this turn reached your ${o(fe.turn)} budget (${o(c)})`]);for(let[A,m]of h){if(zr.has(A))continue;if(zr.add(A),_o)continue;ft.toast({kind:"info",message:`Gauge: ${m}`}).catch((v)=>{console.warn("gauge: the budget toast was refused",v)})}_o=!1}function sa(){let e=l.budgetForm,t={session:fe.session===null?"":String(fe.session),turn:fe.turn===null?"":String(fe.turn)},o=g("div","budget-fields"),n=g("div","budget-actions");e.replaceChildren(o,n);let c=Lo(o,{label:"Session, $",value:t.session,placeholder:"no limit",onChange:(i)=>{t.session=i,c.update({error:void 0})}}),s=Lo(o,{label:"Turn, $",value:t.turn,placeholder:"no limit",onChange:(i)=>{t.turn=i,s.update({error:void 0})}}),a=(i)=>(i.session===null&&i.turn===null?ft.storage.delete(Ss):ft.storage.set(Ss,i)).then(()=>{if(fe=i,_o=!0,li(),w)xs(w);else ln(null)}),d=(i)=>c.update({error:`not saved: ${i?.message??i}`});at(n,{label:"Save",size:"xs",onClick:()=>{let i=qr(t.session),p=qr(t.turn);if(c.update({error:i.error}),s.update({error:p.error}),i.error||p.error)return;a({session:i.value,turn:p.value}).catch(d)}}),at(n,{label:"Clear",size:"xs",variant:"ghost",onClick:()=>a({session:null,turn:null}).catch(d)}),e.hidden=!1,l.budgetChip.setAttribute("aria-expanded","true")}function li(){l.budgetForm.hidden=!0,l.budgetForm.replaceChildren(),l.budgetChip.setAttribute("aria-expanded","false")}var fo=null,Yr="";function ra(e,t,o,n){let c=`${Math.round(t)}x${Math.round(o)}`;if(Yr===c&&fo)return fo;Yr=c;let s=[0.25,0.5,0.75].map((d)=>`<line data-n="time-${d}" x1="${(t*d).toFixed(1)}" y1="${n}" x2="${(t*d).toFixed(1)}" y2="${(o-n).toFixed(1)}" stroke="var(--oc-border)" stroke-width="1" opacity="0.5" data-role="time-grid" />`).join("");e.innerHTML=`<defs><linearGradient id="tm-live-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--oc-primary)" stop-opacity="0.38" /><stop offset="55%" stop-color="var(--oc-primary)" stop-opacity="0.12" /><stop offset="100%" stop-color="var(--oc-primary)" stop-opacity="0" /></linearGradient><clipPath id="tm-live-clip"><rect x="0" y="0" width="${t}" height="${o}" /></clipPath></defs><g data-n="scale"></g><path data-n="prefill" fill="none" stroke="var(--oc-muted)" stroke-width="3" opacity="0.55"><title>Reading prompt</title></path>`+s+`<line data-n="baseline" x1="0" x2="${t}" stroke="var(--oc-primary)" stroke-width="1.6" opacity="0.45" /><g data-n="scroll" clip-path="url(#tm-live-clip)"><path data-n="fill" fill="url(#tm-live-fill)" data-role="live-fill" /><path data-n="line" fill="none" stroke="var(--oc-primary)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" data-role="live-line" /></g><circle data-n="dot" r="2.6" fill="var(--oc-primary)" /><line data-n="main-avg" x1="0" x2="${t}" stroke="var(--oc-success)" stroke-width="1" stroke-dasharray="1 4" opacity="0.5" data-role="live-main-avg" /><text data-n="main-avg-label" x="${t-2}" text-anchor="end" fill="var(--oc-success)" font-size="9.5" opacity="0.8"></text><line data-n="main-peak" x1="0" x2="${t}" stroke="var(--oc-error)" stroke-width="1" stroke-dasharray="1 4" opacity="0.45" data-role="live-main-peak" /><text data-n="main-peak-label" x="${t-2}" text-anchor="end" fill="var(--oc-error)" font-size="9.5" opacity="0.8"></text><line data-n="avg" x1="0" x2="${t}" stroke="var(--oc-success)" stroke-width="1" stroke-dasharray="3 3" opacity="0.7" data-role="live-avg" /><text data-n="avg-label" x="${t-2}" text-anchor="end" fill="var(--oc-success)" font-size="9.5" opacity="0.85"></text><line data-n="peak" x1="0" x2="${t}" stroke="var(--oc-error)" stroke-width="1" stroke-dasharray="2 3" opacity="0.65" data-role="live-peak" /><text data-n="peak-label" x="${t-2}" text-anchor="end" fill="var(--oc-error)" font-size="9.5" opacity="0.95"></text><line data-n="cross" stroke="var(--oc-fg)" opacity="0.35" stroke-width="1" data-role="live-cross" /><circle data-n="cross-dot" r="3" fill="var(--oc-fg)" data-role="live-cross-dot" />`;let a={};for(let d of e.querySelectorAll("[data-n]"))a[d.getAttribute("data-n")]=d;return fo=a,a}var Re=(e,t)=>e.setAttribute("visibility",t?"visible":"hidden"),Qo=(e)=>{e.setAttribute("visibility","hidden"),e.removeAttribute("d")},ia=(e,t,o)=>{e.setAttribute("y1",t.toFixed(1)),e.setAttribute("y2",t.toFixed(1)),e.setAttribute("x2",o)};function aa(e,t,o,n){let c=[];for(let d of e){if(d.y===null){if(Re(d.line,!1),Re(d.label,!1),d.label.textContent!=="")d.label.textContent="";continue}if(ia(d.line,d.y,t),d.label.textContent!==d.text)d.label.textContent=d.text;c.push(d)}c.sort((d,i)=>d.y-i.y);let s=-1/0;for(let d of c){let i=d.y<n+10?d.y+11:d.y-4;if(i<s+11)i=s+11;d.labelY=i,s=i}let a=s-(o-2);if(a>0)for(let d of c)d.labelY-=a;for(let d of c)d.label.setAttribute("y",d.labelY.toFixed(1)),Re(d.label,!0),Re(d.line,!0)}function ci(e,t,o,n){return xr(e,o-2*n).map((c)=>{let s=o-n-c.share*(o-2*n);return`<line x1="0" x2="${t}" y1="${s.toFixed(1)}" y2="${s.toFixed(1)}" stroke="var(--oc-border)" stroke-dasharray="2 4" opacity="0.6" /><text x="2" y="${(s<n+10?s+10:s-3).toFixed(1)}" fill="var(--oc-muted)" font-size="8.5" data-role="grid-label">${c.label}</text>`}).join("")}function la(e){if(e.turn?.peakStep!==void 0)return e.turn.peakStep;let t=e.turn?.startedAt;if(!t)return null;let o=null;for(let n of Array.isArray(e.steps)?e.steps:[])if(!n.aborted&&n.at>=t&&n.tps>(o?.tps??0))o=n;return o}function cs(e,t,o,n,c){let s=Number.isFinite(o)?Bt(n-o):"",a=c?` · ${oe(c.tokens)} tok in ${At(c.ms)}${c.sub?" · subagent":""}`:"";return`${e} ${Math.round(t)} t/s${a}${s?` · ${s} ago`:""}`}function Jr(e,t){if(!e.dataset.label)e.dataset.label=e.textContent;e.textContent=t,clearTimeout(e.flashTimer),e.flashTimer=setTimeout(()=>{if(e.dataset.label)e.textContent=e.dataset.label},1200)}function ca(e){let t=e.totals??{},o=e.cost??{},n=[`**Gauge — ${sn||e.session||"session"}**`,"","| | |","|---|---|",`| Session | ${sn||e.session||"—"} |`,`| In | ${oe(t.input)} |`,`| Out | ${oe(t.output)} |`,`| Think | ${oe(t.reasoning)} |`,`| Total out | ${oe((t.output??0)+(t.reasoning??0))} |`,`| Cache | ${oe(t.cacheRead)} |`,`| Cache hit | ${lt(t.cacheHitRate??0,2)} |`,`| TTFT | ${At(e.live?.ttftMs??0)||"—"} |`,`| Consumed | ${oe(t.consumed??0)} |`];if(o.rates?.name)n.push(`| Model | ${o.rates.name} |`);if(o.mode==="api"&&typeof o.total==="number")n.push(`| At list price | ${o.lowerBound?"≥ ":""}$${o.total.toFixed(4)} |`);if(o.unpriced?.length)n.push(`| No published price | ${o.unpriced.map((c)=>c.model||c.provider||"unknown model").join(", ")} |`);if(e.historyPartial||(e.subagents?.partial??0)>0)n.push("| Note | history is partial |");if(n.push(`| At | ${ri()} |`),typeof o.billed?.total==="number")n.push(`| Billed | $${o.billed.total.toFixed(4)} |`);return n.join(`
`)}function Rt(e){if(!l.output.open)return;let t=l.live,o=Math.max(140,t.clientWidth||300),n=Math.max(110,t.clientHeight||112),c=8;t.setAttribute("viewBox",`0 0 ${o} ${n}`);let s=ra(t,o,n,c),a=$e>300500&&Array.isArray(e.pointsWide)?e.pointsWide:$e>kt+500&&Array.isArray(e.pointsLong)?e.pointsLong:e.points,d=Array.isArray(a)?a:[],i=bs(e),p=i-$e,h=Math.round($e/1000);l.axisFrom.textContent=h>=3600?"1 h ago":h>=120?`${Math.floor(h/60)} min ago`:`${h} s ago`;let A=io(e.recording,e.generatedAt);l.axisTo.textContent=A?"ended":"now",l.axisTo.title=A?si(A):"",Bo(s.prefill,e.gauge?.bands,p,i,o);let m=d.filter((O)=>O.t>=p&&O.t<=i),v=m.reduce((O,Y)=>Math.max(O,Y.v),0),T=e.rates??{};T.avg=Number(T.avg)||0,T.peak=Number(T.peak)||0;let X=e.rates?.main??null,C=Number(X?.avg)||0,ne=Number(X?.peak)||0,W=uo==="turn"?la(e):null,U=W?.tps??T.peak,D=W?.at??T.peakAt;if(m.length>0&&m.every((O)=>O.v===0)&&vt===null&&Zt===null){let Y=`${e.session??Je??""}|${o}|${n}|${$e}|${uo}|${Boolean(W)}|${U}|${D??""}|${T.avg}|${C}|${ne}|${X?.peakAt??""}|${Math.floor(i/1000)}`;if(Y===tn)return;tn=Y}else tn=null;ni=i,hs=o,_s=Math.max(1,Math.ceil(oi/$e*o));let _=[];for(let O of m){let Y=_[_.length-1],ke=Y===void 0?O.v:Y+(O.v-Y)*0.3;_.push(ke)}let se=m[m.length-1];if(se&&se.v===0&&_.length)_[_.length-1]=0;let z=0,te=null;for(let O=0;O<_.length;O+=1){if(_[O]<=z)continue;z=_[O],te=m[O].t}let Q=Math.max(U,z),re=z>U,R=re?te:D,E=re?"live peak":W?"turn peak":"total peak",k=so(Math.max(Q,T.avg,C)),ie=(O)=>Wt(O,k),Z=(O)=>n-c-ie(O)*(n-c*2),me=k!==Vr;Vr=k;let G=Qi(m.map((O,Y)=>({t:O.t,v:ie(_[Y])})),performance.now(),Xe.matches||me),ye=(O)=>n-c-G[O].v*(n-c*2),V=(O)=>(O.t-p)/$e*o,Ce=n-c,M=z>0?`${k}|${o}|${n}`:"";if(s.scale.dataset.key!==M)s.scale.dataset.key=M,s.scale.innerHTML=M?ci(k,o,n,c):"";let be=o>=220,ce=ne>0&&ne<=k?Z(ne):null,ee=Q>0?Z(Q):null,F=[{line:s["main-avg"],label:s["main-avg-label"],y:C>0?Z(C):null,text:`main avg ${Math.round(C)} t/s`},{line:s["main-peak"],label:s["main-peak-label"],y:ce,text:cs("main peak",ne,be?X?.peakAt:null,i)},{line:s.avg,label:s["avg-label"],y:T.avg>0&&T.avg<=k?Z(T.avg):null,text:`total avg ${Math.round(T.avg)} t/s`},{line:s.peak,label:s["peak-label"],y:ee,text:cs(E,Q,be?R:null,i)}];aa(F,o,n,c);let Oe=null;if(vt!==null&&_.length>1){let O=0;for(let Y=1;Y<m.length;Y+=1)if(Math.abs(V(m[Y])-vt)<Math.abs(V(m[O])-vt))O=Y;Oe={x:V(m[O]),y:ye(O),value:m[O].v,at:m[O].t}}if(Oe){let O=s.cross;O.setAttribute("x1",Oe.x.toFixed(1)),O.setAttribute("x2",Oe.x.toFixed(1)),O.setAttribute("y1",String(c)),O.setAttribute("y2",Ce.toFixed(1)),s["cross-dot"].setAttribute("cx",Oe.x.toFixed(1)),s["cross-dot"].setAttribute("cy",Oe.y.toFixed(1)),Re(O,!0),Re(s["cross-dot"],!0)}else Re(s.cross,!1),Re(s["cross-dot"],!1);if(_.length>1){let O=G.map((we,Et)=>({x:V(m[Et]),y:ye(Et)})),Y=Xo(O),ke=O[0],xe=O[O.length-1],Be=xe.x<o?o:xe.x,_t=Math.max(xe.x,o+_s),Mt=_t>xe.x?`${Y} L ${_t.toFixed(1)},${xe.y.toFixed(1)}`:Y;s.line.setAttribute("d",Mt),s.fill.setAttribute("d",`${Mt} L ${_t.toFixed(1)},${Ce.toFixed(1)} L ${ke.x.toFixed(1)},${Ce.toFixed(1)} Z`),s.dot.setAttribute("cx",Be.toFixed(1)),s.dot.setAttribute("cy",xe.y.toFixed(1)),Re(s.line,!0),Re(s.fill,!0),Re(s.dot,!0),Re(s.baseline,!1)}else if(_.length===1)s.dot.setAttribute("cx",o.toFixed(1)),s.dot.setAttribute("cy",ye(0).toFixed(1)),Re(s.dot,!0),Qo(s.line),Qo(s.fill),Re(s.baseline,!1);else Re(s.dot,!1),Qo(s.line),Qo(s.fill),Re(s.baseline,!0);let Pe=(O)=>Zt===null||O===null?1/0:Math.abs(Zt-O),Qe=Pe(ce),Ie=Pe(ee);if(Math.min(Qe,Ie)<6){let O=Qe<Ie,Y=O?ne:Q,ke=O?X?.peakAt:R,xe=!O&&re?null:!O&&W?W:(e.steps??[]).find((Be)=>!Be.aborted&&(!O||!Be.sub)&&Math.abs(Be.tps-Y)<0.05&&(ke==null||Be.at===ke));l.peak.textContent=cs(O?"main peak":E,Y,ke,i,xe)}else l.peak.textContent=Oe?`${Math.round(Oe.value)} t/s · ${Math.max(0,Math.round((i-Oe.at)/1000))} s ago`:v>0?`live peak ${oe(v)} t/s`:"";if(s.scroll)s.scroll.setAttribute("transform","translate(0 0)"),Es=0}function da(e){let t=`${Math.round(e.tps)} t/s${Number.isFinite(e.in)?` · in ${oe(e.in)}`:""} · out ${oe(e.tokens)} in ${At(e.ms)}`,o=on(e.at);if(o)t+=` · ${o}`;if(e.cost>0)t+=` · ${eo(e.cost)}`;if(e.sub)t+=" · subagent";return t}function pt(e){let t=Array.isArray(e.steps)?e.steps:[],o=e.stepsKnown??t.length;if(l.stepsCount.textContent=`${o} step${o===1?"":"s"}`,!l.history.open)return;let n=l.stepsChart,c=Math.max(140,n.clientWidth||300),s=Math.max(86,n.clientHeight||86),a=6;n.setAttribute("viewBox",`0 0 ${c} ${s}`);let d=t.filter((E)=>E.tps&&E.tps>0&&!E.aborted).filter((E)=>!ve||E.sub===ve),i=Math.max(0,d.length-ut);ot=ot===0?d.length:Math.min(d.length,ot+i),ut=d.length;let p=Math.min(d.length,Math.max(1,Math.round(ot))),h=p>=d.length?0:p,A=Math.max(0,d.length-p);qe=Math.min(A,Math.max(0,qe));let m=d.length-Math.round(qe),v=Math.max(0,m-p),T=d.slice(v,m),X=`${ve??""}|${v}|${m}`;if(ve)l.stepsCount.title="showing one subagent's steps";else l.stepsCount.title=(e.subagents?.loading??0)>0||(e.subagents?.partial??0)>0||e.historyPartial?"history is partial; the count is a lower bound":h?qe>0?`zoomed in: ${h} of ${t.length} steps drawn, ending ${Math.round(qe)} back`:`zoomed in: the last ${h} of ${t.length} steps are drawn`:o>t.length?`the last ${t.length} steps are drawn`:"every step the meter keeps";if(Ye!==null&&Ye>=T.length)Ye=null;let C=Ye;if(T.length===0){if(l.stepsAvg.textContent="",l.stepsPeak.textContent="",l.stepsAxis.hidden=!0,l.stepsHover.hidden=!0,l.stepsHover.textContent="",po=[],Qt=0,Jt=[],Le=null,Ye=null,e.steps===co&&h===zo&&X===qo&&c===Yo&&s===Jo)return;co=e.steps,zo=h,qo=X,Yo=c,Jo=s,Yt=null;let E=ve?"no rated steps for this subagent yet":t.length>0||o>0?"no rated steps yet":"no finished steps yet";n.innerHTML=`<text x="${(c/2).toFixed(1)}" y="${(s/2).toFixed(1)}" text-anchor="middle" fill="var(--oc-muted)" font-size="11">${E}</text>`;return}l.stepsAxis.hidden=!1;let ne=T[0]?.at??e.stepsFrom;l.stepsStart.textContent=ne?`start ${on(ne)}`:"",l.stepsStart.title="the first step on the chart";let W=T.at(-1)?.at??null,U=qe===0;l.stepsNow.textContent=U?`now ${on(Date.now())}`:`last ${on(W)}`,l.stepsNow.title=U?"the current time":"the newest step on the chart";let D=T.reduce((E,k)=>E+k.tokens,0),he=T.reduce((E,k)=>E+k.ms,0),_=he>0?D/he*1000:0,se=T.reduce((E,k)=>Math.max(E,k.tps),0),z=so(se),te=c/T.length,Q=Math.max(1,Math.min(14,te-1));if(l.stepsAvg.textContent=_>0?`steps avg ${Math.round(_)} t/s`:"",l.stepsPeak.textContent=se>0?`steps peak ${Math.round(se)} t/s`:"",C===null)l.stepsHover.hidden=!0,l.stepsHover.textContent="",l.stepsStart.hidden=!1,l.stepsNow.hidden=!1;else l.stepsHover.hidden=!1,l.stepsHover.textContent=da(T[C]),l.stepsStart.hidden=!0,l.stepsNow.hidden=!0;po=T,Qt=te;let re=e.steps===co&&h===zo&&X===qo&&c===Yo&&s===Jo;if(re&&C===Yt)return;if(re&&Jt.length===T.length){let E=(ie)=>ie===C?1:0.4+0.6*(ie/Math.max(1,Jt.length-1)),k=(ie)=>{let Z=Jt[ie];if(!Z)return;if(Z.setAttribute("opacity",E(ie).toFixed(2)),ie===C)Z.setAttribute("data-role","step-hover");else Z.removeAttribute("data-role")};if(Yt!==null)k(Yt);if(C===null)Le?.remove(),Le=null;else{if(k(C),!Le)Le=document.createElementNS("http://www.w3.org/2000/svg","rect"),Le.setAttribute("y","0"),Le.setAttribute("height",String(s)),Le.setAttribute("fill","var(--oc-fg)"),Le.setAttribute("opacity","0.08"),Le.setAttribute("data-role","step-hover-col"),n.insertBefore(Le,Jt[0]??null);Le.setAttribute("x",(C*te).toFixed(1)),Le.setAttribute("width",te.toFixed(1))}Yt=C;return}co=e.steps,zo=h,qo=X,Yo=c,Jo=s,Yt=C;let R=[ci(z,c,s,a)];if(C!==null)R.push(`<rect x="${(C*te).toFixed(1)}" y="0" width="${te.toFixed(1)}" height="${s}" fill="var(--oc-fg)" opacity="0.08" data-role="step-hover-col" />`);if(T.forEach((E,k)=>{let ie=Math.max(1.5,Wt(E.tps,z)*(s-a*2)),Z=k*te+(te-Q)/2,me=s-a-ie,G=E.sub?"var(--oc-info)":"var(--oc-primary)",ye=k===C?1:0.4+0.6*(k/Math.max(1,T.length-1)),V=k===C?' data-role="step-hover"':"";R.push(`<rect data-bar="step" x="${Z.toFixed(1)}" y="${me.toFixed(1)}" width="${Q.toFixed(1)}" height="${ie.toFixed(1)}" rx="1.5" fill="${G}" opacity="${ye.toFixed(2)}"${V} />`)}),_>0){let E=s-a-Wt(_,z)*(s-a*2);R.push(`<line data-role="step-avg" x1="0" y1="${E.toFixed(1)}" x2="${c}" y2="${E.toFixed(1)}" stroke="var(--oc-success)" stroke-width="1" stroke-dasharray="3 3" opacity="0.75" />`)}if(se>0){let E=s-a-Wt(se,z)*(s-a*2);R.push(`<line data-role="step-peak" x1="0" y1="${E.toFixed(1)}" x2="${c}" y2="${E.toFixed(1)}" stroke="var(--oc-error)" stroke-width="1" stroke-dasharray="2 3" opacity="0.7" />`)}n.innerHTML=R.join(""),Jt=[...n.querySelectorAll('rect[data-bar="step"]')],Le=n.querySelector('rect[data-role="step-hover-col"]')}var ua={tool:"tool","waiting-permission":"permission","waiting-question":"question"};function pa(e){if(e.status==="streaming")return e.tps>=1?`${Math.round(e.tps)} t/s`:"thinking";return ua[e.status]??""}var ct=new Map;function fa(){let e=l.subsDetail;e.hidden=!1,e.style.maxHeight="0px",e.style.opacity="0",requestAnimationFrame(()=>{e.style.maxHeight=`${e.scrollHeight}px`,e.style.opacity="1"}),setTimeout(()=>{if(!nt)return;e.style.maxHeight="none"},240)}function Qr(){let e=l.subsDetail;if(e.hidden)return;e.style.maxHeight=`${e.scrollHeight}px`,e.style.opacity="1",requestAnimationFrame(()=>{e.style.maxHeight="0px",e.style.opacity="0"}),setTimeout(()=>{if(nt)return;e.hidden=!0,e.style.maxHeight="",e.style.opacity=""},220)}function di(e){let t=Array.isArray(e?.models)?e.models:[];if(t.length<2){l.models.hidden=!0;return}l.models.hidden=!1,l.modelsMeta.textContent=`${t.length} models`;let o=[];for(let n of t){let c=g("div","model-row"),s=g("span","model-name",n.name||n.model||"model");s.title=`${n.provider}/${n.model}`;let a=g("span","model-value",`$${(n.apiValue??0).toFixed(2)}`),d=g("span","model-meta"),i=n.drift?` · drift ${(n.drift*100).toFixed(1)}%`:"";d.textContent=`${oe(n.consumed??0)} tok · billed ${eo(n.billed??0)}${i}`,c.append(s,a,d),o.push(c)}l.modelsList.replaceChildren(...o)}function Os(e,t=0){let o=Array.isArray(e)?e:[];if(!nt||o.length===0){if(!nt&&l.subsDetail.hidden)l.subsDetailList.replaceChildren(),l.subsDetailMeta.textContent="",$t="";return}l.subsDetail.hidden=!1,l.subsDetailMeta.textContent=`${Math.max(o.length,t)} in this tree`;let n=o.map((i)=>`${i.id}:${i.steps}:${i.lastAt}:${i.cost}:${i.status}:${i.consumed}`).join("|");if(n===$t)return;$t=n;let c=Date.now(),s=[],a=l.subsDetailList.contains(document.activeElement)?document.activeElement.dataset.member:null,d=null;for(let i of o){let p=g("div","sub-detail");if(p.dataset.member=i.id,ve===i.id)p.dataset.selected="true";if(p.setAttribute("role","button"),p.tabIndex=0,p.setAttribute("aria-pressed",ve===i.id?"true":"false"),a===i.id)d=p;let h=()=>{if(ve=ve===i.id?null:i.id,ve)l.history.open=!0;if($t="",w)Os(w.subagents?.members??[]),pt(w)};p.addEventListener("click",h),p.addEventListener("keydown",(W)=>{if(W.key!=="Enter"&&W.key!==" ")return;W.preventDefault(),h()});let A=g("div","sub-detail-head"),m=g("i","dot");m.dataset.state=ns(i.status);let v=g("span","sub-detail-title",i.title||i.id||"subagent");v.title=i.title||i.id||"";let T=i.lastAt?Bt(c-i.lastAt):"",X=g("span","sub-detail-when",!i.lastAt?"never":T?`${T} ago`:"just now");A.append(m,v,X);let C=g("div","sub-detail-stats"),ne=i.steps>0?` · ${i.steps} step${i.steps===1?"":"s"}`:"";C.textContent=`${oe(i.consumed??0)} tokens · ${i.cost>0?eo(i.cost):"$0"} billed · avg ${Math.round(i.avgTps??0)} t/s · peak ${Math.round(i.peakTps??0)} t/s${ne}`,p.append(A,C),s.push(p)}l.subsDetailList.replaceChildren(...s),d?.focus()}function ui(e,t,o){if(l.legend.hidden=o===0,e.length===0){let a=ct.size;for(let[d,i]of ct)Zr(d,i.node),ct.delete(d);if(l.subsMore?.parentNode)l.subsMore.remove();if(!a)l.subsBlock.hidden=!0;else setTimeout(()=>{if(ct.size===0)l.subsBlock.hidden=!0},160);return}l.subsBlock.hidden=!1,l.subsMeta.textContent=t<o?`${t} running · ${o} total`:`${t} running`;let n=e.slice(0,6),c=new Set(n.map((a)=>a.id));for(let[a,d]of ct){if(c.has(a))continue;Zr(a,d.node),ct.delete(a)}for(let a of n){let d=l.subsList.querySelector(`[data-sub="${a.id}"]`),i=ct.get(a.id);if(i&&i.node!==d)i=void 0,ct.delete(a.id);if(d&&!i)d.remove();if(!i){let p=g("div","sub-row");p.dataset.sub=a.id;let h=g("i","dot"),A=g("span","sub-title"),m=g("span","sub-rate");p.append(h,A,m),i={dot:h,node:p,rate:m,title:A},ct.set(a.id,i),p.classList.add("sub-in"),p.addEventListener("animationend",()=>p.classList.remove("sub-in"),{once:!0}),setTimeout(()=>p.classList.remove("sub-in"),220)}i.dot.dataset.state=ns(a.status),i.title.textContent=a.title||"subagent",i.title.title=a.title||a.id||"",i.rate.textContent=pa(a),l.subsList.append(i.node)}let s=t>n.length?`+${t-n.length} more`:"";if(s){if(!l.subsMore)l.subsMore=g("div","sub-more");l.subsMore.textContent=s,l.subsList.append(l.subsMore)}else if(l.subsMore?.parentNode)l.subsMore.remove()}function Zr(e,t){if(t.dataset.leaving===e)return;t.dataset.leaving=e,t.classList.add("sub-out");let o=()=>t.remove();t.addEventListener("animationend",o,{once:!0}),setTimeout(o,200)}function pi(){if(nn?.dispose(),nn=null,Pt)Pt.textContent=""}function rn(e,t,o,n){if(nn)return;nn=e==="empty"?es(Pt,{title:o,body:n}):ts(Pt,{tone:t,title:o,body:n})}function xs(e){if(!l)return;if(e.ok===!1){l.app.hidden=!0,rn("banner","warning","Gauge cannot read this session",e.error||"OpenCode access is not available.");return}if(pi(),l.app.hidden=!1,l.face.render(e),!Fe&&e.cost?.rates?.model)Fe=e.cost.rates.model;l.model.textContent=e.gauge?.chatModel?.name||Fe;let t=(e.live?.charsPerSecond??0)<5,o=Vo(e.stream),n=e.subagents??{count:0,running:0,loading:0,streaming:0,tool:0,active:[]},c=Array.isArray(n.active)?n.active:[],s=n.running??c.length,a=n.loading??0,d=n.partial??0,i=Boolean(e.historyPartial);if(l.statusLabel.textContent=o||(e.gauge?.prompt&&t?"working":ms[e.status]??ms.idle),!o&&e.turn?.active&&e.turn.startedAt){let _=Bt(bs(e)-e.turn.startedAt);if(_)l.statusLabel.textContent+=` · ${_}`}As=!o&&e.status==="streaming"&&!t,l.tpsSub.textContent=e.status==="streaming"?t?e.live?.subagent?"a subagent is thinking · nothing streamed in the last 3 s":"thinking · nothing streamed in the last 3 s":e.live?.subagent?`${n.streaming>1?`${n.streaming} subagents are`:"a subagent is"} generating · ~${oe(e.live?.charsPerSecond??0)} chars/s`:`last 3 s · ~${oe(e.live?.charsPerSecond??0)} chars/s`:e.status==="tool"?e.live?.subagent?"a subagent is running a tool · the model is not streaming":"a tool is running · the model is not streaming":e.status==="waiting-permission"?"paused on a permission request":e.status==="waiting-question"?"paused on a question":e.loading?"reading this session’s history":"no generation right now";let p=Array.isArray(n.members)?n.members:[];if(ve&&!p.some((_)=>_.id===ve))ve=null;Rt(e),pt(e),l.app.removeAttribute("data-still"),ui(c,s,n.count??0);let h=Math.max(p.length,n.count??0);l.subsToggle.hidden=h===0,l.subsToggle.textContent=`${h} subagent${h===1?"":"s"}`,l.subsToggle.dataset.filtered=ve?"true":"false",l.subsToggle.title=ve?"the step chart is filtered to one subagent; open the list to change it":"every subagent session in this tree",Os(p,n.count??0);let A=e.live?.lastStep,m=Number.isFinite(e.turn?.consumed)?e.turn.consumed:null,v=m===null?"":` · ${oe(m)} tok`,T=A?.sub?" · subagent":(e.subagents?.count??0)>0?" · main":"",X=typeof e.cost?.lastTurn==="number"?` · ${e.cost.turnLowerBound?"≥ ":""}${eo(e.cost.lastTurn)} at list`:"",C=e.gauge?.engineTps;if(C>0||Number.isFinite(A?.tps))l.lastRate.textContent=C>0?`engine ${C.toFixed(1)} t/s`:`last ${Math.round(A.tps)} t/s`,l.lastRest.textContent=` · ${At(A?.ms)}${v}${T}${X}`;else l.lastRate.textContent="",l.lastRest.textContent=A?`last step ${At(A.ms)}${v} · too short to rate${T}${X}`:"no finished step yet";if(ro(gs,e),e.gauge?.prompt&&t)l.tpsSub.textContent="reading the prompt · no output streaming";else if(o)l.tpsSub.textContent="live rate unavailable";l.sessionCount.textContent=`${oe(e.totals?.consumed)} tokens`,l.costSummary.textContent=Number.isFinite(e.cost?.billed?.total)?`${ze(e.cost.billed.total)} billed`:"",ai(e),di(e.cost),ln(e);let ne=e.totals??{},U=e.status==="streaming"||e.status==="tool"||e.status==="waiting-permission"||e.status==="waiting-question"?"live":ne.source==="history"?"from history":"";l.source.textContent=U;let D=e.recording??null,he=!Array.isArray(e.points)||e.points.length===0;l.foot.textContent=e.error?`cannot read history: ${e.error}`:D?.error?`unable to save graph: ${D.error}`:a>0?`reading ${a} subagent histor${a===1?"y":"ies"}`:d>0?`${d} subagent histor${d===1?"y is":"ies are"} partial`:i?"history is partial":D?.state==="unrecorded"&&e.status==="idle"&&he?"no live recording yet · the next turn records automatically":e.stream?.state==="open"?"live from OpenCode events":e.stream?.state==="retrying"?"events reconnecting":e.stream?.state==="off"?"totals update each turn · live rate unavailable":"connecting to OpenCode events"}function _a(e){l.app.hidden=!0;let t=e instanceof y?e.code:"",o=e instanceof Error?e.message:String(e);if(t==="NO_SERVICE"||t==="NOT_GRANTED"||t==="SERVICE_FAILED"||t==="DISABLED"){rn("banner","warning","The token service is not running",t==="SERVICE_FAILED"?`The local service stopped: ${o}`:"Open Settings → Extensions → Gauge and allow the local service, then reopen this panel.");return}rn("banner","error","Gauge could not read the session",o)}var an=0,yt=0;function fi(){if(yt+=1,en=!1,Zo)clearTimeout(Zo);Zo=null}function Ea(){if(fi(),!Je)return;let e=yt,t=async()=>{if(e!==yt)return;if(await _i(),e!==yt||!Je)return;let n=w&&(w.status==="streaming"||w.status==="tool")?Gr:1000,c=an>0?Math.min(5000,Gr*2**Math.min(4,an)):n;Zo=setTimeout(()=>void t(),c)};t()}async function _i(){if(!Je||en||document.hidden)return;let e=Je,t=yt;en=!0;try{let o=await ft.serviceRequest({method:"GET",path:"/state",query:{session:e,steps:String(fs),model:ei}});if(t!==yt)return;let n=JSON.parse(o.body);if(Array.isArray(n.steps))ps=n.steps,fs=n.stepsSeq;else n.steps=ps;n.points=Kt(n),n.pointsWide=n.seriesWide?Kt(n,"seriesWide"):null,n.pointsLong=n.seriesLong?Kt(n,"seriesLong"):null,w=n,ti=performance.now(),an=0,xs(n)}catch(o){if(t!==yt)return;an+=1,_a(o)}finally{if(t===yt)en=!1}}ft.onReady((e)=>{if(Bn(e,document.documentElement),document.documentElement.dataset.pointer=e.device?.pointer??"",!us){us=!0,l=Zi(),gs=Fo(l.grid),l.output.addEventListener("toggle",()=>{if(w)Rt(w)}),l.history.addEventListener("toggle",()=>{if(w)pt(w)});let t=new ResizeObserver(()=>{if(w)Rt(w),pt(w)});t.observe(l.live),t.observe(l.stepsChart),l.live.addEventListener("pointermove",(s)=>{let a=l.live.getScreenCTM();if(!a)return;let d=new DOMPoint(s.clientX,s.clientY).matrixTransform(a.inverse());if(vt=d.x,Zt=d.y,w)Rt(w)}),l.live.addEventListener("pointerleave",()=>{if(vt=null,Zt=null,w)Rt(w)}),l.live.addEventListener("wheel",(s)=>{if(!w)return;s.preventDefault(),Wo=!0;let a=s.deltaY>0?Hr:1/Hr;dt=Math.min(Ji,Math.max(kt,dt*a)),is=performance.now()+Lt()},{passive:!1}),l.live.addEventListener("pointerenter",()=>{Wo=!0}),l.live.addEventListener("pointerleave",()=>{Wo=!1,is=performance.now()+Lt()}),l.stepsChart.addEventListener("wheel",(s)=>{if(!w)return;s.preventDefault(),Ko=!0;let a=Math.min(Fr,ut||Fr),d=Ot>0?Ot:ut||a,i=s.deltaY<0?Math.max(a,d*0.8):Math.min(ut||a,d*1.25);Ot=i>=(ut||a)-0.5?0:i,jo=performance.now()+Lt()},{passive:!1}),l.stepsChart.addEventListener("pointerenter",()=>{Ko=!0}),l.stepsChart.addEventListener("pointerleave",()=>{Ko=!1,jo=performance.now()+Lt()}),l.subsDetail.addEventListener("focusin",()=>{as=performance.now()+Lt()}),l.subsToggle.addEventListener("click",()=>{if(nt=!nt,$t="",as=performance.now()+Lt(),w)Os(w.subagents?.members??[]);if(nt)fa();else Qr()}),l.footCopy.addEventListener("click",async()=>{if(!w)return;let s=ca(w);try{if(typeof ft.writeClipboard==="function")await ft.writeClipboard(s);else await navigator.clipboard.writeText(s);Jr(l.footCopy,"copied")}catch(a){l.footCopy.title=String(a?.message??a),Jr(l.footCopy,"copy failed")}}),l.budgetChip.setAttribute("aria-expanded","false"),ft.storage.get(Ss).then((s)=>{if(fe=na(s),_o=!0,l.budgetChip.disabled=!1,w)xs(w);else ln(null)}).catch((s)=>{l.budgetChip.title=`budget unavailable: ${s?.message??s}`,console.warn("gauge: could not read the budget",s)}),l.budgetChip.addEventListener("click",()=>{if(l.budgetForm.hidden)sa();else li()}),l.footCeiling.addEventListener("click",()=>{if(uo=uo==="session"?"turn":"session",l.footCeiling.textContent=uo==="turn"?"turn peak":"tree peak",w)Rt(w)}),l.stepsChart.addEventListener("pointermove",(s)=>{if(po.length===0||!(Qt>0))return;let a=s.clientX-l.stepsChart.getBoundingClientRect().left,d=Math.min(po.length-1,Math.max(0,Math.floor(a/Qt)));if(d===Ye)return;if(Ye=d,w)pt(w)}),l.stepsChart.addEventListener("pointerleave",()=>{if(Ye===null)return;if(Ye=null,w)pt(w)}),l.stepsChart.addEventListener("pointerdown",(s)=>{if(!w||po.length===0||!(Qt>0))return;xt={pan:qe,x:s.clientX,slot:Qt},l.stepsChart.setPointerCapture?.(s.pointerId)}),l.stepsChart.addEventListener("pointermove",(s)=>{if(!xt)return;s.preventDefault();let a=(s.clientX-xt.x)/xt.slot;qe=Math.max(0,xt.pan+a),Ye=null,pt(w)});let o=()=>{if(!xt)return;xt=null,jo=performance.now()+Lt()};l.stepsChart.addEventListener("pointerup",o),l.stepsChart.addEventListener("pointercancel",o);let n=0,c=(s)=>{requestAnimationFrame(c);let a=n?Math.min(200,s-n):16;if(n=s,l&&!document.hidden){let d=performance.now();if(!Wo&&dt!==kt&&d>is)dt=kt;let i=$e!==dt;if(i){let A=Xe.matches?1:1-Math.exp(-a/Xr);if($e+=(dt-$e)*A,Math.abs(dt-$e)<40)$e=dt}let p=As||i||vt!==null;if(w&&l.output.open&&(!Xe.matches||i)&&vr(p,Br,d,oi))Br=d,Rt(w);if(!Xe.matches&&w&&l.output.open&&fo?.scroll){let A=bs(w)-ni,m=hs>0?A/$e*hs:0,v=Math.round(Math.max(0,Math.min(_s,m))*100)/100;if(v!==Es)Es=v,fo.scroll.setAttribute("transform",`translate(${(-v).toFixed(2)} 0)`)}if(nt&&!l.subsDetail.matches(":hover")&&!l.subsDetail.contains(document.activeElement)&&d>as)nt=!1,$t="",Qr();if(!Ko&&(Ot!==0||qe>0)&&d>jo)Ot=0,qe=0;let h=Ot>0?Ot:ut;if(ut>0&&Math.abs(ot-h)>0.5){let A=Xe.matches?1:1-Math.exp(-a/Xr);if(ot+=(h-ot)*A,Math.abs(ot-h)<0.5)ot=h;if(w)pt(w)}}};if(requestAnimationFrame(c),l.footClock){let s=Intl.DateTimeFormat().resolvedOptions().timeZone;l.footClock.title=s?`your time · ${s}`:"your time";let a=()=>{if(l&&!document.hidden)l.footClock.textContent=ri()};a(),setInterval(a,1000)}}l.face.configure(e)});ft.onSession((e)=>{if(!us)return;let t=e?.model;ei=typeof t==="string"?t:"",sn=typeof e?.title==="string"?e.title:"",Fe=typeof t==="string"?t.replace(/^.*\//,""):typeof t?.name==="string"?t.name:"";let o=e?.id??null;if(o===Je&&(o||Pt.childNodes.length))return;l.face.reset(),l.app.setAttribute("data-still","");for(let n of l.app.querySelectorAll(".rail-section"))n.open=Boolean(o)&&n.hasAttribute("data-default-open");if(l.model.textContent=Fe,l.model.title=sn,As=!1,l.lastRate.textContent="",l.lastRest.textContent="no finished step yet",ps=[],fs=-1,$e=kt,dt=kt,Ot=0,ot=0,ut=0,qe=0,xt=null,ve=null,nt=!1,$t="",l.subsDetail.hidden=!0,l.subsDetail.style.maxHeight="",l.subsDetail.style.opacity="",l.subsDetailList.replaceChildren(),l.subsDetailMeta.textContent="",l.subsToggle.hidden=!0,co=null,tn=null,Ye=null,vt=null,Zt=null,Je=o,w=null,pi(),ro(gs,{}),l.sessionCount.textContent="",l.costSummary.textContent="",ai({}),di({}),_o=!0,ln(null),l.statusLabel.textContent=ms.idle,l.tpsSub.textContent="no generation right now",ui([],0,0),pt({steps:[],stepsKnown:0}),Rt({points:[],rates:{avg:0,peak:0}}),l.source.textContent="",l.foot.textContent="",!Je){l.app.style.display="none",fi(),rn("empty","neutral","No session open","Open a chat and this panel follows it.");return}l.app.style.display="",Ea()});document.addEventListener("visibilitychange",()=>{if(!document.hidden)_i()});})();
